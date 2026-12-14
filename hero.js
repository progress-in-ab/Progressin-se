(function(){
var LOGOS={"PIS": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" color=\"#111\"><rect x=\"6\" y=\"6\" width=\"108\" height=\"108\" rx=\"22\" ry=\"22\" fill=\"none\" stroke=\"#111\" stroke-width=\"10\"/><g fill=\"#111\"><rect x=\"33\" y=\"33\" width=\"12\" height=\"54\"/><rect x=\"54\" y=\"33\" width=\"12\" height=\"54\"/><rect x=\"75\" y=\"33\" width=\"12\" height=\"54\"/></g></svg>", "PIB": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" color=\"#111\"><rect x=\"6\" y=\"6\" width=\"108\" height=\"108\" rx=\"22\" ry=\"22\" fill=\"none\" stroke=\"#111\" stroke-width=\"10\"/><g fill=\"#111\"><polygon points=\"33,87 33,55 50,40 50,87\"/><polygon points=\"58,87 58,40 87,20 87,87\"/></g></svg>", "PIT": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" color=\"#111\"><rect x=\"6\" y=\"6\" width=\"108\" height=\"108\" rx=\"22\" ry=\"22\" fill=\"none\" stroke=\"#111\" stroke-width=\"10\"/><g fill=\"#111\"><rect x=\"32\" y=\"32\" width=\"22\" height=\"22\" rx=\"6\"/><rect x=\"66\" y=\"32\" width=\"22\" height=\"22\" rx=\"6\"/><rect x=\"32\" y=\"66\" width=\"22\" height=\"22\" rx=\"6\"/><rect x=\"66\" y=\"66\" width=\"22\" height=\"22\" rx=\"6\"/></g></svg>", "PIK": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" color=\"#111\"><rect x=\"6\" y=\"6\" width=\"108\" height=\"108\" rx=\"22\" ry=\"22\" fill=\"none\" stroke=\"#111\" stroke-width=\"10\"/><g fill=\"#111\"><polygon points=\"52,38 60,27 68,38\"/><rect x=\"52\" y=\"38\" width=\"16\" height=\"12\"/><polygon points=\"51,52 69,52 75,90 45,90\"/><rect x=\"44\" y=\"64\" width=\"32\" height=\"7\" fill=\"#fff\"/><polygon points=\"49,44 28,35 28,53\"/><polygon points=\"71,44 92,35 92,53\"/></g></svg>"};
var LABEL={PIS:'Skyddsrum',PIB:'Byggprocess',PIT:'Tech',PIK:'Krishantering'};
function mkImg(k){var i=new Image();i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(LOGOS[k]);return i}
function drawLogo(ctx,img,k,cx,cy,sz,a){if(a<=0||!img.complete)return;ctx.save();ctx.globalAlpha=a;var s=sz*(.92+.08*a);ctx.drawImage(img,cx-s/2,cy-s/2-14,s,s);ctx.fillStyle='rgba(17,17,17,.95)';ctx.textAlign='center';ctx.font='700 '+Math.max(11,sz*.1)+'px Poppins,sans-serif';ctx.fillText('PROGRESS IN',cx,cy+sz/2+10);ctx.font='400 '+Math.max(12,sz*.11)+'px Poppins,sans-serif';ctx.fillText(LABEL[k],cx,cy+sz/2+10+sz*.13);ctx.restore()}
var cv=document.getElementById('herocv');if(!cv)return;
var ctx=cv.getContext('2d');if(getComputedStyle(cv.parentElement).position==='static')cv.parentElement.style.position='relative';cv.parentElement.style.overflow='hidden';
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
var W,H,dpr,S,CX,CY,mobile,T=34,RW,RH,K=1,OX=0,OY=0;
var MX=11.5,MY=3.8,WH=2.6,INK='17,17,17',OR='232,89,12';
var yaw,cY,sY,sinP,cosP,hs,P_;
function cl(x){return x<0?0:x>1?1:x}
function ease(x){x=cl(x);return x*x*(3-2*x)}
function lerp(a,b,t){return a+(b-a)*t}
function size(){var r=cv.parentElement.getBoundingClientRect();dpr=Math.min(window.devicePixelRatio||1,2);RW=r.width;RH=r.height;cv.width=Math.round(RW*dpr);cv.height=Math.round(RH*dpr);cv.style.opacity='1';mobile=RW<700;
 if(mobile){K=.42;W=300;H=230;OX=RW-14-W*K;OY=10}else{W=RW;H=RH;K=1;OX=0;OY=0}
 var aw=mobile?W*.96:W*.50;CX=mobile?W/2:W*.745;CY=H*.52;S=Math.min(aw/29,H*.80/15.5);}
function B(x0,x1,y0,y1,z0,z1){return{x0:x0,x1:x1,y0:y0,y1:y1,z0:z0,z1:z1}}
// ---- generisk, påhittad modell (ingen verklig byggnad) ----
var slabs=[B(-.4,20.4,-.4,8.4,-.3,0),B(20.4,24.4,2.1,5.9,-.3,0)];
var els=[];
function E(t,n,p,boxes,a,cyl){els.push({t:t,n:n,p:p,b:boxes,a:a,c:cyl||null})}
E('IfcWall','Yttervägg S',[['Material','Betong C30/37'],['Tjocklek','400 mm'],['Bärande','Ja']],[B(-.4,20.4,-.4,0,0,WH)],[9,-.4,1.6]);
E('IfcWall','Yttervägg N',[],[B(-.4,20.4,8,8.4,0,WH)],[0,0,0]);
E('IfcWall','Yttervägg V',[],[B(-.4,0,0,8,0,WH)],[0,0,0]);
E('IfcWall','Vägg Ö',[],[B(20,20.4,-.4,2.5,0,WH),B(20,20.4,5.5,8.4,0,WH)],[0,0,0]);
E('IfcSpace','Luftsluss',[['Typ','Luftsluss'],['Funktion','Passage vid övertryck'],['Dörrar','2 st skyddsdörr']],[B(20.4,24.4,2.1,2.5,0,WH),B(20.4,24.4,5.5,5.9,0,WH),B(24,24.4,2.5,5.5,0,WH)],[0,0,0]);
for(var i=0;i<6;i++){var cx=3+3.2*i;E('IfcColumn','Pelare 500x500',[['Material','Betong C30/37'],['Höjd','2 600 mm'],['Bärande','Ja']],[B(cx-.25,cx+.25,3.75,4.25,0,WH)],[cx,4,1.3])}
E('IfcDoor','Skyddsdörr',[['Material','Stål'],['Bredd','1 800 mm'],['Placering','Luftsluss']],[B(24.4,24.6,3.1,4.9,0,2.1)],[24.5,4,1.1]);
E('IfcDuctSegment','Tilluftsrör',[['Form','Runt rör'],['Dimension','Ø100'],['System','Tilluft']],[B(1,19,7.6,7.9,2,2.3)],[6,7.75,2.15]);
var tanks=[];for(i=0;i<4;i++)for(var j=0;j<3;j++)tanks.push({cx:12.4+.9*i,cy:1.2+.9*j,r:.38,z0:0,z1:1.1});
E('IfcTank','Vattentunna',[['Volym','100 l'],['Antal','12 st'],['Material','Plast']],[],[13.3,2.1,.9],tanks);
els[els.length-1].c=tanks;
E('IfcSanitaryTerminal','TC-utrymme',[['Typ','Torrtoalett'],['Antal','3 st'],['Placering','Avskilt utrymme']],[B(.6,1.2,.8,1.4,0,.45),B(.6,1.2,2.1,2.7,0,.45),B(.6,1.2,3.4,4.0,0,.45)],[.9,2.1,.4]);
E('IfcAirTerminal','Utblås',[['System','Tilluft'],['Typ','Utblås'],['Dimension','Ø100']],[B(4.6,5,7.55,7.95,1.55,2),B(9.6,10,7.55,7.95,1.55,2),B(14.6,15,7.55,7.95,1.55,2)],[9.8,7.75,1.7]);
E('IfcDoor','Reservutgång',[['Typ','Reservutgång'],['Utförande','Schakt med lucka'],['Funktion','Andra utrymningsväg']],[B(13.8,14.1,-3.2,-.4,0,WH),B(16.1,16.4,-3.2,-.4,0,WH),B(13.8,16.4,-3.5,-3.2,0,WH),B(14.2,15.9,-2.9,-.5,2.1,2.3)],[15,-1.8,1.2]);
E('IfcValve','Stötvågsventil',[['Typ','Stötvågsventil'],['System','Tilluft'],['Funktion','Skydd mot tryckstöt']],[B(.1,.9,7.1,7.9,1.5,2.5)],[.5,7.5,2.2]);
E('IfcFan','Fläkt med handvev',[['Typ','Skyddsrumsfläkt'],['Drift','El och handvev'],['System','Tilluft']],[B(1.3,2.2,7.1,7.9,0,.9)],[1.75,7.5,.5]);
E('IfcFilter','Filter',[['Typ','Skyddsrumsfilter'],['System','Tilluft'],['Funktion','Filtrerar tilluft']],[B(2.5,3.5,7.0,7.9,0,1.5)],[3,7.4,.8]);
E('IfcSensor','Övertrycksmätare',[['Typ','Övertrycksmätare'],['Funktion','Visar övertryck i rummet'],['Placering','Vägg']],[B(4.3,4.8,7.8,8,1.3,1.7)],[4.55,7.9,1.5]);
E('IfcSpace','Skyddsrumsförråd',[['Typ','Förråd med nätvägg'],['Innehåll','Grundutrustning'],['Placering','Bakre delen']],[B(16.5,16.55,4.4,7.6,0,WH),B(19.45,19.5,4.4,7.6,0,WH),B(16.5,19.5,4.4,4.45,0,WH)],[18,4.4,1.3]);
var slabEl={t:'IfcSlab',n:'Golvplatta',p:[['Material','Betong C30/37'],['Tjocklek','300 mm'],['Yta','180 m²']],a:[4,3,-.15]};
var cycle=[els[0],els[4],els[5],els[17],els[18],els[19],els[12],els[15],els[20],els[14],els[13],els[21],els[11],els[16]];
// punktmoln
var pts=[];(function(){var s=7;function r(){s=(s*16807)%2147483647;return s/2147483647}
 function face(x0,x1,y0,y1,z0,z1,d){var a=Math.abs((x1-x0)*(y1-y0))+Math.abs((x1-x0)*(z1-z0))+Math.abs((y1-y0)*(z1-z0));var n=Math.round(a*d);for(var k=0;k<n;k++){if(r()<.14)continue;pts.push(x0+(x1-x0)*r()+(r()-.5)*.05,y0+(y1-y0)*r()+(r()-.5)*.05,z0+(z1-z0)*r()+(r()-.5)*.05)}}
 face(0,20,0,8,0,0,9);face(20.4,24,2.5,5.5,0,0,9);
 face(0,20,0,0,0,WH,9);face(0,20,8,8,0,WH,9);face(0,0,0,8,0,WH,9);face(-.4,20.4,-.4,-.4,0,WH,5);face(-.4,20.4,8.4,8.4,0,WH,5);face(-.4,-.4,-.4,8.4,0,WH,5);
 face(20,20,0,2.5,0,WH,8);face(20,20,5.5,8,0,WH,8);face(20.4,24,2.5,2.5,0,WH,8);face(20.4,24,5.5,5.5,0,WH,8);face(24,24,2.5,5.5,0,WH,8);face(20.4,24.4,2.1,2.1,0,WH,5);face(20.4,24.4,5.9,5.9,0,WH,5);
 for(var i=0;i<6;i++){var cx=3+3.2*i;face(cx-.25,cx+.25,3.75,3.75,0,WH,14);face(cx-.25,cx+.25,4.25,4.25,0,WH,14);face(cx-.25,cx-.25,3.75,4.25,0,WH,14);face(cx+.25,cx+.25,3.75,4.25,0,WH,14)}
 face(1,19,7.6,7.6,2,2.3,25);face(1,19,7.9,7.9,2,2.3,25);face(1,19,7.6,7.9,2.3,2.3,25);
 tanks.forEach(function(t){for(var k=0;k<60;k++){var a=r()*6.283;pts.push(t.cx+Math.cos(a)*t.r,t.cy+Math.sin(a)*t.r,t.z1*r())}});
 for(i=0;i<40;i++)pts.push(-2+r()*28,-2+r()*12,r()*3);
})();
var NP=pts.length/3;
// plansymboler (nummer, x, y, mål-x, mål-y)
var syms=[['01',3.6,-1.9,3.6,-.4],['04',10,-1.9,10,-.4],['20',16.5,-1.9,16.5,-.4],['24',1.6,6.2,.2,6.2],['21',1.6,1.6,.2,1.6],['12',9,6.3,9,7.6],['26',17,6.3,17,7.6],['16',11,5.6,11.9,3.2],['33',22,7.5,22,5.9]];
// ---- tillstånd per tid ----
function state(t){
 var s={};var d90=Math.PI/2,d36=36*Math.PI/180;
 var a=ease((t-12.8)/3);
 s.p=lerp(d36,d90,a);s.hs=1-a;
 s.yaw=lerp(-.5+Math.min(t,12.8)*.07,0,a);
 s.drawT=99;
 s.planA=t<14.3?0:t<15.5?ease((t-14.3)/1.2):t<19.5?1:lerp(1,.15,ease((t-19.5)/1));
 s.ga=t<5?0:t<6.2?ease((t-5)/1.2):t<19.5?1:lerp(1,.15,ease((t-19.5)/1));
 s.pa=t<.8?0:t<5.5?1:1-ease((t-5.5)/1.2);
 s.sweep=lerp(-1.5,25.6,cl((t-.8)/4.2));
 s.sw=(t>.8&&t<5)?1:0;
 s.dimA=ease((t-4)/.6)*(1-ease((t-6)/.6));
 var fo=t>29?1-ease((t-29)/.8):1;
 s.g=(t<.4?t/.4:1)*fo;s.fo=fo;
 s.gl=ease((t-29.8)/.8)*(t>33.3?(34-t)/.7:1);
 s.docA=ease((t-19.8)/.8)*fo;s.doc2=ease((t-24.6)/.6)*fo;s.doc1=s.docA*(1-ease((t-24.3)/.5));
 s.stage=t<6.5?1:t<13?2:t<19.5?3:4;
 return s}
function pr(x,y,z){var dx=x-MX,dy=y-MY,u=cY*dx-sY*dy,v=sY*dx+cY*dy;return[CX+u*S,CY-(v*sinP+z*hs*cosP)*S,-v*cosP+z*hs*sinP]}
function ink(a){return'rgba('+INK+','+a+')'}
function poly(q){ctx.beginPath();ctx.moveTo(q[0][0],q[0][1]);for(var i=1;i<q.length;i++)ctx.lineTo(q[i][0],q[i][1]);ctx.closePath()}
function facing(nx,ny,nz){var nu=cY*nx-sY*ny,nv=sY*nx+cY*ny;return -nv*cosP+nz*sinP>1e-4}
function hatch(q,al){if(al<.02)return;var mnx=1e9,mxx=-1e9,mny=1e9,mxy=-1e9;q.forEach(function(p){mnx=Math.min(mnx,p[0]);mxx=Math.max(mxx,p[0]);mny=Math.min(mny,p[1]);mxy=Math.max(mxy,p[1])});
 ctx.save();poly(q);ctx.clip();ctx.strokeStyle=ink(al*.5);ctx.lineWidth=.7;ctx.beginPath();var h=mxy-mny;for(var x=mnx-h;x<mxx;x+=4.5){ctx.moveTo(x,mxy);ctx.lineTo(x+h,mny)}ctx.stroke();ctx.restore()}
function drawBox(b,o){
 var x0=b.x0,x1=b.x1,y0=b.y0,y1=b.y1,z0=b.z0,z1=b.z1;
 var F=[[[1,0,0],[[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[x1,y0,z1]],'230,230,230'],[[-1,0,0],[[x0,y0,z0],[x0,y1,z0],[x0,y1,z1],[x0,y0,z1]],'230,230,230'],[[0,1,0],[[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]],'214,214,214'],[[0,-1,0],[[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]],'214,214,214'],[[0,0,1],[[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]],'255,255,255']];
 var dash=o.dash==null?1:o.dash,lw=o.lw||1.1;
 for(var i=0;i<F.length;i++){var f=F[i];if(!facing(f[0][0],f[0][1],f[0][2]))continue;
  var q=f[1].map(function(p){return pr(p[0],p[1],p[2])});var top=i===4;
  if(dash>=1){ctx.fillStyle='rgba('+f[2]+','+(top?o.ta:o.sa)+')';poly(q);ctx.fill();if(top)hatch(q,o.hatch||0)}
  ctx.lineWidth=o.hl?2:lw;ctx.strokeStyle=o.hl?'rgba('+OR+',1)':ink(.85*o.line);
  poly(q);
  if(dash<1&&top){var L=0;for(var k=0;k<4;k++){var a=q[k],c=q[(k+1)%4];L+=Math.hypot(c[0]-a[0],c[1]-a[1])}ctx.setLineDash([L*dash,L+5]);ctx.stroke();ctx.setLineDash([])}else if(dash>=1)ctx.stroke();
 }}
function drawCyl(c,o){
 var N=18,tp=[],bt=[];for(var i=0;i<N;i++){var a=i/N*6.283,x=c.cx+Math.cos(a)*c.r,y=c.cy+Math.sin(a)*c.r;tp.push(pr(x,y,c.z1));bt.push(pr(x,y,c.z0))}
 var mn=0,mx=0;for(i=1;i<N;i++){if(tp[i][0]<tp[mn][0])mn=i;if(tp[i][0]>tp[mx][0])mx=i}
 ctx.globalAlpha=o.al;
 if(hs>.02){ctx.fillStyle='rgba(222,222,222,.9)';poly(bt);ctx.fill();ctx.beginPath();ctx.moveTo(bt[mn][0],bt[mn][1]);ctx.lineTo(tp[mn][0],tp[mn][1]);ctx.lineTo(tp[mx][0],tp[mx][1]);ctx.lineTo(bt[mx][0],bt[mx][1]);ctx.closePath();ctx.fill();
  ctx.strokeStyle=ink(.7);ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(bt[mn][0],bt[mn][1]);ctx.lineTo(tp[mn][0],tp[mn][1]);ctx.moveTo(bt[mx][0],bt[mx][1]);ctx.lineTo(tp[mx][0],tp[mx][1]);ctx.stroke()}
 ctx.fillStyle='rgba(255,255,255,.95)';poly(tp);ctx.fill();ctx.strokeStyle=o.hl?'rgba('+OR+',1)':ink(.8);ctx.lineWidth=o.hl?2:.9;ctx.stroke();ctx.globalAlpha=1}
function text(s,x,y,sz,w,al,al_){ctx.font=(w||400)+' '+sz+'px Poppins,sans-serif';ctx.fillStyle=ink(al==null?.8:al);ctx.textAlign=al_||'left';ctx.fillText(s,x,y)}
function bubble(x,y,r,lab,a){ctx.save();ctx.globalAlpha=a;ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x,y,r,0,6.283);ctx.fill();ctx.strokeStyle=ink(.85);ctx.lineWidth=1;ctx.stroke();ctx.textBaseline='middle';text(lab,x,y+.5,r*1.1,500,.9,'center');ctx.textBaseline='alphabetic';ctx.restore()}
function symbol(x,y,lab,a,sc){ctx.save();ctx.globalAlpha=a;var r=8.5*sc;ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x,y,r,0,6.283);ctx.fill();ctx.strokeStyle=ink(.85);ctx.lineWidth=1;ctx.stroke();ctx.beginPath();ctx.moveTo(x-r-4,y);ctx.lineTo(x+r+4,y);ctx.moveTo(x,y-r-4);ctx.lineTo(x,y+r+4);ctx.stroke();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x,y,r-1,0,6.283);ctx.fill();ctx.textBaseline='middle';text(lab,x,y+.5,7*sc,500,.9,'center');ctx.textBaseline='alphabetic';ctx.restore()}
function line3(a,b,al,col,lw){var p=pr(a[0],a[1],a[2]),q=pr(b[0],b[1],b[2]);ctx.strokeStyle=col||ink(al);ctx.lineWidth=lw||1;ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1]);ctx.stroke()}
function planLayer(s,t){
 var a=s.planA*s.g;if(a<.01)return;var d=s.drawT;
 ctx.save();ctx.globalAlpha=a;
 // axlar
 var pa=ease(d/1.6);
 ctx.setLineDash([16,3,2,3]);ctx.lineWidth=.8;ctx.strokeStyle=ink(.55);
 function ax(x0,y0,x1,y1){var p=pr(x0,y0,0),q=pr(lerp(x0,x1,pa),lerp(y0,y1,pa),0);ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1]);ctx.stroke()}
 ax(-3.2,-.2,23,-.2);ax(-3.2,8.2,23,8.2);ax(-.2,-3.4,-.2,9.6);ax(20.2,-3.4,20.2,9.6);
 ctx.setLineDash([]);
 var ba=ease((d-1.2)/.6);
 if(ba>0){var q;q=pr(-3.2,-.2,0);bubble(q[0]-11,q[1],10,'A',ba);q=pr(-3.2,8.2,0);bubble(q[0]-11,q[1],10,'B',ba);q=pr(-.2,-3.4,0);bubble(q[0],q[1]+11,10,'1',ba);q=pr(20.2,-3.4,0);bubble(q[0],q[1]+11,10,'2',ba)}
 // symboler
 syms.forEach(function(m,i){var q=pr(m[1],m[2],0),w=pr(m[3],m[4],0),k=ease((d-3.8-i*.25)/.4);if(k<=0)return;ctx.strokeStyle=ink(.7);ctx.lineWidth=.8;ctx.globalAlpha=a*k;ctx.beginPath();ctx.moveTo(q[0],q[1]);ctx.lineTo(w[0],w[1]);ctx.stroke();symbol(q[0],q[1],m[0],a*k,.6+.4*k);ctx.globalAlpha=a});
 // måttlinje
 var dp=ease((d-5)/1.2);if(dp>0){var p0=pr(0,10.3,0),p1=pr(lerp(0,20,dp),10.3,0);ctx.strokeStyle='rgb('+OR+')';ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(p0[0],p0[1]);ctx.lineTo(p1[0],p1[1]);ctx.moveTo(p0[0],p0[1]-6);ctx.lineTo(p0[0],p0[1]+6);if(dp>.99){ctx.moveTo(p1[0],p1[1]-6);ctx.lineTo(p1[0],p1[1]+6)}ctx.stroke();
  if(dp>.99){var m=pr(10,10.3,0);ctx.fillStyle='rgb('+OR+')';ctx.font='500 10px Poppins,sans-serif';ctx.textAlign='center';ctx.fillText('20 000',m[0],m[1]-7)}}
 ctx.restore()}
