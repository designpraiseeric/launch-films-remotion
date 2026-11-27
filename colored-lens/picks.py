import json,re,sys
t=json.load(open('src/timeline.json')); L={l['id']:l for l in t['lines']}
def c(i,w,n=0):
    ws=[x for x in L[i]['words'] if re.sub('[^a-z0-9]','',x['w'].lower()).startswith(w)]
    return round(ws[n]['t']*30)-1
P={'a1':12,'a2':c('c1','color')+6,'t0':c('c2','colored')-10,'t1':c('c2','colored')+4,'t2':c('c2','lens')+12,'t3':c('c2','language')+10,
'i0':c('c3','thirteen')-8,'i1':c('c3','what')+6,'i4':c('c3','auteurs')+2,'i5':c('c3','classic'),'g0':c('c4','and')-2,'e0':c('c5','one')-4,
'r1':c('c6','films')+6,'r2':c('c6','each')-4,'r3':c('c6','each')+8,'r4':c('c6','filmgrab')+4,'d0':c('c7','every')-2,
'u1':c('c8','project'),'u2':c('c8','filter')+10,'u3':c('c8','copy')+4,'w1':c('c10','download')+10,'w2':c('c10','home')+10,'w3':c('c10','anywhere')+8,
'z1':c('c11','colored')+6,'z2':c('c11','saying')+40}
sel=sys.argv[1].split(',') if len(sys.argv)>1 else list(P)
print(' '.join(f'{k}:{P[k]}' for k in sel))
