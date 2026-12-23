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
window.paintSite=(canvas,mask)=>{
 const {c,path,line,rect,dot,text,sky}=drawing(canvas);
 c.lineJoin='round';c.lineCap='round';
 rect(0,0,860,620,sky(0,400,'#9ad7ef','#ffeed0'));
 dot(692,116,62,'#fff4ce');
 path([[0,249],[92,190],[145,213],[260,112],[345,207],[422,171],[503,246],[657,136],[760,187],[819,147],[860,154],[860,307],[0,309]],'#78a4aa');
 rect(0,284,860,160,'#4a94a0');
 for(let i=0;i<38;i++)rect(i*149%860,287+(i*37%150),26+i*7%80,4,'#7ab6b5');
 const steel='#294957',amber='#ffa735',ink='#173743',milk='#fff6e1';
 // Lattice jib, cables and the distant quay.
 rect(0,321,464,25,steel);
 for(let i=0;i<4;i++)rect(8+i*103,344,28,37,steel);
 for(let i=0;i<2;i++){
  const x=65+i*268;
  line([[x,316],[x+11,248],[x+34,248],[x+54,316]],steel,14);
  line([[x-14,233],[x+66,233],[x+134,120],[x+123,120],[x+47,219],[x-14,219],[x-14,233]],'#b06635',8);
  line([[x-11,219],[x+4,164],[x+127,120]],steel,4);
  line([[x+126,119],[x+126,242]],steel,3);
  rect(x+117,241,18,12,steel);
  rect(x+12,235,53,32,steel);
 }
 rect(0,451,860,169,'#9eafb0');
 for(let k=0;k<5;k++)line([[411+k*84,450],[224+k*182,620]],'#889b9f',3);
 rect(0,419,860,28,'#445766');
 for(let i=-25;i<865;i+=53)path([[i,419],[i+32,419],[i+7,447],[i-25,447]],'#ffd663');
 for(let i=0;i<2;i++)rect(528+i*246,207,14,319,steel);
 rect(489,223,340,203,ink);rect(499,233,320,183,milk);
 rect(507,241,304,50,'#275769');text('내부 일정표',658,277,29,'white','center');
 text('A구역 출입 시간',530,338,30,ink);text('오전 8시 ~ 9시',530,386,29,ink);
 // Original fictional worker portrait.
 path([[43,620],[60,480],[85,433],[160,395],[263,394],[384,444],[414,470],[457,620]],'#1f414f');
 path([[168,337],[268,327],[268,410],[233,451],[166,416]],'#d78d6d');
 path([[121,208],[317,213],[313,310],[293,355],[260,386],[220,387],[166,361],[142,313],[115,259]],'#f4af83');
 dot(133,285,23,'#e99670');dot(141,284,12,'#ca795b');
 path([[130,267],[101,207],[167,175],[329,185],[319,246],[289,236],[277,217],[189,225],[168,270],[158,305],[146,300],[146,263]],ink);
 line([[189,257],[218,253]],ink,7);line([[272,253],[294,257]],ink,7);
 dot(209,275,5.5,ink);dot(281,275,5.5,ink);
 line([[247,280],[257,302],[246,307]],'#c1785c',5);
 line([[227,330],[247,336],[267,329]],'#7f4036',5);
 c.beginPath();c.arc(212,218,120,Math.PI,Math.PI*2);c.fillStyle=amber;c.fill();
 path([[94,212],[111,156],[135,132],[151,129],[130,185],[289,185],[324,209]],'#d17622');
 path([[191,186],[197,100],[211,89],[241,89],[250,187]],'#ffd05c');
 rect(86,198,276,29,'#ffbe3b');rect(91,222,263,8,'#a66829');
 path([[105,413],[161,387],[215,472],[253,620],[87,620]],'#ed782f');
 path([[273,389],[339,422],[396,620],[245,620],[247,465]],'#ff9332');
 path([[114,424],[150,405],[169,486],[187,620],[143,620]],'#ecedb9');
 path([[279,409],[314,423],[376,620],[321,620]],'#ecedb9');
 path([[89,548],[217,548],[230,580],[88,580]],'#eff2be');
 path([[259,554],[374,554],[384,585],[259,585]],'#eff2be');
 rect(227,480,163,73,ink);rect(230,483,157,66,'#fffef8');
 text('김 예 시',309,528,33,ink,'center');
 function patch(x,y,w,h,label){
  rect(x,y,w,h,ink);
  c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
  for(let i=0;i<w+h;i+=12)line([[x+i,y],[x+i-h,y+h]],'#2b5261',5);
  c.restore();
  rect(x+10,y+h/2-24,w-20,48,'#163949');
  text(label,x+w/2,y+h/2+10,27,'#f2f7ee','center');
 }
 if(mask>=1)patch(103,230,222,166,'얼굴 가림');
 if(mask===2){patch(227,480,163,73,'명찰 가림');patch(499,233,320,183,'게시판 가림')}
};
const $=id=>document.getElementById(id);
const canvas=$('scene');
const {c,path,line,rect,dot,text,sky}=drawing(canvas);
let active=false,playing=false,q=.52,view=1,frame=0,stage=-1,elapsed=0,started=0;
const length=21000;
const stages=[
 ['출발점','왼쪽 부두에서 출발해 케이블의 한쪽 끝이 이어집니다.'],
 ['풀리는 구간','배가 앞으로 움직이면 뒤에서 케이블이 풀려 물속으로 내려갑니다.'],
 ['이어진 경로','바닥에 놓인 노란 선을 따라 배가 지나온 경로를 확인하세요.']
];
const steps=Array.from(document.querySelectorAll('[data-step]'));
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
 const top=small?112:83;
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
 if(stage!==s){
   stage=s;
   $('stage-name').textContent=stages[s][0];
   $('stage-copy').textContent=stages[s][1];
   steps.forEach((btn,i)=>btn.setAttribute('aria-pressed',s===i));
 }
}
let last=0;
function run(time){
 if(!playing)return;
 const t=performance.now();
 q=Math.min(1,(elapsed+t-started)/length);
 if(t-last>33||q===1){paint();last=t}
 if(q<1)frame=requestAnimationFrame(run);
 else{stop();$('play').textContent='▶ 다시 재생'}
}
function stop(){
 if(playing){cancelAnimationFrame(frame);playing=false}
 $('play').textContent=q>=1?'▶ 다시 재생':'▶ 이어서 재생';
}
let initial=true;
$('play').onclick=()=>{
 if(playing){stop();return}
 if(initial||q>=1)q=0;
 initial=false;
 elapsed=q*length;started=performance.now();playing=true;
 $('play').textContent='Ⅱ 일시 정지';
 frame=requestAnimationFrame(run);
};
$('angle').onclick=()=>{
 view=1-view;
 $('angle').textContent=view?'옆에서 보기':'입체로 보기';
 paint();
};
steps.forEach((btn,i)=>btn.onclick=()=>{
 q=[0,.52,1][i];initial=false;stop();paint();
});
window.cableScene=visible=>{
 active=visible;
 if(!visible){if(playing)stop();return}
 paint();
};
window.addEventListener('resize',()=>{if(active)paint()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)stop()});
})();
