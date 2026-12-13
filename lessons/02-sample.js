// Optional handbook supplement. Keep its files and prompts outside the slide data.
(() => {
  'use strict';
  const icon = path => `<svg class="g-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
  const arrow = icon('M4 12h15m-6-6 6 6-6 6');
  const copy = icon('M8 8h12v13H8z M15 5V3H4v14h1');
  const zoom = icon('M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6');
  const link = (id, label) => `<a href="#${id}">${label}${arrow}</a>`;
  const prompts = {
    interview: ['업무를 물어볼 때', '가상 견적서로 장비 임차 품의서 초안을 만들고 싶습니다. 지게차 임차료는 전체 금액이라 수량을 곱하지 않습니다. 운반비는 한 번만 더합니다. 운반비가 빠지거나 자료마다 다르면 운반비와 합계 모두 ‘확인 필요’로 남기고 담당자가 확인합니다.'],
    form: ['견적 A · 작성 계획', '01_업무기준/입력란안내.txt와 03_입력자료/견적A.csv를 읽고 02_문서양식/장비임차품의서.hwpx의 첫 표를 rhwp로 확인해 줘. 오른쪽 여덟 칸에 넣을 값과 근거를 보여 줘. 04_결과물/품의서_A.hwpx에 새 사본으로 저장할 계획만 세우고 승인을 기다려. 파일을 바꾸지 마. rhwp가 없으면 표로만 보여 줘.'],
    check: ['견적 A·B · 검산 계획', '03_입력자료의 견적A.csv와 견적B.csv만 읽어 파일별 임차료, 운반비, 합계를 검산할 계획을 세워 줘. 임차료는 총액이야. 운반비가 0이면 0원, 빈칸이면 운반비와 합계에 “확인 필요”를 적어.\nPython 표준 라이브러리로 05_자동화도구/automation.py를 만들고, 내 업무 폴더 바로 아래 업무실행.bat으로 실행할 거야. 원본 변경이나 외부 통신 없이 04_결과물에 매번 새 CSV를 UTF-8 BOM으로 저장해. 두 건의 예상 결과를 먼저 보여 주고 파일을 만들기 전에 멈춰 줘.'],
    conflict: ['견적 C · 두 원문 대조', '03_입력자료/견적C.csv와 03_입력자료/견적C_회신.txt를 함께 읽어 줘. 01_업무기준/입력란안내.txt에 따라 운반비와 합계에 적을 값, 출처별 금액이 담긴 검토 메모, 담당자에게 물어볼 한 문장을 보여 줘. 파일 변경과 프로그램 실행은 하지 마.']
  };
  const prompt = key => {
    const [title, text] = prompts[key];
    return `<section class="copy-panel"><div><strong>${title}</strong>
      <button type="button" data-prompt="${text}" aria-label="${title} 복사">${copy}${key === 'interview' ? '답변 복사' : '요청문 복사'}</button></div>
      <pre>${text}</pre></section>`;
  };
  const form = (file, caption) => {
    const src = 'assets/day2/lab/preview-' + file + '.svg';
    return `<figure class="lesson-figure form-preview"><button type="button" data-image="${src}" data-alt="${caption}" aria-label="${caption} 크게 보기">
      <img loading="lazy" decoding="async" width="794" height="1122" src="${src}" alt="${caption}"><span class="zoom-icon">${zoom}</span>
      </button><figcaption>${caption}</figcaption></figure>`;
  };

  function mount(container) {
    if (!container || document.getElementById('sample')) return;
    const panel = document.createElement('details');
    panel.id = 'sample';
    panel.innerHTML = `
      <summary><span>사용할 자료가 없는 분만 <b>가상 견적으로 연습하기</b></span>
        <span class="sample-toggle"><span>펼치기</span><span>접기</span>${icon('M5 9l7 7 7-7')}</span></summary>
      <section id="downloads">
        <h3>장비 임차 품의서 한 건으로 시작합니다</h3>
        <p>본인 자료가 준비되면 이 예시는 건너뛰세요. 가상 자료를 쓸 분은 압축 파일을 한 번만 받으세요.</p>
        <div class="lesson-links"><a download href="assets/day2/haechun-02.zip">${icon('M12 3v12l-5-5m5 5 5-5M4 15v5h16v-5')} 가상 견적과 한글 양식 받기 · ZIP</a></div>
        <p>파일 탐색기에서 <b>haechun-02.zip</b>을 오른쪽 클릭하고 ‘모두 압축 풀기’를 선택하세요. 파일 6개는 일단 여기에 둡니다. Claude Code에서는 수업에서 만든 <b>내 업무</b> 폴더만 여세요.</p>
        <nav class="lesson-links" aria-label="가상 견적 실습 순서">${link('sample-folders','파일 배치')}${link('result-a','한글 작성')}${link('common','검산')}${link('conflict','숙제')}</nav>
        <h4>인터뷰에서 이렇게 답해 보세요</h4>
        <p>먼저 기본 실습에서 인터뷰를 시작하세요. Claude가 업무를 물으면 다음 답변을 붙여넣고, 이어지는 질문에는 상황에 맞춰 답합니다.</p>
        ${prompt('interview')}
        <div class="lesson-links">${link('practice-1','기본 실습 · 인터뷰 시작하기')}${link('practice-3','내 업무 폴더와 지침 만들기')}</div>
      </section>
      <section id="sample-folders">
        <h3>내 업무 폴더에 세 파일만 먼저 복사하세요</h3>
        <p>인터뷰를 마치고 폴더와 CLAUDE.md를 만든 뒤, 탐색기에서 압축을 푼 파일을 다음 위치로 복사합니다.</p>
        <dl class="sample-tree">
          <div><dt>01_업무기준</dt><dd>입력란안내.txt</dd></div>
          <div><dt>02_문서양식</dt><dd>장비임차품의서.hwpx</dd></div>
          <div><dt>03_입력자료</dt><dd>견적A.csv</dd></div>
        </dl>
        <p><b>CLAUDE.md</b>는 ‘내 업무’ 바로 아래에 그대로 둡니다. 견적 B는 검산할 때, 견적 C와 회신은 숙제할 때 복사하세요.</p>
        <div class="lesson-links">${link('hwp','기본 실습 · 한 건 작업하기')}${link('tools','도구 확인하기')}</div>
      </section>
      <section id="result-a">
        <h3>견적 A로 한글 품의서를 작성합니다</h3>
        <p>왼쪽 열에는 항목명이 있고, 오른쪽 여덟 칸에 값을 씁니다. 아래 두 문서를 눌러 빈 양식과 작성본을 비교해 보세요.</p>
        <div class="sample-forms">${form('blank','빈 양식 · 장비 임차 품의서')}${form('a','rhwp 작성 예시 · 합계 900,000원')}</div>
        ${prompt('form')}
        <p>12월 18일 지게차 2대의 임차료 총액은 80만 원입니다. 운반비 10만 원을 더하면 90만 원입니다. 계획이 맞으면 기본 실습에서 사본 작성을 승인하세요. rhwp를 쓸 수 없다면 화면의 표와 작성 예시를 대조하세요.</p>
        <div class="lesson-links">${link('save-case','기본 실습 · 새 사본 작성하기')}</div>
      </section>
      <section id="common">
        <h3>견적 B를 추가해 두 건만 검산합니다</h3>
        <p><b>견적B.csv</b>를 03_입력자료에 복사하세요. 이 단계에서는 한글 문서 대신 금액을 검산한 CSV를 만듭니다.</p>
        ${prompt('check')}
        <dl class="sample-tree">
          <div><dt>A · 12월 18일</dt><dd>800,000원 + 100,000원 = <b>900,000원</b></dd></div>
          <div><dt>B · 12월 22일</dt><dd>임차료 450,000원, 운반비와 합계는 모두 <b>확인 필요</b></dd></div>
        </dl>
        <p>예상값이 맞으면 아래 단계에서 계획을 승인합니다. 실행 후 04_결과물의 새 CSV를 열어 두 줄을 다시 확인하세요.</p>
        <div class="lesson-links">${link('automation','기본 실습 · 프로그램 만들기')}${link('approve','계획 승인하기')}${link('run','실행과 확인')}</div>
      </section>
      <section id="conflict">
        <h3>숙제는 견적 C와 회신을 함께 읽습니다</h3>
        <p><b>견적C.csv</b>와 <b>견적C_회신.txt</b>를 03_입력자료에 복사합니다. 검산 프로그램은 A와 B만 처리합니다. C는 Claude Code에서 두 원문을 직접 대조하세요.</p>
        ${prompt('conflict')}
        <p>견적서에는 운반비가 10만 원, 회신에는 12만 원입니다. 두 금액과 출처가 검토 메모에 남고, 운반비와 합계 모두 <b>확인 필요</b>로 표시되어야 합니다.</p>
        <div class="lesson-links">${link('finish','기본 실습 · 결과 검증과 숙제')}${link('sample','가상 견적 안내 처음으로')}</div>
      </section>`;
    container.append(panel);

    // Open before the shared route handler scrolls, including direct and legacy links.
    function reveal(hash) {
      const target = document.getElementById(hash.slice(1));
      if (target && panel.contains(target)) panel.open = true;
    }
    reveal(location.hash);
    window.addEventListener('hashchange', () => reveal(location.hash));
    document.addEventListener('click', event => {
      const a = event.target.closest('a[href^="#"]');
      if (a && !event.defaultPrevented && !event.ctrlKey && !event.metaKey && !event.shiftKey) reveal(a.hash);
    });
  }
  window.HC_SAMPLE = {mount};
})();
