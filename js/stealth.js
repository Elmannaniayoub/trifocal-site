/* black transparent watch: stealth hangar – red lasers, light strips, hex floor, black smoke */
SCN(function(S){var W=S.W,H=S.H;
S.top=new Image();S.top.src='../img/bg/hangar-top.jpg';
/* hex floor tile */
var hx=document.createElement('canvas');hx.width=W*1.6;hx.height=H*.42;var x=hx.getContext('2d'),r=13,dx=r*Math.sqrt(3),dy=r*1.5;
x.strokeStyle='rgba(120,120,130,.35)';x.lineWidth=1;S.hc=[];
for(var row=0;row*dy<hx.height+r;row++)for(var col=0;col*dx<hx.width+dx;col++){var cx=col*dx+(row%2?dx/2:0),cy=row*dy;x.beginPath();for(var k=0;k<6;k++){var a=Math.PI/6+k*Math.PI/3;x.lineTo(cx+r*.92*Math.cos(a),cy+r*.92*Math.sin(a))}x.closePath();x.stroke();if(Math.random()<.06)S.hc.push([cx,cy,Math.random()*9])}
S.hex=hx;S.sm=SPR(170,'rgba(55,55,60,.55)');S.rg=SPR(200,'rgba(255,30,30,.45)');
S.strips=[];for(var i=0;i<9;i++)S.strips.push({x:Math.random(),y:.12+Math.random()*.55,w:40+Math.random()*110,z:.3+Math.random()*.9,p:Math.random()*9,on:Math.random()<.8});
S.smk=[];for(i=0;i<10;i++)S.smk.push({x:Math.random()*W,y:H*(.7+Math.random()*.35),s:1+Math.random()*1.6,v:.15+Math.random()*.3});
S.sk=[];for(i=0;i<26;i++)S.sk.push({x:Math.random()*W,y:Math.random()*H,v:.2+Math.random()*.6,p:Math.random()*9})},
function(S){var c=S.cx,W=S.W,H=S.H,t=S.t,tx=S.tx,ty=S.ty,sp=S.sp;
c.fillStyle='#050405';c.fillRect(0,0,W,H);var hb=S.drawBG(.28,sp*.25);
/* hangar structure at the top */
if(!hb&&S.top.complete&&S.top.naturalWidth){var iw=W*1.35,ih=iw*S.top.naturalHeight/S.top.naturalWidth;c.globalAlpha=.55;c.drawImage(S.top,(W-iw)/2-tx*12,-ty*8-sp*40,iw,ih);c.globalAlpha=1;
var fg=c.createLinearGradient(0,ih*.4,0,ih);fg.addColorStop(0,'rgba(5,4,5,0)');fg.addColorStop(1,'rgba(5,4,5,1)');c.fillStyle=fg;c.fillRect(0,0,W,ih+2)}
c.globalCompositeOperation='lighter';
/* red light strips (depth parallax, flicker on) */
if(!hb)S.strips.forEach(function(s){var fl=s.on?(.75+Math.sin(t*3+s.p)*.1+(Math.random()<.004?-.6:0)):Math.max(0,Math.sin(t*.4+s.p))*.8;var px=s.x*W*1.2-W*.1-tx*30*s.z,py=s.y*H-ty*14*s.z-sp*H*.25*s.z,w=s.w*s.z,h=3+3*s.z;
c.fillStyle='rgba(255,40,30,'+(.18*fl)+')';c.fillRect(px-6,py-6,w+12,h+12);c.fillStyle='rgba(255,60,45,'+(.85*fl)+')';c.fillRect(px,py,w,h);c.fillStyle='rgba(255,200,190,'+(.5*fl)+')';c.fillRect(px+2,py+h/2-1,w-4,1.5)});
/* hex floor with red pulse */
var fy=H-S.hex.height+H*.06-ty*6;c.globalCompositeOperation='source-over';if(!hb){c.globalAlpha=.9;c.drawImage(S.hex,-(S.hex.width-W)/2-tx*20,fy);c.globalAlpha=1;
var fl2=c.createLinearGradient(0,fy,0,fy+S.hex.height*.5);fl2.addColorStop(0,'rgba(5,4,5,1)');fl2.addColorStop(1,'rgba(5,4,5,0)');c.fillStyle=fl2;c.fillRect(0,fy-2,W,S.hex.height*.5)}
c.globalCompositeOperation='lighter';var pr=(t*.35)%1.4;
if(!hb)S.hc.forEach(function(h){var px=h[0]-(S.hex.width-W)/2-tx*20,py=h[1]+fy,d=Math.abs(px/W-pr);var a=Math.max(0,.6-d*3)+Math.max(0,Math.sin(t*2+h[2]))*.15;if(a<.03)return;c.fillStyle='rgba(255,40,30,'+a+')';c.beginPath();c.arc(px,py,4,0,7);c.fill()});
/* red glow from below + laser scanning down the page */
c.globalAlpha=hb?.5+Math.sin(t*1.5)*.15:1;c.drawImage(S.rg,-150-tx*20,H-260,W+300,420);c.globalAlpha=1;
var ly=((t*.16)%1)*H*1.2-H*.1;[[14,.06],[6,.14],[1.4,.6]].forEach(function(q){c.fillStyle='rgba(255,40,30,'+q[1]+')';c.fillRect(0,ly-q[0]/2,W,q[0])});
var sy=H*(.2+sp*.6);
/* sparks */
S.sk.forEach(function(k){k.y-=k.v;k.x+=Math.sin(t+k.p)*.3;if(k.y<-10){k.y=H+10;k.x=Math.random()*W}var a=.3+.4*Math.sin(t*3+k.p);c.fillStyle='rgba(255,70,50,'+a+')';c.fillRect(k.x-tx*15,k.y-sp*60,1.6,1.6)});
c.globalCompositeOperation='source-over';
/* black smoke */
S.smk.forEach(function(m){m.x+=m.v;if(m.x>W+300)m.x=-300;var z=170*m.s;c.globalAlpha=.8;c.drawImage(S.sm,m.x-z-tx*25,m.y-z*.6+Math.sin(t*.3+m.s)*10,z*2,z*1.2)});c.globalAlpha=1;
var vg=c.createRadialGradient(W/2,H/2,H*.25,W/2,H/2,H*.8);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.75)');c.fillStyle=vg;c.fillRect(0,0,W,H)});
