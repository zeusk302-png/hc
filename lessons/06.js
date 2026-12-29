// 6회차. guide.js와 deck.js가 이 원고를 공유한다. 요청문 원본은 6/practice.js.
(() => {
  'use strict';
  if (Number(new URLSearchParams(location.search).get('day')) !== 6) return;
  const tasks = window.HC6_PRACTICE;
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const pad = n => String(n).padStart(2,'0');
  const arrow = '<svg class="g-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6"/></svg>';
  const org = 'https://github.com/legalize-kr/';
  const gh = org+'legalize-kr';
  const agents = 'https://code.claude.com/docs/ko/sub-agents';
  const law = 'https://www.law.go.kr/';
  const nts = 'https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?cntntsId=239047&mi=40608';
  const refs = items => '<div class="b5-refs">'+items.map(([label,url])=>
    `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`).join('')+'</div>';
  const zip = (id,name) => `<a class="h6-get" href="assets/day6/hc06-${id}.zip?v=6rag2" download>${name} ↓</a>`;
  const visual = {};
  function page(id,title,body,html) {
    visual[id]=html;
    return {id,title,body,visual:id};
  }
  const unit = (id,min,label,title,lead,pages)=>({id,min,label,short:label,title,lead,pages});
  const plate = (caption,html,note='') =>
    `<figure class="ep-example b5-plate"><figcaption>${caption}</figcaption>${html}${note?'<p class="ep-note">'+note+'</p>':''}</figure>`;
  const rows = items => '<dl class="b5-lines">'+items.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')+'</dl>';
  function table(head,items){
    return '<table class="b5-grid"><thead><tr>'+head.map(h=>'<th scope="col">'+h+'</th>').join('')+
      '</tr></thead><tbody>'+items.map(row=>'<tr>'+row.map((v,i)=>i?'<td>'+v+'</td>':'<th scope="row">'+v+'</th>').join('')+'</tr>').join('')+'</tbody></table>';
  }
  const pic = (path,caption,w,h) => `<figure class="b5-shot"><img src="assets/${path}" width="${w}" height="${h}" alt="${caption}"><figcaption>${caption}</figcaption></figure>`;
  const send = (label,text,action='요청문 복사') =>
    `<section class="copy-panel b5-copy"><div><strong>${esc(label)}</strong><button type="button" data-prompt="${esc(text)}">${action}</button></div>`;
  function step(n,preview) {
    const {title,how,text,done,help}=tasks[n-1];
    const content=preview?
      `<p class="h6-preview">${esc(preview)}</p><details class="h6-expand"><summary>복사할 문장 전체 보기</summary><pre>${esc(text)}</pre></details><pre class="h6-whole">${esc(text)}</pre>`
      : `<pre>${esc(text)}</pre>`;
    return page('try-'+n,`실습 ${pad(n)}　${title}`,how,
      send('Claude Code에 보내기　'+pad(n)+' / '+tasks.length,text)+content+'</section>'+
      `<p class="practice-direction"><b>완료 기준</b>　${done}</p>`+(help?'<p class="b5-help">'+help+'</p>':''));
  }
  const help = (label,text) =>
    `<details class="h6-aid"><summary>${label}</summary>`+send('막힐 때만 보내세요',text)+`<pre>${esc(text)}</pre></section></details>`;
  // 같은 예문을 두 화면에서 독립적으로 조작한다.
  const choices=(title,items,caption) => plate(title,
    `<div class="h6-switch"><div class="ep-options" role="group" aria-label="${esc(title)}">`+
    items.map(([label],i)=>`<button type="button" data-choice="${i}" aria-pressed="${i===0}">${label}</button>`).join('')+
    '</div><div aria-live="polite">'+items.map(([,body],i)=>`<div data-panel="${i}"${i?' hidden':''}>${body}</div>`).join('')+
    '</div></div>',caption);
  document.addEventListener('click',event=>{
    const button=event.target.closest('.h6-switch [data-choice]');
    if(!button)return;
    const root=button.closest('.h6-switch');
    root.querySelectorAll('[data-choice]').forEach(el=>el.setAttribute('aria-pressed',String(el===button)));
    root.querySelectorAll('[data-panel]').forEach(el=>{el.hidden=el.dataset.panel!==button.dataset.choice;});
  });

  // 표지의 같은 사건 파일에서 네 갈래의 검토가 시작된다.
  const files = [
    ['노무','출역표','<circle cx="25" cy="20" r="8"/><path d="M10 44v-3q0-10 15-10t15 10v3zM15 21h20M17 16v-4h16v4"/>'],
    ['행정','접수 공문','<path d="M12 9h19l8 8v27H12zM30 9v10h9M18 24h13m-13 6h8m-8 6h6"/><circle cx="36" cy="36" r="7"/>'],
    ['세무','소득 자료','<path d="M11 10h30v34l-5-3-5 3-5-3-5 3-5-3-5 3zM19 32l14-14"/><circle cx="20" cy="20" r="3"/><circle cx="32" cy="31" r="3"/>'],
    ['회계','전표','<rect x="11" y="8" width="30" height="37" rx="3"/><path d="M17 14h18v8H17zM17 28h3m5 0h3m5 0h2m-18 6h3m5 0h3m6 0v5m-17 0h3m5 0h3"/>']
  ];
  const cover = plate('파랑항 해저케이블 육양공사 <small>가상 현장 H-17</small>',
    `<div class="h6-map">
      <svg viewBox="0 0 600 145" role="img" aria-label="12월 노무비 서류를 노무, 행정, 세무, 회계 담당이 나눠 검토합니다.">
        <g fill="none" stroke="#659182" stroke-width="2"><path d="M300 87v23M75 139v-18q0-11 11-11h428q11 0 11 11v18m-300 0v-29m150 29v-29"/></g>
        <path fill="#e4d2aa" stroke="#806135" stroke-width="1.8" d="M159 78V19q0-6 6-6h65l14 12h188q8 0 8 7v46Z"/>
        <path fill="#fff" stroke="#8caa9f" stroke-width="1.8" d="M175 71V30h249v41Z"/>
        <path fill="#e2efe7" stroke="#256352" stroke-width="2.2" d="M154 38h292l-8 51H162Z"/>
        <text x="300" y="72" font-size="24" font-weight="700" text-anchor="middle" fill="#225443">12월 노무비 서류</text>
        ${[75,225,375,525].map(x=>`<circle cx="${x}" cy="138" r="4.3" fill="#256352"/>`).join('')}
      </svg>
      <div>${files.map(([name,source,icon])=>`<div><svg viewBox="0 0 52 52" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" fill="none" aria-hidden="true">${icon}</svg><b>${name}</b><span>${source}</span></div>`).join('')}</div>
    </div>`,'네 담당자가 각자 어떤 증거를 확인해야 할까요?');

  const start=unit('start',10,'현장 서류와 실습 준비','제출해도 된다는 말의 근거','지난 시간에는 시공 실적과 설계 경험을 구별했습니다. 오늘은 같은 사람의 기록이 서류마다 다를 때, 어떤 자료를 더 볼지 정합니다.',[
    page('case-first','하루가 어디서 달라졌을까요?','파랑항에서 일한 W01의 기록입니다. 급여대장에 찍힌 숫자만 보고는 어느 서류를 고칠지 알 수 없습니다.',
      plate('12월 2차 정산　<small>현장 H-17 · W01</small>',table(['작성자','열어 본 자료','기록'],[
        ['현장 반장','출역표의 작업일','12일'],['급여 담당','급여대장의 정산일수','11일'],['인사 담당','약정서의 하루 기본액','180,000원']
      ]),'두 기록의 차이를 계산해 보세요. 돈이 덜 지급됐다고 말하려면 무엇을 더 확인해야 할까요?')),
    page('four-views','한 문장을 네 사람이 검토합니다','“정산을 마쳤습니다”라고 쓰기 전에 담당자를 한 명씩 눌러 보세요. 같은 급여대장도 확인할 열이 달라집니다.',
      choices('담당별 첫 질문',[
        ['노무',rows([['질문','급여대장에 며칠을 반영했나요?'],['대조','출역표의 작업일과 약정 일급을 확인합니다.'],['보류','기록이 다르면 반장에게 실제 근무 여부를 묻습니다.']])],
        ['행정',rows([['질문','언제까지 무엇을 내야 하나요?'],['대조','특수조건과 변경 공문, 첨부목록을 읽습니다.'],['보류','사내에 있는 자료가 발주처 접수함에도 있는지 확인합니다.']])],
        ['세무',rows([['질문','신고 초안에 왜 이 소득 유형을 썼나요?'],['대조','약정 및 실제 근무 자료와 초안의 근거를 찾습니다.'],['보류','실제 업무 방식이 불분명하면 담당자에게 묻습니다.']])],
        ['회계',rows([['질문','돈이 나갔고 이 현장에 비용이 잡혔나요?'],['대조','공제 후 이체액과 공제 전 비용을 나눠 봅니다.'],['보류','예약 접수 건은 은행의 완료 내역을 요청합니다.']])]
      ],'각자 한 역할을 골라 필요한 파일과 결과를 말해 보세요.')),
    page('open-local','빈 폴더 HC06을 엽니다','바탕화면의 빈 곳을 우클릭해 새 폴더를 만들고 HC06으로 이름을 바꿉니다. Claude의 Code 탭에서 로컬 폴더를 선택하세요.',
      pic('real3/today/folder-open.png','입력칸 아래 폴더 메뉴에서 ‘폴더 열기’를 선택합니다.',369,142)+
      pic('ui-input.webp','HC06을 열고 ②에 Ctrl + V로 붙여넣습니다. 내용을 읽고 ③이나 Enter로 보냅니다.',1240,344)),
    step(1)
  ]);

  const github=unit('github',25,'GitHub 법령 가져오기','법률과 시행령을 직접 받습니다','GitHub는 파일과 변경 이력을 보관합니다. 두 법령 폴더를 살펴본 뒤 수업 자료에서 판례·행정규칙·조례도 검색합니다. Claude가 처리하는 자료는 공개 문서와 가상 기록으로 한정합니다.',[
    page('repo','어느 저장소에 있을까요?','실습 02와 03에서는 법령 저장소의 kr/근로기준법과 kr/소득세법만 조회합니다. 인터넷 연결이 어려우면 두 단계를 건너뛰고 아래 사건과 근거 자료부터 받으세요.',
      plate('GitHub　/　legalize-kr',rows([
        ['법령','근로일수를 임금대장에 적는 근거는 어느 조항일까요?'],['판례','법원은 당사자의 어떤 행동과 기록을 살폈을까요?'],
        ['행정규칙','어느 기관이 누구의 업무에 쓰도록 정했을까요?'],['자치법규','이 조례는 어느 지역의 어떤 사업에 적용될까요?']
      ]),'GitHub에 정리된 사본입니다. 적용 여부는 사건 당시의 공식 문서와 대조합니다.')+
      refs([['법령',gh],['판례',org+'precedent-kr'],['행정규칙',org+'admrule-kr'],['자치법규',org+'ordinance-kr']])),
    page('how-fetch','목록을 먼저 받고 파일을 고릅니다','주소를 직접 조립하거나 프로그램을 설치할 필요는 없습니다. 다음 두 문장을 순서대로 Claude Code에 보냅니다.',
      plate('요청 전에 읽을 세 단어',rows([
        ['목록.json','파일 경로, 크기, 식별값과 내려받을 주소를 적는 목록입니다.'],['sha','GitHub가 구분하는 파일 내용의 식별값입니다. 시행일은 따로 읽습니다.'],['download_url','목록에서 받은 주소로 원문을 가져옵니다. 오래된 주소는 만료될 수 있습니다.']
      ]),'로그인이나 토큰을 요구하면 멈춥니다. 같은 교실에서 조회가 제한되면 반복 요청 대신 04의 자료를 씁니다.')+
      refs([['GitHub 파일 조회','https://docs.github.com/en/rest/repos/contents'],['공개 조회 한도','https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api']])),
    step(2,'근로기준법·소득세법 폴더만 조회해 실제 Markdown 파일의 위치와 크기를 목록.json에 기록합니다.'),
    step(3,'두 폴더에서 법률·시행령 후보를 받아 크기, 파일 식별값과 본문 제목을 확인합니다.'),
    page('download','사건과 근거 자료를 받습니다','왼쪽부터 두 ZIP에서 각각 ‘모두 압축 풀기’를 누릅니다. 사건·추가·근거 폴더를 HC06 바로 아래에 옮기세요. 정정표는 21번 직전에 받습니다.',
      plate('HC06을 열었을 때 보이는 폴더',rows([
        ['사건 / 추가','사건 안에 00_사건개요.md가 보입니다. 추가는 비워 둡니다.'],['근거','검색안내.md와 직무·판례·공식·원문 폴더를 확인합니다. GitHub에 접속한 분도 받습니다.'],
        ['법령원본','03에서 직접 받은 후보가 있을 때만 보입니다.']
      ]),'전체 자료실은 선택 사항입니다. 추가 자료를 설치하면 HC06/자료실/안내.md부터 엽니다.')+
      '<div class="h6-zips">'+zip('case','가상 사건 ZIP')+zip('reference','직무별 근거 ZIP')+'<a class="h6-get" href="assets/day6/library.html" target="_blank" rel="noopener noreferrer">전체 자료실 열기 ↗</a></div>'),
    step(4,'사건 파일을 확인하고 검색안내.md에서 직무별 자료와 원문까지 실제로 열어 봅니다.')
  ]);


  const search=unit('retrieval',25,'프롬프트와 RAG','질문에 근거를 붙이는 방법','프롬프트는 AI에게 보낼 요청문입니다. 컨텍스트는 답할 때 실제로 읽을 수 있는 내용입니다. 서로 다른 자료를 보여 주고 답이 어디서 달라지는지 확인합니다.',[
    page('prompt-layers','질문의 범위를 먼저 정합니다','목적과 기준시각을 적고 근거를 어디서 찾을지 정합니다. 마지막으로 근거가 부족할 때 할 일을 덧붙입니다.',
      plate('“정산 끝났어?”에 네 줄 더하기',rows([
        ['대상','파랑항 H-17, 12월 2차 노무비를 검토해 줘.'],['시각','12월 29일 오전 11시에 받은 자료만 써 줘.'],['근거','특수조건·변경 공문과 첨부목록을 대조해 줘.'],['출력','근거 번호를 붙이고 빠진 자료는 질문으로 남겨 줘.']
      ]),'다음 실습에서는 일부러 자료를 두 개로 제한합니다.')),
    step(5),
    page('retrieval-cycle','RAG는 답변 전에 근거를 찾습니다','검색 증강 생성(RAG)은 질문과 관련된 자료를 찾아, 그 내용을 질문과 함께 모델에 전달해 답변을 만드는 방식입니다.',
      plate('“급여에 반영한 일수는?”',rows([
        ['검색','“일한 날”을 출역, 작업일, 정산일수로 바꿔 파일을 찾습니다.'],
        ['근거 추가','W01의 출역 기록과 급여대장 P01행을 함께 읽습니다.'],
        ['답변 생성','두 기록을 대조하고 차이를 확인할 질문을 만듭니다.']
      ]),'자료를 폴더에 넣어도 모든 내용이 대화에 포함되지는 않습니다. 어떤 줄을 읽었는지 확인하세요.')),
    page('lexical','문서 번호와 일상어를 다르게 찾습니다','작업자 코드와 현장 번호는 한 글자만 달라도 대상이 바뀝니다. 반대로 같은 일을 문서에 따라 다른 말로 쓰기도 합니다.',
      choices('질문에 따라 찾는 법을 바꿔 보세요',[
        ['H-17',rows([['찾는 법','현장 열에서 H-17과 정확히 일치하는 행을 찾습니다.'],['걸러낼 자료','H-71은 숫자가 비슷해도 다른 현장입니다.']])],
        ['일한 날',rows([['찾는 법','출역, 작업일, 근로일수, 정산일수로 검색어를 넓힙니다.'],['다시 확인','실제로 일한 날인지 급여에 반영한 날인지 원문을 엽니다.']])],
        ['제출 기한',rows([['찾는 법','접수, 마감, 변경, 연장으로 찾아봅니다.'],['다시 확인','같은 현장과 차수인지 확인한 뒤 변경 대상만 반영합니다.']])]
      ],'오늘 Claude Code는 파일과 본문을 검색하고, 필요한 줄을 다시 읽습니다.')),
    step(6),
    page('embedding','문장은 어떻게 숫자가 될까요?','임베딩 모델은 문장을 여러 숫자의 목록인 벡터로 바꿉니다. 질문과 문서를 같은 공간에 놓으면 표현이 달라도 의미가 가까운 문장을 찾을 수 있습니다.',
      plate('설명용 좌표　<small>근무 · 제출 · 지급 순서</small>',table(['문장·문서','벡터','높게 둔 값'],[
        ['일한 날은?','(9, 2, 1)','근무'],['출역표','(9, 1, 2)','근무'],['이체내역','(1, 3, 9)','지급']
      ]),'수업에서는 세 축의 뜻과 값을 직접 정했습니다. 실제 모델은 학습으로 좌표를 만들며 각 축에 이런 이름이 붙어 있지는 않습니다.')),
    page('vectors','한 건만 가져오면 무엇을 놓칠까요?','‘낼 서류는?’을 누르고 상위 문서 수를 1에서 2로 늘리세요. 접수공문을 선택해 포함 여부를 확인하세요. 그림을 끌면 보는 방향만 바뀝니다.',
      '<div data-hc6-vectors></div>'),
    page('top-k','비슷하다는 점수로 기한을 정할 수 있을까요?','코사인 유사도는 두 벡터의 방향이 얼마나 비슷한지 나타냅니다. 방향이 같으면 1입니다. Top-K는 순위가 높은 문서 중 몇 개를 가져올지 정하는 값입니다.',
      plate('문서 수를 바꾼 결과　<small>질문 · 낼 서류는?</small>',rows([
        ['상위 1개','첨부목록만 읽으면 어떤 자료를 모았는지 알 수 있습니다.'],
        ['상위 2개','접수공문을 추가하면 변경된 마감 시각을 찾을 수 있습니다.'],
        ['추가 확인','필수 첨부의 근거는 별도 계약서입니다. 이 모형의 후보 다섯 개에는 없습니다.']
      ]),'0.977은 유사도입니다. 정답일 확률이나 법령의 효력을 뜻하지 않습니다.')),
    page('two-searches','실제 실습에서는 어떻게 찾을까요?','앞의 그림은 벡터 검색 원리를 익히는 모형입니다. 오늘 비서는 질문을 읽고 검색어를 정한 뒤, 첫 번째 기록에서 나온 번호를 단서로 다른 파일을 찾습니다.',
      plate('Claude Code의 문서 검색',rows([
        ['파일 찾기','Glob으로 사건 폴더에서 공문과 계약 파일 이름을 찾습니다.'],
        ['문장 찾기','Grep으로 H-17과 ‘변경’을 찾아 원 공문 번호를 확인합니다.'],
        ['앞뒤 읽기','Read로 공문 전문을 읽고 바뀐 항목과 그대로인 항목을 구분합니다.']
      ]),'직접 임베딩을 생성하거나 별도의 벡터 저장소를 설치하는 단계는 없습니다.')+
      refs([['Claude Code 도구','https://code.claude.com/docs/ko/tools-reference'],['Anthropic의 검색 증강 설명','https://www.anthropic.com/research/contextual-retrieval']]))
  ]);

  const evidence=unit('sources',30,'법령 검증과 공통 지침','어떤 판본을 쓸지 결정합니다','사건일과 조문을 대조한 뒤, 언제 어디서 찾았는지를 함께 남깁니다. 다음 대화에서도 참조할 수 있도록 자료의 위치와 공통 규칙을 분리합니다.',[
    page('old-law','법률.md 한 장으로 충분할까요?','실습 기준일은 2026년 12월 29일입니다. 같은 법 이름으로 과거 폐지 기록과 앞으로 시행될 판본이 검색될 수 있습니다. 내려받은 파일의 표제와 본문을 함께 읽으세요.',
      plate('검토일과 대조할 항목',table(['찾은 자료','표시된 날짜','확인할 내용'],[
        ['구 근로기준법','1997.03.13','폐지 기록인지 본문 확인'],['근로기준법 제21784호','2026.12.10','시행일과 조문별 부칙 확인'],['소득세법 제22151호','2027.01.01','검토일 이후 시행 여부와 경과조치 확인']
      ]),'검색 결과는 바뀔 수 있습니다. 사건일에 적용할 판본을 찾지 못하면 결론을 보류합니다.')+
      refs([['파일명 충돌 보고 원문',gh+'/issues/26'],['국가법령정보센터',law]])),
    step(7,'근거/공식/에서 근로기준법·시행령과 소득세법의 네 조문을 먼저 읽습니다. 소득세법 제19조는 일부 호만 실었습니다. 근거/원문/의 GitHub 수집 판본과 대조합니다.'),
    page('law-check','“대통령령으로 정하는 사항”을 따라갑니다','아래 두 링크를 직접 엽니다. 법령명, 화면 상단의 시행일, 항과 호를 각각 읽고 Claude의 답과 비교하세요. 다른 판본이 열리면 연혁에서 사건일을 찾습니다.',
      plate('근로일수의 근거를 찾는 순서',rows([
        ['법률','근로기준법 제48조 제1항에서 임금대장의 기록 의무와 위임 문구를 확인합니다.'],
        ['시행령','제27조 제1항 제6호에서 근로일수를 찾습니다. 이어지는 예외 조항이 어떤 항목에 적용되는지도 봅니다.'],
        ['현장 서류','기록해야 하는 항목을 찾았어도 실제 근무일수는 출역 기록으로 확인해야 합니다.']
      ]),'교육용 요약을 읽은 경우에는 공식 원문 확인 여부를 따로 적으세요.')+
      refs([['근로기준법 제48조',law+'lsLinkCommonInfo.do?lsJoLnkSeq=1027156665'],['시행령 제27조',law+'lsLinkProc.do?joNo=002700&lsClsCd=E&lsNm=근로기준법+시행령&mode=11']])),
    page('chunk','한 조각에 어디까지 담을까요?','검색할 단위로 문서를 나누는 작업을 청킹이라고 합니다. 아래 두 방식에서 이 기한이 어느 현장에 적용되는지 찾아보세요.',
      choices('같은 공문을 나누는 두 방법',[
        ['한 문장만',rows([['검색 결과','마감 일시를 12월 30일 15시로 변경한다.'],['빠진 단서','어느 현장인지, 무엇을 바꿨는지 알 수 없습니다.']])],
        ['제목과 조건 포함',rows([['위치','08_접수공문.md · N-17 · H-17 · 12월 2차'],['내용','N-11의 접수 마감 일시만 바꿉니다.'],['함께 읽기','기존 제출처는 N-11에서, 제출 서류는 특수조건에서 다시 확인합니다.']])]
      ],'조문은 법령명과 조·항·호, 표는 열 이름과 행 ID를 함께 둡니다.')),
    page('case-law','판결문에서 무엇을 가져올까요?','근거/판례/노무.md에서 사건번호를 찾고 근거/원문/에서 같은 번호로 검색합니다. 판결문에서 법원이 중요하게 본 사실을 찾아 H-17 기록과 비교하세요.',
      plate('대법원 2006.12.7. 선고 2004다29736',rows([
        ['판결의 쟁점','학원 강사가 실제로 어떻게 일했는지를 살펴 근로자에 해당하는지 판단했습니다.'],
        ['공통 질문','일의 내용을 정하고 지시한 사람은 누구였나요?'],
        ['현장 자료','C01에는 반장이 업무를 지정한다고 적혀 있습니다. 현장에서 실제로 어떻게 일했는지는 더 확인해야 합니다.'],
        ['판단의 한계','학원 강사 사건만으로 W01의 출역일수나 소득구분을 정할 수 없습니다.']
      ]),'보고서에는 사건번호와 판단 근거가 있는 문단의 위치, 두 사건의 차이를 적습니다.')),
    page('rule-scope','이 현장에도 적용되는 규정일까요?','근거/직무/의 안내를 따라 행정규칙과 조례를 하나씩 엽니다. 문서 제목에 같은 공사 용어가 보여도 적용 대상을 먼저 봅니다.',
      plate('H-17 서류의 제출 기한을 묻는다면',rows([
        ['행정규칙','발령 기관, 위임 근거와 적용 대상을 찾습니다. 이 계약에 적용할 근거가 있을까요?'],
        ['조례','지자체와 사업 범위를 읽습니다. 가상 현장의 관할을 알 수 없다면 적용 판단을 보류합니다.'],
        ['계약과 공문','이 사건에서는 특수조건과 같은 현장의 변경 공문을 대조해 제출 조건을 확인합니다.']
      ]),'배제한 자료도 문서명과 이유를 남깁니다. 근거를 더 찾아야 할 때는 담당자에게 물을 질문을 적습니다.')),
    step(8,'민법과 전자금융거래법까지 여섯 조문과 직무별 판례를 지식/조항.md에 기록합니다. 행정규칙과 조례도 원문을 열어 적용 범위를 표시합니다.'),
    step(9,'지식/INDEX.md에서 네 직무의 검색어를 조문·판결문과 사건 기록에 연결하고 실제 경로를 검사합니다.'),
    page('three-docs','세 문서가 맡는 일이 다릅니다','검색을 시작할 곳, 읽은 근거, 모든 비서가 지킬 규칙을 구분합니다. 공통 지침에는 정답 금액을 넣지 않습니다.',
      plate('HC06에서 다시 열 문서',rows([
        ['지식/INDEX.md','급여 관련 질문을 받으면 어떤 경로를 먼저 볼지 안내합니다.'],
        ['지식/조항.md','조문과 판결문 위치, 사건의 차이와 규정의 적용 범위를 남깁니다.'],
        ['CLAUDE.md','검토 시점, 읽을 범위, 원본 보존, 결과 작성 원칙을 정합니다.']
      ]),'접근 권한은 별도 설정입니다. 문장으로 적은 규칙만으로 민감한 파일 접근이 차단되지는 않습니다.')+
      refs([['Claude Code의 프로젝트 지침','https://code.claude.com/docs/ko/memory']])),
    step(10,'검토 차수별 근거, 설정 확인과 결과 저장 범위, 원문 인용 규칙을 검토합니다. 아직 저장하지 않습니다.'),
    step(11)
  ]);
  const pause=unit('break',10,'휴식','휴식','',[
    {deckOnly:true,title:'휴식',pauseTitle:'15시 40분에 다시 시작합니다',pauseBody:'HC06에 지식 폴더와 CLAUDE.md가 있는지 확인하세요. 다음 실습은 같은 폴더의 새 대화에서 시작합니다.'}
  ]);


  const first=unit('labor',25,'노무비서 설계와 호출','내 첫 번째 비서를 만듭니다','Claude Code의 서브에이전트는 특정 일을 맡아 별도 대화 맥락에서 조사하고 결과를 돌려주는 비서입니다. 이번에는 노무 업무를 어디까지 위임할지 정합니다.',[
    page('role-design','“노무 전문가처럼”에 무엇을 더 쓸까요?','노무비서가 자료를 보고도 멈춰야 할 상황을 생각해 봅니다. 어느 쪽 기록이 맞는지 알 수 없을 때 누구에게 무엇을 물을까요?',
      plate('노무비서 설계 메모',rows([
        ['언제 부르나','작업일수와 기본액이 맞는지 확인할 때'],['입력','약정, 출역표, 급여대장과 사건일에 맞는 근거'],['대조','작업자와 현장을 맞춘 뒤 일수 × 일급을 계산'],['중단','실제 근무가 불분명하면 담당자 확인 요청'],['출력','작업자별 대조표 한 장과 확인 질문 한 개']
      ]),'새 대화에서는 동료에게 일을 넘긴다고 생각하고 필요한 규칙을 문장으로 씁니다.')),
    step(12,'출역 기록을 연결할 기준과 판결문에서 확인할 사실을 정하고, 검토를 멈출 조건을 제안받습니다.'),
    page('agent-file','비서의 이름과 권한은 어디에 적을까요?','HC06 아래 .claude 폴더에 agents 폴더를 만듭니다. 그 안의 Markdown 한 파일이 비서 한 명입니다. 파일 생성은 다음 요청문에서 Claude Code에 맡깁니다.',
      plate('파일 맨 위의 설정　<small>YAML 머리말 예시</small>',
        '<pre class="h6-code">---\nname: hc-labor\ndescription: "출역일수와 기본액을 검토한다"\ntools: Read, Glob, Grep\nmodel: inherit\n---</pre>',
        '위아래 구분선 안에는 설정을 적습니다. 아래에는 조사 순서와 결과 작성 방법을 씁니다. inherit는 메인 대화의 모델을 이어 씁니다.')+
        refs([['Claude Code · 서브에이전트 만들기',agents]])),
    step(13,'hc-labor.md를 만듭니다. 읽기와 검색만 허용하고, 판결문을 대조한 뒤 출역일수와 기본액을 검산하도록 합니다.'),
    page('permission','무엇을 허용할지 결정합니다','비서에게는 세 가지 읽기 도구만 줍니다. 비서 파일을 만드는 일은 메인 대화에서 실행합니다.',
      plate('도구와 자료 범위는 따로 봅니다',rows([
        ['Read','선택한 파일의 내용을 읽습니다.'],['Glob · Grep','이름으로 파일을 찾고 본문에서 단어나 번호를 찾습니다.'],
        ['제외','Bash, Edit, Write를 이 비서에 주지 않습니다.'],['자료 범위','HC06에는 교육용 기록만 넣습니다. 프로젝트 밖의 파일을 요청하면 취소합니다.']
      ]),'서브에이전트가 별도로 요청을 처리하므로 계정의 사용량도 함께 소모됩니다.')),
    step(14,'hc-labor를 호출합니다. 위임 기록과 작업자별 산식을 보고 비서가 인용한 판결문과 출역표를 다시 엽니다.'),
    page('check-call','이름이 보이지 않으면 어디부터 볼까요?','화면의 위임 기록과 파일을 확인합니다. /agents의 안내 방식은 버전마다 다를 수 있습니다. 필요하면 HC06을 다시 열어 14번을 한 번 더 실행하세요.',
      plate('파일, 인식, 실행을 각각 확인합니다',rows([
        ['파일','HC06/.claude/agents/hc-labor.md의 위치와 확장자를 봅니다.'],['인식','name의 철자와 두 구분선, 머리말의 네 줄을 읽습니다.'],['실행','도구 기록에 hc-labor 이름과 맡긴 일이 보이는지 확인합니다.']
      ]),'실행이 제한된 PC에서는 조 대표가 시연합니다. 역할 문서만 읽은 모의 검토는 구분해 적습니다.')+
      help('설정이 읽히지 않을 때 쓸 요청문',
        'HC06의 .claude/agents/에 만든 hc-labor, hc-admin, hc-tax, hc-books 중 현재 있는 파일만 확인해. 확장자, 첫 줄, YAML 머리말 경계, 필드별 줄바꿈, name 중복, 도구 목록을 대조해. 문제가 있는 파일과 고칠 줄만 보여 줘. 파일을 바꾸거나 비서를 실행하지 마.'))
  ]);

  const team=unit('team',25,'행정·세무·회계 비서','다른 부서의 기준을 추가합니다','각자 네 비서를 같은 HC06에 만듭니다. 조별로 진행할 때도 네 파일을 모은 대표 PC에서 합동 검토를 실행합니다. 각 담당이 다른 자료를 먼저 읽는지 확인합니다.',[
    page('admin-rule','행정은 먼저 현장 번호를 봅니다','세 공문 중 H-17의 접수 기한을 바꾼 문서는 무엇인가요? 발행일만 놓고 보면 가장 최근에 온 다른 현장 문서가 섞입니다.',
      plate('08_접수공문.md　<small>가상 공문철</small>',table(['공문','현장','내용'],[
        ['N-11','H-17','최초 일정과 제출처 통보'],['N-17','H-17','N-11 중 마감 일시 변경'],['N-19','H-71','다른 현장의 기한 연장']
      ]),'기한을 바꾼 공문에 제출처가 없다면 원 공문까지 읽어야 합니다.')),
    step(15,'hc-admin.md를 만듭니다. 계약 변경에 관한 판례와 공문을 구분하고, 계약상 필요한 서류와 첨부목록을 대조합니다.'),
    page('tax-rule','세무는 서식에 적힌 분류를 의심합니다','소득자료 초안의 근거가 “지난달 서식 복사”라면 어떤 증빙을 더 확인해야 할까요? 안내 사례와 실제 고용관계의 증거를 구분합니다.',
      plate('세무 담당자에게 보낼 질문',rows([
        ['계약서','서명면과 전체 계약기간을 확인할 수 있을까요?'],['업무 방식','실제로 일을 지정한 사람과 수행 방식은 어떻게 됩니까?'],['지급 자료','조회표에는 이체를 요청한 시각만 나옵니다. 실제 지급일을 확인할 증빙이 있을까요?']
      ]),'국세청 안내의 예시를 개인의 소득 판정에 그대로 적용하지 않습니다.')+
      refs([['소득세법 제19조',law+'LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1034033485'],['제20조',law+'lsLinkCommonInfo.do?lsJoLnkSeq=1033238601'],['국세청 안내 03',nts]])),
    step(16,'hc-tax.md를 만듭니다. 소득구분을 뒷받침하는 자료와 충돌하는 자료를 찾고 지급일을 별도로 확인합니다.'),
    page('books-rule','회계는 어느 금액끼리 비교할까요?','비용 전표, 실수령액, 이체완료액을 구분합니다. 통장에 보이는 금액을 전표 총액에 곧바로 맞추면 공제액만큼 차이가 생깁니다.',
      plate('10_검산기준.md　<small>수업용 회사 기준</small>',rows([
        ['비용 전표','기본액과 수당을 합한 공제 전 지급총액과 비교합니다.'],['실수령액','지급총액에서 공제액을 뺀 뒤 신청금액과 비교합니다.'],['완료액','상태가 완료이고 완료번호도 있는 건만 합합니다.'],['현장별 합계','전체 합계를 본 뒤 H-17만 다시 모읍니다.']
      ]),'회사 내부의 연습용 검산 규칙입니다. 실제 회계 처리에는 회사의 적용 기준을 확인합니다.')),
    step(17,'hc-books.md를 만듭니다. 공제 전 비용과 이체 완료액을 분리하고 회사 전체와 해당 현장의 합계를 각각 맞춥니다.'),
    step(18,'이름과 도구 목록을 확인합니다. 네 비서가 자기 직무의 판결문과 사건 기록을 찾아 근거를 남기는지도 살펴봅니다.'),
    page('file-audit','네 파일을 같은 곳에서 확인합니다','탐색기에서 파일 확장명을 표시하세요. 이름 끝에 .txt가 더 붙지 않았는지, 개인 전체 설정에 잘못 들어가지 않았는지 확인합니다.',
      plate('HC06/.claude/agents/',table(['파일명','무엇을 물을 때 호출할까요?'],[
        ['hc-labor.md','일수와 기본액이 왜 다른가요?'],['hc-admin.md','누구에게 어떤 서류를 내야 하나요?'],
        ['hc-tax.md','소득 유형을 뒷받침할 자료가 있나요?'],['hc-books.md','현장별 비용과 이체 내역이 맞나요?']
      ]),'수정 후 18번을 다시 실행하세요. 새 비서가 목록에 없으면 HC06을 다시 열어 확인하세요.')+
      help('내가 확인한 설정 오류만 고치기',
        '방금 발견한 오류 한 건에 대해 HC06/.claude/agents/ 안의 해당 파일명과 수정 전후를 보여 주고 기다려. 내가 승인하면 그 줄만 수정하고 다시 읽어 줘. name은 파일명과 일치시키고 tools는 Read, Glob, Grep만 허용해. 다른 문서는 바꾸지 마.'))
  ]);

  const joint=unit('joint',15,'1차 합동 검토','한 장으로 보고합니다','네 비서를 같은 시각으로 불러 결과를 합칩니다. 검토한 증빙이 서로 다르면 최종 문장에 두 근거를 모두 남깁니다.',[
    page('handoff','정산 차수와 검토 차수를 구분하세요','이번 사건은 12월의 두 번째 정산입니다. 같은 서류를 오전에 한 번, 정정표를 받은 오후에 한 번 검토합니다.',
      plate('12월 29일　<small>파랑항 H-17</small>',rows([
        ['11:00','1차 검토. 최초 기록만 읽습니다.'],['14:15','현장 책임자의 정정표를 사내 검토팀이 받습니다.'],['14:30','2차 검토. 정정표가 영향을 주는 판단을 다시 봅니다.']
      ]),'앞으로 받을 자료를 1차 보고서에 미리 반영하지 않습니다.')+
      help('위임이 제한된 조에서만 쓰는 모의 검토 요청문',
        '이 대화의 19~23번 실습은 순차 모의 검토로 진행해. 실제 비서는 부르지 마. 1차에는 네 역할, 2차에는 노무와 행정의 .claude/agents/ 파일을 하나씩 읽고 메인 대화에서 같은 기준으로 검토해. 각 역할의 원자료를 따로 확인하고 누락된 역할은 임의로 채우지 마. 결과 첫 줄에 “순차 모의 검토 · 실제 비서 호출 없음”을 표시해. 지금은 규칙만 확인하고 19번을 기다려.')),
    step(19,'네 담당이 같은 시각과 범위에서 검토합니다. 역할마다 실제 기록과 관련 판례의 차이, 필요한 보완 자료를 확인합니다.'),
    page('money-check','총액이 맞는데 현장 비용이 다릅니다','먼저 각자 검산한 금액을 적으세요. 아래에서 집계 기준을 바꾸면 숫자가 달라지는 이유를 확인할 수 있습니다.',
      choices('같은 두 사람의 기록',[
        ['급여대장',rows([['공제 전','2,100,000 + 1,700,000 = 3,800,000원'],['공제','80,000 + 50,000 = 130,000원'],['실수령','3,800,000 − 130,000 = 3,670,000원']])],
        ['은행 이체',rows([['BK1','2,020,000원 · 완료번호 TX-1201'],['BK2','1,650,000원 · 예약 접수, 완료번호 없음'],['확인 요청','은행의 처리 결과와 완료증을 요청합니다.']])],
        ['비용 전표',rows([['전체','J01 + J02 = 3,800,000원'],['H-17','J01의 2,100,000원만 남습니다.'],['J02','1,700,000원이 H-71로 기록됐습니다. 약정과 대조합니다.']])]
      ],'전표의 현장 차이와 은행의 대기액은 기준이 다릅니다. 두 값을 더해 손실액으로 쓰지 마세요.')),
    step(20,'1차검토.md를 새로 씁니다. 발주처에 낼 서류, 사내에서 따로 처리할 일, 담당자에게 요청할 일을 나눕니다.'),
    page('first-report','어떤 자료를 누구에게 요청할까요?','발주처가 요구한 서류와 사내 전표를 분리해서 읽습니다. 아래는 1차 검토 문안의 예시입니다.',
      plate('1차 검토　<small>12월 29일 11:00</small>',rows([
        ['공무팀','N-17에 따라 12월 30일 15시가 마감입니다. 제출처는 N-11의 사업관리부입니다.'],
        ['현장·자금팀','W01의 하루 차이를 확인하고 W02의 은행 완료증을 요청합니다. 현재는 제출을 보류합니다.'],
        ['세무·회계팀','T01의 소득구분과 J02의 비용 귀속을 내부에서 다시 확인합니다.']
      ]),'검토 내용을 화면에서 확인합니다. 신고·결재·송금·제출은 진행하지 않습니다.'))
  ]);

  const revised=unit('revision',15,'2차 검토와 인계','정정표 한 장으로 다시 검토합니다','원본과 첫 보고서를 보존합니다. 새 근거를 받았을 때 바꿀 판단과 유지할 판단을 나누고, 다음 부서가 할 일을 문장으로 남깁니다.',[
    page('new-file','지금 정정표를 받으세요','먼저 결과 폴더에 1차검토.md가 있는지 확인하세요. ZIP을 풀어 정정표_R01.md 한 파일만 HC06의 추가 폴더로 옮깁니다.',
      plate('1차 자료는 그대로 둡니다', rows([
        ['원자료','사건/02_출역표.csv'],['첫 보고서','결과/1차검토.md'],['새로 받은 자료','추가/정정표_R01.md']
      ]),'추가 폴더에 ZIP 자체나 압축을 푼 상위 폴더가 들어가면 파일을 찾지 못할 수 있습니다.')+
      '<div class="h6-zips">'+zip('r01','2차 정정표 ZIP')+'</div>'),
    step(21,'정정표의 서명·현장·수신 시각을 대조하고, 교체할 원래 행이 하나로 확인될 때만 진행합니다.'),
    step(22,'1차와 같은 방식으로 노무와 행정만 다시 검토합니다. 1차검토.md를 보존한 채 2차비교.md에 달라진 판단을 적습니다.'),
    page('compare-rounds','18만 원 차이가 사라졌습니다','시각을 바꿔 두 결론을 비교하세요. 출역일수가 맞아도 모든 서류가 준비됐다는 뜻은 아닙니다.',
      choices('W01 · 기본액 대조와 제출 판단',[
        ['1차　11:00',rows([['출역표','12일 × 180,000원 = 2,160,000원'],['급여대장','11일 × 180,000원 = 1,980,000원'],['차이','180,000원입니다. 실제 출역을 확인합니다.'],['제출 보류','W02의 이체완료증이 확인되지 않습니다.']])],
        ['2차　14:30',rows([['R01','예정 인원이 들어간 A12 한 행만 1일에서 0일로 대체합니다.'],['차이','11일 × 180,000원 − 1,980,000원 = 0원'],['추가 확인','10시 50분 첨부목록은 정정표 수신보다 앞섭니다.'],['제출 보류','원본과 정정표의 첨부 여부, W02의 완료증을 확인합니다.']])]
      ],'소득구분과 다른 현장으로 기록된 비용은 이 정정표로 결정할 수 없습니다.')),
    step(23,'이체 완료, 서류 완비, 제출 가능이라는 세 주장을 원문에 비춰 확인하고 보고 문장을 고쳐 씁니다.'),
    page('last-check','다음 담당자에게 두 문장으로 넘깁니다','내가 만든 네 비서 중 하나를 골라 답변에 인용한 행을 직접 엽니다. 아래 예시에서 파일로 확인한 사실과 다음 조치를 따로 짚어 보세요.',
      plate('팀장 보고　<small>2차 검토 후</small>',
        '<div class="b5-before"><b>근거가 부족한 표현</b>금액 차이가 없어 모든 정산을 마쳤습니다.</div>'+
        '<div class="b5-after"><b>자료로 설명할 수 있는 표현</b>W01의 출역일수 차이는 정정표로 해소됐습니다. 공무팀은 정정표 첨부를, 자금팀은 W02 이체완료증을 확인해 주세요.</div>',
        '다음 시간에는 새 프로젝트에서 비용과 납기를 검토하는 AI 비서를 만듭니다. HC06은 원래 상태로 보관하세요.'))
  ]);


  const units=[start,github,search,evidence,pause,first,team,joint,revised];
  const clock=m=>Math.floor(m/60)+':'+pad(m%60);
  let t=14*60;
  for (const u of units) u.time=clock(t)+'–'+clock(t+=u.min);
  const date='12월 30일 수요일　14:00–'+clock(t);
  const duration='총 '+(t-14*60)+'분 · 휴식 '+pause.min+'분 포함';
  const lesson={
    title:'Claude Code로 만드는 직무별 AI 비서',
    subtitle:'GitHub에서 법령을 찾고 노무·행정·세무·회계 비서를 직접 만듭니다. 판례와 현장 기록을 대조해 지금 제출할 수 있는 서류와 더 필요한 증빙을 가려냅니다.',
    systems:'문서 검색과 RAG · 서브에이전트',
    question:'한 현장의 출역표와 급여대장이 하루 차이 납니다. 지금 노무비 서류를 제출해도 될까요?',
    visual(id){
      if(id==='agenda')return '<ol class="d-agenda">'+units.map(u=>`<li><a href="#ppt/${window.HC_DECK.firstFor(u.id)}"><b>${u.label}</b><span>${u.min}분 ${arrow}</span></a></li>`).join('')+'</ol>';
      return '<div class="b5-result">'+visual[id]+'</div>';
    },
    cover(exhibit,qr){
      return `<article class="pd-cover series-cover"><div class="pd-cover-copy"><p class="session-date">6회 / ${lesson.systems}</p><h1>${lesson.title}</h1><p>${lesson.question}</p><div class="pd-cover-actions"><a class="pd-solid" href="#ppt/2">발표 목차 ${arrow}</a><button type="button" data-qr>${qr}참가자 교재 QR</button></div></div>${exhibit}</article>`;
    },
    prepare(){
      // 4회차의 시간표와 5회차의 표·실습판을 그대로 사용한다.
      document.body.classList.add('series-day','workshop2','applied','expense-course','hc5','hc6');
      window.HC_SESSION={day:6,lesson,exhibit:cover};
      window.HC_PRACTICE={};
      window.HC_COURSE=[{id:'agenda',label:'수업 순서',pages:[{deckOnly:true,title:'오늘의 수업',body:date+'\n'+duration+'\n\n'+lesson.subtitle,visual:'agenda'}]},...units];
      document.title='6회 · '+lesson.title+' | 해천 임직원 교육';
      $('meta[name="description"]').content=lesson.subtitle;
      $('.brand span').textContent='6회차 교재';
      $('.session-date').textContent='6회 / '+lesson.systems;
      $('#guide-heading').textContent=lesson.title;
      $('.hero-standfirst').textContent=lesson.subtitle;
      $('.hero-map').outerHTML=cover;
      $('.hero-actions').innerHTML=`<a class="guide-action primary" href="#start">실습 준비 ${arrow}</a><a class="quiet-action" href="#download">사건과 근거 자료 ${arrow}</a><a class="quiet-action" href="#vectors">3D 검색 실험 ${arrow}</a>`;
      $('.nav-material').textContent='실습 예문';
      $('.nav-material').href='#h6-prompts';
      $('#contents-title').textContent='수업 순서';
      $('#contents .section-heading').insertAdjacentHTML('beforeend','<p>'+date+'<br>'+duration+'</p>');
      $('#instructor').hidden=true;
      $('.guide-foot p span').textContent='6회 · '+lesson.title;
      $('.guide-foot nav').insertAdjacentHTML('afterbegin','<a href="?day=7">7회 견적 비서 →</a>');
    },
    decorate(chapters){
      const links=document.querySelectorAll('#contents-links li a');
      $('#contents-links').style.setProperty('--ep-count',Math.ceil(chapters.length/2));
      chapters.forEach((u,i)=>{
        document.getElementById(u.id).querySelector('h2').insertAdjacentHTML('afterbegin',`<span class="chapter-no">${u.time}　/　${u.min}분</span> `);
        links[i].insertAdjacentHTML('beforeend',`<small>${u.min}분 ${arrow}</small>`);
      });
      const jump=[[1,'폴더'],[2,'GitHub'],[4,'자료 확인'],[5,'검색'],[7,'법령'],[10,'공통 지침'],[12,'노무'],[15,'행정'],[16,'세무'],[17,'회계'],[19,'합동 검토'],[21,'정정표']];
      $('#contents').insertAdjacentHTML('beforeend',`<nav class="ep-steps" id="h6-prompts" aria-label="실습 번호로 찾아가기">
        <strong>실습 번호로 찾아가기</strong>
        <div>${jump.map(([n,name])=>`<a href="#try-${n}"><b>${pad(n)}</b>${name}</a>`).join('')}</div>
        <p>요청문을 한 번에 하나씩 보냅니다. 앞 단계의 완료 기준을 먼저 확인하세요.</p>
        <details class="h6-aid"><summary>요청문 23개 전체 목록</summary>
          <ol>${tasks.map((task,i)=>`<li><a href="#try-${i+1}">${task.title}</a></li>`).join('')}</ol>
        </details></nav>`);
      $('#sources').insertAdjacentHTML('afterend','<aside class="d-intermission" id="break"><div class="g-wrap"><strong>10분 휴식</strong><span>15시 40분에 HC06의 새 대화에서 시작합니다.</span><a href="#labor">노무비서 만들기 '+arrow+'</a></div></aside>');
    }
  };
  window.HC_LESSONS[6]=lesson;
})();
