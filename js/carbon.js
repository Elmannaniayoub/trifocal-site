/* yellow: inside a sports car – carbon fiber, yellow neon, speed */
SCN(function(S){var W=S.W,H=S.H,p=document.createElement('canvas');p.width=p.height=16;var x=p.getContext('2d');
x.fillStyle='#050505';x.fillRect(0,0,16,16);var g1=x.createLinearGradient(0,0,8,8);g1.addColorStop(0,'#1c1c1c');g1.addColorStop(1,'#070707');
x.fillStyle=g1;x.fillRect(0,0,8,8);x.fillRect(8,8,8,8);var g2=x.createLinearGradient(8,0,16,8);g2.addColorStop(0,'#0a0a0a');g2.addColorStop(1,'#191919');x.fillStyle=g2;x.fillRect(8,0,8,8);x.fillRect(0,8,8,8);
S.pat=S.cx.createPattern(p,'repeat');S.st=[];for(var i=0;i<55;i++)S.st.push(mk(S,true));S.glow=SPR(220,'rgba(255,200,0,.22)')},
function(S){var c=S.cx,W=S.W,H=S.H,t=S.t,tx=S.tx,ty=S.ty;
var hb=S.drawBG(.42,S.v*.04);if(!hb){c.fillStyle=S.pat;c.save();c.translate(-tx*6,-S.sp*400%16);c.fillRect(-20,-20,W+40,H+40);c.restore()}
/* moving specular band on carbon */
var bx=((t*.18)%1.6-.3)*W*1.4;var sg=c.createLinearGradient(bx-160,0,bx+160,H*.4);sg.addColorStop(0,'rgba(255,255,255,0)');sg.addColorStop(.5,'rgba(255,255,255,.10)');sg.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=sg;c.fillRect(0,0,W,H);
/* speed streaks from vanishing point */
var vx=W/2-tx*40,vy=(hb?H*.36:H*.32)-ty*30,sp=1+S.v*6;c.globalCompositeOperation='lighter';
S.st.forEach(function(s){s.d+=s.v*sp*.016;if(s.d>1.3)Object.assign(s,mk(S,false));var d0=s.d*s.d,d1=Math.max(0,s.d-.16*sp)*Math.max(0,s.d-.16*sp),R=Math.max(W,H)*1.1;
var x0=vx+Math.cos(s.a)*R*d1,y0=vy+Math.sin(s.a)*R*d1,x1=vx+Math.cos(s.a)*R*d0,y1=vy+Math.sin(s.a)*R*d0;
var gg=c.createLinearGradient(x0,y0,x1,y1);gg.addColorStop(0,'rgba(255,212,0,0)');gg.addColorStop(1,'rgba(255,220,40,'+((hb?.45:.75)*s.b)+')');c.strokeStyle=gg;c.lineWidth=1.2+s.d*4*s.b;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke()});
/* yellow ambient lights */
if(!hb){c.drawImage(S.glow,-150-tx*20,-160,440,440);c.drawImage(S.glow,W-280-tx*20,H*.35,440,440)}
var ug=c.createLinearGradient(0,H,0,H*.75);ug.addColorStop(0,'rgba(255,200,0,'+(.28+Math.sin(t*3)*.05)+')');ug.addColorStop(1,'rgba(255,200,0,0)');c.fillStyle=ug;c.fillRect(0,H*.75,W,H*.25);
/* neon edge lines */
c.strokeStyle='rgba(255,212,0,.8)';c.lineWidth=2;c.shadowColor='#ffd400';c.shadowBlur=12;c.beginPath();c.moveTo(0,H*.12);c.lineTo(W*.25,H*.06);c.moveTo(W,H*.12);c.lineTo(W*.75,H*.06);c.stroke();c.shadowBlur=0;
c.globalCompositeOperation='source-over';
/* tachometer: revs with scroll speed */
var cxp=W-58,cyp=H-150,r=46,rev=Math.min(1,.12+S.v*1.3+Math.sin(t*2)*.03);c.lineWidth=5;c.strokeStyle='rgba(255,255,255,.12)';c.beginPath();c.arc(cxp,cyp,r,Math.PI*.75,Math.PI*2.25);c.stroke();
c.strokeStyle=rev>.8?'#ff3b1f':'#ffd400';c.beginPath();c.arc(cxp,cyp,r,Math.PI*.75,Math.PI*(.75+1.5*rev));c.stroke();
var na=Math.PI*(.75+1.5*rev);c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.moveTo(cxp,cyp);c.lineTo(cxp+Math.cos(na)*(r-6),cyp+Math.sin(na)*(r-6));c.stroke();
c.fillStyle='rgba(255,212,0,.85)';c.font='bold 11px monospace';c.textAlign='center';c.fillText(Math.round(rev*8000)+' RPM',cxp,cyp+r*.75);
var vg=c.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,H*.85);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.75)');c.fillStyle=vg;c.fillRect(0,0,W,H)});
function mk(S,r){return{a:Math.random()*6.283,d:r?Math.random()*1.2:0,v:.25+Math.random()*.5,b:.4+Math.random()*.6}}
