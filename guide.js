'use strict';

window.HC_INSTRUCTOR = {
  name: '김세영',
  english: 'Hugo Seyoung kim',
  photo: 'assets/kim-seyoung.png',
  facts: [
    ['', ['現 ㈜파운드리머 부사장', '現 휴고스튜디오 대표', '前 ㈜그리드위즈 선임 연구원', '前 수협중앙회 전산직']],
    ['', ['부산대학교 대학원 정보융합학과 인공지능 전공', '시각 지능 및 인지 연구실', '부산대학교 공과대학 정보컴퓨터 공학부']],
    ['주요 연구 분야', ['컴퓨터 비전, 모델 경량화, 엣지 AI']],
    ['주요 사업 분야', ['스마트 팩토리 시스템 설계 및 구현', '온프레미스 서버 구축 및 사내 AI Agent 개발', 'AI Agent 컨설팅 및 교육']]
  ],
  teaching: [
    ['공기업·기업 교육', [
      ['주택도시보증공사(HUG)', '임직원 대상 Claude·AI 에이전트 업무 자동화 실습'],
      ['경남테크노파크', '도내 기업 대상 AI Agent 활용 교육']
    ]],
    ['대학교', [
      ['경남대학교', '교원 대상 생성형 AI 활용 실습'],
      ['연성대학교 교수혁신센터', '교수역량강화 특강 · AI Agent, MCP, 바이브코딩'],
      ['서울과학기술대학교', '교수역량강화 특강 · AI Agent, MCP, 바이브코딩'],
      ['울산대학교', '교직원 대상 AI 에이전트 활용 · 공공데이터 업무 자동화']
    ]],
    ['교원 연수', [
      ['부산교육청', '교원을 위한 Unity 입문 · UCU Artist 자격 대비'],
      ['부산보건고등학교', '교직원 대상 AI 에이전트 활용 연수']
    ]],
    ['국비교육', [
      ['미래 일경험 프로젝트', '바이브 코딩 기반 피지컬 AI 교육'],
      ['부산대학교 소프트웨어교육원', 'K-Digital Training 프로젝트 멘토·심사위원'],
      ['부산청년잡카페', '바이브코딩으로 개인 브랜딩 사이트 제작'],
      ['부산경영자협회 청년잡센터', '바이브코딩으로 웹페이지 만들기']
    ]]
  ]
};

