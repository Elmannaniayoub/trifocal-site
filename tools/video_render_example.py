import subprocess,os,sys
ENC=['-c:v','libx264','-crf','20','-preset','veryfast','-pix_fmt','yuv420p','-r','30','-an']
SIZE={}
def size(s):
    if s not in SIZE:
        o=subprocess.check_output(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=width,height','-of','csv=p=0',f'src/{s}.mp4']).decode().split(',')
        SIZE[s]=(int(o[0]),int(o[1]))
    return SIZE[s]
# shot: (src, start, end, zoom, ox, oy)   crop = zoom*W x zoom*H at (ox*W, oy*H)
V1=('v1',.86,.07,.12); V2=('v2',.92,.04,.04); V3=('v3',.92,.04,.04); V5=('v5',.86,.07,.1); V6=('v6',.64,.3,.18)
def S(c,a,b,**k):
    s,z,ox,oy=c; return (s,a,b,k.get('z',z),k.get('ox',ox),k.get('oy',oy))
W1=('w1',.72,.14,.27); W2=('w2',.94,.03,.03); W3=('w3',.8,.1,.18)
SH={
 'B1':S(V1,1.6,2.9),'B2':S(V1,3.0,3.6),'H':S(V2,3.75,4.45),'M1':S(V5,1.6,2.9),'M2':S(V5,3.75,4.45),
 'W1a':S(W1,1.0,4.0),'W1b':S(W1,5.0,7.0),'W1c':S(W1,7.0,10.0),
 'W2a':S(W2,0.0,2.0),'W2b':S(W2,2.2,5.8),'W2c':S(W2,6.0,7.2),'W2d':S(W2,9.9,11.6),'W2e':S(W2,16.9,18.2),'W2f':S(W2,19.2,23.4),
 'W3a':S(W3,0.2,5.5),
}
SC={
 'a1':['B1'],'a2':['W2b'],'a3':['W2d','W2e'],'a4':['W1a'],'a5':['M1'],'a6':['W3a'],
 'b1':['M1','H'],'b2':['W2c','W2a'],'b3':['W2f'],'b4':['W1b','W2e'],'b6':['W2d'],'b5':['W3a'],
 'c1':['H','B2'],'c2':['W2e','W2d'],'c3':['W1a'],'c4':['W2b'],'c5':['W1c'],'c6':['M1'],
}
def run(name):
    ins=[];fc='';lab='';dur=0
    for i,k in enumerate(SC[name]):
        s,a,b,z,ox,oy=SH[k]; W,H=size(s)
        cw,ch=int(W*z)//2*2,int(H*z)//2*2; x,y=int(W*ox),int(H*oy)
        x=min(x,W-cw); y=min(y,H-ch)
        ins+=['-ss',str(a),'-t',str(b-a),'-i',f'src/{s}.mp4']
        fc+=f"[{i}:v]setpts=PTS-STARTPTS,crop={cw}:{ch}:{x}:{y},scale=1080:1920,fps=30,setsar=1[s{i}];"
        lab+=f'[s{i}]';dur+=b-a
    dur=round(dur,3); n=len(SC[name])
    ins+=['-loop','1','-framerate','30','-t',str(dur),'-i',f'ov/{name}.png']
    fc+=lab+f"concat=n={n}:v=1:a=0[c];[{n}:v]format=rgba,fade=in:st=0:d=0.18:alpha=1[t];[c][t]overlay=0:0:format=auto,format=yuv420p[out]"
    tmp=f'sc/{name}.tmp.mp4'
    r=subprocess.run(['ffmpeg','-nostdin','-v','error','-y']+ins+['-filter_complex',fc,'-map','[out]','-t',str(dur)]+ENC+[tmp])
    if r.returncode==0: os.rename(tmp,f'sc/{name}.mp4')
    print(name,dur,r.returncode,flush=True)
if __name__=='__main__':
    for n in (sys.argv[1:] or SC): run(n)
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-framerate','30','-i','ov/end.png','-vf','format=yuv420p,loop=-1:1,trim=duration=3,fade=in:st=0:d=0.2']+ENC+['sc/end.mp4'])
