// Three.js r169, served locally so the demonstration also works on the classroom LAN.
import * as T from '../assets/day2/vendor/three.module.min.js';

function paperTexture(w, h, paint) {
  const c=document.createElement('canvas');
  c.width=w; c.height=h;
  const ctx=c.getContext('2d');
  ctx.textBaseline='middle';
  paint(ctx);
  const tex=new T.CanvasTexture(c);
  tex.colorSpace=T.SRGBColorSpace;
  tex.anisotropy=4;
  return new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false});
}
function text(ctx,str,x,y,size,color,weight=700) {
  ctx.fillStyle=color; ctx.font=weight+' '+size+'px Pretendard, "Malgun Gothic", sans-serif';
  ctx.fillText(str,x,y);
}
function sheetInk(i) {
  return paperTexture(768,1040,c=>{
    const hue=['#365971','#9b3831','#2369a0'][i];
    c.fillStyle='#fffefa';c.fillRect(0,0,768,1040);
    c.fillStyle=hue; c.fillRect(50,55,117,116);
    text(c,['CSV','MD','한'][i],i===1?63:60,117,i===2?82:45,'white',850);
    text(c,['견적 A','업무 지침','임차 품의서'][i],194,117,i===2?76:86,'#28231e',800);
    c.fillStyle=hue;c.fillRect(53,211,662,9);
    if(i===1){
      ['입력자료 확인','운반비 검산','사본으로 저장'].forEach((v,k)=>{
        const y=296+k*107;
        c.lineWidth=5;c.strokeStyle='#90695e';c.strokeRect(60,y-28,51,52);
        c.beginPath();c.moveTo(61,y-11);c.lineTo(86,y+8);c.lineTo(124,y-35);c.lineWidth=10;c.strokeStyle=hue;c.stroke();
        text(c,v,155,y,53,'#393534',620);
      });
    }else{
      const rows=i===0?[['장비','지게차  2대'],['임차료','800,000'],['운반비','100,000']]:[['현장','가람항'],['수량','2대'],['합계','900,000원']];
      rows.forEach(([label,value],k)=>{
        const y=254+k*102;
        c.fillStyle='#e5edf1';c.fillRect(52,y,200,100);
        c.fillStyle='#cbd5d9';c.fillRect(52,y+98,660,4);
        text(c,label,73,y+54,48,hue); text(c,value,290,y+53,51,'#302f2d',670);
      });
    }
    for(let j=0;j<5;j++){c.fillStyle='#e5e1d9';c.fillRect(56,645+60*j,j===4?440:650,15);}
  });
}
function plane(parent,material,w,h,x,y,z){
  const obj=new T.Mesh(new T.PlaneGeometry(w,h),material);
  obj.position.set(x,y,z);
  parent.add(obj);
  return obj;
}
function plate(parent,shape,color,thickness,bevel=.035) {
  const geometry=new T.ExtrudeGeometry(shape,{depth:thickness,bevelThickness:bevel,bevelSize:bevel,bevelSegments:5,curveSegments:12});
  const obj=new T.Mesh(geometry,new T.MeshStandardMaterial({color,roughness:.79}));
  obj.castShadow=obj.receiveShadow=true;
  parent.add(obj); return obj;
}
function rect(w,h,r){
  const s=new T.Shape(),x=w*.5,y=h*.5;
  s.moveTo(-x+r,-y);s.lineTo(x-r,-y);s.quadraticCurveTo(x,-y,x,-y+r);
  s.lineTo(x,y-r);s.quadraticCurveTo(x,y,x-r,y);s.lineTo(-x+r,y);
  s.quadraticCurveTo(-x,y,-x,y-r);s.lineTo(-x,-y+r);s.quadraticCurveTo(-x,-y,-x+r,-y);
  return s;
}
function frontInk(){
  return paperTexture(1536,590,c=>{
    const grad=c.createLinearGradient(20,10,180,600);
    grad.addColorStop(0,'#ffda8b');grad.addColorStop(.14,'#f9c16d');grad.addColorStop(.9,'#e4a04a');grad.addColorStop(1,'#cd8936');
    c.beginPath();c.roundRect(0,0,1536,590,42);c.fillStyle=grad;c.fill();
    // The card-stock grain is deterministic so the printed fallback matches the live object.
    let seed=321;
    const rand=()=>((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/4294967296;
    for(let i=0;i<90000;i++){c.fillStyle=rand()>.4?'#77401618':'#fffdf630';c.fillRect(rand()*1536,rand()*590,rand()*4,1.4);}
    c.strokeStyle='#ae713744'; c.lineWidth=3;
    for(let j=0;j<2;j++){c.beginPath();c.moveTo(52,517+j*16);c.lineTo(1484,517+j*16);c.stroke();}
    c.shadowColor='#61360555';c.shadowBlur=12;c.shadowOffsetY=8;
    c.fillStyle='#fff5da';c.fillRect(100,106,829,277);
    c.shadowBlur=0;c.shadowColor='transparent';
    c.fillStyle='#843429';c.fillRect(98,106,155,277);
    text(c,'02',122,243,92,'#fff8e8',800);
    text(c,'장비 임차',302,206,111,'#382d20',750);
    text(c,'견적 검토  /  품의서 작성',308,313,49,'#735532',570);
    c.fillStyle='#563816';
    for(let i=0;i<32;i++)c.fillRect(1164+i*8,346,2+Math.floor(rand()*6),99);
    text(c,'HC   02    001',1162,475,39,'#503617');
  });
}
function shade() {
  return paperTexture(512,256,c=>{
    c.scale(1,.5);
    const g=c.createRadialGradient(256,256,0,256,256,252);
    g.addColorStop(0,'#57290888');g.addColorStop(.6,'#63351442');g.addColorStop(1,'#75461a00');
    c.fillStyle=g;c.fillRect(0,0,512,512);
  });
}

export async function mount(){
  const canvas=document.createElement('canvas');
  const context=canvas.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true});
  if(!context) return;
  await document.fonts.load('700 60px Pretendard');
  const renderer=new T.WebGLRenderer({canvas,context,antialias:true,alpha:true});
  renderer.setClearColor(0,0);
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
  const scene=new T.Scene();
  const camera=new T.OrthographicCamera(-4.8,4.8,2.7,-2.7,.1,60);
  camera.position.set(.2,2.4,14);camera.lookAt(0,0,0);
  const key=new T.DirectionalLight('#fff9ed',2.18);
  key.position.set(-4,7,6);key.castShadow=true;
  Object.assign(key.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:1,far:24});
  key.shadow.mapSize.set(1024,1024);key.shadow.bias=-.00025;key.shadow.normalBias=.012;
  scene.add(key,new T.HemisphereLight('#fff8ea','#f4e3db',1.9));
  const group=new T.Group();scene.add(group);
  group.rotation.y=-.19;
  const shadow=plane(scene,shade(),8.4,1.06,.16,-2.17,0);
  shadow.renderOrder=-1;
  const back=new T.Shape();
  back.moveTo(-3,-1.99);back.lineTo(-3,.62);back.quadraticCurveTo(-3,.8,-2.82,.8);
  back.lineTo(-1.1,.8);back.bezierCurveTo(-.8,.8,-.8,.44,-.52,.44);
  back.lineTo(2.85,.44);back.quadraticCurveTo(3,.44,3,.27);back.lineTo(3,-1.99);back.closePath();
  plate(group,back,'#c5843e',.1).position.z=-.64;
  const spine=plate(group,rect(6,.56,.12),'#c28b3f',.72);
  spine.position.set(0,-1.76,-.6);
  const documents=[0,1,2].map(i=>{
    const doc=new T.Group();group.add(doc);
    plate(doc,rect(2.37,3.22,.064),'#ebdfcc',.045,.018);
    const planeInk=plane(doc,sheetInk(i),2.34,3.17,0,0,.068);
    planeInk.material.transparent=false;planeInk.material.depthWrite=true;
    const clip=new T.CatmullRomCurve3([[-.72,1.30,.095],[-.72,1.58,.1],[-.72,1.66,.04],[-.72,1.61,-.04],[-.72,1.34,-.06]].map(v=>new T.Vector3(...v)));
    const metal=new T.Mesh(new T.TubeGeometry(clip,32,.024,10,false),new T.MeshStandardMaterial({color:'#a28c73',metalness:.28,roughness:.35}));
    metal.position.x=1.58;metal.castShadow=true;
    doc.add(metal);
    return doc;
  });
  const front=new T.Group();group.add(front);
  front.position.set(0,-1.03,.57);front.rotation.x=.24;
  plate(front,rect(6,2.3,.15),'#e6a351',.065);
  const panel=plane(front,frontInk(),6,2.30,0,0,.104);
  panel.material.transparent=false;panel.material.depthWrite=true;panel.material.alphaTest=.55;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const defaults=[[-2.35,.34,-.06,.24],[0,.64,.1,.02],[2.35,.23,-.13,-.225]];
  const pose=defaults.map(v=>[...v]);
  let frame,active;
  function render(){
    documents.forEach((m,i)=>{
      const [x,y,z,a]=pose[i];m.position.set(x,y,z);m.rotation.z=a;
    });
    renderer.render(scene,camera);
  }
  function select(idx,snap=false){
    const start=performance.now();
    const from=pose.map(a=>a.slice());
    const to=defaults.map((p,i)=>idx===-1?p:i===idx?[p[0]*.89,.76,.27,p[3]*.56]:[p[0]*.95,-.21,p[2],p[3]*.7]);
    cancelAnimationFrame(frame);
    function step(now) {
      const t=snap||reduced.matches?1:Math.min(1,(now-start)/530);
      const k=1-(1-t)**4;
      pose.forEach((p,i)=>p.forEach((_,j)=>p[j]=from[i][j]+(to[i][j]-from[i][j])*k));
      render();
      if(t<1) frame=requestAnimationFrame(step);
    }
    step(start);
  }
  function fit(){
    if(!active?.isConnected || !active.clientWidth) return;
    const width=Math.min(1800,Math.ceil(active.clientWidth*Math.max(devicePixelRatio,1.6)));
    renderer.setSize(width,Math.round(width*9/16),false);
    render();
  }
  const observer=new ResizeObserver(fit);
  function place(){
    const card=document.querySelector('#deck:not([hidden]) .folder-demo, #guide:not([hidden]) .folder-demo');
    const next=card?.querySelector('.folder-art');
    if(next===active)return;
    observer.disconnect();cancelAnimationFrame(frame);
    active?.classList.remove('ready');
    active=next;
    if(!active)return;
    active.append(canvas);observer.observe(active);fit();
    select(Number(card.dataset.page??-1),true);
    active.classList.add('ready');
  }
  canvas.addEventListener('webglcontextlost',()=>active?.classList.remove('ready'));
  canvas.addEventListener('webglcontextrestored',()=>{fit();active?.classList.add('ready');});
  document.addEventListener('folder-select',e=>select(e.detail));
  window.addEventListener('hashchange',place);
  place();
}
