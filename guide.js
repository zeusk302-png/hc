'use strict';

window.HC_INSTRUCTOR = {
  name: '김세영',
  english: 'Hugo Seyoung kim',
  photo: 'assets/kim-seyoung.png',
  facts: [
    ['', ['現 ㈜파운드리머 부사장', '現 휴고스튜디오 대표', '前 ㈜그리드위즈 선임 연구원', '前 수협중앙회 전산직']],
    ['', ['부산대학교 대학원 정보융합학과 인공지능 전공', '시각 지능 및 인지 연구실', '부산대학교 공과대학 정보컴퓨터 공학부']],
    ['주요 연구 분야', ['컴퓨터 비전, 모델 경량화, 엣지 AI']],
    ['주요 사업 분야', ['스마트 팩토리 시스템 설계 및 구현', '온프레미스 서버 구축 및 사내 AI Agent 개발', 'AI Agent 컨설팅 및 교육']]
  ],
  teaching: [
    ['공기업·기업 교육', [
      ['주택도시보증공사(HUG)', '임직원 대상 Claude·AI 에이전트 업무 자동화 실습'],
      ['경남테크노파크', '도내 기업 대상 AI Agent 활용 교육']
    ]],
    ['대학교', [
      ['경남대학교', '교원 대상 생성형 AI 활용 실습'],
      ['연성대학교 교수혁신센터', '교수역량강화 특강 · AI Agent, MCP, 바이브코딩'],
      ['서울과학기술대학교', '교수역량강화 특강 · AI Agent, MCP, 바이브코딩'],
      ['울산대학교', '교직원 대상 AI 에이전트 활용 · 공공데이터 업무 자동화']
    ]],
    ['교원 연수', [
      ['부산교육청', '교원을 위한 Unity 입문 · UCU Artist 자격 대비'],
      ['부산보건고등학교', '교직원 대상 AI 에이전트 활용 연수']
    ]],
    ['국비교육', [
      ['미래 일경험 프로젝트', '바이브 코딩 기반 피지컬 AI 교육'],
      ['부산대학교 소프트웨어교육원', 'K-Digital Training 프로젝트 멘토·심사위원'],
      ['부산청년잡카페', '바이브코딩으로 개인 브랜딩 사이트 제작'],
      ['부산경영자협회 청년잡센터', '바이브코딩으로 웹페이지 만들기']
    ]]
  ]
};

