/* Trif-Ocal shared scene engine + scroll animations */
(function(){
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
window.SCN=function(setup,draw){
function mkBG(S,cv){var v=cv.getAttribute('data-bgv'),i=cv.getAttribute('data-bg');if(v){var e=document.createElement('video');e.muted=true;e.loop=true;e.playsInline=true;e.setAttribute('playsinline','');e.autoplay=true;e.poster=i||'';e.src=v;e.play&&e.play().catch(function(){});S.bgv=e}
if(i){var m=new Image();m.src=i;S.bgi=m}
S.drawBG=function(dark,z){var c=S.cx,W=S.W,H=S.H,el=(S.bgv&&S.bgv.readyState>=2)?S.bgv:(S.bgi&&S.bgi.complete&&S.bgi.naturalWidth?S.bgi:null);if(!el)return false;
var iw=el.videoWidth||el.naturalWidth,ih=el.videoHeight||el.naturalHeight,k=Math.max(W/iw,H/ih)*(1.1+(z||0)+Math.sin(S.t*.08)*.02),w=iw*k,h=ih*k;
c.drawImage(el,(W-w)/2-S.tx*14,(H-h)/2-S.ty*10-(S.sp-.5)*H*.06,w,h);c.fillStyle='rgba(0,0,0,'+dark+')';c.fillRect(0,0,W,H);return true}}
var cv=document.getElementById('scn');if(!cv)return;var cx=cv.getContext('2d'),D=Math.min(window.devicePixelRatio||1,1.25),S={cx:cx,tx:0,ty:0,gx:0,gy:0,sp:0,v:0,ls:scrollY,t:0};
function rs(){S.W=innerWidth;S.H=innerHeight;cv.width=S.W*D;cv.height=S.H*D;cv.style.width=S.W+'px';cv.style.height=S.H+'px';cx.setTransform(D,0,0,D,0,0);setup(S)}
mkBG(S,cv);rs();var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(rs,200)});
addEventListener('deviceorientation',function(e){if(e.gamma==null)return;S.gx=Math.max(-1,Math.min(1,e.gamma/25));S.gy=Math.max(-1,Math.min(1,(e.beta-45)/25))});
addEventListener('pointermove',function(e){S.gx=e.clientX/S.W*2-1;S.gy=e.clientY/S.H*2-1},{passive:true});
var hero=document.querySelector('.hero'),t0=performance.now();
function f(now){S.t=(now-t0)/1000;S.tx+=(S.gx-S.tx)*.05;S.ty+=(S.gy-S.ty)*.05;var h=document.documentElement.scrollHeight-S.H,p=h>0?scrollY/h:0;S.sp+=(p-S.sp)*.08;
S.v+=(Math.min(1,Math.abs(scrollY-S.ls)/40)-S.v)*.1;S.ls=scrollY;draw(S);
if(hero)hero.style.transform='perspective(900px) rotateY('+(S.tx*7)+'deg) rotateX('+(-S.ty*5)+'deg)';if(!RM)requestAnimationFrame(f)}
requestAnimationFrame(f)};
window.SPR=function(r,c0,c1){var c=document.createElement('canvas');c.width=c.height=r*2;var x=c.getContext('2d'),g=x.createRadialGradient(r,r,0,r,r,r);g.addColorStop(0,c0);g.addColorStop(1,c1||'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,r*2,r*2);return c};
window.addEventListener('load',function(){
if(RM||!window.gsap)return;gsap.registerPlugin(ScrollTrigger);
gsap.from('.price .n',{textContent:0,duration:1.2,ease:'power2.out',snap:{textContent:1}});
gsap.from('.hero .chip',{y:20,opacity:0,duration:.7,delay:.3,ease:'back.out(2)'});
gsap.utils.toArray('.h').forEach(function(h){var tl=gsap.timeline({scrollTrigger:{trigger:h,start:'top 85%'}});
tl.from(h,{'--ln':0,duration:.6,ease:'power2.out'}).from(h.querySelector('h2'),{y:40,opacity:0,filter:'blur(8px)',duration:.7,ease:'power3.out'},'-=.3');var p=h.querySelector('p');if(p)tl.from(p,{y:16,opacity:0,duration:.5},'-=.35')});
gsap.from('.ben>div',{scrollTrigger:{trigger:'.ben',start:'top 82%'},rotationX:-75,y:70,opacity:0,transformOrigin:'50% 100%',duration:.9,ease:'power3.out',stagger:.14});
var pf=document.querySelector('.proof');if(pf){gsap.timeline({scrollTrigger:{trigger:pf,start:'top 80%'}})
.fromTo(pf.querySelector('img'),{clipPath:'inset(0 0 100% 0)',filter:'brightness(.5) contrast(1.4)'},{clipPath:'inset(0 0 0% 0)',duration:1.1,ease:'power2.inOut'})
.fromTo(pf.querySelector('.scan'),{top:'0%',opacity:1},{top:'100%',duration:1.1,ease:'power2.inOut'},0)
.to(pf.querySelector('img'),{filter:'brightness(1) contrast(1)',duration:.8},'>-0.1').to(pf.querySelector('.scan'),{opacity:0,duration:.3},'<')}
gsap.utils.toArray('.steps>div').forEach(function(s,i){var tl=gsap.timeline({scrollTrigger:{trigger:s,start:'top 88%'}});
tl.from(s,{x:i%2?50:-50,opacity:0,duration:.6,ease:'power3.out'}).from(s.querySelector('b'),{scale:3.2,rotation:-25,opacity:0,duration:.45,ease:'back.out(3)'},'-=.25')});
gsap.from('.real video',{scrollTrigger:{trigger:'.real',start:'top 80%'},scale:.85,opacity:0,duration:.9,ease:'power3.out'});
gsap.from('.real .br',{scrollTrigger:{trigger:'.real',start:'top 75%'},scale:2,opacity:0,duration:.6,stagger:.08,ease:'power2.out',delay:.3});
gsap.from('.faq details',{scrollTrigger:{trigger:'.faq',start:'top 85%'},x:function(i){return i%2?60:-60},opacity:0,duration:.6,stagger:.1,ease:'power3.out'});
gsap.from('.go,.wa',{scrollTrigger:{trigger:'.go',start:'top 92%'},y:40,opacity:0,scale:.9,duration:.7,stagger:.12,ease:'back.out(1.8)'});
gsap.utils.toArray('.ben img').forEach(function(im){gsap.fromTo(im,{scale:1.15},{scale:1,ease:'none',scrollTrigger:{trigger:im,start:'top bottom',end:'bottom top',scrub:true}})});
});
})();
