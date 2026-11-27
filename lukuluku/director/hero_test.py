import asyncio,base64,os
from playwright.async_api import async_playwright
C=[('L10',0.5),('L10',0.9),('L2',0.4),('L7',-0.4),('L8',0.6),('L3',-0.3),('L4',0.3),('L5',0)]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(); await pg.goto('http://localhost:8765/index.html'); await pg.wait_for_timeout(4000)
        os.makedirs('/home/claude/vid/hero',exist_ok=True)
        for L,e in C:
            u=await pg.evaluate("""async j=>{const G=ensureGradeShape(Object.assign(cloneG(GRADE0),{exp:j.e}));const c=document.createElement('canvas');
             await renderLook({L:j.L,O:'O6',H:'H1',K:'K1',D:'D1',C:'C1',M:'M2',A:'2.39',G,seed:1},'S1b',c);const o=document.createElement('canvas');o.width=768;o.height=384;o.getContext('2d').drawImage(c,0,0,768,384);return o.toDataURL('image/jpeg',.9)}""",dict(L=L,e=e))
            open(f'/home/claude/vid/hero/{L}_{e}.jpg','wb').write(base64.b64decode(u.split(',')[1]))
        await b.close()
asyncio.run(main())
