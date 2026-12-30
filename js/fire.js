/* dragon: lava, fire, embers, smoke */
SCN(function(S){var W=S.W,H=S.H,lv=document.createElement('canvas');lv.width=W;lv.height=Math.round(H*.35);var x=lv.getContext('2d');
x.lineCap='round';x.lineJoin='round';var C=[];for(var i=0;i<16;i++){var px=Math.random()*W,py=lv.height*(.3+Math.random()*.7),pp=[[px,py]];for(var k=0;k<9;k++){px+=(Math.random()-.3)*45;py+=(Math.random()-.5)*18;pp.push([px,py])}C.push(pp)}[[14,'rgba(255,70,10,.10)'],[7,'rgba(255,110,20,.25)'],[2.5,'#ffb040'],[1,'#fff2c0']].forEach(function(st){x.lineWidth=st[0];x.strokeStyle=st[1];C.forEach(function(pp){x.beginPath();x.moveTo(pp[0][0],pp[0][1]);pp.forEach(function(q){x.lineTo(q[0],q[1])});x.stroke()})})
S.lava=lv;S.hg=SPR(260,'rgba(255,90,20,.5)');S.sm=SPR(160,'rgba(40,20,15,.55)');
S.em=[];for(i=0;i<80;i++)S.em.push(mk(S,true));S.sk=[];for(i=0;i<8;i++)S.sk.push({x:Math.random()*W,y:Math.random()*H,s:1+Math.random()*1.5,v:.2+Math.random()*.3})},
function(S){var c=S.cx,W=S.W,H=S.H,t=S.t,tx=S.tx,ty=S.ty;
var hb=S.drawBG(.3,0);if(!hb){var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0a0404');g.addColorStop(.6,'#1a0705');g.addColorStop(1,'#3a0c04');c.fillStyle=g;c.fillRect(0,0,W,H)}
c.globalCompositeOperation='lighter';var pu=.7+Math.sin(t*1.6)*.15+Math.sin(t*5.3)*.08;c.globalAlpha=hb?pu*.55:pu;
c.drawImage(S.hg,-200-tx*20,H-380,W+400,620);if(!hb){c.globalAlpha=.8+Math.sin(t*2.2)*.2;c.drawImage(S.lava,-tx*25,H-S.lava.height+ty*8)}c.globalAlpha=1;
if(Math.sin(t*.7)>.985){c.fillStyle='rgba(255,120,40,.12)';c.fillRect(0,0,W,H)}
S.em.forEach(function(e){e.y-=e.v*(1+S.v*3);e.x+=Math.sin(t*2+e.p)*e.w;e.l-=.003;if(e.y<-10||e.l<0)Object.assign(e,mk(S,false));
var px=e.x-tx*30*e.z,py=e.y-ty*10;c.fillStyle='rgba(255,'+(120+e.z*100|0)+',40,'+Math.min(1,e.l*1.5)+')';c.beginPath();c.arc(px,py,e.r*e.z,0,7);c.fill()});
c.globalCompositeOperation='source-over';
S.sk.forEach(function(s){s.y-=s.v;s.x+=Math.sin(t*.3+s.y*.01)*.3;if(s.y<-200){s.y=H+150;s.x=Math.random()*W}var z=160*s.s;c.drawImage(S.sm,s.x-z,s.y-z,z*2,z*2)});
var vg=c.createRadialGradient(W/2,H/2,H*.25,W/2,H/2,H*.8);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.72)');c.fillStyle=vg;c.fillRect(0,0,W,H)});
function mk(S,r){return{x:Math.random()*S.W,y:r?Math.random()*S.H:S.H+Math.random()*40,v:.6+Math.random()*1.8,p:Math.random()*9,w:.3+Math.random()*.8,z:.4+Math.random()*.9,r:.8+Math.random()*1.8,l:.6+Math.random()*.6}}
