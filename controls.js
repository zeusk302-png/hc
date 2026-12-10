(function buildControls() {
  "use strict";

  const documentation = {
    models: "https://platform.claude.com/docs/en/models/overview",
    desktop: "https://code.claude.com/docs/en/desktop#start-a-session",
    effort: "https://code.claude.com/docs/en/model-config#choose-an-effort-level",
    plan: "https://code.claude.com/docs/en/desktop#choose-a-permission-mode"
  };
  const memo = "현장 공지\n12월 14일 오후 2시에 장비 반입 일정 회의를 엽니다. 공무팀은 12월 11일 오후 4시까지 현장별 장비 목록을 취합합니다. 구매팀은 임차 가능 여부를 확인합니다.";
  const reply = "구매팀 추가 회신\n12월 13일 오전 11시까지 임차 가능 여부를 회신하겠습니다.";
  const copyIcon = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 5V3H4v14h2"/></svg>';

  function escape(value) {
    return String(value).replace(/[&<>"']/g, ch => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" })[ch]);
  }

  function copyButton(label, prompt) {
    return `<button class="ctrl-copy" type="button" data-prompt="${escape(prompt)}">${copyIcon}<span>${label}</span></button>`;
  }

  function source(url, label) {
    return `<a class="ctrl-source" href="${url}" target="_blank" rel="noopener noreferrer">${label}<span aria-hidden="true"> ↗</span></a>`;
  }

  const modelExamples = [
    {
      name: "Haiku", korean: "하이쿠", task: "기한 하나 찾기", kind: "extract",
      request: "공무팀의 제출 기한만 한 줄로 알려 줘.",
      output: "12월 11일 오후 4시까지.",
      note: "긴 목록에서 날짜나 담당자처럼 정해진 항목을 빠르게 뽑을 때."
    },
    {
      name: "Sonnet", korean: "소네트", task: "팀별 업무 정리", kind: "organize",
      request: "공지와 회신을 합쳐 공무팀과 구매팀이 할 일을 한 줄씩 정리해 줘.",
      output: "공무팀은 11일 오후 4시까지 장비 목록 취합. 구매팀은 13일 오전 11시까지 임차 가능 여부 회신.",
      note: "여러 정보를 묶어 업무표를 작성하거나 일상적인 보고 초안을 쓸 때."
    },
    {
      name: "Opus", korean: "오퍼스", task: "근거를 대조해 판단", kind: "reconcile",
      request: "구매팀 기한은 어느 문서에서 확정됐는지 추적해 줘. 장비 반입일도 확정됐는지 근거를 들어 구분해 줘.",
      output: "구매팀 기한은 추가 회신에서 확정. 14일 오후 2시는 회의 시각이며, 실제 반입일은 두 문서에서 확인되지 않음.",
      note: "여러 문서의 표현이 엇갈리거나, 확정 사항과 추정을 가려야 할 때."
    }
  ];

  function modelArt(kind) {
    const sheet = '<rect x="37" y="16" width="73" height="81" rx="4" fill="#fffefa" stroke="currentColor" stroke-width="2"/><path d="M49 31h25m-25 11h46m-46 12h38m-38 12h43m-43 12h23" stroke="currentColor" stroke-width="2" opacity=".52"/>';
    const arts = {
      extract: `${sheet}<path d="M49 54h39" stroke="#e8aa59" stroke-width="7"/><circle cx="105" cy="63" r="24" fill="#fff9e9" stroke="currentColor" stroke-width="3"/><path d="m122 80 18 19" stroke="currentColor" stroke-width="8" stroke-linecap="round"/><path d="M92 57h26m-26 10h17" stroke="#cb761e" stroke-width="4"/>`,
      organize: `<rect x="39" y="20" width="90" height="73" rx="4" fill="#f8fff8" stroke="currentColor" stroke-width="2"/><path d="M51 33h46" stroke="currentColor" stroke-width="4"/><rect x="51" y="44" width="98" height="20" rx="3" fill="#a3d9cd" stroke="currentColor" stroke-width="2"/><rect x="51" y="70" width="98" height="20" rx="3" fill="#d2eae2" stroke="currentColor" stroke-width="2"/><path d="M66 44v20m0 6v20m10-36h45m-45 26h35" stroke="currentColor" stroke-width="2"/>`,
      reconcile: `<g fill="#fffefa" stroke="currentColor" stroke-width="2"><rect x="29" y="18" width="55" height="63" rx="4"/><rect x="99" y="29" width="55" height="63" rx="4"/></g><path d="M39 31h33m-33 10h25m-25 11h29m42-9h31m-31 10h26m-26 11h20" stroke="currentColor" stroke-width="2" opacity=".6"/><path d="M43 63h27m41 13h20" stroke="#a277bb" stroke-width="5"/><path d="M56 82v12h32m40 0v7H90" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="89" cy="96" r="11" fill="#efe4f4" stroke="currentColor" stroke-width="2"/><path d="m84 95 4 4 7-8" fill="none" stroke="currentColor" stroke-width="2.5"/>`
    };
    return `<svg viewBox="0 0 182 116" width="182" height="116" aria-hidden="true" class="ctrl-model-art">${arts[kind]}</svg>`;
  }

  function models() {
    const cases = modelExamples.map(item => {
      const full = `${memo}\n\n${reply}\n\n${item.request}`;
      return `<article class="ctrl-model ctrl-${item.kind}"><div class="ctrl-model-plate"><div><span class="ctrl-model-name" lang="en">${item.name}</span><span class="ctrl-model-korean">${item.korean}</span></div>${modelArt(item.kind)}</div><div class="ctrl-model-body"><h3>${item.task}</h3><p>${item.note}</p><blockquote>“${item.request}”</blockquote><p class="ctrl-result"><b>예상 결과</b>${item.output}</p>${copyButton("원문과 요청 복사", full)}</div></article>`;
    }).join("");
    const screenshot = `<figure class="ctrl-capture"><button class="ctrl-model-capture" type="button" data-image="assets/screen-models.webp" data-alt="Claude Code의 실제 모델 메뉴. Opus, Sonnet, Haiku, Fable이 표시되어 있고 현재 Opus가 선택되어 있습니다." aria-label="공식 모델 선택 화면 확대"><img src="assets/screen-models.webp" alt="Opus에 체크 표시가 있는 Claude Code 모델 선택 메뉴" loading="lazy"></button><figcaption>공식 Code 데모에서 모델 이름을 누른 화면</figcaption></figure>`;
    return `<div class="ctrl-wrap"><div class="ctrl-model-intro"><div><p class="ctrl-intro">모델은 요청을 읽고 답을 만드는 AI입니다. 같은 장비 반입 공지와 구매팀 회신도, 필요한 결과에 따라 이렇게 맡길 수 있습니다.</p><p class="ctrl-instruction">Code 입력창 아래에서 <b>모델 이름</b>을 누르세요. 옆에 체크가 붙은 이름이 지금 쓰고 있는 모델입니다.</p></div>${screenshot}</div><div class="ctrl-model-grid">${cases}</div><p class="ctrl-footnote">그림의 Fable은 여러 단계의 어려운 추론을 다루는 모델입니다. 회사 계정에 표시되는 모델과 버전은 달라질 수 있습니다. ${source(documentation.models,"Claude 모델 안내")} ${source("https://claude.com/ko/product/claude-code","공식 화면 데모")}</p></div>`;
  }

  function crop(type) {
    const isPlan = type === "plan";
    const label = isPlan ? "실제 Code 화면에서 Plan mode의 위치" : "실제 Code 입력창 아래에 표시된 Opus 모델 이름과 Extra high effort";
    return `<figure class="ctrl-capture"><button class="ctrl-crop ctrl-crop-${type}" type="button" data-image="assets/screen-permission.webp" data-alt="${label}" aria-label="${label} 확대"><img src="assets/screen-permission.webp" loading="lazy" alt="${label}"><i class="ctrl-mark" aria-hidden="true"></i></button><figcaption>${isPlan?"공식 Code 데모의 모드 선택 메뉴. 가운데 Plan mode를 선택합니다.":"공식 Code 데모의 입력창 아래. Opus는 모델 이름, Extra high는 이 작업에 설정된 검토 강도입니다."}</figcaption></figure>`;
  }

  function effort() {
    const levels = [
      ["Low","빠르게 추출","“공무팀 제출 마감만 뽑아 줘.”","원문에서 시각 한 곳을 찾습니다."],
      ["Medium","일상적인 정리","“공지와 회신을 담당별 업무표로 묶어 줘.”","두 문서에서 같은 팀의 정보를 연결합니다."],
      ["High","빠진 근거까지 확인","“회의일을 반입일로 잘못 읽은 곳이 있는지 근거와 대조해 줘.”","표현을 문장별로 대조하고 미확정 항목을 점검합니다."]
    ];
    const rows = levels.map((level,i)=>`<li class="ctrl-level"><div class="ctrl-level-tag"><span class="ctrl-ticks" aria-hidden="true">${[0,1,2].map(t=>`<i class="${t<=i?"ctrl-lit":""}"></i>`).join("")}</span><b lang="en">${level[0]}</b></div><div class="ctrl-level-case"><h3>${level[1]}</h3><p>${level[2]}</p></div><span class="ctrl-level-out">${level[3]}</span></li>`).join("");
    return `<div class="ctrl-wrap"><div class="ctrl-effort-intro"><div><p class="ctrl-intro">Effort(검토 강도)는 같은 모델이 한 요청을 얼마나 깊이 검토할지 조절하는 설정입니다. 높이면 어려운 비교에 도움이 될 수 있고, 처리 시간과 사용량도 늘어날 수 있습니다.</p><p class="ctrl-instruction">Code 입력창 아래 모델 메뉴를 열어 <b>Effort</b>를 찾으세요. 현재 강도가 모델 이름 옆에 따로 표시되는 화면도 있습니다.</p></div>${crop("effort")}</div><ul class="ctrl-levels">${rows}</ul><p class="ctrl-footnote">수업에서 써 볼 세 단계의 예입니다. 선택 가능한 단계는 모델과 조직 설정에 따라 달라집니다. 어느 단계든 보고서에 옮길 날짜와 금액은 사람이 원문과 맞춰 봅니다. ${source(documentation.effort,"Effort 공식 안내")}</p></div>`;
  }

  function plan() {
    const planPrompt = `${memo}\n\n${reply}\n\n이 두 자료로 장비 반입 업무표를 만들 계획을 보여 줘. 필요한 열, 빈 기한 처리 방식, 원문과 대조할 항목을 알려 줘. 지금은 파일을 만들지 말고 내 확인을 기다려 줘.`;
    return `<div class="ctrl-wrap"><p class="ctrl-intro">파일을 만들기 전에 담당 부서와 기한을 어떤 기준으로 정리할지 먼저 합의하고 싶다면, Code에서 <b>Plan mode(계획 모드)</b>를 선택하세요.</p><div class="ctrl-plan-grid"><div>${crop("plan")}</div><ol class="ctrl-plan-path"><li><span class="ctrl-step">1</span><div><h3>계획안 읽기</h3><p>Claude가 자료를 살펴보고 정리 순서를 제안합니다. 입력창 아래 모드 메뉴에서 Plan을 고른 뒤 예문을 보냅니다.</p>${copyButton("계획을 부탁하는 예문 복사",planPrompt)}</div></li><li><span class="ctrl-step">2</span><div><h3>빠진 기준 짚기</h3><p>계획에 회의 시각과 제출 기한을 나누는 항목이 있나요? 빠졌다면 “회의 시각은 표 아래에 따로 써 줘”라고 고칩니다.</p></div></li><li><span class="ctrl-step">3</span><div><h3>승인하고 결과 확인</h3><p>계획이 맞으면 승인해 실행 단계로 넘어갑니다. 변경을 직접 검토하는 모드를 선택한 경우 파일명과 변경 내용도 확인해 승인합니다.</p></div></li></ol></div><p class="ctrl-footnote">일반 수동 모드에서는 파일 편집이나 명령 실행을 제안할 때 권한을 확인합니다. Plan 모드는 작업에 앞서 접근 방법을 검토할 때 씁니다. ${source(documentation.plan,"Code 권한 모드 안내")}</p></div>`;
  }

  window.HC_CONTROLS = {models, effort, plan};
})();
