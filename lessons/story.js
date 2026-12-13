// Local, read-only illustrations. Textures contain only the lesson's fictional cases.
import * as T from '../assets/day2/vendor/three.module.min.js';
const rust='#973c2d',navy='#36576b',gold='#bb7934',ink='#292723';
const white='#fffdf7',tan='#e6bd80',line='#d6cab9';
const colors=[navy,rust,gold];
const geo=new Map(), mats=new Map();
function group(parent,x=0,y=0,z=0){
  const node=new T.Group();node.position.set(x,y,z);parent.add(node);return node;
}
function mesh(parent,geometry,tint,x,y,z){
  if(typeof tint==='string'&&!mats.has(tint))mats.set(tint,new T.MeshStandardMaterial({color:tint,roughness:.7}));
  const m=new T.Mesh(geometry,mats.get(tint)||tint);
  m.castShadow=m.receiveShadow=true;m.position.set(x,y,z);parent.add(m);return m;
}
function box(parent,w,h,d,x,y,z,tint,r=.035) {
  r=Math.min(r,w*.22,h*.22,d*.3);
  const key=[w,h,d,r].join();
  if(!geo.has(key)){
    const q=new T.Shape(),a=w/2-r,b=h/2-r;
    q.moveTo(-a,-b+r);q.quadraticCurveTo(-a,-b,-a+r,-b);q.lineTo(a-r,-b);q.quadraticCurveTo(a,-b,a,-b+r);
    q.lineTo(a,b-r);q.quadraticCurveTo(a,b,a-r,b);q.lineTo(-a+r,b);q.quadraticCurveTo(-a,b,-a,b-r);q.closePath();
    const g=new T.ExtrudeGeometry(q,{depth:d-2*r,bevelSegments:3,bevelSize:r,bevelThickness:r,curveSegments:5});
    g.center();geo.set(key,g);
  }
  return mesh(parent,geo.get(key),tint,x,y,z);
}
function ring(g,r,thick,x,y,z,col) {
  return mesh(g,new T.TorusGeometry(r,thick,12,64),col,x,y,z);
}
function paint(g,w,h,y,z,fn,x=0) {
  const c=document.createElement('canvas');
  c.width=800;c.height=Math.round(c.width*h/w);
  const b=c.getContext('2d');b.textBaseline='middle';
  const put=(t,X,Y,size,color=ink,align='center',weight=750)=>{
    b.fillStyle=color;b.textAlign=align;b.font=weight+' '+size+'px Pretendard, "Malgun Gothic", sans-serif';
    b.fillText(t,X,Y,718);
  };
  fn(b,put,c.height);
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
  const face=mesh(g,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}),x,y,z);
  face.castShadow=false;face.receiveShadow=false;return face;
}
function paper(g,info,i,type) {
  const [label,value,note]=info,h=3.42,w=2.71,col=colors[i];
  const clip=type==='clip', calendar=type==='calendar';
  if(clip){
    box(g,2.98,3.7,.19,0,0,-.14,navy,.09);
    box(g,1.45,.34,.2,0,1.7,.13,'#8a9091');
    box(g,1,.21,.14,0,1.86,.12,'#555d60');
  }else if(!calendar) {
    for(const n of [-1,1]){
      const back=box(g,w,h,.075,.025*n,.045*n,n===1?-.17:-.09,n===1?tan:'#eadfcd');
      back.rotation.z=.065*n;
    }
  }else{
    box(g,w+.08,3.52,.48,0,0,-.23,'#dfd2bb',.08);
    box(g,w+.16,.14,1.1,0,-1.74,-.27,col);
  }
  box(g,w,h,.09,0,0,.015,white);
  paint(g,2.62,3.32,0,.068,(c,t,H)=>{
    c.fillStyle=col;c.fillRect(0,0,800,calendar?234:179);
    t(label,400,calendar?137:97,91,white);
    if(type==='report'){
      c.fillStyle='#e1e7e7';c.fillRect(60,244,680,256);
      [90,180,127,217].forEach((h,n)=>{c.fillStyle=n===3?col:navy;c.fillRect(114+n*158,482-h,97,h)});
      t(value,400,641,149,ink);t(note,400,861,90,col);
    } else {
      t(value,400,calendar?512:429,value.length>=6?134:173,ink);
      c.fillStyle=calendar?'#eee8df':'#f4eada';c.fillRect(45,calendar?702:595,710,146);
      t(note,400,calendar?780:676,note.length>6?73:83,col);
      if(!calendar)for(let j=0;j<3;j++){c.fillStyle=line;c.fillRect(66,822+55*j,j===2?356:666,13);}
    }
  });
  if(calendar)for(const x of [-.82,-.26,.26,.82])ring(g,.205,.047,x,1.69,-.065,'#54493d').rotation.y=1.48;
  if(type==='lens'){
    const glass=group(g,.61,-.84,.2);
    ring(glass,.54,.072,0,0,0,navy);ring(glass,.445,.021,0,0,.02,'#bdb6a9');
    box(glass,.22,1,.18,.64,-.71,0,'#344e60',.05).rotation.z=.73;
    box(glass,.24,.14,.2,.4,-.46,.01,'#ba8c54').rotation.z=.73;
  }
}
function shipment(g,info,i){
  const col=colors[i];
  for(const x of [-1.04,0,1.04])box(g,.44,.3,2.27,x,-1.49,0,'#a96a3b');
  for(let j=0;j<5;j++)box(g,2.95,.11,.37,0,-1.3,(j-2)*.46,'#d69350');
  const pack=(x,y,w,h,depth)=>{
    box(g,w,h,depth,x,y,0,'#d69c63',.055);
    box(g,.28,h+.012,depth+.018,x,y,0,'#edd3a2',.008);
  };
  pack(0,-.39,2.76,1.68,2);
  if(i===1){pack(-.68,1,.99,1.07,1.5);pack(.57,.88,1.43,.82,1.57)}
  else pack(.04,.97,2.48,1,1.73);
  box(g,2.39,1.26,.05,0,-.37,1.02,white);
  paint(g,2.36,1.24,-.37,1.054,(c,t)=>{
    t(info[0],400,95,110,col);t(info[1],400,296,176);
  });
}
function monitor(g,info,i){
  box(g,1.8,.17,1.3,0,-1.69,0,'#a49b8e');
  box(g,.34,1.1,.29,0,-1.16,0,'#75685c');
  box(g,3.16,2.65,.31,0,.17,0,'#273e4b',.105);
  paint(g,2.98,2.44,.18,.163,(c,t,H)=>{
    c.fillStyle=white;c.fillRect(0,0,800,H);
    t(info[0],400,99,91,navy); t(info[1],400,280,165,rust);
    c.fillStyle='#f3e5cb';c.fillRect(0,H-164,800,164);t(info[2],400,H-80,88);
    c.fillStyle=navy;c.fillRect(80,427,640,9);
  });
}
function timer(g,info,i) {
  const col=colors[i];
  const disk=mesh(g,new T.CylinderGeometry(1.42,1.42,.46,80),col,0,0,0);
  disk.rotation.x=Math.PI/2;
  ring(g,1.35,.094,0,0,.24,col);
  box(g,.34,.48,.3,0,1.52,0,col);
  box(g,.72,.21,.46,0,1.78,0,'#93877a',.065);
  paint(g,2.6,2.6,0,.245,(c,t)=>{
    c.beginPath();c.arc(400,400,400,0,Math.PI*2);c.fillStyle=white;c.fill();
    c.strokeStyle=col;c.lineWidth=27;c.beginPath();c.arc(400,400,362,-Math.PI/2,Math.PI*(i===0?.83:.17));c.stroke();
    for(let j=0;j<60;j++){const a=j*Math.PI/30;c.fillStyle='#8e8679';c.fillRect(395+Math.cos(a)*325,395+Math.sin(a)*325,10,10);}
    t(info[0],400,256,76,col);t(info[1],400,419,143);t(info[2],400,560,69,col);
  });
  box(g,1.88,.17,.98,0,-1.39,0,'#ae9b83');
}
function cameraProp(g,info){
  const col='#304858';
  box(g,2.89,1.92,1.21,0,-.55,.12,col,.16);
  box(g,.88,.45,.74,-.24,.52,.08,col);
  box(g,.7,.18,.44,1,.47,.26,rust);
  const tube=mesh(g,new T.CylinderGeometry(.85,.9,.98,56),'#23313a',-.32,-.6,1.01);
  tube.rotation.x=Math.PI/2;
  ring(g,.76,.055,-.32,-.6,1.49,'#b6c1c2');ring(g,.55,.086,-.32,-.6,1.51,'#11191d');
  ring(g,.33,.05,-.32,-.6,1.53,'#526f84');
  box(g,.49,.22,.08,.99,-.04,.74,white);
  const photo=group(g,.42,.91,-.6);photo.rotation.z=-.14;
  box(photo,2.35,1.89,.08,0,0,0,white);
  paint(photo,2.21,1.72,0,.05,(c,t,h)=>{
    c.fillStyle='#c8d8dd';c.fillRect(0,0,800,h);c.fillStyle=navy;c.fillRect(0,420,800,132);
    for(const x of [90,360]){c.fillStyle='#ac7540';c.fillRect(x,240,243,175);c.fillStyle=tan;c.fillRect(x+81,240,57,175);}
    t(info[0],400,129,96,ink);
  });
}
function shade(obj){
  const g=paint(obj,4.05,2.65,-2.1,.05,(c,t,h)=>{
    c.scale(1,h/800);
    const grad=c.createRadialGradient(400,400,15,400,400,400);
    grad.addColorStop(0,'#48260770');grad.addColorStop(.42,'#60422340');grad.addColorStop(1,'#75461a00');
    c.fillStyle=grad;c.fillRect(0,0,800,800);
  });g.rotation.x=-Math.PI/2;
}
const types={3:['lens','paper','clip'],4:['paper','clip','monitor'],5:['calendar','calendar','clip'],6:['clip','crate','paper'],7:['paper','camera','clip'],8:['timer','timer','report']};
export async function mount(day,story){
  const c=document.createElement('canvas');
  const gl=c.getContext('webgl2',{alpha:true,antialias:true});
  if(!gl)return;
  await document.fonts.load('750 60px Pretendard');
  const renderer=new T.WebGLRenderer({canvas:c,context:gl,antialias:true,alpha:true});
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
  renderer.setClearColor(0,0);
  const stage=new T.Scene(),cam=new T.OrthographicCamera(-5.48,5.48,2.775,-2.775,.1,70);
  cam.position.set(0,4.1,18);cam.lookAt(0,0,0);
  const key=new T.DirectionalLight('#fff5eb',2.05);key.position.set(-5,8,7);key.castShadow=true;
  Object.assign(key.shadow.camera,{left:-7,right:7,top:5,bottom:-5,near:.2,far:26});
  key.shadow.mapSize.set(1024,1024);key.shadow.bias=-.0003;key.shadow.normalBias=.018;
  stage.add(key,new T.HemisphereLight('#fffcf5','#ffeada',1.94));
  const items=types[day].map((kind,i)=>{
    const root=group(stage,(i-1)*3.48,i===1?.2:-.15,i===1?-.45:.15);
    shade(root);
    const node=group(root);
    if(kind==='crate')shipment(node,story[i],i);
    else if(kind==='monitor')monitor(node,story[i],i);
    else if(kind==='camera')cameraProp(node,story[i]);
    else if(kind==='timer')timer(node,story[i],i);
    else paper(node,story[i],i,kind);
    return node;
  });
  let target,raf,amount=[0,0,0];
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  function render(){
    items.forEach((o,i)=>{
      const f=amount[i];
      o.rotation.y=[.27,-.10,-.27][i]*(1-f);
      o.rotation.z=[.056,.01,-.06][i]*(1-f);
      o.rotation.x=-.105;
      o.position.y=.22*f;
      o.scale.setScalar(.97+f*.111);
    });
    renderer.render(stage,cam);
  }
  function pick(index,instant=false){
    cancelAnimationFrame(raf);
    const from=[...amount],begin=performance.now();
    function draw(t){
      const k=instant||motion.matches?1:1-(1-Math.min(1,Math.max(0,t-begin)/440))**4;
      amount=from.map((f,i)=>f+((index===-1?0:i===index?1:-.45)-f)*k);
      render();
      if(k<1)raf=requestAnimationFrame(draw);
    }
    draw(begin);
  }
  function fit(){
    if(!target?.clientWidth)return;
    const w=Math.min(2000,Math.ceil(target.clientWidth*Math.max(2,devicePixelRatio)));
    renderer.setSize(w,Math.round(w*810/1600),false);render();
  }
  const observer=new ResizeObserver(fit);
  function place(){
    const owner=document.querySelector('#deck:not([hidden]) .lesson-model,#guide:not([hidden]) .lesson-model');
    const next=owner?.querySelector('.model-scene');
    if(target===next)return;
    cancelAnimationFrame(raf);observer.disconnect();target?.classList.remove('ready');
    target=next;
    if(!target)return;
    target.append(c);observer.observe(target);fit();pick(Number(owner.dataset.selected??-1),true);
    target.classList.add('ready');
  }
  c.addEventListener('webglcontextlost',ev=>{ev.preventDefault();target?.classList.remove('ready')});
  c.addEventListener('webglcontextrestored',()=>{fit();target?.classList.add('ready')});
  document.addEventListener('select-part',e=>pick(e.detail));
  window.addEventListener('hashchange',place);
  place();
}