(function renderGuide(course, instructor) {
  function escape(text) {
    return String(text ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[char]));
  }
  const lineIcon = (path) => '<svg class="g-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="'+path+'"/></svg>';
  const arrow = lineIcon('M4 12h15m-6-6 6 6-6 6');
  const external = lineIcon('M6 18 18 6M7 6h11v11');
  const zoom = lineIcon('M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6');
  const copy = lineIcon('M8 8h12v13H8z M15 5V3H4v14h1');

  function list(items) {
    return '<ul class="lesson-points">'+items.map(x => '<li>'+escape(x)+'</li>').join('')+'</ul>';
  }
  function pairs(items) {
    return '<dl class="lesson-pairs">'+items.map(([key, value]) =>
      '<div><dt>'+escape(key)+'</dt><dd>'+escape(value)+'</dd></div>').join('')+'</dl>';
  }
  function percentageChart(items, label = '업무별 현재 AI 사용 응답 비율') {
    return '<ul class="lesson-chart" aria-label="'+escape(label)+'">'+items.map(([label, percent]) =>
      '<li><span>'+escape(label)+'</span><i aria-hidden="true"><i style="width:'+Math.max(0, Math.min(100, Number(percent)))+'%"></i></i><b>'+escape(percent)+'%</b></li>'
    ).join('')+'</ul>';
  }
  window.HC_EXAMPLE = function example(page) {
    if (page.visual) return window.HC_SESSION.lesson.visual(page.visual);
    if (page.code) return '<pre class="example-code">'+escape(page.code)+'</pre>';
    if (!page.table) return '';
    const [head,...rows] = page.table;
    return '<figure class="example-ledger"><table><thead><tr>'+head.map(x=>'<th scope="col">'+escape(x)+'</th>').join('')+
      '</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(x=>'<td>'+escape(x)+'</td>').join('')+'</tr>').join('')+
      '</tbody></table><figcaption>'+escape(page.note)+'</figcaption></figure>';
  };
  function figure(page) {
    const src = escape(page.image);
    const alt = escape(page.alt || page.title);
    const picture = '<img loading="lazy" decoding="async" src="'+src+'" alt="'+alt+'">';
    const responsive = page.mobileImage ? '<picture><source media="(max-width: 640px)" srcset="'+escape(page.mobileImage)+'">'+picture+'</picture>' : picture;
    return '<figure class="lesson-figure"><button type="button" data-image="'+src+'" data-alt="'+alt+'" aria-label="'+alt+' 크게 보기">'+
      responsive+'<span class="zoom-icon">'+zoom+'</span></button>'+
      (page.caption ? '<figcaption>'+escape(page.caption)+'</figcaption>' : '')+'</figure>';
  }
  function prompt(page) {
    const isChecklist = page.id === 'participant-input-rules';
    const value = page.prompt;
    const title = page.copyTitle || (isChecklist ? '내 문서에 보관할 입력 기준' : page.test ? '프로젝트 지침 설정에 붙여넣기' : 'Claude에 붙여넣을 예문');
    const action = page.copyAction || (isChecklist ? '기준표 복사' : page.test ? '지침 복사' : '예문 복사');
    const test = page.test ? '<div class="trial"><strong>새 대화에서 시험하기</strong><button type="button" data-prompt="'+escape(page.test)+'">'+copy+'시험 문장 복사</button></div><pre>'+escape(page.test)+'</pre>' : '';
    return '<section class="copy-panel"><div><strong>'+title+'</strong><button type="button" data-prompt="'+escape(value)+'">'+copy+action+'</button></div>'+
      '<pre>'+escape(value)+'</pre>'+test+'</section>';
  }
  function resources(links) {
    return '<div class="lesson-links">'+links.map(([label, href]) => {
      const isExternal = /^https?:\/\//.test(href);
      const attributes = isExternal ? ' target="_blank" rel="noopener noreferrer"' : /\.(zip|txt|csv|hwpx)$/.test(href) ? ' download' : '';
      return '<a href="'+escape(href)+'"'+attributes+'>'+escape(label)+(isExternal?external:arrow)+'</a>';
    }).join('')+'</div>';
  }
  function article(page) {
    const anchor = page.id;
    return '<article class="lesson-page" id="'+anchor+'" aria-labelledby="'+anchor+'-title">'+
      '<h3 id="'+anchor+'-title">'+escape(page.title)+'</h3>'+
      (page.body ? '<p class="lesson-body">'+escape(page.body)+'</p>' : '')+
      (page.image ? figure(page) : '')+
      (page.chart?.length ? percentageChart(page.chart, page.chartLabel) : '')+
      window.HC_EXAMPLE(page)+
      (page.points?.length ? list(page.points) : '')+
      (page.pairs?.length ? pairs(page.pairs) : '')+
      (page.prompt && page.links?.length ? resources(page.links) : '')+
      (page.prompt ? prompt(page) : '')+
      (page.do ? '<p class="practice-direction">'+escape(page.do)+'</p>' : '')+
      (page.worksheet ? worksheet(page.worksheet) : '')+
      (!page.prompt && page.links?.length ? resources(page.links) : '')+
      '</article>';
  }
  function worksheet(rows) {
    const [head,...fields] = rows;
    const tsv = rows.map(row=>row.join('\t')).join('\n');
    return '<section class="worksheet"><h4>내 업무 흐름 진단표</h4><p>쓰는 시스템에 표시하고 반복 업무를 적으세요. 종이에 옮기거나 빈 엑셀 시트의 A1 칸에 붙여넣을 수 있습니다.</p><button type="button" data-prompt="'+escape(tsv)+'">'+copy+'엑셀용 빈 양식 복사</button>'+
      '<div class="worksheet-scroll" tabindex="0" aria-label="진단표 가로로 보기"><table><thead><tr>'+head.map(key=>'<th scope="col">'+escape(key)+'</th>').join('')+'</tr></thead><tbody>'+
      fields.map(row=>'<tr><th scope="row">'+escape(row[0])+'</th>'+row.slice(1).map(()=>'<td></td>').join('')+'</tr>').join('')+'</tbody></table></div></section>';
  }
  function participantChapter(unit) {
    const pages = unit.audience === 'instructor' ? [] : unit.pages
      .map((page, index) => ({...page, id: page.id || unit.id+'-p-'+(index+1)}))
      .filter(page => page.audience !== 'instructor' && !page.deckOnly);
    const tasks = window.HC_PRACTICE[unit.id] || [];
    const fallback = tasks.find(page => page.id === 'participant-report-restart');
    for (const task of tasks) {
      if (task === fallback) continue;
      pages.push(task.id === 'participant-report' && fallback
        ? {...task, links: [['새 대화에서 시작한 경우의 예문', '#'+fallback.id]]}
        : task);
    }
    if (fallback) pages.push(fallback);
    if (unit.id === 'prompt') pages.push({
      id: 'notice-five-parts', title: '방금 보낸 공지 예문에서 찾는 프롬프트 5요소',
      pairs: [
        ['역할', '구매팀 담당자로서 공지를 읽습니다.'],
        ['맥락', '다음 주 자재 반입 계획의 결재를 준비합니다.'],
        ['입력', '예문에 들어 있는 가상 다우오피스 공지가 원문입니다.'],
        ['작업', '공지를 요약하고 각 부서가 할 일과 기한을 찾습니다.'],
        ['출력', '세 줄 요약과 ‘담당 | 할 일 | 기한’ 표를 받습니다. 날짜와 시각은 원문대로, 빠진 담당·기한은 “미정”으로 표시합니다.']
      ]
    });
    if (window.HC_SESSION && unit.exercise) pages[0] = {...pages[0], title:'실습 순서'};
    return {...unit, label:unit.exercise || unit.label, title:unit.exercise || unit.title,
      lead:unit.exercise ? '' : unit.lead, pages};
  }
  function chapter(unit) {
    return '<section id="'+escape(unit.id)+'" class="guide-chapter" aria-labelledby="'+escape(unit.id)+'-title"><div class="g-wrap chapter-layout">'+
      '<div class="chapter-side"><div class="chapter-sticky"><h2 id="'+escape(unit.id)+'-title">'+escape(unit.title)+'</h2>'+
      (unit.lead ? '<p>'+escape(unit.lead)+'</p>' : '')+'<a class="toc-return" href="#contents">수업 차례 ↑</a></div></div>'+
      '<div class="chapter-reading">'+unit.pages.map(article).join('')+
      '</div></div></section>';
  }
  const chapters = course.map(participantChapter).filter(unit => unit.pages.length);
  const toc = document.querySelector('#contents-links');
  toc.innerHTML = chapters.map(unit => '<li><a href="#'+escape(unit.id)+'"><span>'+escape(unit.label)+'</span></a></li>').join('');
  document.querySelector('#units').innerHTML = chapters.map(chapter).join('');
  window.HC_SESSION?.lesson.decorate?.(chapters);

  const facts = instructor.facts.map(([label, lines])=>'<section>'+(label ? '<h3>'+escape(label)+'</h3>' : '')+
    lines.map(line=>'<p>'+escape(line)+'</p>').join('')+'</section>').join('');
  const history = instructor.teaching.map(([label, entries])=>'<section><h4>'+escape(label)+'</h4><dl>'+
    entries.map(([org,detail])=>'<div><dt>'+escape(org)+'</dt><dd>'+escape(detail)+'</dd></div>').join('')+'</dl></section>').join('');
  document.querySelector('#instructor-profile').innerHTML = '<div class="instructor-bio"><figure>'+
    '<img src="'+escape(instructor.photo)+'" alt="'+escape(instructor.name)+' 강사" loading="lazy" width="1280" height="1920">'+
    '<figcaption><strong>'+escape(instructor.name)+'</strong><span lang="en">'+escape(instructor.english)+'</span></figcaption></figure>'+
    '<div class="instructor-facts">'+facts+'</div></div>'+
    '<div class="instructor-history"><h3>주요 출강·교육 이력</h3><div class="history-columns">'+history+'</div></div>';
})(window.HC_COURSE || [], window.HC_INSTRUCTOR);