function scene(s,t){
 sinP=Math.sin(s.p);cosP=Math.cos(s.p);hs=s.hs;yaw=s.yaw;cY=Math.cos(yaw);sY=Math.sin(yaw);
 var g=s.g,ga=s.ga*g;ctx.globalAlpha=1;
 var d=s.drawT,hl=null;
 var cur=-1;if(t>=6.8&&t<12.8)cur=Math.floor((t-6.8)/.42)%cycle.length;
 // golvplatta
 if(hs>.02){ctx.globalAlpha=ga*Math.min(1,hs*2);slabs.forEach(function(b){drawBox(b,{sa:.95,ta:.97,line:.6,lw:.9,hl:cycle[cur]===slabEl})});ctx.globalAlpha=1}
 var items=[];
 els.forEach(function(e,ei){var on=cycle[cur]===e;
  e.b.forEach(function(b,k){var c=pr((b.x0+b.x1)/2,(b.y0+b.y1)/2,(b.z0+b.z1)/2);var idx=ei*3+k;
   items.push({d:c[2],f:function(){
    var dash=d<7?cl((d-.9-idx*.05)/1.1):1;var isW=e.t==='IfcWall';
    ctx.globalAlpha=(d<7?1:ga)*g;
    drawBox(b,{dash:dash,sa:.62,ta:1,line:1,lw:e.t==='IfcDuctSegment'?.9:1.2,hl:on&&(e.n==='Yttervägg S'?k===0:true),hatch:isW?cl((d-3)/1.5)*cl((s.p-.9)/.67):0});
    ctx.globalAlpha=1}})});
  if(e.c)e.c.forEach(function(c,k){var cc=pr(c.cx,c.cy,(c.z0+c.z1)/2);items.push({d:cc[2],f:function(){var al=(d<7?cl((d-4-k*.12)/.5):ga)*g;drawCyl(c,{al:al,hl:on})}})});
 });
 items.sort(function(a,b){return a.d-b.d});items.forEach(function(i){i.f()});
 ctx.globalAlpha=1;
 return cur}
