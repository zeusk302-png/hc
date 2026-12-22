// 제품의 회계 처리 기능과 제공받은 자료로 Claude가 할 수 있는 검토를 구분한다.
(() => {
  'use strict';
  const day=Number(new URLSearchParams(location.search).get('day'));
  if (![4,5].includes(day)) return;
  const purchase=day===4;
  const data=purchase ? [
    ['매입 누락과 중복','매입매출전표와 전자세금계산서 목록','세금계산서 승인번호별로 어느 전표와 연결됐는지 정리합니다. 전표가 두 장 붙은 건과 빠진 건을 별도 목록으로 보여 줍니다. 승인번호가 없으면 날짜와 금액이 같은 후보만 남깁니다.'],
    ['카드 증빙 확인','카드로 처리한 전표, 카드사 내역과 영수증 사진','영수증에서 카드로 낸 금액을 읽어 전표와 비교합니다. 현금·포인트를 섞어 낸 건, 취소분, 사진이 흐린 건을 구분해 재촬영이나 정정이 필요한 이유를 적습니다.'],
    ['전표와 분개 검산','매입 전표와 연결된 분개 내역','거래 한 건이 여러 계정으로 나뉘어도 전표 금액은 한 번만 셉니다. 차변과 대변의 합계, 공급가액과 세액을 나란히 놓고 차이가 난 전표번호와 원본 행을 알려 줍니다.'],
    ['입금과 미수금 확인','거래처별 채권 잔액, 청구 내역과 통장 입금 내역','같은 청구 건에 나눠 들어온 돈을 합쳐 잔액을 계산합니다. 입금자명이 다르거나 청구번호가 빠진 돈은 따로 모아 영업 담당자가 확인할 표를 만듭니다.'],
    ['현장별 비용 비교','현장이나 부서 구분이 있는 계정별 원장과 전월 자료','자재비·장비 임차료·운반비를 현장별로 집계합니다. 전월보다 많이 늘어난 비용부터 해당 전표를 찾아 보여 주고 현장명이 빠진 금액은 미분류로 남깁니다.'],
    ['월말 보고와 마감 준비','이번 달과 지난달의 잔액표, 전표와 증빙 목록','잔액 변동이 큰 계정, 증빙이 없는 거래, 회신을 기다리는 건을 묶어 팀장 보고 초안을 만듭니다. 차이가 나는 이유를 뒷받침할 자료가 없으면 질문으로 남깁니다.']
  ] : [
    ['급여대장 검산','귀속월별 지급액·공제액·실지급액','사번과 월별로 지급액에서 공제액을 뺀 값과 실지급액을 비교합니다. 금액이 다른 행과 월 합계 차이를 하나의 표로 보여 줍니다.'],
    ['근태와 급여 대조','급여에 반영된 시간과 다우오피스 등에서 받은 근태 마감표','분과 시간을 같은 단위로 바꾸고 사번별로 비교합니다. 한 직원은 두 시간이 빠지고 다른 직원은 두 시간이 더 들어가 전체 합계가 같은 경우도 찾아냅니다.'],
    ['전월 수당 변동','두 달의 사번별 식대·현장수당·교통비 내역','항목별로 새로 생긴 수당, 사라진 수당, 금액이 달라진 수당을 구분합니다. 발령이나 현장 이동 등 확인할 자료를 덧붙여 검토 목록을 만듭니다.'],
    ['공제액 차이 설명','월별 급여대장과 항목별 공제 내역','지급액이 같은데 실지급액이 줄었다면 어떤 공제 항목이 얼마 변했는지 보여 줍니다. 공제 총액만 있는 자료에서는 원인을 추측하지 않고 세부 내역이 필요하다고 표시합니다.'],
    ['식대와 차량수당 근거 확인','지급 항목, 승인된 사규, 급식대장과 차량 사용 자료','지급월에 유효한 규정을 찾아 조항과 증빙을 연결합니다. 식사 미제공과 미회신을 구분하고, 신청서가 빠졌거나 규정 초안만 있는 경우 확인할 담당자와 자료를 정리합니다.'],
    ['이체 전 지급 명세 대조','가명 사번이 있는 실지급 명세와 이체 예정표','사번과 지급 회차별로 이체 예정액이 맞는지 대조해 누락·중복·금액 차이를 보여 줍니다. 계좌번호는 가리고 담당자가 승인하기 전에 볼 확인 목록만 만듭니다.']
  ];
  const source=purchase?'매입 전표와 증빙':'근태와 급여';
  const example=purchase ? {
    title:'매입 세액은 맞아도 연결할 전표가 불분명할 때',
    lead:'2026년 1분기 교육용 회사 1263에서 유형 57 매입 두 건을 골랐습니다.',
    rows:[['3월 2일 · 전표 50003','세액 15,000원'],['3월 29일 · 전표 50002','세액 110,000원'],['두 건의 세액 합계','125,000원']],
    report:'두 전표의 세액은 합계 125,000원입니다. 전체 매입 74건의 전자세금계산서 승인번호 칸은 모두 비어 있습니다. 승인번호를 기준으로 비교할 대상은 원본 증빙을 먼저 확인해야 합니다.',
    point:'전표번호는 케이렙 안에서 거래를 찾는 번호입니다. 전자세금계산서 승인번호와는 다릅니다. 번호가 비어 있다는 이유만으로 매입 누락이나 세무 오류로 확정할 수 없습니다.'
  } : {
    title:'지급액이 같은데 통장에 들어오는 돈이 다를 때',
    lead:'교육용 회사 0400의 2022년 1월과 7월 월별 합계를 비교했습니다.',
    rows:[['두 달 각각의 지급액','12,100,000원'],['1월 공제 → 실지급','1,185,400원 → 10,914,600원'],['7월 공제 → 실지급','1,192,000원 → 10,908,000원']],
    report:'두 달의 지급액은 같습니다. 7월 공제액이 1월보다 6,600원 늘면서 실지급액이 그만큼 줄었습니다. 어떤 공제 항목이 달라졌는지 알려면 월별 공제 명세가 더 필요합니다.',
    point:'교육용 급여 34건은 모두 지급액에서 공제액을 뺀 값이 실지급액과 같았습니다. 근무 시간은 근태표가, 식사 제공 여부는 급식대장이 있어야 확인됩니다.'
  };
  const title='케이렙 자료로 클로드가 도울 수 있는 일';
  const summary=purchase ?
    [['매입 전표와 증빙','누락된 계산서와 카드 금액이 다른 건을 찾습니다.'],['통장과 거래처 원장','나눠 받은 입금을 합치고 남은 미수금을 정리합니다.'],['계정별 원장과 전월 자료','현장별로 늘어난 비용과 근거 전표를 모아 보고합니다.']] :
    [['급여대장과 근태표','사번별로 연장근로가 몇 분 더 적게 또는 많이 반영됐는지 찾습니다.'],['전월과 당월 지급 명세','수당과 공제 항목 중 달라진 금액을 정리합니다.'],['사내 규정과 증빙','식대와 차량수당의 근거가 빠진 사람과 필요한 서류를 모읍니다.']];
  const intro={id:'kclep-work',label:'케이렙과 클로드',min:0,pages:[
    {deckOnly:true,title,body:'케이렙은 거래와 급여를 기록하는 회계 프로그램입니다. 클로드는 담당자가 제공한 자료를 서로 맞춰 보고, 다시 확인할 항목을 설명할 수 있습니다.',pairs:summary,links:[['업무별 설명 보기','#kclep-work']]},
    {deckOnly:true,title:example.title,body:example.lead+' '+(purchase?'두 건의 세액은 더할 수 있습니다. 승인번호가 비어 있어 홈택스 자료와의 자동 연결은 보류합니다.':'7월 공제액이 6,600원 더 많아 실지급액이 그만큼 줄었습니다. 세부 원인은 공제 명세를 봐야 합니다.'),pairs:example.rows,links:[['검토 보고 예시 읽기','#kc-example']]}
  ]};
  function mount() {
    const target=document.getElementById('contents');
    const other=purchase?5:4;
    const link=(location.protocol==='file:'?'index.html':'')+'?day='+other+'#kclep-work';
    target.insertAdjacentHTML('beforebegin',`
      <section class="g-wrap kc-read" id="kclep-work" aria-labelledby="kc-heading">
        <div class="kc-top"><div><p class="kc-label">케이렙 KcLep　/　${source}</p><h2 id="kc-heading">${title}</h2></div>
          <a href="${link}">${other}회 ${purchase?'근태·급여':'매입·전표'} 설명 보기 →</a></div>
        <p class="kc-lead">케이렙에 기록한 ${purchase?'매입 전표를 카드 내역이나 세금계산서와':'지급 내역을 근태표나 사내 규정과'} 함께 보면 숫자 하나만 볼 때 놓치는 차이가 드러납니다. 클로드는 그 차이를 찾아 <b>어떤 자료를 누구에게 다시 받아야 하는지</b> 정리할 수 있습니다.</p>
        <div class="kc-brief"><b>자료를 어떻게 전달하나요?</b><p>담당자가 회사에서 허용한 조회 결과나 엑셀·CSV 사본을 제공합니다. 사번은 가명으로 바꾸고 주민번호와 계좌번호는 제외합니다. 승인된 읽기 전용 조회 수단이 있다면 그 범위에서 필요한 항목만 받아 비교할 수도 있습니다. 클로드가 케이렙에 자동으로 로그인하거나 원장을 변경하지 않습니다.</p></div>
        <table class="kc-grid"><thead><tr><th scope="col">업무</th><th scope="col">케이렙 자료와 함께 볼 원본</th><th scope="col">클로드가 정리해 줄 내용</th></tr></thead>
          <tbody>${data.map(([job,input,result])=>'<tr><th scope="row">'+job+'</th><td>'+input+'</td><td>'+result+'</td></tr>').join('')}</tbody></table>
        <div id="kc-example"><div><p class="kc-label">교육용 자료로 본 예시</p><h3>${example.title}</h3><p>${example.lead}</p>
          <dl>${example.rows.map(([a,b])=>'<div><dt>'+a+'</dt><dd>'+b+'</dd></div>').join('')}</dl></div>
          <div><h4>보고서에 담을 수 있는 문장</h4><blockquote>${example.report}</blockquote><p>${example.point}</p></div>
        </div>
        <p class="kc-note">위 수치는 교육용 데이터 사본에서 읽어 검산한 값입니다. 회사용 케이렙의 버전과 권한에 따라 제공 항목과 연결 방법이 달라집니다. 실제 회사 시스템과의 실시간 연동은 확인하지 않았습니다. 장부 수정·급여 지급·신고는 담당자가 결정합니다.</p>
        <div class="kc-links"><a href="https://newgenwise.co.kr/pages/page_23.php" target="_blank" rel="noopener noreferrer">뉴젠 케이렙 2.0 기능 안내 ↗</a>
          <a href="${purchase?'https://jw1449.com/board/lecture_accounting/74/':'https://license.kacta.or.kr/downloads/ncs_new.aspx'}" target="_blank" rel="noopener noreferrer">${purchase?'제126회 공개 자료':'한국세무사회 NCS 교육 자료'} ↗</a>
          <a href="#contents">수업 차례로 →</a></div>
      </section>`);
    if(!purchase)return;
    document.getElementById('excel-work').insertAdjacentHTML('beforebegin',`
      <section id="ocr-basics" class="g-wrap kc-read" aria-labelledby="ocr-title">
        <p class="kc-label">영수증을 읽기 전에　/　OCR</p>
        <h2 id="ocr-title">사진 속 글자를 엑셀에 옮기려면</h2>
        <p class="kc-lead"><b>OCR(오씨알)은 광학 문자 인식</b>을 뜻합니다. 영어로는 Optical Character Recognition입니다. 사진이나 스캔 문서에 있는 글자와 숫자를 컴퓨터가 복사하거나 검색할 수 있는 문자로 바꿉니다.</p>
        <div class="kc-photo"><a href="assets/expense/ocr/B_분할.png" target="_blank" rel="noopener noreferrer"><img src="assets/expense/ocr/B_분할.png" alt="상품 합계 60,000원, 현금 20,000원, 카드 승인금액 40,000원이 적힌 분할 결제 영수증"><span>원본 사진 크게 보기 ↗</span></a>
          <div class="kc-stages">
            <div><h3>1　사진에서 글자를 읽습니다</h3><p>OCR이 ‘상품 합계 60,000’, ‘현금 결제금액 20,000’, ‘카드 승인금액 40,000’을 읽습니다. 금액 구분 기호는 읽기 쉽게 다듬었습니다.</p></div>
            <div><h3>2　업무에 필요한 숫자를 고릅니다</h3><p>법인카드 정산에는 카드 승인금액이 필요합니다. 클로드에 어떤 열이 필요한지 알려 주면 읽은 내용을 다음처럼 정리할 수 있습니다.</p>
            <table><thead><tr><th>거래일</th><th>승인번호</th><th>카드 금액</th></tr></thead><tbody><tr><td>2026-12-11</td><td>8102</td><td>40,000원</td></tr></tbody></table></div>
            <div><h3>3　사람이 원본과 대조합니다</h3><p>현금 20,000원과 카드 40,000원을 더하면 상품 합계 60,000원입니다. 카드 대장에서도 승인번호와 금액을 확인합니다. 글자가 가려지면 빈칸으로 두고 다시 찍은 사진을 요청합니다.</p></div>
          </div>
        </div>
        <p class="kc-note">클로드에 사진을 직접 보여 주고 표로 정리해 달라고 할 수도 있습니다. 이 교재의 대량 처리 예시는 Windows 한글 OCR로 글자를 읽고 별도 프로그램으로 중복과 취소를 검사합니다. 영수증 사진 자체를 엑셀 셀에 붙여 넣는 것만으로는 금액을 더할 수 없습니다.</p>
        <div class="kc-links"><a href="#excel-work">엑셀 업무 20가지 ↓</a><a href="#kclep-work">케이렙 자료 활용 ↓</a></div>
      </section>`);
  }
  window.HC_KC_GUIDE={mount,intro};
})();
