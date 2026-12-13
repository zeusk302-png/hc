(function prepareLesson() {
  'use strict';
  const titles=['AI 첫걸음','업무 자동화','근거 검색','제안서','계약 검토','구매 대조','시공 기록','팀 자동화'];
  const requested=Number(new URLSearchParams(location.search).get('day'));
  const day=window.HC_LESSONS[requested]?requested:1;
  const lesson=window.HC_LESSONS[day];
  const $=selector=>document.querySelector(selector);
  titles.forEach((title,index)=>{
    const number=index+1;
    const link=document.createElement('a');
    link.href=number===1?'./':'?day='+number;
    if(day===number)link.setAttribute('aria-current','page');
    link.innerHTML='<span>'+number+'회</span><b>'+title+'</b>';
    $('#sessions').append(link);
  });
  if(!lesson)return;
  if(typeof lesson.prepare==='function'){lesson.prepare();return;}

  const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const arrow='<svg class="g-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 12h17m-6-6 6 6-6 6"/></svg>';
  const linkList=item=>item.links||(item.link?[item.link]:[]);
  const attachLinks=entry=>({...entry,links:linkList(entry)});
  const title=escape(lesson.title);
  const dayLabel=day+'회';
  const exerciseLabels={
    3:['질문과 범위','검색 도구','검색어 비교','근거로 답변','정정 반영'],
    4:['목차','수행계획','증빙','자체 검토','발표 자료'],
    5:['조건표','확인 질문','변경 비교','협의안','관리 대장'],
    6:['견적 요청','조건 비교','전표 대조','입고 검산','월간 보고'],
    7:['작업일보','주간 보고','안전 기록','사진대지','업무 도구'],
    8:['마감 알림','교차 시험','업무 Skill','효과 측정','확산 계획']
  };
  const stories={
    3:[['첫 공고','14시','원문','처음 찾은 시각만으로 답하면 이후 정정을 놓칩니다.'],['정정 1호','16시','변경','같은 공고번호인지 보고 바뀐 항목만 확인합니다.'],['최종 근거','1월 12일','16시','무엇이 바뀌었는지 두 원문의 위치와 함께 남깁니다.']],
    4:[['보유 장비','2대','A + B','두 대를 보유해도 이 일에 쓸 수 있는지는 별도입니다.'],['배정 확인','1대','장비 A','확정된 건 한 대입니다. B는 확답이 올 때까지 제외합니다.'],['추가 확인','2대','A + B','배정 확인서를 받은 뒤 본문과 발표의 수치를 함께 고칩니다.']],
    5:[['기존 계약','6월 30일','종료','처음에는 계약과 보증이 같은 날 끝납니다.'],['변경 합의','7월 15일','연장','계약이 늘어도 보증까지 연장됐는지 따로 확인합니다.'],['보증 대장','15일','확인 필요','갱신본이 없다면 7월 1일부터 15일까지의 증빙을 요청합니다.']],
    6:[['발주','100개','주문','발주 수량은 받기로 한 수량입니다.'],['입고 명세','96개','60 + 36','실제 명세 두 건을 합하면 네 개가 덜 들어왔습니다.'],['매입 전표','132개','중복 후보','36개짜리 명세가 한 번 더 보입니다. 삭제 전에 원전표를 확인합니다.']],
    7:[['현장 메모','계획','자재 반입','계획에 있다는 이유만으로 완료 처리하면 안 됩니다.'],['증빙 사진','반입','현장 확인','사진에서 보이는 것만 적습니다. 사진만으로 수량은 확정할 수 없습니다.'],['작업일보','수량','확인 필요','기록이 더 필요하면 확인할 항목과 담당 역할을 남깁니다.']],
    8:[['종전 업무','40분','한 건','먼저 직접 처리했을 때 걸린 시간을 잽니다.'],['자동화 후','20분','8 + 12','실행 8분에 직접 검토하고 고친 12분을 더합니다.'],['첫 달 효과','3시간','12건 기준','12건에서 줄인 240분 중 첫 설정 60분을 뺍니다.']]
  };
  const story=stories[day];
  const exhibit='<figure class="lesson-model" data-model="'+day+'"><div class="model-scene" role="img" aria-label="'+escape(story.map(r=>r.slice(0,3).join(' ')).join(' → '))+'"><img src="assets/lessons/story-'+day+'.webp" width="1600" height="810" alt="" fetchpriority="high"></div>'+
    '<figcaption><div class="model-tabs" role="group" aria-label="설명용 가상 사례">'+story.map(([label,value],i)=>'<button type="button" data-pick="'+i+'" aria-pressed="false"><span>'+label+'</span>'+value+'</button>').join(arrow)+'</div><p aria-live="polite">가상 사례 · 항목을 눌러 판단 근거를 확인하세요.</p></figcaption></figure>';
  window.HC_SESSION={day,lesson,exhibit};
  document.body.classList.add('series-day','workshop2','applied');
  document.title=dayLabel+' · '+lesson.title+' | 해천 임직원 교육';
  $('meta[name="description"]').content=lesson.subtitle;
  $('.session-date').textContent=dayLabel+'  /  '+lesson.systems;
  $('#guide-heading').textContent=lesson.title;
  $('.hero-standfirst').textContent=lesson.subtitle;
  $('.hero-actions').innerHTML='<a class="guide-action primary" href="#review">내 자료 준비하기 '+arrow+'</a><a class="quiet-action" href="#contents">수업 순서 보기</a>';
  $('.nav-material').href='#practice-1';
  $('.nav-material').textContent='첫 실습';
  $('.nav-qr').insertAdjacentHTML('beforebegin','<a class="d-secondary" href="#homework">'+(day===8?'현업 적용':'숙제')+'</a><a class="d-secondary" href="#videos">참고 영상</a>');
  $('.hero-map').outerHTML=exhibit;
  $('.brand span').textContent=day+'회차 교재';
  $('.guide-foot p span').textContent=dayLabel+' · '+lesson.title;
  $('#contents-title').textContent='수업 순서';
  $('#contents .section-heading').insertAdjacentHTML('beforeend','<p>총 180분 · 휴식 10분 포함</p>');
  lesson.cover=(scene,qr)=>'<article class="pd-cover series-cover"><div class="pd-cover-copy"><p class="session-date">'+dayLabel+'  /  '+escape(lesson.systems)+'</p><h1>'+title+'</h1><p>'+escape(lesson.question)+'</p><div class="pd-cover-actions"><button type="button" data-qr>'+qr+'참가자 교재 QR</button></div></div>'+scene+'</article>';
  document.addEventListener('click',event=>{
    const button=event.target.closest('[data-pick]');
    if(!button)return;
    const container=button.closest('.lesson-model');
    const active=button.getAttribute('aria-pressed')==='true'?-1:Number(button.dataset.pick);
    container.dataset.selected=String(active);
    container.querySelectorAll('[data-pick]').forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===active)));
    container.querySelector('p').textContent=active<0?'가상 사례 · 항목을 눌러 판단 근거를 확인하세요.':story[active][3];
    container.dispatchEvent(new CustomEvent('select-part',{bubbles:true,detail:active}));
  });
  if(location.protocol!=='file:')import('./lessons/story.js?v=13e').then(m=>m.mount(day,story)).catch(()=>{});

  const videos=window.HC_VIDEOS[day];
  const agenda=()=>'<ol class="d-agenda">'+units.filter(u=>u.min).map(unit=>
    '<li><a href="#ppt/'+window.HC_DECK.firstFor(unit.id)+'"><b>'+escape(unit.short||unit.label)+'</b><span>'+unit.min+'분 '+arrow+'</span></a></li>').join('')+'</ol>';
  const films=()=>'<div class="study-films">'+videos.map(([id,channel,name,body,language],idx)=>
    '<a target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/watch?v='+id+'"><span class="play-film" aria-hidden="true"><svg viewBox="0 0 30 30"><path d="M11 7l12 8-12 8z"/></svg></span><span><small>'+escape(channel)+(language?' · '+escape(language):'')+'</small><strong>'+escape(name)+'</strong><span>'+escape(body)+'</span></span>'+arrow+'</a>').join('')+'</div>';
  const diagram=()=>'<div class="method-plate">'+story.map(([name,value,sub,desc],i)=>'<div><span>'+name+'</span><b>'+value+'</b><p>'+desc+'</p></div>').join('')+'</div>';
  const retrieval=()=>'<ol class="retrieval-flow">'+[
    ['folder','내 PC · 입력','03_입력자료 / 검색대상','허용된 TXT 사본만 넣습니다.'],
    ['pc','내 PC · 검색','검색시작.bat → 색인.json','일치한 줄에서 문서명과 위치를 봅니다.'],
    ['cloud','회사 계정 · 답변','질문과 선택한 발췌','보내도 되는 문장만 골라 붙입니다.']
  ].map(([img,stage,name,detail])=>'<li><img src="lessons/security/images/'+img+'.webp" alt=""><div><small>'+stage+'</small><strong>'+name+'</strong><span>'+detail+'</span></div></li>').join('')+'</ol>';
  lesson.visual=name=>({agenda,films,diagram,retrieval})[name]();

  const exercise=(page,instructor=false)=>({...attachLinks(page),...(instructor?{audience:'instructor'}:{copyTitle:'Claude Code에서 내 업무로 실습하기',copyAction:'요청문 복사'})});
  const taskTitle=day===8?'현업 적용':'숙제';
  const units=[
    {id:'agenda',label:'수업 순서',pages:[{deckOnly:true,title:'오늘의 수업',body:lesson.subtitle+'\n\n180분 · 휴식 10분 포함',visual:'agenda'}]},
    {id:'review',label:'지난 과제와 오늘 쓸 자료',short:'과제와 자료 확인',min:20,title:'지난 결과에서 출발합니다',lead:lesson.warmup,pages:[
      {deckOnly:true,title:'지난번에 어디까지 해 보셨나요?',body:lesson.warmup,points:lesson.outputs},
      {id:'prepare',title:'내 자료 한 건을 준비하세요',body:lesson.prepare,pairs:[
        ['사용 전 확인','회사 기준과 거래처 약정상 처리 가능한 사본에서 필요한 부분만 남깁니다. 정보는 Claude에 보내기 전에 가립니다.'],
        ['이전 작업이 없다면','승인된 자료가 없을 때는 공개 가능한 항목명과 가상 값으로 시작하세요. 아래에 자료가 없는 분을 위한 별도 예시도 있습니다.'],
        ['작업 위치','Code에서 회사 조직과 Local을 확인하고 실습에서 안내하는 폴더만 엽니다. 원본과 결과물은 따로 보관합니다.']],
        links:[['2회차 자료 보호 구성도','lessons/security/index.html#map']]},
      {id:'method',title:lesson.question,body:'아래 가상 사례에서 판단에 필요한 값과 근거를 찾아보세요.',visual:'diagram'},
      {guideOnly:true,title:'이번 시간에 남길 결과물',points:lesson.outputs}
    ]},
    {id:'basics',label:'업무 원리와 도구 사용법',short:'개념과 사용법',min:30,title:'실습 전에 확인할 원리',lead:'내 업무에서 그대로 쓸 수 있는 규칙과 담당자가 판단할 부분을 구분합니다.',pages:lesson.concepts.map(attachLinks)}
  ];
  if(day===3)units.find(u=>u.id==='basics').pages.splice(1,0,{
    title:'어디까지 내 PC에서 처리할까요?',
    body:'도구를 만드는 대화를 마친 뒤 탐색기에서 검색을 실행합니다. 아래는 외부 통신이 없는 도구로 확인한 경우의 흐름입니다.\n\n사람이 고른 문장을 Claude에 보내는 순간 그 내용이 PC 밖으로 나갑니다. 보내기 전 회사 기준을 다시 확인하세요.',
    visual:'retrieval',links:[['데이터 흐름 자세히 보기','lessons/security/index.html#map']]
  });
  const evidence={'assets/safety-manual.pdf#page=11':'assets/lessons/review.png'};
  for(const [name,numbers] of [['gntp',[4,5,7,10,12,13,14,18,19]],['port',[7,9,14]]]){
    for(const page of numbers)evidence['assets/'+name+'.pdf#page='+page]='assets/lessons/demos/'+name+'-'+page+'.webp';
  }
  lesson.labs.forEach((lab,i)=>{
    const number=i+1, id='practice-'+number, demo=lab.demo;
    const pages=[exercise({...lab,title:lab.title,id:id+'-task',body:lab.instruction})];
    if(lab.tip)pages[0].do=lab.tip;
    if(lab.tip)pages.push({title:'이 단계에서 주의할 점',body:lab.tip,deckOnly:true});
    if(lab.followup)pages.push(exercise({...lab.followup,id:id+'-again'}));
    pages.push({id:id+'-check',title:exerciseLabels[day][i]+' · 결과 확인',pairs:lab.checks});
    const source=demo.link?.[1], clip=evidence[source];
    if(clip||demo.image){
      const caption=demo.caption||demo.link?.[0]||demo.title;
      pages.push({audience:'instructor',title:demo.title,body:demo.body,image:demo.image||clip,alt:caption,caption,links:linkList(demo)});
    }
    pages.push(exercise({...demo,id:id+'-show'},true));
    pages.push({audience:'instructor',title:'시연 결과 확인',body:demo.title,pairs:demo.pairs,links:linkList(demo)});
    units.push({id,short:'실습 '+number+' · '+exerciseLabels[day][i],label:'실습 '+number+' · '+lab.title,title:lab.title,lead:lab.instruction,min:lab.minutes,pages});
    if(number===2)units.push({id:'break',label:'휴식',min:10,pages:[{deckOnly:true,pauseTitle:'10분 쉬어 갑니다',pauseBody:'원본과 현재 결과가 따로 저장됐는지 확인하세요. 자리를 비울 때 Windows 키와 L을 함께 눌러 화면을 잠급니다.'}]});
  });
  const record=['시험 기록지 받기 · CSV','assets/practice/check-'+day+'.csv'];
  units.push({id:'finish',label:'결과 확인과 '+taskTitle,min:20,title:'다른 자료로 다시 시험합니다',lead:'결과가 달라졌다면 어디에서 달라졌는지 원문까지 다시 찾아보세요.',pages:[
    {title:'오늘의 결과물',points:lesson.outputs},
    {id:'homework',title:day===8?'교육 후 일주일 안에 해 볼 일':'숙제 · 내 업무로 한 번 더',body:lesson.homework,pairs:lesson.tests,links:[record]},
    {id:'next-class',title:day===8?'부서 회의에 가져갈 것':'다음 수업 준비',body:lesson.bridge,links:[['복습 영상 세 편','#videos']]}
  ]},{id:'videos',label:'복습용 유튜브',title:'수업 뒤 다시 볼 장면',lead:'영상은 새 탭에서 열립니다. 영상 속 다른 서비스와 설치 과정은 선택 사항입니다.',pages:[{guideOnly:true,title:'무엇을 확인하며 볼까요?',visual:'films'}]});
  window.HC_COURSE=units;
  window.HC_PRACTICE={};
  lesson.decorate=chapters=>{
    const items=document.querySelectorAll('#contents-links li');
    chapters.forEach((chapter,index)=>{
      const section=$('#'+chapter.id);
      section.querySelector('h2').insertAdjacentHTML('afterbegin','<span class="chapter-no">'+String(index+1).padStart(2,'0')+'</span> ');
      items[index].querySelector('a').insertAdjacentHTML('beforeend',arrow);
      if(!chapter.id.startsWith('practice-'))return;
      const number=Number(chapter.id.split('-')[1]);
      const first=section.querySelector('.lesson-page');
      first.querySelector('h3').textContent='실습 '+number+' · 내 자료로 시작하기';
      first.querySelector('.lesson-body')?.remove();
      first.insertAdjacentHTML('afterbegin','<a class="sample-return" href="#sample-'+number+'">대체 자료 사용 중 · 실습 '+number+' 예시로 이동 ↑</a>');
    });
    $('#practice-2').insertAdjacentHTML('afterend','<aside class="d-intermission"><div class="g-wrap"><strong>10분 휴식</strong><span>자리를 비울 때는 Windows 키와 L을 눌러 화면을 잠가 주세요.</span><a href="#practice-3">다음 실습 '+arrow+'</a></div></aside>');
    $('#instructor').hidden=true;
    mountSamples();
  };
  function mountSamples(){
    const panel=document.createElement('details');
    panel.id='sample';
    const samples=lesson.samples;
    const links=entry=>linkList(entry).map(([label,url])=>'<a href="'+escape(url)+'" '+(/\.(zip|txt|csv|hwpx)$/.test(url)?'download':'target="_blank" rel="noopener noreferrer"')+'>'+escape(label)+'</a>').join('');
    panel.innerHTML='<summary><span>사용할 자료가 없는 분만 <b>가상 자료로 연습하기</b></span><span class="sample-toggle"><span>펼치기</span><span>접기</span> ↕</span></summary>'+
      '<nav class="lesson-links">'+samples.map((_,i)=>'<a href="#sample-'+(i+1)+'">실습 '+(i+1)+'</a>').join('')+'</nav>'+
      samples.map((lab,i)=>{
        const n=i+1;
        return '<section id="sample-'+n+'"><h3>'+n+'. '+escape(lab.title)+'</h3><p>'+escape(lab.instruction)+'</p>'+
          (linkList(lab).length?'<div class="lesson-links">'+links(lab)+'</div>':'')+
          [lab,lab.followup,lab.test?{prompt:lab.test,title:'새 대화에서 확인'}:null].filter(v=>v?.prompt).map(s=>
          '<section class="copy-panel"><div><strong>'+escape(s===lab?'가상 자료용 요청문':s.title)+'</strong><button type="button" data-prompt="'+escape(s.prompt)+'">요청문 복사</button></div><pre>'+escape(s.prompt)+'</pre></section>').join('')+
          '<dl class="sample-tree">'+lab.checks.map(([k,v])=>'<div><dt>'+escape(k)+'</dt><dd>'+escape(v)+'</dd></div>').join('')+'</dl>'+
          '<div class="lesson-links"><a href="#practice-'+n+'">기본 실습 '+n+' 보기</a><a href="#practice-'+n+'-check">결과 확인</a><a href="'+(n===samples.length?'#homework':'#sample-'+(n+1))+'">'+(n===samples.length?taskTitle:'다음 예시')+' '+arrow+'</a></div></section>';
      }).join('');
    $('#review .chapter-reading').append(panel);
    const reveal=hash=>{if(panel.contains(document.getElementById(hash.slice(1))))panel.open=true;};
    reveal(location.hash);
    window.addEventListener('hashchange',()=>reveal(location.hash));
    document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#sample"]');if(a)reveal(a.hash);});
  }
})();
