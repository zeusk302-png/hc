// 하나의 결과물을 교재와 발표에서 같은 크기 비율로 읽는다.
(() => {
  if (Number(new URLSearchParams(location.search).get('day')) !== 5) return;
  const pine='#185747', mint='#d9e9de', brick='#993d24', tan='#fae1ba', gray='#665e51', paper='#fffefa', light='#edeae1', ink='#272a27';
  const box=(x,y,w,h,fill,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'" rx="'+r+'"/>';
  const type=(x,y,label,size=23,color=ink,anchor='start',weight=670)=>
    '<text x="'+x+'" y="'+y+'" font-size="'+size+'" font-weight="'+weight+'" fill="'+color+'" text-anchor="'+anchor+'">'+label+'</text>';
  const stroke=(d,color,width=2)=>'<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round"/>';
  const chart=(alt,inner,h=192)=>'<svg class="hc5-art" viewBox="0 0 520 '+h+'" role="img" aria-label="'+alt+'">'+inner+'</svg>';
  const many=(n,render)=>Array.from({length:n},(_,i)=>render(i)).join('');
  const sheet=(label,heading,art,note)=>
    '<div class="hc5-case"><div class="hc5-paper"><div class="hc5-kicker">솔빛항 · 가상 사례<span>'+label+
    '</span></div><div class="hc5-head">'+heading+'</div>'+art+
    '<div class="hc5-verdict">'+note+'</div></div></div>';

  // 작은 칸 한 개가 실제 한 구간에 해당한다.
  const work=chart('100구간 중 11월까지 55구간, 12월에 7구간 완료. 목표에 8구간 부족하고 이후 계획은 30구간입니다.',
    many(100,i=>box(7+i%10*19,2+Math.floor(i/10)*19,16,16,i<55?pine:i<62?'#2a937a':i<70?'#c46639':light,2))+
    type(231,43,'62',52,pine,'start',830)+type(309,42,'/ 100구간 완료',24,pine)+
    many(3,i=>box(235,63+42*i,18,18,[pine,'#2a937a','#c46639'][i],2)+
      type(266,80+42*i,['11월까지','12월 추가','목표 미달'][i],23)+
      type(508,80+42*i,['55구간','7구간','8구간'][i],25,i===2?brick:pine,'end')));

  // 하루 폭을 동일하게 두고 대기일을 별도 색으로 표시한다.
  const schedule=chart('한 조는 작업 19일과 우천 4일, 두 조는 작업 10일과 우천 4일입니다. 기한은 21일입니다.',
    box(5,10,18,18,pine)+type(32,27,'작업일',21)+box(131,10,18,18,'#98bdc8')+type(158,27,'우천 4일',21)+
    type(420,27,'기한 21일',21,brick,'end')+
    many(2,i=>{
      const count=i?10:19, y=48+i*76;
      return type(2,y+28,i?'두 조':'한 조',25)+
        many(count+4,j=>box(81+j*16,y,14.4,35,j<count?pine:'#98bdc8',2))+
        type(509,y+28,i?'14일':'23일',26,i?pine:brick,'end',810)+
        type(81,y+61,i?'12,050만 원':'11,790만 원',21,gray);
    })+stroke('M416 34V175',brick,3));

  const photo=(after)=>'<div class="hc5-shot"><div><img src="assets/brief/show/safety.jpg" alt="'+
    (after?'얼굴과 명찰, 게시판을 모두 가린 예시':'얼굴과 명찰, 내부 게시판이 보이는 가상 그림')+'">'+
    (after?'<i class="hc5-face"></i><i class="hc5-sign"></i><i class="hc5-tag"></i>':'')+
    '</div><span>'+(after?'가릴 위치':'원본')+'</span></div>';

  // 날짜를 바꾸기 전후와 그대로 남는 등록 시각을 한눈에 비교한다.
  const calendar=chart('자격 등록은 12월 23일 18시 그대로. 견적 제출만 24일에서 28일 10시로 변경.',
    many(3,i=>{
      const x=[1,171,367][i],color=[pine,gray,brick][i];
      return box(x,18,151,161,i===0?mint:i===1?light:'#fbe8d6',6)+box(x,18,151,45,color,5)+
        many(2,j=>stroke('M'+(x+31+89*j)+' 8v17',ink,7))+
        type(x+75,50,['자격 등록','기존 제출','변경 제출'][i],22,paper,'middle')+
        type(x+75,117,['23일','24일','28일'][i],43,color,'middle',830)+
        type(x+75,157,i?'오전 10시':'오후 6시',22,color,'middle');
    })+stroke('M186 155L306 74',brick,4)+stroke('M326 98h34m-12 -12l12 12 -12 12',brick,4));

  const quote=chart('바다상사는 자재비 200만 원과 운반비 30만 원, 등대상사는 자재비 220만 원에 운반비가 없습니다.',
    many(2,i=>{
      const y=11+i*96;
      return type(0,y+20,i?'등대상사':'바다상사',24)+type(516,y+20,i?'220만 원':'230만 원',28,i?pine:ink,'end',800)+
        box(0,y+34,i?484:440,43,pine)+type(12,y+64,i?'자재 220만 원 · 무료 배송':'자재 200만 원',22,paper)+
        (i?'':box(440,y+34,66,43,'#e8aa62')+type(473,y+63,'30만',20,'#48250a','middle')+box(213,y+2,18,18,'#e8aa62')+type(240,y+19,'운반비',21,gray));
    }));

  // 40개 중 검수한 37개와 확인 대기 3개를 상자 그대로 센다.
  const receipt=chart('도착 40개 중 검수 완료 37개, 검사 대기 3개.',
    many(40,i=>{
      const x=2+i%10*35,y=6+Math.floor(i/10)*44;
      return '<g transform="translate('+x+' '+y+')">'+
        '<path d="M0 8 14 0H30L17 8Z" fill="'+(i<37?'#addac0':'#ffd397')+'"/>'+
        '<path d="M17 8 30 0V25L17 33Z" fill="'+(i<37?'#103e38':'#873821')+'"/>'+
        box(0,8,18,25,i<37?'#328473':'#d06634')+
        stroke(i<37?'M4 20l4 4 6-8':'M9 14v7m0 5v1',paper,2.5)+'</g>';
    })+type(385,41,'검수 완료',22,gray)+type(385,84,'37개',42,pine,'start',825)+
    type(385,128,'검사 대기',22,gray)+type(385,174,'3개',42,brick,'start',825));

  const bill=chart('운반비.pdf와 운반비_최종.pdf 모두 청구번호 H-82, 청구액 48만 원입니다.',
    many(2,i=>{
      const x=i?287:0;
      return '<g transform="translate('+x+' 2)">'+
        '<path d="M4 1H203L230 28V181H4Z" fill="#faf8f1" stroke="#b4ada2" stroke-width="2"/><path d="M203 1V28H230" fill="#ddd7c8"/>'+
        type(18,42,i?'운반비_최종.pdf':'운반비.pdf',22,gray)+
        box(17,58,199,51,tan,2)+type(116,95,'H-82',36,brick,'middle',850)+
        stroke('M18 124H211','#afa99b',1.5)+type(116,162,'48만 원',30,ink,'middle')+'</g>';
    })+type(260,98,'=',37,brick,'middle',800));

  const follow=chart('12월 22일 구매팀은 수정 견적을 받고, 23일 현장팀은 사진을 제출합니다. 추가 인력은 미정입니다.',
    stroke('M23 24V160','#baafa2',3)+
    many(3,i=>{
      const y=30+i*65;
      return '<circle cx="23" cy="'+y+'" r="13" fill="'+(i===2?paper:pine)+'" stroke="'+(i===2?brick:pine)+'" stroke-width="4"/>'+
        type(56,y+8,['12월 22일','12월 23일','일정 미정'][i],24,i===2?brick:pine)+
        type(206,y+8,['구매팀','현장팀','미배정'][i],22,gray)+
        type(311,y+8,['수정 견적 받기','사진 제출','추가 인력 논의'][i],24,i===2?brick:ink)+
        (i<2?stroke('M55 '+(y+32)+'H515',light,2):'');
    }));

  const decision=chart('한 조 유지 시 기한보다 2일 늦고 두 조 투입 시 예산보다 50만 원 더 듭니다.',
    box(0,2,252,187,light,3)+box(268,2,252,187,pine,3)+
    '<circle cx="126" cy="44" r="25" fill="none" stroke="#185747" stroke-width="4"/>'+
    stroke('M126 28V45L138 51',pine,4)+
    many(3,i=>'<ellipse cx="394" cy="'+(57-i*11)+'" rx="29" ry="11" fill="#185747" stroke="#f4dda4" stroke-width="4"/>')+
    type(126,104,'한 조 유지',24,ink,'middle')+type(394,104,'두 조 투입',24,paper,'middle')+
    type(126,158,'2일 지연',38,brick,'middle',830)+type(394,156,'50만 원 초과',33,'#ffdf97','middle',830));

  window.HC5_CASES=[
    {
      title:'목표까지 몇 구간이 남았나요?',
      body:'지난달까지 55구간을 마치고 이달에 7구간을 더 마쳤습니다.',
      ask:'목표 70구간까지 얼마나 남았는지 색으로 보여 줘.',
      html:sheet('12월 20일 공정표','목표까지 8구간 남았습니다',work,'남은 38구간은 밀린 8구간과 이후 계획한 30구간입니다.')
    },
    {
      title:'작업조를 늘리면 얼마나 빨라질까요?',
      body:'남은 38구간을 21일 안에 마치려면 비로 쉬는 4일도 고려해야 합니다.',
      ask:'작업조별 일정과 비용을 한눈에 비교해 줘.',
      html:sheet('일정과 예산 비교','9일 단축에 260만 원이 더 듭니다',schedule,'두 조를 쓰면 예산 1억 2천만 원을 50만 원 초과합니다.')
    },
    {
      title:'포설이 무슨 뜻인가요?',
      body:'주민 설명회에서 낯선 공사 용어를 그림으로 풀어 봅니다.',
      ask:'노란 선을 따라 포설이 무엇인지 쉽게 설명해 줘.',
      html:sheet('주민 설명회 자료','배에서 풀린 선은 어디로 갈까요?',
        '<canvas class="hc5-cable" role="img" aria-label="포설선이 움직이며 물속으로 내린 노란 케이블이 해저에 놓입니다."><img src="assets/brief/show/cable.jpg" alt="입체 포설 개념도"></canvas>',
        '바다 밑에 정해진 길을 따라 케이블을 놓는 일입니다.')
    },
    {
      title:'얼굴만 가리면 될까요?',
      body:'외부 소식지에 실을 부두 사진을 검토합니다.',
      ask:'공개 전에 가릴 곳을 원본과 나란히 보여 줘.',
      html:sheet('소식지 사진 검토','얼굴, 명찰, 게시판을 가립니다',
        '<div class="hc5-photos">'+photo(false)+photo(true)+'</div>',
        '담당자가 가림 상태와 공개 범위를 확인한 뒤 사용합니다.')
    },
    {
      title:'어느 날짜를 다시 적어야 할까요?',
      body:'조명 공사 정정문에는 견적 제출일만 바뀌었습니다.',
      ask:'공고 원문과 정정문의 마감일을 달력으로 비교해 줘.',
      html:sheet('12월 마감 달력','견적 제출만 4일 늦춰졌습니다',calendar,'자격 등록은 그대로 23일 오후 6시까지입니다.')
    },
    {
      title:'자재 단가가 낮은 쪽이 더 쌀까요?',
      body:'같은 규격의 자재 100개를 같은 날 받는 조건입니다.',
      ask:'운반비까지 합쳐 어디가 얼마나 저렴한지 보여 줘.',
      html:sheet('구매 견적 비교','등대상사가 10만 원 저렴합니다',quote,'자재비는 20만 원 더 들지만 운반비 30만 원을 아낍니다.')
    },
    {
      title:'40개가 왔는데 왜 37개만 검수했을까요?',
      body:'도착한 자재 중 3개는 포장이 손상돼 검사를 기다립니다.',
      ask:'도착한 수량과 검수를 마친 수량을 구분해 줘.',
      html:sheet('S-17 자재 입고','도착 40개 중 3개는 아직 검사 전입니다',receipt,'불량으로 처리하기 전에 세 개의 검사 일정을 확인합니다.')
    },
    {
      title:'청구서 두 장을 모두 지급할까요?',
      body:'솔빛운송에서 어제 받은 청구서에 이어 최종본을 보내 왔습니다.',
      ask:'두 파일에서 청구번호와 금액이 겹치는지 찾아 줘.',
      html:sheet('운반비 지급 검토','두 파일의 청구번호가 같습니다',bill,'두 번 지급하지 않도록 최종본과 기존 지급 내역을 확인합니다.')
    },
    {
      title:'회의가 끝나면 누가 무엇을 할까요?',
      body:'12월 21일 회의에서 견적은 내일, 현장 사진은 23일에 받기로 했습니다.',
      ask:'팀별 할 일을 날짜순으로 놓고 미정인 일은 따로 빼 줘.',
      html:sheet('회의 후속 조치','담당자와 기한이 정해진 일은 두 가지입니다',follow,'추가 인력은 예산 확인 후 논의합니다.')
    },
    {
      title:'대표님께 무엇을 결정해 달라고 할까요?',
      body:'작업조별 일정을 바탕으로 기간과 예산 중 무엇을 우선할지 보고합니다.',
      ask:'각 선택에 따르는 부담을 한 장에 담아 줘.',
      html:sheet('대표 보고 · 12월 20일','기한을 지키기 위해 예산을 늘릴까요?',decision,'두 조 투입 시 필요한 추가 예산 50만 원의 승인을 요청합니다.')
    }
  ];
})();
