(() => {
  'use strict';

  const course = window.HC_COURSE;
  const lecturer = window.HC_INSTRUCTOR;
  const downloads = new Set(['assets/practice/CLAUDE.md', 'assets/gntp.pdf', 'assets/changwon.pdf', 'assets/demo/port.pdf', 'assets/practice-all.zip']);
  const marks = {
    download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
    back: '<path d="m14 5-7 7 7 7"/>',
    next: '<path d="m10 5 7 7-7 7"/>',
    zoom: '<circle cx="10" cy="10" r="6.5"/><path d="m15 15 5.5 5.5M7 10h6m-3-3v6"/>',
    full: '<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',
    guide: '<path d="M3 5c3-1 6-1 9 1 3-2 6-2 9-1v13c-3-1-6-1-9 1-3-2-6-2-9-1zM12 6v13"/>',
    copy: '<rect x="8" y="8" width="12" height="13" rx="1.5"/><path d="M15 5V3H4v14h2"/>',
    ext: '<path d="M6 18 18 6M7 6h11v11"/>',
    qr: '<path d="M3 3h6v6H3zm12 0h6v6h-6zM3 15h6v6H3zM15 15h2v2h-2zm4 4h2v2h-2zm0-6v3m-6 3v2"/>'
  };
  function icon(name) {
    return '<svg class="pd-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + marks[name] + '</svg>';
  }
  function escape(value) {
    return String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
  }
  function figure(src, alt, caption, className = '', mobileImage = '') {
    const img = '<img src="' + escape(src) + '" alt="' + escape(alt || '') + '">';
    const picture = mobileImage ? '<picture><source media="(max-width: 640px)" srcset="' + escape(mobileImage) + '">' + img + '</picture>' : img;
    return '<figure class="pd-figure ' + className + '"><button class="pd-image-open" type="button" data-image="' +
      escape(src) + '" data-alt="' + escape(alt || caption || '') + '" aria-label="' + escape((alt || '자료') + ' 확대') +
      '">' + picture + '<span class="pd-zoom">' +
      icon('zoom') + ' 확대</span></button>' + (caption ? '<figcaption>' + escape(caption) + '</figcaption>' : '') + '</figure>';
  }
  function links(items = []) {
    if (!items.length) return '';
    return '<div class="pd-links">' + items.map(([label, url]) => {
      const download = downloads.has(url) || /\.(zip|txt|csv|hwpx)$/.test(url);
      const internal = url.startsWith('#');
      const attributes = download ? ' download="' + escape(url.split('/').pop()) + '"' : internal ? '' : ' target="_blank" rel="noopener noreferrer"';
      return '<a href="' + escape(url) + '"' + attributes + '>' + escape(label) + (download ? ' ↓' : icon(internal ? 'guide' : 'ext')) + '</a>';
    }).join('') + '</div>';
  }
  function pairs(items = [], covers = []) {
    if (!items.length) return '';
    const className = covers.length ? 'pd-pairs pd-with-covers' : 'pd-pairs';
    return '<dl class="' + className + '">' + items.map(([term, definition], index) => {
      const cover = covers[index] ? '<img src="' + escape(covers[index]) + '" alt="">' : '';
      return '<div><dt>' + cover + escape(term) + '</dt><dd>' + escape(definition) + '</dd></div>';
    }).join('') + '</dl>';
  }
  function points(items = []) {
    if (!items.length) return '';
    return '<ul class="pd-points">' + items.map(item => '<li>' + escape(item) + '</li>').join('') + '</ul>';
  }
  function copy(text, label = '프롬프트 복사') {
    return '<button class="pd-copy" type="button" data-prompt="' + escape(text) + '">' + icon('copy') + escape(label) + '</button>';
  }
  function chart(rows = []) {
    return '<ul class="pd-chart">' + rows.map(([label, value]) => {
      const percent = Number(value);
      const width = Number.isFinite(percent) ? Math.max(0, Math.min(100, percent)) : 0;
      return '<li><div><span>' + escape(label) + '</span><strong>' + escape(value) +
        '%</strong></div><span class="pd-track" aria-hidden="true"><i style="width:' + width + '%"></i></span></li>';
    }).join('') + '</ul>';
  }
  function header(title, description = '') {
    return '<header class="pd-heading"><h1>' + escape(title) + '</h1>' +
      (description ? '<p>' + escape(description) + '</p>' : '') + '</header>';
  }

  function cover() {
    if (window.HC_SESSION) {
      const {day, lesson, exhibit} = window.HC_SESSION;
      if (lesson.cover) return lesson.cover(exhibit, icon('qr'));
      return '<article class="pd-cover series-cover"><div class="pd-cover-copy"><p class="session-date">' +
        day + '회 · ' + escape(lesson.systems) + '</p>' + header(lesson.title,lesson.subtitle) +
        '<div class="pd-cover-actions"><button type="button" data-qr>' + icon('qr') + '참가자 교재 QR</button></div></div>' +
        exhibit + '</article>';
    }
    return '<article class="pd-cover"><div class="pd-cover-copy"><h1>생성형 AI<br> 첫걸음</h1>' +
      '<p>오늘도 반복한 일 중 AI에 먼저 맡겨 보고 싶은 일은 무엇인가요?</p>' +
      '<div class="pd-cover-actions"><a class="pd-solid" href="https://claude.com/download" target="_blank" rel="noopener noreferrer">Windows용 Claude 받기' + icon('ext') +
      '</a><button type="button" data-qr>' + icon('qr') + '교육 페이지 QR</button></div>' +
      '<div class="pd-cover-byline"><b>' + escape(lecturer.name) + '</b><span>12월 11일 금요일<br>오전 10시–12시</span></div></div>' +
      figure('assets/workflow-map.webp','다우오피스·케이렙·비드마스타와 자주 여는 문서로 반복 업무를 떠올리는 마인드맵','','pd-cover-map','assets/workflow-map-mobile.webp') + '</article>';
  }
  function biography() {
    return '<article class="pd-bio"><figure><img src="' + escape(lecturer.photo) +
      '" alt="' + escape(lecturer.name) + ' 강사"><figcaption><h1>' + escape(lecturer.name) + '</h1><span lang="en">' +
      escape(lecturer.english) + '</span></figcaption></figure><div class="pd-facts">' +
      lecturer.facts.map(([label, rows]) => '<section>' + (label ? '<h2>' + escape(label) + '</h2>' : '') +
      rows.map(row => '<p>' + escape(row) + '</p>').join('') + '</section>').join('') + '</div></article>';
  }
  function experience() {
    return '<article class="pd-credits">' + header('주요 출강') + '<div class="pd-credit-groups">' +
      lecturer.teaching.map(([label, rows]) => '<section><h2>' + escape(label) + '</h2><dl>' +
        rows.map(([name, subject]) => '<div><dt>' + escape(name) + '</dt><dd>' + escape(subject) +
          '</dd></div>').join('') + '</dl></section>').join('') + '</div></article>';
  }

  function promptPaper(page, instructor) {
    const paragraphs = String(page.prompt).trim().split(/\n+/);
    const isChecklist = page.id === 'participant-input-rules';
    const label = isChecklist ? '내 문서에 남길 체크리스트' : instructor ? '시연에 쓰는 예문' : page.test ? '프로젝트 지침 설정에 붙여넣기' : 'Claude에 붙여넣을 예문';
    const buttonLabel = isChecklist ? '입력 기준 복사' : instructor ? '시연 예문 복사' : page.test ? '지침 복사' : '예문 복사';
    const test = page.test ? '<header class="trial"><h2>새 대화에서 시험하기</h2>' + copy(page.test,'시험 문장 복사') + '</header><p class="pd-prompt-text">' + escape(page.test) + '</p>' : '';
    return '<section class="pd-prompt"><header><h2>' + escape(page.copyTitle || label) + '</h2>' + copy(page.prompt,page.copyAction || buttonLabel) + '</header>' +
      '<div class="pd-prompt-text">' + paragraphs.map(line => '<p>' + escape(line) + '</p>').join('') + '</div>' + test + '</section>';
  }
  function lesson(item) {
    const { page, unit, type } = item;
    if (page.scene) {
      return '<iframe class="pd-security" title="'+escape(page.title)+'" src="lessons/security/index.html?embed=1#'+page.scene+'"></iframe>';
    }
    if (type === 'assignment') {
      return '<article class="pd-lesson pd-practice pd-assignment">' + header(unit.title, unit.exercise) +
        '<p class="pd-task-direction">' + escape(page.body) + '</p>' + links(page.links) + promptPaper(page, false) + '</article>';
    }
    const isPrompt = type === 'prompt';
    const direction = page.step && page.done ? page.body + '\n완료 기준　' + page.done : page.body;
    const heading = header(page.title, isPrompt && item.followup ? '' : direction);
    if (unit.id === 'break') return '<article class="pd-pause">' + header(page.pauseTitle || '잠시 쉬어 갑니다', page.pauseBody || '다음에는 가상 공지에서 담당자가 할 일과 기한을 찾아봅니다.') + '</article>';
    let main;
    if (isPrompt) {
      main = '<div class="pd-prompt-layout">' + promptPaper(page, item.instructor) + '</div>';
    } else if (page.layout === 'prompt-parts') {
      main = heading + '<dl class="pd-prompt-parts">' + page.pairs.map(([part, sentence]) =>
        '<div><dt>' + escape(part) + '</dt><dd>' + escape(sentence) + '</dd></div>').join('') + '</dl>';
    } else if (page.layout === 'bid-brief') {
      main = heading + '<div class="pd-brief"><h2>팀장 보고 · 핵심 다섯 줄</h2>' + pairs(page.pairs) +
        '<h2>제출 전 다시 확인할 두 가지</h2>' + points(page.points) + '</div>' + links(page.links);
    } else if (page.layout === 'mindmap') {
      main = heading + figure(page.image, page.alt, page.caption, 'pd-workflow-map', page.mobileImage);
    } else if (page.code || page.table || page.visual) {
      main = '<div class="pd-argument"><div>' + heading + links(page.links) + '</div><div>' + window.HC_EXAMPLE(page) + '</div></div>';
    } else if (page.chart?.length) {
      main = '<div class="pd-argument"><div>' + heading + links(page.links) + '</div>' +
        '<div>' + chart(page.chart) + '</div></div>';
    } else if (page.image === 'assets/ui-workspace-map.webp' || page.image === 'assets/ui-claude-file.webp') {
      main = header(page.title) + '<div class="pd-inspection"><div class="pd-inspection-copy"><p>' +
        escape(page.body) + '</p>' + points(page.points) + pairs(page.pairs) + links(page.links) + '</div>' +
        figure(page.image, page.alt, page.caption) + '</div>';
    } else if (page.image) {
      const hasDetails = page.points?.length || page.pairs?.length;
      main = (hasDetails ? header(page.title) : '') + '<div class="pd-visual-layout"><div class="pd-readout">' +
        (hasDetails ? '<p class="pd-summary">' + escape(page.body) + '</p>' : heading) +
        points(page.points) + pairs(page.pairs) + links(page.links) + '</div>' +
        figure(page.image, page.alt, page.caption) + '</div>';
    } else {
      const evidence = points(page.points) + pairs(page.pairs, page.covers);
      main = '<div class="pd-argument' + (evidence ? '' : ' pd-single') + '"><div>' + heading + links(page.links) + '</div>' +
        (evidence ? '<div class="pd-evidence">' + evidence + '</div>' : '') + '</div>';
    }
    return '<article class="pd-lesson pd-unit-' + escape(unit.id) + (isPrompt ? ' pd-practice' : '') +
      (page.layout ? ' pd-layout-' + escape(page.layout) : '') +
      '">' + (isPrompt ? heading : '') + main + (isPrompt ? links(page.links) : '') + '</article>';
  }
  const slides = [{ unit:{id:course[0].id, label:'해천 임직원 실무교육'}, type:'cover',html:cover }];
  let profileInserted = false;
  course.forEach(unit => {
    window.HC_DECK_FLOW(unit).forEach(({page, instructor}, index) => {
      if (page.guideOnly) return;
      if (unit.exercise && index === 0) {
        slides.push({unit, instructor, page, type:'assignment'});
        return;
      }
      const splitPrompt = page.prompt && (page.image || page.points?.length || page.pairs?.length);
      const detailedImage = page.image && (page.pairs?.length >= 4 || page.points?.length >= 4);
      if (page.chart?.length && (page.pairs?.length || page.points?.length || page.image)) {
        slides.push({unit, instructor, page:{...page, title:'개발자는 AI를 어디에 쓸까요?', points:[], pairs:[], image:''}, type:'lesson'});
        slides.push({unit, instructor, page:{...page, chart:[]}, type:'lesson'});
      } else if (detailedImage) {
        slides.push({unit, instructor, page:{...page, points:[], pairs:[]}, type:'lesson'});
        const comparison = unit.id === 'prompt' ? '다섯 요소를 제안요청서에 대입하면' :
          unit.id === 'models' ? '권한 모드에 따라 달라지는 작업' : page.title;
        slides.push({unit, instructor, page:{...page, title:comparison, image:''}, type:'lesson'});
      } else {
        slides.push({unit, instructor, page, type:page.prompt && !splitPrompt ? 'prompt' : 'lesson'});
      }
      if (!profileInserted && unit.id === 'setup') {
        slides.push(
          {unit, label:'강사 소개', type:'bio', html:biography},
          {unit, label:'출강 이력', type:'credits', html:experience}
        );
        profileInserted = true;
      }
      if (splitPrompt) slides.push({unit,instructor,page,type:'prompt',followup:true});
    });
  });
  function nav(index, dir) {
    const label = dir === 'next' ? '다음' : '이전';
    const inner = dir === 'next' ? label + icon('next') : icon('back') + label;
    return index < 1 || index > slides.length ? '<span class="pd-arrow" aria-disabled="true">' + inner + '</span>' :
      '<a class="pd-arrow" aria-label="' + label + ' 슬라이드" href="#ppt/' + index + '">' + inner + '</a>';
  }
  function firstFor(id) {
    const index = slides.findIndex(slide => slide.page && slide.unit.id === id);
    return index < 0 ? 1 : index + 1;
  }
  function slideForPage(id) {
    return slides.findIndex(slide => slide.page?.id === id) + 1;
  }
  function render(index) {
    const current = Math.max(1, Math.min(slides.length, Math.trunc(Number(index)) || 1));
    const item = slides[current-1];
    let mastLabel = item.label || item.unit.label;
    if (window.HC_SESSION && item.page) {
      mastLabel = (item.instructor ? '강사 시연  /  ' : item.page.prompt ? (window.HC_SESSION?.day===3?'함께 만들기  /  ':'참가자 실습  /  ') : '') + (item.unit.short || item.unit.label);
    } else if (window.HC_SESSION) {
      mastLabel = item.label || item.unit.label;
    } else if (item.instructor) {
      mastLabel = '강사 시연 · ' + mastLabel.replace(/^시연\s*:\s*/, '');
    } else if (item.unit.exercise) {
      mastLabel = item.type === 'assignment' ? '참가자 실습' : '참가자 실습 · 결과 확인';
    }
    if (window.HC_SESSION) mastLabel = window.HC_SESSION.day + '회  /  ' + mastLabel;
    const guide = document.querySelector('#guide');
    const firstTask = window.HC_PRACTICE[item.unit.id]?.[0];
    const returnId = [item.page?.id, firstTask?.id, item.unit.id, 'contents'].find(id => id && guide.contains(document.getElementById(id)));
    const returnLabel = item.unit.exercise ? '참가자 교재 열기' : '교재로 돌아가기';
    const target = document.querySelector('#deck');
    const active = target.contains(document.activeElement) && document.activeElement.closest('[data-pd-nav]')?.dataset.pdNav;
    const markup = '<div class="pd-frame"><header class="pd-mast"><a href="#contents" aria-label="강의 목차"><img src="assets/haechun-logo.png" alt="해천"></a>' +
      '<span class="pd-section">' + (window.HC_SESSION ? '<span>'+escape(mastLabel)+'</span>' +
      (current === 2 ? '' : '<a class="pd-outline" href="#ppt/2">발표 목차</a>') : escape(mastLabel)) + '</span>' +
      (window.HC_SESSION ? '<button type="button" class="pd-downloads" data-qr aria-label="참가자 교재 QR">' + icon('qr') + '<span>교재 QR</span></button>' :
        '<a class="pd-downloads" href="pdf/" target="_blank" rel="noopener" aria-label="강사 시연용 원본 PDF 받기 (새 탭)">' + icon('download') + '원본 PDF 받기</a>') +
      '<button data-fullscreen type="button" aria-label="전체 화면 전환">' + icon('full') + '<span>전체 화면</span></button></header>' +
      '<div class="pd-board" tabindex="0" role="region" aria-label="' + escape((item.page?.title || item.label || '표지') + ' 발표 내용') + '">' +
      (item.html ? item.html() : lesson(item)) + '</div>' +
      '<footer class="pd-footer"><a class="pd-return" href="#' + escape(item.type === 'cover' ? 'contents' : returnId) + '">' + icon('guide') +
      '<span>' + escape(returnLabel) + '</span></a><div class="pd-page" aria-label="' + current + ' / ' + slides.length + '장"><b>' +
      String(current).padStart(2,'0') + '</b><span>/</span>' + slides.length +
      '</div><nav aria-label="발표 장 이동"><span data-pd-nav="prev">' + nav(current-1, 'back') +
      '</span><span data-pd-nav="next">' + nav(current+1,'next') + '</span></nav></footer>' +
      '<div class="pd-progress" aria-hidden="true"><span style="width:' + (100*current/slides.length) + '%"></span></div></div>';
    // Keep the WebGL context and keyboard focus while moving between security scenes.
    const frame = target.querySelector('.pd-security');
    if (item.page?.scene && frame) {
      const shell = document.createElement('template');
      shell.innerHTML = markup;
      for (const name of ['.pd-mast','.pd-footer','.pd-progress']) {
        target.querySelector(name).replaceWith(shell.content.querySelector(name));
      }
      target.querySelector('.pd-board').setAttribute('aria-label',item.page.title);
      frame.title = item.page.title;
      frame.contentWindow.postMessage({type:'hc-step',step:item.page.scene}, location.origin==='null'?'*':location.origin);
    } else {
      target.innerHTML = markup;
    }
    if (active) target.querySelector('[data-pd-nav="'+active+'"] a')?.focus({preventScroll:true});
  }
  if (window.HC_SESSION?.day === 2) {
    window.addEventListener('message', ({origin,source,data}) => {
      const frame = document.querySelector('#deck:not([hidden]) .pd-security');
      if (!frame || origin !== location.origin || source !== frame.contentWindow) return;
      if (data?.type === 'hc-jump' && Number.isInteger(data.step)) {
        const number = slideForPage('security-scene-'+data.step);
        if (number) location.hash = 'ppt/'+number;
      } else if (data?.type === 'hc-key') {
        if (data.key==='Escape') location.hash = 'security';
        else if (['ArrowLeft','ArrowRight','PageUp','PageDown','Home','End'].includes(data.key)) {
          window.dispatchEvent(new KeyboardEvent('keydown',{key:data.key}));
        }
      }
    });
  }
  window.HC_DECK = {count:slides.length, firstFor, slideForPage, render};
})();
