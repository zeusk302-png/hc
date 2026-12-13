(() => {
  'use strict';
  const lesson = window.HC_LESSONS[2];
  if (!lesson) return;
  const $ = selector => document.querySelector(selector);
  const dir = 'assets/day2/';
  const icon = path => '<svg class="g-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>';
  const right=icon('M4 12h16m-6-6 6 6-6 6');
  const folder=icon('M2 5h7l2 2h11v13H2z M2 10h20');
  const file=icon('M5 3h9l5 5v13H5z M14 3v6h5M9 13h6m-6 4h5');
  const steps = [
    ['입력','내 업무 자료','사용이 허용된 자료에서 오늘 처리할 한 건만 준비합니다.'],
    ['규칙','CLAUDE.md','처리 순서와 예외 기준을 같은 폴더의 새 대화에도 적용합니다.'],
    ['결과','검토할 초안','새 사본을 원문과 비교한 뒤 최종 결정을 내립니다.']
  ];
  const exhibit = '<figure class="folder-demo"><div class="folder-art" role="img" aria-label="내 자료, 업무 지침, 검토할 초안이 들어 있는 업무 폴더">'+
    '<img src="'+dir+'folder-personal.webp" alt="" width="1600" height="900" fetchpriority="high"></div>'+
    '<figcaption><div class="doc-switch" role="group" aria-label="업무 폴더 속 문서 보기">'+
    steps.map(([label,name],i)=>'<button type="button" data-doc="'+i+'" aria-pressed="false"><span>'+label+'</span>'+name+'</button>').join(right)+
    '</div><p aria-live="polite">입력부터 결과까지 눌러 보세요.</p></figcaption></figure>';
  function focusDoc(button) {
    const root=button.closest('.folder-demo');
    const index=button.getAttribute('aria-pressed')==='true' ? -1 : Number(button.dataset.doc);
    root.querySelectorAll('[data-doc]').forEach((node,i)=>node.setAttribute('aria-pressed',i===index?'true':'false'));
    root.querySelector('figcaption p').textContent=index<0?'입력부터 결과까지 눌러 보세요.':steps[index][2];
    root.dataset.page=String(index);
    root.dispatchEvent(new CustomEvent('folder-select',{bubbles:true,detail:index}));
  }
  const time = n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
  function films(){
    return '<div class="yt-list">'+lesson.videos.map(([id,channel,length,title,body,from])=>
      '<a href="https://www.youtube.com/watch?v='+id+(from?'&amp;t='+from+'s':'')+'" target="_blank" rel="noopener noreferrer">'+
      '<div><img alt="" loading="lazy" src="'+dir+'video/'+id+'.jpg" width="1280" height="720"><span>'+length+'</span></div>'+
      '<div><strong>'+title+'</strong><p>'+body+'</p><small>'+channel+' · '+(from?time(from)+'부터 보기':'처음부터 보기')+' '+icon('M5 19 19 5M6 5h13v13')+'</small></div></a>').join('')+'</div>';
  }
  function files(root, entries) {
    return '<div class="doc-tree"><div>'+folder+root+'</div><ul>'+entries.map(([name,description])=>{
      const isFolder=/^0\d_/.test(name);
      const filename = (isFolder?folder:file)+name;
      return '<li><b>'+filename+'</b><span>'+description+'</span></li>';
    }).join('')+'</ul></div>';
  }
  const flow = (rows, type='') => '<ol class="d-flow '+type+'">'+rows.map(([role,body])=>'<li><b>'+role+'</b><span>'+body+'</span></li>').join('')+'</ol>';
  const ledger = (label,amount,a,b,alert=false) => '<div class="d-receipt'+(alert?' needs-check':'')+'"><span>'+label+'</span><p>'+a+'</p><p>'+b+'</p><strong>'+amount+'</strong></div>';
  const visuals = {
    agenda:()=>'<ol class="d-agenda">'+lesson.course.filter(u=>u.min).map(u=>{
      const n=window.HC_DECK.firstFor(u.id);
      return '<li><a href="#ppt/'+n+'"><b>'+u.label+'</b><span>'+u.min+'분 '+right+'</span></a></li>';
    }).join('')+'</ol>',
    candidates:()=>flow([['견적 비교','견적서 3장 → 비교표 → 구매 담당자'],['공사일보','작업 메모 → 공사일보 → 현장 책임자'],['회신 기한 정리','공문 → 기한 목록 → 공무 담당자'],['회의록 작성','회의 메모 → 결정 사항 → 회의 주관자'],['임차 품의','임차 요청서 → 품의서 초안 → 결재자']],'examples'),
    minimize:()=>'<div class="d-minimum"><b>공사일보에서 필요한 정보</b><p><s>담당자 이름</s><s>휴대전화</s><s>현장 주소</s><s>서명</s></p><div><span>작업일</span><span>공종</span><span>작업량</span></div><div><b>12월 8일</b><b>포장</b><b>120㎡</b></div><small>가상 예시 · 작업량 계산에 필요한 세 칸만 남겼습니다.</small></div>',
    scope:()=>flow([['받는 자료','매일 오후 작업 메모 한 건을 받습니다.'],['만들 결과','공종별 작업량을 일보 표에 옮깁니다.'],['확인할 기준','메모의 단위를 지키고 빠진 수치는 비워 둡니다.']]),
    process:()=>flow([['Claude Code','근거를 찾아 어떤 칸에 쓸지 제안합니다.'],['rhwp','한글 문서의 입력칸을 찾아 사본에 씁니다.'],['Python','정해진 규칙으로 계산과 누락 검사를 반복합니다.'],['담당자','원문과 결과를 맞춰 보고 최종 판단을 합니다.']]),
    formats:()=>flow([['한글 양식','작업 메모 → 내 작업일보의 항목별 초안'],['Excel 자료','지출 내역 → 항목별 합계와 빈칸 목록'],['PDF 공문','본문과 붙임 → 기한·할 일·근거 쪽수 표']],'examples'),
    form:()=>'<div class="d-minimum"><b>작업일보 · 일반 표 예시</b><div class="d-form-line"><span>항목</span><span>문서에 넣을 값</span></div><div class="d-form-line"><span>작업일</span><b>12월 8일</b></div><div class="d-form-line"><span>작업량</span><b>120㎡</b></div><div class="d-form-line"><span>검사 결과</span><b>확인 필요</b></div><small>입력할 칸을 찾아 빈 양식의 사본에만 씁니다.</small></div>',
    place:()=>files('내 업무',[['01_업무기준','필요할 때만 허용된 기준 한 부'],['02_문서양식','사용할 때만 빈 양식 한 부'],['03_입력자료','오늘 작업할 사본 한 건'],['04_결과물','지금은 비워 둡니다.'],['05_자동화도구','프로그램을 만들 때 씁니다.']]),
    interview:()=>'<div class="conversation">'+[['Claude','공문을 받으면 무엇부터 찾으세요?'],['나','회신이 필요한지, 언제까지인지 확인해요.'],['Claude','본문과 붙임의 기한이 다르면요?'],['나','두 날짜를 적고 발신 부서에 물어봅니다.']].map(([name,line])=>'<div><b>'+name+'</b><span>'+line+'</span></div>').join('')+'<strong>저장할 규칙</strong><p>두 기한이 다르면 각각의 날짜와 쪽수를 적고 회신 기한에 ‘확인 필요’로 표시한다.</p></div>',
    calculation:()=>ledger('수량 2대 · 임차료 총액','900,000원','임차료　800,000원','운반비　100,000원'),
    folders:()=>files('내 업무',[['CLAUDE.md','반복할 업무 규칙'],['01_업무기준','허용된 규정과 절차'],['02_문서양식','비어 있는 원본 서식'],['03_입력자료','이번 건에 쓸 사본'],['04_결과물','새 파일과 검토 기록'],['05_자동화도구','반복 작업용 프로그램']]),
    batch:()=>'<div class="d-batch"><div>'+Array.from({length:30},(_,i)=>'<span class="'+([7,19,30].includes(i+1)?'missing':'')+'">'+String(i+1).padStart(2,'0')+'</span>').join('')+'</div><p>07 · 19 · 30번은 운반비 확인 필요</p><strong>27건 합계　25,660,000원</strong></div>',
    paths:()=>flow([['입찰 공고','회신 기한 열에서 빠진 날짜 찾기'],['작업일보','같은 공종과 단위의 작업량 더하기'],['지출 내역','지출 구분별 합계와 누락 건수 계산하기']],'examples'),
    run:()=>flow([['업무실행.bat','두 번 누르면 Python 프로그램을 시작합니다.'],['automation.py','약속한 규칙으로 입력 자료를 읽고 계산합니다.'],['04_결과물','새 파일을 열어 미리 적은 정답과 비교합니다.']]),
    compare:()=>'<div class="d-compare">'+ledger('정상 · 포장 작업량','120㎡','오전　70㎡','오후　50㎡')+ledger('누락 · 포장 작업량','확인 필요','오전　70㎡','오후　빈칸',true)+'</div>',
    videos: films
  };
  lesson.visual = name => visuals[name]();
  const heading='나만의 업무<br> <em>자동화 만들기</em>';
  lesson.cover = (scene,qr)=>'<article class="pd-cover series-cover"><div class="pd-cover-copy"><h1>'+heading+'</h1><p>'+lesson.subtitle+'</p><div class="pd-cover-actions"><button type="button" data-qr>'+qr+'참가자 교재 QR</button></div></div>'+scene+'</article>';
  lesson.prepare = ()=>{
    document.body.classList.add('series-day','workshop2');
    const favicon=document.createElement('link');
    favicon.rel='icon';
    favicon.href='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path fill="#812e26" d="M1 5h11l3 4h16v19H1z"/><path fill="#efb465" d="M1 12h30v16H1z"/></svg>');
    document.head.append(favicon);
    document.title='2회 · '+lesson.title+' | 해천 임직원 교육';
    $('meta[name="description"]').content=lesson.subtitle;
    window.HC_COURSE=lesson.course;
    window.HC_PRACTICE={};
    window.HC_SESSION={day:2,lesson,exhibit};
    $('.session-date').remove();
    $('#guide-heading').innerHTML=heading;
    $('.hero-standfirst').textContent=lesson.subtitle;
    $('.hero-actions').innerHTML='<a class="guide-action primary" href="#security">자료 보호부터 시작 '+right+'</a><a class="quiet-action" href="#contents">수업 순서 보기</a>';
    $('.nav-material').href='#practice-2';
    $('.nav-material').textContent='인터뷰 요청문';
    $('.nav-qr').insertAdjacentHTML('beforebegin','<a class="d-secondary" href="#homework">숙제</a><a class="d-secondary" href="#videos">참고 영상</a>');
    $('.hero-map').outerHTML=exhibit;
    $('.brand span').textContent='2회차 교재';
    $('.guide-foot p span').textContent='2회 · '+lesson.title;
    $('#contents-title').textContent='수업 순서';
    $('#contents .section-heading').insertAdjacentHTML('beforeend','<p>총 180분 · 휴식 10분 포함</p>');
    document.addEventListener('click',event=>{
      const b=event.target.closest('[data-doc]');
      if(b) focusDoc(b);
    });
    if(location.protocol!=='file:') import('./02-folder.js?v=1213-personal').then(m=>m.mount()).catch(()=>{});
  };
  lesson.decorate = chapters=>{
    const items=$$('#contents-links li');
    chapters.forEach((chapter,i)=>{
      const item=items[i];
      const section=document.getElementById(chapter.id);
      const nav=section.querySelector('.chapter-sticky');
      nav.querySelector('h2').insertAdjacentHTML('afterbegin','<span class="chapter-no">'+String(i+1).padStart(2,'0')+'</span> ');
      item.querySelector('a').insertAdjacentHTML('beforeend',right);
    });
    $('#practice-3').insertAdjacentHTML('afterend','<aside class="d-intermission"><div class="g-wrap"><strong>10분 휴식</strong><span>자리에서 일어나기 전에 Windows 키와 L을 함께 눌러 화면을 잠가 주세요.</span><a href="#hwp">다음 실습 '+right+'</a></div></aside>');
    const stage = document.createElement('div');
    stage.className='d-security-stage';
    stage.innerHTML='<iframe loading="lazy" title="Claude Team 데이터 흐름 8장" src="lessons/security/index.html" allowfullscreen></iframe>';
    $('#security .chapter-layout').insertBefore(stage,$('#security .chapter-reading'));
    // Align the handbook viewer below its sticky navigation before opening its dialogs.
    const reader=stage.querySelector('iframe');
    reader.addEventListener('load',()=>{
      reader.contentDocument?.addEventListener('click',event=>{
        if (!event.target.closest('.map-open,.refs,.navline button,.move button,[data-jump]')) return;
        if (!document.fullscreenElement) reader.scrollIntoView({block:'start',behavior:'instant'});
      });
    });
    $('#security .chapter-side').append($('#flow'));
    $('#flow').insertAdjacentHTML('beforeend','<div class="lesson-links"><a href="lessons/security/index.html#map" target="_blank" rel="noopener">전체 구성도 크게 보기 '+right+'</a><a href="lessons/security/index.html" target="_blank" rel="noopener">8장 새 창에서 보기 '+right+'</a></div>');
    window.HC_SAMPLE.mount($('#review .chapter-reading'));
    const jumps = [['place','sample-folders','파일 배치'],['plan-case','result-a','한글 작성'],['personal','common','검산'],['verify','conflict','두 근거 대조']];
    for (const [id,to,name] of jumps) {
      $('#'+id).insertAdjacentHTML('afterbegin','<a class="sample-return" href="#'+to+'">가상 견적 사용 중 · '+name+' 안내로 가기 ↑</a>');
    }
    $('#instructor').hidden=true;
    $('#hwp .chapter-sticky').insertAdjacentHTML('beforeend','<a class="toc-return tool-tip" href="#tools">설치 도구 확인</a>');
    document.querySelectorAll('.lesson-figure img[src$=".svg"]').forEach(img=>img.closest('figure').classList.add('form-preview'));
    function $$(selector){return Array.from(document.querySelectorAll(selector));}
  };
})();
