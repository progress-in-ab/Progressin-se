(function(){
var LOGOS={"PIS": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" color=\"#111\"><rect x=\"6\" y=\"6\" width=\"108\" height=\"108\" rx=\"22\" ry=\"22\" fill=\"none\" stroke=\"#111\" stroke-width=\"10\"/><g fill=\"#111\"><rect x=\"33\" y=\"33\" width=\"12\" height=\"54\"/><rect x=\"54\" y=\"33\" width=\"12\" height=\"54\"/><rect x=\"75\" y=\"33\" width=\"12\" height=\"54\"/></g></svg>", "PIB": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" color=\"#111\"><rect x=\"6\" y=\"6\" width=\"108\" height=\"108\" rx=\"22\" ry=\"22\" fill=\"none\" stroke=\"#111\" stroke-width=\"10\"/><g fill=\"#111\"><polygon points=\"33,87 33,55 50,40 50,87\"/><polygon points=\"58,87 58,40 87,20 87,87\"/></g></svg>", "PIT": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" color=\"#111\"><rect x=\"6\" y=\"6\" width=\"108\" height=\"108\" rx=\"22\" ry=\"22\" fill=\"none\" stroke=\"#111\" stroke-width=\"10\"/><g fill=\"#111\"><rect x=\"32\" y=\"32\" width=\"22\" height=\"22\" rx=\"6\"/><rect x=\"66\" y=\"32\" width=\"22\" height=\"22\" rx=\"6\"/><rect x=\"32\" y=\"66\" width=\"22\" height=\"22\" rx=\"6\"/><rect x=\"66\" y=\"66\" width=\"22\" height=\"22\" rx=\"6\"/></g></svg>", "PIK": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" color=\"#111\"><rect x=\"6\" y=\"6\" width=\"108\" height=\"108\" rx=\"22\" ry=\"22\" fill=\"none\" stroke=\"#111\" stroke-width=\"10\"/><g fill=\"#111\"><polygon points=\"52,38 60,27 68,38\"/><rect x=\"52\" y=\"38\" width=\"16\" height=\"12\"/><polygon points=\"51,52 69,52 75,90 45,90\"/><rect x=\"44\" y=\"64\" width=\"32\" height=\"7\" fill=\"#fff\"/><polygon points=\"49,44 28,35 28,53\"/><polygon points=\"71,44 92,35 92,53\"/></g></svg>"};
var LABEL={PIS:'Skyddsrum',PIB:'Byggprocess',PIT:'Tech',PIK:'Krishantering'};
function mkImg(k){var i=new Image();i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(LOGOS[k]);return i}
function drawLogo(ctx,img,k,cx,cy,sz,a){if(a<=0||!img.complete)return;ctx.save();ctx.globalAlpha=a;var s=sz*(.92+.08*a);ctx.drawImage(img,cx-s/2,cy-s/2-14,s,s);ctx.fillStyle='rgba(17,17,17,.95)';ctx.textAlign='center';ctx.font='700 '+Math.max(11,sz*.1)+'px Poppins,sans-serif';ctx.fillText('PROGRESS IN',cx,cy+sz/2+10);ctx.font='400 '+Math.max(12,sz*.11)+'px Poppins,sans-serif';ctx.fillText(LABEL[k],cx,cy+sz/2+10+sz*.13);ctx.restore()}
var cv=document.getElementById('herocv');if(!cv)return;
var ctx=cv.getContext('2d');if(getComputedStyle(cv.parentElement).position==='static')cv.parentElement.style.position='relative';cv.parentElement.style.overflow='hidden';
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
var PARK=true,BL='20,70,255';
var W,H,dpr,S,CX,CY,mobile,T=PARK?33.7:40,SG=PARK?[[6.8,12.8,1.3]]:[[6.8,12.8,1.3],[33.6,34.4,3],[34.4,36.8,3],[36.8,37.3,3]],TR=T+SG.reduce(function(m,q){return m+(q[1]-q[0])*(q[2]-1)},0),RW,RH,K=1,OX=0,OY=0;
var PW=20,PD=8,DIMTXT='20 000',DIMM='20,00 m',MESH=null;
var MX=11.5,MY=3.8,WH=2.6,INK='17,17,17',OR='20,70,255';
var yaw,cY,sY,sinP,cosP,hs,P_;
function cl(x){return x<0?0:x>1?1:x}
function ease(x){x=cl(x);return x*x*(3-2*x)}
function lerp(a,b,t){return a+(b-a)*t}
function size(){var r=cv.parentElement.getBoundingClientRect();dpr=Math.min(window.devicePixelRatio||1,2);RW=r.width;RH=r.height;cv.width=Math.round(RW*dpr);cv.height=Math.round(RH*dpr);cv.style.opacity='1';mobile=RW<700;
 if(mobile){K=.42;W=300;H=230;OX=RW-14-W*K;OY=10}else{W=RW;H=RH;K=1;OX=0;OY=0}
 var aw=mobile?W*.96:W*.50;CX=mobile?W/2:W*.70;CY=mobile?H*.52:H*.585;S=Math.min(aw/29,H*.80/15.5)*(mobile?1:.84);}
function B(x0,x1,y0,y1,z0,z1){return{x0:x0,x1:x1,y0:y0,y1:y1,z0:z0,z1:z1}}
// ---- generisk, påhittad modell (ingen verklig byggnad) ----
var slabs=[B(-.4,20.4,-.4,8.4,-.3,0),B(20.4,24.4,2.1,5.9,-.3,0)];
var els=[];
function E(t,n,p,boxes,a,cyl){els.push({t:t,n:n,p:p,b:boxes,a:a,c:cyl||null})}
E('PIS_SR_YTTERVÄGG','Yttervägg S',[['Material','Betong C30/37'],['Tjocklek','400 mm'],['Bärande','Ja']],[B(-.4,20.4,-.4,0,0,WH)],[9,-.4,1.6]);
E('PIS_SR_YTTERVÄGG','Yttervägg N',[],[B(-.4,20.4,8,8.4,0,WH)],[0,0,0]);
E('PIS_SR_YTTERVÄGG','Yttervägg V',[],[B(-.4,0,0,8,0,WH)],[0,0,0]);
E('PIS_SR_YTTERVÄGG','Vägg Ö',[],[B(20,20.4,-.4,2.5,0,WH),B(20,20.4,5.5,8.4,0,WH)],[0,0,0]);
E('PIS_SR_LUFTSLUSS','Luftsluss',[['Typ','Luftsluss'],['Funktion','Passage vid övertryck'],['Dörrar','2 st skyddsdörr']],[B(20.4,24.4,2.1,2.5,0,WH),B(20.4,24.4,5.5,5.9,0,WH),B(24,24.4,2.5,5.5,0,WH)],[0,0,0]);
for(var i=0;i<6;i++){var cx=3+3.2*i;E('PIS_SR_PELARE_500X500','Pelare',[['Material','Betong C30/37'],['Höjd','2 600 mm'],['Bärande','Ja']],[B(cx-.25,cx+.25,3.75,4.25,0,WH)],[cx,4,1.3])}
E('PIS_SR_SKYDDSRUMSDÖRR','Skyddsrumsdörr',[['Material','Stål'],['Bredd','1 800 mm'],['Placering','Luftsluss']],[B(24.4,24.6,3.1,4.9,0,2.1)],[24.5,4,1.1]);
E('PIS_SR_VENTILATIONSRÖR100','Tilluftsrör',[['Form','Runt rör'],['Dimension','Ø100'],['System','Tilluft']],[B(1,19,7.6,7.9,2,2.3)],[6,7.75,2.15]);
var tanks=[];for(i=0;i<4;i++)for(var j=0;j<3;j++)tanks.push({cx:12.4+.9*i,cy:1.2+.9*j,r:.38,z0:0,z1:1.1});
E('PIS_SR_VATTENKÄRL_100L','Vattentunnor',[['Volym','100 l'],['Antal','12 st'],['Material','Plast']],[],[13.3,2.1,.9],tanks);
els[els.length-1].c=tanks;
E('PIS_SR_TC_UTRYMME','TC-utrymme',[['Typ','Torrtoalett'],['Antal','3 st'],['Placering','Avskilt utrymme']],[B(.6,1.2,.8,1.4,0,.45),B(.6,1.2,2.1,2.7,0,.45),B(.6,1.2,3.4,4.0,0,.45)],[.9,2.1,.4]);
E('PIS_SR_UTBLÅS','Utblås',[['System','Tilluft'],['Typ','Utblås'],['Dimension','Ø100']],[B(4.6,5,7.55,7.95,1.55,2),B(9.6,10,7.55,7.95,1.55,2),B(14.6,15,7.55,7.95,1.55,2)],[9.8,7.75,1.7]);
E('PIS_SR_RESERVUTGÅNG_BE6X8','Reservutgång',[['Typ','Reservutgång'],['Utförande','Schakt med lucka'],['Funktion','Andra utrymningsväg']],[B(13.8,14.1,-3.2,-.4,0,WH),B(16.1,16.4,-3.2,-.4,0,WH),B(13.8,16.4,-3.5,-3.2,0,WH),B(14.2,15.9,-2.9,-.5,2.1,2.3)],[15,-1.8,1.2]);
E('PIS_SR_STÖTVÅGSVENTIL','Stötvågsventil',[['Typ','Stötvågsventil'],['System','Tilluft'],['Funktion','Skydd mot tryckstöt']],[B(.1,.9,7.1,7.9,1.5,2.5)],[.5,7.5,2.2]);
E('PIS_SR_VENTILATIONSAGGREGAT','Fläkt med handvev',[['Typ','Skyddsrumsfläkt'],['Drift','El och handvev'],['System','Tilluft']],[B(1.3,2.2,7.1,7.9,0,.9)],[1.75,7.5,.5]);
E('PIS_SR_SKYDDSFILTER_FAG','Skyddsfilter',[['Typ','Skyddsrumsfilter'],['System','Tilluft'],['Funktion','Filtrerar tilluft']],[B(2.5,3.5,7.0,7.9,0,1.5)],[3,7.4,.8]);
E('PIS_SR_ÖVERTRYCKSMÄTARE','Övertrycksmätare',[['Typ','Övertrycksmätare'],['Funktion','Visar övertryck i rummet'],['Placering','Vägg']],[B(4.3,4.8,7.8,8,1.3,1.7)],[4.55,7.9,1.5]);
E('PIS_SR_FÖRRÅD','Skyddsrumsförråd',[['Typ','Förråd med nätvägg'],['Innehåll','Grundutrustning'],['Placering','Bakre delen']],[B(16.5,16.55,4.4,7.6,0,WH),B(19.45,19.5,4.4,7.6,0,WH),B(16.5,19.5,4.4,4.45,0,WH)],[18,4.4,1.3]);
var slabEl={t:'PIS_SR_GOLVPLATTA',n:'Golvplatta',p:[['Material','Betong C30/37'],['Tjocklek','300 mm'],['Yta','180 m²']],a:[4,3,-.15]};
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
var LEGN=['01','04','12','16','20','21','24','26','33'];
function hiOf(n,t){var i=LEGN.indexOf(n);return i>=0&&t>=30.9+i*.38&&t<36.6}
var syms=[['01',3.6,-1.9,3.6,-.4],['04',10,-1.9,10,-.4],['20',16.5,-1.9,16.5,-.4],['24',1.6,6.2,.2,6.2],['21',1.6,1.6,.2,1.6],['12',9,6.3,9,7.6],['26',17,6.3,17,7.6],['16',11,5.6,11.9,3.2],['33',22,7.5,22,5.9]];
// ---- tillstånd per tid ----
function state(t){
 var s={};var d90=Math.PI/2,d36=36*Math.PI/180;
 var a=ease((t-12.8)/3);
 s.p=lerp(d36,d90,a);s.hs=1-a;
 s.yaw=lerp(-.5+Math.min(t,12.8)*.07,0,a);
 s.drawT=99;
 s.planA=t<14.3?0:t<15.5?ease((t-14.3)/1.2):t<17?1:t<30.2?lerp(1,.15,ease((t-17)/1)):lerp(.15,1,ease((t-30.2)/1));s.p5=ease((t-30.2)/1)*(1-ease((t-36.3)/.4));
 s.ga=t<5?0:t<6.2?ease((t-5)/1.2):t<17?1:t<30.2?lerp(1,.15,ease((t-17)/1)):lerp(.15,1,ease((t-30.2)/1));
 s.pa=t<.8?0:t<5.5?1:1-ease((t-5.5)/1.2);
 s.sweep=lerp(-1.5,25.6,cl((t-.8)/4.2));
 s.sw=(t>.8&&t<5)?1:0;
 s.dimA=ease((t-4)/.6)*(1-ease((t-6)/.6));
 var fo=t>36.8?1-ease((t-36.8)/.8):1;
 s.g=(t<.4?t/.4:1)*fo;if(PARK&&t<1.1)s.g=ease(t/1.1);s.fo=fo;
 s.gl=ease((t-37.6)/.9)*(t>(PARK?40.6:39.3)?((PARK?41.5:40)-t)/(PARK?.9:.7):1);
 s.docA=ease((t-17.2)/.8)*fo;s.doc2=ease((t-25.6)/.6)*(1-ease((t-30)/.5))*fo;s.doc1=s.docA*(1-ease((t-21.8)/.5));s.forr=ease((t-22)/.8)*(1-ease((t-25.4)/.5))*fo;
 s.stage=t<1.8?1:t<6.5?2:t<13?3:t<17?4:t<21.8?5:t<30.2?6:7;
 return s}
function pr(x,y,z){var dx=x-MX,dy=y-MY,u=cY*dx-sY*dy,v=sY*dx+cY*dy;return[CX+u*S,CY-(v*sinP+z*hs*cosP)*S,-v*cosP+z*hs*sinP]}
function ink(a){return'rgba('+INK+','+a+')'}
function poly(q){ctx.beginPath();ctx.moveTo(q[0][0],q[0][1]);for(var i=1;i<q.length;i++)ctx.lineTo(q[i][0],q[i][1]);ctx.closePath()}
function facing(nx,ny,nz){var nu=cY*nx-sY*ny,nv=sY*nx+cY*ny;return -nv*cosP+nz*sinP>1e-4}
function hatch(q,al){if(al<.02)return;var mnx=1e9,mxx=-1e9,mny=1e9,mxy=-1e9;q.forEach(function(p){mnx=Math.min(mnx,p[0]);mxx=Math.max(mxx,p[0]);mny=Math.min(mny,p[1]);mxy=Math.max(mxy,p[1])});
 ctx.save();poly(q);ctx.clip();ctx.strokeStyle=ink(al*.5);ctx.lineWidth=.7;ctx.beginPath();var h=mxy-mny;for(var x=mnx-h;x<mxx;x+=4.5){ctx.moveTo(x,mxy);ctx.lineTo(x+h,mny)}ctx.stroke();ctx.restore()}
function drawBox(b,o){
 var x0=b.x0,x1=b.x1,y0=b.y0,y1=b.y1,z0=b.z0,z1=b.z1;
 var DK=o.dark;var F=[[[1,0,0],[[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[x1,y0,z1]],'230,230,230'],[[-1,0,0],[[x0,y0,z0],[x0,y1,z0],[x0,y1,z1],[x0,y0,z1]],'230,230,230'],[[0,1,0],[[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]],'214,214,214'],[[0,-1,0],[[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]],'214,214,214'],[[0,0,1],[[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]],'255,255,255']];
 var dash=o.dash==null?1:o.dash,lw=o.lw||1.1;
 for(var i=0;i<F.length;i++){var f=F[i];if(!facing(f[0][0],f[0][1],f[0][2]))continue;
  var q=f[1].map(function(p){return pr(p[0],p[1],p[2])});var top=i===4;
  if(dash>=1){var fc=f[2];if(DK){var v=parseInt(fc)||220;v=Math.round(v*.62);fc=v+','+v+','+v}ctx.fillStyle='rgba('+fc+','+(top?(DK?1:o.ta):(DK?.96:o.sa))+')';poly(q);ctx.fill();if(top)hatch(q,o.hatch||0)}
  ctx.lineWidth=o.hl?2:lw;ctx.strokeStyle=o.hl?'rgba('+OR+',1)':ink(.85*o.line);
  poly(q);
  if(dash<1&&top){var L=0;for(var k=0;k<4;k++){var a=q[k],c=q[(k+1)%4];L+=Math.hypot(c[0]-a[0],c[1]-a[1])}ctx.setLineDash([L*dash,L+5]);ctx.stroke();ctx.setLineDash([])}else if(dash>=1)ctx.stroke();
 }}
function drawCyl(c,o){
 var N=18,tp=[],bt=[];for(var i=0;i<N;i++){var a=i/N*6.283,x=c.cx+Math.cos(a)*c.r,y=c.cy+Math.sin(a)*c.r;tp.push(pr(x,y,c.z1));bt.push(pr(x,y,c.z0))}
 var mn=0,mx=0;for(i=1;i<N;i++){if(tp[i][0]<tp[mn][0])mn=i;if(tp[i][0]>tp[mx][0])mx=i}
 ctx.globalAlpha=o.al;
 if(hs>.02){ctx.fillStyle=o.dark?'rgba(140,140,140,.95)':'rgba(222,222,222,.9)';poly(bt);ctx.fill();ctx.beginPath();ctx.moveTo(bt[mn][0],bt[mn][1]);ctx.lineTo(tp[mn][0],tp[mn][1]);ctx.lineTo(tp[mx][0],tp[mx][1]);ctx.lineTo(bt[mx][0],bt[mx][1]);ctx.closePath();ctx.fill();
  ctx.strokeStyle=ink(.7);ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(bt[mn][0],bt[mn][1]);ctx.lineTo(tp[mn][0],tp[mn][1]);ctx.moveTo(bt[mx][0],bt[mx][1]);ctx.lineTo(tp[mx][0],tp[mx][1]);ctx.stroke()}
 ctx.fillStyle=o.dark?'rgba(186,186,186,.98)':'rgba(255,255,255,.95)';poly(tp);ctx.fill();ctx.strokeStyle=o.hl?'rgba('+OR+',1)':ink(.8);ctx.lineWidth=o.hl?2:.9;ctx.stroke();ctx.globalAlpha=1}
function text(s,x,y,sz,w,al,al_){ctx.font=(w||400)+' '+sz+'px Poppins,sans-serif';ctx.fillStyle=ink(al==null?.8:al);ctx.textAlign=al_||'left';ctx.fillText(s,x,y)}
function bubble(x,y,r,lab,a){ctx.save();ctx.globalAlpha=a;ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x,y,r,0,6.283);ctx.fill();ctx.strokeStyle=ink(.85);ctx.lineWidth=1;ctx.stroke();ctx.textBaseline='middle';text(lab,x,y+.5,r*1.1,500,.9,'center');ctx.textBaseline='alphabetic';ctx.restore()}
function symbol(x,y,lab,a,sc,hi){ctx.save();ctx.globalAlpha=a;var r=8.5*sc,oc='rgb('+OR+')';ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x,y,r,0,6.283);ctx.fill();ctx.strokeStyle=oc;ctx.lineWidth=hi?1.8:1.1;ctx.stroke();ctx.beginPath();ctx.moveTo(x-r-4,y);ctx.lineTo(x+r+4,y);ctx.moveTo(x,y-r-4);ctx.lineTo(x,y+r+4);ctx.stroke();ctx.fillStyle=hi?'#dbe6ff':'#fff';ctx.beginPath();ctx.arc(x,y,r-1,0,6.283);ctx.fill();ctx.textBaseline='middle';ctx.fillStyle=oc;ctx.font=(hi?700:600)+' '+(7*sc)+'px Poppins,sans-serif';ctx.textAlign='center';ctx.fillText(lab,x,y+.5);ctx.textBaseline='alphabetic';ctx.restore()}
function line3(a,b,al,col,lw){var p=pr(a[0],a[1],a[2]),q=pr(b[0],b[1],b[2]);ctx.strokeStyle=col||ink(al);ctx.lineWidth=lw||1;ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1]);ctx.stroke()}
function grid(a){var st=Math.max(16,Math.round(H/17));ctx.save();ctx.globalAlpha=ctx.globalAlpha*a;ctx.strokeStyle='rgba(110,165,190,.3)';ctx.lineWidth=.7;ctx.beginPath();for(var x=.5;x<W;x+=st){ctx.moveTo(x,0);ctx.lineTo(x,H)}for(var y=.5;y<H;y+=st){ctx.moveTo(0,y);ctx.lineTo(W,y)}ctx.stroke();ctx.restore()}
function planLayer(s,t){
 var a=s.planA*s.g;if(a<.01)return;var d=s.drawT;
 ctx.save();ctx.globalAlpha=a;grid(1);
 // axlar
 var pa=ease(d/1.6);
 ctx.setLineDash([16,3,2,3]);ctx.lineWidth=.8;ctx.strokeStyle=ink(.55);
 function ax(x0,y0,x1,y1){var p=pr(x0,y0,0),q=pr(lerp(x0,x1,pa),lerp(y0,y1,pa),0);ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1]);ctx.stroke()}
 ax(-3.2,-.2,PW+2.6,-.2);ax(-3.2,PD+.2,PW+2.6,PD+.2);ax(-.2,-3.4,-.2,PD+1.6);ax(PW+.2,-3.4,PW+.2,PD+1.6);
 ctx.setLineDash([]);
 var ba=ease((d-1.2)/.6);
 if(ba>0){var q;q=pr(-3.2,-.2,0);bubble(q[0]-11,q[1],10,'A',ba);q=pr(-3.2,PD+.2,0);bubble(q[0]-11,q[1],10,'B',ba);q=pr(-.2,-3.4,0);bubble(q[0],q[1]+11,10,'1',ba);q=pr(PW+.2,-3.4,0);bubble(q[0],q[1]+11,10,'2',ba)}
 // symboler
 syms.forEach(function(m,i){var q=pr(m[1],m[2],0),w=pr(m[3],m[4],0),k=ease((d-3.8-i*.25)/.4);if(k<=0)return;ctx.strokeStyle=ink(.7);ctx.lineWidth=.8;ctx.globalAlpha=a*k;ctx.beginPath();ctx.moveTo(q[0],q[1]);ctx.lineTo(w[0],w[1]);ctx.stroke();symbol(q[0],q[1],m[0],a*k,.6+.4*k,hiOf(m[0],t));ctx.globalAlpha=a});
 // måttlinje
 var dp=ease((d-5)/1.2);if(dp>0){var p0=pr(0,PD+(MESH?3.9:2.3),0),p1=pr(lerp(0,PW,dp),PD+(MESH?3.9:2.3),0);ctx.strokeStyle=ink(.9);ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(p0[0],p0[1]);ctx.lineTo(p1[0],p1[1]);ctx.moveTo(p0[0],p0[1]-6);ctx.lineTo(p0[0],p0[1]+6);if(dp>.99){ctx.moveTo(p1[0],p1[1]-6);ctx.lineTo(p1[0],p1[1]+6)}ctx.stroke();
  if(dp>.99){var m=pr(PW/2,PD+(MESH?3.9:2.3),0);ctx.fillStyle=ink(.9);ctx.font='500 10px Poppins,sans-serif';ctx.textAlign='center';ctx.fillText(DIMTXT,m[0],m[1]-7)}}
 ctx.restore()}