function pointsLayer(s){
 if(s.pa<.01)return;var g=s.g*s.pa;
 ctx.save();var sw=s.sweep;
 // svepplan
 if(s.sw){var c=[[sw,-.6,-.3],[sw,8.6,-.3],[sw,8.6,3.1],[sw,-.6,3.1]].map(function(p){return pr(p[0],p[1],p[2])});ctx.fillStyle='rgba('+OR+',.07)';poly(c);ctx.fill();ctx.strokeStyle='rgba('+OR+',.9)';ctx.lineWidth=1.4;ctx.stroke()}
 var sz=mobile?1.5:1.8;
 ctx.fillStyle=ink(.62*g);
 for(var i=0,n=NP;i<n;i++){var x=pts[i*3];if(x>sw)continue;if(sw-x<1.4)continue;var q=pr(x,pts[i*3+1],pts[i*3+2]);ctx.fillRect(q[0],q[1],sz,sz)}
 ctx.fillStyle='rgba('+OR+','+(.9*g)+')';
 for(i=0;i<n;i++){x=pts[i*3];if(x>sw||sw-x>=1.4)continue;q=pr(x,pts[i*3+1],pts[i*3+2]);ctx.fillRect(q[0],q[1],sz+.8,sz+.8)}
 ctx.restore()}
