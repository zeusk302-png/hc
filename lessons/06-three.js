(function mountVectors(){
  'use strict';
  // 학습자가 직접 비교할 수 있게 세 축의 가중치를 사람이 정했다.
  const questions = [
    ['일한 날은?', [9,2,1]],
    ['낼 서류는?', [2,9,4]],
    ['보낸 돈은?', [1,1,9]]
  ];
  const documents = [
    ['출역표', [9,1,2]],
    ['급여대장', [7,2,8]],
    ['접수공문', [1,9,1]],
    ['첨부목록', [1,7,5]],
    ['이체내역', [1,3,9]]
  ];
  const axes = [['근무',[1,0,0]],['제출',[0,1,0]],['지급',[0,0,1]]];
  const rust = '#b24720', green = '#126046', gray = '#888780';
  const mul = (p,n) => p.map(x=>x*n);
  const norm = p => mul(p,1/Math.hypot(...p));
  const dot = (a,b) => a.reduce((s,x,i)=>s+x*b[i],0);
  const clamp = (x,min,max) => Math.max(min,Math.min(max,x));
  const origin = [0,0,0];
  const start = {yaw:.79,pitch:.38};
  const quarter = Array.from({length:33},(_,i)=>i*Math.PI/64);
  const shell = [];
  // Lines of latitude and longitude on the positive octant of a unit sphere.
  for (let i=0;i<=8;i++) {
    const phi=i*Math.PI/16, a=Math.cos(phi), b=Math.sin(phi);
    shell.push(quarter.map(t=>[a*Math.cos(t),Math.sin(t),b*Math.cos(t)]));
    if(i<8) shell.push(quarter.map(t=>[a*Math.cos(t),b,a*Math.sin(t)]));
  }

  function rank(question) {
    const q=norm(questions[question][1]);
    return documents.map(([name,raw])=>{
      const pos=norm(raw), score=dot(pos,q);
      return {name,raw,pos,score,angle:Math.acos(clamp(score,-1,1))*180/Math.PI};
    }).sort((a,b)=>b.score-a.score);
  }

  // Both render paths use the same data. Lengths are normalized for comparing directions.
  function diagram(q,rows,k,focus) {
    const paths=[], points=[], tags=[];
    const line=(p,color,width=1)=>paths.push({p,color,width});
    shell.forEach(curve=>line(curve,'#bcd5ca',.8));
    for(const [name,dir] of axes) {
      line([origin,mul(dir,1.16)],'#546d65',1.45);
      tags.push({p:mul(dir,1.27),text:name,color:'#315345'});
    }
    const selected=rows[focus];
    rows.forEach(({pos},i)=>{
      const color=i<k?green:gray;
      line([origin,pos],i===focus?color:i<k?'#72a88f':'#c2c3bc',i===focus?3:i<k?1.85:1);
      points.push({p:pos,color,r:i===focus ? .044 : .032});
      tags.push({p:pos,text:String(i+1),color,rank:i+1,inside:i<k,active:i===focus});
    });
    line([origin,mul(q,1.09)],rust,3.8);
    tags.push({p:mul(q,1.09),text:'질문',color:rust,query:true});
    points.push({p:origin,color:'#334d43',r:.024});
    // Arc spanning the angle between the query and the selected document.
    const arc=quarter.map(a=>mul(norm(q.map((v,i)=>v*Math.cos(a)+selected.pos[i]*Math.sin(a))),.62));
    line(arc,'#b26b17',2);
    return {paths,points,tags,q,arc};
  }

  function frame(w,h,angles){
    const {yaw,pitch}=angles;
    const c=Math.cos(yaw),s=Math.sin(yaw),u=Math.cos(pitch),v=Math.sin(pitch);
    const right=[c,0,-s],up=[-s*v,u,-c*v],eye=[s*u,v,c*u];
    const limits=shell.flat().concat(axes.map(([,dir])=>mul(dir,1.27)),[origin]);
    const x=limits.map(p=>dot(p,right)),y=limits.map(p=>dot(p,up));
    const left=Math.min(...x),rightEdge=Math.max(...x),bottom=Math.min(...y),top=Math.max(...y);
    const scale=Math.min((w-56)/(rightEdge-left),(h-42)/(top-bottom));
    const ox=w/2-(left+rightEdge)*scale/2,oy=h/2+(bottom+top)*scale/2;
    const project=p=>[ox+scale*dot(p,right),oy-scale*dot(p,up)];
    return {w,h,eye,scale,ox,oy,project};
  }

  // Keep document numbers, question and axis labels clear of each other during rotation.
  function overlay(svg,data,view) {
    const {w,h,project}=view;
    const size=clamp(h*.064,14,23),radius=size*.72;
    const tips=data.tags.map(t=>project(t.p));
    const taken=[];
    function place(t,index) {
      const [x,y]=tips[index],rw=t.rank?radius:size*1.13,rh=t.rank?radius:size*.63;
      let best, min=Infinity;
      for(let r=0;r<6;r++) {
        for(let j=0;j<(r?16:1);j++) {
          const a=j*Math.PI/8,dist=r*size*.94;
          const cx=clamp(x+dist*Math.cos(a),rw+3,w-rw-3);
          const cy=clamp(y+dist*Math.sin(a),rh+3,h-rh-3);
          const bias=t.query ? Math.hypot(cx-x-(x<view.ox?-1:1)*size*2.2,cy-y) : 0;
          const cost=Math.hypot(x-cx,y-cy)+(t.query&&r<2?120:0)+bias
            +taken.filter(b=>Math.abs(b.cx-cx)<rw+b.rw+4&&Math.abs(b.cy-cy)<rh+b.rh+4).length*1e4
            +tips.filter(([tx,ty],i)=>i!==index&&Math.abs(tx-cx)<rw+5&&Math.abs(ty-cy)<rh+5).length*100;
          if(cost<min) {min=cost;best={cx,cy,rw,rh};}
        }
        if(min<100)break;
      }
      taken.push(best);
      const {cx,cy}=best;
      const leader=min>radius?`<line x1="${x}" y1="${y}" x2="${cx}" y2="${cy}" stroke="${t.color}" stroke-width="1.25"/>`:'';
      const halo=t.active?`<circle cx="${cx}" cy="${cy}" r="${radius+3}" fill="#fffefa" stroke="${t.color}" stroke-width="1.2"/>`:'';
      const marker=t.rank?halo+`<circle cx="${cx}" cy="${cy}" r="${radius}" fill="${t.inside?t.color:'#fffefa'}" stroke="${t.color}" stroke-width="1.4"/>`:'';
      const labelStyle=t.rank?'':'paint-order="stroke" stroke="#fffefa" stroke-width="4"';
      return leader+marker+`<text x="${cx}" y="${cy}" dy=".35em" font-size="${size}" ${labelStyle} fill="${t.inside?'#fff':t.color}">${t.text}</text>`;
    }
    const flat=`<polygon points="${[origin,...data.arc].map(v=>project(v).join(',')).join(' ')}" fill="#dea547" opacity=".32"/>`
      +data.paths.map(({p,color,width})=>`<polyline points="${p.map(v=>project(v).join(',')).join(' ')}" stroke="${color}" stroke-width="${width}"/>`).join('')
      +data.points.map(({p,color,r})=>`<circle cx="${project(p)[0]}" cy="${project(p)[1]}" r="${r*view.scale}" fill="${color}"/>`).join('');
    svg.setAttribute('viewBox',`0 0 ${w} ${h}`);
    svg.innerHTML=`<g class="v6-flat" fill="none" stroke-linecap="round">${flat}</g><g text-anchor="middle" font-weight="750">${data.tags.map(place).join('')}</g>`;
  }

  // Local Three.js r169. No render loop is needed when the scene is at rest.
  function createScene(T,stage) {
    const canvas=document.createElement('canvas');
    const context=canvas.getContext('webgl2',{alpha:true,antialias:true});
    if(!context)return;
    const renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true});
    renderer.setPixelRatio(2);
    const camera=new T.OrthographicCamera(-1,1,1,-1,.1,20);
    const scene=new T.Scene();
    const group=new T.Group();
    scene.add(group);
    const yAxis=new T.Vector3(0,1,0);
    const sphere=new T.SphereGeometry(1,18,12);
    const shaft=new T.CylinderGeometry(1,1,1,12);
    const cone=new T.ConeGeometry(.042,.12,16);
    const wedge=new T.MeshBasicMaterial({color:'#dea547',transparent:true,opacity:.32,side:T.DoubleSide,depthWrite:false});
    const materials=new Map();
    let prev, width=0, height=0;
    function material(color,line=false) {
      const key=(line?'l':'m')+color;
      if(!materials.has(key))materials.set(key,line?new T.LineBasicMaterial({color}):new T.MeshBasicMaterial({color}));
      return materials.get(key);
    }
    function clear() {
      group.children.forEach(o=>{if(o.isLine||o.material===wedge)o.geometry.dispose();});
      group.clear();
    }
    function build(data) {
      clear();
      const fan=new T.BufferGeometry().setFromPoints([origin,...data.arc].map(v=>new T.Vector3(...v)));
      fan.setIndex(data.arc.slice(1).flatMap((_,i)=>[0,i+1,i+2]));
      group.add(new T.Mesh(fan,wedge));
      for(const {p,color,width} of data.paths){
        if(p.length===2) {
          const point=new T.Vector3(...p[1]);
          const arrow=new T.Mesh(shaft,material(color));
          arrow.position.copy(point).multiplyScalar(.5);
          arrow.scale.set(width*.0035,point.length(),width*.0035);
          arrow.quaternion.setFromUnitVectors(yAxis,point.normalize());
          group.add(arrow);
        } else {
          const geometry=new T.BufferGeometry().setFromPoints(p.map(v=>new T.Vector3(...v)));
          group.add(new T.Line(geometry,material(color,true)));
        }
      }
      data.points.forEach(({p,color,r})=>{
        const o=new T.Mesh(sphere,material(color));
        o.position.set(...p);o.scale.setScalar(r);
        group.add(o);
      });
      const tip=new T.Mesh(cone,material(rust));
      tip.position.set(...mul(data.q,1.04));
      tip.quaternion.setFromUnitVectors(yAxis,new T.Vector3(...data.q));
      group.add(tip);
      prev=data;
    }
    stage.prepend(canvas);
    canvas.addEventListener('webglcontextlost',()=>{delete stage.dataset.webgl;});
    return {
      draw(data,view) {
        if(context.isContextLost())return;
        if(data!==prev)build(data);
        const {w,h,ox,oy,scale,eye}=view;
        if(width!==w||height!==h)renderer.setSize(width=w,height=h,false);
        Object.assign(camera,{left:-ox/scale,right:(w-ox)/scale,top:oy/scale,bottom:(oy-h)/scale});
        camera.position.set(...mul(eye,4));
        camera.lookAt(0,0,0);
        camera.updateProjectionMatrix();
        renderer.render(scene,camera);
        stage.dataset.webgl='';
      },
      dispose(){
        clear();
        sphere.dispose();shaft.dispose();cone.dispose();wedge.dispose();
        materials.forEach(m=>m.dispose());
        renderer.dispose();
        renderer.forceContextLoss();
        canvas.remove();
        delete stage.dataset.webgl;
      }
    };
  }
  function mount(root) {
    root.innerHTML=`<div class="v6-panel">
      <div role="group" aria-label="질문 바꾸기" class="v6-queries">
        ${questions.map(([text],i)=>`<button type="button" data-query="${i}">${text}</button>`).join('')}
      </div>
      <div class="v6-body">
        <div class="v6-chart">
          <div class="v6-scene" tabindex="0" role="img" aria-label="근무, 제출, 지급을 축으로 한 입체 벡터 그림입니다. 화살표 키로 회전할 수 있습니다.">
            <svg aria-hidden="true"></svg>
          </div>
          <div class="v6-drag"><span>끌어서 회전</span><button type="button" data-reset>시점 초기화</button></div>
        </div>
        <div class="v6-list">
          <div role="group" aria-label="검색으로 가져올 문서 수" class="v6-cut">
            <strong>상위 K개</strong>
            ${[1,2,3].map(n=>`<button type="button" data-k="${n}" aria-label="${n}개 가져오기">${n}</button>`).join('')}
          </div>
          <div class="v6-list-head"><span>문서 선택</span><span>코사인 유사도</span></div>
          ${documents.map((_,i)=>`<button type="button" data-rank="${i}"><b>${i+1}</b><span></span><span></span></button>`).join('')}
        </div>
      </div>
      <div class="v6-detail" aria-live="polite" aria-atomic="true"></div>
      <div class="v6-note">근무·제출·지급 순으로 정한 연습용 좌표입니다. Claude의 실제 임베딩과는 다릅니다.</div>
    </div>`;
    const stage=root.querySelector('.v6-scene');
    const svg=stage.querySelector('svg');
    const detail=root.querySelector('.v6-detail');
    let question=0, k=2, focus=0, angles={...start}, pointer, data, scene;
    let running=true,raf,attempted=false;
    function redraw(){
      raf=0;
      const w=stage.clientWidth,h=stage.clientHeight;
      if(!w||!h||!running)return;
      const view=frame(w,h,angles);
      overlay(svg,data,view);
      if(scene)scene.draw(data,view);
      if(!attempted&&location.protocol!=='file:'){
        attempted=true;
        import('../assets/day2/vendor/three.module.min.js').then(T=>{
          if(running){scene=createScene(T,stage);if(scene)requestDraw();}
        }).catch(()=>{/* The projected SVG stays fully interactive if WebGL or the module is unavailable. */});
      }
    }
    function requestDraw(){if(!raf)raf=requestAnimationFrame(redraw);}
    function update(){
      const rows=rank(question), current=rows[focus], input=questions[question][1];
      root.querySelectorAll('[data-query]').forEach((el,i)=>el.setAttribute('aria-pressed',i===question));
      root.querySelectorAll('[data-k]').forEach(el=>el.setAttribute('aria-pressed',+el.dataset.k===k));
      root.querySelectorAll('[data-rank]').forEach((el,i)=>{
        const row=rows[i];
        el.children[1].textContent=row.name;
        el.children[2].textContent=row.score.toFixed(3);
        el.style.setProperty('--score',`${row.score*100}%`);
        el.toggleAttribute('data-inside',i<k);
        el.setAttribute('aria-label',`${i+1}위 ${row.name}, 유사도 ${row.score.toFixed(3)}, ${i<k?'검색에 포함':'검색에서 제외'}`);
        el.setAttribute('aria-pressed',i===focus);
      });
      detail.innerHTML=`<b>질문 (${input.join(', ')})</b><b>${current.name} (${current.raw.join(', ')})</b><span>각도 ${current.angle.toFixed(1)}° · ${focus<k?'포함':'제외'}</span>`;
      data=diagram(norm(input),rows,k,focus);
      requestDraw();
    }
    root.addEventListener('click',e=>{
      const button=e.target.closest('button');
      if(!button)return;
      const d=button.dataset;
      if('query' in d){question=+d.query;focus=0;}
      if('k' in d)k=+d.k;
      if('rank' in d)focus=+d.rank;
      if('reset' in d)angles={...start};
      update();
    });
    function rotate(x,y){
      angles.yaw-=x;
      angles.pitch=clamp(angles.pitch+y,-1.25,1.25);
      requestDraw();
    }
    stage.addEventListener('pointerdown',e=>{
      if(!e.isPrimary||e.button!==0)return;
      stage.setPointerCapture(e.pointerId);
      pointer={id:e.pointerId,x:e.clientX,y:e.clientY};
    });
    stage.addEventListener('pointermove',e=>{
      if(e.pointerId!==pointer?.id)return;
      rotate((e.clientX-pointer.x)*.008,(e.clientY-pointer.y)*.008);
      pointer.x=e.clientX;pointer.y=e.clientY;
    });
    stage.addEventListener('lostpointercapture',()=>{pointer=null;});
    stage.addEventListener('keydown',e=>{
      const step={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,-.12],ArrowDown:[0,.12]}[e.key];
      if(step){e.preventDefault();e.stopPropagation();rotate(...step);}
    });
    const observer=new ResizeObserver(requestDraw);
    observer.observe(stage);
    update();
    return ()=>{running=false;cancelAnimationFrame(raf);observer.disconnect();scene?.dispose();};
  }
  // The presentation rebuilds its current slide on every page change.
  function init(){
    if(!document.body.classList.contains('hc6'))return;
    const widgets=new Map();
    const scan=()=>{
      for(const [root,dispose] of widgets){
        if(!root.isConnected){dispose();widgets.delete(root);}
      }
      document.querySelectorAll('[data-hc6-vectors]').forEach(el=>{
        if(!widgets.has(el))widgets.set(el,mount(el));
      });
    };
    scan();
    const deck=document.getElementById('deck');
    if(deck)new MutationObserver(scan).observe(deck,{childList:true});
  }
  if(document.readyState!=='complete')document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();