function scene(s,t){
 sinP=Math.sin(s.p);cosP=Math.cos(s.p);hs=s.hs;yaw=s.yaw;cY=Math.cos(yaw);sY=Math.sin(yaw);
 var g=s.g,ga=s.ga*g;ctx.globalAlpha=1;
 var d=s.drawT,hl=null;
 var cur=-1,n0=cycle.length;CF={a:-1,b:-1,f:1};
 if(t>=6.8&&t<12.8){var q=(t-6.8)/1.0,fl=Math.floor(q);cur=fl%n0;CF={a:cur,b:fl>0?(fl-1)%n0:-1,f:q-fl}}
 else if(t>=12.8&&t<13.3){var q2=(t-12.8)/.5,fl2=Math.floor((12.8-6.8)/1.0-1e-6);CF={a:-1,b:fl2%n0,f:q2}}
 if(MESH){meshScene(s,t,cur);return cur}
 // golvplatta
 if(hs>.02){ctx.globalAlpha=ga*Math.min(1,hs*2);slabs.forEach(function(b){drawBox(b,{sa:.95,ta:.97,line:.6,lw:.9,hl:cycle[cur]===slabEl})});ctx.globalAlpha=1}
 var items=[];
 els.forEach(function(e,ei){var on=cycle[cur]===e;
  e.b.forEach(function(b,k){var c=pr((b.x0+b.x1)/2,(b.y0+b.y1)/2,(b.z0+b.z1)/2);var idx=ei*3+k;
   items.push({d:c[2],f:function(){
    var dash=d<7?cl((d-.9-idx*.05)/1.1):1;var isW=/YTTERVÄGG/.test(e.t);
    ctx.globalAlpha=(d<7?1:ga)*g;
    drawBox(b,{dark:!/YTTERVÄGG|PELARE/.test(e.t),dash:dash,sa:.62,ta:1,line:1,lw:/VENTILATIONSRÖR/.test(e.t)?.9:1.2,hl:on&&(e.n==='Yttervägg S'?k===0:true),hatch:isW?cl((d-3)/1.5)*cl((s.p-.9)/.67):0});
    ctx.globalAlpha=1}})});
  if(e.c)e.c.forEach(function(c,k){var cc=pr(c.cx,c.cy,(c.z0+c.z1)/2);items.push({d:cc[2],f:function(){var al=(d<7?cl((d-4-k*.12)/.5):ga)*g;drawCyl(c,{al:al,hl:on,dark:1})}})});
 });
 items.sort(function(a,b){return a.d-b.d});items.forEach(function(i){i.f()});
 ctx.globalAlpha=1;
 return cur}