function dimLayer(s){
 if(s.dimA<.01)return;ctx.save();ctx.globalAlpha=s.dimA*s.g;ctx.strokeStyle='rgb('+OR+')';ctx.lineWidth=1.4;
 var a=pr(0,-1.8,0),b=pr(20,-1.8,0);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.moveTo(a[0],a[1]-6);ctx.lineTo(a[0],a[1]+6);ctx.moveTo(b[0],b[1]-6);ctx.lineTo(b[0],b[1]+6);ctx.stroke();
 var m=pr(10,-1.8,0);ctx.fillStyle='rgb('+OR+')';ctx.font='500 11px Poppins,sans-serif';ctx.textAlign='center';ctx.fillText('20,00 m',m[0],m[1]+16);ctx.restore()}
function callout(s,cur){
 if(mobile||cur<0)return;var e=cycle[cur],g=s.g;
 var q=pr(e.a[0],e.a[1],e.a[2]);var t0=(cur*.95+10.8);var k=1;
 var right=q[0]+46+120<W-204;var ox=right?46:-46,oy=right?-52:44;
 var lx=q[0]+ox,ly=q[1]+oy;
 ctx.save();ctx.globalAlpha=g;ctx.strokeStyle='rgb('+OR+')';ctx.fillStyle='rgb('+OR+')';ctx.lineWidth=1.2;
 ctx.beginPath();ctx.arc(q[0],q[1],3.2,0,6.283);ctx.fill();ctx.beginPath();ctx.moveTo(q[0],q[1]);ctx.lineTo(lx,ly);ctx.lineTo(lx+(right?60:-60),ly);ctx.stroke();
 var tx=lx+(right?6:-6),al=right?'left':'right';
 text(e.t,tx,ly-6,11,600,.95,al);text(e.n,tx,ly+11,10,400,.65,al);ctx.restore();
 // egenskapspanel
 var pw=186,ph=40+e.p.length*17,px=W-pw-18,py=18;
 ctx.save();ctx.globalAlpha=g;ctx.fillStyle='rgba(255,255,255,.96)';ctx.fillRect(px,py,pw,ph);ctx.strokeStyle=ink(.85);ctx.lineWidth=1;ctx.strokeRect(px,py,pw,ph);
 ctx.fillStyle=ink(.92);ctx.fillRect(px,py,pw,20);text('IFC · EGENSKAPER',px+8,py+14,9,600,1);ctx.fillStyle='#fff';ctx.font='600 9px Poppins,sans-serif';ctx.textAlign='left';ctx.fillText('IFC · EGENSKAPER',px+8,py+14);
 text(e.t,px+8,py+38,10,600,.9);text('',0,0,1);
 e.p.forEach(function(r,i){var y=py+38+(i+1)*17-2;ctx.strokeStyle=ink(.12);ctx.beginPath();ctx.moveTo(px+8,y-12);ctx.lineTo(px+pw-8,y-12);ctx.stroke();text(r[0],px+8,y,9,400,.55);text(r[1],px+pw-8,y,9,500,.85,'right')});
 ctx.restore()}
