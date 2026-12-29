// 한 원고에서 참가자 교재와 발표 슬라이드를 만든다. 실습 번호는 수업 순서대로 부여한다.
(() => {
  'use strict';
  const selected = Number(new URLSearchParams(location.search).get('day'));
  const $ = s => document.querySelector(s);
  const esc = v => String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const pad = n => String(n).padStart(2,'0');
  const clock = m => Math.floor(m/60)+':'+pad(m%60);
  const arrow = '<svg viewBox="0 0 24 24" class="g-icon" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 12h17m-6-6 6 6-6 6"/></svg>';
  const plate = (caption,content,note='') => `<figure class="ep-example b5-plate"><figcaption>${caption}</figcaption>${content}${note?'<p class="ep-note">'+note+'</p>':''}</figure>`;
  const rows = data => '<dl class="b5-lines">'+data.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')+'</dl>';
  const table = (head,data) => '<div class="hw-grid"><table class="b5-grid"><thead><tr>'+head.map(x=>'<th scope="col">'+x+'</th>').join('')+'</tr></thead><tbody>'+
    data.map(row=>'<tr>'+row.map((x,i)=>i?'<td>'+x+'</td>':'<th scope="row">'+x+'</th>').join('')+'</tr>').join('')+'</tbody></table></div>';
  const docs = list => '<div class="b5-refs">'+list.map(([name,id])=>`<a href="https://code.claude.com/docs/en/${id}" target="_blank" rel="noopener noreferrer">${name} ↗</a>`).join('')+'</div>';
  const dl = list => '<div class="h6-zips">'+list.map(([name,id])=>`<a class="h6-get" href="assets/789/${id}.zip" download>${name} ↓</a>`).join('')+'</div>';
  const compare = '<div class="h6-zips"><a class="h6-get" target="_blank" rel="noopener noreferrer" href="assets/789/compare.html">수량·납기 비교 화면 열기 ↗</a></div>';
  const quiz = (q,answers) => plate(q,'<div class="hw-choices">'+answers.map(([label,note])=>`<button type="button" aria-pressed="false" data-feedback="${esc(note)}">${label}</button>`).join('')+'</div><p class="hw-feedback" aria-live="polite">답을 하나 골라 판단 근거를 확인하세요.</p>');
  const unit = (id,min,label,title,lead,pages) => ({id,min,label,title,short:label,lead,pages});
  const pause = () => unit('break',10,'휴식','휴식','',[]);
  const lab = '<div data-hc-lab="'+selected+'"></div>';
  const play = '<span class="play-film" aria-hidden="true"><svg viewBox="0 0 30 30"><path d="M11 7l12 8-12 8z"/></svg></span>';
  const movies = day => (window.HC789_VIDEOS?.[day]||[]).map(v=>{
    const at=v.start ? Math.floor(v.start/60)+':'+pad(v.start%60)+'부터' : '처음부터';
    const note=v.note.replace(/^\d+:\d+부터\s*/, '');
    const link='https://www.youtube.com/watch?v='+v.id+(v.start?'&amp;t='+v.start+'s':'');
    return `<a href="${link}" target="_blank" rel="noopener noreferrer">${play}<span><small>${esc(v.channel)} · ${esc(v.lang)} · ${at}</small><strong>${esc(v.title)}</strong><span>${esc(note)}</span></span>${arrow}</a>`;
  });
  function build(day,meta,author) {
    if(day!==selected)return;
    const tasks=[],visuals={};
    const page = (id,title,body,content) => {visuals[id]=content;return {id,title,body,visual:id};};
    const info = (id,title,body,caption,items,note='')=>page(id,title,body,plate(caption,rows(items),note));
    function step(title,how,text,done,command=false) {
      const n=tasks.length+1;
      tasks.push({n,title,how,text,done,command});
      return page('try-'+n,'실습 '+pad(n)+'　'+title,how,'');
    }
    const units=author({page,step,unit,pause,info,plate,rows,table,quiz,dl,compare,docs,lab});
    for(const task of tasks){
      const {n,text,done,command}=task, content=esc(text);
      const expanded=command || !text.includes('\n');
      const prompt=expanded?'<pre>'+content+'</pre>':
       `<pre class="h6-whole">${content}</pre><p class="h6-preview">${esc(text.split('\n')[0])}</p><details class="h6-expand"><summary>요청문 전체 보기</summary><pre>${content}</pre></details>`;
      visuals['try-'+n]=`<section class="copy-panel b5-copy"><div><strong>Claude Code　${pad(n)} / ${tasks.length}</strong><button type="button" data-prompt="${content}">${command?'명령어':'요청문'} 복사</button></div>${prompt}</section><p class="practice-direction"><b>완료 기준</b>　${done}</p>`;
    }
    let minute=14*60;
    units.forEach((u,i)=>{
      u.time=clock(minute)+'–'+clock(minute+=u.min);
      if(u.id==='break') u.pages=[{deckOnly:true,pauseTitle:clock(minute)+'에 다시 시작합니다',title:'휴식',pauseBody:meta.pause}];
    });
    const timing=meta.date+'　14:00–'+clock(minute);
    const duration='총 '+(minute-840)+'분 · 휴식 10분 포함';
    const vids=movies(day);
    const github=window.HC789_GITHUB(day,{page,unit,esc});
    const review=unit('videos',0,'추천 유튜브','수업을 마친 뒤 다시 볼 영상','새 탭에서 YouTube 영상이 열립니다. 시청할 때 확인할 내용을 함께 적었습니다.',[
      page('video-list','추천 유튜브','배운 절차를 실제 시연과 비교해 보세요.','<div class="study-films">'+vids.join('')+'</div>')
    ]);
    const caseTitle=meta.caseTitle;
    const exhibit=`<div class="hw-hero"><div class="hw-label"><strong>${caseTitle}</strong><span>가상 실습</span></div>${lab}</div>`;
    const lesson={
      ...meta,
      visual(id){
        if(id==='agenda')return '<ol class="d-agenda">'+[...units,github].map(u=>`<li><a href="#ppt/${window.HC_DECK.firstFor(u.id)}"><b>${u.label}</b><span>${u.min?u.min+'분':'선택'} ${arrow}</span></a></li>`).join('')+'</ol>';
        const content = id==='rerun' && window.HC_DECK
          ? visuals[id].replace(/href="#(try-\d+)"/g,(_,key)=>'href="#ppt/'+window.HC_DECK.slideForPage(key)+'"')
          : visuals[id];
        return '<div class="b5-result">'+content+'</div>';
      },
      cover(scene,qr){
        return `<article class="pd-cover series-cover"><div class="pd-cover-copy"><p class="session-date">${day}회 / ${meta.systems}</p><h1>${meta.title}</h1><p>${meta.question}</p><div class="pd-cover-actions"><a class="pd-solid" href="#ppt/2">발표 목차 ${arrow}</a><button type="button" data-qr>${qr}참가자 교재 QR</button></div></div>${scene}</article>`;
      },
      prepare(){
        document.body.classList.add('series-day','workshop2','applied','expense-course','hc5','hc6','hc789','hc-day'+day);
        window.HC_SESSION={day,lesson,exhibit};
        window.HC_PRACTICE={};
        window.HC_COURSE=[{id:'agenda',label:'수업 순서',pages:[{deckOnly:true,title:'오늘의 수업',body:timing+'\n'+duration+'\n\n'+meta.subtitle,visual:'agenda'}]},...units,github,review];
        document.title=day+'회 · '+meta.title+' | 해천 임직원 교육';
        $('meta[name=description]').content=meta.subtitle;
        $('.brand span').textContent=day+'회차 교재';
        $('.session-date').textContent=day+'회 / '+meta.systems;
        $('#guide-heading').textContent=meta.title;
        $('.hero-standfirst').textContent=meta.subtitle;
        $('.hero-map').outerHTML=exhibit;
        $('.hero-actions').innerHTML=`<a class="guide-action primary" href="#download">실습자료 받기 ${arrow}</a><a class="quiet-action" href="#practice-index">실습 ${tasks.length}개 ${arrow}</a><a class="quiet-action" href="#github">GitHub 추천 ${arrow}</a><a class="quiet-action" href="#videos">영상 ${arrow}</a>`;
        $('.nav-material').textContent='실습 예문';
        $('.nav-material').href='#practice-index';
        $('#contents-title').textContent='수업 순서';
        $('#contents .section-heading').insertAdjacentHTML('beforeend','<p>'+timing+'<br>'+duration+'</p>');
        $('#instructor').hidden=true;
        $('.guide-foot p span').textContent=day+'회 · '+meta.title;
        $('.guide-foot nav').insertAdjacentHTML('afterbegin',`<a href="?day=${day-1}">← ${day-1}회</a>`+(day<9?`<a href="?day=${day+1}">${day+1}회 ${day===7?'워크플로':'동료 검증'} →</a>`:'<a href="?day=7">7회부터 복습하기</a>'));
      },
      decorate(chapters){
        const links=document.querySelectorAll('#contents-links li a');
        $('#contents-links').style.setProperty('--ep-count',Math.ceil(chapters.length/2));
        const anchors=[];
        chapters.forEach((u,i)=>{
          const time=u.id==='videos'?'복습':u.id==='github'?'선택':u.min+'분';
          document.getElementById(u.id).querySelector('h2').insertAdjacentHTML('afterbegin',`<span class="chapter-no">${u.time?u.time+'　/　':''}${time}</span> `);
          links[i].insertAdjacentHTML('beforeend','<small>'+time+' '+arrow+'</small>');
          const first=u.pages.find(p=>p.id.startsWith('try-'));
          if(first)anchors.push(`<a href="#${first.id}"><b>${pad(first.id.slice(4))}</b>${u.label}</a>`);
        });
        $('#contents').insertAdjacentHTML('beforeend',`<nav class="ep-steps" id="practice-index" aria-label="실습 번호로 찾아가기"><strong>실습 번호로 찾아가기</strong><div>${anchors.join('')}</div><p>실습 하나씩 복사해 보내고 완료 기준을 확인하세요. <a href="#lab">3D 실습으로 이동 ↗</a></p><details class="h6-aid"><summary>실습 ${tasks.length}개 전체 목록</summary><ol>${tasks.map(t=>`<li><a href="#try-${t.n}">${t.title}</a></li>`).join('')}</ol></details></nav>`);
        $('#practice-index').insertAdjacentHTML('beforeend','<a class="rg-more" href="#github">GitHub 추천 자료와 응용 요청문 3개 '+arrow+'</a>');
        const shortcuts=github.shortcuts.map(({id,name},i)=>
          '<a href="#'+id+'"><span>'+pad(i+1)+'</span>'+esc(name)+arrow+'</a>').join('');
        $('#github .toc-return').insertAdjacentHTML('beforebegin','<nav class="rg-jump" aria-label="GitHub 추천 예시">'+shortcuts+'</nav>');
        const idx=units.findIndex(u=>u.id==='break'),after=units[idx+1];
        document.getElementById(after.id).insertAdjacentHTML('beforebegin',`<aside class="d-intermission" id="break"><div class="g-wrap"><strong>10분 휴식</strong><span>${after.time.slice(0,5)}에 다시 시작합니다.</span><a href="#${after.id}">${after.label} ${arrow}</a></div></aside>`);
      }
    };
    window.HC_LESSONS[day]=lesson;
    document.addEventListener('click',event=>{
      const b=event.target.closest('[data-feedback]');
      if(!b)return;
      const g=b.closest('.hw-choices');
      for(const x of g.children)x.setAttribute('aria-pressed',String(x===b));
      g.nextElementSibling.textContent=b.dataset.feedback;
    });
  }
  window.HC789=build;
})();
