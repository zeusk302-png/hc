(function initializeWorkshop() {
  'use strict';
  const guide = document.querySelector('#guide');
  const deck = document.querySelector('#deck');
  const viewer = document.querySelector('#viewer');
  const viewerTitle = document.querySelector('#viewer-title');
  const viewerContent = document.querySelector('#viewer-content');
  const toast = document.querySelector('#toast');
  const pageTitle = document.title;
  const day = window.HC_SESSION?.day;
  const joinURL = 'https://zeusk302-png.github.io/hc/' + (day ? day + '/' : '');
  const oldSteps = [
    'top','setup','setup','login','login','concepts','concepts','concepts',
    'prompt','prompt','prompt','break','concepts','concepts','concepts',
    'concepts','memory','memory','memory','memory','work','work','work'
  ];
  const aliases = {'prompt-demo':'prompt-p-1','models-demo':'models-p-1','memory-demo':'memory-p-1','work-p-2':'priority-p-1',notice:'participant-notice','refine-notice':'prompt','context-window':'concepts',
    'account-usage':'concepts','resume-session':'concepts',effort:'models-p-3',plan:'models-p-4',
    materials:'prompt-p-1','material-title':'prompt-p-1','more-materials-title':'prompt-p-5'};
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
    image.src = trigger.querySelector('picture img')?.currentSrc || trigger.dataset.image;
    image.alt = trigger.dataset.alt || '수업 화면';
    const caption = document.createElement('p');
    caption.textContent = image.alt;
    if (trigger.dataset.image?.startsWith('assets/real3/today/')) {
      const frame = document.createElement('div');
      frame.className = 'today-zoom';
      frame.dataset.image = trigger.dataset.image;
      frame.dataset.alt = image.alt;
      frame.append(image);
      box.append(frame,caption);
    } else {
      box.append(image,caption);
    }
    openViewer('화면 크게 보기',box,trigger);
  }
  function showQR(trigger) {
    const box = document.createElement('div');
    box.className = 'qr-box';
    box.innerHTML = `<img src="assets/join-${day || 'qr'}.png" alt="해천 교육 페이지 접속 QR 코드"><p>휴대폰 카메라로 비추면 ${day || 1}회 교재가 열립니다.</p><a href="${joinURL}">${joinURL.replace('https://','')}</a>`;
    openViewer('내 기기에서 열기',box,trigger);
  }
  async function copyPrompt(trigger) {
    const prompt = trigger.dataset.prompt;
    try {
      await navigator.clipboard.writeText(prompt);
      showToast('복사했습니다.');
    } catch {
      const block = document.createElement('p');
      block.className = 'copy-selection';
      block.textContent = prompt;
      openViewer('선택된 내용을 복사하세요',block,trigger);
      const range = document.createRange();
      range.selectNodeContents(block);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      if (document.execCommand('copy')) {
        viewer.close();
        showToast('복사했습니다.');
      }
    }
  }
  function route() {
    let key = location.hash.slice(1);
    const legacy = key.match(/^learn\/(\d+)$/);
    if (legacy || /^(script|speaker|transcript|learn)(\/|$)/.test(key)) {
      key = (legacy && oldSteps[Number(legacy[1])-1]) || 'top';
    }
    if (Object.hasOwn(aliases,key)) key = aliases[key];
    // Old lesson bookmarks still open the same example after it moves into the deck.
    if (key && !key.startsWith('ppt/') && !document.getElementById(key)) {
      const number = window.HC_DECK?.slideForPage(key);
      if (number) key = 'ppt/' + number;
    }
    if (key !== location.hash.slice(1)) history.replaceState(null,'','#' + key);
    const present = key.match(/^ppt\/(\d+)$/);
    if (present && window.HC_DECK) {
      const wanted = Math.max(1,Math.min(Number(present[1]),window.HC_DECK.count));
      const enteringDeck = deck.hidden;
      deck.hidden = false;
      guide.hidden = true;
      slide = wanted;
      document.body.classList.add('presenting');
      window.HC_DECK.render(wanted);
      document.title = `해천 실무교육 ${day || 1}회 · 발표 ${wanted}/${window.HC_DECK.count}`;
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
    const target = document.getElementById(key);
    if (target instanceof HTMLElement) {
      target.scrollIntoView();
      if (wasDeck && key === 'contents') document.querySelector('#contents a')?.focus({preventScroll:true});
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
    if(event.defaultPrevented || event.target.closest?.("input,textarea,select,[contenteditable=true],[data-hc-lab] canvas")) return;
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