function pointsLayer(s){
 if(s.pa<.01)return;var g=s.g*s.pa;
 ctx.save();var sw=s.sweep;
 // svepplan
 if(s.sw){var c=[[sw,-.6,-.3],[sw,PD+.6,-.3],[sw,PD+.6,3.1],[sw,-.6,3.1]].map(function(p){return pr(p[0],p[1],p[2])});ctx.fillStyle='rgba('+OR+',.07)';poly(c);ctx.fill();ctx.strokeStyle='rgba('+OR+',.9)';ctx.lineWidth=1.4;ctx.stroke()}
 var sz=mobile?1.5:1.8;
 ctx.fillStyle=ink(.62*g);
 for(var i=0,n=NP;i<n;i++){var x=pts[i*3];if(x>sw)continue;if(sw-x<1.4)continue;var q=pr(x,pts[i*3+1],pts[i*3+2]);ctx.fillRect(q[0],q[1],sz,sz)}
 ctx.fillStyle='rgba('+OR+','+(.9*g)+')';
 for(i=0;i<n;i++){x=pts[i*3];if(x>sw||sw-x>=1.4)continue;q=pr(x,pts[i*3+1],pts[i*3+2]);ctx.fillRect(q[0],q[1],sz+.8,sz+.8)}
 ctx.restore()}
function dimLayer(s){
 if(s.dimA<.01)return;ctx.save();ctx.globalAlpha=s.dimA*s.g;ctx.strokeStyle='rgb('+OR+')';ctx.lineWidth=1.4;
 var a=pr(0,-1.8,0),b=pr(PW,-1.8,0);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.moveTo(a[0],a[1]-6);ctx.lineTo(a[0],a[1]+6);ctx.moveTo(b[0],b[1]-6);ctx.lineTo(b[0],b[1]+6);ctx.stroke();
 var m=pr(PW/2,-1.8,0);ctx.fillStyle='rgb('+OR+')';ctx.font='500 11px Poppins,sans-serif';ctx.textAlign='center';ctx.fillText(DIMM,m[0],m[1]+16);ctx.restore()}
var CF={a:-1,b:-1,f:1};
function calloutX(s){var g0=s.g,f=CF.f;if(!mobile&&(CF.a>=0||CF.b>=0)){var mr=0;cycle.forEach(function(e){mr=Math.max(mr,e.p.length)});var pw=186,ph=40+mr*17,px=W-pw-18,py=18,fg=g0*(CF.a<0?1-ease(f):CF.b<0?ease(f/.5):1);ctx.save();ctx.globalAlpha=fg;ctx.fillStyle='rgba(255,255,255,.96)';ctx.fillRect(px,py,pw,ph);ctx.strokeStyle=ink(.85);ctx.lineWidth=1;ctx.strokeRect(px,py,pw,ph);ctx.fillStyle=ink(.92);ctx.fillRect(px,py,pw,20);ctx.fillStyle='#fff';ctx.font='600 9px Poppins,sans-serif';ctx.textAlign='left';ctx.fillText('PIS BIM · EGENSKAPER',px+8,py+14);ctx.restore()}if(CF.b>=0&&f<1){s.g=g0*(1-ease(f/.5));callout(s,CF.b)}if(CF.a>=0){s.g=g0*ease((f-.45)/.55);callout(s,CF.a)}s.g=g0}
function callout(s,cur,pg){
 if(mobile||cur<0)return;var e=cycle[cur],g=s.g;
 var q=pr(e.a[0],e.a[1],e.a[2]);var t0=(cur*.95+10.8);var k=1;
 var pxl=W-186-18,ty=18+34;
 ctx.save();ctx.globalAlpha=g;ctx.strokeStyle='rgb('+BL+')';ctx.fillStyle='rgb('+BL+')';ctx.lineWidth=1.2;
 ctx.beginPath();ctx.arc(q[0],q[1],3.2,0,6.283);ctx.fill();ctx.beginPath();ctx.moveTo(q[0],q[1]);ctx.lineTo(pxl-22,ty);ctx.lineTo(pxl,ty);ctx.stroke();ctx.restore();
 // egenskapspanel (ram står still, bara texten byts)
 var pw=186,px=W-pw-18,py=18;
 ctx.save();ctx.globalAlpha=g;
 e.p.forEach(function(r,i){});
 ctx.globalAlpha=pg==null?g:pg;
 text(e.t,px+8,py+38,10,600,.9);text('',0,0,1);
 e.p.forEach(function(r,i){var y=py+38+(i+1)*17-2;ctx.strokeStyle=ink(.12);ctx.beginPath();ctx.moveTo(px+8,y-12);ctx.lineTo(px+pw-8,y-12);ctx.stroke();text(r[0],px+8,y,9,400,.55);text(r[1],px+pw-8,y,9,500,.85,'right')});
 ctx.restore()}
function titleblock(s){
 if(mobile)return;var w=218,h=106,x=W-w-18,y=H-h-14,g=s.g*(s.tb==null?1:s.tb);ctx.save();ctx.globalAlpha=g;ctx.fillStyle='rgba(255,255,255,.96)';ctx.fillRect(x,y,w,h);ctx.strokeStyle=ink(.85);ctx.lineWidth=1;ctx.strokeRect(x,y,w,h);
 var rows=['01  STATUSBESIKTNING','02  LASERSKANNING · PUNKTMOLN','03  BIM 3D-MODELL','04  ORDNINGSTÄLLANDE RITNING','05  SKYDDSRUMSYTTRANDE','06  UTRUSTNINGSINVENTERING'];
 rows.forEach(function(r,i){var yy=y+4+i*14,on=s.stage===i+1;ctx.fillStyle=ink(on?.92:.12);ctx.fillRect(x+8,yy+3,6,6);fitText(r,x+20,yy+10,9,on?600:400,on?.95:.5,w-28)});
 ctx.strokeStyle=ink(.2);ctx.beginPath();ctx.moveTo(x,y+h-14);ctx.lineTo(x+w,y+h-14);ctx.stroke();text('ILLUSTRATIVT EXEMPEL',x+8,y+h-4,7.5,500,.55);ctx.restore()}
function tm(str,sz,w){ctx.font=(w||400)+' '+sz+'px Poppins,sans-serif';return ctx.measureText(str).width}
function docFrame(al,g,fs,x,y,w,h,pad,page){
 ctx.fillStyle='rgba(0,0,0,.07)';ctx.fillRect(x+4,y+5,w,h);ctx.fillStyle='#fff';ctx.fillRect(x,y,w,h);ctx.strokeStyle=ink(.85);ctx.lineWidth=1;ctx.strokeRect(x,y,w,h);
 var ix=x+pad,iw=w-2*pad;text('Skyddsrumsyttrande',ix,y+pad*.8+fs*.5,fs*.62,700,.95);text('Sida '+page+' av 2',x+w-pad,y+pad*.8+fs*.5,fs*.62,400,.7,'right');
 var fy=y+h-pad*.8;ctx.strokeStyle=ink(.85);ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(ix,fy-fs*4.4);ctx.lineTo(ix+iw,fy-fs*4.4);ctx.moveTo(ix,fy+fs*.3);ctx.lineTo(ix+iw,fy+fs*.3);ctx.stroke();
 text('P R O G R E S S   I N   A B',x+w/2,fy-fs*2.9,fs*.7,600,.9,'center');text('SKYDDSRUMSSAKKUNNIG',x+w/2,fy-fs*1.7,fs*.45,400,.6,'center');text('ILLUSTRATIVT EXEMPEL',x+w/2,fy-fs*.7,fs*.45,400,.6,'center')}
