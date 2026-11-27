"""Single source of truth for timing: word onsets -> cut frames (onset - 1 frame). Writes public/beats.json."""
import json,re
FPS=30
V=json.load(open('../public/audio/vo_timing.json')); L={l['id']:l for l in V['lines']}
def w(line,word,nth=0):
    hits=[x for x in L[line]['words'] if re.sub(r'[^\w]','',x['w']).lower()==word.lower()]
    return hits[nth]['t']
def cut(line,word,nth=0): return max(0,round(w(line,word,nth)*FPS)-1)
def f(t): return round(t*FPS)
B={
 # act 1
 'light':cut('a1','light'),'falls':cut('a2','falls'),'hides':cut('a3','hides'),
 'says':cut('a4','says'),'person':cut('a4','person'),'standing':cut('a4','standing'),'in_it':cut('a4','in'),
 'iris_out':f(L['a4']['start']+L['a4']['dur'])+6,
 'title':cut('a5','Lukuluku'),'lookLab':cut('a5','look'),
 'realFaces':cut('a6','real'),'before':cut('a6','before'),'frame':cut('a6','frame'),
 # act 2
 'act2':f(L['b1']['start'])-4,'every':cut('b1','Every'),'choices':cut('b1','choices'),'set':cut('b1','set'),
 'theLight':cut('b2','light'),'theLens':cut('b3','lens'),'theAir':cut('b4','air'),
 'rendered':cut('b5','rendered'),'hundreds':cut('b5','Hundreds'),
 'then':cut('b6','Then'),'after':cut('b6','after'),
 'vintage':cut('b7','Vintage'),'mist':cut('b7','Mist'),'print':cut('b7','Print'),'thirty':cut('b7','Thirty'),
 'seventeen':cut('b8','Seventeen'),'eleven':cut('b9','Eleven'),'sixty':cut('b9','sixty'),'vhs':cut('b9','VHS'),
 'gradeThen':cut('b10','Then'),'grade':cut('b10','grade'),'gradeEnd':f(L['b10']['start']+L['b10']['dur']),
 # act 3
 'act3':f(L['c1']['start'])-3,'code':cut('c1','code'),'loud':cut('c1','loud'),
 'hand':cut('c2','Hand'),'lut':cut('c2','LUT'),
 'orAI':cut('c3','or'),'prompt':cut('c3','prompt'),
 'sameFace':cut('c4','Same'),'sameLight':cut('c4','Same',1),'everyFilm':cut('c4','Every'),'imagine':cut('c4','imagine'),
 'endIris':f(L['c4']['start']+L['c4']['dur'])+3,
 'endTitle':cut('c5','Lukuluku'),'free':cut('c5','Free'),'android':cut('c5','Android'),
}
B['total']=f(V['total'])+30
B['fps']=FPS
B['words']=[{'w':x['w'],'f':f(x['t']),'line':l['id']} for l in V['lines'] for x in l['words']]
B['lines']=[{'id':l['id'],'from':f(l['start']),'to':f(l['start']+l['dur']),'text':l['text']} for l in V['lines']]
json.dump(B,open('../public/beats.json','w'),indent=1)
print({k:v for k,v in B.items() if k not in('words','lines')})
