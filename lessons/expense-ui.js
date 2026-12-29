// Both the handbook and presentation use the same cases and prompts.
(() => {
  'use strict';
  const day = Number(new URLSearchParams(location.search).get('day'));
  const lesson = window.HC_LESSONS[day];
  if (![4, 5].includes(day) || !lesson?.course) return;

  const $ = selector => document.querySelector(selector);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => (
    {'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
  const icon = path => '<svg class="g-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+path+'"/></svg>';
  const arrow = icon('M4 12h16m-6-6 6 6-6 6');
  const download = icon('M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4');
  const sheet = icon('M4 3h16v18H4zM4 9h16M4 15h16M10 9v12');
  const zip = day === 4 ? 'assets/expense/start.zip' : 'assets/expense/expense.zip';
  const fileLabel = day === 4 ? '시작 자료' : '스킬과 자료';
  const nextLabel = day === 4 ? '5회 입찰과 PPT' : '6회 직무별 비서';
  const units = lesson.course;
  const rest = units.findIndex(u => u.id === 'break');
  const total = units.reduce((minutes, unit) => minutes + unit.min, 0);
  const duration = '총 '+total+'분 · 휴식 '+units[rest].min+'분 포함';
  const pages = units.flatMap(unit => unit.pages);
  const steps = pages.filter(page => page.step);
  steps.forEach((page, i) => {
    page.id = 'try-'+(i+1);
    page.title = '실습 '+(i+1)+' · '+page.title;
    page.copyTitle = 'Claude Code에 보내기 · '+(i+1)+'/'+steps.length;
    page.copyAction = '요청문 복사';
    page.do = '완료 기준　'+page.done;
  });
  pages.filter(page => page.extra).forEach(page => { page.guideOnly = true; });

  // This is a local demonstration. The two receipt sets cannot add card rows.
  const cards = [
    ['7011','가람주유소',55000],
    ['7012','파랑문구',12000],
    ['7013','두레식당',34000],
    ['7014','동백주차장',8000,'확인 필요'],
    ['7015','솔빛철물',23000,'증빙 없음']
  ];
  const won = amount => amount.toLocaleString('ko-KR')+'원';
  function receipts(after) {
    const rows = cards.map(([code, name, amount, problem]) => {
      const check = !after && problem;
      return '<tr><th scope="row">'+code+'</th><td>'+name+'</td><td>'+won(amount)+'</td>'+
        '<td class="'+(check ? 'ep-warning' : 'ep-clear')+'">'+(check || '일치')+'</td></tr>';
    }).join('');
    const matches = after ? cards.length : cards.filter(row => !row[3]).length;
    return '<table class="ep-rows" aria-label="가상 카드 내역과 증빙 대조"><thead><tr>'+
      '<th scope="col">승인번호</th><th scope="col">가맹점</th><th scope="col">카드 금액</th><th scope="col">대조 결과</th>'+
      '</tr></thead><tbody>'+rows+'</tbody><tfoot><tr><th colspan="2" scope="row">카드 '+cards.length+'건 합계</th>'+
      '<td>'+won(cards.reduce((sum,row) => sum+row[2],0))+'</td><td>일치 '+matches+'건</td></tr></tfoot></table>'+
      '<p class="ep-note">'+(after
        ? '가려진 금액과 빠진 증빙을 확인했습니다. 복제 사진은 한 번만 세므로 카드 합계는 그대로입니다.'
        : '사진 5장 중 1장은 복제본입니다. ‘증빙 보완 후’를 눌러 가려진 금액과 빠진 증빙을 확인하세요.')+'</p>';
  }

  // A bounded preview of the three fictional meal rows. The ZIP runs the full document checks.
  const employees = [
    {id:'E02', paid:'2026-12-15', amount:180000, food:'아니오'},
    {id:'E03', paid:'2026-12-15', amount:180000, food:'미확인'},
    {id:'E04', paid:'2022-12-15', amount:180000, food:'아니오'}
  ];
  const mealRules = {
    '2022-12':{세법:'T22',세법한도:100000},
    '2026-12':{세법:'T26',세법한도:200000}
  };
  function review(employee) {
    const rule = mealRules[employee.paid.slice(0,7)];
    const allowance = 180000;
    const excess = rule && employee.food === '아니오' ? Math.max(0, employee.amount - rule.세법한도) : null;
    let status = '보류';
    if (excess !== null) status = excess > 0 || employee.amount !== allowance ? '재검토' : '범위 내';
    return {
      세법:rule?.세법 ?? null, 세법한도:rule?.세법한도 ?? null,
      사규:'H04', 사내기준:allowance, 한도초과분:excess, 상태:status
    };
  }
  function meals(index) {
    const employee = employees[index];
    const answer = review(employee);
    return '<dl class="ep-facts">'+[
      ['지급일', employee.paid],
      ['식대 지급액', won(employee.amount)],
      ['가상 사규 지급 기준', '월 '+won(answer.사내기준)],
      ['회사 식사 제공', employee.food],
      ['세법상 식대 한도', answer.세법한도 === null ? '근거 없음' : '월 '+won(answer.세법한도)],
      ['한도초과분', answer.한도초과분 === null ? '미정 · CSV는 빈칸' : won(answer.한도초과분)],
      ['검토 결과', answer.상태]
    ].map(([label, value])=>'<div><dt>'+label+'</dt><dd>'+value+'</dd></div>').join('')+'</dl>'+
      '<p class="ep-note">'+[
        '회사 식사를 받지 않는 경우입니다. E03과 E04를 눌러 식사 제공 여부와 지급일을 비교하세요.',
        '금액만 보고 결론을 내릴 수 없습니다. 회사가 식사를 따로 제공했는지 확인하세요.',
        '2023년 1월부터 한도가 월 20만 원으로 올랐습니다. 이 지급 건에는 변경 전 한도를 적용합니다.'
      ][index]+'</p>';
  }
  const scenarios = day === 4 ? ['첫 대조','증빙 보완 후'] : employees.map(e => e.id);
  const result = index => day === 4 ? receipts(index === 1) : meals(index);
  function demo() {
    return '<figure class="ep-example"><figcaption>'+sheet+(day === 4 ? '카드와 영수증 대조' : '같은 식대, 다른 검토 결과')+
      '<small>가상 사례</small></figcaption><div class="ep-options" role="group" aria-label="'+(day === 4 ? '대조 시점' : '사번')+' 선택">'+
      scenarios.map((name,i) => '<button type="button" data-ep-case="'+i+'" aria-pressed="'+(i===0)+'">'+name+'</button>').join('')+
      '</div><div class="ep-result" aria-live="polite" aria-atomic="true">'+result(0)+'</div></figure>';
  }
  const draftBase = {세법:'T26',세법한도:200000,사규:'H04',사내기준:180000,한도초과분:0,상태:'범위 내'};
  const proposals = [
    ['기준 답안',0,{},'T26과 H04의 기준이 각각 맞습니다. 채택한 결과도 교육용 예비 검토입니다.'],
    ['가짜 근거',0,{세법:'T99'},'T99는 검토 목록에 없습니다. 금액이 같아도 해당 자료의 근거 ID가 맞아야 합니다.'],
    ['미승인 사규',0,{사규:'D04',사내기준:250000},'D04는 결재 전 초안입니다. 승인된 H04의 지급 기준은 월 18만 원입니다.'],
    ['한도 혼동',0,{세법한도:180000},'사규의 지급 기준을 세법 한도에 썼습니다. 두 숫자의 출처를 분리하세요.'],
    ['지급일 오류',2,{},'2022년 12월에는 T22를 씁니다. 당시 한도보다 많은 8만 원을 재검토하세요.'],
    ['급식 미확인',1,{},'식사 제공 여부를 모르면 초과분도 미정입니다. 급식대장을 먼저 확인하세요.']
  ];
  function scenario(index) {
    const [name, row, overrides, why] = proposals[index];
    const employee = employees[row];
    const expected = review(employee);
    const draft = {...draftBase, ...overrides};
    return {name, employee, expected, draft, why};
  }
  function compare(index) {
    const {employee, expected, draft, why} = scenario(index);
    const cell = value => value === null ? '미정' : typeof value === 'number' ? won(value) : value;
    const fields = Object.keys(expected);
    const mismatch = fields.some(key => draft[key] !== expected[key]);
    return '<table class="ep-rows" aria-label="제안과 예시 기준 비교"><thead><tr><th scope="col">'+employee.id+' · '+employee.paid+
      '</th><th scope="col">제안</th><th scope="col">근거 대조</th></tr></thead><tbody>'+
      fields.map(key => '<tr><th scope="row">'+key+'</th><td'+(draft[key] === expected[key] ? '' : ' class="ep-warning"')+'>'+
        cell(draft[key])+'</td><td>'+cell(expected[key])+'</td></tr>').join('')+
      '</tbody></table><p class="ep-note"><strong class="'+(mismatch ? 'ep-warning' : 'ep-clear')+'">'+
      (mismatch ? '제안 거절' : '제안 채택')+'</strong>　'+why+'</p>';
  }
  function guardDemo() {
    return '<figure class="ep-example ep-guard"><figcaption>'+sheet+'조건별 답안 검증<small>화면 시연</small></figcaption>'+
      '<div class="ep-options" role="group" aria-label="비교할 답안 선택">'+
      proposals.map(([name],i) => '<button type="button" data-ep-case="'+i+'" aria-pressed="'+(i===0)+'">'+name+'</button>').join('')+
      '</div><div class="ep-result" aria-live="polite" aria-atomic="true">'+compare(0)+'</div>'+
      '<small>가상 식대 18만 원 사례입니다. 실제 근거 파일은 실습 폴더에서 검색합니다.</small></figure>';
  }
  // These six fixed proposals use the same employee, date, item and payment as the input.
  // The browser lets participants change the fields checked without changing the Python validator.
  const scopes = ['사번만', '근거 번호까지', '열 10개 모두'];
  function scopeResult(index) {
    let passed = 0;
    const rows = proposals.map((_, i) => {
      const {name, employee, expected, draft} = scenario(i);
      const source = {사번:employee.id, 지급일:employee.paid, 항목:'식대', 지급액:employee.amount};
      const target = {...source, ...expected};
      const answer = {...source, ...draft};
      const fields = [['사번'], ['사번','세법','사규'], Object.keys(target)][index];
      const accepted = fields.every(k => Object.hasOwn(answer,k) && answer[k] === target[k])
        && (index !== 2 || Object.keys(answer).length === fields.length);
      const ok = accepted === (i === 0);
      if (ok) passed++;
      return '<tr><th scope="row">'+name+'</th><td>'+(accepted?'채택':'거절')+
        '</td><td class="'+(ok?'ep-clear':'ep-warning')+'">'+(ok?'일치':'오답 통과')+'</td></tr>';
    });
    return '<table class="ep-rows" aria-label="검사 범위별 예상 결과와 비교"><thead><tr><th>사례</th><th>검사 결과</th><th>예상과 비교</th></tr></thead><tbody>'+
      rows.join('')+'</tbody></table><p class="ep-note"><strong>예상과 일치 '+passed+'/6</strong>　'+[
        '각 사번이 기준과 맞아 오답도 채택했습니다. 근거 번호까지 비교해 보세요.',
        '세법·사규 번호가 맞아도 한도나 급식 조건을 놓칠 수 있습니다.',
        '기준 답안만 채택했습니다. 이 여섯 사례에서 확인한 결과입니다.'
      ][index]+'</p>';
  }
  function scopeLab() {
    return '<figure class="ep-example ep-scope"><figcaption>'+sheet+'검사 범위 바꾸기<small>고정 사례 6건</small></figcaption>'+
      '<div class="ep-options" role="group" aria-label="비교할 열 선택">'+
      scopes.map((name,i) => '<button type="button" data-ep-case="'+i+'" aria-pressed="'+(i===0)+'">'+name+'</button>').join('')+
      '</div><div class="ep-result" aria-live="polite" aria-atomic="true">'+scopeResult(0)+'</div></figure>';
  }
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-ep-case]');
    if (!button) return;
    const box = button.closest('.ep-example');
    box.querySelectorAll('[data-ep-case]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    const render = box.classList.contains('ep-guard') ? compare : box.classList.contains('ep-scope') ? scopeResult : result;
    box.querySelector('.ep-result').innerHTML = render(Number(button.dataset.epCase));
  });

  function agenda() {
    return '<ol class="d-agenda">'+units.map(u =>
      '<li><a href="#ppt/'+window.HC_DECK.firstFor(u.id==='review' ? 'excel-work' : u.id)+'"><b>'+esc(u.short || u.label)+'</b><span>'+
      u.min+'분 '+arrow+'</span></a></li>').join('')+'</ol>';
  }
  lesson.visual = name => ({agenda, ...window.HC_EXCEL_WORK.visuals, monthLab:window.HC_MONTH_LAB, expenseDemo:demo, guardDemo, scopeLab, ...window.HC_EXPENSE_CHECKS, ...lesson.views})[name]();
  lesson.cover = (exhibit, qr) =>
    '<article class="pd-cover series-cover"><div class="pd-cover-copy"><p class="session-date">'+day+'회 / '+esc(lesson.systems)+
    '</p><h1>'+esc(lesson.title)+'</h1><p>'+esc(lesson.question)+'</p><div class="pd-cover-actions">'+
    '<a class="pd-solid" href="#ppt/2">발표 목차 '+arrow+'</a><button type="button" data-qr>'+qr+'참가자 교재 QR</button></div></div>'+
    exhibit+'</article>';

  lesson.prepare = () => {
    document.body.classList.add('series-day','workshop2','applied','expense-course');
    // The QR image targets GitHub Pages. Never direct a local preview to an older live edition.
    if (location.hostname !== 'zeusk302-png.github.io') document.body.classList.add('ep-local');
    window.HC_SESSION = {day, lesson, exhibit:window.HC_MONTH_LAB()};
    window.HC_PRACTICE = {};
    const pause = units[rest];
    pause.pages = [{
      deckOnly:true, title:pause.min+'분 휴식', pauseTitle:pause.min+'분 쉬어 갑니다',
      pauseBody:'실습 엑셀을 변경 없이 닫고 Windows 키와 L을 눌러 화면을 잠그세요. 다음 순서 · '+units[rest+1].label,
      ...pause.pages?.[0]
    }];
    window.HC_COURSE = [
      {id:'agenda',label:'수업 순서',pages:[{deckOnly:true,title:'오늘의 수업',body:lesson.subtitle+'\n\n'+duration,visual:'agenda'}]},
      window.HC_EXCEL_WORK.intro,
      window.HC_KC_GUIDE.intro,
      ...units
    ];
    document.title = day+'회 · '+lesson.title+' | 해천 임직원 교육';
    $('meta[name="description"]').content = lesson.subtitle;
    $('.brand span').textContent = day+'회차 교재';
    $('.session-date').textContent = day+'회 / '+lesson.systems;
    $('#guide-heading').textContent = lesson.title;
    $('.hero-standfirst').textContent = lesson.subtitle;
    $('.hero-map').outerHTML = window.HC_SESSION.exhibit;
    $('.hero-actions').innerHTML = '<a class="guide-action primary" href="'+zip+'" download>'+fileLabel+' 받기 · ZIP '+download+
      '</a><a class="quiet-action" href="#kclep-work">케이렙과 클로드 '+arrow+'</a>'+
      (day===4?'<a class="quiet-action" href="#ocr-basics">OCR이란? '+arrow+'</a>':'')+
      '<a class="quiet-action" href="#excel-work">엑셀 업무 20가지 '+arrow+'</a>';
    $('.nav-material').textContent = fileLabel+' 받기';
    $('.nav-material').href = zip;
    $('.nav-material').setAttribute('download','');
    $('#contents-title').textContent = '수업 순서';
    $('#contents .section-heading').insertAdjacentHTML('beforeend','<p>'+duration+'</p>');
    $('#instructor').hidden = true;
    $('.guide-foot p span').textContent = day+'회 · '+lesson.title;
    $('.guide-foot nav').insertAdjacentHTML('afterbegin','<a href="?day='+(day+1)+'">'+nextLabel+' →</a>');
  };
  lesson.decorate = chapters => {
    window.HC_EXCEL_WORK.mount();
    window.HC_KC_GUIDE.mount();
    $('#contents').insertAdjacentHTML('beforeend',
      '<nav class="ep-steps" aria-label="필수 실습 바로가기"><strong>실습 번호로 찾아가기</strong>'+
      '<div>'+steps.map((page,i) => '<a href="#'+page.id+'"><b>'+(i+1)+'</b>'+esc(page.step)+'</a>').join('')+'</div>'+
      '<p>강사 화면의 실습 번호와 같은 초록색 버튼을 누르세요. 요청문을 한 번씩 보내고 완료 기준을 확인합니다. 선택 실습은 나중에 펼쳐 보세요.</p>'+
      '<a href="assets/expense/catchup.zip" download>중간부터 따라잡기 · 예시 결과 ZIP ↓</a></nav>');
    $('#contents-links').style.setProperty('--ep-count', Math.ceil(chapters.length/2));
    const links = document.querySelectorAll('#contents-links li a');
    chapters.forEach((chapter, i) => {
      const heading = document.getElementById(chapter.id).querySelector('h2');
      heading.insertAdjacentHTML('afterbegin','<span class="chapter-no">'+esc(chapter.label)+'　/　'+chapter.min+'분</span> ');
      links[i].insertAdjacentHTML('beforeend','<small>'+chapter.min+'분 '+arrow+'</small>');
      chapter.pages.forEach(page => {
        const node = document.getElementById(page.id);
        if (page.help) node.insertAdjacentHTML('beforeend',
          '<details class="ep-help"><summary>여기서 막혔어요</summary><p>'+esc(page.help)+'</p>'+
          '<a href="#contents">실습 번호 다시 찾기 ↑</a></details>');
        if (!page.extra) return;
        const details = document.createElement('details');
        details.className = 'ep-extra';
        details.innerHTML = '<summary>'+esc(page.title)+'</summary>';
        node.before(details);
        details.append(node);
        node.querySelector('h3').hidden = true;
      });
    });
    $('#'+units[rest-1].id).insertAdjacentHTML('afterend',
      '<aside class="d-intermission" id="break"><div class="g-wrap"><strong>'+units[rest].min+'분 휴식</strong>'+
      '<span>자리에서 일어나기 전에 Windows 키와 L을 눌러 화면을 잠그세요.</span>'+
      '<a href="#'+units[rest+1].id+'">다음 실습 '+arrow+'</a></div></aside>');
  };
})();
