(() => {
  'use strict';

  const directory = 'assets/';
  const original = '12월 14일 오후 2시 장비 반입 일정 회의. 공무팀은 12월 11일 오후 4시까지 현장별 장비 목록을 취합한다. 구매팀은 임차 가능 여부를 확인한다.';
  const request = '이 공지를 담당, 할 일, 기한, 근거 문장 네 항목으로 정리해 줘. 회의 시각은 따로 적고, 원문에 없는 기한은 “미정”이라고 표시해 줘.';
  const reply = '구매팀은 12월 13일 오전 11시까지 임차 가능 여부를 회신한다.';
  const rules = '공지에서 담당·할 일·기한·근거 문장을 정리한다.\n회의 시각을 제출 기한과 구분한다.\n원문에 기한이 없으면 미정으로 쓰고, 날짜와 숫자는 원문과 맞춘다.';
  const dispatch = '12월 17일 오전 10시에 차량 배차 회의를 연다. 시공팀은 12월 16일 오후 3시까지 현장별 차량 수요를 제출한다. 구매팀은 대체 차량 임차 여부를 확인한다.';
  const icons = {
    back: '<path d="M18 12H5m6-6-6 6 6 6"/>',
    next: '<path d="M5 12h13m-6-6 6 6-6 6"/>',
    expand: '<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',
    zoom: '<circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6M7 10h6m-3-3v6"/>',
    book: '<path d="M3 4h6q3 0 3 3 0-3 3-3h6v15h-6q-3 0-3 2 0-2-3-2H3z"/>',
    copy: '<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V3H4v14h2"/>'
  };
  function icon(key) {
    return '<svg class="deck-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + icons[key] + '</svg>';
  }
  function escape(value) {
    return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  }
  function photo(file, description, caption, crop = '') {
    const src = directory + 'screen-' + file + '.webp';
    const image = '<img src="' + src + '" alt="' + escape(description) + '">';
    const frame = crop === 'session' ? '<span class="deck-fragment-new">'+image+'</span><span class="deck-fragment-list"><img src="'+src+'" alt="최근 작업 목록"></span>' : image;
    return '<figure class="deck-photo"><button type="button" class="deck-shot deck-shot-' + (crop || 'full') + '" data-image="' + src + '" data-alt="' + escape(description) + '" aria-label="' + escape(description + ' 크게 보기') + '">'+frame+'<span class="deck-zoom">' + icon('zoom') + '</span></button><figcaption>' + caption + '</figcaption></figure>';
  }
  function paper(label, content, extra = '') {
    return '<div class="deck-paper ' + extra + '"><p class="deck-paper-label">' + label + '</p>' + content + '</div>';
  }
  function notes(lines) {
    return '<dl class="deck-pairs">' + lines.map(([term, definition])=>'<div><dt>'+term+'</dt><dd>'+definition+'</dd></div>').join('')+'</dl>';
  }
  function split(first, second, extra = '') {
    return '<div class="deck-split ' + extra + '">' + first + second + '</div>';
  }
  function copy(text, label) {
    return '<button type="button" class="deck-copy" data-prompt="' + escape(text) + '">' + icon('copy') + escape(label) + '</button>';
  }
  function qr() {
    return '<div class="deck-join"><button type="button" data-image="assets/join-qr.png" data-alt="해천 실무교육 접속 QR" aria-label="접속 QR 크게 보기"><img src="assets/join-qr.png" alt="해천 실무교육 접속 QR"></button><div><b>내 화면에서 따라하기</b><a href="https://zeusk302-png.github.io/hc/">zeusk302-png.github.io/hc/</a></div></div>';
  }
  const groups = {
    setup:'설치와 로그인', notice:'첫 업무 요청', concepts:'작동 원리와 사용 한도', pause:'쉬는 시간',
    models:'모델 선택', effort:'검토 강도', plan:'계획 모드', memory:'지침과 메모리', work:'우리 업무에 적용'
  };
  const slides = [
    {
      group:'setup', time:'10:00–10:03', variant:'cover', title:'해천에서 시작하는<br>Claude Code', intro:'장비 반입 공지를 읽고, 담당별 할 일을 뽑아, 다음 공지에도 쓸 팀 지침을 만듭니다.',
      body: () => '<div class="deck-cover-art"><img src="assets/cable-field-plate.webp" alt="해저 케이블 포설선과 수중 케이블 단면을 그린 일러스트"></div>'+qr()
    },
    {
      group:'setup', time:'10:03–10:12', title:'설치하고, 초대받은 계정으로 로그인합니다',
      intro:'Claude 데스크톱 앱 안의 Code 탭을 사용합니다. 개인 플랜은 개인 구독이고, 오늘 쓸 Team은 회사가 초대와 좌석을 관리합니다.',
      body: () => split(photo('download','Claude 다운로드 페이지의 Windows 다운로드 버튼','<b>1. 설치</b>　Windows용 파일을 받아 엽니다. <a class="deck-source-link" href="https://claude.com/ko/download" target="_blank" rel="noopener noreferrer">공식 다운로드 ↗</a>'),
        photo('login','Claude 로그인 화면의 이메일 입력란과 Google 버튼','<b>2. 로그인</b>　회사 초대를 받은 이메일로 로그인합니다. 조직 선택 화면이 뜨면 해천 Team을 고릅니다.'),'deck-twoshot')
    },
    {
      group:'setup', time:'10:12–10:20', title:'Claude가 일할 폴더를 고릅니다',
      intro:'바탕화면에 “해천 AI 연습” 폴더를 만드세요. Claude 앱에서 Code → Local을 열고 이 폴더를 선택합니다.',
      body: () => split(photo('folder','Windows에서 해천 AI 연습 폴더를 선택하는 화면','Windows에서 촬영한 폴더 선택 화면입니다.'),
        paper('첫 입력', '<h3>“이 폴더에서 어떤 일을 도와줄 수 있어?”</h3><p>문장을 복사한 뒤 Claude의 입력칸을 누르세요. 오른쪽 클릭 → 붙여넣기 → 위쪽 화살표 순서로 보냅니다.</p>'+copy('이 폴더에서 어떤 일을 도와줄 수 있어?','첫 질문 복사')))
    },
    {
      group:'notice', time:'10:20–10:28', title:'공지 원문과 부탁을 한 번에 건넵니다',
      intro:'AI는 입력에서 패턴과 관계를 찾아 답을 만드는 도구입니다. 현장 상황을 알려 주려면 공지 원문을 함께 보내야 합니다.',
      body: () => split(paper('해천 연습용 공지','<blockquote>'+original+'</blockquote>'),
        paper('Claude에 보낼 부탁','<blockquote>'+request+'</blockquote>'+copy(original+'\n\n'+request,'원문과 부탁 함께 복사'),'deck-paper-soft'))
    },
    {
      group:'notice', time:'10:28–10:35', title:'회의 시각과 제출 기한을 따로 읽습니다',
      intro:'답에서 날짜를 하나씩 짚고 같은 날짜가 원문의 어느 문장에 있는지 찾으세요.',
      body: () => '<div class="deck-calendar"><div class="deck-date"><span>장비 반입 일정 회의</span><b>12<span>월</span> 14<span>일</span></b><strong>오후 2시</strong></div><div class="deck-outcomes">'+
        notes([['공무팀','현장별 장비 목록 취합 <strong>12월 11일 오후 4시까지</strong>'],['구매팀','임차 가능 여부 확인 <strong>기한 미정</strong>']])+
        '<p>구매팀 문장에는 기한이 없습니다. “미정”으로 적으면 따로 확인할 항목이 남습니다.</p></div></div>'
    },
    {
      group:'concepts', time:'10:35–10:42', title:'AI는 문장을 작은 조각으로 읽습니다',
      intro:'토큰은 문장을 읽고 답을 쓸 때 쓰는 처리 단위입니다. 한 단어가 여러 토큰으로 나뉠 수도 있습니다.',
      body: () => split(paper('토큰 · 분할 원리를 보여 주는 예시','<div class="deck-tokens"><span>장비</span><span> 목록</span><span>을</span><span> 확인</span><span>해</span><span> 줘</span></div><p>실제 경계와 개수는 모델의 분할 방식에 따라 달라집니다. 입력도, 생성한 답도 토큰으로 셉니다.</p>'),
        paper('컨텍스트 · 이번 답에서 볼 수 있는 자료','<div class="deck-stack"><span>공지 원문</span><span>지금까지 주고받은 말</span><span>이번 부탁과 관련 파일 내용</span></div><p>한번에 담을 수 있는 토큰 수가 정해져 있어 대화가 길어지면 앞 내용이 요약될 수 있습니다.</p>','deck-paper-soft'))
    },
    {
      group:'concepts', time:'10:42–10:49', title:'같은 세션에 회신을 추가해 보세요',
      intro:'세션은 한 업무를 이어 가는 대화입니다. 같은 세션에서는 앞의 공지와 뒤의 회신을 함께 참고할 수 있습니다.',
      body: () => split(photo('session','Claude Code 왼쪽의 New와 Recents에서 세션을 고르는 화면','기존 업무는 Recents에서 열고, 다른 업무를 시작할 때는 New를 누릅니다.','session'),
        paper('구매팀의 추가 회신','<blockquote>“'+reply+'”</blockquote><p>이제 구매팀 기한은 <strong>12월 13일 오전 11시</strong>입니다. 새 세션에서도 같은 답을 얻으려면 어떤 자료를 건네야 할까요?</p>'+copy('추가 회신입니다. “'+reply+'”\n구매팀 기한과 근거 문장을 알려 줘.','회신과 요청 복사')))
    },
    {
      group:'concepts', time:'10:49–10:55', title:'사용 한도는 일정 기간 이용한 양입니다',
      intro:'같은 질문 한 번이어도 공지 한 장을 읽는 일과 긴 공지 여러 건을 대조하는 일은 처리량이 다릅니다. 쓰는 모델과 답의 길이도 영향을 줍니다.',
      body: () => split(photo('usage','기간별 사용량과 초기화 시각을 보여 주는 사용량 화면','개인 Max 화면 예시입니다. 내 Team 계정의 수치와 초기화 시각은 각자 확인하세요.'),
        notes([['어디서 볼까요?','Claude 설정의 Usage(사용량)를 열어 현재 구간과 주간 사용량을 확인합니다.'],['한도에 닿으면?','화면에서 어느 구간의 한도에 닿았는지, 언제 다시 사용할 수 있는지 봅니다. 새 세션을 열어도 기간 사용량은 이어집니다.']]))
    },
    {
      group:'pause', time:'10:55–11:05', variant:'pause', title:'잠시 쉬어 갑니다', intro:'다음 시간에는 같은 공지를 놓고 모델, 검토 강도, 계획 모드를 바꿔 봅니다.',
      body: () => '<div class="deck-break-clock"><span>다시 시작하는 시각</span><b>11<i>:</i>05</b></div>'+qr()
    },
    {
      group:'models', time:'11:05–11:15', title:'같은 공지에도 맡길 일에 따라 모델을 고릅니다',
      intro:'모델은 요청을 처리하는 AI의 종류입니다. 공지와 구매팀 추가 회신을 놓고 세 모델에 어울리는 부탁을 비교해 보세요.',
      body: () => split(photo('models','Claude Code 공식 데모에서 연 모델 선택 메뉴','Claude Code 공식 데모 화면입니다. 계정에 따라 선택할 수 있는 모델이 달라집니다.'),
        notes([['Haiku · 하이쿠','짧은 원문에서 회의 시각 하나 찾기 → 12월 14일 오후 2시.'],['Sonnet · 소네트','공지와 회신을 합쳐 담당별 업무 초안 작성 → 공무팀은 11일, 구매팀은 13일 마감.'],['Opus · 오퍼스','서로 다른 날짜의 근거 대조 → 회의일은 있으나 실제 장비 반입일은 자료에서 확인되지 않음.']]))
    },
    {
      group:'effort', time:'11:15–11:25', title:'같은 모델에서도 검토 강도를 고를 수 있습니다',
      intro:'Effort는 답을 만들 때 모델이 얼마나 많은 노력을 들일지 조절합니다. 높이면 복잡한 비교에 도움이 될 수 있고 응답 시간과 사용량도 늘 수 있습니다.',
      body: () => split('<div>'+photo('permission','Claude Code 입력창의 Opus 모델과 Extra high 검토 강도 표시','공식 데모에서 Opus 옆에 Extra high가 보입니다. 선택 항목은 모델에 따라 다릅니다.','effort')+
        '<p class="deck-aside">강도를 높여도 원문에 없는 장비 반입일은 직접 확인해야 합니다.</p></div>',
        notes([['Low · 낮음','“공무팀 마감만 뽑아 줘.” 한 문장에서 일정 하나를 찾습니다.'],['Medium · 중간','“두 팀의 담당·업무·기한을 정리해 줘.” 공지와 회신을 합칩니다.'],['High · 높음','“공지와 회신에서 바뀐 기한과 근거를 대조해 줘.” 서로 다른 날짜의 의미를 살핍니다.']]))
    },
    {
      group:'plan', time:'11:25–11:30', title:'파일을 고치기 전에 계획부터 봅니다',
      intro:'Code 입력창 아래의 권한 메뉴에서 Plan mode를 고릅니다. Claude가 자료를 읽고 작업 순서를 제안하는 동안 대상 파일은 편집하지 않습니다.',
      body: () => split(photo('permission','공식 Claude Code 권한 메뉴의 Plan mode','공식 데모에서 권한 메뉴를 연 모습입니다. Plan mode 항목을 선택하세요.','plan'),
        paper('장비 반입 공지와 구매팀 회신','<blockquote>“두 자료로 공지요약.txt를 만들 계획을 먼저 보여 줘.”</blockquote><p>계획에 회의 시각과 제출 기한을 구분하는 기준이 들어 있는지 읽어 보세요.</p>'+copy(original+'\n\n구매팀 추가 회신\n'+reply+'\n\n두 자료로 공지요약.txt를 만들 계획을 먼저 보여 줘. 담당·할 일·기한·근거를 어떻게 정리할지, 기한이 없을 때 어떻게 쓸지 알려 줘. 파일을 만들기 전에 내 확인을 기다려 줘.','두 자료와 계획 요청 복사')))
    },
    {
      group:'plan', time:'11:30–11:35', title:'계획을 확인한 뒤 실행을 승인합니다',
      intro:'예를 들어 “제공한 공지와 회신을 바탕으로 공지요약.txt를 새로 만들겠다”는 계획을 받았습니다. 작성 기준과 결과 파일 이름을 확인한 뒤 실행하세요.',
      body: () => split(photo('changes','Claude Code에서 파일 변경 내역을 검토하는 공식 데모 화면','공식 데모의 변경 내역 예시입니다. 내 작업에서는 변경된 파일 이름과 본문을 확인합니다.'),
        notes([['계획 검토','대상 파일이나 결과 이름이 다르면 계획 수정을 요청합니다.'],['실행 승인','계획을 승인하고 작업을 시작합니다. 실제 편집을 허용하는 단계입니다.'],['변경 내역 확인','공지요약.txt를 열고 날짜·시각을 원문과 대조합니다. 선택한 권한 모드에 따라 편집 때 확인 요청이 뜰 수 있습니다.']]))
    },
    {
      group:'memory', time:'11:35–11:42', title:'다음 업무에도 쓸 규칙을 파일에 적습니다',
      intro:'CLAUDE.md는 Claude Code가 이 폴더에서 참고하는 지침 파일입니다. 매번 달라지는 공지와 반복해서 적용할 기준을 나눠 저장하세요.',
      body: () => split(paper('첫공지.txt · 이번 일의 사실','<blockquote>장비 반입 일정 회의는 <strong>12월 14일 오후 2시</strong>에 열린다.</blockquote><p>다음 배차 공지의 회의 시각은 그 공지에서 다시 찾습니다.</p>'+copy('현재 연습 폴더에 첫공지.txt를 만들어 다음 원문을 그대로 저장해 줘.\n\n'+original,'원본 저장 요청 복사')),
        paper('CLAUDE.md · 다음에도 적용할 규칙','<blockquote>회의 시각과 제출 기한을 구분한다. 기한이 없으면 <strong>“미정”</strong>으로 쓴다.</blockquote><p>자동 메모리를 켜면 Claude가 일부 선호를 기록할 수 있습니다. 팀에서 확정한 규칙은 지침 파일에 직접 적어 두세요.</p>'+copy('현재 연습 폴더에 CLAUDE.md를 만들고 다음 규칙을 세 줄로 저장해 줘.\n\n'+rules,'팀 지침 생성 요청 복사'),'deck-paper-soft'))
    },
    {
      group:'memory', time:'11:42–11:50', title:'새 세션에서 다른 공지에 지침을 적용합니다',
      intro:'같은 연습 폴더에서 새 세션을 열고 차량 배차 공지를 넣으세요. “우리 팀 방식으로 정리해서 배차요약.txt로 저장해 줘”라고 부탁합니다.',
      body: () => split(photo('files','해천 AI 연습 폴더 안의 CLAUDE, 배차요약, 첫공지 파일','Windows 파일 탐색기의 연습 파일 예시입니다. 확장자를 숨긴 화면에서는 이름만 보입니다.'),
        '<div>'+notes([['배차 회의','12월 17일 오전 10시'],['시공팀 제출 기한','12월 16일 오후 3시'],['구매팀 회신 기한','미정. 배차요약.txt를 열어 세 값이 알맞은 자리에 있는지 확인하세요.']])+copy('아래 공지를 우리 팀 방식으로 정리해서 배차요약.txt로 저장해 줘.\n\n'+dispatch,'새 공지와 저장 요청 복사')+'</div>')
    },
    {
      group:'work', time:'11:50–11:57', title:'내가 매주 반복하는 일 하나를 고릅니다',
      intro:'계약·구매·입찰·공무·시공 중 내 업무를 떠올려 보세요. 어느 시스템에서 어떤 서류를 보고, 누가 마지막 값을 확인하나요?',
      body: () => split('<div class="deck-timecard"><span>비드마스타 입찰 공고 정리 예시</span><b>60<small>분 / 주</small></b><p>주 3회 × 한 건에 20분</p></div>',
        paper('업무를 한 문장으로','<blockquote>“입찰 공고에서 제출 마감을 옮기는 일을 맡기겠습니다. 최종 시각과 제출 조건은 공고 원문에서 확인하겠습니다.”</blockquote><p>현재 걸리는 시간을 적어 두면 다음번에 AI를 쓴 뒤 얼마나 달라졌는지 비교할 수 있습니다.</p>'))
    },
    {
      group:'work', time:'11:57–12:00', title:'다음 시간에 다룰 업무를 함께 고릅니다',
      intro:'각자 낸 사례에서 반복 시간이 길고 결과를 원문으로 확인할 수 있는 업무 다섯 가지를 고르세요.',
      body: () => split(paper('다음 회차 준비','<h3>대표 서류 2~3건</h3><p>선정한 업무의 서류에서 민감한 정보를 가립니다. 어디에서 값을 찾아 어떤 결과로 옮기는지 표시해 오세요.</p>'),
        '<div class="deck-closing"><p class="deck-paper-label">교육 자료 다시 보기</p><h3>필요할 때 예문을<br>다시 복사하세요.</h3>'+qr()+'</div>')
    }
  ];
  function navItem(index, isPrevious) {
    const name = isPrevious ? '이전' : '다음';
    const inner = isPrevious ? icon('back')+name : name+icon('next');
    if (index < 1 || index > slides.length) return '<span class="deck-navbtn deck-nav-disabled" aria-disabled="true">'+inner+'</span>';
    return '<a class="deck-navbtn'+(isPrevious?'':' deck-nav-next')+'" href="#ppt/'+index+'" aria-label="'+name+' 슬라이드">'+inner+'</a>';
  }
  function render(index) {
    const target = document.getElementById('deck');
    if (!target) return;
    const current = Math.max(1,Math.min(slides.length,Math.trunc(Number(index)) || 1));
    const slide = slides[current - 1];
    const group = groups[slide.group];
    const unitLink = slide.group === 'pause' ? 'contents' : slide.group;
    const label = slide.variant === 'cover' ? '2026. 12. 11　금요일' : group;
    target.innerHTML = '<div class="deck-frame'+(slide.variant?' deck-frame-'+slide.variant:'')+'">'+
      '<header class="deck-ribbon"><a class="deck-return" href="#contents">'+icon('back')+'<span>강의 목차</span></a><span class="deck-edition">해천 실무교육 <i></i> 발표</span><button type="button" class="deck-expand" data-fullscreen title="전체 화면 전환" aria-label="전체 화면 전환">'+icon('expand')+'<span>전체 화면</span></button></header>'+
      '<div class="deck-scroll" role="region" aria-label="발표 슬라이드 '+current+'"><article class="deck-sheet"><div class="deck-heading"><div class="deck-meta"><span>'+label+'</span><time>'+slide.time+'</time></div><h1>'+slide.title+'</h1><p class="deck-intro">'+slide.intro+'</p></div><div class="deck-exhibit">'+slide.body()+'</div></article></div>'+
      '<footer class="deck-controlstrip"><a class="deck-reading" href="#'+unitLink+'">'+icon('book')+'<span>따라하기 자료</span></a><div class="deck-position" aria-label="'+current+' / '+slides.length+'장"><b>'+String(current).padStart(2,'0')+'</b><span>/</span>'+slides.length+'</div><nav class="deck-prevnext" aria-label="슬라이드 이동">'+navItem(current-1,true)+navItem(current+1,false)+'</nav></footer>'+
      '<div class="deck-progress" aria-hidden="true"><i style="width:'+(100*current/slides.length)+'%"></i></div></div>';
  }
  window.HC_DECK = {count:slides.length, render};
})();