function rev(k,x,y,wd,fn){ctx.save();ctx.beginPath();ctx.rect(x-2,y-60,wd*k+4,90);ctx.clip();fn();ctx.restore()}
function yttrande(s,t){
 var al=s.doc1||0;if(al<.01)return;var g=s.g,w=S*11.4,h=S*17.4,x=CX-w/2-S*1.4,y=CY-h/2,pad=w*.08,fs=w*.042,ix=x+pad,iw=w-2*pad;
 ctx.save();ctx.globalAlpha=al*g;docFrame(al,g,fs,x,y,w,h,pad,1);
 var y0=y+pad+fs*3.4;
 text('Bilaga 1 gällande åtgärder, skyddsrum ',ix,y0,fs*.78,700,.95);var tw=tm('Bilaga 1 gällande åtgärder, skyddsrum ',fs*.78,700);text('123456-7',ix+tw,y0,fs*.78,700,1);
 ctx.fillStyle='rgb('+OR+')';ctx.globalAlpha=al*g;
 var secs=[{n:'01.1',t:'Skyddsrumsfunktion',y:y0+fs*3.2,t0:17.8,L:[['Anmärkning 01a-1:','Ej klart inom två dygn.'],['Åtgärd:','Ovidkommande inredning tas bort så att'],['','iordningställandetiden klaras.'],['T','Typlösning: T01-101']]},
  {n:'12.1',t:'Skyddsrumsstomme',y:y0+fs*13.8,t0:19.6,L:[['Anmärkning:','Kanal genom taket saknar tätning.'],['Åtgärd:','Genomföringen tätas och öppningen'],['','igenlagas så att taket blir tätt.'],['T','Typlösning: T12-102']]}];
 secs.forEach(function(sc,si){var k0=cl((t-sc.t0)/.5);
  text(sc.n+' '+sc.t,ix+fs*2.6,sc.y,fs*.8,700,.95*k0);
  ctx.strokeStyle=ink(.85*k0);ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(ix,sc.y+fs*.5);ctx.lineTo(ix+iw,sc.y+fs*.5);ctx.stroke();
  sc.L.forEach(function(l,i){var yy=sc.y+fs*2.3+i*fs*1.5+(l[0]==='T'?fs*.5:0),k=cl((t-sc.t0-.4-i*.35)/.5);if(k<=0)return;
   rev(k,ix,yy,iw,function(){if(l[0]==='T'){text(l[1],ix,yy,fs*.68,400,.5)}else{var bw=l[0]?tm(l[0]+' ',fs*.7,700):0;if(l[0])text(l[0],ix,yy,fs*.7,700,.95);text(l[1],ix+bw,yy,fs*.7,400,.88)}})})});
 ctx.restore();
 // taggar från planen glider till punktnumren
 var tg=[{n:'01',t0:16.9,sx:CX-S*4.2,sy:CY+S*1.6,ty:secs[0].y,t1:17.9},{n:'12',t0:18.5,sx:CX+S*1.5,sy:CY-S*2.2,ty:secs[1].y,t1:19.7}];
 tg.forEach(function(q){var a=ease((t-q.t0)/(q.t1-q.t0));if(t<q.t0-.4)return;var px=lerp(q.sx,ix+fs*1.1,a),py=lerp(q.sy,q.ty-fs*.3,a),r=lerp(S*.45,fs*.9,a);
  ctx.save();ctx.globalAlpha=g*Math.min(1,ease((t-q.t0+.4)/.4));ctx.fillStyle='#fff';ctx.strokeStyle='rgb('+OR+')';ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(px,py,r,0,7);ctx.fill();ctx.stroke();
  text(q.n,px,py+r*.35,r*.95,700,.9,'center');ctx.restore()})}
function utrustning(s,t){
 var al=s.doc2||0;if(al<.01)return;var g=s.g,w=S*11.4,h=S*17.4,x=CX-w/2-S*1.4,y=CY-h/2,pad=w*.08,fs=w*.042,ix=x+pad,iw=w-2*pad;
 ctx.save();ctx.globalAlpha=al*g;docFrame(al,g,fs,x,y,w,h,pad,2);
 var y0=y+pad+fs*3.4;text('Utrustning – grundutrustning i skyddsrumsförråd',ix,y0,fs*.78,700,.95);
 text('Sammanställning av lös grundutrustning, exempel',ix,y0+fs*1.5,fs*.58,400,.55);
 var hy=y0+fs*3.4;text('Utrustning',ix,hy,fs*.66,700,.9);text('Antal',ix+iw,hy,fs*.66,700,.9,'right');ctx.strokeStyle=ink(.85);ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(ix,hy+fs*.5);ctx.lineTo(ix+iw,hy+fs*.5);ctx.stroke();
 var R=[['G','Ventilation/filter'],['Skyddsfilter FAG','2 st'],['Vev för manuell drift av aggregat','2 st'],['G','Övertrycksmätare'],['Övertrycksmätare inkl. slang och vätska','1 st'],['G','Toalettutrymme (TC) och vatten'],['Toalettkärl med lock och sittring','12 st'],['Vattenkärl, total volym 1 200 liter','12 st'],['G','Grundverktyg'],['Brytspett (ca 1,5 m)','1 st'],['Kofot (ca 750 mm)','1 st']];
 R.forEach(function(r,i){var yy=hy+fs*2.1+i*fs*1.62,k=cl((t-25.9-i*.27)/.4);if(k<=0)return;ctx.save();ctx.globalAlpha=al*g*k;
  if(r[0]==='G'){text(r[1],ix,yy,fs*.66,700,.95)}else{text(r[0],ix+fs*.7,yy,fs*.66,400,.88);text(r[1],ix+iw,yy,fs*.66,500,.88,'right');ctx.strokeStyle=ink(.12);ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(ix,yy+fs*.55);ctx.lineTo(ix+iw,yy+fs*.55);ctx.stroke()}ctx.restore()});
 ctx.restore()}
function docLayer(s,t){yttrande(s,t);utrustning(s,t)}
function forradOld(s,t){
 if(!s.forr||s.forr<.01)return;var g=s.g*s.forr,z=lerp(.55,1,ease((t-22)/1.4)),w=S*12.5,h=S*9,cx=CX-S*.5,cy=CY+S*.2;
 ctx.save();ctx.globalAlpha=g;ctx.translate(cx,cy);ctx.scale(z,z);ctx.translate(-cx,-cy);
 var x=cx-w/2,y=cy-h/2;
 // nätvägg
 ctx.strokeStyle=ink(.12);ctx.lineWidth=.8;for(var i=0;i<=24;i++){ctx.beginPath();ctx.moveTo(x+w*i/24,y);ctx.lineTo(x+w*i/24,y+h);ctx.stroke()}for(i=0;i<=16;i++){ctx.beginPath();ctx.moveTo(x,y+h*i/16);ctx.lineTo(x+w,y+h*i/16);ctx.stroke()}
 ctx.strokeStyle=ink(.9);ctx.lineWidth=2;ctx.strokeRect(x,y,w,h);
 // hyllor
 var sh=[y+h*.34,y+h*.62],lx=x+w*.04,rx=x+w*.96;
 ctx.lineWidth=2;ctx.strokeStyle=ink(.9);sh.forEach(function(yy){ctx.beginPath();ctx.moveTo(lx,yy);ctx.lineTo(rx,yy);ctx.stroke()});
 // plastlådor
 var box=[['Dörrar och tätning'],['Ventilation, vev'],['Skyddsplåt, proppar'],['Grundverktyg'],['Brandmateriel'],['Sjukvård']];
 box.forEach(function(b,i){var row=i<3?0:1,col=i%3,bw=w*.27,bh=h*.2,bx=x+w*.06+col*(bw+w*.035),by=(row?sh[1]:sh[0])-bh;
  var k=cl((t-22.6-i*.12)/.4);ctx.save();ctx.globalAlpha=g*k;ctx.fillStyle='rgba(255,255,255,.92)';ctx.fillRect(bx,by,bw,bh);ctx.strokeStyle=ink(.85);ctx.lineWidth=1.4;ctx.strokeRect(bx,by,bw,bh);ctx.beginPath();ctx.moveTo(bx,by+bh*.22);ctx.lineTo(bx+bw,by+bh*.22);ctx.stroke();
  ctx.strokeStyle='rgb('+OR+')';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(bx+bw*.38,by+bh*.11);ctx.lineTo(bx+bw*.62,by+bh*.11);ctx.stroke();
  text(b[0],bx+bw/2,by+bh*.66,Math.max(7,bw*.095),500,.85,'center');ctx.restore()});
 // vattenkärl och toalettkärl på golvet
 var fl=y+h-6;for(i=0;i<5;i++){var k2=cl((t-23.4-i*.1)/.4),tx=x+w*.1+i*w*.075;ctx.save();ctx.globalAlpha=g*k2;ctx.fillStyle='rgba(180,180,180,.95)';ctx.strokeStyle=ink(.85);ctx.lineWidth=1.4;ctx.beginPath();ctx.rect(tx-w*.03,fl-h*.26,w*.06,h*.26);ctx.fill();ctx.stroke();ctx.beginPath();ctx.ellipse(tx,fl-h*.26,w*.03,h*.025,0,0,6.283);ctx.fillStyle='#fff';ctx.fill();ctx.stroke();ctx.restore()}
 for(i=0;i<3;i++){var k3=cl((t-23.9-i*.1)/.4),tx=x+w*.55+i*w*.12;ctx.save();ctx.globalAlpha=g*k3;ctx.fillStyle='rgba(255,255,255,.92)';ctx.strokeStyle=ink(.85);ctx.lineWidth=1.4;ctx.fillRect(tx,fl-h*.2,w*.09,h*.2);ctx.strokeRect(tx,fl-h*.2,w*.09,h*.2);ctx.restore()}
 text('Vattenkärl 100 l',x+w*.27,fl-h*.3,Math.max(7,w*.022),500,.8,'center');text('Toalettkärl med lock',x+w*.72,fl-h*.24,Math.max(7,w*.022),500,.8,'center');
 // rubrik
 text('SKYDDSRUMSFÖRRÅD',x,y-S*.9,Math.max(11,w*.035),700,.95);text('Utrustningsinventering',x,y-S*.2,Math.max(8,w*.022),400,.6);
 ctx.strokeStyle='rgb('+OR+')';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(x,y+h+S*.5);ctx.lineTo(x+w,y+h+S*.5);ctx.moveTo(x,y+h+S*.35);ctx.lineTo(x,y+h+S*.65);ctx.moveTo(x+w,y+h+S*.35);ctx.lineTo(x+w,y+h+S*.65);ctx.stroke();
 ctx.restore()}

