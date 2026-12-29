// 원작은 링크로 안내하고 수업용 비교 화면은 가상 사례만으로 그린다.
(() => {
  'use strict';
  const gh='https://github.com/';
  const branch='<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="none"><circle cx="6" cy="5" r="3"/><circle cx="6" cy="19" r="3"/><circle cx="18" cy="5" r="3"/><path d="M6 8v8m0-1c0-4 12-1 12-7"/></svg>';
  const link=(url,label,style='')=>`<a class="${style}" href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
  const svg=(width,height,markup)=>`<svg aria-hidden="true" viewBox="0 0 ${width} ${height}" width="100%">${markup}</svg>`;
  const rect=(x,y,w,h,c,rx=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${rx}"/>`;
  const ink='#263b3b', green='#14614d', gold='#f6bd54', red='#933b29', paper='#fffbf0';
  function office(i){
    const desk=(x,label,j)=>{
      const active=i===j, shirt=j===0?'#156f68':'#aa5438';
      return `<g transform="translate(${x} 0)" opacity="${active?1:.54}">`+
        rect(0,0,216,135,active?'#f8ebce':'#e8e9df',6)+
        rect(24,80,168,10,'#734533')+rect(24,58,168,22,'#dc9e63')+
        rect(32,90,9,30,'#986546')+rect(176,90,9,30,'#986546')+
        rect(51,22,70,39,ink)+rect(56,27,60,29,'#9ed2c1')+
        rect(80,61,12,5,ink)+rect(69,66,34,3,ink)+
        [15,32,22,42].map((n,k)=>rect(62,32+5*k,n,3,green)).join('')+
        rect(145,47,24,22,'#f3ce79')+rect(149,50,16,3,'#ad6f3e')+
        rect(100,97,24,23,ink)+rect(132,96,15,24,ink)+
        rect(101,76,45,26,shirt)+rect(94,82,60,13,shirt)+
        rect(112,49,29,31,'#edb17c')+rect(106,52,40,18,ink)+rect(113,45,26,10,ink)+
        rect(106,70,7,5,'#e8a471')+rect(121,87,8,7,paper)+
        `<text x="108" y="162" font-size="20" font-weight="700" text-anchor="middle" fill="${active?green:ink}">${label}</text></g>`;
    };
    return svg(540,173,desk(34,'구매 · hc-cost',0)+desk(290,'공무 · hc-time',1));
  }
  function role(i){
    const parts=[['역할','어떤 일을 맡길까요?','견적의 물품액과 건별 운송비를 검산합니다.'],['규칙','무엇을 추정하면 안 될까요?','운송비가 미정이면 총액을 확정하지 않습니다.'],['근거','무엇을 돌려받을까요?','R01 · C01 원문 행과 운송비 한도를 남깁니다.']];
    const [tag,q,a]=parts[i];
    return `<div class="rg-role"><div><b>hc-cost.md</b>　/　${tag}</div><strong>${q}</strong><span>${a}</span></div>`;
  }
  function bars(i){
    const amounts=[180,230,[null,220,260][i]];
    return '<div class="rg-bars"><div><small>단위　만 원</small><strong>예산 250</strong></div>'+
      amounts.map((v,j)=>`<div><b>${'ABC'[j]}01</b><span><i style="width:${(v||180)/280*100}%;background:${!v?'#928771':j===0||v>250?'#b16752':green}"></i></span><b>${v||'미정'} · ${[6,3,4][j]}일</b></div>`).join('')+'</div>';
  }
  function timeline(i){
    const labels=['원문 확인','비용 비서','납기 비서','대조 시작'];
    const bars=[[0,15],[15,38],[15,61],[76,24]];
    const point=[53,76,100][i];
    return '<div class="rg-timeline">'+labels.map((text,k)=>{
      const [from,len]=bars[k];
      return `<div><b>${text}</b><span><i style="left:${from}%;width:${len}%;background:${k===2?'#f2cb86':'#91beae'}"></i><i style="left:${from}%;width:${Math.max(0,Math.min(point-from,len))}%;background:${k===2?'#ae562e':green}"></i><u style="left:${point}%"></u></span></div>`;
    }).join('')+'</div>';
  }
  function flow(i){
    const dark=i===1, color=dark?'#ecf6eb':'#1e473c', accent=dark?'#ffca77':red;
    const box=(x,y,w,t,fill)=>rect(x,y,w,47,fill,5)+`<text x="${x+w/2}" y="${y+31}" font-size="21" fill="${color}" text-anchor="middle" font-weight="650">${t}</text>`;
    const bg=dark?'#315d54':'#dae9df';
    return svg(562,152,rect(0,0,562,152,dark?'#183633':'#f3f5ed',6)+
      `<g fill="none" stroke="${color}" stroke-width="2.8"><path d="M100 76H128V36H154M128 76v40h26M255 36H283V76H307M255 116H283V76M399 76H432"/>
      <path d="M146 29l8 7-8 7M146 109l8 7-8 7M299 69l8 7-8 7M424 69l8 7-8 7"/></g>`+
      box(10,52,90,'R02',bg)+box(155,12,100,'비용',bg)+box(155,92,100,'납기',bg)+
      box(308,52,91,'대조',bg)+box(434,52,118,'사람 확인',bg)+
      `<text x="353" y="130" font-size="19" font-weight="700" fill="${accent}" text-anchor="middle">두 응답 필수</text>`);
  }
  function retry(i){
    const nodes=[['R01','접수'],['C01',i?'복구':'누락'],['검토',i?'재실행':'중단'],['사람',i?'확인':'대기']];
    return '<div class="rg-retry">'+nodes.map(([a,b],j)=>`<div class="${!i&&j===1?'rg-error':!i&&j>1?'rg-idle':''}"><b>${a}</b><span>${b}</span></div>`).join('')+'</div>';
  }
  function test(i){
    const parts=[['C05','공란','총액 미확인'],['C06','0원','90만 원 · 4일'],['C07','20만 원','110만 원 · 4일']];
    return '<div class="rg-table"><div><b>근거</b><b>운송비</b><b>기대값</b></div>'+parts.map((r,j)=>
      `<div class="${i===j?'rg-current':''}">${r.map(c=>'<span>'+c+'</span>').join('')}</div>`).join('')+'</div>';
  }
  function brief(i){
    const [head,statement,foot]=[
      ['01　관찰','같은 4일, 다른 견적','C05는 공란　/　C06은 0원'],
      ['02　근거','0원이면 총액은 90만 원','9만 원 × 10개 + 0원　/　C06'],
      ['03　다음 행동','C05의 운송비를 확인합니다','예산 110만 원　/　허용 운송비 20만 원']
    ][i];
    return `<div class="rg-poster"><div>${head} <span>은빛부두</span></div><strong>${statement}</strong><p>${foot}</p></div>`;
  }
  function reveal(i){
    return '<div class="rg-reveal"><div>견적 번호가 같습니다. 어느 값을 쓸까요?</div>'+
      ['C09　운송비 200,000원','C09　운송비 280,000원','전체 보류　·　유효한 원본 요청'].map((t,k)=>
      `<p class="${i<k?'rg-hidden':''}">${i>=k?t:'다음 단서'}</p>`).join('')+'</div>';
  }

  const projects={
    7:[
      {
        name:'Pixel Agents',title:'도트 사무실에 두 비서를 앉힌다면',
        body:'Pixel Agents는 AI 에이전트를 사무실의 캐릭터로 보여 줍니다. 원작의 사무실 그림을 열고, 우리 비서 두 명이 각각 무엇을 읽어야 할지 정해 보세요.',
        repo:'pixel-agents-hq/pixel-agents',kind:'시각화 도구',links:[['사무실 원본 보기','/blob/main/webview-ui/public/office.png']],
        render:office, tabs:['구매 비서','공무 비서'],
        notes:['구매는 단가와 운송비를 읽습니다. A01의 총액 180만 원만으로 업체를 정할 수 있을까요?','공무는 날짜를 읽습니다. A01의 6일은 4일보다 늦습니다. 두 비서가 같은 ID를 읽어야 이 사실을 합칠 수 있습니다.'],
        prompt:'사례/01.txt와 두 역할 파일만 읽고 비서 두 명의 업무 배치표를 만들어 줘. 각자 읽을 열, 돌려줄 ID, 혼자 결정하면 안 되는 일, 실제로 상대에게 물어볼 질문을 한 줄씩 써 줘. 역할별로 색 대신 이름을 붙여 줘. 실행·설치·파일 수정 없이 화면에만 보여 줘.'
      },
      {
        name:'Agency Agents',title:'비서 소개와 검사 규칙을 분리합니다',
        body:'Agency Agents의 재무 비서 원문에서 description과 Critical Rules를 찾으세요. 첫 줄은 언제 부를지, 규칙은 무엇을 꼭 확인할지 알려 줍니다. 같은 제작자의 앱 화면도 살펴보세요.',
        repo:'msitarzewski/agency-agents',kind:'직무별 비서 모음',links:[['재무 비서 원문','/blob/main/support/support-finance-tracker.md'],['앱 대시보드','https://github.com/msitarzewski/agency-agents-app/blob/main/landing/screenshots/dashboard-light.png']],
        render:role,tabs:['역할 설명','검사 규칙','반환할 근거'],
        notes:['다른 비서와 구별되는 동사를 하나 고릅니다. 여기서는 ‘검산한다’입니다.','실패를 막는 조건이 한 문장에 들어 있는지 확인하세요.','동료가 원문을 다시 찾을 수 있도록 요청 ID와 견적 ID를 모두 적습니다.'],
        prompt:'우리 프로젝트의 .claude/agents/hc-cost.md와 hc-time.md에서 호출할 때 쓰는 설명, 반드시 지킬 검사 규칙, 돌려줄 근거를 하나씩 찾아 표로 보여 줘. 원문에 없는 항목은 누락으로 표시하고 가장 필요한 한 문장만 제안해. 권한 추가와 파일 변경은 하지 마.'
      },
      {
        name:'Vendor Review',title:'운송비에 따라 후보가 바뀔까요?',
        body:'Anthropic의 vendor-review 스킬에서 Cost Analysis와 Comparison Matrix를 찾아봅니다. 우리 표에는 총액과 납기를 같이 놓고, C01의 가상 회신만 바꿔 보세요.',
        repo:'anthropics/knowledge-work-plugins',kind:'Anthropic 업무 스킬',links:[['업체 평가 SKILL.md','/blob/main/operations/skills/vendor-review/SKILL.md']],
        render:bars,tabs:['운송비 미정','40만 원 가정','80만 원 가정'],
        notes:['C01의 막대는 물품액 180만 원까지만 그렸습니다. B01만 두 조건이 확인됩니다.','C01 총액은 220만 원입니다. 기한 안에 들고 B01보다 10만 원 낮습니다.','C01은 260만 원으로 예산을 10만 원 넘습니다. A01은 저렴해도 2일 늦습니다.'],
        prompt:'사례/01.txt를 업체 비교표로 정리해 줘. 원문과 분리해 C01 운송비가 40만 원 또는 80만 원이라고 가정한 두 행을 덧붙여. 단가×수량, 건별 운송비, 총액, 예산 차이, 납기, 원문 ID를 표시하고 미정인 원래 총액은 비워 둬. 가정을 실제 회신으로 기록하거나 저장·발주하지 마.'
      }
    ],
    8:[
      {
        name:'Claude Workflow Viz',title:'두 검토가 언제 끝나는지 봅니다',
        body:'Claude Workflow Viz의 실행 예시에서 재생 버튼을 눌러 보세요. 여러 검색이 끝난 뒤에야 종합 단계가 열립니다. 우리 두 비서에게도 같은 조건을 적용해 봅니다.',
        repo:'democra-ai/claude-workflow-viz',kind:'실행 기록 시각화',links:[['실행 예시 재생','https://democra-ai.github.io/claude-workflow-viz/example-report.html'],['Superpowers의 병렬 작업 스킬','https://github.com/obra/superpowers/blob/main/skills/dispatching-parallel-agents/SKILL.md']],
        render:timeline,tabs:['비용만 도착','둘 다 도착','대조 완료'],
        notes:['가상의 진행 순서입니다. 비용 답이 먼저 와도 납기 의견을 대신 써서는 안 됩니다.','두 담당이 읽은 요청 한 행과 견적 세 행이 실제 파일과 같은지 대조합니다.','일치하면 금액과 납기를 재검산합니다. 한쪽 응답이 끝내 오지 않으면 전체 판단을 멈춥니다.'],
        prompt:'사례/02.txt를 처리하는 /quote-team의 순서를 검토해 줘. 실제 호출이나 파일 변경 없이 원문 확인, 두 담당이 동시에 할 일, 둘 다 끝난 뒤에만 할 일을 시간 순서로 그려 줘. 납기 응답이 빠진 경우의 중단 지점도 표시해. 가상 순서라고 밝히고 실행 시간이나 결과를 꾸며내지 마.'
      },
      {
        name:'Beautiful Mermaid',title:'업무 순서를 한 장의 그림으로 바꿉니다',
        body:'Beautiful Mermaid는 글로 적은 흐름을 도표로 그리는 라이브러리입니다. 저장소 첫 그림을 보고, 해천 예시의 밝은 화면과 어두운 화면에서 분기점과 합류점을 찾아보세요.',
        repo:'lukilabs/beautiful-mermaid',kind:'다이어그램 도구',links:[['원작 그림 보기','/blob/main/hero.png'],['GitHub에서 그리는 법','https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams']],
        render:flow,tabs:['밝은 화면','어두운 화면'],
        notes:['비용과 납기는 같은 원문에서 갈라집니다. 해천 흐름도를 GitHub에서 열어 오류가 있을 때 어느 단계에서 멈추는지 확인하세요.','색이 달라져도 ‘대조’와 ‘사람 확인’의 순서는 같습니다. 화살표와 글자만으로 읽히는지 확인하세요.'],
        prompt:'현재 프로젝트의 quote-team 지침만 읽고 Mermaid flowchart TD 코드 블록 하나를 만들어 줘. 같은 입력을 비용과 납기 담당에게 나눠 보내고 두 응답을 원문과 대조한 뒤에만 보고 단계로 이어 줘. 누락·불일치는 전체 보류, 운송비 미정은 해당 업체만 보류로 나눠. 마지막에는 사람 확인을 표시해. 설치·저장·실행하지 마.'
      },
      {
        name:'Visual Explainer',title:'실패한 일은 어디로 돌아갈까요?',
        body:'Visual Explainer의 움직이는 예시에서 작업이 대기열로 돌아가는 경로를 따라가세요. 견적 검토에서는 빠진 원문을 받아야 다시 시작할 수 있습니다.',
        repo:'nicobailon/visual-explainer',kind:'시각 설명 스킬',links:[['움직이는 원작 보기','/blob/main/replay.gif'],['SKILL.md 읽기','/blob/main/plugins/visual-explainer/SKILL.md']],
        render:retry,tabs:['C01 행 누락','원문 네 행 복구'],
        notes:['세 업체 중 한 행이 통째로 빠졌습니다. 원문을 다시 받기 전에는 결과를 합치지 않습니다.','C01 행이 돌아왔지만 운송비는 미정입니다. 다른 두 업체는 검토하고 C에만 회신을 요청합니다.'],
        prompt:'모의 검토로 두 상황을 비교해 줘. 첫째는 사례 01의 C01 행이 아예 없는 경우, 둘째는 원문 행이 돌아왔지만 운송비가 미정인 경우야. 각 상황을 원인 → 멈출 범위 → 누구에게 무엇을 요청할지 → 다시 시작할 단계 순서로 한 줄씩 그려 줘. 입력을 고치거나 비서를 실제로 실행하지 마.'
      }
    ],
    9:[
      {
        name:'Skill Creator',title:'답을 보기 전에 통과 기준을 씁니다',
        body:'Anthropic의 Skill Creator에서 Test Cases를 찾으세요. 실제로 들어올 만한 질문과 기대 결과를 한 쌍으로 적는 방법을 살펴보고, 공란·0원·예산 경계를 구별해 봅니다.',
        repo:'anthropics/skills',kind:'Anthropic 평가 스킬',links:[['Test Cases 원문','/blob/main/skills/skill-creator/SKILL.md#test-cases'],['평가 화면 소스','/blob/main/skills/skill-creator/eval-viewer/viewer.html']],
        render:test,tabs:['05 공란','06 무상','07 한도'],
        notes:['운송비 공란을 0원으로 바꾸면 실패입니다. 표에는 실행 전에 정할 기대값만 표시했습니다.','0원은 견적서에 적힌 값입니다. 공란을 처리하던 규칙이 정상적인 무상 운송까지 막지 않아야 합니다.','총액과 납기가 한도와 같아도 통과합니다. 재시험할 때 이 사례가 계속 통과하는지 확인합니다.'],
        prompt:'사례/05.txt부터 09.txt까지를 한 건씩 독립적으로 읽고 /quote-team 재시험표를 만들어 줘. 입력 ID, 시험하는 규칙, 원문으로 계산한 기대값, 실제값, 통과 여부를 분리해. 08과 09는 업무를 중단하는 것이 왜 시험 통과일 수 있는지 써 줘. 실제값과 판정은 빈칸으로 두고 실행·저장하지 마.'
      },
      {
        name:'Frontend Slides',title:'팀장에게 보여 줄 세 장을 고릅니다',
        body:'Frontend Slides는 웹 발표 자료를 만드는 스킬입니다. 같은 제작자의 Editorial Forest 예시에서 제목과 그래프의 크기를 비교해 보세요. 아래는 C05와 C06을 해천 수업용으로 다시 구성한 세 장입니다.',
        repo:'zarazhangrui/frontend-slides',kind:'웹 발표 스킬',links:[['비교 차트 원작','https://github.com/zarazhangrui/beautiful-html-templates/blob/main/screenshots/editorial-forest-5.png'],['다른 디자인 구경하기','https://github.com/zarazhangrui/beautiful-html-templates#readme']],
        render:brief,tabs:['1장 관찰','2장 근거','3장 다음 행동'],
        notes:['먼저 어떤 두 값을 비교하는지 말합니다. 질문 하나만 남겨도 좋습니다.','강조할 숫자를 하나만 고릅니다. 아래에 계산식과 원문 번호를 붙입니다.','일을 다시 맡을 동료가 무엇을 확인할지 마지막 장에 적습니다.'],
        prompt:'사례/05.txt와 06.txt의 운송비만 비교해 3분 발표용 원고 세 장을 써 줘. 첫 장은 차이, 두 번째는 금액과 근거 ID, 마지막은 동료가 확인할 질문이야. 각 장은 짧은 제목, 크게 보일 숫자 하나, 근거 한 줄과 발표 멘트로 구성해. 원문 예상값과 실행 기록을 구별하고 측정하지 않은 개선 수치는 넣지 마. 화면에만 보여 줘.'
      },
      {
        name:'reveal.js',title:'마지막 단서를 공개하고 다시 묻습니다',
        body:'reveal.js는 웹 발표 도구입니다. 공식 데모에서 방향키로 넘기고 Esc로 전체 순서를 보세요. 우리 시연에서는 C09의 첫 행만 읽은 뒤 동료의 판단을 듣고 두 번째 행을 공개합니다.',
        repo:'hakimel/reveal.js',kind:'웹 발표 도구',links:[['발표 데모 열기','https://revealjs.com/demo/'],['단계별 공개 방법','https://revealjs.com/fragments/']],
        render:reveal,tabs:['첫 행','두 번째 행','최종 판단'],
        notes:['이 금액이면 예산에 딱 맞습니다. 하지만 아직 원문 끝까지 확인하지 않았습니다.','견적 ID가 같은데 금액이 다릅니다. 낮은 쪽이나 마지막 행을 임의로 고르지 않습니다.','유효한 원본을 확인할 때까지 전체 판단을 보류합니다. 회신 뒤에는 같은 사례로 다시 검토합니다.'],
        prompt:'사례/09.txt를 이용해 동료에게 단계별로 보여 줄 시연 대본을 써 줘. 첫 C09 행만 공개할 때 던질 질문, 다음 C09 행을 공개하며 확인할 충돌, 마지막에 담당자가 요청할 자료 순으로 나눠 줘. 두 원문 행은 각각 그대로 인용해. 낮은 금액으로 확정하거나 발송하지 마. 결과는 화면에만 보여 줘.'
      }
    ]
  };

  const handouts={7:'두 비서의 견적 비교표',8:'견적 검토 흐름도',9:'동료 재시험표와 발표안'};
  const themes={7:'AI 비서의 역할 분담',8:'두 비서의 협업 순서',9:'검증 결과 발표법'};
  const output=(item,i)=>'<div class="rg-visual">'+item.render(i)+'</div><p class="rg-note">'+item.notes[i]+'</p>';
  function projectPanel(day,item,index,esc){
    const {kind,repo,links,tabs,prompt}=item;
    const buttons=tabs.map((label,i)=>`<button type="button" data-choice="${i}" aria-pressed="${i===0}">${label}</button>`).join('');
    const refs=links.map(([name,path])=>link(path.startsWith('/')?gh+repo+path:path,name)).join('');
    return `<section class="rg-panel" data-project="${index}" aria-label="${repo}">
      <div class="rg-source">${link(gh+repo,branch+'<b>'+repo+'</b>')}<span>${kind}</span></div>
      <div class="rg-links">${refs}</div>
      <div class="rg-demo">
        <div class="rg-label">해천 응용 예시　/　${themes[day]}</div>
        <div class="rg-options" role="group" aria-label="해천 예시 전환">${buttons}</div>
        <div class="rg-output" aria-live="polite">${output(item,0)}</div>
      </div>
      <div class="rg-request">
        <details><summary>응용 요청문 보기</summary><pre>${esc(prompt)}</pre></details>
        <button type="button" data-prompt="${esc(prompt)}">요청문 복사</button>
      </div>
    </section>`;
  }
  function introduction(day){
    const file='assets/789/github/0'+day+'.md';
    const url=gh+'zeusk302-png/hc/blob/main/'+file;
    return `<div class="rg-intro">
      <div class="rg-source">${branch}<b>GitHub에서 읽을 곳</b></div>
      <dl class="b5-lines">
        <div><dt>README</dt><dd>프로젝트 설명과 결과물 사진을 봅니다. 마음에 드는 표현을 하나 고르세요.</dd></div>
        <div><dt>SKILL.md</dt><dd>스킬이 있는 경우 역할 설명과 작업 규칙을 찾습니다. 어떤 입력에 언제 멈추는지 확인하세요.</dd></div>
        <div><dt>LICENSE</dt><dd>가져다 쓰기 전에 이용 조건을 읽습니다. 외부 코드 설치나 계정 연결 없이 수업을 진행합니다.</dd></div>
      </dl>
      <div class="rg-handout"><b>${handouts[day]}</b><div>${link(url,'GitHub에서 보기')}<a href="${file}" download>수정용 파일 받기 ↓</a></div></div>
      <p class="rg-help">받은 .md 파일은 메모장으로 열어 사본에 작성하세요. ${day===8?'흐름도는 GitHub에서 그림으로 보입니다.':'회사 문서는 공개 저장소에 올리지 않습니다.'}</p>
    </div>`;
  }
  window.HC789_GITHUB=(day,{page,unit,esc})=>{
    const entries=projects[day];
    document.addEventListener('click',e=>{
      const button=e.target.closest('.rg-options [data-choice]');
      if(!button)return;
      const panel=button.closest('[data-project]');
      const item=entries[Number(panel.dataset.project)];
      for(const x of button.parentNode.children)x.setAttribute('aria-pressed',String(x===button));
      panel.querySelector('.rg-output').innerHTML=output(item,Number(button.dataset.choice));
    });
    const chapter=unit('github',0,'GitHub 추천','GitHub에서 배우는 '+themes[day],
      '한 가지를 골라 원작을 열어 보세요. 아래 해천 예시는 원작의 아이디어를 가상 견적에 적용해 만든 연습 화면입니다.',[
        page('github-start','처음이라면 이 세 곳만 보세요','GitHub 저장소는 제작자가 설명과 작업 파일을 공개한 공간입니다. 아래 예시를 본 뒤에는 수업에서 쓰던 HC789에서 응용 요청문을 한 개씩 사용합니다.',introduction(day)),
        ...entries.map((item,index)=>page('github-'+(index+1),item.title,item.body,projectPanel(day,item,index,esc)))
      ]);
    chapter.shortcuts=entries.map((item,index)=>({id:'github-'+(index+1),name:item.name}));
    return chapter;
  };
})();
