// 교재와 발표에서 같은 예시를 사용한다. 공식 캡처와 수업용 예시의 출처를 구분한다.
(() => {
  if(Number(new URLSearchParams(location.search).get('day'))!==5)return;
  const asset = 'assets/brief/reference/';
  const photo = (file, alt) => '<img src="' + asset + file + '" alt="' + alt + '">';
  const sheet = (heading, demo, note) =>
    '<div class="hc5-tool"><div class="t5-paper"><div class="t5-name">' + heading +
    '</div>' + demo + '<div class="t5-note">' + note + '</div></div></div>';

  window.HC5_TOOLS = [
    {
      title: 'OpenDesign',
      body: '발표 양식을 고를 때 참고합니다. 같은 해상풍력 사업도 주간 회의에서는 숫자가, 기술 설명에서는 연결 순서가 먼저 보여야 합니다.',
      ask: '주간 보고에는 발전기 수를 요약하고, 기술 설명에는 부유식 발전기에서 플랫폼까지 연결 순서를 그려 주세요. 여섯 기 안에 확장용 두 기가 포함된다고 표시해 주세요.',
      html: sheet('공식 예시 · 보고 목적에 따른 두 가지 구성', `
        <div class="t5-pair">
          <div><div class="t5-label">주간 보고 · 숫자</div>${photo('weekly.png','주요 수치와 증감을 한눈에 비교하는 주간 보고 양식')}
            <div class="t5-key">부유식 6기</div>확장용 2기 포함</div>
          <div><div class="t5-label">기술 설명 · 연결 순서</div>${photo('blueprint.png','중요한 지점에 색을 넣고 흐름을 화살표로 그린 구성도 양식')}
            <div class="t5-key">부유식 발전기</div>해저케이블 → GIS 플랫폼</div>
        </div>`, '위 화면은 공개 양식입니다. 아래 문구는 과업지시서 1장을 적용한 예입니다.'),
      url: 'https://github.com/nexu-io/open-design',
      license: 'Apache 2.0 · 양식별 조건 확인'
    },
    {
      title: 'Impeccable',
      body: '화면의 어느 부분부터 고칠지 찾는 디자인 스킬입니다. 글자 크기와 색이 모두 비슷하면 청중이 첫눈에 읽어야 할 조건을 놓칩니다.',
      ask: '발표 화면을 회의실 맨 뒤에서 본다고 생각해 주세요. 눈에 먼저 들어오는 문구를 짚고, 접수 마감이 가장 잘 보이도록 제목과 글자 크기를 고쳐 주세요.',
      html: sheet('공식 예시 · 제목을 어디에 놓았나요?', `
        <div class="t5-pair">
          <div><div class="t5-label">적용 전</div>${photo('impeccable-before.webp','호텔 그림과 작은 제목이 좌우로 나뉜 화면')}</div>
          <div><div class="t5-label">적용 후</div>${photo('impeccable-after.webp','야경 전체에 크고 선명한 제목을 올린 화면')}</div>
        </div>
        <div class="t5-change"><span>접수 일정 안내</span><span aria-hidden="true">→</span><b>12월 30일 오전 10시 마감</b></div>`,
        '공고문 2쪽 · 내부 보고용 제목에 마감 시각을 넣었습니다.'),
      url: 'https://github.com/pbakaus/impeccable',
      license: 'Apache 2.0'
    },
    {
      title: 'Frontend Slides',
      body: '브라우저에서 넘겨 보는 발표자료를 만드는 스킬입니다. 표지의 제목이 길다면 대표 예시에서 줄바꿈과 여백을 살펴보세요.',
      ask: '이 표지처럼 제목을 왼쪽에 크게 두고, 긴 공고명을 뜻이 이어지는 곳에서 줄바꿈해 주세요. 공고명은 줄이지 말고 제안사명은 표지에만 써 주세요.',
      html: sheet('공식 표지와 수업용 배치 예시', `
        <div class="t5-pair t5-covers">
          <div>${photo('frontend.png','짙은 녹색 바탕에 분홍색 큰 글자를 왼쪽에 배치한 분기 보고서 표지')}</div>
          <div class="t5-cover"><div>기술 제안 발표</div>
            <b>초대형 해상풍력시스템 테스트베드용<br>부유식 해상풍력발전기의<br>해저케이블 연결을 위한<br>고정식 GIS 플랫폼 사양설계</b>
            <div>주식회사 해천</div></div>
        </div>`, '공식 예시의 색과 여백을 참고했습니다. 한글 제목은 과업의 대상과 목적을 나눠 읽도록 배치했습니다.'),
      url: 'https://github.com/zarazhangrui/frontend-slides',
      license: 'MIT'
    },
    {
      title: 'Anthropic document-skills',
      body: 'PDF·엑셀·워드·PPT를 다루는 Claude 문서 플러그인입니다. 공고문과 과업지시서에 흩어진 제출 조건을 한 장에 모을 때 유용합니다.',
      ask: '공고문과 과업지시서의 제출 조건을 나란히 비교해 주세요. 전자 제출과 인쇄본 제출을 각각 표시하고 서로 다르게 읽히는 부분에는 확인 질문을 붙여 주세요.',
      html: sheet('수업 예시 · 제출 전 확인표', `
        <div class="t5-title">발표자료도 온라인으로만 내면 될까요?</div>
        <div class="t5-ledger">
          <div>과업지시서 3장</div><div>온라인 제출 목록에 제안요약서 또는 발표자료 <b>1식</b></div>
          <div>공고문 3쪽</div><div>발표용 제안서 <b>6부</b>를 직접 또는 등기우편으로 제출</div>
        </div>
        <div class="t5-flag">발주처에 확인할 사항</div>
        <div>온라인 자료와 인쇄본은 각각 언제까지 어디에 도착해야 하나요?</div>`,
        '공고번호 R26BK01917038-000 · 마감 전 접수 여부도 확인합니다.'),
      url: 'https://github.com/anthropics/skills',
      license: 'Apache 2.0'
    },
    {
      title: 'PptxGenJS',
      body: '파워포인트 파일을 만드는 도구입니다. 회의 직전 일정이 바뀔 때를 생각해 표의 글자와 칸을 직접 수정할 수 있게 요청하세요.',
      ask: '계약 후 3개월간의 작업을 파워포인트 표로 그려 주세요. 매달 검토할 일과 남길 기록을 나누고, 담당자가 셀을 수정할 수 있게 해 주세요.',
      html: sheet('수업 예시 · 월별 작업표', `
        <div class="t5-title">세 달 안에 무엇을 확인할까요?</div>
        <table class="t5-months">
          <thead><tr><th scope="col">시기</th><th scope="col">검토할 일</th><th scope="col">남길 기록</th></tr></thead>
          <tbody>
            <tr><th scope="row">1개월 차</th><td>위치와 토양 자료 확인</td><td>자료 수령 목록</td></tr>
            <tr><th scope="row">2개월 차</th><td>케이블 사양 후보 비교</td><td>선정 근거표</td></tr>
            <tr><th scope="row">3개월 차</th><td>국문·영문 수치 대조</td><td>검수·보완 기록</td></tr>
          </tbody>
        </table>`, '공고문 2쪽의 기간은 계약 후 3개월 이내입니다. 월별 배분은 수업용 제안입니다.'),
      url: 'https://github.com/gitbrent/PptxGenJS',
      license: 'MIT'
    },
    {
      title: 'Mermaid',
      body: '짧은 문장으로 순서와 관계를 그리는 도구입니다. 발전기 종류에 따라 연결 대상이 달라질 때는 선이 교차하지 않게 두 줄로 나눕니다.',
      ask: '과업지시서 1장의 두 연결 경로를 각각 한 줄로 그려 주세요. 어느 발전기에서 출발해 어떤 케이블을 거쳐 어디까지 연결하는지 표시해 주세요.',
      html: sheet('수업 예시 · 두 경로의 첫 연결 지점', `
        <div class="t5-track">
          <div>부유식<br><b>6기</b></div><div>66kV<br>다이나믹</div><div>고정식<br>GIS 플랫폼</div>
          <div>고정식<br><b>3기</b></div><div>66kV<br>스태틱</div><div>육상<br>변전소</div>
        </div>`, '과업지시서 1장 · 부유식은 확장용 2기 포함입니다. 육상변전소 이후 영덕 154kV 변전소까지도 설계 범위입니다.'),
      url: 'https://github.com/mermaid-js/mermaid',
      license: 'MIT'
    },
    {
      title: 'Excalidraw',
      body: '회의 중 손으로 그리듯 구조를 설명하는 그림 도구입니다. 처음 듣는 사람에게 해수면 위 설비와 물속 연결 구간을 함께 보여 줄 때 참고하세요.',
      ask: '왼쪽의 부유식 발전기와 오른쪽의 고정식 GIS 플랫폼을 바다 단면에 그려 주세요. 물속 연결 구간을 붉은 선으로 강조하고 개념도임을 밝혀 주세요.',
      html: sheet('수업 예시 · 바다 단면으로 본 연결 개념도', `
        <div class="t5-sea"><div>부유식 발전기</div><div>고정식 GIS 플랫폼</div></div>
        <svg class="t5-sketch" role="img" aria-label="물 위에 떠 있는 발전기와 바닥에 고정된 플랫폼 아래를 붉은 케이블로 연결한 개념도" viewBox="0 0 520 210" fill="none">
          <path d="M2 105 Q65 99 130 105 T260 105 T390 105 T518 105 L518 193 Q200 181 2 199Z" fill="#e3f1ee"/>
          <g stroke="#235948" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round">
            <path d="M2 105 Q65 99 130 105 T260 105 T390 105 T518 105 M2 199 Q200 181 518 193"/>
            <path d="M111 43 L100 4 L112 21 L115 40 M117 43 L158 57 L133 46 L119 41 M111 47 L82 75 L96 55 L109 43 M112 45 L107 98 L120 98 L116 46" fill="#fffefa"/>
            <circle cx="113" cy="43" r="6" fill="#185747"/>
            <path d="M69 99 L155 97 L145 116 L80 115Z M364 85 L460 85 L464 96 L360 97 Z" fill="#185747"/>
            <path d="M376 96 L374 189 M389 96 L390 189 M436 95 L432 190 M446 96 L448 190 M389 114 L433 160 M389 160 L435 114 M383 84 L384 44 L442 42 L445 85 M381 57 L443 56 M395 68 L398 68 M408 68 L412 68"/>
          </g>
          <path d="M136 116 C174 223 310 185 402 97" stroke="#a93e24" stroke-width="5" stroke-linecap="round"/>
          <g fill="#a93e24"><circle cx="136" cy="116" r="5"/><circle cx="402" cy="97" r="5"/></g>
          <text x="240" y="143" text-anchor="middle" font-size="18" font-weight="700" fill="#89371e">66kV 다이나믹 케이블</text>
        </svg>`, '과업지시서 1장 · 붉은 선은 66kV 다이나믹 케이블입니다. 실제 경로는 설계 검토가 필요합니다.'),
      url: 'https://github.com/excalidraw/excalidraw',
      license: 'MIT'
    },
    {
      title: 'Apache ECharts',
      body: '숫자를 비교하는 차트 도구입니다. 발표 연습 전에 배점을 그려 보면 어느 부분에 더 많은 설명과 근거가 필요한지 보입니다.',
      ask: '평가표를 큰 항목 네 개로 합쳐 가로 막대로 그려 주세요. 배점이 큰 순서로 놓고, 수행 능력과 계획에서 가장 비중이 큰 세부 항목을 적어 주세요.',
      html: sheet('수업 예시 · 항목별 배점 합계 100점', `
        <div class="t5-bars">
          <span>수행 능력과 계획</span><i style="width:100%"></i><b>40점</b>
          <span>사업 이해</span><i style="width:75%"></i><b>30점</b>
          <span>관리와 성과</span><i style="width:50%"></i><b>20점</b>
          <span>현황과 실적</span><i style="width:25%"></i><b>10점</b>
        </div>
        <div class="t5-flag">40점 중 20점은 설계 수행방법과 기술적 타당성</div>`,
        '과업지시서 3장 · 각 항목의 만점입니다. 실제 심사 점수는 아직 없습니다.'),
      url: 'https://github.com/apache/echarts',
      license: 'Apache 2.0'
    },
    {
      title: 'reveal.js',
      body: '한 장 안에서 내용을 순서대로 공개하는 웹 발표 도구입니다. 회의에서 먼저 질문하고, 답을 들은 뒤 근거를 보여 줄 때 참고하세요.',
      ask: '서고창 공사 이력을 보여 주고 상세설계 실적으로 쓸 수 있는지 물어보세요. 그다음 확인할 서류를 보여 주세요. 인쇄본에는 세 단계가 모두 남게 해 주세요.',
      html: sheet('수업 예시 · 한 장에서 차례로 공개할 내용', `
        <div class="t5-steps">
          <div><span>01</span><div><b>확인한 이력</b>서고창 154kV 외부망 해저케이블 건설</div></div>
          <div><span>02</span><div><b>회의 질문</b>이번 66kV 상세설계 실적으로 제시할 수 있을까요?</div></div>
          <div><span>03</span><div><b>확인할 서류</b>계약서와 실적증명서에서 설계 범위와 참여 지분 확인</div></div>
        </div>`, '회사 공개 이력과 과업지시서 3장 · 유사 실적 인정 여부는 발주처가 판단합니다.'),
      url: 'https://github.com/hakimel/reveal.js',
      license: 'MIT'
    },
    {
      title: 'Slidev',
      body: '청중 화면과 발표자 메모를 나눠 보는 웹 발표 도구입니다. 긴 설명과 예상 질문을 발표자 쪽으로 옮겨 시간에 맞춰 연습합니다.',
      ask: '7쪽의 두 경로 비교를 1분간 설명할 메모를 써 주세요. 청중에게 보일 핵심 문장과 제가 말할 내용, 다음 장으로 넘어갈 질문을 구분해 주세요.',
      html: sheet('수업 예시 · 7쪽 발표 연습', `
        <div class="t5-stage"><div>청중 화면</div><b>두 발전기의 연결 지점이 다릅니다</b>부유식은 GIS 플랫폼으로, 고정식은 육상변전소로</div>
        <div class="t5-script">
          <b>처음 20초</b><div>부유식 6기 중 2기는 확장용입니다.</div>
          <b>다음 30초</b><div>두 경로에서 케이블 종류와 연결 지점을 짚습니다.</div>
          <b>마지막 10초</b><div>부유식 연결부는 무엇을 확인해야 할까요?</div>
        </div>`, '과업지시서 3장 · 발표는 20분 예상이며 7쪽의 1분 배분은 연습용입니다.'),
      url: 'https://github.com/slidevjs/slidev',
      license: 'MIT'
    }
  ];
})();