var COMP=null,CK=['door','agg','toa','res'],CN={door:'PIS_SR_ND_NSD_1100X1850',agg:'PIS_SR_VENTILATIONSAGGREGAT_FAG',toa:'PIS_SR_TOALETT_TOAKÄRL',res:'PIS_SR_RESERVUTGÅNG_LUCKA'},CT={door:'Skyddsrumsdörr',agg:'Ventilationsaggregat med skyddsfilter',toa:'Toalettkärl med lock och sittring',res:'Reservutgång, lucka'};
function fitText(str,x,y,sz,w,al,maxw){ctx.font=(w||400)+' '+sz+'px Poppins,sans-serif';var m=ctx.measureText(str).width;if(m>maxw)sz*=maxw/m;text(str,x,y,sz,w,al)}
function compDraw(c,cx,cy,sc,yaw,al){
 var cy_=Math.cos(yaw),sy_=Math.sin(yaw),pp=.5,sp=Math.sin(pp),cp=Math.cos(pp),L=[];
 c.p.forEach(function(p){var v=p.v,n=v.length/3,X=new Float32Array(n),Y=new Float32Array(n),D=new Float32Array(n);
  for(var i=0;i<n;i++){var x=v[i*3]/1000,y=v[i*3+1]/1000,z=v[i*3+2]/1000,u=cy_*x-sy_*y,w=sy_*x+cy_*y;X[i]=cx+u*sc;Y[i]=cy-(w*sp+z*cp)*sc;D[i]=-w*cp+z*sp}
  for(var k=0;k<p.f.length/3;k++){var a=p.f[k*3],b=p.f[k*3+1],d=p.f[k*3+2];L.push([(D[a]+D[b]+D[d])/3,X,Y,a,b,d,p.e[k]])}});
 L.sort(function(a,b){return a[0]-b[0]});
 ctx.lineJoin='round';
 L.forEach(function(q){var X=q[1],Y=q[2],a=q[3],b=q[4],d=q[5];ctx.fillStyle='rgba(238,238,238,'+.96*al+')';ctx.beginPath();ctx.moveTo(X[a],Y[a]);ctx.lineTo(X[b],Y[b]);ctx.lineTo(X[d],Y[d]);ctx.closePath();ctx.fill();
  var m=q[6];if(m){ctx.strokeStyle=ink(.85*al);ctx.lineWidth=.8;ctx.beginPath();if(m&1){ctx.moveTo(X[a],Y[a]);ctx.lineTo(X[b],Y[b])}if(m&2){ctx.moveTo(X[b],Y[b]);ctx.lineTo(X[d],Y[d])}if(m&4){ctx.moveTo(X[d],Y[d]);ctx.lineTo(X[a],Y[a])}ctx.stroke()}})}
function forradLayer(s,t){
 if(!COMP){forradOld(s,t);return}
 if(!s.forr||s.forr<.01)return;var g=s.g*s.forr,z=lerp(.6,1,ease((t-22)/1.2)),w=S*14,h=S*10.2,cx=CX-S*.3,cy=CY-S*.55,x=cx-w/2,y=cy-h/2;
 ctx.save();ctx.globalAlpha=g;ctx.translate(cx,cy);ctx.scale(z,z);ctx.translate(-cx,-cy);
 ctx.fillStyle='rgba(255,255,255,.98)';ctx.fillRect(x,y,w,h);ctx.strokeStyle=ink(.9);ctx.lineWidth=1.6;ctx.strokeRect(x,y,w,h);
 var pad=w*.04,fs=Math.max(8,w*.026);ctx.fillStyle=ink(.92);ctx.fillRect(x,y,w,fs*2.4);
 ctx.fillStyle='#fff';ctx.font='600 '+fs*.9+'px Poppins,sans-serif';ctx.textAlign='left';ctx.fillText('PIS BIM · KOMPONENTER',x+pad,y+fs*1.6);ctx.textAlign='right';ctx.fillText('UTRUSTNING SKYDDSRUMSFÖRRÅD',x+w-pad,y+fs*1.6);ctx.textAlign='left';
 var gy=y+fs*2.4,cw=w/2,ch=(h-fs*2.4)/2;
 CK.forEach(function(k,i){var col=i%2,row=(i/2)|0,cx2=x+col*cw+cw/2,cy2=gy+row*ch,kk=cl((t-22.4-i*.3)/.45);if(kk<=0)return;
  ctx.save();ctx.globalAlpha=g*kk;ctx.strokeStyle=ink(.14);ctx.lineWidth=.8;ctx.strokeRect(x+col*cw+4,cy2+4,cw-8,ch-8);
  var c=COMP[k],sc=Math.min(cw,ch)*.5;compDraw(c,cx2,cy2+ch*.42,sc,.7+t*.8+i*1.3,1);
  ctx.fillStyle=ink(.9);fitText(CN[k],x+col*cw+pad*.7,cy2+ch-fs*1.5,fs*.72,700,.9,cw-pad*1.4);fitText(CT[k],x+col*cw+pad*.7,cy2+ch-fs*.5,fs*.66,400,.6,cw-pad*1.4);
  ctx.strokeStyle='rgb('+OR+')';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x+col*cw+pad*.7,cy2+ch-fs*2.5);ctx.lineTo(x+col*cw+pad*.7+fs*2.2,cy2+ch-fs*2.5);ctx.stroke();ctx.restore()});
 ctx.restore()}
function loadComp(){try{fetch('hero_comp.json').then(function(r){return r.json()}).then(function(d){COMP=d;if(reduce)draw(22)}).catch(function(){})}catch(e){}}
var LEGT={'01':'Skyddsrumsdörr','04':'Skyddsplåt, genomföring','12':'Tilluftsrör med utblås','16':'Vattenkärl 100 l','20':'Reservutgång BE 6x8','21':'TC-utrymme','24':'Ventilationsaggregat','26':'Skyddsrumsförråd','33':'Luftsluss'};
function legendLayer(s,t){
 if(mobile||t<30.4||t>34.8)return;var g=s.g*ease((t-30.4)/.5)*(1-ease((t-34.2)/.5)),w=Math.min(300,W*.34),x=W-w-18,y=18,rh=17,h=26+LEGN.length*rh+8;
 ctx.save();ctx.globalAlpha=g;ctx.fillStyle='rgba(255,255,255,.97)';ctx.fillRect(x,y,w,h);ctx.strokeStyle=ink(.85);ctx.lineWidth=1;ctx.strokeRect(x,y,w,h);
 ctx.fillStyle=ink(.92);ctx.fillRect(x,y,w,20);ctx.fillStyle='#fff';ctx.font='600 9px Poppins,sans-serif';ctx.textAlign='left';ctx.fillText('KOMPONENTFÖRKLARING',x+8,y+14);ctx.textAlign='right';ctx.fillText('POS',x+w-8,y+14);
 LEGN.forEach(function(n,i){var k=cl((t-30.9-i*.38)/.35),yy=y+26+i*rh;if(k<=0)return;ctx.globalAlpha=g*k;ctx.strokeStyle=ink(.12);ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(x+8,yy+rh-3);ctx.lineTo(x+w-8,yy+rh-3);ctx.stroke();
  text(LEGT[n],x+8+(1-k)*10,yy+rh-7,10,400,.88);ctx.strokeStyle='rgb('+OR+')';ctx.lineWidth=1.3;ctx.beginPath();ctx.arc(x+w-18,yy+rh/2-1,6.2,0,6.283);ctx.stroke();ctx.textBaseline='middle';text(n,x+w-18,yy+rh/2,6.5,700,1,'center');ctx.textBaseline='alphabetic'});
 ctx.restore()}
function hatchRect(x,y,w,h,gap){ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();ctx.beginPath();for(var i=-h;i<w;i+=gap){ctx.moveTo(x+i,y+h);ctx.lineTo(x+i+h,y)}ctx.stroke();ctx.restore()}

var DET=null,SETS=null;
function dPage(D,rx,ry,rw,rh,al,rv,name){ctx.globalAlpha=al;ctx.fillStyle='#fff';ctx.fillRect(rx,ry,rw,rh);ctx.save();ctx.beginPath();ctx.rect(rx,ry,rw,rh);ctx.clip();grid(1);ctx.restore();ctx.globalAlpha=al;ctx.strokeStyle=ink(.85);ctx.lineWidth=1;ctx.strokeRect(rx,ry,rw,rh);var sc=Math.min((rw-10)/D.w,(rh-20)/D.h);dSheet(D,al,sc,rx+(rw-D.w*sc)/2,ry+16+(rh-18-D.h*sc)/2,rv,0,true);ctx.globalAlpha=al;ctx.font='600 7.5px Poppins,sans-serif';ctx.fillStyle='rgb('+OR+')';ctx.textAlign='left';ctx.fillText(name,rx+5,ry+11)}
function dPart(p,f,X,Y){var n=p.length>>1;if(f>=1){ctx.moveTo(X(p[0]),Y(p[1]));for(var j=2;j<p.length;j+=2)ctx.lineTo(X(p[j]),Y(p[j+1]));return}
 if(f<=0)return;if(!p.L){var L=[0],a=0;for(var k=2;k<p.length;k+=2){a+=Math.hypot(p[k]-p[k-2],p[k+1]-p[k-1]);L.push(a)}p.L=L}
 var T=p.L[n-1]*f;ctx.moveTo(X(p[0]),Y(p[1]));for(var k=1;k<n;k++){if(p.L[k]<=T)ctx.lineTo(X(p[2*k]),Y(p[2*k+1]));else{var r=(T-p.L[k-1])/((p.L[k]-p.L[k-1])||1);ctx.lineTo(X(p[2*k-2]+(p[2*k]-p[2*k-2])*r),Y(p[2*k-1]+(p[2*k+1]-p[2*k-1])*r));break}}}
function dSheet(D,al,sc,ox,oy,rv,ta,onlyTi,tiA){
 function X(v){return ox+v*sc}function Y(v){return oy+v*sc}
 ctx.globalAlpha=al;ctx.lineJoin='round';ctx.lineCap='round';
 ctx.strokeStyle=ink(.9);ctx.lineWidth=Math.max(.6,Math.min(1.1,sc*2.2));ctx.beginPath();
 var ev=ease(rv);D.p.forEach(function(p,i){dPart(p,Math.min(1,ev*1.5-((i*.618)%1)*.5),X,Y)});ctx.stroke();
 ctx.strokeStyle=ink(.4);ctx.lineWidth=.6;ctx.globalAlpha=al*cl((rv-.5)/.5);ctx.beginPath();D.hh.forEach(function(p){ctx.moveTo(X(p[0]),Y(p[1]));for(var j=2;j<p.length;j+=2)ctx.lineTo(X(p[j]),Y(p[j+1]));ctx.closePath()});ctx.stroke();ctx.globalAlpha=al;
 D.tx.forEach(function(q){if(onlyTi&&!q.ti)return;var a=q.ti&&tiA!=null?tiA:ta;if(a<=0)return;ctx.globalAlpha=al*a;var sz=Math.max(onlyTi?4:3.5,q.h*1.3*sc);ctx.font=(q.ti?'600 ':'400 ')+sz+'px Poppins,sans-serif';ctx.fillStyle=q.ti?'rgb('+OR+')':ink(.85);ctx.textAlign='left';ctx.save();ctx.translate(X(q.x),Y(q.y)+sz*.85);ctx.scale(.8,1);ctx.fillText(q.t,0,0);ctx.restore()})}
