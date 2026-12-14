(function(){
var cv=document.getElementById('modellcv');if(!cv)return;
var ctx=cv.getContext('2d'),dpr=Math.min(2,window.devicePixelRatio||1),W=0,H=0;
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
var ORG='232,89,12';
var GROUPS={
 'Luftsluss':['Luftsluss'],
 'Skyddsrumsdörr':['Skyddsrumsdörr'],
 'TC-utrymme':['TC-utrymme'],
 'Ventilationsaggregat':['Ventilationsaggregat','Stötvågsventil','Filter','Ventilation','Tilluft'],
 'Reservutgång':['Reservutgång'],
 'Vattentunnor':['Vattentunnor']};
var P=[],V=null,F=null,vOff=[],nTri=0,ready=false;
var mode=1,m=1,mt=1,focus='',yaw=-.62,pitch=.78,drag=0,lastx=0,lasty=0,auto=!reduce,zoom=1;
function size(){var r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)}
function load(d){
 var nv=0,nf=0;d.forEach(function(p){nv+=p.v.length/3;nf+=p.f.length/3});
 V=new Float32Array(nv*3);F=new Uint32Array(nf*3);var vo=0,fo=0;
 d.forEach(function(p){var o={n:p.n,g:p.g,v0:vo,f0:fo,fn:p.f.length/3,cx:0,cy:0,cz:0};
  for(var i=0;i<p.v.length;i++)V[vo*3+i]=p.v[i]/50;
  for(i=0;i<p.f.length;i++)F[fo*3+i]=p.f[i]+vo;
  for(i=0;i<p.v.length/3;i++){o.cx+=p.v[i*3]/50;o.cy+=p.v[i*3+1]/50;o.cz+=p.v[i*3+2]/50}
  var k=p.v.length/3;o.cx/=k;o.cy/=k;o.cz/=k;
  vo+=p.v.length/3;fo+=p.f.length/3;P.push(o)});
 nTri=nf;ready=true;
}
function inGroup(p,f){if(!f)return false;return GROUPS[f].indexOf(p.n)>=0}
function alphaOf(p){
 if(p.g==='fred')return 1-m;if(p.g==='drift')return m;return 1}
var SX=null,SY=null,SD=null,keys=null;
function draw(t){
 if(!ready)return;
 ctx.clearRect(0,0,W,H);
 var cy_=Math.cos(yaw),sy_=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
 var s=Math.min(W/33,H/17)*zoom;
 var nv=V.length/3;if(!SX){SX=new Float32Array(nv);SY=new Float32Array(nv);SD=new Float32Array(nv)}
 for(var i=0;i<nv;i++){var x=V[i*3],y=V[i*3+1],z=V[i*3+2];
  var x2=x*cy_-y*sy_,y2=x*sy_+y*cy_;
  SX[i]=W/2+x2*s;SY[i]=H*.52-(z*cp-y2*sp)*s+0;SD[i]=y2*cp+z*sp}
 // synliga delar
 var vis=[];
 P.forEach(function(p){
  var a=alphaOf(p);if(a<.02)return;
  if(p.g==='wall'){var d=(p.cx*sy_+p.cy*cy_)*cp+p.cz*sp;if(d<-1)return;}
  p.a=a;p.hl=inGroup(p,focus);vis.push(p)});
 // sortering av trianglar
 var list=[],base=[];
 vis.forEach(function(p){var tgt=p.g==='wall'?base:list;for(var k=0;k<p.fn;k++){var f=(p.f0+k)*3;var d=(SD[F[f]]+SD[F[f+1]]+SD[F[f+2]])/3;tgt.push([d,p,f])}});
 list.sort(function(a,b){return a[0]-b[0]});base.sort(function(a,b){return a[0]-b[0]});list=base.concat(list);
 ctx.lineJoin='round';
 for(var j=0;j<list.length;j++){var it=list[j],p=it[1],f=it[2];
  var a=F[f],b=F[f+1],c=F[f+2];
  var ux=V[b*3]-V[a*3],uy=V[b*3+1]-V[a*3+1],uz=V[b*3+2]-V[a*3+2],vx=V[c*3]-V[a*3],vy=V[c*3+1]-V[a*3+1],vz=V[c*3+2]-V[a*3+2];
  var nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,nl=Math.sqrt(nx*nx+ny*ny+nz*nz)||1;nx/=nl;ny/=nl;nz/=nl;
  var sh=Math.abs(.35*nx+.5*ny+.8*nz);var g=Math.round(214+34*sh);
  var al=p.a;
  if(p.hl){ctx.fillStyle='rgba('+ORG+','+(.35+.4*sh)*al+')';ctx.strokeStyle='rgba('+ORG+','+al+')'}
  else{ctx.fillStyle='rgba('+g+','+g+','+g+','+al+')';ctx.strokeStyle='rgba(17,17,17,'+(.5*al)+')'}
  ctx.lineWidth=p.hl?.8:.45;
  ctx.beginPath();ctx.moveTo(SX[a],SY[a]);ctx.lineTo(SX[b],SY[b]);ctx.lineTo(SX[c],SY[c]);ctx.closePath();ctx.fill();ctx.stroke()}
 // etikett
 if(focus){var cx=0,cy=0,cz=0,k=0;P.forEach(function(p){if(inGroup(p,focus)&&p.a>.5){cx+=p.cx;cy+=p.cy;cz+=p.cz;k++}});
  if(k){cx/=k;cy/=k;cz/=k;var x2=cx*cy_-cy*sy_,y2=cx*sy_+cy*cy_;var px=W/2+x2*s,py=H*.52-(cz*cp-y2*sp)*s;
   ctx.strokeStyle='rgb('+ORG+')';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px+30,py-34);ctx.lineTo(px+30+ctx.measureText(focus).width+20,py-34);ctx.stroke();
   ctx.fillStyle='#111';ctx.font='600 14px Poppins,sans-serif';ctx.fillText(focus,px+34,py-40)}}
}
var raf=0,last=0;
function loop(ts){
 raf=requestAnimationFrame(loop);
 if(ts-last<45)return;last=ts;
 var dm=mt-m;if(Math.abs(dm)>.01)m+=dm*.12;else m=mt;
 if(auto&&!drag)yaw+=.004;
 draw(ts/1000)}
