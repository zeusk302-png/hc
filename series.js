(function prepareLesson() {
  'use strict';
  const titles = ['AI 첫걸음', '공무 문서', '입찰 분석', '제안서', '계약 검토', '구매 대조', '시공 기록', '팀 자동화'];
  const requested = Number(new URLSearchParams(location.search).get('day'));
  const day = window.HC_LESSONS[requested] ? requested : 1;
  const lesson = window.HC_LESSONS[day];
  const menu = document.querySelector('#sessions');
  titles.forEach((title, index) => {
    const number = index + 1;
    const link = document.createElement('a');
    link.href = number === 1 ? './' : '?day=' + number;
    if (day === number) link.setAttribute('aria-current', 'page');
    link.innerHTML = '<span>' + number + '회</span><b>' + title + '</b>';
    menu.append(link);
  });
  if (!lesson) return;

  // These short exhibits are fictional teaching examples, also shown on the cover slide.
  const exhibits = {
    2: ['다우오피스 · 기안 연습', '장비 임차 품의서', [
      ['현장', '가람항 자재 반입'],
      ['임차 내역', '지게차 2대 · 12월 18일 하루'],
      ['임차료', '견적 대기'],
      ['붙임', '견적서 수령 후 첨부']
    ], '지난달 품의서의 금액을 이번에도 써도 될까요?'],
    3: ['입찰 검토표 · A-17', '정정된 시각은 하나입니다', [
      ['현장설명', '1월 8일'],
      ['투찰 마감', '<del>1월 12일 14시</del> <ins>16시</ins>'],
      ['개찰', '1월 13일 10시']
    ], '공고 1쪽과 정정문 1쪽을 함께 확인합니다.'],
    4: ['기술제안서 · A-17', '평가표에서 목차까지', [
      ['평가 기준', '무엇을 평가하는가?'],
      ['수행 계획', '누가 어떤 순서로 수행하는가?'],
      ['증빙 자료', '이 문장을 입증할 자료가 있는가?']
    ], '평가 항목 하나를 골라 본문과 증빙을 짝지어 봅니다.'],
    5: ['계약 관리 대장 · C-17', '계약은 연장됐습니다', [
      ['변경 전', '6월 30일'],
      ['변경 후', '7월 15일'],
      ['보증서 만료', '6월 30일'],
      ['갱신본', '아직 받지 못함']
    ], '7월 1일부터 15일까지의 보증은 무엇으로 확인할까요?'],
    6: ['구매 대조표 · PO-01', '발주 100개, 입고는 몇 개?', [
      ['발주서', '100개'],
      ['명세 T01', '60개 · 4월 12일'],
      ['명세 T02', '36개 · 4월 14일'],
      ['미입고', '100 − (60 + 36) = 4개']
    ], '전표에 같은 명세번호가 두 번 보이면 원본부터 확인합니다.'],
    7: ['동백부두 · 사진대지 연습', '자재 반입', [], '2026. 12. 14.  /  교육용 AI 생성 사진'],
    8: ['팀 공유 · 검수 기록', '다른 사람도 같은 답을 얻을까요?', [
      ['입력', '발주 수량과 실제 입고 기록'],
      ['기준', '기록이 없으면 미확인으로 표시'],
      ['재시험', '다른 팀원이 새 자료로 확인']
    ], '걸린 시간과 직접 고친 항목을 함께 남깁니다.']
  };
  const [overline, heading, rows, note] = exhibits[day];
  const exhibit = '<figure class="work-sample"><div class="sample-page"><div class="sample-meta"><span>' +
    overline + '</span><span>가상 사례</span></div><strong>' + heading + '</strong>' +
    (day === 7 ? '<img src="assets/practice/delivery.jpg" alt="자재가 든 나무 상자를 반입한 모의 현장">' :
      '<dl>' + rows.map(([term, value]) => '<div><dt>' + term + '</dt><dd>' + value + '</dd></div>').join('') + '</dl>') +
    '<figcaption>' + note + '</figcaption></div></figure>';

  window.HC_SESSION = {day, lesson, exhibit};
  document.body.classList.add('series-day');
  document.title = day + '회 · ' + lesson.title + ' | 해천 임직원 교육';
  document.querySelector('meta[name="description"]').content = lesson.subtitle;
  document.querySelector('.session-date').textContent = day + '회  /  ' + lesson.systems;
  document.querySelector('#guide-heading').textContent = lesson.title;
  document.querySelector('.hero-standfirst').textContent = lesson.subtitle;
  document.querySelector('.guide-action.primary').href = '#practice-1';
  document.querySelector('.guide-action.primary').firstChild.textContent = '첫 실습으로';
  document.querySelector('.nav-material').href = '#practice-1';
  document.querySelector('.hero-map').outerHTML = exhibit;
  document.querySelector('.guide-foot p span').textContent = day + '회 · ' + lesson.title;
  const pedagogy = [
    '공통 양식과 이번 문서의 사실을 구분합니다.',
    '공고문과 정정문에서 같은 항목을 나란히 찾습니다.',
    '평가자가 확인할 근거를 목차 옆에 적습니다.',
    '서명본과 검토안의 상태를 구분합니다.',
    '원본 명세와 수식으로 금액과 수량을 검산합니다.',
    '계획과 실제 기록을 구분해 옮깁니다.',
    '반복할 규칙과 사람이 확인할 예외를 정합니다.'
  ];
  const lessonLinks = entry => entry.link ? [entry.link] : [];
  const units = [
    {id:'review', label:'이전 과제 점검', title:'지난 작업 돌아보기', pages:[
      {title:'어느 부분을 직접 고쳤나요?', body:lesson.warmup,
        pairs:[['오늘 만들 결과', lesson.outputs.join(' · ')], ['사용할 자료', '교재에 있는 연습 자료를 사용합니다. 현업에 적용할 때는 회사에서 승인한 업무와 자료 범위를 확인하세요.']]}
    ]},
    {id:'basics', label:'기본 원리와 도구 사용법', title:'시작하기 전에', lead:pedagogy[day-2],
      pages:lesson.concepts.map(entry => ({...entry,links:lessonLinks(entry)}))}
  ];
  if (day === 2) units[1].pages.unshift({
    title:'회사 Team에서는 어떤 자료를 쓸 수 있나요?',
    body:'회사 Team의 입력과 답변은 상용 약관상 고객 기밀로 취급되며 기본적으로 모델 학습에 쓰이지 않습니다. 서비스 제공을 위해 기록이 보관되고 해외에서 처리될 수 있습니다.',
    pairs:[
      ['단가 비교', '사내 기준과 거래처 약정이 허용한 견적 비교라면 수량·단가·운반비를 남깁니다. 납기만 묻는 경우에는 금액도 뺍니다.'],
      ['개인정보', '회사가 처리 목적과 근거, 위탁·국외 이전 요건을 확인한 범위에서 필요한 정보만 씁니다. 견적 비교에는 개인 휴대전화와 서명이 필요하지 않습니다.'],
      ['발주처 자료', '외부 처리를 제한하는 과업 자료는 계약 조항과 필요한 승인을 확인한 다음 사용합니다.']
    ],
    links:[['상용 약관 B·E', 'https://www.anthropic.com/legal/commercial-terms'],['대화 보관 기준', 'https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data'],
      ['처리위탁 · 제26조','https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1034265383'],
      ['국외 이전 · 제28조의8', 'https://law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1029331979']]
  });
  const basics = units[1].pages;
  const screenshots = {
    2: [
      ['새 결재에서 양식 찾기','왼쪽 위의 새 결재 진행을 누르고, 양식 목록에서 일반 → 업무기안을 선택합니다. 오른쪽 제목과 기안부서를 확인합니다.','daou-form','다우오피스 도움말 · 새 결재 진행과 업무기안 선택',2],
      ['어느 칸에 붙여넣을까요?', '가운데 편집 도구 아래가 본문입니다. 결재선과 제목은 따로 확인하세요. 아래쪽에 첨부할 파일이 실제로 있는지도 살펴봅니다.','daou-draft','다우오피스 도움말 · 업무기안 예시 양식',2]
    ],
    3: [['기존 대화를 옮기기 전 확인할 것','대화를 프로젝트로 옮길 때는 대상 이름과 공유 범위를 먼저 확인하세요. 같은 조직 안에서도 공고마다 자료 열람 대상이 다를 수 있습니다.','project-choice','Claude 도움말 · 프로젝트 이동 창의 Shared 표시',1]],
    5: [['질문할 문구를 선택하고 메모 열기','문서 사본에서 “검사 후 즉시” 부분을 선택합니다. 화면 위쪽 메모를 눌러 “검사 신청일과 합격일 중 언제부터 계산합니까?”라고 적어 보세요.','word-comment','Microsoft 지원 · Word에서 메모 창을 여는 위치',2]],
    7: [['사진을 넣기 전에 폴더부터 확인하기','Code에서 새 대화를 열고 실습용 폴더를 선택합니다. 그 안에 현장사진 폴더가 있는지 탐색기에서 먼저 확인하세요. 새 결과 파일도 같은 실습 폴더에 저장합니다.','ui-folder','Windows 폴더 선택 예시 · 이번에는 압축을 푼 상위 폴더를 선택합니다.',2]]
  };
  for (const [title,body,file,caption,concept] of screenshots[day] || []) {
    const image = file === 'ui-folder' ? 'assets/ui-folder.webp' : 'assets/lessons/'+file+'.png';
    basics.push({title,body,caption,image,alt:caption,links:lessonLinks(lesson.concepts[concept])});
  }
  if (day === 4) basics.push({
    title:'본문 12쪽을 나누는 방법', body:'A-17의 정성평가 60점을 기준으로 배분했습니다. 조사 방법은 20점이므로 12쪽 중 4쪽을 씁니다.',
    chart:[['과업 이해 · 2쪽',16.7],['조사 방법 · 4쪽',33.3],['일정 · 2쪽',16.7],['안전관리 · 2쪽',16.7],['성과품 관리 · 2쪽',16.7]],
    chartLabel:'전체 12쪽 중 항목별 분량 비율 · 소수 첫째 자리 반올림'
  });
  if (day === 6) basics.push({
    title:'같은 명세가 두 번 보입니다', body:'입고는 명세서 두 장으로 확인합니다. 매입장의 A03이 취소 또는 정정 건인지 원전표를 확인하기 전까지 삭제하지 않습니다.',
    table:[['전표','명세','수량','검토'],['A01','T01','60개','입고 1차'],['A02','T02','36개','입고 2차'],['A03','T02','36개','중복 후보']],
    note:'실제 입고 96개  /  전표 수량의 단순 합계 132개'
  });
  if (day === 8) basics.push({
    title:'폴더 안에서 이 파일을 확인합니다', body:'실습 3에서 만든 ZIP을 풀고 quote-check 폴더에서 SKILL.md를 메모장으로 열어 보세요. 두 구분선 사이에 이름과 설명이 있고 그 아래부터 처리 순서가 이어집니다.',
    code:'---\nname: quote-check\ndescription: 자재 견적의 납기와 총액을 비교할 때 사용\n---\n\n# 견적 비교\n1. 품목·규격·수량과 세금 기준을 맞춘다.\n2. 수량 × 단가에 별도 운반비를 한 번 더한다.\n3. 납기나 금액이 비면 확인 필요로 남긴다.',
    links:lessonLinks(lesson.concepts[1])
  });
  const evidence = {
    'assets/gntp.pdf#page=5': ['registration','경남TP · PDF 5쪽','업종 등록 마감의 기준이 되는 날짜와 업종코드 1169를 찾습니다.'],
    'assets/gntp.pdf#page=18': ['evaluation','경남TP · PDF 18쪽','정성평가 배점만 읽어 봅니다. 같은 항목 안에서 두 줄로 나뉜 배점을 합산합니다.'],
    'assets/port.pdf#page=14': ['security','항만 설계서 · PDF 14쪽','9항의 승인 주체와 10항의 분류 기준을 찾습니다. 실제 과업 자료를 외부 AI에서 처리할 수 있는지는 이 조항과 발주청의 승인 범위를 확인합니다.'],
    'assets/safety-manual.pdf#page=11': ['review','건설공사 안전관리 매뉴얼 · PDF 11쪽','검토·확인, 제출, 승인서 발급을 각각 누가 하는지 원문에서 짚어 봅니다.']
  };
  const tasks = {};
  lesson.labs.forEach((lab, index) => {
    const number = index + 1;
    const id = 'practice-' + number;
    const demo = lab.demo;
    const title = '시연 · ' + demo.title;
    const exercise = '실습 ' + number + '. ' + lab.title;
    const links = lessonLinks(lab);
    const demoLinks = lessonLinks(demo);
    tasks[id] = [
      {id:id+'-task', title:lab.title, body:lab.instruction, prompt:lab.prompt, links, test:lab.test},
      {id:id+'-check', title:'내 결과와 대조하기', pairs:lab.checks}
    ];
    const pages = [{title:demo.title, body:demo.body, prompt:demo.prompt, links:demoLinks}];
    const source = evidence[demo.link?.[1]];
    if (source) {
      const [image,caption,body] = source;
      pages.push({title:caption, body, image:'assets/lessons/'+image+'.png', alt:body,caption:'시연 원문 발췌 · '+caption, links:demoLinks});
    }
    pages.push({title:'시연 결과에서 확인할 점', body:demo.title, pairs:demo.pairs, links:demoLinks});
    units.push({id, title, label:demo.title, exercise, audience:'instructor', pages});
  });
  units.push({id:'finish', label:'산출물 확인과 현업 과제', title:'오늘 만든 자료 정리하기', pages:[
    {title:'오늘의 산출물', points:lesson.outputs},
    {title:day === 8 ? '부서에 적용하기' : '다음 수업까지 해 볼 일', body:lesson.homework,
      pairs:[[day === 8 ? '교육 후' : '다음 회차',lesson.bridge]]}
  ]});
  window.HC_PRACTICE = tasks;
  window.HC_COURSE = units;
})();
