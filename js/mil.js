/* Trif-Ocal – military "war room" scene: living map, radar, route, lamp, dust + scroll animations */
(function(){
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var cv=document.getElementById('scn');if(!cv)return;
var S0={},cx=cv.getContext('2d'),W,H,D=Math.min(window.devicePixelRatio||1,1.25),map,mapW,mapH,t0=performance.now();
var tx=0,ty=0,gx=0,gy=0,sp=0;
/* ---------- value noise for contour map ---------- */
var P=[];for(var i=0;i<512;i++)P[i]=Math.random();
function hs(x,y){return P[((x*73856093)^(y*19349663))&511]}
function sm(t){return t*t*(3-2*t)}
function vn(x,y){var xi=Math.floor(x),yi=Math.floor(y),xf=sm(x-xi),yf=sm(y-yi);
var a=hs(xi,yi),b=hs(xi+1,yi),c=hs(xi,yi+1),d=hs(xi+1,yi+1);return a+(b-a)*xf+(c-a)*yf+(a-b-c+d)*xf*yf}
function fb(x,y){return vn(x,y)*.6+vn(x*2.1,y*2.1)*.28+vn(x*4.3,y*4.3)*.12}
function buildMap(){
mapW=Math.round(W*1.5);mapH=Math.round(H*1.5);map=document.createElement('canvas');map.width=mapW;map.height=mapH;
var m=map.getContext('2d'),S=7,cols=Math.ceil(mapW/S)+1,rows=Math.ceil(mapH/S)+1,v=new Float32Array(cols*rows);
for(var y=0;y<rows;y++)for(var x=0;x<cols;x++)v[y*cols+x]=fb(x*S/170,y*S/170);
/* grid */
m.strokeStyle='rgba(224,178,94,.10)';m.lineWidth=1;
for(var g=0;g<mapW;g+=90){m.beginPath();m.moveTo(g,0);m.lineTo(g,mapH);m.stroke()}
for(g=0;g<mapH;g+=90){m.beginPath();m.moveTo(0,g);m.lineTo(mapW,g);m.stroke()}
m.fillStyle='rgba(224,178,94,.32)';m.font='9px monospace';
for(var gy2=90,k=0;gy2<mapH;gy2+=180,k++)for(var gx2=90,j=0;gx2<mapW;gx2+=180,j++)m.fillText(String.fromCharCode(65+(j%26))+(k+1),gx2+4,gy2-4);
/* contours (marching squares) */
for(var L=1;L<14;L++){var lv=.18+L*.05;m.strokeStyle=L%4==0?'rgba(236,190,110,.42)':'rgba(224,170,90,.22)';m.lineWidth=L%4==0?1.6:1;m.beginPath();
for(y=0;y<rows-1;y++)for(x=0;x<cols-1;x++){var a=v[y*cols+x],b=v[y*cols+x+1],c=v[(y+1)*cols+x+1],d=v[(y+1)*cols+x];
var id=(a>lv?8:0)|(b>lv?4:0)|(c>lv?2:0)|(d>lv?1:0);if(id==0||id==15)continue;
var X=x*S,Y=y*S,
T=[X+S*(lv-a)/(b-a),Y],R=[X+S,Y+S*(lv-b)/(c-b)],B=[X+S*(lv-d)/(c-d),Y+S],Lf=[X,Y+S*(lv-a)/(d-a)];
var segs={1:[Lf,B],2:[B,R],3:[Lf,R],4:[T,R],5:[T,Lf,B,R],6:[T,B],7:[T,Lf],8:[T,Lf],9:[T,B],10:[T,R,Lf,B],11:[T,R],12:[Lf,R],13:[B,R],14:[Lf,B]}[id];
for(var q=0;q<segs.length;q+=2){m.moveTo(segs[q][0],segs[q][1]);m.lineTo(segs[q+1][0],segs[q+1][1])}}
m.stroke()}
}
/* route across the map (fraction coords) */
var RT=[[.12,.08],[.3,.18],[.22,.33],[.55,.42],[.72,.36],[.82,.55],[.5,.66],[.35,.8],[.62,.92]];
/* dust */
var DU=[];function mkDust(){DU=[];for(var i=0;i<46;i++)DU.push({x:Math.random()*W,y:Math.random()*H,z:.3+Math.random()*.9,r:.6+Math.random()*1.8,vx:(Math.random()-.5)*.12,vy:-.05-Math.random()*.18,p:Math.random()*6})}
/* radar blips */
var BL=[];for(i=0;i<7;i++)BL.push({a:Math.random()*6.283,d:.25+Math.random()*.7,l:0});
function rs(){W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D;cv.style.width=W+'px';cv.style.height=H+'px';cx.setTransform(D,0,0,D,0,0);buildMap();mkDust()}
rs();var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(rs,200)});
/* tilt (phone gyro or finger/mouse) */
addEventListener('deviceorientation',function(e){if(e.gamma==null)return;gx=Math.max(-1,Math.min(1,e.gamma/25));gy=Math.max(-1,Math.min(1,(e.beta-45)/25))});
addEventListener('pointermove',function(e){gx=e.clientX/W*2-1;gy=e.clientY/H*2-1},{passive:true});
function prog(){var h=document.documentElement.scrollHeight-H;return h>0?scrollY/h:0}
function frame(now){
var t=(now-t0)/1000;tx+=(gx-tx)*.05;ty+=(gy-ty)*.05;sp+=(prog()-sp)*.08;
cx.fillStyle='#120b05';cx.fillRect(0,0,W,H);var hb=false;if(BGI.complete&&BGI.naturalWidth){var iw=BGI.naturalWidth,ih=BGI.naturalHeight,k=Math.max(W/iw,H/ih)*(1.12+Math.sin(t*.08)*.02),bw=iw*k,bh=ih*k;cx.drawImage(BGI,(W-bw)/2-tx*14,(H-bh)/2-ty*10-(sp-.5)*H*.06,bw,bh);cx.fillStyle='rgba(0,0,0,.32)';cx.fillRect(0,0,W,H);hb=true}
/* map with parallax */
var ox=-(mapW-W)/2-tx*28+Math.sin(t*.05)*30,oy=-(mapH-H)*sp*.9-ty*18-(mapH-H)*.05;
cx.globalAlpha=hb?.35:1;cx.drawImage(map,ox,oy);cx.globalAlpha=1;
/* route drawn with scroll progress */
var pts=RT.map(function(p){return[ox+p[0]*mapW,oy+p[1]*mapH]}),seg=[0],tot=0;
for(var i=1;i<pts.length;i++){tot+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);seg.push(tot)}
var want=tot*Math.min(1,.12+sp*1.05),hx=pts[0][0],hy=pts[0][1];
cx.save();cx.strokeStyle='rgba(222,62,44,.85)';cx.lineWidth=2.2;cx.setLineDash([7,6]);cx.lineDashOffset=-t*14;cx.beginPath();cx.moveTo(pts[0][0],pts[0][1]);
for(i=1;i<pts.length;i++){if(seg[i]<=want){cx.lineTo(pts[i][0],pts[i][1]);hx=pts[i][0];hy=pts[i][1]}else{var f=(want-seg[i-1])/(seg[i]-seg[i-1]);hx=pts[i-1][0]+(pts[i][0]-pts[i-1][0])*f;hy=pts[i-1][1]+(pts[i][1]-pts[i-1][1])*f;cx.lineTo(hx,hy);break}}
cx.stroke();cx.setLineDash([]);
/* waypoints */
for(i=0;i<pts.length;i++)if(seg[i]<=want){cx.fillStyle='rgba(255,90,60,.9)';cx.beginPath();cx.arc(pts[i][0],pts[i][1],3,0,7);cx.fill()}
/* target X at end */
var e=pts[pts.length-1];cx.strokeStyle='rgba(255,80,55,.75)';cx.lineWidth=2.5;cx.beginPath();cx.moveTo(e[0]-9,e[1]-9);cx.lineTo(e[0]+9,e[1]+9);cx.moveTo(e[0]+9,e[1]-9);cx.lineTo(e[0]-9,e[1]+9);cx.stroke();
/* pulsing head */
var pr=(t*1.2)%1;cx.strokeStyle='rgba(255,90,60,'+(1-pr)+')';cx.lineWidth=2;cx.beginPath();cx.arc(hx,hy,5+pr*22,0,7);cx.stroke();
cx.fillStyle='#ff5a3c';cx.beginPath();cx.arc(hx,hy,4.5,0,7);cx.fill();cx.restore();
if(!hb){/* radar */
var rx=W*.14-tx*10,ry=H*.86-ty*8,rr=Math.min(W,H)*.42,ang=t*1.1%6.283;
cx.save();cx.translate(rx,ry);cx.strokeStyle='rgba(140,220,120,.16)';cx.lineWidth=1;
for(i=1;i<=4;i++){cx.beginPath();cx.arc(0,0,rr*i/4,0,7);cx.stroke()}
cx.beginPath();cx.moveTo(-rr,0);cx.lineTo(rr,0);cx.moveTo(0,-rr);cx.lineTo(0,rr);cx.stroke();
var gr=cx.createRadialGradient(0,0,0,0,0,rr);gr.addColorStop(0,'rgba(150,240,120,.30)');gr.addColorStop(1,'rgba(150,240,120,0)');
for(i=0;i<18;i++){cx.fillStyle='rgba(140,230,110,'+(.14*(1-i/18))+')';cx.beginPath();cx.moveTo(0,0);cx.arc(0,0,rr,ang-(i+1)*.045,ang-i*.045);cx.closePath();cx.fill()}
cx.strokeStyle='rgba(170,255,140,.55)';cx.lineWidth=1.5;cx.beginPath();cx.moveTo(0,0);cx.lineTo(Math.cos(ang)*rr,Math.sin(ang)*rr);cx.stroke();
BL.forEach(function(b){var df=((ang-b.a)%6.283+6.283)%6.283;if(df<.06)b.l=1;b.l*=.985;if(b.l>.03){cx.fillStyle='rgba(180,255,150,'+b.l+')';cx.beginPath();cx.arc(Math.cos(b.a)*rr*b.d,Math.sin(b.a)*rr*b.d,2.6,0,7);cx.fill()}});
cx.restore()}
/* warm lamp + flicker */
var fl=.86+Math.sin(t*9.3)*.04+Math.sin(t*23.7)*.03+(Math.random()<.012?-.25:0);
var lg=cx.createRadialGradient(W*.2+tx*20,-H*.05,0,W*.2+tx*20,-H*.05,H*.95);
lg.addColorStop(0,'rgba(255,200,115,'+(.42*fl)+')');lg.addColorStop(.35,'rgba(255,150,55,'+(.14*fl)+')');lg.addColorStop(1,'rgba(0,0,0,0)');
cx.globalCompositeOperation='lighter';cx.fillStyle=lg;cx.fillRect(0,0,W,H);
/* light beams */
cx.save();cx.translate(W*.2+tx*20,-H*.05);for(i=0;i<4;i++){var ba=1.05+i*.22+Math.sin(t*.25+i)*.05;cx.rotate(0);cx.fillStyle='rgba(255,190,110,'+(.035*fl)+')';cx.beginPath();cx.moveTo(0,0);cx.lineTo(Math.cos(ba-.05)*H*1.4,Math.sin(ba-.05)*H*1.4);cx.lineTo(Math.cos(ba+.05)*H*1.4,Math.sin(ba+.05)*H*1.4);cx.closePath();cx.fill()}cx.restore();
/* dust */
DU.forEach(function(d){d.x+=d.vx+Math.sin(t*.6+d.p)*.08;d.y+=d.vy;if(d.y<-10){d.y=H+10;d.x=Math.random()*W}if(d.x<-10)d.x=W+10;if(d.x>W+10)d.x=-10;
var px=d.x-tx*16*d.z,py=d.y-ty*12*d.z-sp*60*d.z,dl=Math.hypot(px-W*.2,py+H*.05)/H,a=Math.max(.12,1-dl)*(.55+.45*Math.sin(t*2+d.p));
cx.fillStyle='rgba(255,214,150,'+a+')';cx.beginPath();cx.arc(px,py,d.r*d.z,0,7);cx.fill()});
cx.globalCompositeOperation='source-over';
/* vignette */
var vg=cx.createRadialGradient(W/2,H/2,H*.25,W/2,H/2,H*.8);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.78)');cx.fillStyle=vg;cx.fillRect(0,0,W,H);
/* compass needle (DOM) */
if(ndl)ndl.style.transform='rotate('+(sp*720+Math.sin(t*1.7)*6-tx*25)+'deg)';
if(hero){hero.style.transform='perspective(900px) rotateY('+(tx*7)+'deg) rotateX('+(-ty*5)+'deg)'}
if(!RM)requestAnimationFrame(frame)}
var BGI=new Image();BGI.src=cv.getAttribute('data-bg')||'';var ndl=document.querySelector('.cmpx .nd'),hero=document.querySelector('.hero');
requestAnimationFrame(frame);
/* ---------- coordinates HUD ---------- */
var hud=document.querySelector('.hud');if(hud&&!RM)setInterval(function(){var a=(30.42+Math.sin(performance.now()/3000)*.01).toFixed(4),b=(9.59+Math.cos(performance.now()/3700)*.01).toFixed(4);hud.textContent='N '+a+'°  W '+b+'°  ▲ '+(Math.round(sp*100))+'%'},120);
/* ---------- GSAP scroll animations ---------- */
if(RM||!window.gsap)return;gsap.registerPlugin(ScrollTrigger);
gsap.from('.price .n',{textContent:0,duration:1.2,ease:'power2.out',snap:{textContent:1}});
gsap.from('.hero .chip',{y:20,opacity:0,duration:.7,delay:.3,ease:'back.out(2)'});
gsap.utils.toArray('.h').forEach(function(h){var tl=gsap.timeline({scrollTrigger:{trigger:h,start:'top 85%'}});
tl.from(h,{'--ln':0,duration:.6,ease:'power2.out'}).from(h.querySelector('h2'),{y:40,opacity:0,filter:'blur(8px)',duration:.7,ease:'power3.out'},'-=.3');var p=h.querySelector('p');if(p)tl.from(p,{y:16,opacity:0,duration:.5},'-=.35')});
gsap.from('.ben>div',{scrollTrigger:{trigger:'.ben',start:'top 82%'},rotationX:-75,y:70,opacity:0,transformOrigin:'50% 100%',duration:.9,ease:'power3.out',stagger:.14});
var pf=document.querySelector('.proof');if(pf){gsap.timeline({scrollTrigger:{trigger:pf,start:'top 80%'}})
.fromTo(pf.querySelector('img'),{clipPath:'inset(0 0 100% 0)',filter:'sepia(1) contrast(1.4) brightness(.7)'},{clipPath:'inset(0 0 0% 0)',duration:1.1,ease:'power2.inOut'})
.fromTo(pf.querySelector('.scan'),{top:'0%',opacity:1},{top:'100%',duration:1.1,ease:'power2.inOut'},0)
.to(pf.querySelector('img'),{filter:'sepia(0) contrast(1) brightness(1)',duration:.8},'>-0.1').to(pf.querySelector('.scan'),{opacity:0,duration:.3},'<')}
gsap.utils.toArray('.steps>div').forEach(function(s,i){var tl=gsap.timeline({scrollTrigger:{trigger:s,start:'top 88%'}});
tl.from(s,{x:i%2?50:-50,opacity:0,duration:.6,ease:'power3.out'}).from(s.querySelector('b'),{scale:3.2,rotation:-25,opacity:0,duration:.45,ease:'back.out(3)'},'-=.25')});
gsap.from('.real video',{scrollTrigger:{trigger:'.real',start:'top 80%'},scale:.85,opacity:0,duration:.9,ease:'power3.out'});
gsap.from('.real .br',{scrollTrigger:{trigger:'.real',start:'top 75%'},scale:2,opacity:0,duration:.6,stagger:.08,ease:'power2.out',delay:.3});
gsap.from('.faq details',{scrollTrigger:{trigger:'.faq',start:'top 85%'},x:function(i){return i%2?60:-60},opacity:0,duration:.6,stagger:.1,ease:'power3.out'});
gsap.from('.go,.wa',{scrollTrigger:{trigger:'.go',start:'top 92%'},y:40,opacity:0,scale:.9,duration:.7,stagger:.12,ease:'back.out(1.8)'});
gsap.utils.toArray('.ben img').forEach(function(im){gsap.fromTo(im,{scale:1.15},{scale:1,ease:'none',scrollTrigger:{trigger:im,start:'top bottom',end:'bottom top',scrub:true}})});
})();
