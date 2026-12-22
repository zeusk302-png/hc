// Every copy of a practice panel owns its own state, including the copy on a slide.
(() => {
  'use strict';
  const day = Number(new URLSearchParams(location.search).get('day'));
  if (day !== 4 && day !== 5) return;

  const cards = [
    ['7011', 55000, '일치'],
    ['7012', 12000, '일치'],
    ['7013', 34000, '일치'],
    ['7014', 8000, '확인 필요'],
    ['7015', 23000, '증빙 없음']
  ];
  const pending = cards.filter(row => row[2] !== '일치');
  const total = rows => rows.reduce((sum, row) => sum + row[1], 0);
  const won = amount => amount.toLocaleString('ko-KR') + '원';
  const filterHint = 'F열에서 일치한 행을 숨기려면 ‘확인 필요 · 증빙 없음’을 누르세요.';
  const amountHint = '보이는 두 건만 더해 보세요. E12는 숨긴 행까지 합산합니다.';
  const sourceHint = '지급일과 승인 여부를 살펴보고 세법 한 건과 사규 한 건을 고르세요.';
  const solution = pending.map(r => won(r[1])).join(' + ') + ' = ' + won(total(pending));
  const feedback = hint => '<div class="ec-message" role="status" aria-live="polite" aria-atomic="true">' + hint + '</div>';

  function filterLab() {
    const rows = cards.map(([code, amount, status], i) =>
      '<tr' + (status === '일치' ? ' data-ec-matched' : '') + '><th scope="row">' + (i + 6) +
      '</th><td>' + code + '</td><td>' + won(amount) + '</td><td class="' +
      (status === '일치' ? 'ep-clear' : 'ep-warning') + '">' + status + '</td></tr>').join('');
    return '<figure class="ep-example ec-lab" data-ec-lab="filter">' +
      '<figcaption>정산양식 · F5 필터<small>가상 내역</small></figcaption>' +
      '<div class="ec-switch" role="group" aria-label="대조결과 필터">' +
      '<button type="button" data-ec-mode="all" aria-pressed="true">전체 5건</button>' +
      '<button type="button" data-ec-mode="pending" aria-pressed="false">확인 필요 · 증빙 없음</button></div>' +
      '<table class="ep-rows ec-ledger" aria-label="정산양식 카드 내역"><thead><tr>' +
      '<th scope="col">행</th><th scope="col">B 승인번호</th><th scope="col">E 금액</th>' +
      '<th scope="col">F 대조결과</th></tr></thead><tbody>' + rows + '</tbody>' +
      '<tfoot><tr><th scope="row">12</th><th>전체 합계</th><td>' + won(total(cards)) +
      '</td><td></td></tr></tfoot></table><div class="ec-formula">E12　=SUM(E6:E10)</div>' +
      '<form class="ec-sum" hidden autocomplete="off">' +
      '<label>두 건 합계 <input type="text" inputmode="numeric" maxlength="16" placeholder="금액 입력" aria-label="보이는 두 건의 합계, 원 단위"> 원</label>' +
      '<button class="ec-primary" type="submit">정답 확인</button>' +
      '<button type="button" data-ec-help hidden>풀이 보기</button></form>' +
      feedback(filterHint) + '</figure>';
  }

  function sourceLab() {
    const sources = [
      ['T22','세법','검토 범위 2022년 12월'],
      ['T26','세법','검토 범위 2026년 12월'],
      ['H04','사규','가상 승인본 · 2022.12 ~ 2026.12'],
      ['D04','사규','미결재 회의안 · 2026.12']
    ];
    const options = sources.map(([id, type, details]) =>
      '<button type="button" aria-pressed="false" data-ec-doc="' + id + '">' +
      '<span aria-hidden="true" class="ec-mark"></span><b>' + id + '</b><span>' +
      type + '</span><span class="ec-details">' + details + '</span></button>').join('');
    return '<figure class="ep-example ec-lab" data-ec-lab="source">' +
      '<figcaption>E02 · 식대 18만 원<small>가상 급여</small></figcaption>' +
      '<div class="ec-facts">2026-12-15 지급　·　회사 식사 미제공</div>' +
      '<div class="ec-docs" role="group" aria-label="식대 근거 두 건 고르기">' + options + '</div>' +
      '<div class="ec-actions"><span class="ec-count">0 / 2 선택</span>' +
      '<button type="button" data-ec-reset>초기화</button>' +
      '<button type="button" class="ec-primary" data-ec-check>선택 확인</button></div>' +
      feedback(sourceHint) + '</figure>';
  }
  window.HC_EXPENSE_CHECKS = {filterLab, sourceLab};

  function message(panel, text, state = '') {
    const node = panel.querySelector('.ec-message');
    node.dataset.ecState = state;
    node.textContent = text;
    const help = panel.querySelector('[data-ec-help]');
    if (help) help.hidden = true;
  }

  function applyFilter(panel, button) {
    const filtered = button.dataset.ecMode === 'pending';
    panel.querySelectorAll('[data-ec-mode]').forEach(el => el.setAttribute('aria-pressed', String(el === button)));
    panel.querySelectorAll('[data-ec-matched]').forEach(row => { row.hidden = filtered; });
    const form = panel.querySelector('.ec-sum');
    form.hidden = !filtered;
    form.reset();
    message(panel, filtered ? amountHint : filterHint);
  }

  function chooseSource(panel, button) {
    const options = [...panel.querySelectorAll('[data-ec-doc]')];
    const active = item => item.getAttribute('aria-pressed') === 'true';
    if (button.hasAttribute('data-ec-reset')) {
      options.forEach(item => item.setAttribute('aria-pressed', 'false'));
    } else if (button.hasAttribute('data-ec-doc')) {
      if (!active(button) && options.filter(active).length === 2) {
        message(panel, '이미 두 건을 골랐습니다. 바꿀 문서를 다시 눌러 선택을 해제하세요.', 'warn');
        return;
      }
      button.setAttribute('aria-pressed', String(!active(button)));
    }
    const selected = options.filter(active).map(item => item.dataset.ecDoc);
    panel.querySelector('.ec-count').textContent = selected.length + ' / 2 선택';
    if (!button.hasAttribute('data-ec-check')) {
      message(panel, [sourceHint, '한 건을 더 고르세요.', '두 건을 골랐습니다. 선택 확인을 누르세요.'][selected.length]);
      return;
    }
    if (selected.length !== 2) {
      message(panel, '세법 한 건과 사규 한 건을 모두 고른 뒤 확인하세요.', 'warn');
      return;
    }
    const reasons = [];
    if (selected.includes('T22')) reasons.push('T22는 지급일이 검토 범위 밖입니다.');
    if (selected.includes('D04')) reasons.push('D04는 아직 결재 전입니다.');
    if (reasons.length) {
      message(panel, reasons.join(' ') + ' 바꿀 문서를 다시 누르세요.', 'warn');
    } else {
      message(panel, '맞습니다. 실습 자료 T26의 비과세 한도는 월 20만 원, H04의 회사 지급 기준은 월 18만 원입니다.', 'pass');
    }
  }

  document.addEventListener('click', event => {
    const button = event.target.closest('.ec-lab button[type="button"]');
    if (!button) return;
    const panel = button.closest('[data-ec-lab]');
    if (button.hasAttribute('data-ec-help')) {
      message(panel, 'E9와 E10만 합치면 ' + solution + '입니다. 이번에는 직접 입력해 보세요.');
      panel.querySelector('input').select();
    } else if (panel.dataset.ecLab === 'filter') applyFilter(panel, button);
    else chooseSource(panel, button);
  });
  // Keep keyboard cursor navigation in the amount field out of the slide shortcuts.
  document.addEventListener('keydown', event => {
    if (event.target.matches?.('.ec-sum input')) event.stopPropagation();
  });
  document.addEventListener('input', event => {
    if (event.target.matches('.ec-sum input')) message(event.target.closest('.ec-lab'), amountHint);
  });
  document.addEventListener('submit', event => {
    if (!event.target.matches('.ec-sum')) return;
    event.preventDefault();
    const panel = event.target.closest('.ec-lab');
    const value = event.target.querySelector('input').value.trim();
    if (!/^(?:\d+|\d{1,3}(?:,\d{3})+)\s*원?$/.test(value)) {
      message(panel, '원 단위 숫자로 입력해 주세요. 천 단위 쉼표는 넣어도 됩니다.', 'warn');
      return;
    }
    const answer = Number(value.replace(/[,\s원]/g, ''));
    if (answer === total(pending)) {
      message(panel, '맞습니다. ' + solution + '입니다. E12는 전체 합계입니다.', 'pass');
    } else {
      message(panel, answer === total(cards) ? '입력한 값은 전체 합계입니다. E9와 E10만 다시 더해 보세요.' :
        'E9와 E10의 금액을 더한 뒤 다시 확인하세요.', 'warn');
      panel.querySelector('[data-ec-help]').hidden = false;
    }
  });
})();
