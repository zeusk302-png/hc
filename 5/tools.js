// 스킬 제작자가 공개한 결과물을 먼저 보여 준다. 요청문은 수업에서 쓸 한국어 예문이다.
(() => {
  'use strict';
  if(Number(new URLSearchParams(location.search).get('day'))!==5)return;
  const github='https://github.com/';
  const od='nexu-io/open-design/tree/10d1412092580a9d57a48a20ef1bd57c1094a634/';
  const img=(file,alt)=>`<img src="assets/brief/${file}" alt="${alt}" decoding="async">`;
  const photo=(file,alt)=>img('gallery/'+file,alt);
  const item=(name,repo,title,ask,art,caption,kind='',license='MIT')=>{
    const url=github+repo;
    const html=`<figure class="hc5-tool">
      <div class="hc5-preview ${kind}">${art}</div>
      <figcaption><a href="${url}" target="_blank" rel="noreferrer">${name} ↗</a><span>공개 예시 · ${caption}</span></figcaption>
    </figure>`;
    return {name,title,body:'“'+ask+'”',html,url,license};
  };
  window.HC5_TOOLS=[
    item('Guizang PPT · OpenDesign',od+'design-templates/guizang-ppt',
      '표지에서 제목부터 읽히게',
      '잡지 표지처럼 ‘해저케이블 연결’을 크게 쓰고, 그 아래에 정식 과업명을 넣어 줘.',
      photo('present/guizang.png','어두운 배경 위에 흰 제목을 크게 놓고 부제와 날짜를 작게 배치한 OpenDesign 표지'),
      '웹 발표 · 큰 제목과 짧은 부제'),
    item('Frontend Slides','zarazhangrui/frontend-slides',
      '작년과 올해를 한 쌍으로',
      '분기마다 작년과 올해의 매출 막대를 나란히 놓고, 올해만 분홍색으로 칠해 줘.',
      photo('present/frontend.png','짙은 녹색 바탕에 분홍색과 크림색 막대를 두 개씩 묶은 분기별 매출 비교'),
      '웹 발표 · 분홍색은 올해, 크림색은 작년'),
    item('Theme Factory','anthropics/skills/tree/main/skills/theme-factory',
      '같은 내용에 두 가지 색 조합',
      '바다처럼 차분한 안과 주황색으로 강조한 안을 보여 줘. 제목과 본문 글씨도 같이 볼게.',
      photo('style/theme0.png','바다 테마의 남색, 청록, 연한 하늘색과 크림색 견본')+
      photo('style/theme1.png','노을 테마의 산호색, 주황, 노랑, 짙은 청색 견본'),
      '공식 견본집 발췌 · 바다와 노을','hc5-duo','Apache 2.0'),
    item('Visualize','careerhackeralex/visualize',
      '회의 첫 장에 숫자 네 개만',
      '영업 보고서 첫 장에 신규 고객 수, 매출, 평균 계약금액, 목표 달성률을 크게 넣어 줘.',
      photo('present/visualize.png','한글로 된 1분기 영업 성과 리포트에 주요 실적 네 개와 전기 대비 증감률을 표시한 화면'),
      '웹 발표 · 한글 영업 성과 요약','hc5-zoom-report'),
    item('Data Report · OpenDesign',od+'skills/data-report',
      '매달 무엇이 달라졌나요?',
      '이번 달 숫자와 지난달 대비 증감을 위에 놓고, 아래에는 월별 변화를 그래프로 그려 줘.',
      photo('style/report-ko.png','네 가지 지표 아래에 기간별 막대그래프와 꺾은선그래프를 놓은 주간 지표 보고서'),
      '웹 보고서 · 항목명 한글 번역','hc5-data','Apache 2.0'),
    item('Infographic','remybroun/infographic',
      '비용이 어디로 흘러갔을까?',
      '공사비가 자재비, 인건비, 장비비로 나뉘는 모습을 그려 줘. 돈이 많이 든 쪽은 선을 굵게 해 줘.',
      photo('visual/infographic.png','56개 항목이 종류별로 나뉘는 모습을 띠 굵기로 보여 주는 도표'),
      '도표 발췌 · 수량이 클수록 굵어지는 띠','hc5-flow-preview'),
    item('Diagram Design','mahip-kakan/diagram-design',
      '긴 일정을 한 줄에',
      '착수일부터 검수일까지 한 줄로 그리고, 발주처와 협의할 날만 주황색으로 표시해 줘.',
      photo('visual/timeline.png','제품 출시까지 14개월을 가로선 위에 펼치고 결정 시점을 주황색으로 표시한 일정도'),
      '출시 일정 · 주황색 두 점이 중요한 날','hc5-time-preview'),
    item('Excalidraw Whiteboard','jimjeffers/excalidraw-whiteboard-skill',
      '회의 중에 그림을 고치려면',
      '입고에서 검수까지 순서를 그려 줘. 파손이 보이면 따로 보관하는 갈림길도 추가해 줘.',
      photo('visual/whiteboard.png','세 칸짜리 손그림에 빨간 메모를 달고, 마지막에 문제가 있는 경우의 갈림길을 추가한 과정'),
      '화이트보드 · 메모를 반영해 갈림길 추가','hc5-ink'),
    item('Swiss International · OpenDesign',od+'skills/deck-swiss-international',
      '멀리서도 읽히는 세 줄 표지',
      '진한 파랑을 배경으로 써 줘. 왼쪽에 굵은 흰 글자로 제목을 세 줄로 적고 오른쪽은 비워 줘.',
      photo('style/swiss.png','파란 바탕에 흰색 세 줄 제목을 왼쪽에 모은 발표 화면'),
      '웹 발표 · 여백과 뚜렷한 색 대비','','Apache 2.0'),
    item('HTML PPT Studio','lewislulu/html-ppt-skill',
      '발표자만 대본과 시간을 보려면',
      '발표 연습용 화면을 만들어 줘. 내 화면에는 대본과 다음 장, 발표 시간을 함께 보여 줘.',
      photo('present/html-ppt.jpg','왼쪽에 현재 장과 초록색 타이머, 오른쪽에 다음 장과 발표 메모가 보이는 발표자 화면'),
      '웹 발표 연습 · 왼쪽은 시간, 오른쪽은 메모')
  ];
})();
