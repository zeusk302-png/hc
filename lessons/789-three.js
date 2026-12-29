/* 견적 검토 실습. 같은 모형의 면과 카메라를 Three.js와 평면 대체 화면이 공유한다. */
(function () {
  'use strict';
  const PI = Math.PI;
  const ink='#25454b', sea='#1c766c', mint='#66af98', ivory='#fff4d7';
  const gold='#ecaa42', brick='#cb5b35', brass='#a55a22', silver='#d7e3d9', dark='#294047';
  const tint=['#cb613a','#20816e','#557b9c'];
  const data = {
    7: {
      group:'업체 선택', scene:'새솔부두의 크레인과 자재. A·B·C사의 납기와 총액을 비교합니다.',
      tabs:['A사','B사','C사'],
      values:[
        ['A사　180만 원 · 6일','8만 원 × 20개 + 운송비 20만 원','납기 초과','예산 이내입니다. 허용 납기 4일보다 이틀 늦습니다.'],
        ['B사　230만 원 · 3일','10만 원 × 20개 + 운송비 30만 원','조건 충족','예산 250만 원에서 20만 원이 남고, 납기도 하루 여유가 있습니다.'],
        ['C사　총액 미정 · 4일','9만 원 × 20개 + 운송비 미정','운송비 확인','예산에서 물품값을 뺀 70만 원 이내인지 물어보세요.']
      ]
    },
    8: {
      group:'요청 변경',scene:'접수한 견적을 비용과 납기 담당이 따로 확인합니다. 검산을 통과한 후보만 사람에게 전달합니다.',
      tabs:['첫 견적','수량 변경','운임 회신','납기 단축'],
      values:[
        ['20개 · 4일 이내','예산 250만 원　/　C사 운임 미정','조건부 비교','B사는 230만 원에 3일입니다. C사 운임 확인 전에는 최저가를 확정할 수 없습니다.'],
        ['25개 · 4일 이내','예산 250만 원　/　C사 운임 미정','보완 요청','A사는 늦고 B사는 280만 원입니다. C사에 운임이 25만 원 이하인지 묻습니다.'],
        ['25개 · 4일 이내','예산 250만 원　/　C사 운임 20만 원','검토 초안','C사는 225만 원에 운임을 더하면 245만 원입니다. 납기는 4일로 한도와 같습니다.'],
        ['25개 · 3일 이내','예산 250만 원　/　C사 운임 20만 원','보완 요청','C사는 하루 늦습니다. 3일인 B사는 예산을 30만 원 초과합니다.']
      ]
    },
    9: {
      group:'동료 시험 선택',scene:'은빛부두에서 10개를 주문합니다. 각 업체 물품액과 운송비를 쌓은 높이를 예산선 110만 원과 비교합니다.',
      tabs:['미기재','0원','한도','음수','충돌'],
      values:[
        ['C사 운임 미기재','예산 110만 원 · 납기 4일','보완 요청','물품값 90만 원 외에 운임이 20만 원 이내인지 확인합니다.'],
        ['C사 운임 0원','예산 110만 원 · 납기 4일','조건 충족','0원으로 명시되어 총액은 90만 원입니다. 4일 납기도 충족합니다.'],
        ['C사 운임 20만 원','예산 110만 원 · 납기 4일','조건 충족','총액은 110만 원, 납기는 4일입니다. 한도와 같아도 통과합니다.'],
        ['C사 운임 −2만 원','예산 110만 원 · 납기 4일','검토 중단','음수를 할인으로 간주하지 말고 C08 원문을 다시 요청합니다.'],
        ['C사 운임 20만 원과 28만 원','예산 110만 원 · 납기 4일','검토 중단','C09 한 번호에 서로 다른 금액이 있습니다. 유효한 견적부터 확인합니다.']
      ]
    }
  };
  const clamp=(n,a,b)=>Math.min(Math.max(a,n),b);
  const delta=(a,b)=>a.map((n,i)=>n-b[i]);
  const plus=(a,b)=>a.map((n,i)=>n+b[i]);
  const mul=(a,n)=>a.map(x=>x*n);
  const unit=a=>mul(a,1/Math.hypot(...a));
  const dot=(u,v)=>u[0]*v[0]+u[1]*v[1]+u[2]*v[2];
  const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
  const mix=(a,b,t)=>plus(mul(a,1-t),mul(b,t));
  const fill=(hex,f)=>[1,3,5].map(start=>Math.min(255,Math.round(parseInt(hex.slice(start,start+2),16)*f)));
  const light=unit([-.55,1,.45]);

  // Orthographic cutaway models. Bake the face tones once so the offline renderer
  // matches the colours and the WebGL renderer can draw the diorama in one pass.
  function model(){
    const faces=[],labels=[],tracks=[];
    function face(p,c){
      const n=unit(cross(delta(p[1],p[0]),delta(p[2],p[0])));
      const rgb=fill(c,.76+.32*dot(n,light)+.07*n[1]);
      faces.push({p,n,rgb});
    }
    function prism(a,b,c){
      face(a.slice().reverse(),c);face(b,c);
      a.forEach((p,i)=>{
        const j=(i+1)%a.length;
        face([p,a[j],b[j],b[i]],c);
      });
    }
    function box(x,y,z,w,h,d,c,corner=0){
      const r=Math.min(corner,w/2-.001,d/2-.001),u=w/2,v=d/2;
      const rect=r>0?[[-u+r,v],[u-r,v],[u,v-r],[u,-v+r],[u-r,-v],[-u+r,-v],[-u,-v+r],[-u,v-r]]:[[-u,v],[u,v],[u,-v],[-u,-v]];
      const rim=q=>rect.map(([i,j])=>[x+i,q,z+j]);
      prism(rim(y-h/2),rim(y+h/2),c);
    }
    function rod(a,b,r,c,segments=8,end=r){
      const axis=unit(delta(b,a));
      const u=unit(cross(axis,Math.abs(axis[1])>.9?[0,0,1]:[0,1,0])),v=cross(axis,u);
      const rim=(pt,radius)=>Array.from({length:segments},(_,i)=>{
        const t=i*PI*2/segments;
        return plus(pt,plus(mul(u,Math.cos(t)*radius),mul(v,Math.sin(t)*radius)));
      });
      prism(rim(a,r),rim(b,end),c);
    }
    function label(p,name,tone=''){labels.push({p,name,tone});}
    return {faces,labels,tracks,box,rod,label};
  }

  function port(k){
    const m=model(),{box,rod,label}=m;
    // Deep water, floating marks, concrete pier, painted edges and fenders.
    box(0,-.42,0,13,.6,4.8,'#39767a',.35);
    box(0,-.12,0,13,.12,4.8,'#7dbdb5',.35);
    for(let i=0;i<24;i++){
      const x=-6+12*((i*7)%25)/25,z=.56+(i%6)*.29;
      box(x,-.046,z,.28+(i%3)*.14,.012,.045,i%2?'#cceae0':'#a4d7ce');
    }
    // Paint large surfaces behind their details in the 2D fallback.
    for(const face of m.faces)face.layer=-20;
    box(0,.1,-1,12.95,.5,2.75,'#819797',.22);
    box(0,.39,-1,12.95,.16,2.75,'#dccbb0',.22);
    box(0,.485,.18,12.53,.035,.11,ivory);
    for(const face of m.faces)if(!face.layer)face.layer=-10;
    for(let i=0;i<15;i++){
      const x=-6+.84*i;
      box(x,.3,.39,.34,.22,.08,i%2?dark:gold);
      if(i%2)box(x,.04,.43,.21,.48,.18,dark);
    }
    function cargo(x,y,z,w,c){
      box(x,y+.365,z,w,.73,.93,c,.035);
      for(let i=1;i<w*5;i++)box(x-w*.5+i/5,y+.36,z+.475,.042,.57,.036,c);
      for(let side of [-1,1]) {
        box(x+side*(w*.5-.045),y+.36,z+.477,.065,.68,.033,ivory);
        box(x+side*w*.5,y+.36,z,.035,.57,.055,silver);
      }
      box(x-w*.28,y+.49,z+.5,w*.23,.19,.035,ivory);
    }
    for(let i=0;i<3;i++){
      const x=-.28+i*2.44;
      box(x,.5,-1.05,2.34,.065,1.76,k===i?brass:'#a69986',.08);
      cargo(x,.54,-1.19,2.14,tint[i]);
      if(k===i)box(x,1.295,-1.19,2.2,.065,1.04,gold);
      label([x,1.48,-1.19],['A · 6일','B · 3일','C · 4일'][i],k===i?'active':'');
    }
    // A-frames, trolley, cable stays, safety beacon and suspended load.
    for(const z of [-1.75,-.22]){
      for(const x of [-5.9,-3.81]){
        box(x,.63,z,.58,.31,.53,ink,.07);
        rod([x,.71,z],[-4.88,3.37,z],.13,gold,4);
      }
      rod([-5.42,1.95,z],[-4.36,1.95,z],.085,brass,4);
      box(-4.85,3.45,z,2.17,.22,.28,gold);
    }
    box(-4.88,3.56,-.92,1.25,.17,2.16,brass);
    box(-4.31,3.82,-1.06,4.48,.26,.66,gold);
    rod([-4.95,3.93,-1.06],[-4.95,4.84,-1.06],.12,brass);
    for(const x of [-6.47,-2.28])rod([x,3.95,-1.06],[-4.95,4.78,-1.06],.035,dark);
    box(-4.96,4.88,-1.06,.17,.2,.17,brick);
    box(-6.14,3.52,-1.06,.76,.52,.76,ink);
    box(-5.4,3.2,-.08,.77,.74,.62,ivory);
    box(-5.4,3.3,.24,.58,.32,.028,ink);
    box(-2.66,3.61,-1.04,.65,.22,.64,ink);
    for(const x of [-2.86,-2.46])rod([x,3.56,-1.04],[x,2.69,-1.04],.031,dark);
    for(const x of [-3.37,-1.95])rod([x,2.32,-1.04],[-2.66,2.7,-1.04],.03,ink);
    cargo(-2.66,1.57,-1.04,1.65,tint[k]);
    // Harbour tug in front of the quay.
    box(.1,.12,1.47,6.15,.38,1.38,ink,.58);
    box(.1,.34,1.47,6.18,.14,1.38,brick,.55);
    box(.1,.45,1.47,6.11,.11,1.36,ivory,.55);
    box(-1.86,.91,1.46,1.26,.84,1.05,ivory,.12);
    box(-1.86,1.2,1.46,1.31,.28,1.08,ink,.12);
    box(-1.86,1.4,1.46,1.49,.12,1.22,brick,.09);
    for(let j=-1;j<2;j++)box(-1.86+j*.39,1.2,2,.052,.33,.03,ivory);
    rod([-1.85,1.43,1.43],[-1.85,2.02,1.43],.042,ink);
    box(-1.68,1.93,1.43,.35,.2,.046,gold);
    for(let i=0;i<2;i++)cargo(.01+i*1.82,.52,1.46,1.72,i===1?tint[k]:sea);
    for(const x of [-5.78,5.56]){
      rod([x,-.04,1.57],[x,.25,1.57],.25,brick,10,.12);
      rod([x,.25,1.57],[x,.43,1.57],.115,ivory);
    }
    return m;
  }

  function flow(k){
    const m=model(),{box,rod,label}=m;
    const pass=k===0||k===2;
    const nodes=[[-5.9,0,0],[-2.25,0,-2.35],[-2.25,0,2.35],[1.65,0,0],[5.9,0,0]];
    // Five stations share a transport rail. A blocked check ends the route at the gate.
    const edges=[[0,1],[0,2],[1,3],[2,3],[3,4]];
    edges.forEach(([a,b])=>{
      const u=mix(nodes[a],nodes[b],.24),v=mix(nodes[a],nodes[b],.76),enabled=a!==3||pass;
      rod(u,v,.12,enabled?'#589687':'#b3bdb8');
      rod(plus(u,[0,.09,0]),plus(v,[0,.09,0]),.04,ivory);
    });
    for(const i of [1,2]){
      const pts=[0,i,3,...(pass?[4]:[])].map(n=>plus(nodes[n],[0,.32,0]));
      m.tracks.push(pts);
    }
    nodes.forEach(([x,y,z],i)=>{
      const base=i===3&&!pass?brick:i===4&&!pass?'#8c9b97':sea;
      box(x,-.17,z,2.45,.39,1.81,base,.26);
      box(x,.05,z,2.39,.12,1.78,'#fff3d4',.24);
      box(x,.14,z,2.13,.1,1.55,'#d7dfcc',.2);
    });
    // In tray.
    for(let i=0;i<3;i++){
      box(-5.9,.28+i*.16,-.1*i,1.42,.14,1.03,i===1?gold:ivory,.045);
      box(-5.9,.355+i*.16,-.1*i,.95,.022,.06,sea);
    }
    box(-5.9,.46,.57,1.63,.5,.14,'#cc8532');
    // Calculator, separate from the calendar.
    box(-2.25,.36,-2.35,1.48,.36,1.27,ink,.11);
    box(-2.25,.56,-2.73,1.19,.055,.3,mint);
    for(let x=0;x<4;x++)for(let z=0;z<2;z++)box(-2.7+x*.3,.61,-2.28+z*.31,.22,.115,.21,x===3?gold:ivory,.032);
    box(-2.25,.79,2.38,1.66,1.21,.29,ivory,.1);
    box(-2.25,1.28,2.38,1.68,.32,.31,brick,.084);
    for(let x=0;x<4;x++)for(let y=0;y<2;y++)box(-2.79+x*.36,.53+y*.33,2.54,.23,.2,.05,x===2&&y===1?gold:sea);
    for(const x of [-2.74,-1.76])rod([x,1.29,2.38],[x,1.63,2.38],.081,ink);
    // Hinged barrier. A report, even if produced, is not an order.
    for(const x of [.89,2.41]){
      box(x,.83,0,.32,1.31,.47,ink,.05);
      box(x,1.48,0,.33,.22,.49,pass?mint:brick,.05);
    }
    rod([.89,1.21,.27],pass?[1.35,2.46,.27]:[2.41,1.21,.27],.13,pass?sea:brick,4);
    box(1.65,.29,0,1.16,.16,.92,pass?sea:brick,.12);
    // Reviewing officer and desk.
    rod([5.9,.2,-.17],[5.9,1.04,-.17],.5,pass?sea:'#768c88',12,.37);
    rod([5.9,1.04,-.17],[5.9,1.65,-.17],.395,'#f3bd85',14);
    rod([5.9,1.55,-.17],[5.9,1.78,-.17],.42,ink,14,.33);
    box(5.9,1.55,-.09,.78,.12,.82,ink,.19);
    box(5.9,.48,.38,1.83,.57,.38,brass,.06);
    box(5.9,.8,.42,2.01,.13,.72,gold,.09);
    box(5.9,.89,.42,.91,.045,.58,ivory);
    label([-5.9,1.04,0],'접수');
    label([-2.25,1.08,-2.35],'비용 검토');
    label([-2.25,.26,3.96],'납기 검토');
    label([1.66,pass?2.6:1.79,0],pass?'검산':'보완 요청',pass?'active':'wait');
    label([5.9,2.02,0],'사람 확인',pass?'active':'');
    return m;
  }

  function test(k){
    const m=model(),{box,rod,label}=m;
    // The stack below the gold layer is the merchandise only. Do not turn
    // a missing or conflicting shipping quote into a fictitious zero.
    const scale=.032,limit=110*scale;
    box(0,-.23,0,11.8,.5,3.4,ink,.32);
    box(0,.025,0,11.76,.11,3.36,'#d4e2d8',.31);
    for(const x of [-5.44,5.44]){
      rod([x,.08,-.82],[x,.08+limit,-.82],.059,ink);
      for(let i=1;i<=11;i++)box(x,.08+i*10*scale,-.82,.29,.04,.14,ink);
    }
    box(0,.08+limit,-.82,11.07,.074,.075,brick);
    label([-5.27,.41+limit,-.82],'110만','wait');
    const tags=['90만','115만',['90만 + ?','90만','110만','음수 입력','금액 충돌'][k]];
    [75,95,90].forEach((cost,i)=>{
      const x=(i-1)*3.48, fee=[15,20,[null,0,20,null,null][k]][i];
      // A stack of grouped material costs with a separate freight component.
      for(let j=0;j<cost;j+=20){
        const h=Math.min(20,cost-j)*scale;
        box(x,.08+j*scale+h*.5,0,2.12,h-.018,1.64,i===2?sea:'#668e90',.09);
        for(const s of [-1,1])box(x+s*.78,.08+j*scale+h*.5,.825,.09,h-.018,.03,i===2?mint:'#a3c2bc');
      }
      if(fee>0)box(x,.08+(cost+fee*.5)*scale,0,2.12,fee*scale,1.64,gold,.09);
      if(fee===null){
        for(let j=0;j<6;j++)box(x-.91+j*.365,.155+cost*scale,.75,.225,.122,.09,brick);
      }
      const totalHeight=.08+(cost+(fee||0))*scale;
      label([x,totalHeight+.16,-.65],tags[i],i===2?'active':'');
      label([x,.04,1.47],['A · 5일','B · 3일','C · 4일'][i],i===2?'active':'');
    });
    return m;
  }

  const initial=day=>({az:day===7 ? .245 : day===8 ? .09 : .17,el:day===8 ? .64 : day===7 ? .45 : .37});
  function frame(m,w,h,pose){
    const sa=Math.sin(pose.az),ca=Math.cos(pose.az),se=Math.sin(pose.el),ce=Math.cos(pose.el);
    const right=[ca,0,-sa],up=[-sa*se,ce,-ca*se],eye=[sa*ce,se,ca*ce];
    let lo=Infinity,hi=-Infinity,bottom=Infinity,top=-Infinity;
    function extent(p){
      const x=dot(p,right),y=dot(p,up);
      lo=Math.min(lo,x);hi=Math.max(hi,x);bottom=Math.min(bottom,y);top=Math.max(top,y);
    }
    for(const f of m.faces)for(const p of f.p)extent(p);
    for(const l of m.labels)extent(l.p);
    const scale=Math.min((w-38)/(hi-lo),(h-41)/(top-bottom));
    const ox=w/2-scale*(lo+hi)/2,oy=h/2+10+scale*(bottom+top)/2;
    const project=p=>[ox+scale*dot(p,right),oy-scale*dot(p,up)];
    return {w,h,eye,project,scale,ox,oy};
  }
  function mark(labels,m,v){
    const busy=[];
    labels.forEach((el,i)=>{
      const [x,y]=v.project(m.labels[i].p),hw=el.offsetWidth/2,dh=el.offsetHeight;
      const cx=clamp(x,hw+3,v.w-hw-3);
      let cy=clamp(y,dh+2,v.h-2);
      for(let j=0;j<busy.length+1;j++){
        if(!busy.some(t=>Math.abs(cx-t.x)<t.w+hw+2&&Math.abs(cy-t.y)<dh+3))break;
        cy=cy>2*dh+6 ? cy-dh-4 : clamp(y+(j+1)*(dh+4),dh+2,v.h-2);
      }
      el.style.left=cx+'px';el.style.top=cy+'px';busy.push({x:cx,y:cy,w:hw});
    });
  }
  // Canvas 2D uses back-face culling and a painter's order when file: or WebGL
  // restrictions prevent module loading. Only the two packets move per frame.
  function flat(canvas,m,v,ratio){
    const ctx=canvas.getContext('2d');
    canvas.width=v.w*ratio;canvas.height=v.h*ratio;
    ctx.setTransform(ratio,0,0,ratio,0,0);
    const order=m.faces.filter(f=>dot(v.eye,f.n)>0).map(f=>({
      p:f.p.map(v.project),color:'rgb('+f.rgb.join(',')+')',depth:(f.layer||0)+f.p.reduce((s,p)=>s+dot(p,v.eye),0)/f.p.length
    })).sort((a,b)=>a.depth-b.depth);
    ctx.lineJoin='round';ctx.lineWidth=.55;
    for(const f of order){
      ctx.beginPath();f.p.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();
      ctx.fillStyle=ctx.strokeStyle=f.color;ctx.fill();ctx.stroke();
    }
  }
  function glScene(T,stage){
    const canvas=document.createElement('canvas');
    const context=canvas.getContext('webgl2',{alpha:true,antialias:true,preserveDrawingBuffer:true});
    if(!context)return null;
    const renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true,preserveDrawingBuffer:true});
    canvas.setAttribute('aria-hidden','true');
    const camera=new T.OrthographicCamera(-1,1,1,-1,.1,80);
    const scene=new T.Scene(),material=new T.MeshBasicMaterial({vertexColors:true});
    const sphere=new T.SphereGeometry(.18,16,10);
    const packetMaterial=new T.MeshBasicMaterial({color:0xe05b1b});
    const packets=[0,1].map(()=>new T.Mesh(sphere,packetMaterial));
    scene.add(...packets);
    let mesh,source,prevW,prevH;
    stage.prepend(canvas);
    function rebuild(m){
      if(mesh){scene.remove(mesh);mesh.geometry.dispose();}
      const xyz=[],rgb=[],tone=new T.Color();
      for(const f of m.faces){
        tone.setRGB(...f.rgb.map(n=>n/255),T.SRGBColorSpace);
        for(let i=1;i<f.p.length-1;i++){
          for(const j of [0,i,i+1]){xyz.push(...f.p[j]);rgb.push(tone.r,tone.g,tone.b);}
        }
      }
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
      g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
      mesh=new T.Mesh(g,material);
      scene.add(mesh);source=m;
    }
    return {
      show(m,v,ratio,dots){
        if(context.isContextLost())return false;
        if(m!==source)rebuild(m);
        if(prevW!==v.w||prevH!==v.h){
          renderer.setPixelRatio(ratio);renderer.setSize(prevW=v.w,prevH=v.h,false);
        }
        Object.assign(camera,{left:-v.ox/v.scale,right:(v.w-v.ox)/v.scale,top:v.oy/v.scale,bottom:(v.oy-v.h)/v.scale});
        camera.position.set(...mul(v.eye,30));camera.lookAt(0,0,0);camera.updateProjectionMatrix();
        packets.forEach((mesh,i)=>{mesh.visible=!!dots[i];if(dots[i])mesh.position.set(...dots[i]);});
        renderer.render(scene,camera);
        return true;
      },
      destroy(){
        mesh?.geometry.dispose();sphere.dispose();material.dispose();packetMaterial.dispose();
        renderer.dispose();renderer.forceContextLoss();canvas.remove();
      }
    };
  }
  function mount(root) {
    const day=Number(root.dataset.hcLab);
    const info=data[day],cases=info.tabs;
    const media=matchMedia('(prefers-reduced-motion: reduce)');
    const sceneBuilder={7:port,8:flow,9:test}[day];
    const first=day===8?1:5;
    const query=s=>root.querySelector(s);
    root.innerHTML=`<div class="harbour">
      <div class="hbr-picks" style="--count:${cases.length}" role="group" aria-label="${info.group}">
        ${cases.map((t,i)=>`<button type="button" data-pick="${i}">${day===7?'':'<i>0'+(first+i)+'</i>'}${t}</button>`).join('')}
      </div>
      <div class="hbr-bed">
        <div class="hbr-view" tabindex="0" role="img" aria-label="${info.scene} 끌거나 화살표 키로 시점을 바꿉니다.">
          <canvas aria-hidden="true" class="hbr-flat"></canvas>
          <div class="hbr-labels" aria-hidden="true"></div>
        </div>
        <div class="hbr-bar"><span><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M7 6l4 4-4 4M10.5 10C-2 10-1 20 12 20S26 10 16 10"/></svg>끌어서 회전</span>
          ${day===8?'<button type="button" data-motion></button>':''}
          <button type="button" data-origin>시점 초기화</button></div>
      </div>
      <div class="hbr-status"><div aria-live="polite" aria-atomic="true">
        <div class="hbr-figure"><strong></strong><span></span></div>
        <div class="hbr-caption"><div></div>${day===9?'<button type="button" data-solve>판정 보기</button>':''}</div>
      </div></div>
    </div>`;
    const stage=query('.hbr-view'),flatCanvas=query('.hbr-flat'),labelBox=query('.hbr-labels');
    const picks=Array.from(root.querySelectorAll('[data-pick]')),play=query('[data-motion]'),solve=query('[data-solve]');
    let pose=initial(day),model,view,labels,chosen=0,answer=false,pointer;
    let raf=0,then=0,elapsed=0,visible=false,alive=true,dirty=true,playing=day===8&&!media.matches,attempt=false,gl;
    function positions(){
      return model.tracks.map((points,i)=>{
        const t=((elapsed/4800+.15+i*.06)%1)*(points.length-1),s=Math.floor(t);
        return mix(points[s],points[s+1],t-s);
      });
    }
    function layout(ratio){
      view=frame(model,stage.clientWidth,stage.clientHeight,pose);
      const font=clamp(view.scale*(day===7 ? .5 : .4),12,19);
      labelBox.style.fontSize=font+'px';
      mark(labels,model,view);flat(flatCanvas,model,view,ratio);
    }
    function print(){
      if(stage.clientWidth&&stage.clientHeight)layout(2);
    }
    function draw(t){
      raf=0;
      if(!alive||!visible||document.hidden)return;
      if(!stage.clientWidth||!stage.clientHeight)return;
      if(playing&&then&&!dirty&&t-then<30){queue();return;}
      if(playing&&then)elapsed+=Math.min(100,t-then);
      then=t;
      const ratio=Math.min(2,Math.max(1,window.devicePixelRatio||1));
      if(dirty){
        layout(ratio);
        dirty=false;
      }
      const dots=positions();
      const onscreen=gl?.show(model,view,ratio,dots);
      stage.toggleAttribute('data-gl',!!onscreen);
      if(!onscreen&&day===8){
        const ctx=flatCanvas.getContext('2d');
        if(!view.back){
          view.back=document.createElement('canvas');
          view.back.width=flatCanvas.width;view.back.height=flatCanvas.height;
          view.back.getContext('2d').drawImage(flatCanvas,0,0);
        }else{
          ctx.clearRect(0,0,view.w,view.h);
          ctx.drawImage(view.back,0,0,view.w,view.h);
        }
        for(const p of dots){
          ctx.beginPath();ctx.arc(...view.project(p),Math.max(3,view.scale*.18),0,PI*2);
          ctx.fillStyle=brick;ctx.fill();ctx.strokeStyle='#fff9ea';ctx.lineWidth=1;ctx.stroke();
        }
      }
      if(!attempt&&location.protocol!=='file:'){
        attempt=true;
        import('../assets/day2/vendor/three.module.min.js').then(T=>{
          if(alive){gl=glScene(T,stage);if(gl)refresh();}
        }).catch(()=>{/* Offline and WebGL-disabled browsers keep the interactive drawing. */});
      }
      if(playing)queue();
    }
    function queue(){
      if(alive&&visible&&!document.hidden&&!raf)raf=requestAnimationFrame(draw);
    }
    function refresh(){dirty=true;queue();}
    function describe(){
      const [a,b,c,d]=info.values[chosen];
      query('.hbr-figure strong').textContent=a;
      query('.hbr-figure span').textContent=b;
      query('.hbr-caption div').innerHTML=day===9&&!answer
        ?'A사 90만 원 · 5일, B사 115만 원 · 3일입니다. C사를 후보에 넣을 수 있을까요?'
        :`<b ${/중단|확인|초과|보완/.test(c)?'data-wait':''}>${c}</b>${d}`;
      if(solve){solve.textContent=answer?'판정 닫기':'판정 보기';solve.setAttribute('aria-expanded',String(answer));}
      if(play)play.textContent=playing?'흐름 멈춤':'흐름 재생';
    }
    function select(i){
      chosen=i;answer=false;elapsed=0;
      picks.forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)));
      model=sceneBuilder(i);
      labelBox.innerHTML=model.labels.map(l=>`<span ${l.tone?'data-'+l.tone:''}>${l.name}</span>`).join('');
      labels=Array.from(labelBox.children);
      describe();refresh();
    }
    function turn(az,el){
      pose.az=clamp(pose.az+az,-.56,.56);
      pose.el=clamp(pose.el+el,day===8 ? .49 : .24,.92);
      refresh();
    }
    picks.forEach((el,i)=>{
      el.onclick=()=>select(i);
      el.onkeydown=e=>{
        const step={ArrowRight:1,ArrowLeft:-1}[e.key];
        if(!step)return;
        e.preventDefault();e.stopPropagation();
        const next=(i+step+cases.length)%cases.length;
        picks[next].focus();select(next);
      };
    });
    query('[data-origin]').onclick=()=>{pose=initial(day);refresh();};
    if(solve)solve.onclick=()=>{answer=!answer;describe();};
    if(play)play.onclick=()=>{playing=!playing;then=0;describe();queue();};
    stage.addEventListener('keydown',e=>{
      const step={ArrowLeft:[-.1,0],ArrowRight:[.1,0],ArrowUp:[0,.09],ArrowDown:[0,-.09]}[e.key];
      if(step){e.preventDefault();e.stopPropagation();turn(...step);}
    });
    stage.onpointerdown=e=>{
      if(!e.isPrimary||e.button!==0)return;
      stage.setPointerCapture(e.pointerId);pointer={id:e.pointerId,x:e.clientX,y:e.clientY};
    };
    stage.onpointermove=e=>{
      if(e.pointerId!==pointer?.id)return;
      turn((pointer.x-e.clientX)*.005,(e.clientY-pointer.y)*.005);
      pointer.x=e.clientX;pointer.y=e.clientY;
    };
    stage.onlostpointercapture=()=>{pointer=null;};
    const size=new ResizeObserver(refresh);
    const shown=new IntersectionObserver(entries=>{
      visible=entries[entries.length-1].isIntersecting;
      then=0;if(visible)refresh();
    });
    function motion(){if(media.matches&&play){playing=false;describe();}}
    media.addEventListener('change',motion);
    window.addEventListener('beforeprint',print);
    window.addEventListener('afterprint',refresh);
    document.addEventListener('visibilitychange',refresh);
    size.observe(stage);shown.observe(stage);select(0);
    document.fonts.ready.then(()=>{if(alive)refresh();});
    return ()=>{
      alive=false;cancelAnimationFrame(raf);shown.disconnect();size.disconnect();
      media.removeEventListener('change',motion);
      window.removeEventListener('beforeprint',print);
      window.removeEventListener('afterprint',refresh);
      document.removeEventListener('visibilitychange',refresh);
      gl?.destroy();
    };
  }
  function init(){
    if(!document.querySelector('[data-hc-lab]'))return;
    const nodes=new Map();
    const scan=()=>{
      for(const [el,stop] of nodes)if(!el.isConnected){stop();nodes.delete(el);}
      document.querySelectorAll('[data-hc-lab]').forEach(el=>{
        if(data[el.dataset.hcLab]&&!nodes.has(el))nodes.set(el,mount(el));
      });
    };
    scan();
    const deck=document.getElementById('deck');
    if(deck)new MutationObserver(scan).observe(deck,{childList:true});
  }
  if(document.readyState!=='complete')document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();
