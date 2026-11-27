"""Render every look the film needs with Lukuluku's own engine (headless Chrome), saved as PNG.
Usage: python3 render_looks.py <out_dir>"""
import asyncio, base64, json, sys, os, time
from playwright.async_api import async_playwright
OUT=sys.argv[1]; os.makedirs(OUT,exist_ok=True)
BASE=dict(L='L10',O='O1',H='H0',K='K0',D='D0',C='C0',M='M0',A='2.00')
HERO=dict(L='L10',O='O6',H='H1',K='K1',D='D1',C='C1',M='M2',A='2.00')
def lk(**k): d=dict(BASE); d.update(k); return d
def hk(**k): d=dict(HERO); d.update(k); return d
JOBS=[]
B0={'exp':0.25}
def add(name,look,sid='S1b',G=None,seed=0,w=None): JOBS.append(dict(name=name,look=look,sid=sid,G=B0 if G is None else G,seed=seed,w=w))
# Act 1 lights
for L in ['L2','L7','L10','L6','L4','L1','L3']: add(f'a_{L}',lk(L=L,O='O1'),G={'exp':0.5 if L=='L10' else 0})
for s in ['S1b','S1','S2','S3','S4']: add(f'scene_{s}',lk(L='L3',O='O1',C='C1'),sid=s,w=768,G={})
# Act 2 build
add('b_base',lk(L='L1',O='O1'),G={})
for O in ['O5','O2','O1','O6']: add(f'b_lens_{O}',lk(O=O))
add('b_light',lk(O='O1'))
add('b_air',lk(O='O6',H='H1'))
add('b_K1',lk(O='O6',H='H1',K='K1')); add('b_D1',lk(O='O6',H='H1',K='K1',D='D1')); add('b_C1',lk(O='O6',H='H1',K='K1',D='D1',C='C1'))
for sd in range(4): add(f'b_M2_{sd}',HERO,seed=sd*37.7)
for C in ['C0','C1','C11','C2','C12','C10','C3','C9','C5','C15','C6','C13','C16','C7','C8','C4','C14']: add(f'col_{C}',hk(C=C,M='M0'),w=512)
for M in ['M1','M2','M6','M3','M4','M5','M7','M8','M9','M10','M0']: add(f'med_{M}',hk(M=M),w=768)
# grade move: 24 steps
for i in range(24):
    t=i/23; e=t*t*(3-2*t)
    add(f'grade_{i:02d}',HERO,G=dict(exp=0.25+0.3*e,bk=-0.25*e,wh=0.12*e,temp=0.14*e,sat=1+0.15*e,hi=-0.1*e),seed=i*11.3)
# montage looks for "every film you can imagine"
MONT=[lk(L='L6',O='O4',C='C9',M='M0'),lk(L='L5',O='O3',C='C5'),lk(L='L5',O='O2',C='C16',M='M3'),lk(L='L10',O='O7',C='C8',M='M2'),
      lk(L='L2',O='O6',C='C4',M='M6'),lk(L='L9',O='O1',C='C6',M='M8'),lk(L='L3',O='O6',C='C7',D='D2'),lk(L='L11',O='O5',C='C12',M='M5'),
      lk(L='L1',O='O6',C='C3',D='D4'),lk(L='L4',O='O3',C='C2',M='M2'),lk(L='L6',O='O6',C='C10',M='M4'),lk(L='L7',O='O4',C='C11',K='K2')]
for i,m in enumerate(MONT): add(f'mont_{i:02d}',m,G={'exp':0.2})
GRADED=dict(exp=0.55,bk=-0.25,wh=0.12,temp=0.14,sat=1.15,hi=-0.1)
add('hero_graded',HERO,G=GRADED,seed=3)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':1400,'height':900}); pg.on('pageerror',lambda e: print('ERR',e))
        await pg.goto('http://localhost:8765/index.html'); await pg.wait_for_timeout(4000)
        t0=time.time()
        for j in JOBS:
            fn=f"{OUT}/{j['name']}.png"
            if os.path.exists(fn): continue
            url=await pg.evaluate("""async j=>{const G=ensureGradeShape(Object.assign(cloneG(GRADE0),j.G));
              const c=document.createElement('canvas'); await renderLook(Object.assign({},j.look,{G,seed:j.seed}),j.sid,c);
              let out=c; if(j.w){out=document.createElement('canvas');out.width=j.w;out.height=j.w/2;const x=out.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(c,0,0,out.width,out.height);}
              return out.toDataURL('image/png');}""",j)
            open(fn,'wb').write(base64.b64decode(url.split(',')[1]))
        print(len(JOBS),'looks in',round(time.time()-t0),'s')
        # the hero LUT (graded) and the hero prompt, straight from the app
        await pg.evaluate("""j=>{Object.assign(STATE,j.look); STATE.scenes=['S1b']; STATE.G=ensureGradeShape(Object.assign(cloneG(GRADE0),j.G)); STATE.A='2.39';
           Object.assign(STATE.cam,{size:'medium close-up',angle:'eye level',pos:'three-quarter view',frame:'rule of thirds',move:'slow push-in'}); document.querySelector('#pStyle').value='video'; updatePrompt();}""",dict(look=HERO,G=GRADED))
        json.dump({'prompt':await pg.input_value('#prompt')},open(f'{OUT}/hero_prompt.json','w'),indent=1)
        async with pg.expect_download() as d: await pg.click('#exportLut')
        await (await d.value).save_as(f'{OUT}/hero.cube'); print('prompt + LUT saved')
        await b.close()
asyncio.run(main())