function bind(){
 var bs=document.querySelectorAll('[data-mode]');
 [].forEach.call(bs,function(b){b.addEventListener('click',function(){mt=b.getAttribute('data-mode')==='fred'?0:1;[].forEach.call(bs,function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});if(mt===0&&focus&&P.every(function(p){return !inGroup(p,focus)||p.g==='drift'}))focus='';upd()})});
 var cs=document.querySelectorAll('[data-focus]');
 [].forEach.call(cs,function(b){b.addEventListener('click',function(){var f=b.getAttribute('data-focus');focus=focus===f?'':f;if(focus&&mt===0&&P.every(function(p){return !inGroup(p,focus)||p.g==='drift'})){mt=1;[].forEach.call(bs,function(x){x.setAttribute('aria-pressed',x.getAttribute('data-mode')==='drift'?'true':'false')})}upd()})});
 function upd(){[].forEach.call(cs,function(b){b.setAttribute('aria-pressed',b.getAttribute('data-focus')===focus?'true':'false')});if(reduce)draw(0)}
 cv.addEventListener('pointerdown',function(e){drag=1;lastx=e.clientX;lasty=e.clientY;try{cv.setPointerCapture(e.pointerId)}catch(x){}});
 cv.addEventListener('pointermove',function(e){if(!drag)return;yaw+=(e.clientX-lastx)*.008;pitch=Math.max(.35,Math.min(1.35,pitch+(e.clientY-lasty)*.005));lastx=e.clientX;lasty=e.clientY;if(reduce)draw(0)});
 cv.addEventListener('pointerup',function(){drag=0});cv.addEventListener('pointercancel',function(){drag=0});
 window.addEventListener('resize',function(){size();if(reduce)draw(0)});
 if('IntersectionObserver' in window)new IntersectionObserver(function(en){if(en[0].isIntersecting){if(!raf&&!reduce)raf=requestAnimationFrame(loop)}else{cancelAnimationFrame(raf);raf=0}}).observe(cv);
}
size();bind();
fetch('modell.json').then(function(r){return r.json()}).then(function(d){load(d);if(reduce)draw(0);else if(!raf)raf=requestAnimationFrame(loop)}).catch(function(){});
window.__modell={draw:function(a){if(a){if(a.mode!==undefined){mt=m=a.mode}if(a.focus!==undefined)focus=a.focus;if(a.yaw!==undefined)yaw=a.yaw}draw(0)},stop:function(){cancelAnimationFrame(raf);raf=0;auto=false},ready:function(){return ready}};
})();