function titleblock(s){
 if(mobile)return;var w=218,h=78,x=W-w-18,y=H-h-14,g=s.g;ctx.save();ctx.globalAlpha=g;ctx.fillStyle='rgba(255,255,255,.96)';ctx.fillRect(x,y,w,h);ctx.strokeStyle=ink(.85);ctx.lineWidth=1;ctx.strokeRect(x,y,w,h);
 var rows=['01  INMÄTNING · PUNKTMOLN','02  IFC-MODELL (BIM)','03  ORDNINGSTÄLLANDE RITNING','04  ARBETSBESKRIVNING'];
 rows.forEach(function(r,i){var yy=y+4+i*14,on=s.stage===i+1;ctx.fillStyle=ink(on?.92:.12);ctx.fillRect(x+8,yy+3,6,6);text(r,x+20,yy+10,9,on?600:400,on?.95:.5)});
 ctx.strokeStyle=ink(.2);ctx.beginPath();ctx.moveTo(x,y+h-14);ctx.lineTo(x+w,y+h-14);ctx.stroke();text('GENERISKT EXEMPEL · P.I. AB',x+8,y+h-4,7.5,500,.55);ctx.restore()}
function card(al,g,title,sub,items,tt,t,mode){
 if(al<.01)return;var w=S*11.4,h=S*17.4,x=CX-w/2-S*1.4,y=CY-h/2,pad=w*.08,fs=w*.042,ix=x+pad,iw=w-2*pad;
 ctx.save();ctx.globalAlpha=al*g;ctx.fillStyle='rgba(0,0,0,.07)';ctx.fillRect(x+4,y+5,w,h);ctx.fillStyle='#fff';ctx.fillRect(x,y,w,h);ctx.strokeStyle=ink(.85);ctx.lineWidth=1;ctx.strokeRect(x,y,w,h);
 var hy=y+pad;text('PROGRESS IN',ix,hy+fs,fs*1.1,700,.95);text('P.I. AB',ix,hy+fs*2.2,fs*.7,400,.55);
 text('Sida 1 (1)',x+w-pad,hy+fs,fs*.65,400,.5,'right');
 ctx.strokeStyle=ink(.85);ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(ix,hy+fs*3);ctx.lineTo(ix+iw,hy+fs*3);ctx.stroke();
 text(title,ix,hy+fs*5,fs*1.35,700,.95);text(sub,ix,hy+fs*6.3,fs*.78,400,.55);
 var gy=hy+fs*7.3,rh=fs*2.5,cw=iw/2;ctx.strokeStyle=ink(.45);ctx.lineWidth=.8;ctx.strokeRect(ix,gy,iw,rh*2);ctx.beginPath();ctx.moveTo(ix+cw,gy);ctx.lineTo(ix+cw,gy+rh*2);ctx.moveTo(ix,gy+rh);ctx.lineTo(ix+iw,gy+rh);ctx.stroke();
 [['OBJEKT','Skyddsrum, exempel'],['HANDLING','Iordningställande'],['DATUM','2026-12-14'],['REVIDERING','A']].forEach(function(r,i){var cx=ix+(i%2)*cw+fs*.5,cy=gy+Math.floor(i/2)*rh;text(r[0],cx,cy+fs*.9,fs*.5,500,.5);text(r[1],cx,cy+fs*1.95,fs*.72,600,.9)});
 var ry=gy+rh*2+fs*2.6;text(mode==1?'1  ÅTGÄRDER':'1  FÖRTECKNING',ix,ry,fs*.85,700,.95);
 ctx.strokeStyle=ink(.3);ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(ix,ry+fs*.55);ctx.lineTo(ix+iw,ry+fs*.55);ctx.stroke();
 items.forEach(function(r,i){var yy=ry+fs*2.7+i*fs*2.1,t0=tt+i*.5,k=cl((t-t0)/.5),c=cl((t-t0-.4)/.4);
  text('1.'+(i+1),ix,yy,fs*.72,500,.55);
  if(mode==1){var bx0=ix+fs*2.4;ctx.strokeStyle=ink(.8);ctx.lineWidth=1;ctx.strokeRect(bx0,yy-fs*.85,fs*.9,fs*.9);
   if(c>0){ctx.strokeStyle='rgb('+OR+')';ctx.lineWidth=1.5;ctx.beginPath();var bx=bx0+fs*.12,by=yy-fs*.4;ctx.moveTo(bx,by);ctx.lineTo(bx+fs*.3*Math.min(1,c*2.5),by+fs*.35*Math.min(1,c*2.5));if(c>.4){var q=(c-.4)/.6;ctx.lineTo(bx+fs*.3+fs*.55*q,by+fs*.35-fs*.8*q)}ctx.stroke()}
   ctx.save();ctx.beginPath();ctx.rect(bx0+fs*1.5,yy-fs*1.3,(iw-fs*4)*k,fs*1.8);ctx.clip();text(r[0],bx0+fs*1.5,yy,fs*.82,400,.88);ctx.restore()}
  else{ctx.strokeStyle=ink(.15);ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(ix,yy+fs*.7);ctx.lineTo(ix+iw,yy+fs*.7);ctx.stroke();
   ctx.save();ctx.globalAlpha=al*g*k;text(r[0],ix+fs*2.4,yy,fs*.82,400,.88);text(r[1],ix+iw,yy,fs*.82,700,.9,'right');ctx.restore()}});
 var fy=y+h-pad;ctx.strokeStyle=ink(.5);ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(ix,fy-fs*2.4);ctx.lineTo(ix+fs*8,fy-fs*2.4);ctx.stroke();
 text('Johan Sörbrand · SRG 2044',ix,fy-fs*1.1,fs*.62,500,.7);
 ctx.restore()}
