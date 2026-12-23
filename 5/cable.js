(() => {
'use strict';
function drawing(canvas){
 const c=canvas.getContext('2d');
 const path=(points,fill,stroke,width=1,closed=true)=>{
  c.beginPath();points.forEach(([x,y],i)=>{if(!i)c.moveTo(x,y);else c.lineTo(x,y)});
  if(closed)c.closePath();
  if(fill){c.fillStyle=fill;c.fill()}
  if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke()}
 };
 const line=(points,stroke,w)=>path(points,null,stroke,w,false);
 const rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
 const dot=(x,y,r,fill,stroke,w=1)=>{c.beginPath();c.arc(x,y,r,0,Math.PI*2);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}};
 const text=(s,x,y,size,col,align='left')=>{
  c.fillStyle=col;c.font='bold '+size+'px Pretendard, "Malgun Gothic", sans-serif';c.textAlign=align;c.fillText(s,x,y);
 };
 const sky=(top,bottom,a,b)=>{const grad=c.createLinearGradient(0,top,0,bottom);grad.addColorStop(0,a);grad.addColorStop(1,b);return grad};
 return {c,path,line,rect,dot,text,sky};
}
function connect(canvas){
 const {c,path,line,rect,dot,text,sky}=drawing(canvas);
 let q=.54,view=1;
function paint(){
 const w=canvas.clientWidth,h=canvas.clientHeight,small=w<610;
 if(!w||!h)return;
 const dpr=Math.min(devicePixelRatio||1,2);
 if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){
   canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
 }
 c.setTransform(dpr,0,0,dpr,0,0);c.lineCap='round';c.lineJoin='round';
 const yaw=(small?.22:.29)*view,pitch=(small?.33:.31)*view;
 const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
 const top=12;
 const unit=Math.min((w-(small?12:30))/21.5,(h-top)/(small?8.95:9.35));
 const depth=small?Math.min(7.4,Math.max(3.6,(h-top)/unit-5.45)):3.48;
 const waterY=(h+top)/2-(depth-1.44)*unit/2;
 function proj(x,y,z=0){
  return [w/2+(cy*x-sy*z)*unit, waterY+(sp*(sy*x+cy*z)-cp*y)*unit];
 }
 const poly=(arr,fill,edge=null,thickness=.01)=>path(arr.map(a=>proj(...a)),fill,edge,Math.max(.4,unit*thickness));
 const wire=(arr,color,thickness=.05)=>line(arr.map(a=>proj(...a)),color,Math.max(1,unit*thickness));
 function block(x,y,z,b,v,d,front,topCol,side){
  const l=x-b/2,r=x+b/2,f=z+d/2,bk=z-d/2,up=y+v;
  poly([[r,y,f],[r,y,bk],[r,up,bk],[r,up,f]],side||front);
  poly([[l,y,f],[r,y,f],[r,up,f],[l,up,f]],front);
  poly([[l,up,f],[r,up,f],[r,up,bk],[l,up,bk]],topCol||front)
 }
 const navy='#123d50',rust='#d95031',chalk='#fff9e7',gold='#ffbf43';
 rect(0,0,w,h,sky(0,h,'#ebf5f4','#b8deea'));
 // Distant islands and breakwaters.
 const horizon=waterY-unit*.56;
 for(let j=0;j<2;j++){
   const points=[[0,horizon+unit*1.3]];
   for(let i=0;i<=50;i++){
    const t=i/50;
    points.push([t*w,horizon+unit*(j*.43-.35*Math.sin(t*11+j)-.16*Math.sin(t*21+j*2)-.10*Math.sin(t*49))])
   }
   points.push([w,horizon+unit*1.3]);
   path(points,j?'#b4d7dc':'#c4e3e4')
 }
 rect(0,horizon+unit*.76,w,h,sky(horizon+unit*.76,h,'#abdbe6','#cce8e7'));
 const edge=2.23;
 const bed=(x,z)=>-depth+.15*Math.sin(1.35*x-.6)+.064*Math.sin(2.7*x+.7)+.1*z;
 const bottom=-depth-.74;
 // A water-volume cutaway in world coordinates.
 poly([[-10,0,-edge],[10,0,-edge],[10,bottom,-edge],[-10,bottom,-edge]],sky(waterY,waterY+unit*depth,'#40bcca','#096380'));
 poly([[-10,0,edge],[-10,0,-edge],[-10,bottom,-edge],[-10,bottom,edge]],'#087891');
 poly([[-10,0,-edge],[10,0,-edge],[10,0,edge],[-10,0,edge]],'#5ec9cc');
 for(let i=0;i<52;i++){
  const x=(i*3.63%19.36)-9.85,z=(i*.92%4.24)-2.12;
  wire([[x,0,z],[x+.14+.55*(i%4/4),0,z]],i%3?'#9fe5e1':'#31a8b8',.036);
 }
 for(let j=-10;j<10;j+=2.35)poly([[j,0,-edge],[j+.4,0,-edge],[j-1.5,-depth,-edge],[Math.max(-10,j-2.8),-depth,-edge]],'#d8ffff13');
 const N=40;
 const xs=Array.from({length:N+1},(_,i)=>i*.5-10);
 const floor=z=>xs.map(x=>[x,bed(x,z),z]);
 poly([...floor(-edge),...[...floor(edge)].reverse()],'#77b6a9');
 for(let i=0;i<N;i++){
  const x=xs[i],r=x+.5;
  poly([[x,bed(x,-edge),-edge],[r,bed(r,-edge),-edge],[r,bed(r,edge),edge],[x,bed(x,edge),edge]],['#8bc3b3','#83b9ae','#79b5a6','#8ebfaf','#89bda8'][Math.floor(2+2*Math.sin(x*1.47))]);
 }
 for(let k=0;k<36;k++){
  const x=(k*3.82%19.6)-9.75,z=(k*1.13%3.95)-1.98;
  const y=bed(x,z);
  const a=(k*5%8)/35+.09;
  poly([[x-a,y,z],[x,y+a*.63,z],[x+a*.91,y+a*.4,z],[x+a,y,z]],'#518f86');
 }
 poly([...floor(edge),[10,bottom,edge],[-10,bottom,edge]],'#194959');
 poly([...floor(edge),...[...floor(edge)].reverse().map(([x,y,z])=>[x,y-.21,z])],'#618e80');
 poly([[10,bottom,-edge],[10,bottom,edge],[10,bed(10,edge),edge],[10,bed(10,-edge),-edge]],'#2a6773');
 // Port pilings and landing hut on the left.
 for(const z of [-.72,.72])for(const x of [-9.57,-8.35])block(x,bed(x,z),z,.25,-bed(x,z)+.3,.24,'#365266','#55727d','#123f4d');
 block(-9.05,.09,0,2.15,.28,2.2,'#4d6d72','#d9d3b6','#294d5e');
 block(-9.16,.37,0,1.18,.94,1.27,'#fffcdf','#fffaed','#cad7cd');
 block(-9.16,1.31,0,1.34,.16,1.4,rust,'#fd7351','#9d3c31');
 block(-9.38,.39,.65,.32,.71,.035,navy);
 block(-8.9,.88,.65,.34,.19,.035,'#24758e');
 wire([[-8.05,.37,.7],[-8.05,.99,.7]],navy,.08);
 block(-8.05,.9,.69,.17,.19,.18,gold);
 // Cable path consists of a fixed bed run followed by a suspended curve ending at the stern.
 const travel=q*q*(3-2*q);
 const x=-4.31+travel*11.24;
 const stern=x-2.25;
 const touch=stern-1.32;
 const ground=[];
 for(let i=0;i<=100;i++){const u=-8.2+(touch+8.2)*i/100;ground.push([u,bed(u,0)+.14,.02])}
 const suspended=Array.from({length:56},(_,i)=>{
  const t=i/55;
  return [touch+1.32*(2*t-t*t),bed(touch,0)+.14+t*t*(.57-bed(touch,0)),.02]
 });
 const cable=[[-8.46,.49,.02],[-8.17,.33,.02],[-8.2,-.15,.02],...ground,...suspended];
 if(x<6.7){
  const ahead=[];
  for(let i=0;i<=70;i++){
   const u=touch+(3.37-touch)*i/70;
   ahead.push(proj(u,bed(u,0)+.12,.02))
  }
  c.setLineDash([unit*.18,unit*.15]);line(ahead,'#386c69',2);c.setLineDash([]);
 }
 wire(cable,'#153d47',.24);
 wire(cable,'#ffdb37',.145);
 wire(cable,'#fff282',.042);
 // Front water pane and silhouette of a waterline.
 poly([[-10,0,edge],[10,0,edge],[10,bed(10,edge),edge],...floor(edge).reverse()],'#00718d17');
 wire([[-10,0,edge],[10,0,edge],[10,0,-edge]],'#d2f8ef',.055);
 for(let i=0;i<18;i++){
  const u=(i*1.73%17.86)-9;
  const a=proj(u,-.92-i%4*.36,1.3);
  dot(...a,.034*unit,null,'#c6fafa88',.85)
 }
 // Ship silhouette uses two hull stations and two independent deck levels.
 const bob=.024*Math.sin(q*48),Y=.09+bob;
 for(let k=0;k<9;k++){
  const a=x-2.04-((k*.29+q*11)%1.46);
  const z=(k%2?1:-1)*(.45+.48*(k%3)/2);
  wire([[a-.45,0,z],[a-.28,0,z*.9],[a,0,z*.86]],'#ecffff',.04)
 }
 const side=[[-2.13,.45],[-2.13,.02],[-1.63,-.25],[1.65,-.25],[2.48,.2],[2.67,.67],[1.3,.67],[1.19,.45]];
 const hull=z=>side.map(([u,v])=>[x+u,Y+v,z]);
 poly(hull(-.62),'#183645');
 poly([[x+2.67,Y+.67,-.62],[x+2.48,Y+.2,-.62],[x+1.65,Y-.25,-.62],[x+1.65,Y-.25,.62],[x+2.48,Y+.2,.62],[x+2.67,Y+.67,.62]],'#152d43');
 poly(hull(.62),'#15384c');
 poly([[x-2.13,Y+.45,-.62],[x-2.13,Y+.45,.62],[x+1.19,Y+.45,.62],[x+1.19,Y+.45,-.62]],'#d9dbcc');
 poly([[x+1.3,Y+.67,-.62],[x+1.3,Y+.67,.62],[x+2.67,Y+.67,.62],[x+2.67,Y+.67,-.62]],'#e7ebd8');
 poly([[x-2.13,Y,.64],[x-1.63,Y-.25,.64],[x+1.65,Y-.25,.64],[x+2.18,Y+.04,.64]],rust);
 wire([[x-2.07,Y+.31,.64],[x+1.68,Y+.31,.64],[x+2.45,Y+.46,.64]],'#f89538',.06);
 for(let k=0;k<7;k++)dot(...proj(x-.54+k*.29,Y+.15,.66),Math.max(1,.043*unit),chalk);
 block(x+.75,Y+.45,0,1.65,.71,1.16,chalk,'#fff','#9bc4c3');
 block(x+1.25,Y+1.16,0,1.26,.5,1.01,chalk,'#fff','#9bc4c3');
 block(x+1.24,Y+1.66,0,1.5,.12,1.3,rust,'#ff8846','#a6422e');
 for(let j=0;j<4;j++)block(x+.77+j*.29,Y+1.28,.525,.22,.27,.045,navy);
 for(let j=0;j<4;j++)block(x+.19+j*.37,Y+.81,.59,.22,.22,.05,'#11788a');
 block(x+1.89,Y+1.28,0,.05,.27,.82,navy);
 wire([[x+1.22,Y+1.8,0],[x+1.22,Y+2.58,0]],navy,.055);
 wire([[x+.87,Y+2.12,0],[x+1.6,Y+2.12,0]],navy,.05);
 poly([[x+1.21,Y+2.56,0],[x+.69,Y+2.46,0],[x+1.21,Y+2.31,0]],rust);
 for(let j=0;j<4;j++)wire([[x+1.63+j*.32,Y+.68,.57],[x+1.63+j*.32,Y+1,.57]],navy,.025);
 wire([[x+1.63,Y+1,.57],[x+2.59,Y+1,.57]],navy,.03);
 // Rotating cable drum and line passing over the stern.
 const rx=x-1.05,ry=Y+1.1;
 const face=(z,r)=>Array.from({length:42},(_,i)=>[rx+r*Math.cos(i*Math.PI/21),ry+r*Math.sin(i*Math.PI/21),z]);
 poly(face(-.43,.66),navy);
 block(rx,ry-.54,0,1.15,1.1,.82,'#c87913','#f0a920','#9c671d');
 wire([[stern,.71,.02],[stern+.1,ry+.37,.02],[rx-.1,ry+.56,.02]],navy,.19);
 wire([[stern,.71,.02],[stern+.1,ry+.37,.02],[rx-.1,ry+.56,.02]],'#ffdb37',.12);
 poly(face(.4,.66),'#153449');
 poly(face(.42,.54),'#ffe259');
 poly(face(.44,.38),'#b96919');
 for(let j=0;j<6;j++){
  const a=j*Math.PI/3-travel*17;
  wire([[rx,ry,.48],[rx+.53*Math.cos(a),ry+.53*Math.sin(a),.48]],navy,.09)
 }
 poly(face(.49,.17),chalk);
 // One label follows a point in the model. It never points to the ship when describing the bed.
 const s=q<.31?0:q<.76?1:2;
 const [px,py]=s===0?proj(-8.2,-depth*.56,0):s===1?proj(stern-.17,-depth*.36,0):proj(-3.6,bed(-3.6,0)+.14,0);
 const title=['출발 지점','물속 케이블','바닥에 놓인 선'][s];
 const fs=small?14:17,bw=fs*(title.length+.8),bh=fs+15;
 const bx=Math.min(w-bw-6,px+Math.max(19,unit*.8));
 const by=Math.min(h-bh-5,py-bh-(s===2?1.15*unit:-.25*unit)+6);
 line([[px,py],[px+5,py],[bx,by+bh/2]],'#fffef3',1.6);
 dot(px,py,5,'#ffd932',navy,1.6);
 rect(bx,by,bw,bh,'#10364ce8');
 text(title,bx+bw/2,by+bh/2+fs*.35,fs,'#fff','center');
}
 let start=0,last=0,frameId=0;
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 function tick(time){
   if(!start) start=time;
   if(time-last>=40){
     q=Math.min(1,((time-start)%15500)/12500);
     paint();last=time;
   }
   frameId=requestAnimationFrame(tick);
 }
 const observer=new IntersectionObserver(([entry])=>{
   cancelAnimationFrame(frameId);
   if(entry.isIntersecting){
     paint();
     if(!motion.matches)frameId=requestAnimationFrame(tick);
   }
 });
 observer.observe(canvas);
 const size=new ResizeObserver(paint);
 size.observe(canvas);
 return ()=>{observer.disconnect();size.disconnect();cancelAnimationFrame(frameId)};
}
if(Number(new URLSearchParams(location.search).get('day'))!==5)return;
const active=new Map();
const mount=()=>{
 active.forEach((dispose,el)=>{if(!el.isConnected){dispose();active.delete(el)}});
 document.querySelectorAll('canvas.hc5-cable').forEach(c=>{if(!active.has(c))active.set(c,connect(c))});
};
new MutationObserver(mount).observe(document.getElementById('deck'),{childList:true});
document.addEventListener('DOMContentLoaded',mount);
})();