(function renderGuide(course, instructor) {
  function escape(text) {
    return String(text ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[char]));
  }
  const lineIcon = (path) => '<svg class="g-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="'+path+'"/></svg>';
  const arrow = lineIcon('M4 12h15m-6-6 6 6-6 6');
  const external = lineIcon('M6 18 18 6M7 6h11v11');
  const zoom = lineIcon('M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6');
  const copy = lineIcon('M8 8h12v13H8z M15 5V3H4v14h1');

  function list(items) {
    return '<ul class="lesson-points">'+items.map(x => '<li>'+escape(x)+'</li>').join('')+'</ul>';
  }
  function pairs(items) {
    return '<dl class="lesson-pairs">'+items.map(([key, value]) =>
      '<div><dt>'+escape(key)+'</dt><dd>'+escape(value)+'</dd></div>').join('')+'</dl>';
  }
  function percentageChart(items) {
    return '<ul class="lesson-chart" aria-label="업무별 현재 AI 사용 응답 비율">'+items.map(([label, percent]) =>
      '<li><span>'+escape(label)+'</span><i aria-hidden="true"><i style="width:'+Math.max(0, Math.min(100, Number(percent)))+'%"></i></i><b>'+escape(percent)+'%</b></li>'
    ).join('')+'</ul>';
  }
  function figure(page) {
    const src = escape(page.image);
    const alt = escape(page.alt || page.title);
    const picture = '<img loading="lazy" decoding="async" src="'+src+'" alt="'+alt+'">';
    const responsive = page.mobileImage ? '<picture><source media="(max-width: 640px)" srcset="'+escape(page.mobileImage)+'">'+picture+'</picture>' : picture;
    return '<figure class="lesson-figure"><button type="button" data-image="'+src+'" data-alt="'+alt+'" aria-label="'+alt+' 크게 보기">'+
      responsive+'<span class="zoom-icon">'+zoom+'</span></button>'+
      (page.caption ? '<figcaption>'+escape(page.caption)+'</figcaption>' : '')+'</figure>';
  }
  function prompt(value, instructor, isChecklist) {
    const title = isChecklist ? '내 문서에 보관할 입력 기준' : instructor ? '강사가 Claude에 붙여넣을 예문' : 'Claude에 붙여넣을 예문';
    const action = isChecklist ? '기준표 복사' : '예문 복사';
    return '<section class="copy-panel"><div><strong>'+title+'</strong><button type="button" data-prompt="'+escape(value)+'">'+copy+action+'</button></div>'+
      '<pre>'+escape(value)+'</pre></section>';
  }
  function resources(links) {
    return '<div class="lesson-links">'+links.map(([label, href]) => {
      const isExternal = /^https?:\/\//.test(href);
      const download = ['assets/practice/CLAUDE.md','assets/changwon-brief.txt','assets/demo/gntp.pdf','assets/demo/port.pdf'].includes(href) ? ' download="'+escape(href.split('/').pop())+'"' : '';
      return '<a href="'+escape(href)+'"'+(isExternal ? ' target="_blank" rel="noopener noreferrer"':'')+download+'>'+escape(label)+(isExternal?external:arrow)+'</a>';
    }).join('')+'</div>';
  }
  function article(page, unitId, index, instructor = false) {
    const anchor = page.id || unitId+'-p-'+(index+1);
    return '<article class="lesson-page" id="'+anchor+'" aria-labelledby="'+anchor+'-title">'+
      '<h3 id="'+anchor+'-title">'+escape(page.title)+'</h3>'+
      (page.body ? '<p class="lesson-body">'+escape(page.body)+'</p>' : '')+
      (page.image ? figure(page) : '')+
      (page.chart?.length ? percentageChart(page.chart) : '')+
      (page.points?.length ? list(page.points) : '')+
      (page.pairs?.length ? pairs(page.pairs) : '')+
      (page.prompt ? prompt(page.prompt, instructor, page.id === 'participant-input-rules') : '')+
      (page.do && !instructor ? '<p class="practice-direction">'+escape(page.do)+'</p>' : '')+
      (page.worksheet ? worksheet(page.worksheet) : '')+
      (page.links?.length ? resources(page.links) : '')+
      '</article>';
  }
  function worksheet(rows) {
    const [head,...fields] = rows;
    const tsv = rows.map(row=>row.join('\t')).join('\n');
    return '<section class="worksheet"><h4>내 업무 흐름 진단표</h4><p>쓰는 시스템에 표시하고 반복 업무를 적으세요. 종이에 옮기거나 빈 엑셀 시트의 A1 칸에 붙여넣을 수 있습니다.</p><button type="button" data-prompt="'+escape(tsv)+'">'+copy+'엑셀용 빈 양식 복사</button>'+
      '<div class="worksheet-scroll" tabindex="0" aria-label="진단표 가로로 보기"><table><thead><tr>'+head.map(key=>'<th scope="col">'+escape(key)+'</th>').join('')+'</tr></thead><tbody>'+
      fields.map(row=>'<tr><th scope="row">'+escape(row[0])+'</th>'+row.slice(1).map(()=>'<td></td>').join('')+'</tr>').join('')+'</tbody></table></div></section>';
  }
  function chapter(unit) {
    const time = escape(unit.start)+'–'+escape(unit.end);
    if (unit.id === 'break') {
      return '<section class="break-band" id="break"><div class="g-wrap">'+
        '<div><time>'+time+'</time><h2>'+escape(unit.label)+'</h2></div><p>'+escape(unit.lead)+'</p></div></section>';
    }
    const tasks = window.HC_PRACTICE[unit.id] || [];
    const instructor = unit.audience === 'instructor';
    const taskHeading = tasks.length ? '<h3 class="track-heading">참가자 개인 실습</h3>' : '';
    const demoHeading = instructor ? '<h3 class="track-heading demo-heading" id="'+escape(unit.id)+'-demo">강사 시연 · '+escape(unit.title)+'</h3>' : '';
    return '<section id="'+escape(unit.id)+'" class="guide-chapter" aria-labelledby="'+escape(unit.id)+'-title"><div class="g-wrap chapter-layout">'+
      '<div class="chapter-side"><div class="chapter-sticky"><time>'+time+'</time><h2 id="'+escape(unit.id)+'-title">'+escape(tasks.length ? tasks[0].title : unit.title)+'</h2>'+
      '<p>'+escape(unit.lead)+'</p><a class="toc-return" href="#contents">수업 차례 ↑</a></div></div>'+
      '<div class="chapter-reading">'+taskHeading+tasks.map((page,i)=>article(page,unit.id,i)).join('')+demoHeading+
      unit.pages.map((page,i)=>article(page,unit.id,i,instructor)).join('')+'</div></div></section>';
  }
  const toc = document.querySelector('#contents-links');
  const tracks = {
    setup: ['Windows 설치 및 빈 연습 폴더 준비','설치 화면과 수업 흐름 안내'],
    intro: ['내 업무에 해당하는 AI 활용 사례 고르기','생성형 AI 원리와 현업 활용 사례'],
    priority: ['반복 업무 5개 진단 · 1~5순위 정하기','경남TP 입찰을 예로 기한 찾기 시연'],
    login: ['초대받은 회사 Team으로 로그인','개인 공간과 회사 작업공간 구별'],
    privacy: ['데이터 설정 확인 · 입력할 문장 가려보기','가명·익명 차이와 비식별 처리 전후 비교'],
    code: ['빈 폴더 열기 · 첫 문장 복사해 보내기','Code의 입력칸과 파일 첨부 위치'],
    concepts: ['첫 세션을 마치고 사용량 확인','토큰·컨텍스트·사용 한도 설명'],
    break: ['휴식 · 11시 5분 재개','설치·로그인 개별 도움'],
    prompt: ['공지 3줄 요약 · 할 일과 기한표','경남TP 입찰 브리핑 · 창원 448쪽 자료 탐색'],
    models: ['회의 메모를 회의록으로 정리','모델 · Effort · Plan 모드 비교'],
    memory: ['회의록을 다우오피스 업무보고로 전환','항만 설계서로 지침 적용 전후 비교'],
    work: ['자동화 우선순위 5개와 AI 입력 기준 정리','산출물 점검과 다음 회차 안내']
  };
  toc.innerHTML = '<div class="agenda-head"><span>시간</span><span>참가자가 하는 일</span><span>강사가 보여줄 내용</span></div>'+course.map(unit => {
    const tasks = window.HC_PRACTICE[unit.id] || [];
    const [task,demo] = tracks[unit.id];
    const demoId = unit.audience === 'instructor' ? unit.id+'-demo' : unit.id === 'priority' ? 'priority-p-3' : unit.id;
    return '<div class="agenda-row"><time>'+escape(unit.start)+'–'+escape(unit.end)+'</time>'+
      '<a href="#'+escape(tasks[0]?.id || unit.id)+'"><small>참가자</small>'+escape(task)+'</a>'+
      '<a href="#'+escape(demoId)+'"><small>강사</small>'+escape(demo)+'</a></div>';
  }).join('');
  document.querySelector('#units').innerHTML = course.map(chapter).join('');

  const facts = instructor.facts.map(([label, lines])=>'<section>'+(label ? '<h3>'+escape(label)+'</h3>' : '')+
    lines.map(line=>'<p>'+escape(line)+'</p>').join('')+'</section>').join('');
  const history = instructor.teaching.map(([label, entries])=>'<section><h4>'+escape(label)+'</h4><dl>'+
    entries.map(([org,detail])=>'<div><dt>'+escape(org)+'</dt><dd>'+escape(detail)+'</dd></div>').join('')+'</dl></section>').join('');
  document.querySelector('#instructor-profile').innerHTML = '<div class="instructor-bio"><figure>'+
    '<img src="'+escape(instructor.photo)+'" alt="'+escape(instructor.name)+' 강사" loading="lazy" width="1280" height="1920">'+
    '<figcaption><strong>'+escape(instructor.name)+'</strong><span lang="en">'+escape(instructor.english)+'</span></figcaption></figure>'+
    '<div class="instructor-facts">'+facts+'</div></div>'+
    '<div class="instructor-history"><h3>주요 출강·교육 이력</h3><div class="history-columns">'+history+'</div></div>';
})(window.HC_COURSE || [], window.HC_INSTRUCTOR);