function detDxf(s,t,g){
 var N=DET.length,bx=W*.46,by=8,bw=W-14-bx,bh=H-128,M=N+(SETS&&SETS.length?1:0),L=2.4/M,tt=t-34.4,ci=Math.min(M-1,Math.floor(tt/L)),uc=tt/L-ci;
 ctx.save();ctx.beginPath();ctx.rect(bx,by,bw,bh);ctx.clip();
 // ritningsark med detaljer som landar
 if(tt>=0&&(ci<N||uc<.16)){
  var off=ci>=N?-ease(uc/.16)*bw*1.05:0,aw=Math.min(bw*.98,bh*.98*1.5),ah=aw/1.5,ax=bx+(bw-aw)/2+off,ay=by+(bh-ah)/2,fa=g*(ci==0?cl(uc/.12):1);
  ctx.globalAlpha=fa;ctx.fillStyle='#fff';ctx.fillRect(ax,ay,aw,ah);ctx.save();ctx.beginPath();ctx.rect(ax,ay,aw,ah);ctx.clip();ctx.globalAlpha=fa;grid(1);ctx.restore();
  var m=aw*.02,tw=aw*.17,tx0=ax+aw-m-tw,th=ah*.3;ctx.globalAlpha=fa;ctx.strokeStyle=ink(.85);ctx.lineWidth=1;ctx.strokeRect(ax,ay,aw,ah);ctx.strokeRect(ax+m,ay+m,aw-2*m,ah-2*m);ctx.strokeRect(tx0,ay+ah-m-th,tw,th);
  var ix=ax+m*1.8,iy=ay+m*1.8,iw=tx0-m*.8-ix,ih=ah-m*3.6,C=[[.34,0,.66,.52],[.34,.52,.33,.48],[0,0,.34,1],[.67,.52,.33,.48]];
  var lim=ci>=N?N:ci+1;
  for(var k=0;k<lim;k++){var D=DET[k],c=C[k]||C[0],cw=c[2]*iw,ch=c[3]*ih,scC=Math.min(cw*.92/D.w,ch*.86/D.h),oxC=ix+c[0]*iw+(cw-D.w*scC)/2,oyC=iy+c[1]*ih+(ch-D.h*scC)/2;
   var scB=Math.min(bw*.94/D.w,bh*.88/D.h),oxB=bx+(bw-D.w*scB)/2,oyB=by+(bh-D.h*scB)/2,cur=(k==ci&&ci<N),f=cur?ease((uc-.58)/.26):1,rv=cur?cl(uc/.2):1,ta=cur?cl((uc-.12)/.12)*(1-cl((uc-.55)/.2)):0,tiA=cur?cl((uc-.12)/.12):1;
   dSheet(D,fa,lerp(scB,scC,f),lerp(oxB+off,oxC,f),lerp(oyB,oyC,f),rv,ta,false,tiA)}
 }
 for(var i=N;i<M;i++){var a=i*L,u=(tt-a)/L;if(u<0||u>1)continue;
  var sl2=1-ease((u-.1)/.14),bw2=bw*.98,ca=SETS[2],cb=SETS[1],cc=SETS[0],rw=Math.min(bw2*.5,(bh-52)/(cc.h/cc.w+cb.h/cb.w)),hc=rw*cc.h/cc.w+20,hb=rw*cb.h/cb.w+20,y0=by+(bh-hc-hb-8)/2,lw=bw2-rw-12,ha=lw*ca.h/ca.w+20,ra=[bx+sl2*bw,by+(bh-ha)/2,lw,ha],rc=[bx+bw2-rw+sl2*bw,y0,rw,hc],rb=[bx+bw2-rw+sl2*bw,y0+hc+8,rw,hb];
  dPage(ca,ra[0],ra[1],ra[2],ra[3],g,cl((u-.25)/.12),ca.name);dPage(cc,rc[0],rc[1],rc[2],rc[3],g,cl((u-.4)/.12),cc.name);dPage(cb,rb[0],rb[1],rb[2],rb[3],g,cl((u-.55)/.12),cb.name)}
 ctx.restore()}

function loadDet(){try{fetch('hero_detail.json').then(function(r){return r.json()}).then(function(d){if(!d||!d.length)return;DET=d.filter(function(x){return!x.set});SETS=d.filter(function(x){return x.set});SG[2][2]=1.7*(DET.length+(SETS.length?1:0));TR=T+SG.reduce(function(m,q){return m+(q[1]-q[0])*(q[2]-1)},0)}).catch(function(){})}catch(e){}}
function detailLayer(s,t){
 if(mobile||t<33.6||t>37.3)return;var g=s.g*(1-ease((t-36.8)/.5)),lw5=Math.min(300,W*.34),tx5=W*.5+(W-18-lw5-20-W*.5)/2,k5=.56;
 var q=pr(16.5,-1.9,0),sx=tx5+(q[0]-CX)*k5,sy=H*.55+(q[1]-CY)*k5;
 var z=ease((t-33.8)/.5),R=lerp(9,Math.hypot(W,H),z);
 ctx.save();ctx.globalAlpha=g;
 // markering runt tagg 20
 if(z<.5){ctx.globalAlpha=g*(1-z*2);ctx.strokeStyle='rgb('+OR+')';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(sx,sy,R+4,0,6.283);ctx.stroke()}
 ctx.globalAlpha=g*z;ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);grid(z);ctx.globalAlpha=g;
 var u=Math.min(W/17,H/12.2),ox=W*.5+(W*.5-18)*.36,oy=H*.17,d=cl((t-34.4)/1.8);
 function A(a,b){return cl((d-a)/(b-a))}
 ctx.lineJoin='miter';ctx.strokeStyle=ink(.9);ctx.lineWidth=1.4;

 if(DET){detDxf(s,t,g);ctx.restore();return}
 var du=Math.min(W*.5/17.6,H/11),ex=W*.47+1.4*du,ey=H*.5-4.2*du,fz=Math.max(8,du*.23),fo2=cl((t-35.6)/.3);
 function lab(str,tx,ty,px,py,al,right){ctx.save();ctx.globalAlpha=g*al;ctx.strokeStyle=ink(.55);ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(tx,ty-fz*.35);ctx.lineTo(px,py);ctx.stroke();ctx.fillStyle='rgb('+OR+')';ctx.beginPath();ctx.arc(px,py,2.2,0,7);ctx.fill();text(str,tx,ty,fz,500,.85,right?'right':'left');ctx.restore()}
 function ttl(str,x,y,al){ctx.globalAlpha=g*al;text(str,x,y,Math.max(11,du*.34),700,.95);ctx.strokeStyle=ink(.9);ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x,y+4);ctx.lineTo(x+str.length*du*.245,y+4);ctx.stroke();text('1:10',x,y+du*.48,Math.max(9,du*.26),400,.6)}
 function hz(x,y,w,h,sp,al){ctx.strokeStyle=ink(.9);ctx.lineWidth=1.3;ctx.strokeRect(x,y,w,h);ctx.strokeStyle=ink(.32);ctx.lineWidth=.8;hatchRect(x,y,w,h,sp||6)}
 // ---- E1-18 Reservutgång BE 8x8
 var a1=cl((t-34.4)/.5)*(1-fo2),l1=cl((t-34.9)/.6)*(1-fo2);
 if(a1>0){var X=ex+2.2*du,Y=ey,u=du;ctx.lineJoin='miter';ctx.globalAlpha=g*a1;
  ctx.fillStyle='rgba(205,205,205,.9)';ctx.fillRect(X,Y,5.4*u,4.6*u);ctx.strokeStyle=ink(.9);ctx.lineWidth=1.4;ctx.strokeRect(X,Y,5.4*u,4.6*u);ctx.fillStyle='#fff';ctx.fillRect(X+.3*u,Y+.3*u,4.8*u,4*u);ctx.strokeRect(X+.3*u,Y+.3*u,4.8*u,4*u);
  for(var r=0;r<2;r++)for(var c=0;c<8;c++){var ex0=X+.42*u+c*.585*u,ey0=r?Y+2.7*u:Y+.42*u;ctx.fillStyle='#fff';ctx.lineWidth=1;ctx.strokeStyle=ink(.85);ctx.fillRect(ex0,ey0,.55*u,1.5*u);ctx.strokeRect(ex0,ey0,.55*u,1.5*u);ctx.strokeRect(ex0+.19*u,ey0+.35*u,.17*u,.8*u)}
  ctx.fillStyle='#fff';ctx.fillRect(X-.4*u,Y+1.95*u,6.2*u,.7*u);hz(X-.4*u,Y+1.95*u,6.2*u,.7*u,5);ctx.fillStyle='#fff';ctx.strokeStyle=ink(.9);[X,X+5.4*u].forEach(function(bx){ctx.beginPath();ctx.arc(bx,Y+2.3*u,.17*u,0,7);ctx.fill();ctx.stroke()});
  ctx.strokeStyle=ink(.5);ctx.lineWidth=.8;ctx.setLineDash([6,3]);ctx.beginPath();ctx.moveTo(X-.8*u,Y+2.3*u);ctx.lineTo(X+6.2*u,Y+2.3*u);ctx.moveTo(X+2.7*u,Y-.5*u);ctx.lineTo(X+2.7*u,Y+5.1*u);ctx.stroke();ctx.setLineDash([]);
  lab('KARM',X-1.1*u,Y+.2*u,X+.1*u,Y+.8*u,l1,1);lab('TRÄKILAR, EN PER ELEMENT',X-1.1*u,Y+1.2*u,X+.55*u,Y+1.7*u,l1,1);lab('FÖRDELNINGSBALK',X-1.1*u,Y+2.9*u,X+.6*u,Y+2.5*u,l1,1);lab('BETONGELEMENT',X-1.1*u,Y+3.5*u,X+.9*u,Y+3.3*u,l1,1);lab('HANDTAG',X-1.1*u,Y+4.1*u,X+1.6*u,Y+3.8*u,l1,1);
  // sektion B-B
  var Sx=X+8.4*u;ctx.fillStyle='#fff';ctx.globalAlpha=g*a1;hz(Sx+2.4*u,Y-.5*u,1.1*u,.8*u,5);hz(Sx+2.4*u,Y+4.3*u,1.1*u,.9*u,5);
  ctx.fillStyle='#fff';ctx.fillRect(Sx+1.0*u,Y+.45*u,1.55*u,3.7*u);hz(Sx+1.0*u,Y+.45*u,1.55*u,3.7*u,4);ctx.strokeStyle=ink(.3);ctx.lineWidth=.7;hatchRect(Sx+1.0*u,Y+.45*u,1.55*u,3.7*u,4,1);
  ctx.strokeStyle=ink(.9);ctx.lineWidth=1.4;ctx.strokeRect(Sx+.85*u,Y+.3*u,.2*u,4*u);ctx.strokeRect(Sx+.35*u,Y+.8*u,.5*u,.55*u);ctx.strokeRect(Sx+.35*u,Y+3.2*u,.5*u,.55*u);ctx.fillStyle='#fff';ctx.fillRect(Sx+.3*u,Y+1.95*u,.6*u,.7*u);ctx.strokeRect(Sx+.3*u,Y+1.95*u,.6*u,.7*u);
  ctx.beginPath();ctx.moveTo(Sx-.3*u,Y+2.3*u);ctx.lineTo(Sx+3.1*u,Y+2.3*u);ctx.stroke();ctx.strokeRect(Sx+2.55*u,Y+2.15*u,.3*u,.3*u);
  lab('HANDTAG',Sx-.1*u,Y+.4*u,Sx+.6*u,Y+.9*u,l1,1);lab('HELGÄNGAD STÅNG',Sx+3.6*u,Y+1.7*u,Sx+3.0*u,Y+2.3*u,l1);lab('BETONGELEMENT',Sx+3.6*u,Y+3.1*u,Sx+2.3*u,Y+3.0*u,l1);lab('KARM',Sx+3.6*u,Y+4.0*u,Sx+.95*u,Y+4.0*u,l1);
  ctx.globalAlpha=g*l1;text('VY FRÅN INSIDA',X,Y+5.1*u,fz*1.1,600,.8);text('SEKTION B-B',Sx,Y+5.1*u,fz*1.1,600,.8);
  ttl('E1-18  RESERVUTGÅNG BE 8x8',X-1.1*u,Y+6.3*u,l1)}
 // ---- A2b-01 Dörrtrycke och gångjärn
 var a2=cl((t-35.9)/.5),l2=cl((t-36.3)/.5);
 if(a2>0){var X=ex+.3*du,Y=ey+.4*du,u=du;ctx.lineJoin='miter';ctx.globalAlpha=g*a2;ctx.fillStyle='#fff';
  hz(X,Y,2.1*u,3.6*u,6);hz(X+2.8*u,Y,3.4*u,3.6*u,7);ctx.fillStyle='rgba(205,205,205,.95)';ctx.fillRect(X+1.7*u,Y+.4*u,.5*u,2.8*u);ctx.strokeStyle=ink(.9);ctx.lineWidth=1.4;ctx.strokeRect(X+1.7*u,Y+.4*u,.5*u,2.8*u);ctx.strokeRect(X+2.1*u,Y+1.5*u,1.8*u,.6*u);ctx.fillRect(X+3.7*u,Y+1.3*u,.6*u,1*u);ctx.strokeRect(X+3.7*u,Y+1.3*u,.6*u,1*u);
  ctx.fillStyle='#fff';[[1.95,.8],[1.95,2.7],[2.6,1.8]].forEach(function(p){ctx.beginPath();ctx.arc(X+p[0]*u,Y+p[1]*u,.1*u,0,7);ctx.fill();ctx.stroke()});
  lab('SKYDDSRUMSVÄGG',X-.1*u,Y-.35*u,X+.5*u,Y+.4*u,l2);lab('DÖRRBLAD',X+4.5*u,Y-.35*u,X+4.9*u,Y+.4*u,l2);lab('GÅNGJÄRNSSPRINT',X+1.4*u,Y+3.95*u,X+2.5*u,Y+1.85*u,l2);lab('KULLAGER',X-.1*u,Y+4.45*u,X+1.95*u,Y+2.7*u,l2);lab('JUSTERSKRUV',X+3.6*u,Y+4.45*u,X+3.9*u,Y+1.9*u,l2);
  // dörrtrycke
  var Z=X+8*u;hz(Z+2.4*u,Y,1.6*u,3.6*u,6);ctx.fillStyle='#fff';hz(Z-.6*u,Y+1.3*u,2.6*u,1.2*u,7);ctx.strokeStyle=ink(.9);ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(Z+1.0*u,Y+.4*u);ctx.lineTo(Z+1.0*u,Y+3.0*u);ctx.stroke();ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(Z+1.0*u,Y+.6*u);ctx.quadraticCurveTo(Z-.9*u,Y+.4*u,Z-1.2*u,Y+.1*u);ctx.moveTo(Z+1.0*u,Y+2.8*u);ctx.quadraticCurveTo(Z-.9*u,Y+3.0*u,Z-1.2*u,Y+3.3*u);ctx.stroke();ctx.fillStyle='#fff';ctx.fillRect(Z+.85*u,Y+.2*u,.3*u,.2*u);ctx.strokeRect(Z+.85*u,Y+.2*u,.3*u,.2*u);ctx.fillRect(Z+.85*u,Y+3.0*u,.3*u,.2*u);ctx.strokeRect(Z+.85*u,Y+3.0*u,.3*u,.2*u);ctx.strokeRect(Z+1.8*u,Y+1.2*u,.7*u,1.4*u);
  lab('DÖRRTRYCKE',Z-.3*u,Y-.35*u,Z-.9*u,Y+.25*u,l2);lab('MUTTER OCH BRICKA',Z+1.5*u,Y-.35*u,Z+1.0*u,Y+.3*u,l2);lab('LÅSKOLV',Z+2.6*u,Y+4.0*u,Z+2.2*u,Y+2.4*u,l2);lab('TÄTNINGSLIST',Z-.6*u,Y+4.45*u,Z+.2*u,Y+2.4*u,l2);lab('SKYDDSRUMSVÄGG',Z+2.6*u,Y+4.45*u,Z+3.5*u,Y+3.2*u,l2);
  ctx.globalAlpha=g*l2;text('GÅNGJÄRN, UTSIDA',X,Y+5.0*u,fz*1.1,600,.8);text('DÖRRTRYCKE',Z-.6*u,Y+5.0*u,fz*1.1,600,.8);
  ttl('A2b-01  DÖRRTRYCKE OCH GÅNGJÄRN SKYDDSDÖRR',X,Y+6.2*u,l2)}
 ctx.restore()}

