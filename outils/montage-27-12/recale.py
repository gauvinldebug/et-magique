import json,subprocess,re,unicodedata
def sil(f,d):
    o=subprocess.run(['ffmpeg','-i',f,'-af',f'silencedetect=noise=-35dB:d={d}','-f','null','-'],capture_output=True,text=True).stderr
    return list(zip([float(x) for x in re.findall(r'silence_start: ([\d.]+)',o)],[float(x) for x in re.findall(r'silence_end: ([\d.]+)',o)]))
def n(t): return re.sub(r'[^a-z]','',unicodedata.normalize('NFD',t.lower()))
EPS={'shorts-pieges-v12':['caverne'],'shorts-pieges-v17':['rappelle','age','antibiotiques','bastille','ph','kwh'],'shorts-pieges-v18':['primitive-exp','limite-exp','ln-un','derivee-ln-2x','croissance-comparee','integrale-exp'],'shorts-images-23':['tvi','convexite','binomiale']}
FAUX={}
for ep,ids in EPS.items():
    for i in ids:
        c=f'public/shorts/{ep}/transcriptions/{i}.json'; m=json.load(open(c)); f=f'public/audio/{ep}/{i}.mp3'
        fin=sil(f,0.2); log=[]
        if ep!='shorts-images-23':
            ss,se=sil(f,0.45)[0]; FAUX[(ep,i)]=round(se,2)
            q=next(k for k,w in enumerate(m) if n(w['t'])=='faux' and k>0 and n(m[k-1]['t'])=='ou')
            a=[ss-0.62,ss-0.34,ss-0.22,ss]
            if m[q]['e']>ss+0.05 or m[q-2]['s']>ss-0.3:
                log.append(('vof',m[q-2]['s'],m[q]['e']))
                m[q-2]['s']=min(m[q-2]['s'],round(a[0],2)); m[q-2]['e']=round(a[1],2); m[q-1]['s']=round(a[1],2); m[q-1]['e']=round(a[2],2); m[q]['s']=round(a[2],2); m[q]['e']=round(ss,2)
                if m[q-3]['e']>m[q-2]['s']: m[q-3]['e']=m[q-2]['s']
            m[q]['e']=min(m[q]['e'],round(ss+0.05,2))
            p=q+1
            while n(m[p]['t'])!='faux':
                m[p]['s']=m[p]['e']=round(ss,2); p+=1
            w=m[p]; nx=m[p+1]
            if not (se-0.05<=w['s']<=se+0.3):
                log.append(('Faux',w['s'],round(se,2))); w['s']=round(se,2)
            apres=[b for a_,b in fin if a_>w['s']+0.15 and a_<w['s']+0.9]
            if apres and (nx['s']<apres[0]-0.15 or nx['s']>apres[0]+0.4):
                log.append(('suite',nx['s'],round(apres[0],2))); nx['s']=round(apres[0],2)
                if nx['e']<=nx['s']+0.1: nx['e']=round(nx['s']+0.3,2)
            w['e']=round(min(max(w['e'],w['s']+0.3),max(nx['s'],w['s']+0.2)),2)
        for k,w in enumerate(m):
            for a_,b in fin:
                if a_+0.08<w['s']<b-0.08:
                    log.append((w['t'],w['s'],round(b,2))); w['s']=round(b,2); w['e']=max(w['e'],round(b+0.12,2))
            if k and m[k-1]['e']>w['s']: m[k-1]['e']=w['s']
        for k in range(1,len(m)):
            if m[k]['s']<m[k-1]['s']: m[k]['s']=m[k-1]['s']
            if m[k]['e']<m[k]['s']: m[k]['e']=round(m[k]['s']+0.1,2)
        json.dump(m,open(c,'w'),ensure_ascii=False,indent=0); print(i,log)
json.dump({f'{a}/{b}':v for (a,b),v in FAUX.items()},open('/tmp/claude-0/-home-user/4aa453ae-6d7f-5c5c-aea0-4cf36633468e/scratchpad/asm/faux.json','w'))
