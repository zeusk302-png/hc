// 초안은 의도적인 오류 예문이다. 아래 비교본에서는 근거와 제안을 구분한다.
(() => {
  if (Number(new URLSearchParams(location.search).get('day'))!==5) return;
  const green='#185747', dark='#1d2e2a', pale='#dfede5', rust='#933e22', sand='#f8e7cb', white='#fffefa', gray='#6a6157';
  const rect=(x,y,w,h,c,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" rx="'+r+'"/>';
  const path=(d,s=green,w=3,f='none')=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
  const text=(x,y,s,size=22,col=dark,weight=650,anchor='start')=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+col+'" font-weight="'+weight+'" text-anchor="'+anchor+'">'+s+'</text>';
  const mid=(x,y,s,size=22,col=dark,weight=650)=>text(x,y,s,size,col,weight,'middle');
  const dot=(x,y,r,c=green)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
  const group=(x,y,scale,inside)=>'<g transform="translate('+x+' '+y+') scale('+scale+')">'+inside+'</g>';
  const arrow=(x,y,end,col=green)=>path('M'+x+' '+y+'H'+end+'m-10 -9 10 9 -10 9',col,3.5);
  const svg=(label,inside,h=158)=>'<svg class="he-figure" role="img" aria-label="'+label+'" viewBox="0 0 520 '+h+'">'+inside+'</svg>';
  const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const turbine=(x,y,k,c=green)=>group(x,y,k,
    path('M0 3V43M-13 43H13',c,4)+
    path('M0 0v-29L5 -7ZM0 0l25 14L5 8ZM0 0l-25 14L-9 1Z',c,1.2,c)+dot(0,0,5,c));
  const insulator=(x,y,scale)=>group(x,y,scale,path('M-29 34H29M-21 34V-19H21V34M0 -19V-38M-15 -19V-32M15 -19V-32',green,4)+
    path('M2 -12L-8 4H2L-2 20 11 0H3Z',rust,1,rust));
  const file=(x,y,scale,c=green)=>group(x,y,scale,path('M-22 -30H8L23 -15V30H-22ZM8 -30V-15H23',c,3,white)+path('M-12 -6H13M-12 4H12M-12 14H4',c,3));
  const person=(x,y,c)=>group(x,y,1,dot(0,-8,10,c)+path('M-17 16Q-15 4 0 4T17 16Z',c,2,c));
  function pair(variant,draft,improved,ref){
    return '<div class="hc5-edit"><div class="he-paper"><div class="he-label he-fault"><b>수정 전</b><span>수업용 오류 예문</span></div>'+
      '<div class="he-draft he-'+variant+'">'+draft+'</div>'+
      '<div class="he-label he-fixed"><b>수정 후</b><span>'+ref+'</span></div>'+improved+'</div></div>';
  }
  // 1. 실적의 주어와 장소를 한 줄씩 살린 표지.
  const site=svg('2019년 7월 제주 파력시험장 다이나믹 해저케이블 공사 수행 이력',
    rect(0,2,162,150,'#e5efec')+dot(126,37,15,'#ebb678')+
    path('M0 66L43 43L82 68L116 56L162 76V109H0Z','#a8c8be',1,'#a8c8be')+
    rect(0,78,162,74,'#549394')+
    path('M0 124Q44 148 78 128T162 126V152H0Z','#184e52',1,'#184e52')+
    path('M20 65V114Q20 131 51 131Q86 131 86 87L96 79','#ffe15e',5)+
    rect(12,46,30,18,white)+rect(7,62,42,5,green)+
    path('M82 72H149L137 84H92Z',dark,2,dark)+rect(108,53,23,19,white)+rect(105,49,29,5,rust)+rect(112,57,13,6,green)+
    text(184,39,'2019년 7월',23,green)+text(184,83,'제주 파력시험장',35,dark,820)+
    text(184,125,'다이나믹 해저케이블 공사',26,green,750));
  // 2. 과거 수행 이력과 이번 검토 제안의 시제를 나눈다.
  const history=svg('2019년 5월 서고창 154kV 외부망 해저케이블 건설. 이번에는 육상 접속부의 시공 조건 검토를 제안합니다.',
    path('M19 38V121','#b3c9bf',4)+dot(19,38,11)+dot(19,119,11,green)+dot(19,119,6,white)+
    text(45,44,'수행 이력',22,green)+text(180,29,'서고창 154kV 외부망',25,dark,760)+text(180,60,'해저케이블 건설',25,dark,760)+
    path('M45 78H515','#d8d4ca',1.5)+text(45,127,'이번 제안',22,green)+text(180,110,'육상 접속부의 시공 조건을',24)+text(180,141,'검토하겠습니다.',24));
  // 3. 전압이 같아도 도착점은 다르다.
  const routes=svg('부유식 6기는 66kV 다이나믹 케이블로 GIS 플랫폼에, 고정식 3기는 66kV 스태틱 케이블로 육상변전소에 연결합니다.',
    times(2,i=>{
      const h=40+78*i;
      return turbine(24,h-5,.67)+text(52,h+7,i?'고정식 3기':'부유식 6기',22)+
        mid(253,h-7,i?'66kV 스태틱':'66kV 다이나믹',21,green,760)+arrow(165,h+8,339)+
        rect(352,h-27,166,53,pale,3)+mid(435,h+7,i?'육상변전소':'GIS 플랫폼',23,green,740);
    })+path('M0 78H519','#d9d4c7',1));
  // 4. 실제 표식도 여섯 기만 그린다.
  const units=svg('부유식 6기는 확장용 2기를 포함합니다. 고정식 3기는 별도입니다.',
    rect(1,0,515,35,pale)+mid(258,26,'부유식 총 6기',24,green,790)+
    rect(235,42,118,104,sand,4)+times(6,i=>turbine(31+i*53,77,.81,i<4?green:rust))+
    path('M8 119H350',green,2)+mid(293,142,'확장용 2기',20,rust,750)+
    path('M363 45V149','#b7ad9e',2)+mid(446,84,'고정식 3기',24)+mid(446,118,'별도',24,gray));
  // 5. 매출과 실적 인정 금액은 서로 다른 자료로 확인한다.
  const sales=svg('2025년 공개 매출은 804억 8,679만 원입니다. 유사 실적 인정 금액은 실적증명서 확인 전입니다.',
    file(30,40,.92)+text(73,27,'2025년 공개 매출',21,green)+
    text(73,68,'804억 8,679만 원',35,green,830)+
    path('M0 87H520','#d3caba',1.7)+file(30,124,.86,gray)+
    text(73,132,'유사 실적 인정 금액',22)+
    rect(280,102,239,43,sand)+mid(399,131,'실적증명서 확인 전',22,rust,710));
  // 6. 미제공 조건에는 임의 수치를 넣지 않는다.
  const values=svg('터빈 위치와 토양 정보를 받은 다음 후보별 케이블 길이와 허용전류를 비교하여 선정 근거를 기록합니다.',
    path('M24 76L47 29 85 48 132 25 139 77 95 94 57 79Z','#508e72',2,pale)+
    path('M47 29L57 79M85 48L95 94','#81ab92',2)+
    dot(79,43,14,green)+path('M66 47L79 66 92 47Z',green,2,green)+dot(79,43,5,white)+
    arrow(155,59,188)+
    rect(219,31,89,11,green,3)+rect(219,51,61,11,'#619984',3)+rect(219,71,102,11,green,3)+
    arrow(335,59,368)+file(439,54,1.16)+dot(461,74,18,green)+path('M452 74l6 6 11 -13',white,4)+
    mid(79,122,'터빈 위치와',22)+mid(79,149,'토양 정보 수령',22)+
    mid(265,122,'길이·허용전류',22)+mid(265,149,'후보별 비교',22)+
    mid(439,122,'선정 근거',22,green)+mid(439,149,'기록',22,green));
  const team=svg('전기 설계 담당은 차단기 검토표를 작성하고 검토 담당은 선정 근거와 보완 이력을 대조합니다. 투입자와 자격은 확인 전입니다.',
    person(24,27,green)+text(56,35,'전기 설계 담당',22,green)+arrow(202,28,241)+text(258,36,'차단기 검토표 작성',23)+
    person(24,83,green)+text(56,91,'검토 담당',22,green)+arrow(202,84,241)+text(258,91,'선정 근거와 보완 이력 대조',21)+
    rect(0,113,520,43,sand)+mid(260,142,'실제 담당자 이름과 자격은 확인 전입니다.',21,rust));
  const delay=svg('토양 정보가 늦어지면 열용량 검토에 미치는 영향을 발주처에 보고하고 대체 일정을 협의합니다.',
    file(70,46,1.02,rust)+dot(95,60,17,rust)+path('M95 50v11l7 4',white,3)+arrow(133,51,180,rust)+
    path('M218 12H275L296 34V82H218Z','#709588',2,pale)+
    path('M231 29H262M231 43H251',green,3)+dot(269,61,21,green)+dot(269,61,17,white)+path('M285 77l15 14',green,7)+
    arrow(336,51,383)+rect(402,16,83,68,green,5)+rect(406,37,75,42,white)+
    path('M422 9V24M465 9V24',dark,5)+path('M429 55l11 10 19 -19',green,4)+
    mid(72,117,'토양 정보',22,rust)+mid(72,145,'수령 지연',22,rust)+
    mid(262,117,'열용량 검토에',22)+mid(262,145,'미칠 영향 보고',22)+
    mid(444,117,'발주처와',22,green)+mid(444,145,'새 일정 협의',22,green));
  const glossary=svg('GIS는 가스절연개폐장치입니다. 이번 설계에서는 발전기와 해저케이블을 쉽게 연결하고 분리하도록 합니다.',
    text(0,47,'GIS',48,green,820)+text(103,44,'가스절연개폐장치',31,dark,750)+
    path('M0 67H520','#c4cfc6',2)+
    turbine(34,109,.85)+text(75,123,'발전기',22)+
    path('M155 114H197M299 114H341',green,3)+dot(197,114,6)+dot(299,114,6)+
    mid(247,104,'연결',22,green,760)+mid(247,143,'분리',22,green,760)+
    path('M210 114H287m-8 -6 8 6 -8 6M218 108l-8 6 8 6',green,2.5)+text(357,123,'해저케이블',23));
  const print=svg('발전기에서 케이블을 거쳐 접속점까지 가는 경로를 한 장으로 표시합니다.',
    turbine(71,57,1.18)+path('M28 111H117',green,3)+arrow(140,65,195)+
    path('M216 42C242 42 232 86 257 86S269 42 299 42',dark,12)+path('M216 42C242 42 232 86 257 86S269 42 299 42','#eabb5f',6)+
    arrow(319,65,374)+insulator(439,68,1.19)+
    mid(71,151,'① 발전기',24,green)+mid(257,151,'② 케이블',24,green)+mid(439,151,'③ 접속점',24,green));
  window.HC5_EDITS=[
    {
      title:'어느 회사나 쓸 만한 제목인가요?',
      body:'현장과 맡은 일이 보여야 발표의 근거가 생깁니다.',
      ask:'제목에 실제 현장과 수행한 일을 넣어 줘.',
      html:pair('splash','글로벌 해양에너지 혁신을 이끄는 압도적 전문성',site,'해천 홈페이지 · 수행 이력')
    },
    {
      title:'건설 이력이 설계 실적으로 바뀌었어요',
      body:'서고창에서 확인한 실적은 해저케이블 건설입니다.',
      ask:'과거에 한 일과 이번에 할 일을 나눠 줘.',
      html:pair('wrong','서고창 해상풍력 154kV <del>상세설계를 완료했습니다.</del>',history,'2019년 5월 수행 이력')
    },
    {
      title:'케이블은 어디로 이어질까요?',
      body:'전압이 같아도 두 경로의 도착점은 다릅니다.',
      ask:'출발점과 도착점을 두 줄의 화살표로 이어 줘.',
      html:pair('tiles','<span>6기</span><span>3기</span><span>66kV</span>',routes,'과업지시서 1장 4항')
    },
    {
      title:'확장용 두 기를 또 더했나요?',
      body:'부유식 여섯 기에 확장용 두 기가 이미 들어 있습니다.',
      ask:'전체 수 안에서 확장용 두 기만 따로 표시해 줘.',
      html:pair('math','부유식 6기 ＋ 확장 2기 ＝ <del>총 8기</del>',units,'과업지시서 1장 4항')
    },
    {
      title:'회사 매출을 실적 금액으로 썼나요?',
      body:'회사 전체 매출만으로는 유사 사업 금액을 알 수 없습니다.',
      ask:'매출과 유사 실적을 나누고 연도와 출처를 써 줘.',
      html:pair('amount','<del>유사사업 실적</del><strong>804억 8,679만 원</strong>',sales,'회사정보.md 6절 · 과업지시서 3장')
    },
    {
      title:'자료를 받기 전에 사양을 정했나요?',
      body:'터빈 위치와 토양 정보는 발주처에서 받을 예정입니다.',
      ask:'자료를 받은 뒤 무엇을 비교할지 순서대로 보여 줘.',
      html:pair('wrong','케이블 길이와 허용전류를 <del>최적값으로 확정했습니다.</del>',values,'과업지시서 1장 4항·6항')
    },
    {
      title:'누가 검토표를 만들까요?',
      body:'필요한 역할을 먼저 나누고 실제 투입 인력은 자격 증빙과 맞춥니다.',
      ask:'담당별로 맡을 일과 남길 기록을 연결해 줘.',
      html:pair('splash','국내 최고의 전문 인력을 즉시 투입합니다.',team,'역할 분담 제안 예시')
    },
    {
      title:'토양 정보가 늦으면 어떻게 할까요?',
      body:'일정에 영향을 받는 작업과 협의할 상대를 밝힙니다.',
      ask:'지연 원인부터 새 일정을 정할 때까지 그려 줘.',
      html:pair('wrong','체계적인 원스톱 관리로 <del>납기를 완벽히 준수합니다.</del>',delay,'과업지시서 2장 · 대응 예시')
    },
    {
      title:'GIS가 어떤 장치인지 아시나요?',
      body:'약어가 처음 나올 때 한글 이름과 쓰임을 함께 적습니다.',
      ask:'약어 옆에 뜻을 적고 별첨에 약어표도 만들어 줘.',
      html:pair('jargon','GIS · HDD · HVDC 기반의 통합 솔루션',glossary,'과업지시서 3장 작성 지침')
    },
    {
      title:'종이로 봐도 연결 순서가 보이나요?',
      body:'이 공고는 동영상을 넣을 수 없어 인쇄해도 읽히는 그림이 필요합니다.',
      ask:'영상을 빼고 한 장에 번호와 화살표로 보여 줘.',
      html:pair('film','<i aria-hidden="true"></i>동영상에서 세부 연결 과정을 확인해 주십시오.',print,'공고문 · 동영상 삽입 금지')
    }
  ];
})();
