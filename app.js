(function initializeWorkshop() {
  'use strict';
  const guide = document.querySelector('#guide');
  const deck = document.querySelector('#deck');
  const viewer = document.querySelector('#viewer');
  const viewerTitle = document.querySelector('#viewer-title');
  const viewerContent = document.querySelector('#viewer-content');
  const toast = document.querySelector('#toast');
  const pageTitle = document.title;
  const joinURL = 'https://zeusk302-png.github.io/hc/';
  const units = [
    ['setup','10:00','10:20','설치·로그인','회사의 Claude를 내 PC에서 열기',window.HC_GUIDE.setup],
    ['notice','10:20','10:35','첫 업무 요청','공지에서 내 팀의 마감 찾기',window.HC_GUIDE.notice],
    ['concepts','10:35','10:55','토큰·컨텍스트·한도','Claude는 무엇을 읽고 기억할까요?',window.HC_GUIDE.concepts],
    ['models','11:05','11:15','모델 선택','같은 공지, 세 가지 모델',window.HC_CONTROLS.models],
    ['effort','11:15','11:25','검토 강도','얼마나 깊이 살펴볼까요?',window.HC_CONTROLS.effort],
    ['plan','11:25','11:35','Plan 모드','파일을 만들기 전, 계획부터',window.HC_CONTROLS.plan],
    ['memory','11:35','11:50','지침과 메모리','우리 팀의 작성 기준 남기기',window.HC_GUIDE.memory],
    ['work','11:50','12:00','현업에 적용','다음 주에 맡길 업무 고르기',window.HC_GUIDE.work]
  ];
  const menus = units.map(([id,start,,label]) => `<a href="#${id}"><span>${label}</span><time>${start}</time></a>`);
  document.querySelector('#contents-links').innerHTML = menus.join('');
  const breakTime = '<aside id="break" class="break"><div class="wrap break-inner"><time>10:55–11:05</time><h2>쉬는 시간</h2><p>11시 5분에 모델 선택부터 이어갑니다.</p></div></aside>';
  document.querySelector('#units').innerHTML = units.map(([id,start,end,,title,body]) =>
    (id === 'models' ? breakTime : '') + `<section class="unit" id="${id}" aria-labelledby="${id}-title"><div class="wrap"><header class="unit-header"><time>${start}–${end}</time><h2 id="${id}-title">${title}</h2></header>${body()}</div></section>`
  ).join('');

  const oldSteps = [
    'top','setup','setup','setup','setup','concepts','context-window','account-usage',
    'notice','notice','refine-notice','break','context-window','resume-session','resume-session',
    'account-usage','memory','memory','memory','memory','work','work','work'
  ];
  let slide = 0;
  let toastTimer = 0;
  let lastTrigger;
  function showToast(message) {
    toast.textContent = message;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {toast.textContent = '';}, 3000);
  }
  function openViewer(title,content,trigger) {
    viewerTitle.textContent = title;
    viewerContent.replaceChildren(content);
    lastTrigger = trigger;
    viewer.showModal();
  }
  function showImage(trigger) {
    const box = document.createElement('div');
    box.className = 'viewer-shot';
    const image = document.createElement('img');
    image.src = trigger.dataset.image;
    image.alt = trigger.dataset.alt || '수업 화면';
    const caption = document.createElement('p');
    caption.textContent = image.alt;
    box.append(image,caption);
    openViewer('화면 크게 보기',box,trigger);
  }
  function showQR(trigger) {
    const box = document.createElement('div');
    box.className = 'qr-box';
    box.innerHTML = `<img src="assets/join-qr.png" alt="해천 교육 페이지 접속 QR 코드"><p>휴대폰 카메라로 비추면 안내서가 열립니다.</p><a href="${joinURL}">zeusk302-png.github.io/hc/</a>`;
    openViewer('내 기기에서 열기',box,trigger);
  }
  async function copyPrompt(trigger) {
    const prompt = trigger.dataset.prompt;
    try {
      await navigator.clipboard.writeText(prompt);
      showToast('복사했습니다. Claude 입력칸에 붙여넣으세요.');
    } catch {
      const block = document.createElement('p');
      block.className = 'copy-selection';
      block.textContent = prompt;
      openViewer('선택한 예문을 복사하세요',block,trigger);
      const range = document.createRange();
      range.selectNodeContents(block);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      if (document.execCommand('copy')) {
        viewer.close();
        showToast('복사했습니다. Claude 입력칸에 붙여넣으세요.');
      }
    }
  }
  function route() {
    let key = location.hash.slice(1);
    const present = key.match(/^ppt\/(\d+)$/);
    if (present && window.HC_DECK) {
      const wanted = Math.max(1,Math.min(Number(present[1]),window.HC_DECK.count));
      const enteringDeck = deck.hidden;
      deck.hidden = false;
      guide.hidden = true;
      slide = wanted;
      document.body.classList.add('presenting');
      window.HC_DECK.render(wanted);
      document.title = `해천 실무교육 · 발표 ${wanted}/${window.HC_DECK.count}`;
      window.scrollTo(0,0);
      if (enteringDeck) {
        deck.tabIndex = -1;
        deck.focus({preventScroll:true});
      }
      return;
    }
    const wasDeck = !deck.hidden;
    if (wasDeck && document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(()=>{});
    }
    document.body.classList.remove('presenting');
    guide.hidden = false;
    deck.hidden = true;
    slide = 0;
    document.title = pageTitle;
    const legacy = key.match(/^learn\/(\d+)$/);
    if (legacy || /^(script|speaker|transcript|learn)(\/|$)/.test(key)) {
      key = (legacy && oldSteps[Number(legacy[1])-1]) || 'top';
      history.replaceState(null,'',`#${key}`);
    }
    const target = document.getElementById(key);
    if (target instanceof HTMLElement) {
      target.scrollIntoView();
      if (wasDeck && key === 'contents') document.querySelector('.contents-links a').focus({preventScroll:true});
    } else if (!key || wasDeck) {
      window.scrollTo(0,0);
    }
  }
  document.addEventListener('click', event => {
    const trigger = event.target.closest('button');
    if (!trigger) return;
    if (trigger.matches('[data-prompt]')) copyPrompt(trigger);
    if (trigger.matches('[data-image]')) showImage(trigger);
    if (trigger.matches('[data-qr]')) showQR(trigger);
    if (trigger.matches('[data-fullscreen]')) {
      if (document.fullscreenElement) document.exitFullscreen().catch(()=>showToast('브라우저의 전체 화면 메뉴를 이용하세요.'));
      else if(document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(()=>showToast('브라우저의 전체 화면 메뉴를 이용하세요.'));
      else showToast('이 브라우저에서는 브라우저 메뉴에서 전체 화면을 선택하세요.');
    }
  });
  document.querySelector('#close-viewer').addEventListener('click',()=>viewer.close());
  viewer.addEventListener('click',event=>{if(event.target===viewer) {
    const rect=viewer.getBoundingClientRect();
    if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom) viewer.close();
  }});
  viewer.addEventListener('close',()=>{if(lastTrigger?.isConnected)lastTrigger.focus({preventScroll:true});});
  window.addEventListener('hashchange',route);
  window.addEventListener('keydown',event=>{
    if(!slide || viewer.open || event.ctrlKey || event.metaKey || event.altKey) return;
    const movement = {ArrowRight:1,PageDown:1,ArrowLeft:-1,PageUp:-1};
    if(event.key in movement || event.key==='Home' || event.key==='End') {
      event.preventDefault();
      const wanted = event.key==='Home' ? 1 : event.key==='End' ? window.HC_DECK.count : slide + movement[event.key];
      location.hash = `ppt/${Math.max(1,Math.min(window.HC_DECK.count,wanted))}`;
    }
  });
  route();
})();
