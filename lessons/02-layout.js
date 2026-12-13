(() => {
  'use strict';
  const lesson = window.HC_LESSONS[2];
  if (!lesson) return;
  const $ = selector => document.querySelector(selector);
  const dir = 'assets/day2/';
  const zip = dir+'haechun-02.zip';
  const icon = path => '<svg class="g-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>';
  const right=icon('M4 12h16m-6-6 6 6-6 6');
  const down=icon('M12 3v12l-5-5m5 5 5-5M4 15v5h16v-5');
  const folder=icon('M2 5h7l2 2h11v13H2z M2 10h20');
  const file=icon('M5 3h9l5 5v13H5z M14 3v6h5M9 13h6m-6 4h5');
  const steps = [
    ['입력','견적A.csv','지게차 두 대의 임차료 총액은 80만 원입니다.'],
    ['규칙','CLAUDE.md','운반비를 한 번만 더하고, 빈칸이면 확인을 요청합니다.'],
    ['결과','품의서.hwpx','임차료 80만 원에 운반비 10만 원을 더해 90만 원입니다.']
  ];
  const exhibit = '<figure class="folder-demo"><div class="folder-art" role="img" aria-label="견적서, 업무 지침, 한글 품의서가 차례로 들어 있는 장비 임차 업무 폴더">'+
    '<img src="'+dir+'folder.webp" alt="" width="1600" height="900" fetchpriority="high"></div>'+
    '<figcaption><div class="doc-switch" role="group" aria-label="업무 폴더 속 문서 보기">'+
    steps.map(([label,name],i)=>'<button type="button" data-doc="'+i+'" aria-pressed="false"><span>'+label+'</span>'+name+'</button>').join(right)+
    '</div><p aria-live="polite">파일 이름을 눌러 각 문서의 역할을 살펴보세요.</p></figcaption></figure>';
  function focusDoc(button) {
    const root=button.closest('.folder-demo');
    const index=button.getAttribute('aria-pressed')==='true' ? -1 : Number(button.dataset.doc);
    root.querySelectorAll('[data-doc]').forEach((node,i)=>node.setAttribute('aria-pressed',i===index?'true':'false'));
    root.querySelector('figcaption p').textContent=index<0?'파일 이름을 눌러 각 문서의 역할을 살펴보세요.':steps[index][2];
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
  function files(root, entries, direct=false) {
    return '<div class="doc-tree"><div>'+folder+root+'</div><ul>'+entries.map(([name,description])=>{
      const isFolder=/^0\d_/.test(name);
      const filename = (isFolder?folder:file)+name;
      return '<li>'+(direct?'<a download href="'+dir+'lab/'+name+'">'+filename+down+'</a>':'<b>'+filename+'</b>')+'<span>'+description+'</span></li>';
    }).join('')+'</ul></div>';
  }
  const flow = (rows, type='') => '<ol class="d-flow '+type+'">'+rows.map(([role,body])=>'<li><b>'+role+'</b><span>'+body+'</span></li>').join('')+'</ol>';
  const ledger = (label,amount,a,b,alert=false) => '<div class="d-receipt'+(alert?' needs-check':'')+'"><span>'+label+'</span><p>'+a+'</p><p>'+b+'</p><strong>'+amount+'</strong></div>';
  const visuals = {
    agenda:()=>'<ol class="d-agenda">'+lesson.course.filter(u=>u.min).map(u=>{
      const n=u.id==='review'?3:window.HC_DECK.firstFor(u.id);
      return '<li><a href="#ppt/'+n+'"><b>'+u.label+'</b><span>'+u.min+'분 '+right+'</span></a></li>';
    }).join('')+'</ol>',
    candidates:()=>flow([['견적 비교','견적서 3장 → 비교표 → 구매 담당자'],['공사일보','작업 메모 → 공사일보 → 현장 책임자'],['회신 기한 정리','공문 → 기한 목록 → 공무 담당자'],['회의록 작성','회의 메모 → 결정 사항 → 회의 주관자'],['임차 품의','임차 요청서 → 품의서 초안 → 결재자']],'examples'),
    process:()=>flow([['Claude Code','어떤 자료와 양식이 필요한지 정합니다.'],['Python','정해진 규칙으로 금액을 계산합니다.'],['rhwp','계산한 값을 한글 표에 옮깁니다.'],['담당자','금액과 서식을 원문과 대조하고 승인합니다.']]),
    interview:()=>'<div class="conversation">'+[['Claude','견적서를 받으면 가장 먼저 무엇을 보세요?'],['나','장비 수량과 운반비 포함 여부요.'],['Claude','운반비가 비어 있으면 어떻게 하세요?'],['나','무료로 보지 않고 업체에 다시 물어봐요.']].map(([name,line])=>'<div><b>'+name+'</b><span>'+line+'</span></div>').join('')+'<strong>저장할 규칙</strong><p>운반비가 비면 운반비와 합계를 모두 ‘확인 필요’로 표시한다.</p></div>',
    calculation:()=>ledger('수량 2대 · 임차료 총액','900,000원','임차료　800,000원','운반비　100,000원'),
    folders:()=>files('내 업무',[['CLAUDE.md','반복할 업무 규칙'],['01_업무기준','허용된 규정과 절차'],['02_문서양식','비어 있는 원본 서식'],['03_입력자료','이번 건에 쓸 사본'],['04_결과물','새 파일과 검토 기록'],['05_자동화도구','반복 작업용 프로그램']]),
    bundle:()=>files('haechun-02',[['장비임차품의서.hwpx','빈 양식 · 1쪽'],['입력란안내.txt','여덟 칸의 입력 기준'],['견적A.csv','정상 견적'],['견적B.csv','운반비가 없는 견적'],['견적C.csv','숙제용 견적'],['견적C_회신.txt','숙제용 회신']],true),
    batch:()=>'<div class="d-batch"><div>'+Array.from({length:30},(_,i)=>'<span class="'+([7,19,30].includes(i+1)?'missing':'')+'">'+String(i+1).padStart(2,'0')+'</span>').join('')+'</div><p>07 · 19 · 30번은 운반비 확인 필요</p><strong>27건 합계　25,660,000원</strong></div>',
    paths:()=>flow([['내 업무 폴더','나만의 규칙으로 날짜 추출, 파일 목록 작성 등 한 가지를 고릅니다.'],['haechun-02','공통 예시로 견적 A와 B의 합계를 계산하는 프로그램을 만듭니다.']],'examples'),
    run:()=>flow([['업무실행.bat','두 번 누르면 Python 프로그램을 시작합니다.'],['automation.py','약속한 규칙으로 입력 자료를 읽고 계산합니다.'],['결과물 폴더','새 파일이 생겼는지 보고 금액을 원본과 맞춰 봅니다.']]),
    compare:()=>'<div class="d-compare">'+ledger('견적 A · 12월 18일 · 2대','900,000원','임차료　800,000원','운반비　100,000원')+ledger('견적 B · 12월 22일 · 1대','확인 필요','임차료　450,000원','운반비　확인 필요',true)+'</div>',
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
    $('.hero-actions').innerHTML='<a class="guide-action primary" href="'+zip+'" download>'+down+'실습 자료 받기</a><a class="quiet-action" href="#review">수업 시작하기 '+right+'</a>';
    $('.nav-material').href='#practice-1';
    $('.nav-material').textContent='첫 요청문';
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
    if(location.protocol!=='file:') import('./02-folder.js?v=1213b').then(m=>m.mount()).catch(()=>{});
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
    $('#practice-3').insertAdjacentHTML('afterend','<aside class="d-intermission"><div class="g-wrap"><strong>10분 휴식</strong><span>한글 실습을 위해 ZIP 파일을 받아 압축을 풀어 두세요.</span><a download href="'+zip+'">'+down+'실습 자료 받기</a></div></aside>');
    $('#instructor').hidden=true;
    $('#review .chapter-sticky').insertAdjacentHTML('beforeend','<a class="toc-return tool-tip" href="#tools">설치 도구 확인</a>');
    document.querySelectorAll('.lesson-figure img[src$=".svg"]').forEach(img=>img.closest('figure').classList.add('form-preview'));
    function $$(selector){return Array.from(document.querySelectorAll(selector));}
  };
})();
