(() => {
  'use strict';

  const noticeText = '12월 14일 오후 2시 장비 반입 일정 회의. 공무팀은 12월 11일 오후 4시까지 현장별 장비 목록을 취합한다. 구매팀은 임차 가능 여부를 확인한다.';
  const laterReply = '구매팀은 12월 13일 오전 11시까지 임차 가능 여부를 회신한다.';
  const quotation = '이 공지를 담당, 할 일, 기한, 근거 문장 네 항목으로 정리해 줘. 회의 시각은 따로 적고, 원문에 없는 기한은 “미정”이라고 표시해 줘.';
  const groundRules = '공지에서 담당·할 일·기한·근거 문장을 표로 정리한다.\n회의 시각을 제출 기한과 구분한다.\n원문에 기한이 없으면 미정으로 쓰고, 날짜와 숫자는 원문과 맞춘다.';
  const dispatch = '12월 17일 오전 10시에 차량 배차 회의를 연다. 시공팀은 12월 16일 오후 3시까지 현장별 차량 수요를 제출한다. 구매팀은 대체 차량 임차 여부를 확인한다.';
  const quickstart = 'https://code.claude.com/docs/en/desktop-quickstart';
  const usageHelp = 'https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work';
  const guides = {
    download: ['Claude 다운로드 페이지의 Windows용 다운로드 버튼', 'https://claude.com/ko/download'],
    login: ['Claude 로그인 양식의 Google 로그인 버튼과 이메일 입력란', 'https://support.wharton.upenn.edu/help/anthropic-claude'],
    folder: ['Windows 폴더 선택 창에서 해천 AI 연습 폴더와 폴더 선택 버튼을 확인하는 모습', quickstart],
    paste: ['Windows Edge의 우클릭 메뉴에서 강조한 붙여넣기 항목', ''],
    input: ['Claude 입력칸과 오른쪽의 위쪽 화살표 전송 버튼', 'https://support.claude.com/en/articles/8114491-get-started-with-claude'],
    files: ['Windows에서 연 연습 폴더의 CLAUDE, 배차요약, 첫공지 파일', ''],
    usage: ['개인 Max 계정의 사용량 화면에서 현재 구간과 주간 사용량을 확인하는 모습', 'https://aitool101.tistory.com/entry/claude-usage-check-limit-reset']
  };

  function escape(value) {
    return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[c]);
  }
  function external(link, text, cls = '') {
    return '<a class="field-link ' + cls + '" href="' + escape(link) + '" target="_blank" rel="noopener noreferrer">' + escape(text) + '</a>';
  }
  function icon(name) {
    const paths = {
      copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 5V3H4v14h2"/>',
      zoom:'<circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6m-14-11h6m-3-3v6"/>',
      folder:'<path d="M3 6h7l2 3h9v10H3z"/><path d="M3 9h9"/>',
      file:'<path d="M5 3h9l5 5v13H5z"/><path d="M14 3v6h5M8 13h8m-8 4h6"/>',
      clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
      paper:'<path d="M4 4h13v16H4zM8 8h6m-6 4h6m-6 4h4"/><path d="M17 7h3v15H7"/>',
      layers:'<path d="m12 3 10 5-10 5L2 8zm-9 10 9 5 9-5m-18 4 9 5 9-5"/>',
      pencil:'<path d="m4 16 12-12 4 4L8 20l-5 1zM13 7l4 4"/>',
      arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>'
    };
    return '<svg class="field-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[name]+'</svg>';
  }
  function photo(key, cap, localClass = '') {
    const file='assets/screen-'+key+'.webp';
    const [alt, url]=guides[key];
    return '<figure class="field-photo '+localClass+'"><button type="button" data-image="'+file+'" data-alt="'+escape(alt)+'" aria-label="'+escape(alt+' 크게 보기')+'"><img src="'+file+'" alt="'+escape(alt)+'" loading="lazy"><span class="field-zoom">'+icon('zoom')+'</span></button><figcaption>'+escape(cap)+(url?' '+external(url,'화면 출처'):'')+'</figcaption></figure>';
  }
  function copy(text,label) {
    return '<button type="button" class="field-copy" data-prompt="'+escape(text)+'">'+icon('copy')+escape(label)+'</button>';
  }
  function request(label,text,pasteText,buttonLabel='예문 복사') {
    return '<div class="field-request"><div><span>'+escape(label)+'</span><p>'+escape(text)+'</p></div>'+copy(pasteText,buttonLabel)+'</div>';
  }

  function setup(){
    return `<div class="field-guide field-setup">
      <p class="field-opening"><strong>Claude는 글을 읽고 새로운 문장이나 표를 만드는 생성형 AI입니다.</strong> 현장 메모에 “14일 장비 회의, 11일까지 목록 취합”이라고 적어 주면 회의 시각과 제출 기한을 나눠 정리합니다. 어떤 날짜가 실제로 맞는지는 담당자가 공지 원문에서 확인합니다.</p>
      <ol class="field-install">
        <li><div class="field-stephead"><span>1</span><h3>앱을 설치합니다</h3></div>${photo('download','일반 Windows PC에서는 왼쪽 검은 버튼을 선택합니다.','field-sample-download')}<p>공식 페이지에서 Windows용 파일을 받습니다. 브라우저의 <strong>다운로드 목록</strong>에서 받은 파일을 열고 설치 안내를 따르세요. 회사 설치 권한을 묻는 창이 뜨면 담당자와 승인 절차를 확인합니다. 설치가 끝나면 <strong>시작 → Claude</strong>를 누르세요. 앱 안에 <strong>Code</strong>가 있습니다.</p>${external(guides.download[1],'Windows용 다운로드 열기','field-action-link')}</li>
        <li><div class="field-stephead"><span>2</span><h3>회사 계정으로 로그인합니다</h3></div>${photo('login','영문 로그인 화면 예시. 초대를 받은 이메일 주소를 사용합니다.','field-sample-login')}<p>초대받은 메일 주소로 Google 로그인을 하거나 받은편지함의 인증 링크를 엽니다. 프로필에서 <strong>회사 작업공간</strong>을 선택하세요. 개인 플랜은 각자 구독을 관리합니다. 오늘 쓰는 Team은 회사가 직원별 사용 권한과 결제를 관리합니다. 개인 구독 결제 화면이 보이면 초대 이메일과 작업공간을 확인하세요.</p></li>
        <li><div class="field-stephead"><span>3</span><h3>연습 폴더를 고릅니다</h3></div>${photo('folder','Windows에서 촬영한 폴더 선택 화면입니다.','field-sample-folder')}<p>바탕화면 빈 곳에서 마우스 오른쪽 버튼을 누르고 <strong>새로 만들기 → 폴더</strong>를 고릅니다. 이름을 <strong>해천 AI 연습</strong>으로 정하세요. Claude의 <strong>Code → Local → 폴더 열기</strong>에서 이 폴더를 누른 뒤 <strong>폴더 선택</strong>을 누릅니다.</p></li>
      </ol>
      <div class="field-paste-strip"><div class="field-paste-text"><h3>예문은 손으로 옮겨 적을 필요가 없습니다</h3><p>이 안내서를 <strong>Claude를 쓸 PC</strong>에서 엽니다. <b>예문 복사</b>를 누르고 Claude 입력칸에서 마우스 오른쪽 버튼을 눌러 <b>붙여넣기</b>를 고르세요. 글이 보이면 전송 화살표를 누릅니다.</p></div><div class="field-paste-shots">${photo('paste','① 우클릭 메뉴에서 붙여넣기','field-paste-picture')}${photo('input','② Claude 입력칸 오른쪽 화살표로 전송','field-input-picture')}</div></div>
    </div>`;
  }

  function notice(){
    return `<div class="field-guide"><div class="field-caseboard">
      <article class="field-memo"><div class="field-memo-meta">${icon('file')} 다우오피스 교육용 가상 공지</div><h3>현장 장비 반입 일정</h3>
      <p><mark class="field-mark-meeting">12월 14일 오후 2시</mark> 장비 반입 일정 회의.</p>
      <p>공무팀은 <mark class="field-mark-deadline">12월 11일 오후 4시까지</mark> 현장별 장비 목록을 취합한다.</p>
      <p>구매팀은 임차 가능 여부를 확인한다.</p>
      <div class="field-memo-key"><span>회의 시각</span><span>제출 기한</span></div></article>
      <div class="field-transform" aria-hidden="true">${icon('arrow')}</div>
      <article class="field-result"><div class="field-result-top">${icon('paper')} 담당별로 확인한 결과</div>
      <div class="field-task"><div class="field-task-team">공무팀</div><div><strong>현장별 장비 목록 취합</strong><b class="field-deadline">12월 11일 오후 4시까지</b><small>근거 “12월 11일 오후 4시까지 현장별 장비 목록을 취합한다.”</small></div></div>
      <div class="field-task"><div class="field-task-team">구매팀</div><div><strong>임차 가능 여부 확인</strong><b class="field-unspecified">기한 미정</b><small>근거 “구매팀은 임차 가능 여부를 확인한다.”</small></div></div>
      <p class="field-meeting">${icon('clock')} 장비 반입 일정 회의는 12월 14일 오후 2시입니다.</p></article></div>
      ${request('Claude에 보낼 첫 부탁', quotation, noticeText+'\n\n'+quotation,'공지와 부탁 복사')}
      <div class="field-follow" id="refine-notice"><div><h3>한 번 더 부탁할 때</h3><p>첫 답이 도착하면 같은 대화에서 독자와 분량을 정해 주세요. 표에 있던 공무팀 기한이 그대로 남았는지 원문에서 확인합니다.</p></div>${copy('현장소장에게 보낼 한 문장으로 줄여 줘. 공무팀이 할 일과 정확한 제출 기한을 포함해 줘.','수정 요청 복사')}</div>
      <p class="field-verify">실제 회사 서류를 쓸 때는 입력 허용 범위를 확인하고, 이번 질문에 필요 없는 개인 연락처·실제 거래처명·단가는 사본에서 가립니다.</p>
    </div>`;
  }

  function concepts(){
    return `<div class="field-guide field-concepts">
      <div class="field-token-panel"><div class="field-token-intro"><h3>토큰은 모델이 글을 처리하는 단위입니다</h3><p>언어 모델은 질문과 자료를 작은 조각으로 나누어 읽고, 이어질 조각을 골라 답을 만듭니다. 한국어 글자 수와 토큰 수의 비율은 문장과 모델에 따라 달라집니다.</p></div>
      <div class="field-token-flow"><div><div class="field-paper-stack">${icon('layers')}<span>입력</span></div><strong>질문 + 읽을 원문</strong><p>“기한을 찾아 줘”라는 같은 부탁에도 공지 세 줄과 과업지시서 40쪽은 읽을 분량이 다릅니다.</p></div><div class="field-flow-arrow">${icon('arrow')}</div><div><div class="field-token-tray" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div><strong>조각을 처리</strong><p>질문과 원문에서 어떤 표현이 이어지는지 계산합니다. 위 조각은 원리를 그린 그림입니다.</p></div><div class="field-flow-arrow">${icon('arrow')}</div><div><div class="field-paper-stack">${icon('file')}<span>출력</span></div><strong>날짜 한 줄 또는 비교표</strong><p>같은 공고에서도 근거까지 표로 쓰면 답변을 생성하는 분량이 늘어납니다.</p></div></div></div>
      <div class="field-context" id="context-window"><div><h3>새 회신 한 줄이 바꾼 답</h3><p><strong>컨텍스트</strong>는 이번 답에 참고할 수 있는 정보입니다. 보낸 원문, 이전 메시지, 파일에서 읽은 내용과 지침이 들어갈 수 있습니다. 한 번에 참고할 수 있는 범위를 <strong>컨텍스트 윈도</strong>라고 합니다.</p><p>가령 공지 1,200토큰과 질문 50토큰을 보내면 둘만 합쳐도 입력이 1,250토큰입니다. 이전 대화와 파일에서 읽은 내용도 이 공간을 씁니다. 대화가 길어져 앞부분이 요약되면 중요한 날짜는 원문을 다시 건네 확인하세요.</p></div>
      <ol class="field-evidence"><li><span>처음 공지</span><q>구매팀은 임차 가능 여부를 확인한다.</q><b>구매팀 기한 <em>미정</em></b></li><li><span>추가 회신</span><q>${laterReply}</q><b>구매팀 기한 <strong>12월 13일 오전 11시</strong></b></li></ol></div>
      ${request('같은 대화에 새 근거 추가', '추가 회신을 반영해 구매팀의 기한만 다시 알려 줘. 근거 문장을 그대로 보여 줘.', '추가 회신입니다. “'+laterReply+'”\n추가 회신을 반영해 구매팀의 기한만 다시 알려 줘. 근거 문장을 그대로 보여 줘.','회신과 부탁 복사')}
      <div class="field-session" id="resume-session"><div class="field-session-layout"><figure class="field-session-shot"><button type="button" data-image="assets/screen-session.webp" data-alt="Claude Code 공식 데모의 New 메뉴와 Recents 목록, 선택된 New session" aria-label="Claude Code 새 세션과 최근 작업 전체 화면 크게 보기"><span class="field-session-snippet field-session-new"><img loading="lazy" src="assets/screen-session.webp" alt="왼쪽 위 New 버튼"></span><span class="field-session-cut" aria-hidden="true"></span><span class="field-session-snippet field-session-recents"><img loading="lazy" src="assets/screen-session.webp" alt="왼쪽 아래 Recents에 New session과 이전 작업 제목이 보입니다"></span><span class="field-zoom">${icon('zoom')}</span></button><figcaption>Claude Code 공식 데모의 왼쪽 메뉴 두 곳을 확대한 화면입니다. ${external('https://claude.com/ko/product/claude-code','화면 출처')}</figcaption></figure><div><h3>어제 하던 일은 어디서 이어 갈까요?</h3><p><strong>세션</strong>은 한 작업을 이어 가는 대화입니다. Code에서 왼쪽 <strong>Recents(최근 작업)</strong> 아래에 있는 이전 작업 제목을 누르면 그 세션을 다시 엽니다.</p><p>다른 업무를 새로 시작할 때는 왼쪽 위 <strong>New(새로 만들기)</strong>를 누르세요. 데모에서는 최근 목록에 <strong>New session</strong>이 표시되고 빈 입력칸이 열립니다. 일반 Claude 채팅에서는 내 대화 목록에서 제목을 찾습니다.</p></div></div><p>기존 공지 대화를 열고 “구매팀 기한은 언제야?”라고 물어보세요. 이어 새 대화에서 같은 질문을 보내 보세요. 답이 나오면 날짜의 근거가 어느 회신인지 확인합니다. 새 대화에 근거가 보이지 않으면 원문과 회신을 함께 건네세요.</p><div class="field-small-actions">${copy('구매팀 기한은 언제야? 근거 문장을 보여 줘. 원문이 필요하면 먼저 요청해 줘.','질문만 복사')}${copy(noticeText+'\n\n추가 회신: '+laterReply+'\n\n구매팀 기한과 근거 문장을 알려 줘.','원문·회신 함께 복사')}</div></div>
      <div class="field-usage" id="account-usage">${photo('usage','개인 Max 계정에서 촬영된 예시입니다. 본인의 Team 사용량은 설정에서 확인하세요.')}<div><h3>남은 사용량은 어디서 볼까요?</h3><p><strong>설정 → 사용량</strong>에서 5시간 구간과 주간 구간의 사용량·초기화 시각을 봅니다. Team 기본 한도는 직원별로 적용되며 내 채팅과 Code 작업이 함께 반영됩니다.</p><p>자료 길이, 모델과 effort에 따라 사용량이 달라집니다. 예를 들어 새 5시간 구간의 첫 요청을 오전 10시에 보내면 오후 3시에 그 구간이 초기화됩니다. 오전 11시에 새 대화를 열어도 초기화 시각은 그대로입니다. 주간 한도에는 계정에 표시된 별도 초기화 시각이 적용됩니다.</p>${external('https://claude.ai/settings/usage','내 사용량 화면 열기','field-action-link')}</div></div>
      <p class="field-verify"><strong>“근거가 없다”와 “한도에 도달했다”를 구분하세요.</strong> 새 대화에서 구매팀 기한을 모르면 추가 회신을 붙여 컨텍스트를 보충합니다. 사용 한도 안내가 뜨면 설정에서 어느 구간이 찼는지, 몇 시에 다시 쓸 수 있는지 봅니다.</p>
      <p class="field-source">${external(usageHelp,'사용량과 대화 길이 공식 안내')} · ${external('https://code.claude.com/docs/en/how-claude-code-works','Claude Code의 컨텍스트와 세션')}</p>
    </div>`;
  }

  function memory(){
    return `<div class="field-guide"><div class="field-folder-layout"><div class="field-folder-tree"><div class="field-folder-title">${icon('folder')} 해천 AI 연습</div><ul><li><b>첫공지.txt</b><span>이번에 읽을 원본</span></li><li><b>CLAUDE.md</b><span>이 폴더의 작성 지침</span></li><li><b>배차요약.txt</b><span>새 공지를 정리한 결과</span></li></ul></div>
      <div class="field-memory-explain"><h3>바뀌는 사실과 반복할 규칙을 구분합니다</h3><p>장비 반입 회의가 <strong>12월 14일</strong>이라는 사실은 공지 원문에 둡니다. <strong>“기한이 없으면 미정”</strong>처럼 다음 공지에도 적용할 규칙은 <b>CLAUDE.md</b>에 적습니다. 같은 폴더에서 새 Code 세션을 열면 이 지침을 참고할 수 있습니다.</p><p><strong>자동 메모리</strong>는 기능이 켜져 있을 때 Claude Code가 반복된 선호나 수정 사항 중 일부를 메모하는 기능입니다. 확정한 날짜나 팀의 작성 기준은 직접 확인할 수 있는 문서에 남깁니다.</p></div></div>
      <div class="field-file-steps"><div><b>원본 저장</b><p>연습 폴더의 Code 입력창에 보냅니다.</p>${copy('선택한 폴더에 첫공지.txt를 만들어 다음 원문을 그대로 저장해 줘.\n\n'+noticeText,'원본 저장 요청 복사')}</div><div><b>지침 만들기</b><p>표의 네 항목과 미정 표기 규칙을 저장합니다.</p>${copy('지금 선택한 폴더에 CLAUDE.md를 만들어 줘. 다음 세 줄을 넣어 줘.\n\n'+groundRules,'팀 지침 복사')}</div><div><b>다른 공지에 적용</b><p>같은 폴더의 새 Code 세션에 보냅니다.</p>${copy('아래 공지를 우리 팀 방식으로 정리해서 배차요약.txt로 저장해 줘.\n\n'+dispatch,'새 공지와 부탁 복사')}</div></div>
      <div class="field-file-check">${photo('files','Windows에서 촬영한 연습 파일 예시. 확장자를 숨긴 화면에서는 파일 이름만 보입니다.')}<p><strong>배차요약.txt에서 확인하세요.</strong> 회의는 12월 17일 오전 10시입니다. 시공팀 제출은 12월 16일 오후 3시, 구매팀 기한은 미정입니다.</p></div>
      <p class="field-source">${external('https://code.claude.com/docs/en/memory','Claude Code 지침과 자동 메모리 안내')}</p></div>`;
  }

  function work(){
    const jobs=[['계약','다우오피스','계약 변경 요청서에서 바뀐 조항과 기한을 찾습니다.'],['구매','케이랩','매입 전표에서 중복 후보를 뽑고 원본 전표번호와 금액을 대조합니다.'],['입찰','비드마스타','공고마다 제출 서류와 마감 시각을 옮겨 적습니다.'],['공무','다우오피스','현장별 장비 목록을 모아 품목과 수량을 확인합니다.'],['시공','다우오피스','작업일지에서 다음 날 담당자와 할 일을 뽑습니다.']];
    return `<div class="field-guide"><div class="field-work"><div class="field-time-slip"><span>${icon('clock')} 입찰 공고 정리 예시</span><h3>주당 60분</h3><div><b>주 3회</b><i>×</i><b>건당 20분</b></div><p>현재 이 일에 드는 시간입니다. 다음번에는 AI를 쓴 뒤 같은 일에 걸린 시간을 재어 비교하세요.</p></div><div><h3>내 업무 한 건을 종이에 적어 보세요</h3><p>① 분야와 시스템, ② 원본 서류, ③ 주당 횟수와 건당 시간, ④ AI에 맡길 한 단계, ⑤ 사람이 확인할 값을 적습니다. 말로 설명해도 좋습니다.</p><p class="field-work-example">“비드마스타 공고에서 마감일을 옮기는 일을 맡기겠습니다. 최종 시각과 제출 조건은 원문에서 확인하겠습니다.”</p></div></div><div class="field-job-list">${jobs.map(([a,b,c])=>'<div><strong>'+a+'</strong><span>'+b+'</span><p>'+c+'</p></div>').join('')}</div><p class="field-verify">각자 낸 사례에서 반복 시간이 길고 원문으로 검증하기 쉬운 업무 다섯 가지를 함께 고릅니다. 다음 회차에는 민감한 정보를 가린 대표 서류 2~3건을 준비합니다.</p></div>`;
  }

  window.HC_GUIDE={setup, notice, concepts, memory, work};
})();