// ---- riktig IFC-geometri (förenklad) ----
var HM={f:.8,x0:-12.24,y0:-4.36};
var MC={},MV=null,MF=null,ME=null,MP=[],MSX=null,MSY=null,MSD=null;
function meshProps(){return {
 'Luftsluss':['PIS_SR_LUFTSLUSS','Luftsluss',[['Typ','Luftsluss'],['Funktion','Passage vid övertryck'],['Dörrar','Skyddsrumsdörr']],['Luftsluss']],
 'Skyddsrumsdörr':['PIS_SR_SKYDDSRUMSDÖRR','Skyddsrumsdörr',[['Typ','ND/NSD utåtgående'],['Bredd','1 100 mm'],['Placering','Luftsluss']],['Skyddsrumsdörr']],
 'Stötvågsventil':['PIS_SR_STÖTVÅGSVENTIL','Stötvågsventil',[['Typ','Stötvågsventil'],['System','Tilluft'],['Funktion','Skydd mot tryckstöt']],['Stötvågsventil']],
 'Ventilationsaggregat':['PIS_SR_VENTILATIONSAGGREGAT','Fläkt med handvev',[['Typ','Skyddsrumsfläkt'],['Drift','El och handvev'],['System','Tilluft']],['Ventilationsaggregat']],
 'Filter':['PIS_SR_SKYDDSFILTER_FAG','Skyddsfilter',[['Typ','Skyddsfilter FAG'],['System','Tilluft'],['Funktion','Filtrerar tilluft']],['Filter']],
 'Tilluft':['PIS_SR_VENTILATIONSRÖR100','Tilluftsrör',[['Form','Runt rör'],['Dimension','Ø100'],['System','Tilluft']],['Tilluft','Ventilation']],
 'Övertrycksmätare':['PIS_SR_ÖVERTRYCKSMÄTARE','Övertrycksmätare',[['Typ','Övertrycksmätare'],['Funktion','Visar övertryck'],['Placering','Vägg']],['Övertrycksmätare']],
 'TC-utrymme':['PIS_SR_TC_UTRYMME','TC-utrymme',[['Typ','Torrtoalett med skärm'],['Antal','4 st'],['Placering','Avskilt utrymme']],['TC-utrymme']],
 'Vattentunnor':['PIS_SR_VATTENKÄRL_100L','Vattentunnor',[['Volym','100 l'],['Antal','12 st'],['Material','Plast']],['Vattentunnor']],
 'Reservutgång':['PIS_SR_RESERVUTGÅNG_BE6X8','Reservutgång',[['Typ','Reservutgång BE 6x8'],['Utförande','Schakt med lucka'],['Funktion','Andra utrymningsväg']],['Reservutgång']],
 'Genomföring':['PIS_SR_GENOMFÖRING','Skyddsplåt, genomföring',[['Typ','Skyddsplåt med betongproppar'],['Funktion','Tät genomföring'],['Placering','Omslutande vägg']],['Genomföring']]}}
