/* transparent: a ghost in the mist */
SCN(function(S){var W=S.W,H=S.H;S.m=SPR(180,'rgba(170,210,255,.13)');S.o=SPR(30,'rgba(200,235,255,.9)','rgba(140,200,255,0)');S.halo=SPR(260,'rgba(120,190,255,.30)');
S.mi=[];for(var i=0;i<16;i++)S.mi.push({x:Math.random()*W,y:Math.random()*H,s:1+Math.random()*2.2,p:Math.random()*9,v:.05+Math.random()*.2});
S.ob=[];for(i=0;i<22;i++)S.ob.push({x:Math.random()*W,y:Math.random()*H,s:.3+Math.random()*.8,v:.15+Math.random()*.4,p:Math.random()*9});
S.sk=[];for(i=0;i<40;i++)S.sk.push({x:Math.random()*W,y:Math.random()*H,p:Math.random()*9,s:.5+Math.random()*1.5})},
function(S){var c=S.cx,W=S.W,H=S.H,t=S.t,tx=S.tx,ty=S.ty,sp=S.sp;
if(!S.drawBG(.42,0)){var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0a1424');g.addColorStop(.6,'#050a14');g.addColorStop(1,'#03060c');c.fillStyle=g;c.fillRect(0,0,W,H)}
c.globalCompositeOperation='lighter';var br=.75+Math.sin(t*.9)*.25;c.globalAlpha=br;c.drawImage(S.halo,W/2-300-tx*15,H*.05-ty*10,600,600);c.globalAlpha=1;
/* mist parts as you scroll */
S.mi.forEach(function(m,i){m.x+=m.v+Math.sin(t*.3+m.p)*.3;if(m.x>W+300)m.x=-300;var s=180*m.s,side=(m.x<W/2?-1:1)*sp*120;
c.globalAlpha=.6+.4*Math.sin(t*.4+m.p);c.drawImage(S.m,m.x-s+side-tx*25*m.s,m.y-s*.5+Math.sin(t*.25+m.p)*20-ty*15,s*2,s)});c.globalAlpha=1;
/* ghost wave passing */
var wy=((t*.12)%1.4-.2)*H;var wg=c.createLinearGradient(0,wy-80,0,wy+80);wg.addColorStop(0,'rgba(160,210,255,0)');wg.addColorStop(.5,'rgba(160,210,255,.07)');wg.addColorStop(1,'rgba(160,210,255,0)');c.fillStyle=wg;c.fillRect(0,wy-80,W,160);
S.ob.forEach(function(o){o.y-=o.v;o.x+=Math.sin(t+o.p)*.4;if(o.y<-30){o.y=H+30;o.x=Math.random()*W}var s=30*o.s,a=.35+.35*Math.sin(t*1.5+o.p);c.globalAlpha=a;c.drawImage(S.o,o.x-s-tx*18*o.s,o.y-s-sp*90*o.s,s*2,s*2)});c.globalAlpha=1;
S.sk.forEach(function(k){var a=Math.pow(Math.max(0,Math.sin(t*1.3*k.s+k.p)),8);if(a<.02)return;c.fillStyle='rgba(230,245,255,'+a+')';var x=k.x-tx*10,y=k.y-ty*8;c.fillRect(x-.6,y-4*k.s,1.2,8*k.s);c.fillRect(x-4*k.s,y-.6,8*k.s,1.2)});
c.globalCompositeOperation='source-over';var vg=c.createRadialGradient(W/2,H/2,H*.25,W/2,H/2,H*.8);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,8,.7)');c.fillStyle=vg;c.fillRect(0,0,W,H)});
