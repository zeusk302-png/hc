(() => {
  'use strict';

  const course = window.HC_COURSE;
  const lecturer = window.HC_INSTRUCTOR;
  const practice = window.HC_PRACTICE || {};
  const demoFiles = {
    prompt: ['강사용 gntp.pdf 받기', 'assets/demo/gntp.pdf'],
    memory: ['강사용 port.pdf 받기', 'assets/demo/port.pdf']
  };
  const downloads = new Set(['assets/practice/CLAUDE.md', 'assets/changwon-brief.txt', ...Object.values(demoFiles).map(item => item[1])]);
  const assignments = {
    prompt: '교재의 가상 공지를 Claude에 보내 세 줄 요약과 담당·할 일·기한표를 받으세요. 회신 시각과 품의 시각을 원문에서 확인합니다.',
    models: '교재의 회의 메모를 복사해 회의록을 만드세요. 확정된 반입 일정과 검토 중인 하역 장소를 나눈 뒤 대화를 열어 둡니다.',
    memory: '방금 만든 회의록이 있는 대화에 교재 예문을 보내 업무보고 초안을 받으세요. 두 마감과 아직 정해지지 않은 사항을 원문과 맞춰 봅니다.'
  };
  const marks = {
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
      const download = downloads.has(url);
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
    const label = instructor ? '강사가 Claude에 보낼 예문' : 'Claude에 붙여넣을 예문';
    return '<section class="pd-prompt"><header><h2>' + label + '</h2>' + copy(page.prompt,instructor ? '강사 예문 복사' : '예문 복사') + '</header>' +
      '<div class="pd-prompt-text">' + paragraphs.map(line => '<p>' + escape(line) + '</p>').join('') + '</div></section>';
  }
  function lesson(item) {
    const { page, unit, type } = item;
    const isPrompt = type === 'prompt';
    const heading = header(page.title, isPrompt && item.followup ? '' : page.body);
    if (unit.id === 'break') {
      return '<article class="pd-pause"><div><p class="pd-break-time">' + escape(unit.start + '–' + unit.end) + '</p>' + heading +
        points(page.points) + pairs(page.pairs) + '</div><div class="pd-pause-files"><h2>11:05에 가상 공지로 시작합니다</h2>' +
        links([['참가자 공지 실습 열기','#participant-notice']]) +
        '</div></article>';
    }
    let main;
    if (isPrompt) {
      main = '<div class="pd-prompt-layout">' + promptPaper(page, unit.audience === 'instructor' || page.audience === 'instructor') + '</div>';
    } else if (page.layout === 'mindmap') {
      main = heading + figure(page.image, page.alt, page.caption, 'pd-workflow-map', page.mobileImage);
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
      '">' + (isPrompt ? heading : '') + main + (isPrompt ? links(page.links) : '') + '</article>';
  }
  const slides = [{ unit:{id:'setup', label:'해천 임직원 실무교육',start:'10:00',end:'12:00'}, type:'cover',html:cover }];
  let profileInserted = false;
  course.forEach(unit => {
    const activities = practice[unit.id];
    if (assignments[unit.id] && activities?.length) {
      const activity = activities[0];
      slides.push({unit, type:'lesson', label:'참가자 실습', guideAnchor:activity.id, page:{
        title:activity.title, body:assignments[unit.id],
        pairs:[['참가자 교재', '예문 복사를 누르고 Claude에 붙여넣으세요. 예문에 원자료가 들어 있습니다.'],['강사 화면',unit.title]],
        links:[['내 실습 예문 열기','#' + activity.id]]
      }});
    }
    if (unit.id === 'work' && activities?.length) {
      activities.forEach(activity => {
        const criteria = activity.points || activity.prompt.split('\n').slice(1);
        const description = activity.prompt ? '교재에서 한 장짜리 기준을 복사해 현업에 맞게 검토하세요. 다음 회차에는 업무 자료 2~3건의 연습용 사본을 준비합니다.' : activity.body;
        slides.push({unit, type:'lesson', label:'참가자 마무리', guideAnchor:activity.id, page:{
          title:activity.title, body:description, points:criteria,
          links:[['교재에서 열기','#' + activity.id]]
        }});
      });
    }
    unit.pages.forEach((entry, pageIndex) => {
      const attachment = !pageIndex && demoFiles[unit.id];
      const page = attachment && !entry.links?.some(link => link[1] === attachment[1]) ?
        {...entry, links:[attachment, ...(entry.links || [])]} : entry;
      const splitPrompt = page.prompt && (page.image || page.points?.length || page.pairs?.length);
      const detailedImage = page.image && (page.pairs?.length >= 4 || page.points?.length >= 4);
      if (page.chart?.length && (page.pairs?.length || page.points?.length || page.image)) {
        slides.push({unit, page:{...page, title:'개발자는 AI를 어디에 쓸까요?', points:[], pairs:[], image:''}, type:'lesson'});
        slides.push({unit, page:{...page, chart:[]}, type:'lesson'});
      } else if (detailedImage) {
        slides.push({unit, page:{...page, points:[], pairs:[]}, type:'lesson'});
        const comparison = unit.id === 'prompt' ? '다섯 요소를 제안요청서에 대입하면' :
          unit.id === 'models' ? '권한 모드에 따라 달라지는 작업' : page.title;
        slides.push({unit, page:{...page, title:comparison, image:''}, type:'lesson'});
      } else {
        slides.push({unit, page, type:page.prompt && !splitPrompt ? 'prompt' : 'lesson'});
      }
      if (!profileInserted && unit.id === 'setup') {
        slides.push(
          {unit, label:'강사 소개', type:'bio', html:biography},
          {unit, label:'출강 이력', type:'credits', html:experience}
        );
        profileInserted = true;
      }
      if (splitPrompt) slides.push({unit,page,type:'prompt',followup:true});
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
  function render(index) {
    const current = Math.max(1, Math.min(slides.length, Math.trunc(Number(index)) || 1));
    const item = slides[current-1];
    const instructor = !item.guideAnchor && (item.page?.audience === 'instructor' || item.unit.audience === 'instructor');
    const label = item.label || item.unit.label;
    const mastLabel = instructor && !label.includes('강사 시연') ? '강사 시연 · ' + label : label;
    const target = document.querySelector('#deck');
    const active = target.contains(document.activeElement) && document.activeElement.closest('[data-pd-nav]')?.dataset.pdNav;
    target.innerHTML = '<div class="pd-frame"><header class="pd-mast"><a href="#contents" aria-label="강의 목차"><img src="assets/haechun-logo.png" alt="해천"></a>' +
      '<span class="pd-section">' + escape(mastLabel) + '</span><time>' + escape(item.unit.start + '–' + item.unit.end) +
      '</time><button data-fullscreen type="button" aria-label="전체 화면 전환">' + icon('full') + '<span>전체 화면</span></button></header>' +
      '<div class="pd-board" tabindex="0" role="region" aria-label="' + escape((item.page?.title || item.label || '표지') + ' 발표 내용') + '">' +
      (item.html ? item.html() : lesson(item)) + '</div>' +
      '<footer class="pd-footer"><a class="pd-return" href="#' + escape(item.guideAnchor || (item.type === 'cover' ? 'contents' : item.unit.id)) + '">' + icon('guide') +
      '<span>교재로 돌아가기</span></a><div class="pd-page" aria-label="' + current + ' / ' + slides.length + '장"><b>' +
      String(current).padStart(2,'0') + '</b><span>/</span>' + slides.length +
      '</div><nav aria-label="발표 장 이동"><span data-pd-nav="prev">' + nav(current-1, 'back') +
      '</span><span data-pd-nav="next">' + nav(current+1,'next') + '</span></nav></footer>' +
      '<div class="pd-progress" aria-hidden="true"><span style="width:' + (100*current/slides.length) + '%"></span></div></div>';
    if (active) target.querySelector('[data-pd-nav="'+active+'"] a')?.focus({preventScroll:true});
  }
  window.HC_DECK = {count:slides.length, firstFor, render};
})();
