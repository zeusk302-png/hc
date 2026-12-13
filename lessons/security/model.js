async function run(){
 const canvas=document.createElement('canvas');
 canvas.setAttribute('aria-hidden','true');
 const gl=canvas.getContext('webgl2',{antialias:true,alpha:true});
 if(!gl)return;
 const T=await import('../../assets/day2/vendor/three.module.min.js');
 await document.fonts.load('700 38px Pretendard');
 const renderer=new T.WebGLRenderer({canvas,context:gl,antialias:true,alpha:true});
 renderer.setClearColor(0xffffff,0);
 const world=new T.Scene(),camera=new T.OrthographicCamera(-14,14,2.78,-2.78,.1,80);
 camera.position.set(0,11,32);camera.lookAt(0,1.59,0);
 const key=new T.DirectionalLight('#fff9ee',2.2);key.position.set(-5,9,8);
 const rim=new T.DirectionalLight('#f2f5ff',1.4);rim.position.set(2,4,-6);
 world.add(key,rim,new T.HemisphereLight('#fffefd','#ebdcca',1.76));
 const ink='#25384e',blue='#375c7f',red='#8d3928',gold='#dfa15c',snow='#fffaf1';
 const geometries=new Map(),mats=new Map();
 function rounded(w,h,d,r){
   const k=[w,h,d,r].join('/');
   if(geometries.has(k))return geometries.get(k);
   const b=Math.min(d*.32,w*.056,h*.07,r*.38);
   const x=w/2-b,y=h/2-b,q=Math.max(.001,Math.min(r-b,x,y)),p=new T.Shape();
   p.moveTo(-x+q,-y);p.lineTo(x-q,-y);p.quadraticCurveTo(x,-y,x,-y+q);p.lineTo(x,y-q);p.quadraticCurveTo(x,y,x-q,y);p.lineTo(-x+q,y);p.quadraticCurveTo(-x,y,-x,y-q);p.lineTo(-x,-y+q);p.quadraticCurveTo(-x,-y,-x+q,-y);
   const geo=new T.ExtrudeGeometry(p,{depth:d-2*b,bevelThickness:b,bevelSize:b,bevelSegments:4,curveSegments:8});
   geo.translate(0,0,-(d-2*b)/2);geometries.set(k,geo);return geo;
 }
 function mat(c){
  if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.62,metalness:.09}));
  return mats.get(c);
 }
 function put(root,obj,x,y,z){root.add(obj);obj.position.set(x,y,z);return obj}
 function block(root,w,h,d,x,y,z,color,r=.07){
  return put(root,new T.Mesh(rounded(w,h,d,r),mat(color)),x,y,z);
 }
 function ctxTexture(w,h,paint){
  const c=document.createElement('canvas');c.width=w;c.height=h;
  const ctx=c.getContext('2d');ctx.textBaseline='middle';paint(ctx);
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;
  return new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false});
 }
 function words(c,t,x,y,sz,color=ink,b=750,align='left'){
  c.font=b+' '+sz+'px Pretendard,"Malgun Gothic", sans-serif';c.fillStyle=color;c.textAlign=align;c.fillText(t,x,y);
 }
 function face(root,w,h,x,y,z,paint){const ratio=300;return put(root,new T.Mesh(new T.PlaneGeometry(w,h),ctxTexture(Math.round(w*ratio),Math.round(h*ratio),paint)),x,y,z)}
 function tag(root,w,h,x,y,z,txt,bg,fg,fs){return face(root,w,h,x,y,z,c=>{c.fillStyle=bg;c.fillRect(0,0,w*300,h*300);words(c,txt,w*150,h*153,fs,fg,720,'center')})}
 function piece(root,x,y,z){return put(root,new T.Group(),x,y,z)}
 const shadow=ctxTexture(480,260,c=>{
   c.scale(1,.54);const g=c.createRadialGradient(240,240,15,240,240,239);
   g.addColorStop(0,'#4e322f66');g.addColorStop(.56,'#542f2235');g.addColorStop(1,'#62432700');
   c.fillStyle=g;c.fillRect(0,0,480,480);
 });
 function platform(){
   const root=new T.Group();
   put(root,new T.Mesh(new T.PlaneGeometry(6.8,1.27),shadow),.1,-.07,.03);
   const group=piece(root,0,0,0);
   block(group,4.25,2.65,.18,0,.07,0,'#b8afa3',.35).rotation.x=-Math.PI/2;
   block(group,4.23,2.63,.19,0,.20,0,'#ece6d9',.33).rotation.x=-Math.PI/2;
   const m=put(root,new T.Mesh(new T.PlaneGeometry(5,.85),shadow),0,.31,.15);
   m.scale.x=.96;
   return [root,group];
 }
 function sheet(root,header,lines,accent=blue,x=0,y=2,z=0){
   const g=piece(root,x,y,z);
   block(g,2.22,2.94,.07,0,0,0,snow,.055);
   face(g,2.13,2.84,0,0,.042,c=>{
    c.fillStyle=accent;c.fillRect(26,28,585,13);words(c,header,35,121,77,accent);
    lines.forEach((t,i)=>{c.fillStyle=i%2?'#efe8db':'#e5eaec';c.fillRect(30,202+146*i,580,132);words(c,t,52,269+146*i,51,ink,625)});
    c.fillStyle=accent;c.fillRect(30,789,580,5);
   });
   return g;
 }
 function folder(g,kind){
   const rules=kind==='rules',raw=kind==='original';
   const tone=raw?'#976b56':rules?'#47769c':'#e0a250';
   block(g,3.35,2.4,.11,0,1.55,-.47,tone,.14);
   block(g,1.46,.52,.10,-.91,2.86,-.47,tone,.09);
   block(g,2.54,2.86,.1,.24,1.92,-.24,'#e8e0d6',.08).rotation.z=-.12;
   const page=sheet(g,rules?'CLAUDE.md':raw?'원본 견적서':'견적 A',rules?['운반비 확인','누락 시 보류','사본 저장']:raw?['거래처 정보','원본 보관']:['임차료  80만 원','운반비  10만 원','수량  2대'],rules?red:ink,-.08,2.16,0);
   page.rotation.z=.07;
   const lid=piece(g,0,1.24,.48);lid.rotation.x=.24;
   block(lid,3.55,1.82,.15,0,0,0,tone,.14);
   tag(lid,2.13,.65,-.36,.11,.085,raw?'원본 보관':rules?'내 업무':'연습 사본','#fffaee',raw?red:ink,108);
   for(let i=0;i<9;i++)block(lid,.014+.01*(i%3),.33,.018,1.06+i*.05,-.29,.087,'#4d392a',.006);
   block(lid,3.16,.025,.02,0,-.64,.081,raw?'#6c4941':rules?'#305575':'#bb8138',.008);
 }
 function laptop(g,local){
   const base=piece(g,0,.43,.09);
   block(base,3.79,2.29,.18,0,0,0,'#8a99a6',.15).rotation.x=-Math.PI/2;
   face(base,3.65,2.13,0,.104,0,c=>{
    c.fillStyle='#c1c9cf';c.fillRect(0,0,1095,639);c.fillStyle='#233242';
    for(let r=0;r<5;r++)for(let i=0;i<14;i++)c.fillRect(45+i*72,30+r*71,62,59);
    c.fillStyle='#8796a3';c.fillRect(345,410,400,193);c.fillStyle='#bcc6ce';c.fillRect(349,414,392,185);
   }).rotation.x=-Math.PI/2;
   const monitor=piece(g,0,1.83,-.91);monitor.rotation.x=-.12;
   block(monitor,3.82,2.68,.19,0,0,0,ink,.14);
   face(monitor,3.58,2.39,0,0,.101,c=>{
    c.fillStyle='#fffaf0';c.fillRect(0,0,1074,717);
    c.fillStyle='#ebe5d9';c.fillRect(0,0,1074,91);
    [red,gold,blue].forEach((s,i)=>{c.fillStyle=s;c.beginPath();c.arc(48+i*52,46,14,0,6.29);c.fill()});
    words(c,local?'Python':'Claude Code',55,219,122,ink);
    words(c,local?'업무실행.bat':'Local  /  내 PC',58,361,82,local?blue:red);
    c.fillStyle=local?blue:'#dec9b7';c.fillRect(56,463,957,6);
    words(c,local?'800,000 + 100,000':'장비 임차 검토',60,569,78,ink,650);
   });
 }
 function server(g){
   for(let t=0;t<2;t++){
    const r=piece(g,t===0?-.79:.79,0,t===0?.1:-.16);
    block(r,1.46,3.07,1.44,0,1.92,0,ink,.14);
    for(let i=0;i<5;i++){
      const y=.82+i*.5;block(r,1.29,.42,.09,0,y,.74,'#46637d',.05);
      for(let k=0;k<6;k++)block(r,.06,.21,.05,-.5+k*.116,y,.795,'#22364c',.018);
      for(let k=0;k<2;k++)block(r,.097,.097,.05,.33+k*.14,y,.795,(k+i+t)%3===0?'#ffb463':'#c3edff',.038);
    }
    block(r,1.2,.056,.06,0,3.22,.725,t===0?'#f09266':'#b9dbec',.018);
   }
 }
 function badge(g,small=false){
   [[small?'동료 A':'Admin',-.94,-.09,-.16,blue],[small?'동료 B':'Owner',.94,.09,.17,red]].forEach(([title,x,z,a,color],i)=>{
     const r=piece(g,x,i===0?2.05:1.76,z);r.rotation.z=i===0?.085:-.09;r.scale.setScalar(.88);
     block(r,1.96,2.67,.18,0,0,0,snow,.16);
     block(r,1.96,.65,.21,0,.96,0,color,.1);
     block(r,.57,.31,.23,0,1.35,0,'#8a9094');
     face(r,1.82,1.75,0,-.325,.098,c=>{
      c.fillStyle=color;c.beginPath();c.arc(274,107,95,0,6.29);c.fill();c.beginPath();c.ellipse(274,327,171,109,0,Math.PI,Math.PI*2);c.fill();
      words(c,title,272,439,115,ink,750,'center');
     });
   });
 }
 function papers(g,kind){
   const local=kind==='csv',rules=kind==='policy';
   block(g,2.55,3.22,.21,0,1.99,-.13,rules?red:blue,.15);
   const s=sheet(g,rules?'모델 학습':local?'검산 결과':'임차 품의서',rules?['Team 기본값','학습 제외','예외 확인']:['수량         2대','합계   90만 원',local?'결과 CSV':'사본  HWPX'],rules?red:blue,0,1.99,.046);
   block(s,.82,.25,.16,0,1.43,0,'#b4b7b4');
 }
 function db(g){
   for(let i=0;i<3;i++){
    put(g,new T.Mesh(new T.CylinderGeometry(1.25,1.25,.75,60),mat(['#375c7f','#537b98','#7996ad'][i])),0,.77+i*.86,0);
    put(g,new T.Mesh(new T.CylinderGeometry(1.25,1.25,.07,60),mat('#adc4d4')),0,1.14+i*.86,0);
    block(g,.76,.09,.13,.18,.75+i*.86,1.17,snow,.025);
   }
 }
 function external(g){
   const r=piece(g,0,1.81,0);
   block(r,3.22,2.82,.35,0,0,0,'#707d8b',.16);
   face(r,3,2.55,0,0,.19,c=>{
     c.fillStyle='#fffaf4';c.fillRect(0,0,900,765);c.fillStyle=blue;c.fillRect(0,0,900,160);
     words(c,'외부 업무 도구',48,83,97,'#fff6e6');
     ['문서 조회','파일 수정'].forEach((t,i)=>{
       c.fillStyle=i===0?blue:red;c.fillRect(53,235+i*245,151,151);
       words(c,i===0?'R':'W',127,310+i*245,94,'#fffaf4',700,'center');words(c,t,260,310+i*245,94,ink);
     });
   });
 }
 const cache=new Map();
 function make(kind){
   if(!cache.has(kind)){
    const [node,group]=platform();
    if(kind==='roles'||kind==='peers')badge(group,kind==='peers');
    if(kind==='pc'||kind==='python')laptop(group,kind==='python');
    if(kind==='cloud')server(group);
    if(['rules','original','folder'].includes(kind))folder(group,kind);
    if(['result','csv','policy'].includes(kind))papers(group,kind);
    if(kind==='history')db(group);
    if(kind==='external')external(group);
    cache.set(kind,node);world.add(node);
   }
   return cache.get(kind);
 }
 const runner=new T.Group();world.add(runner);
 block(runner,.67,.49,.08,0,0,0,'#87382a',.055);
 block(runner,.55,.38,.05,0,0,.064,'#fffaf0',.05);
 for(let i=0;i<2;i++)block(runner,.37-i*.11,.047,.036,-.055*i,.08-.14*i,.097,ink,.015);
 let current,frame=0,spread=8;
 const render=()=>renderer.render(world,camera);
 function layout(){
   if(!current || !scene.clientWidth || !scene.clientHeight)return;
   const w=scene.clientWidth,h=scene.clientHeight,ratio=w/h,dpr=Math.min(2,Math.max(devicePixelRatio,1.35));
   renderer.setSize(Math.round(w*dpr),Math.round(h*dpr),false);
   const half=Math.max(2.65,8.45/ratio);
   camera.top=half;camera.bottom=-half;camera.left=-half*ratio;camera.right=half*ratio;camera.updateProjectionMatrix();spread=2*half*ratio/3;
   cache.forEach(obj=>obj.visible=false);
   current.nodes.forEach(([kind],i)=>{
     const m=make(kind);
     m.visible=true;m.position.x=(i-1)*spread;
     m.children[1].rotation.y=[.24,-.21,-.29][i];
   });
   render();
 }
 function play(){
   cancelAnimationFrame(frame);runner.visible=false;layout();
   if(motion.matches||!current.flows.length)return;
   const t0=performance.now();
   runner.children[0].material=mat(current.local?blue:red);
   const animate=t=>{
     const clock=Math.max(0,t-t0)/1450,idx=Math.floor(clock);
     if(idx>=current.flows.length){runner.visible=false;render();return}
     const u=Math.max(0,Math.min((clock-idx)*1.2,1));
     const [a,b]=current.flows[idx],sign=Math.sign(b-a);
     const f=(1-Math.cos(Math.PI*u))/2;
     runner.visible=u>0&&u<1;
     runner.scale.setScalar(Math.min(1,u*6,(1-u)*6)*1.45);
     runner.position.set((a-1)*spread+sign*(spread*.235+f*spread*.53),.62+.37*Math.sin(Math.PI*f),.28);
     runner.rotation.z=sign*(.18-.36*f);
     render();frame=requestAnimationFrame(animate);
   };frame=requestAnimationFrame(animate);
 }
 scene.prepend(canvas);
 new ResizeObserver(layout).observe(scene);
 window.drawStage=s=>{current=s;play();};
 canvas.addEventListener('webglcontextlost',()=>{cancelAnimationFrame(frame);scene.classList.remove('ready');$('.replay').hidden=true;});
 canvas.addEventListener('webglcontextrestored',()=>{scene.classList.add('ready');renderScene();});
 scene.classList.add('ready');renderScene();

}
if(location.protocol!=='file:') run().catch(()=>{scene.classList.remove('ready');$('.replay').hidden=true});