function docLayer(s,t){
 card(s.doc1||0,s.g,'ARBETSBESKRIVNING','Iordningställande av skyddsrum · exempel',[['Inventering av utrustning'],['Stötvågsventil, fläkt och filter'],['TC-utrymme och vattentunnor'],['Luftsluss och skyddsdörrar'],['Reservutgång och tätning'],['Övertrycksmätare och slutkontroll']],20.6,t,1);
 card(s.doc2||0,s.g,'UTRUSTNINGSLISTA','Skyddsrumsförråd · exempel',[['Vattentunnor med lock','12 st'],['Toalettkärl med lock','24 st'],['Brytspett','1 st'],['Spade','1 st'],['Verktygslåda','1 st'],['Nyckelsats','1 st']],25,t,2)}
function draw(t){
 t=((t%T)+T)%T;var s=state(t);ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,RW,RH);ctx.setTransform(dpr*K,0,0,dpr*K,OX*dpr,OY*dpr);ctx.lineJoin='round';
 sinP=Math.sin(s.p);cosP=Math.cos(s.p);hs=s.hs;yaw=s.yaw;cY=Math.cos(yaw);sY=Math.sin(yaw);
 var cur=scene(s,t);
 planLayer(s,t);dimLayer(s);pointsLayer(s);callout(s,cur);docLayer(s,t);titleblock(s);ctx.globalAlpha=1;drawLogo(ctx,LG,'PIS',mobile?W/2:W*.745,H*.5,Math.min(H*.5,W*.28),s.gl)}
var LG=mkImg('PIS');
var raf,t0=null,run=false;
function loop(ts){if(!run)return;if(t0===null)t0=ts;draw((ts-t0)/1000);raf=requestAnimationFrame(loop)}
function start(){if(run||reduce)return;run=true;t0=null;raf=requestAnimationFrame(loop)}
function stop(){run=false;cancelAnimationFrame(raf)}
size();
if(reduce){draw(13)}else{
 if('IntersectionObserver' in window){new IntersectionObserver(function(e){e[0].isIntersecting?start():stop()}).observe(cv)}else start();
 document.addEventListener('visibilitychange',function(){document.hidden?stop():start()})}
var rt;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){size();if(reduce)draw(13)},150)});
window.__hero={draw:function(t){size();draw(t)},stop:stop,T:T};
})();
