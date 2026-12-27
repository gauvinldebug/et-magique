import json,re,unicodedata,difflib,subprocess,os,sys,numpy as np,soundfile as sf
from faster_whisper import WhisperModel
S='/tmp/claude-0/-home-user/4aa453ae-6d7f-5c5c-aea0-4cf36633468e/scratchpad/'
V='/mnt/project-files/maths-et-magique/voix-clone/vacances-omnivoice/'
CAP=0.35; LAT=0.6; ILES=[]
wm=WhisperModel(os.path.expanduser('~/.cache/whisper-small-ct2'),device='cpu',compute_type='int8')
def norm(s):
    s=unicodedata.normalize('NFD',s.lower()); s=''.join(c for c in s if unicodedata.category(c)!='Mn')
    return re.sub(r'[^a-z0-9]+',' ',s).split()
def sim(a,b): return difflib.SequenceMatcher(None,norm(a),norm(b)).ratio()
OVR=json.load(open(S+'asm/ovr.json')) if os.path.exists(S+'asm/ovr.json') else {}
def runs(x,sr,seuil=0.02,mini=0.08):
    w=int(0.01*sr); en=np.array([np.abs(x[k:k+w]).max() for k in range(0,len(x)-w,w)]); sil=list(en<seuil)+[False]
    out=[];c=None
    for k,v in enumerate(sil):
        if v and c is None: c=k
        if not v and c is not None:
            if (k-c)*0.01>=mini: out.append((c*0.01,k*0.01))
            c=None
    return out,len(en)*0.01
def process(x,sr,piege):
    rs,dur=runs(x,sr)
    lat=None
    if piege:
        segs,_=wm.transcribe(x if sr==16000 else np.interp(np.arange(0,len(x),sr/16000),np.arange(len(x)),x).astype(np.float32),language='fr',word_timestamps=True,beam_size=5)
        ws=[w for s in segs for w in s.words]
        tv=next((w.start for i,w in enumerate(ws[:-2]) if norm(w.word)==['vrai'] and norm(ws[i+1].word)==['ou']),None)
        if tv is not None:
            rr=[r for r in runs(x,sr,0.02,0.06)[0]]
            isl=[(rr[k][1],rr[k+1][0],k) for k in range(len(rr)-1)]
            for n_,(a0,a1,k) in enumerate(isl):
                if n_==0: continue
                p0,p1,_=isl[n_-1]
                if 0.15<=a1-a0<=0.7 and 0.4<=p1-p0<=1.4 and tv-0.6<=p0<=tv+0.6:
                    lat=rr[k]; ILES.append((round(p0,2),round(p1,2),round(a0,2),round(a1,2))); break
        if lat is None: print('   !! pas de creux avant Faux', tv, [(round(a,2),round(b,2)) for a,b in runs(x,sr,0.02,0.06)[0] if tv and tv-1<a<tv+3])
    out=[];q=0;n05=0
    start=rs[0][1]-0.03 if rs and rs[0][0]<0.02 else 0
    end=rs[-1][0]+0.08 if rs and rs[-1][1]>dur-0.03 else dur
    q=int(max(0,start)*sr)
    for r in rs:
        if r[0]<0.02 or r[1]>dur-0.03: continue
        g=r[1]-r[0]; cible=LAT if r==lat else min(g,CAP)
        if g>=0.5 and r!=lat: n05+=1
        mid=int((r[0]+r[1])/2*sr)
        if cible<g:
            a=int((r[0]+cible/2)*sr); b=int((r[1]-cible/2)*sr); out.append(x[q:a]); q=b
        elif cible>g:
            out.append(x[q:mid]); out.append(np.zeros(int((cible-g)*sr),np.float32)); q=mid
    out.append(x[q:int(end*sr)])
    return np.concatenate(out),n05,(round(lat[0],2),round(lat[1]-lat[0],2)) if lat else None
for v,ep in ((11,None),(12,'shorts-pieges-v18'),(13,'shorts-images-23')):
    R=json.load(open(S+f'takes/v{v}/takes/takes.json')) if os.path.exists(S+f'takes/v{v}/takes/takes.json') else json.load(open(S+f'takes/v{v}/takes.json'))
    T=json.load(open(V+f'v{v}/textes.json')); base=S+f'takes/v{v}/takes/'
    for cle,L in T.items():
        piege=cle.startswith(('p12','p17','p18')); segs=[];choix=[]
        for pi in range(len(L)):
            ks=sorted(k for k in R if k.startswith(f"{cle}/{pi:02d}_"))
            cons={k:np.mean([sim(R[k]['whisper'],R[j]['whisper']) for j in ks if j!=k]) for k in ks}
            fid={k:sim(R[k]['whisper'],L[pi]) for k in ks}
            sc={k:fid[k]+0.5*cons[k]+(0.02 if '_R' in k else 0) for k in ks}
            ordre=sorted(ks,key=lambda k:-sc[k])
            if f'{cle}/{pi:02d}' in OVR: ordre=[f"{cle}/{pi:02d}_"+OVR[f'{cle}/{pi:02d}']]
            besoin=piege and 'Vrai ou faux ? Faux' in L[pi]
            for k in ordre:
                x,sr=sf.read(base+k+'.wav',dtype='float32'); x=x[:,0] if x.ndim>1 else x
                y,n05,lat=process(x,sr,besoin)
                if lat or not besoin: break
                print('   prise ecartee',k)
            choix.append(k); segs.append(y)
            if pi<len(L)-1: segs.append(np.zeros(int((LAT if cle=='p12-caverne' else 0.35)*sr),np.float32))
            print(cle,pi,'->',k.split('_')[1],'lat',lat,'iles',ILES[-1] if besoin and ILES else None,'pauses>=0.5:',n05)
            for j in ks: print('    ',j.split('_')[1],round(fid[j],3),round(cons[j],3),round(R[j]['duree_s'],1),'|',R[j]['whisper'])
        y=np.concatenate(segs); y=y/np.abs(y).max()*0.89
        e,i=('shorts-pieges-v12','caverne') if cle=='p12-caverne' else ('shorts-pieges-v17',cle[4:]) if cle.startswith('p17') else (ep,cle[4:])
        os.makedirs(f'/home/user/rm/public/audio/{e}',exist_ok=True)
        sf.write(S+f'asm/{cle}.wav',y,sr)
        subprocess.run(['ffmpeg','-v','error','-y','-i',S+f'asm/{cle}.wav','-ar','44100','-b:a','192k',f'/home/user/rm/public/audio/{e}/{i}.mp3'],check=True)
        print('==',cle,round(len(y)/sr,1),'s')
