/* survival: walking into a night forest */
SCN(function(S){var W=S.W,H=S.H;S.L=[];
var cols=[['#16362f',.42],['#0d261e',.34],['#071811',.27],['#020805',.22]];
cols.forEach(function(c,li){var cv=document.createElement('canvas');cv.width=W*1.6;cv.height=H;var x=cv.getContext('2d');x.fillStyle=c[0];
var n=6+li*3;for(var i=0;i<n*2;i++){var px=li==3?(Math.random()<.5?Math.random()*cv.width*.3:cv.width*(.7+Math.random()*.3)):Math.random()*cv.width,h=H*(c[1]+Math.random()*.14),w=h*(.22+Math.random()*.1),base=H;
x.beginPath();for(var k=0;k<7;k++){var y=base-h*k/7,ww=w*(1-k/7);x.moveTo(px-ww,y);x.lineTo(px,y-h/5);x.lineTo(px+ww,y)}x.fill();x.fillRect(px-w*.06,base-h*.12,w*.12,h*.12)}
x.fillRect(0,H-H*.03*(li+1),cv.width,H);S.L.push(cv)});
S.fog=SPR(200,'rgba(190,225,210,.22)');S.fire=SPR(260,'rgba(255,150,50,.55)','rgba(255,80,20,0)');S.moon=SPR(160,'rgba(200,225,255,.32)');
S.fl=[];for(var i=0;i<34;i++)S.fl.push({x:Math.random()*W,y:H*.2+Math.random()*H*.75,p:Math.random()*9,s:.4+Math.random(),z:.4+Math.random()*.8});
S.em=[];for(i=0;i<26;i++)S.em.push({x:W/2+(Math.random()-.5)*120,y:H+Math.random()*H*.5,v:.6+Math.random()*1.2,p:Math.random()*6});
S.fg=[];for(i=0;i<9;i++)S.fg.push({x:Math.random()*W,y:H*.15+Math.random()*H*.8,s:1.2+Math.random()*1.8,v:.1+Math.random()*.25})},
function(S){var c=S.cx,W=S.W,H=S.H,t=S.t,sp=S.sp,tx=S.tx,ty=S.ty;
if(S.drawBG(.38,sp*.35)){c.globalCompositeOperation='lighter';S.fg.forEach(function(q){q.x+=q.v;if(q.x>W+250)q.x=-250;var s=200*q.s;c.drawImage(S.fog,q.x-s-tx*20,q.y-s*.4,s*2,s*.8)});c.globalCompositeOperation='source-over'}else{var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0d2230');g.addColorStop(.45,'#081a14');g.addColorStop(1,'#020604');c.fillStyle=g;c.fillRect(0,0,W,H);
c.globalCompositeOperation='lighter';c.drawImage(S.moon,W*.62-tx*8,-H*.06-ty*6,320,320);
/* moon rays */
c.save();c.translate(W*.78,-20);for(var i=0;i<5;i++){var a=1.75+i*.16+Math.sin(t*.2+i)*.04;c.fillStyle='rgba(180,220,255,.02)';c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(a-.04)*H*1.5,Math.sin(a-.04)*H*1.5);c.lineTo(Math.cos(a+.04)*H*1.5,Math.sin(a+.04)*H*1.5);c.fill()}c.restore();
c.globalCompositeOperation='source-over';
/* tree layers: zoom in as you scroll = walking deeper */
S.L.forEach(function(L,i){var z=1+sp*(.15+i*.35),sw=Math.sin(t*.4+i)*2*(i+1),w=L.width*z,h=L.height*z;
var x=(W-w)/2-tx*(6+i*14)+sw,y=H-h+ty*(3+i*6)+H*.02*i*sp*3;c.drawImage(L,x,y,w,h);
if(i==1){/* fog between layers */c.globalCompositeOperation='lighter';S.fg.forEach(function(f){f.x+=f.v;if(f.x>W+250)f.x=-250;var s=200*f.s;c.drawImage(S.fog,f.x-s-tx*20,f.y-s*.4,s*2,s*.8)});c.globalCompositeOperation='source-over'}})}
/* campfire */
c.globalCompositeOperation='lighter';var fk=.8+Math.sin(t*11)*.08+Math.sin(t*27)*.06+Math.random()*.06;c.globalAlpha=fk;if(S.bgi)c.drawImage(S.fire,W*.65-110-tx*14,H*.73-80-ty*10,220,150);else c.drawImage(S.fire,W/2-300-tx*30,H-260+ty*10,600,420);c.globalAlpha=1;
S.em.forEach(function(e){e.y-=e.v;e.x+=Math.sin(t*2+e.p)*.6;if(e.y<H*.35){e.y=S.bgi?H*.73:H+10;e.x=(S.bgi?W*.65:W/2)+(Math.random()-.5)*(S.bgi?30:120)}var a=Math.min(1,(e.y-H*.35)/(H*.4));c.fillStyle='rgba(255,170,70,'+a+')';c.beginPath();c.arc(e.x-tx*30,e.y,1.6,0,7);c.fill()});
/* fireflies */
S.fl.forEach(function(f){f.x+=Math.sin(t*.7*f.s+f.p)*.5;f.y+=Math.cos(t*.5*f.s+f.p)*.35;var b=Math.max(0,Math.sin(t*2*f.s+f.p));var px=f.x-tx*20*f.z,py=f.y-ty*14*f.z-sp*80*f.z;
c.fillStyle='rgba(215,255,120,'+(b*.25)+')';c.beginPath();c.arc(px,py,7*f.z,0,7);c.fill();c.fillStyle='rgba(235,255,170,'+b+')';c.beginPath();c.arc(px,py,1.8*f.z,0,7);c.fill()});
c.globalCompositeOperation='source-over';
var vg=c.createRadialGradient(W/2,H/2,H*.25,W/2,H/2,H*.8);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.7)');c.fillStyle=vg;c.fillRect(0,0,W,H)});