function meshInit(d){
 var nv=0,nf=0;d.forEach(function(p){nv+=p.v.length/3;nf+=p.f.length/3});
 MV=new Float32Array(nv*3);MF=new Uint32Array(nf*3);ME=new Uint8Array(nf);var vo=0,fo=0,f=HM.f;
 d.forEach(function(p){var o={n:p.n,g:p.g,v0:vo,vn:p.v.length/3,f0:fo,fn:p.f.length/3,cx:0,cy:0,cz:0,floor:false,zmin:9};
  for(var i=0;i<o.vn;i++){var x=(p.v[i*3]/50-HM.x0)*f,y=(p.v[i*3+1]/50-HM.y0)*f,z=p.v[i*3+2]/50*f;MV[(vo+i)*3]=x;MV[(vo+i)*3+1]=y;MV[(vo+i)*3+2]=z;o.cx+=x;o.cy+=y;o.cz+=z;if(z<o.zmin)o.zmin=z}
  o.cx/=o.vn;o.cy/=o.vn;o.cz/=o.vn;o.floor=p.g==='wall'&&o.zmin<-.05;
  for(i=0;i<p.f.length;i++)MF[fo*3+i]=p.f[i]+vo;for(i=0;i<p.e.length;i++)ME[fo+i]=p.e[i];
  vo+=o.vn;fo+=o.fn;MP.push(o)});
 MSX=new Float32Array(nv);MSY=new Float32Array(nv);MSD=new Float32Array(nv);
 PW=24.47*f;PD=8.7*f;DIMTXT='24 500';DIMM='24,50 m';MX=PW/2;MY=PD/2;
 // callout-lista
 var P=meshProps(),order=['Luftsluss','Skyddsrumsdörr','Pelare0','Stötvågsventil','Ventilationsaggregat','Filter','Tilluft','Övertrycksmätare','TC-utrymme','Vattentunnor','Reservutgång','Genomföring'],cyc=[];
 order.forEach(function(k){var m=P[k];if(!m)return;var best=null,sx=0,sy=0,sz=0,c=0;MP.forEach(function(p){if(m[3].indexOf(p.n)>=0){sx+=p.cx;sy+=p.cy;sz+=p.cz;c++}});if(!c)return;sx/=c;sy/=c;sz/=c;var bd=1e9;MP.forEach(function(p){if(m[3].indexOf(p.n)>=0){var dd=Math.hypot(p.cx-sx,p.cy-sy);if(dd<bd){bd=dd;best=p}}});
  if(k==='Reservutgång'){var mx=-1e9;MP.forEach(function(p){if(m[3].indexOf(p.n)>=0&&p.cx>mx){mx=p.cx;best=p}})}
  cyc.push({t:m[0],n:m[1],p:m[2],a:[best.cx,best.cy,best.cz+.1],cats:m[3],key:k})});
 var KEEP=['Skyddsrumsdörr','Luftsluss','Stötvågsventil','Vattentunnor','TC-utrymme','Reservutgång'];cycle=KEEP.map(function(k){return cyc.filter(function(c){return c.key===k})[0]}).filter(Boolean);
 // punktmoln från ytorna
 var rs=11;function rnd(){rs=(rs*16807)%2147483647;return rs/2147483647}
 var cum=[],tot=0,tri=[];for(var i=0;i<nf;i++){var a=MF[i*3],b=MF[i*3+1],c2=MF[i*3+2];var ux=MV[b*3]-MV[a*3],uy=MV[b*3+1]-MV[a*3+1],uz=MV[b*3+2]-MV[a*3+2],vx=MV[c2*3]-MV[a*3],vy=MV[c2*3+1]-MV[a*3+1],vz=MV[c2*3+2]-MV[a*3+2];var ar=.5*Math.hypot(uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx);tot+=ar;cum.push(tot)}
 var np=7500;pts=[];for(var k=0;k<np;k++){var r=rnd()*tot,lo=0,hi=nf-1;while(lo<hi){var mid=(lo+hi)>>1;if(cum[mid]<r)lo=mid+1;else hi=mid}var a=MF[lo*3],b=MF[lo*3+1],c3=MF[lo*3+2],u=rnd(),v=rnd();if(u+v>1){u=1-u;v=1-v}
  pts.push(MV[a*3]+(MV[b*3]-MV[a*3])*u+(MV[c3*3]-MV[a*3])*v+(rnd()-.5)*.04,MV[a*3+1]+(MV[b*3+1]-MV[a*3+1])*u+(MV[c3*3+1]-MV[a*3+1])*v+(rnd()-.5)*.04,MV[a*3+2]+(MV[b*3+2]-MV[a*3+2])*u+(MV[c3*3+2]-MV[a*3+2])*v+(rnd()-.5)*.04)}
 NP=pts.length/3;
 // plansymboler från riktiga komponenter
 var TG=[['01','Skyddsrumsdörr'],['04','Genomföring'],['12','Tilluft'],['16','Vattentunnor'],['20','Reservutgång'],['21','TC-utrymme'],['24','Ventilationsaggregat'],['26','Övertrycksmätare'],['33','Luftsluss']],ns=[];
 var sd={s:[],n:[]};TG.forEach(function(g){var ap=null;cyc.forEach(function(c){if(c.key===g[1])ap=c.a});if(!ap)return;(ap[1]<PD/2?sd.s:sd.n).push([g[0],ap])});
 ['s','n'].forEach(function(k){var L=sd[k].sort(function(a,b){return a[1][0]-b[1][0]}),last=-9;L.forEach(function(e){var bx=Math.max(e[1][0],last+2.3);last=bx;ns.push([e[0],bx,k==='s'?-1.9:PD+1.9,e[1][0],e[1][1]])})});
 syms=ns;MESH=true}
function meshScene(s,t,cur){
 var g=s.g,ga=s.ga*g;if(ga<.01)return;
 var hA=CF.a>=0&&cycle[CF.a]?cycle[CF.a].cats:null,hB=CF.b>=0&&cycle[CF.b]?cycle[CF.b].cats:null,fA=ease(CF.f),nv=MSX.length;
 for(var i=0;i<nv;i++){var dx=MV[i*3]-MX,dy=MV[i*3+1]-MY,z=MV[i*3+2],u=cY*dx-sY*dy,v=sY*dx+cY*dy;MSX[i]=CX+u*S;MSY[i]=CY-(v*sinP+z*hs*cosP)*S;MSD[i]=-v*cosP+z*hs*sinP}
 var fa=cl((hs-.12)/.5),plan=1-fa,list=[],base=[];
 MP.forEach(function(p){var tgt=p.g==='wall'?base:list;for(var k=0;k<p.fn;k++){var f=(p.f0+k)*3;tgt.push([(MSD[MF[f]]+MSD[MF[f+1]]+MSD[MF[f+2]])/3,p,f,p.f0+k])}});
 var key=s.yaw*3+s.p+hs;var all;if(fa>.02&&MC.all&&Math.abs(key-MC.key)<.03&&MC.n===list.length+base.length){all=MC.all;for(var q0=0;q0<all.length;q0++){var ff=all[q0][2];all[q0][0]=0}}else{if(fa>.02){list.sort(function(a,b){return a[0]-b[0]});base.sort(function(a,b){return a[0]-b[0]})}all=base.concat(list);MC.all=all;MC.key=key;MC.n=all.length}ctx.lineJoin='round';
 for(var j=0;j<all.length;j++){var it=all[j],p=it[1],f=it[2],a=MF[f],b=MF[f+1],c=MF[f+2],wA=hA&&hA.indexOf(p.n)>=0,wB=hB&&hB.indexOf(p.n)>=0,hw=(wA?fA:0)+(wB?1-fA:0),on=hw>.01,wall=p.g==='wall';
  var ux=MV[b*3]-MV[a*3],uy=MV[b*3+1]-MV[a*3+1],uz=MV[b*3+2]-MV[a*3+2],vx=MV[c*3]-MV[a*3],vy=MV[c*3+1]-MV[a*3+1],vz=MV[c*3+2]-MV[a*3+2];
  var nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,nl=Math.sqrt(nx*nx+ny*ny+nz*nz)||1;nz/=nl;
  var top=wall&&!p.floor&&nz>.9,tq=[[MSX[a],MSY[a]],[MSX[b],MSY[b]],[MSX[c],MSY[c]]];
  if(fa>.02){var sh=Math.abs(.35*nx/nl+.5*ny/nl+.8*nz),gr=Math.min(250,Math.round((wall?(p.floor?200:228):p.g==='drift'?172:188)+26*sh));
   var al=(wall?(p.floor?1:.26):1)*fa*ga;
   ctx.fillStyle='rgba('+gr+','+gr+','+gr+','+al+')';poly(tq);ctx.fill();if(on){ctx.fillStyle='rgba('+BL+','+(.35+.35*sh)*fa*ga*hw+')';poly(tq);ctx.fill()}}
  var mk=ME[it[3]];
  if(top&&plan>.02){ctx.fillStyle='rgba(255,255,255,'+plan*ga+')';poly(tq);ctx.fill();hatch(tq,plan*ga*cl((s.p-.9)/.67))}
  if(mk&&!(p.floor&&plan>.5)){ctx.strokeStyle=ink((wall?.75:.9)*ga*(p.floor?.5:1));ctx.lineWidth=wall?1.1:.8;ctx.beginPath();
   if(mk&1){ctx.moveTo(tq[0][0],tq[0][1]);ctx.lineTo(tq[1][0],tq[1][1])}if(mk&2){ctx.moveTo(tq[1][0],tq[1][1]);ctx.lineTo(tq[2][0],tq[2][1])}if(mk&4){ctx.moveTo(tq[2][0],tq[2][1]);ctx.lineTo(tq[0][0],tq[0][1])}ctx.stroke();if(on){ctx.strokeStyle='rgba('+BL+','+ga*hw+')';ctx.lineWidth=1.6;ctx.stroke()}}}
 ctx.globalAlpha=1}
function loadMesh(){try{fetch('hero_model.json').then(function(r){return r.json()}).then(function(d){meshInit(d);if(reduce)draw(22)}).catch(function(){})}catch(e){}}
function wp(t){var sh=0;for(var i=0;i<SG.length;i++){var a=SG[i][0],b=SG[i][1],f=SG[i][2],ra=a+sh,rb=ra+(b-a)*f;if(t<ra)return t-sh;if(t<rb)return a+(t-ra)/f;sh+=(b-a)*(f-1)}return t-sh}
function draw(t){
 t=((t%TR)+TR)%TR;t=wp(t);var pk=1,tp=t;if(PARK){pk=1-ease((t-28.8)/.9);if(t>=29.8)t+=7.8}var s=state(t);if(PARK){s.g*=pk;s.tb=1-ease((tp-27.6)/.6);var plf=1-ease((tp-27.9)/.6);s.planA*=plf;s.dimA*=plf;s.ga*=plf;s.p5*=plf;s.gl=ease((tp-30.1)/1.2)*(t>40.6?Math.max(0,(41.5-t)/.9):1)}ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,RW,RH);ctx.setTransform(dpr*K,0,0,dpr*K,OX*dpr,OY*dpr);ctx.lineJoin='round';
 sinP=Math.sin(s.p);cosP=Math.cos(s.p);hs=s.hs;yaw=s.yaw;cY=Math.cos(yaw);sY=Math.sin(yaw);
 var e5=mobile?0:(s.p5||0);if(e5>0){ctx.save();var lw5=Math.min(300,W*.34),tx5=W*.5+(W-18-lw5-20-W*.5)/2,k5=lerp(1,.56,e5),cx5=lerp(CX,tx5,e5),cy5=lerp(CY,H*.55,e5);ctx.translate(cx5,cy5);ctx.scale(k5,k5);ctx.translate(-CX,-CY)}
 var e2=0;
 var cur=scene(s,t);
 planLayer(s,t);dimLayer(s);if(e2>0)ctx.restore();if(e5>0)ctx.restore();
 pointsLayer(s);calloutX(s);docLayer(s,t);forradLayer(s,t);legendLayer(s,t);detailLayer(s,t);titleblock(s);ctx.globalAlpha=1;drawLogo(ctx,LG,'PIS',mobile?W/2:W*.745,H*.5,Math.min(H*.5,W*.28),s.gl)}
var LG=mkImg('PIS');loadMesh();loadComp();if(!PARK)loadDet();
var raf,t0=null,run=false;
function loop(ts){if(!run)return;if(t0===null)t0=ts;draw((ts-t0)/1000);raf=requestAnimationFrame(loop)}
function start(){if(run||reduce)return;run=true;t0=null;raf=requestAnimationFrame(loop)}
function stop(){run=false;cancelAnimationFrame(raf)}
size();
if(reduce){draw(22)}else{
 if('IntersectionObserver' in window){new IntersectionObserver(function(e){e[0].isIntersecting?start():stop()}).observe(cv)}else start();
 document.addEventListener('visibilitychange',function(){document.hidden?stop():start()})}
var rt;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){size();if(reduce)draw(22)},150)});
window.__hero={draw:function(t){size();draw(t)},stop:stop,T:TR};
})();
