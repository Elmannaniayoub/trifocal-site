import subprocess,numpy as np,wave,os,sys
SR=48000
exec(open('/home/claude/n2/final.py').read().split("S={'w'")[0])
S={'w':whoosh(),'p':pop(),'d':ding()}
def dur(f):return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
def make(name,scenes,audio):
    A=dur(audio); files=[f'sc/{s}.mp4' for s in scenes]; ds=[dur(f) for f in files]; T=sum(ds)
    k=max(0.75,A/T)
    open('tmp.txt','w').write(''.join(f"file '{f}'\n" for f in files))
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','concat','-safe','0','-i','tmp.txt','-vf',f'setpts={k:.4f}*PTS,fps=30','-c:v','libx264','-crf','20','-preset','veryfast','-pix_fmt','yuv420p','-an','body.mp4'])
    open('tmp2.txt','w').write("file 'body.mp4'\nfile 'sc/end.mp4'\n")
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','concat','-safe','0','-i','tmp2.txt','-c','copy','full_v.mp4'])
    TT=dur('full_v.mp4'); a=np.zeros(int((TT+1.5)*SR)); t=0
    def add(x,at):
        s=S[x];i=int(at*SR);a[i:i+len(s)]+=s[:len(a)-i]
    for s,d in zip(scenes+['end'],[x*k for x in ds]+[3]):
        if t>0: add('w',max(0,t-0.15))
        if s=='end': add('d',t+0.06)
        t+=d
    a=a[:int(TT*SR)];a=a/max(1,np.abs(a).max()/0.9)
    with wave.open('sfx.wav','wb') as w:
        w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((a*32767).astype('<i2').tobytes())
    out=f'{name}_VO.mp4'
    r=subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i','full_v.mp4','-i','sfx.wav','-i',audio,'-filter_complex','[1:a]volume=0.35[s];[2:a]aresample=48000[v];[s][v]amix=inputs=2:duration=first:normalize=0,alimiter[a]','-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','160k','-movflags','+faststart','tmp_'+out])
    if r.returncode==0: os.rename('tmp_'+out,out)
    print(out,round(A,2),round(T,2),round(k,2),round(TT,2),r.returncode)


make('TrifOcal_White99_TryFirst',['a1','a2','a3','a4','a5','a6'],'/mnt/user-data/uploads/3b2db24a-Generated_Audio_December_04_2026_-_8_57AM.wav')
make('TrifOcal_White99_SecondFor50',['b1','b2','b3','b4','b6','b5'],'/mnt/user-data/uploads/a1c9ffb4-Generated_Audio_December_04_2026_-_8_57AM_1.wav')
make('TrifOcal_White99_LuxuryLook',['c1','c2','c3','c4','c5','c6'],'/mnt/user-data/uploads/42a7651e-Generated_Audio_December_04_2026_-_8_58AM.wav')
