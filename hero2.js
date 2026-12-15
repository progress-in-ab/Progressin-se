(function(){
var LOGOS={"PIS": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" color=\"#111\"><rect x=\"6\" y=\"6\" width=\"108\" height=\"108\" rx=\"22\" ry=\"22\" fill=\"none\" stroke=\"#111\" stroke-width=\"10\"/><g fill=\"#111\"><rect x=\"33\" y=\"33\" width=\"12\" height=\"54\"/><rect x=\"54\" y=\"33\" width=\"12\" height=\"54\"/><rect x=\"75\" y=\"33\" width=\"12\" height=\"54\"/></g></svg>", "PIB": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" color=\"#111\"><rect x=\"6\" y=\"6\" width=\"108\" height=\"108\" rx=\"22\" ry=\"22\" fill=\"none\" stroke=\"#111\" stroke-width=\"10\"/><g fill=\"#111\"><polygon points=\"33,87 33,55 50,40 50,87\"/><polygon points=\"58,87 58,40 87,20 87,87\"/></g></svg>", "PIT": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" color=\"#111\"><rect x=\"6\" y=\"6\" width=\"108\" height=\"108\" rx=\"22\" ry=\"22\" fill=\"none\" stroke=\"#111\" stroke-width=\"10\"/><g fill=\"#111\"><rect x=\"32\" y=\"32\" width=\"22\" height=\"22\" rx=\"6\"/><rect x=\"66\" y=\"32\" width=\"22\" height=\"22\" rx=\"6\"/><rect x=\"32\" y=\"66\" width=\"22\" height=\"22\" rx=\"6\"/><rect x=\"66\" y=\"66\" width=\"22\" height=\"22\" rx=\"6\"/></g></svg>", "PIK": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" color=\"#111\"><rect x=\"6\" y=\"6\" width=\"108\" height=\"108\" rx=\"22\" ry=\"22\" fill=\"none\" stroke=\"#111\" stroke-width=\"10\"/><g fill=\"#111\"><polygon points=\"52,38 60,27 68,38\"/><rect x=\"52\" y=\"38\" width=\"16\" height=\"12\"/><polygon points=\"51,52 69,52 75,90 45,90\"/><rect x=\"44\" y=\"64\" width=\"32\" height=\"7\" fill=\"#fff\"/><polygon points=\"49,44 28,35 28,53\"/><polygon points=\"71,44 92,35 92,53\"/></g></svg>"};
var LABEL={PIS:'Skyddsrum',PIB:'Byggprocess',PIT:'Tech',PIK:'Krishantering'};
function mkImg(k){var i=new Image();i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(LOGOS[k]);return i}
function drawLogo(ctx,img,k,cx,cy,sz,a){if(a<=0||!img.complete)return;ctx.save();ctx.globalAlpha=a;var s=sz*(.92+.08*a);ctx.drawImage(img,cx-s/2,cy-s/2-14,s,s);ctx.fillStyle='rgba(17,17,17,.95)';ctx.textAlign='center';ctx.font='700 '+Math.max(11,sz*.1)+'px Poppins,sans-serif';ctx.fillText('PROGRESS IN',cx,cy+sz/2+10);ctx.font='400 '+Math.max(12,sz*.11)+'px Poppins,sans-serif';ctx.fillText(LABEL[k],cx,cy+sz/2+10+sz*.13);ctx.restore()}
var cv=document.getElementById('herocv2');if(!cv)return;
var scene=cv.getAttribute('data-scene');
var ctx=cv.getContext('2d');
if(getComputedStyle(cv.parentElement).position==='static')cv.parentElement.style.position='relative';
cv.parentElement.style.overflow='hidden';
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
var W,H,dpr,mobile,R,RW,RH,K=1,OX=0,OY=0,OR='232,89,12',T=24;
var cvE=document.getElementById('herocv2');if(cvE&&cvE.getAttribute('data-scene')==='bygg')OR='14,159,110';if(cvE&&cvE.getAttribute('data-scene')==='tech')OR='232,166,0';if(cvE&&cvE.getAttribute('data-scene')==='kris')OR='112,64,210';
function cl(x){return x<0?0:x>1?1:x}
function ease(x){x=cl(x);return x*x*(3-2*x)}
var DK=false;function ink(a){return DK?'rgba(238,238,238,'+a+')':'rgba(17,17,17,'+a+')'}
function size(){var r=cv.parentElement.getBoundingClientRect();dpr=Math.min(window.devicePixelRatio||1,2);RW=r.width;RH=r.height;cv.width=Math.round(RW*dpr);cv.height=Math.round(RH*dpr);mobile=RW<700;cv.style.opacity='1';
 if(mobile){T=25.3;K=.42;W=300;H=230;OX=RW-14-W*K;OY=10;R={x:8,y:6,w:W-16,h:H-12}}else{T=24;W=RW;H=RH;K=1;OX=0;OY=0;R={x:W*.50,y:16,w:W*.47,h:H-32}}}
function tx(s,x,y,sz,w,a,al){ctx.font=(w||400)+' '+sz+'px Poppins,sans-serif';ctx.fillStyle=ink(a==null?.8:a);ctx.textAlign=al||'left';ctx.fillText(s,x,y)}
var BT=false;function box(x,y,w,h,a){if(DK){var gr=ctx.createLinearGradient(0,y,0,y+h);if(BT){gr.addColorStop(0,'rgba(92,70,14,.97)');gr.addColorStop(1,'rgba(46,36,10,.97)')}else{gr.addColorStop(0,'rgba(44,47,58,.97)');gr.addColorStop(1,'rgba(27,29,37,.97)');}ctx.fillStyle=gr}else ctx.fillStyle='rgba(255,255,255,.96)';ctx.fillRect(x,y,w,h);ctx.strokeStyle=ink(a==null?.85:a);ctx.lineWidth=1;ctx.strokeRect(x,y,w,h)}
function stageBox(rows,act,g,top){if(mobile)return;var w=176,h=22+rows.length*14,x=W-w-18,y=top?16:H-h-12;ctx.save();ctx.globalAlpha=g;box(x,y,w,h);
 rows.forEach(function(r,i){var yy=y+4+i*14,on=act===i;ctx.fillStyle=ink(on?.92:.12);ctx.fillRect(x+8,yy+3,6,6);tx(r,x+20,yy+10,9,on?600:400,on?.95:.5)});
 ctx.strokeStyle=ink(.2);ctx.beginPath();ctx.moveTo(x,y+h-14);ctx.lineTo(x+w,y+h-14);ctx.stroke();tx('ILLUSTRATIVT EXEMPEL',x+8,y+h-4,7.5,500,.55);ctx.restore()}
function line(x0,y0,x1,y1,a,lw){ctx.strokeStyle=ink(a);ctx.lineWidth=lw||1;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke()}
function orange(x0,y0,x1,y1,lw){ctx.strokeStyle='rgb('+OR+')';ctx.lineWidth=lw||1.3;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke()}
function hatchRect(x,y,w,h,a){ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();ctx.strokeStyle=ink(a);ctx.lineWidth=.7;ctx.beginPath();for(var k=x-h;k<x+w;k+=5){ctx.moveTo(k,y+h);ctx.lineTo(k+h,y)}ctx.stroke();ctx.restore()}
function chk(x,y,s,p,col){ctx.strokeStyle=col||ink(.9);ctx.lineWidth=1.6;ctx.beginPath();var a=[x,y+s*.5],b=[x+s*.35,y+s*.9],c=[x+s,y];ctx.moveTo(a[0],a[1]);if(p<.4){var k=p/.4;ctx.lineTo(lerp(a[0],b[0],k),lerp(a[1],b[1],k))}else{ctx.lineTo(b[0],b[1]);var k2=(p-.4)/.6;ctx.lineTo(lerp(b[0],c[0],k2),lerp(b[1],c[1],k2))}ctx.stroke()}
function lerp(a,b,t){return a+(b-a)*t}

// ---------- BYGGPROCESS: tidplan + byggnad ----------
function bygg(t,g){
 var p=cl((t-1)/14);
 var gx=R.x,gw=R.w,top=R.y+8;
 var bh=R.h*.60,gy=top+bh;                       // markplan
 var bw=gw*.52,bx=gx+gw*.06,floors=4,fh=(bh-14)/floors;
 var prog=cl((p-.28)/.5);
 ctx.save();ctx.globalAlpha=g;
 // mark
 line(gx,gy,gx+gw,gy,.85,1.4);hatchRect(gx,gy,gw,7,.35);
 // byggnad: pelare + bjälklag
 var built=prog*floors;
 for(var f=0;f<floors;f++){var k=cl(built-f);if(k<=0)break;var y1=gy-(f+1)*fh,yb=gy-f*fh;
  ctx.fillStyle='rgba(255,255,255,.96)';
  [0,.33,.66,1].forEach(function(c){var x=bx+bw*c;line(x,yb,x,lerp(yb,y1,k),.8,c%1===0?1.6:1.1)});
  if(k>.95){ctx.fillStyle=ink(.9);ctx.fillRect(bx-6,y1-3,bw+12,4);hatchRect(bx-6,y1-3,bw+12,4,.0);
   // fönsterrutor
   ctx.strokeStyle=ink(.35);ctx.lineWidth=.8;for(var w=0;w<3;w++){var wx=bx+bw*(w*.33)+bw*.06;ctx.strokeRect(wx,y1+fh*.25,bw*.2,fh*.4)}}}
 // måttkedja
 var hx=bx+bw+22,hh=prog*floors*fh;
 if(hh>1){orange(hx,gy,hx,gy-hh);orange(hx-5,gy,hx+5,gy);orange(hx-5,gy-hh,hx+5,gy-hh);if(prog>.99)tx('12 000',hx+9,gy-hh/2,10,500,0.0)}
 if(prog>.99){ctx.fillStyle='rgb('+OR+')';ctx.font='500 10px Poppins,sans-serif';ctx.textAlign='left';ctx.fillText('12 000',hx+9,gy-hh/2+3)}
 // tidplan
 var ty=gy+26,rows=['PROJEKTERING','BYGGHANDLINGAR','PRODUKTION','BESIKTNING'],sp=[[0,.3],[.12,.4],[.3,.88],[.82,1]];
 var lx=gx,tw=gw-96,tx0=gx+92,rh=Math.min(15,(H-ty-14)/rows.length);
 // tidsaxel
 line(tx0,ty-6,tx0+tw*.0+ (gw-92),ty-6,.5,1);
 var axw=gw-92;
 rows.forEach(function(r,i){var y=ty+i*rh;tx(r,lx,y+rh*.62,8,500,.65);ctx.strokeStyle=ink(.1);line(tx0,y+rh,tx0+axw,y+rh,.1,1);
  var s=sp[i][0],e=sp[i][1];ctx.strokeStyle=ink(.55);ctx.lineWidth=1;ctx.strokeRect(tx0+axw*s,y+3,axw*(e-s),rh-6);
  var f=cl((p-s)/(e-s))*(e-s);if(f>0){ctx.fillStyle=ink(.85);ctx.fillRect(tx0+axw*s,y+3,axw*f,rh-6)}});
 // spelhuvud
 var px=tx0+axw*p;orange(px,ty-8,px,ty+rows.length*rh+2,1.4);
 if(p>.995){ctx.fillStyle='rgb('+OR+')';ctx.beginPath();ctx.moveTo(px,ty-8);ctx.lineTo(px+5,ty-13);ctx.lineTo(px,ty-18);ctx.lineTo(px-5,ty-13);ctx.closePath();ctx.fill();chk(px-90,ty-26,9,ease((t-15.3)/.6),'rgb('+OR+')');tx('SLUTBESIKTNING',px-76,ty-18,9,600,.9)}
 ctx.restore();
 stageBox(['01 PROJEKTERING','02 PRODUKTION','03 BESIKTNING'],p<.3?0:p<.82?1:2,g,true)}

function net(t,dk){
 var c=Math.round(17+221*dk),cs=c+','+c+','+c;
 ctx.save();ctx.globalAlpha=dk;ctx.fillStyle='#0d0e12';ctx.fillRect(R.x-10,R.y-10,R.w+20,R.h+20);ctx.restore();
 ctx.save();ctx.beginPath();ctx.rect(R.x-10,R.y-10,R.w+20,R.h+20);ctx.clip();
 var NP=70,PX=[],PY=[],i0;
 for(i0=0;i0<NP;i0++){var h1=Math.sin(i0*12.9898)*43758.5453,h2=Math.sin(i0*78.233)*12345.6789,h3=Math.sin(i0*39.346)*9876.543;h1-=Math.floor(h1);h2-=Math.floor(h2);h3-=Math.floor(h3);
  PX.push(R.x+h1*R.w+Math.sin(t*(.25+h3*.4)+i0)*26);PY.push(R.y+h2*R.h+Math.cos(t*(.2+h1*.4)+i0*1.7)*22)}
 ctx.lineWidth=.7;
 for(i0=0;i0<NP;i0++)for(var j0=i0+1;j0<NP;j0++){var dx=PX[i0]-PX[j0],dy=PY[i0]-PY[j0],dd=Math.sqrt(dx*dx+dy*dy);if(dd<82){ctx.strokeStyle='rgba('+cs+','+((.16+.1*(1-dk))*(1-dd/82))+')';ctx.beginPath();ctx.moveTo(PX[i0],PY[i0]);ctx.lineTo(PX[j0],PY[j0]);ctx.stroke()}}
 for(i0=0;i0<NP;i0++){ctx.fillStyle=i0%9===0?'rgba('+OR+',.9)':'rgba('+cs+','+(.25+.3*((i0*7)%5)/5+.15*(1-dk))+')';ctx.beginPath();ctx.arc(PX[i0],PY[i0],i0%9===0?2.2:1.3,0,6.283);ctx.fill()}
 // strömmar av prickar
 var NS=0,KD=30,sI,kI;
 for(sI=0;sI<NS;sI++){var dir=sI%2?-1:1,by=R.y+R.h*(.1+.16*sI),amp=R.h*(.05+.025*(sI%3)),sp=.045+.012*(sI%4);
  for(kI=0;kI<KD;kI++){var u=(((t*sp*dir+kI/KD+sI*.13)%1)+1)%1,ph=sI*1.7,
   xx=R.x-10+u*(R.w+20),
   yy=by+amp*Math.sin(u*6.283*1.2+ph+t*.35)+amp*.45*Math.sin(u*6.283*3.1+t*.7+ph*2)+Math.sin(kI*3.7+t*.9)*4,
   al=Math.sin(u*3.14159),yel=(kI+sI)%11===0;
   ctx.fillStyle=yel?'rgba('+OR+','+(.95*al)+')':'rgba('+cs+','+((.35+.35*((kI*5)%4)/4+.15*(1-dk))*al)+')';
   ctx.beginPath();ctx.arc(xx,yy,yel?2.3:1.2+((kI*3)%3)*.35,0,6.283);ctx.fill()}}
 ctx.restore()}
// ---------- TECH: plattform med användare, regelverk och appar ----------
function flow(x0,y0,x1,y1,t,seed,n,sz){sz=sz||1;var dx=x1-x0,dy=y1-y0,L=Math.sqrt(dx*dx+dy*dy)||1,nx=-dy/L,ny=dx/L;
 for(var k=0;k<n;k++){var u=(((t*.22+k/n+seed*.19)%1)+1)%1,w=Math.sin(u*6.283*2+seed+t*1.2)*3.2*Math.sin(u*3.14159),x=x0+dx*u+nx*w,y=y0+dy*u+ny*w,al=Math.sin(u*3.14159),yel=(k+seed)%3===0;
  for(var q=1;q<=3;q++){var u2=u-q*.012,w2=Math.sin(u2*6.283*2+seed+t*1.2)*3.2*Math.sin(Math.max(0,u2)*3.14159);ctx.fillStyle=yel?'rgba('+OR+','+(.35*al/q)+')':ink(.3*al/q);ctx.beginPath();ctx.arc(x0+dx*u2+nx*w2,y0+dy*u2+ny*w2,(2.2-q*.45)*sz,0,6.283);ctx.fill()}
  ctx.fillStyle=yel?'rgba('+OR+','+al+')':ink(.85*al);ctx.beginPath();ctx.arc(x,y,(yel?2.6:1.9)*sz,0,6.283);ctx.fill()}}
function tech(t,g){
 DK=true;
 var x0=R.x,w=R.w,y0=R.y,barH=22,y1=y0+barH+40,y2=mobile?H-22:H-100,rows=3,gapY=10,rh=(y2-y1-gapY*(rows-1))/rows;
 var nw=w*.27,aw=w*.22,pw=w*.26,px=x0+(w-pw)/2,nx=x0,ax=x0+w-aw;
 ctx.save();ctx.globalAlpha=g;
 // regelverk
 var kb=ease((t-.2)/.6);ctx.globalAlpha=g*kb;BT=true;box(x0,y0,w,barH,.85);BT=false;tx('REGELVERK OCH SAKKUNNIGGRÄNSSNITT',x0+10,y0+barH*.66,8.5,600,.85);
 // kolumnrubriker
 ctx.globalAlpha=g*ease((t-.5)/.5);tx('ANVÄNDARE',nx,y1-8,8,500,.5);tx('PLATTFORM',px,y1-8,8,500,.5);tx('DIGITALA VERKTYG',ax,y1-8,8,500,.5);
 // användare
 var U=[['FASTIGHETSÄGARE','Skyddsrum i förvaltning'],['SKYDDSRUMSSAKKUNNIG','Statusbesiktning'],['BYGGPROJEKT','Nyproduktion av skyddsrum']];
 for(var i=0;i<3;i++){var yy=y1+i*(rh+gapY),k=ease((t-.8-i*.5)/.6);ctx.globalAlpha=g*k;box(nx,yy,nw,rh,.85);tx(U[i][0],nx+9,yy+rh*.42,8.5,600,.9);tx(U[i][1],nx+9,yy+rh*.42+13,8,400,.6)}
 // plattform
 var pk=ease((t-2)/.7);ctx.globalAlpha=g*pk;BT=true;box(px,y1,pw,y2-y1,.9);BT=false;
 tx('PROGRESS IN TECH',px+10,y1+18,9,700,.95);
 var L=['INSAMLING','STRUKTUR','KONTROLL'];
 for(i=0;i<3;i++){var ly=y1+38+i*((y2-y1-52)/3),lk=ease((t-2.5-i*.3)/.5);ctx.globalAlpha=g*pk*lk;ctx.fillStyle='rgba(232,166,0,.16)';ctx.fillRect(px+10,ly,pw-20,(y2-y1-52)/3-8);ctx.strokeStyle=ink(.55);ctx.lineWidth=1;ctx.strokeRect(px+10,ly,pw-20,(y2-y1-52)/3-8);tx(L[i],px+18,ly+((y2-y1-52)/3-8)*.62,8,500,.75)}
 // regelverk -> plattform
 var rk=cl((t-3.4)/.7);ctx.globalAlpha=g;if(rk>0){orange(px+pw/2,y0+barH,px+pw/2,lerp(y0+barH,y1,rk),2.6)}if(rk>.99){flow(px+pw/2,y0+barH,px+pw/2,y1,t,7,3,1.6)}
 // användare -> plattform (pulser)
 for(i=0;i<3;i++){var cy=y1+i*(rh+gapY)+rh/2,kk=cl((t-3-i*.4)/.7);ctx.globalAlpha=g;if(kk>0){line(nx+nw,cy,lerp(nx+nw,px,kk),cy,.55,1);
   if(kk>.99){flow(nx+nw,cy,px,cy,t,i+1,5)}}}
 // plattform -> appar
 var AP=['KONTROLL','DOKUMENTATION','UPPFÖLJNING'];
 for(i=0;i<3;i++){var cy2=y1+i*(rh+gapY)+rh/2,k2=cl((t-5.2-i*.5)/.7),kb2=ease((t-5.8-i*.5)/.6);ctx.globalAlpha=g;if(k2>0){orange(px+pw,cy2,lerp(px+pw,ax,k2),cy2,1.3)}if(k2>.99){flow(px+pw,cy2,ax,cy2,t,i+4,5)}
   ctx.globalAlpha=g*kb2;box(ax,y1+i*(rh+gapY),aw,rh,.85);tx(AP[i],ax+9,y1+i*(rh+gapY)+rh*.42,8,600,.9);tx('Digitalt stöd',ax+9,y1+i*(rh+gapY)+rh*.42+13,7.5,400,.55);
   if(t>8+i*.6){chk(ax+aw-22,y1+i*(rh+gapY)+rh-20,10,ease((t-8-i*.6)/.5),'rgb('+OR+')')}}
 ctx.restore();
 var st=t<3?0:t<5.5?1:2;ctx.save();ctx.translate((R.x+R.w)-(W-18),(R.y+R.h)-(H-12));stageBox(['01 ANVÄNDARE','02 PLATTFORM','03 VERKTYG'],st,g);ctx.restore();DK=false}

// ---------- KRISHANTERING: radar + beredskapscykel ----------
var blips=[[.55,.4,0],[.3,2.2,1],[.7,3.9,2],[.45,5.2,3],[.8,.9,4],[.25,4.4,5]];
function kris(t,g){
 var r=Math.min(R.h*.46,R.w*.34),cx=mobile?R.x+R.w/2:R.x+r+8,cy=R.y+R.h/2-4;
 ctx.save();ctx.globalAlpha=g;
 for(var i=1;i<=3;i++){ctx.strokeStyle=ink(i===3?.8:.35);ctx.lineWidth=i===3?1.4:.9;ctx.beginPath();ctx.arc(cx,cy,r*i/3,0,6.283);ctx.stroke()}
 line(cx-r-6,cy,cx+r+6,cy,.45,.9);line(cx,cy-r-6,cx,cy+r+6,.45,.9);
 for(i=0;i<72;i++){var a=i/72*6.283,l=i%6===0?7:3.5;line(cx+Math.cos(a)*r,cy+Math.sin(a)*r,cx+Math.cos(a)*(r+l),cy+Math.sin(a)*(r+l),.55,.8)}
 var sw=(t*.9)%6.283;
 for(i=0;i<26;i++){var aa=sw-i*.035;ctx.strokeStyle='rgba('+OR+','+(.22*(1-i/26))+')';ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.cos(aa)*r,cy+Math.sin(aa)*r);ctx.stroke()}
 orange(cx,cy,cx+Math.cos(sw)*r,cy+Math.sin(sw)*r,1.6);
 blips.forEach(function(b){var a=b[1],d=(sw-a+6.283*4)%6.283,al=Math.max(0,1-d/3.2);if(t<.5)al=0;var x=cx+Math.cos(a)*r*b[0],y=cy+Math.sin(a)*r*b[0];ctx.fillStyle=ink(.15+.75*al);ctx.beginPath();ctx.arc(x,y,3+al*2,0,6.283);ctx.fill();if(al>.6){ctx.strokeStyle='rgba('+OR+','+al+')';ctx.lineWidth=1;ctx.beginPath();ctx.arc(x,y,7+(1-al)*14,0,6.283);ctx.stroke()}});
 ctx.fillStyle=ink(.9);ctx.beginPath();ctx.arc(cx,cy,3,0,6.283);ctx.fill();
 // faser och avstämning
 var SEQ=[['H','FÖRE KRISEN',1],['I','Risk och sårbarhet',1.5],['I','Resurser och planer',2.8],['I','Övning',4.1],
  ['H','UNDER OCH STRAX EFTER',5.6],['I','Situationsanpassad krishantering',6.1],['I','Avlastande samtal, individuellt',7.4],['I','Avlastande samtal, grupp',8.7],
  ['H','EFTER KRISEN',10.3],['I','Åter till verksamheten',10.8],['I','Stärkt krishantering',12.1]];
 if(!mobile){var lx=cx+r+30,tot=0;SEQ.forEach(function(q){tot+=q[0]==='H'?28:22});var yy=cy-tot/2-30;
  SEQ.forEach(function(q){var k=ease((t-q[2])/.6);
   if(q[0]==='H'){yy+=(yy>cy-tot/2-29?4:0);ctx.globalAlpha=g*k;tx(q[1],lx,yy+9,8.5,600,.5);ctx.strokeStyle=ink(.25*k);ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(lx,yy+15);ctx.lineTo(lx+190,yy+15);ctx.stroke();yy+=24}
   else{var d=cl((t-q[2]-.5)/.5);ctx.globalAlpha=g*(.25+.75*k)*(t<q[2]-.3?0:1);ctx.strokeStyle=ink(.85);ctx.lineWidth=1.1;ctx.strokeRect(lx,yy,12,12);
    ctx.globalAlpha=g;if(d>0)chk(lx+2,yy+1,9,d,'rgb('+OR+')');
    ctx.globalAlpha=g*k;tx(q[1],lx+22,yy+10,10,500,.85);yy+=22}
   ctx.globalAlpha=g})}
 ctx.restore()}
var rows3=['01 FÖRE KRISEN','02 UNDER OCH STRAX EFTER','03 EFTER KRISEN'];
var LG=mkImg(scene==='bygg'?'PIB':scene==='tech'?'PIT':'PIK');
function drawFrame(t){
 if(scene==='bygg'){var Tb=18.9;t=((t%Tb)+Tb)%Tb;var gb=(t<.4?t/.4:1)*(t>14.4?1-ease((t-14.4)/.7):1),glb=ease((t-15.4)/.7)*(t>18.2?(Tb-t)/.7:1);
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,RW,RH);ctx.setTransform(dpr*K,0,0,dpr*K,OX*dpr,OY*dpr);ctx.lineJoin='round';
  bygg(t+3.2,gb);ctx.globalAlpha=1;drawLogo(ctx,LG,'PIB',R.x+R.w/2,R.y+R.h/2,Math.min(R.h*.5,R.w*.34),glb);return}
 if(mobile&&scene==='tech'){ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,RW,RH);ctx.setTransform(dpr*K,0,0,dpr*K,OX*dpr,OY*dpr);ctx.lineJoin='round';net(t,0);ctx.globalAlpha=1;drawLogo(ctx,LG,'PIT',R.x+R.w/2,R.y+R.h/2,Math.min(R.h*.58,R.w*.58),ease(t/1.2));return}
 var tr=t;if(mobile){var Tm=8.9+(T-19.58),uu=((t%Tm)+Tm)%Tm;t=uu<8.9?uu*2.2:19.58+(uu-8.9)}t=((t%T)+T)%T;var g=(t<.4?t/.4:1)*(t>19.5?1-ease((t-19.5)/.7):1),gl=ease((t-20.5)/.7)*(t>T-.7?(T-t)/.7:1);
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,RW,RH);ctx.setTransform(dpr*K,0,0,dpr*K,OX*dpr,OY*dpr);ctx.lineJoin='round';
 if(scene==='tech'){var dkp=t<1.2?ease((t+1.6)/2.8):t<19.5?1:t<20.2?1-ease((t-19.5)/.7):t<T-1.6?0:ease((t-(T-1.6))/2.8);net(tr,dkp);g=g*(t<.5?0:t<1.2?ease((t-.5)/.7):1)}
 if(scene==='bygg')bygg(t,g);else if(scene==='tech')tech(t,g);else{kris(t,g);stageBox(rows3,t<5.4?0:t<10?1:2,g)}
 ctx.globalAlpha=1;drawLogo(ctx,LG,scene==='bygg'?'PIB':scene==='tech'?'PIT':'PIK',R.x+R.w/2,R.y+R.h/2,mobile?Math.min(R.h*.58,R.w*.58):Math.min(R.h*.5,R.w*.34),gl)}
var raf,t0=null,run=false;
function loop(ts){if(!run)return;if(t0===null)t0=ts;drawFrame((ts-t0)/1000);raf=requestAnimationFrame(loop)}
function start(){if(run||reduce)return;run=true;t0=null;raf=requestAnimationFrame(loop)}
function stop(){run=false;cancelAnimationFrame(raf)}
size();
if(reduce){drawFrame(scene==='kris'?6:16)}else{
 if('IntersectionObserver' in window){new IntersectionObserver(function(e){e[0].isIntersecting?start():stop()}).observe(cv)}else start();
 document.addEventListener('visibilitychange',function(){document.hidden?stop():start()})}
var rt;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){size();if(reduce)drawFrame(16)},150)});
window.__hero={draw:function(t){size();drawFrame(t)},stop:stop};
})();
