"use strict";
(function courseApp(){
"use strict";
const root=document.getElementById("main");
const header=document.getElementById("site-head");
const footer=document.getElementById("site-foot");
const dialog=document.getElementById("overlay");
const dialogBody=document.getElementById("overlay-body");
const status=document.getElementById("status");
const publicUrl="https://zeusk302-png.github.io/hc/";
const claude="https://claude.ai/";
const lessons=window.HC_LESSONS||[];
const media=window.HC_MEDIA||{};
const paths={
book:'<path d="M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1zM12 6v14"/>',
screen:'<path d="M3 4h18v13H3zM12 17v4m-5 0h10"/>',
qr:'<path d="M3 3h6v6H3zm12 0h6v6h-6zM3 15h6v6H3zm10-2h3v4h5v4m-8-2v2m7-8h1"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v5m10-5v5M3 11h18"/>',
copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 5V3H4v14h2"/>',
file:'<path d="M5 3h10l4 4v14H5zM14 3v5h5M8 12h8m-8 4h6"/>',
zoom:'<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6m-14-11h6m-3-3v6"/>',
next:'<path d="m9 5 7 7-7 7"/>',prev:'<path d="m15 5-7 7 7 7"/>',
close:'<path d="m5 5 14 14m0-14L5 19"/>',expand:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',
list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h1m-1 6h1m-1 6h1"/>',
link:'<path d="M13 4h7v7m0-7L10 14m0-9H4v15h15v-6"/>',
play:'<path d="m7 3 13 9-13 9z"/>',check:'<path d="m4 12 5 5L20 6"/>',
help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 0 1 6 0c0 2-3 2-3 5m0 3v.1"/>',
layers:'<path d="m12 3 10 5-10 6L2 8zm-9 10 9 5 9-5m-18 4 9 5 9-5"/>',
paper:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 8h8m-8 4h8m-8 4h4"/>',
mouse:'<rect x="6" y="2" width="12" height="20" rx="6"/><path d="M12 3v6"/>'
};
function icon(id){return `<svg class="icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[id]||""}</svg>`;}
function h(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function writeStore(k,v){try{localStorage.setItem(k,String(v));}catch{}}
function pad(n){return String(n).padStart(2,"0");}
function clock(n){return `${pad(Math.floor(n/60))}:${pad(n%60)}`;}
function minutes(t){const [hr,min]=String(t).split(":").map(Number);return hr*60+min;}
const frames=[];
lessons.forEach((unit,ui)=>{
  let time=minutes(unit.start);
  unit.slides.forEach((slide,si)=>{
    const n=frames.length+1;
    const duration=Number(slide.minutes)||(minutes(slide.end)-minutes(slide.start));
    frames.push({n,ui,si,unit,slide,start:clock(time),end:clock(time+duration)});
    time+=duration;
  });
});


let currentMode="home",current=1, oldRoute=null,toastTimer;
function parse(){
  const [name,num]=location.hash.slice(1).replace(/^\//,"").split("/");
  const valid=["learn","ppt","script","speaker","transcript"];
  return {mode:valid.includes(name)?name:"home",n:Math.min(frames.length||1,Math.max(1,Math.trunc(Number(num))||1))};
}
function url(mode,n){return mode==="home"?"#home":`#${mode}/${n}`;}
function go(mode,n){if(n<1||n>frames.length)return; location.hash=url(mode,n);}
function newTab(href,label,cls=""){return `<a class="${cls}" href="${h(href)}" target="_blank" rel="noopener noreferrer">${label}</a>`;}
function getLogo(){return `<img class="brand-logo" src="${h(media.logo?.src||"assets/haechun-logo.png")}" alt="㈜해천">`;}
function heading(){
const nav=[["home","교육 홈"],["learn","따라하기"],["ppt","PPT 모드"],["script","강사 대본"]];
header.innerHTML=`<div class="shell head-inner"><a class="brand" href="#home" aria-label="해천 실무교육 홈">${getLogo()}<span>실무교육</span></a><nav aria-label="교육 메뉴">${nav.map(([key,title])=>`<a ${(currentMode===key||(key==="script"&&currentMode==="transcript"))?'aria-current="page"':""} href="${url(key,1)}">${title}</a>`).join("")}</nav><button class="btn head-qr" data-act="join">${icon("qr")}<span>접속 QR</span></button></div>`;
footer.innerHTML=`<div class="shell foot-inner"><span>㈜해천 건설 실무 AI 교육</span><button class="text-btn" data-act="sources">교육 자료 출처</button></div>`;
}
function home(){
 const first=1;
 return `<section class="hero"><div class="hero-picture" role="img" aria-label="해천 홈페이지에 소개된 해상 작업선"></div><div class="hero-fade"></div><div class="shell hero-inner"><div class="event-tag"><span></span> 해천 임직원 교육</div><h1>건설 실무에 쓰는<br><strong>Claude 첫걸음</strong></h1><p>현장 공지에서 담당자와 기한을 찾습니다.<br>예문은 여기서 복사하고, 실습은 Claude에서 합니다.</p><div class="event-meta"><span>${icon("cal")} 2026년 12월 11일 (금)</span><span>${icon("clock")} 10:00 – 12:00</span></div><div class="action-row"><a class="btn primary" href="#learn/${first}">${icon("book")}따라하기 시작</a><a class="btn light-outline" href="#ppt/1">${icon("screen")}강사용 PPT 모드</a></div></div><a class="photo-caption" href="http://www.haechun.com/" target="_blank" rel="noopener noreferrer">사진 · ㈜해천</a></section>
 <div class="shell home-grid"><section class="agenda"><div class="section-heading"><div><p class="kicker">12월 11일 금요일</p><h2>오늘의 수업</h2></div><span class="duration">${icon("clock")} 120분</span></div>
 <div class="agenda-items">${lessons.map((u,i)=>{const f=frames.find(v=>v.ui===i);return `<a class="agenda-row" href="#learn/${f.n}"><span class="time-range"><b>${h(u.start)}</b><span>${h(u.end)}</span></span><span class="agenda-copy"><strong>${h(u.title)}</strong><small>${h(u.short||"")}</small></span>${icon("next")}</a>`;}).join("")}</div></section>
 <aside class="home-aside"><section class="join-card"><span class="card-icon">${icon("qr")}</span><h2>휴대폰으로 참여</h2><p>기본 카메라로 QR을 비추고<br>화면에 뜨는 주소를 누르세요.</p><button class="qr-mini" data-act="join" aria-label="접속 QR 크게 보기"><img src="assets/join-qr.png" alt="강의실 접속 QR 코드"></button><button class="url-line" data-act="copy-address">zeusk302-png.github.io/hc/ ${icon("copy")}</button></section>
 <section class="help-card"><span class="card-icon">${icon("mouse")}</span><h2>타이핑 없이 따라하기</h2><p>각 실습의 <b>예문 복사</b>를 누른 뒤, Claude 입력창에서 마우스 오른쪽 버튼을 눌러 <b>붙여넣기</b>를 선택하세요.</p><button class="text-btn" data-act="how">복사 방법 보기 ${icon("next")}</button></section></aside></div>`;
}
function picture(key){
 const m=media[key];if(!m?.src)return "";
 return `<figure class="shot"><button class="shot-open" data-media="${h(key)}" aria-label="${h(m.alt||"화면")} 크게 보기"><img src="${h(m.src)}" alt="${h(m.alt)}"><span>${icon("zoom")} 크게 보기</span></button><figcaption>${h(m.caption||m.alt||"")}${m.source?` ${newTab(m.source,"출처","caption-link")}`:""}</figcaption></figure>`;
}
function points(s){return (s.points||[]).length?`<ul class="key-points">${s.points.map(p=>`<li>${h(p)}</li>`).join("")}</ul>`:"";}
function copyBox(s,n){
 if(!s.prompt)return "";
 const isCode=frames[n-1].unit.id==="rules";
 const continuing=n>5;
 const target=isCode?'<span class="paste-dest">열어 둔 데스크톱 앱의 <b>Code</b> 입력창에 붙여넣으세요.</span>':n===1?'<span class="paste-dest">지금은 복사만 연습합니다.</span>':continuing?'<span class="paste-dest">열어 둔 Claude 대화로 돌아가 붙여넣으세요.</span>':newTab(claude,'Claude 열기 '+icon("link"),"btn plain");
 const block=(msg,label,followup=false)=>`<section class="prompt-card"><div class="prompt-label">${icon("copy")} ${label}</div><div class="prompt-content">${h(msg)}</div><div class="action-row"><button class="btn dark" data-copy="${n}" ${followup?'data-followup="true"':""}>${icon("copy")} 예문 복사</button>${target}</div></section>`;
 return block(s.prompt,n===1?"복사 연습":isCode?"데스크톱 Code에 넣을 예문":"Claude에 넣을 예문")+(s.followupPrompt?block(s.followupPrompt,"원문을 다시 요청하면 이 예문 복사",true):"");
}
function links(s){if(!s.link)return "";return `<div class="resource">${newTab(s.link,`${h(s.linkLabel||"공식 페이지 열기")} ${icon("link")}`,"btn plain")}</div>`;}
function jumpSelector(mode){
 return `<label class="jump"><span class="sr">원하는 장면으로 이동</span><select data-jump="${mode}">${lessons.map((u,ui)=>`<optgroup label="${h(u.start+" "+u.title)}">${frames.filter(f=>f.ui===ui).map(f=>`<option value="${f.n}" ${f.n===current?"selected":""}>${f.n}. ${h(f.slide.title)}</option>`).join("")}</optgroup>`).join("")}</select></label>`;
}
function paging(mode){
 const n=current;
 return `<div class="pager"><button class="btn plain" data-step="-1" ${n===1?"disabled":""}>${icon("prev")} 이전</button><span>${pad(n)} <span class="muted">/ ${pad(frames.length)}</span></span>${n===frames.length?`<a class="btn dark" href="#home">교육 홈</a>`:`<button class="btn dark" data-step="1">다음 ${icon("next")}</button>`}</div>`;
}
function sideNav(mode,f){
 return `<aside class="side-nav"><p class="kicker">${mode==="script"?"강사용":"참가자용"}</p><h2>${mode==="script"?"강의 대본":"따라하기 순서"}</h2><div class="side-links">${lessons.map((u,i)=>`<a class="${i===f.ui?"on":""}" href="${url(mode,frames.find(x=>x.ui===i).n)}"><b>${h(u.start)}</b><span>${h(u.title)}</span></a>`).join("")}</div><button class="side-help" data-act="how">${icon("help")} 예문 복사 방법</button></aside>`;
}
function rowInfo(label,body,cls=""){return body?`<section class="note-block ${cls}"><h3>${h(label)}</h3><p>${h(body)}</p></section>`:"";}
function roleNotes(s){
 return rowInfo("강사가 화면에서 할 일",s.show)+rowInfo("그대로 읽는 강의 대본",s.say,"spoken")+rowInfo("참가자가 직접 할 일",s.do)+rowInfo("확인할 결과",s.expected);
}
function extraMedia(n){
 const assigned={1:["paste"],4:["usage"],5:["input"],10:["input"],14:["input"],16:["usage"],17:["permission","changes"],18:["changes"],19:["session"],20:["files"],23:["files"]};
 return (assigned[n]||[]).filter(k=>media[k]);
}
function referenceKey(f){return f.n===9?"privacy":f.unit.id==="break"?null:f.slide.visual;}
function referenceTable(f){
 const r=window.HC_REFERENCE?.[referenceKey(f)];if(!r)return "";
 return '<section class="reference-table"><h3>'+h(r.title)+'</h3>'+(r.intro?'<p>'+h(r.intro)+'</p>':'')+(referenceKey(f)==="tokens"?twoMemos()+tokenDiagram():"")+'<div class="table-scroll"><table><thead><tr>'+r.headers.map(c=>'<th scope="col">'+h(c)+'</th>').join('')+'</tr></thead><tbody>'+r.rows.map(row=>'<tr>'+row.map((c,i)=>i===0?'<th scope="row">'+h(c)+'</th>':'<td>'+h(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'+(r.note?'<p class="reference-note">'+h(r.note)+'</p>':'')+'</section>';
}
function tokenDiagram(){
 return '<figure class="token-diagram"><figcaption>마감일 한 줄을 찾을 때 모델 안에서 일어나는 일</figcaption><ol><li><b>입력</b><span>질문과 공지 원문을 함께 받습니다.</span></li><li><b>토큰화</b><span>텍스트를 작은 조각으로 나누어 표현합니다.</span></li><li><b>생성</b><span>앞의 내용을 참고해 답을 한 조각씩 이어 씁니다.</span></li></ol></figure>';
}
function twoMemos(){
 return '<div class="concept"><p>같은 제출 기한을 전하는 두 가지 글</p><dl><dt>짧은 메모</dt><dd>공무팀 장비 목록 제출 — 12월 11일 오후 4시.</dd><dt>안내 메일</dt><dd>안녕하세요. 장비 반입 일정을 검토할 수 있도록 공무팀에서는 현장별 장비 목록을 취합해 주세요. 제출 기한은 12월 11일 오후 4시입니다.</dd></dl></div>';
}
function guide(f){
 const s=f.slide,script=currentMode==="script";
 return `<div class="shell lesson-layout">${sideNav(currentMode,f)}<article class="lesson-article"><div class="lesson-tools"><span class="kicker">${h(f.unit.title)}</span>${jumpSelector(currentMode)}</div><div class="step-top"><span class="step-pill">${script?"강사 대본":"따라하기"} ${pad(f.n)}</span><span>${icon("clock")}${f.start} – ${f.end}</span></div><h1>${h(s.title)}</h1><p class="lead">${h(s.lead)}</p>
 ${script?roleNotes(s):`${rowInfo("지금 해 보세요",s.do,"now")}${links(s)}`}${picture(s.visual)}${extraMedia(f.n).map(picture).join("")}
 ${script?links(s):""}${copyBox(s,f.n)}${referenceTable(f)}
 ${!script?points(s)+rowInfo("확인할 결과",s.expected):""}
 ${script?'<a class="btn plain" href="#transcript/1">23장 대본 한눈에 보기</a>':""}${paging(currentMode)}</article></div>`;
}
function slideVisual(f){
 const cards={
  privacy:["교육용 장비 신청서","남길 항목","담당 부서, 요청 내용, 제출 기한","가릴 항목","담당자 개인 연락처, 실제 거래처명, 개별 임차 단가"],
  tokens:["처리할 글의 분량","입력","현장 메모 한 줄 또는 입찰 서류 40쪽","출력","마감일 한 줄 또는 부서별 비교표"],
  context:["근거가 바뀌는 순간","원래 공지","구매팀 회신 기한이 적혀 있지 않습니다.","추가 회신","12월 13일 오전 11시까지 임차 가능 여부를 회신합니다."],
  inspection:["현장소장에게 보고할 근거","공정표","금요일 오전 9시 콘크리트 타설 예정","감리 회신","검측 승인 보류, 일정 재협의"],
  quota:["지금 확인할 곳","근거가 부족할 때","공지 원문이나 추가 회신을 제공합니다.","계정 한도에 도달할 때","설정에서 사용량과 초기화 시각을 확인합니다."],
  notice:["교육용 공지","회의","12월 14일 오후 2시, 장비 반입 일정 회의","공무팀 제출","12월 11일 오후 4시까지 현장별 장비 목록 취합"],
  rules:["이번 공지와 팀의 작성 규칙","공지 원문","현장, 일정, 담당처럼 매번 달라지는 사실","CLAUDE.md","담당·할 일·기한·근거 문장을 표로 씁니다."],
  diagnosis:["내 업무 한 건을 고르세요","반복 업무","비드마스타 공고에서 제출 기한을 옮겨 적기","현재 소요 시간","주 3회 × 건당 20분 = 주 60분"]
 };
 if(f.n===1||f.unit.id==="break")return '<div class="slide-join"><img src="assets/join-qr.png" alt="강의실 접속 QR 코드"><div><b>참가자 접속 주소</b><strong>zeusk302-png.github.io/hc/</strong><small>PC에서는 주소로 접속하고 예문을 복사하세요.</small></div></div>';
 const key=referenceKey(f)||f.slide.visual;
 if(key==="tokens")return twoMemos();
 const img=media[key]?key:extraMedia(f.n)[0];

 if(img)return picture(img);
 const c=cards[key];if(!c)return "";
 return '<div class="concept"><p>'+h(c[0])+'</p><dl><dt>'+h(c[1])+'</dt><dd>'+h(c[2])+'</dd><dt>'+h(c[3])+'</dt><dd>'+h(c[4])+'</dd></dl></div>';
}

function presenter(f){
 const s=f.slide;
 const figure=slideVisual(f);

 return `<div class="deck"><div class="deck-bar"><a href="#home" class="deck-brand">${getLogo()}<span>PPT 모드</span></a><div class="deck-tools">${jumpSelector("ppt")}<button class="btn plain" data-act="join">${icon("qr")}<span>접속 QR</span></button><button class="btn plain" data-act="fullscreen">${icon("expand")}<span>전체 화면</span></button></div></div>
 <article class="projector"><div class="proj-meta"><span>${h(f.unit.title)}</span><span>${f.start} – ${f.end}</span></div><h1>${h(s.title)}</h1><p class="proj-lead">${h(s.lead)}</p>
 <div class="proj-grid ${figure?"with-visual":""}"><div>${points(s)}${s.prompt?`<div class="proj-prompt"><b>함께 입력할 예문</b><p>${h(s.prompt)}</p></div>`:""}${links(s)}${!figure&&!s.prompt?rowInfo("참가자 실습",s.do,"now"):""}</div>
 <div class="proj-visual">${figure}</div></div></article>
 <div class="deck-bottom"><button class="btn plain" data-act="speaker">${icon("file")} 강사 노트</button>${paging("ppt")}</div></div>`;
}
function transcript(){
 const body=frames.map(f=>'<article class="reading-scene"><div class="step-top"><span class="step-pill">'+pad(f.n)+'</span><span>'+f.start+' – '+f.end+'</span></div><h2>'+h(f.slide.title)+'</h2>'+roleNotes(f.slide)+copyBox(f.slide,f.n)+'<a href="#ppt/'+f.n+'">이 장면 발표 화면 열기</a></article>').join("");
 return '<div class="shell transcript"><div class="lesson-tools"><span class="kicker">강사용</span><button class="btn plain" data-act="print">대본 인쇄</button></div><h1>10시부터 12시까지 강의 대본</h1><p class="lead">발표 장면별로 읽을 말, 화면 동작, 참가자 입력과 확인 기준을 모았습니다.</p>'+body+'</div>';
}
function speaker(f){
 const s=f.slide;return `<div class="shell speaker"><div class="lesson-tools"><span class="kicker">별도 창 · 발표자 노트</span>${jumpSelector("speaker")}</div><p>${f.start} – ${f.end}　 장면 ${f.n} / ${frames.length}</p><h1>${h(s.title)}</h1>${roleNotes(s)}${copyBox(s,f.n)}${paging("speaker")}<p class="muted">같은 브라우저에 열린 발표 화면과 장면 이동을 맞춥니다.</p></div>`;
}
let channel;
try{channel=new BroadcastChannel("hc-presenter-1211");}catch{}
function notifyStage(){if(!["ppt","speaker"].includes(currentMode))return;const packet={mode:currentMode,n:current};channel?.postMessage(packet);writeStore("hc-stage",JSON.stringify({...packet,at:Date.now()}));}
function sync(data){if(!data||!["ppt","speaker"].includes(currentMode)||data.mode===currentMode||data.n===current)return;go(currentMode,data.n);}
if(channel)channel.onmessage=e=>sync(e.data);
window.addEventListener("storage",e=>{if(e.key==="hc-stage" && e.newValue){try{sync(JSON.parse(e.newValue));}catch{}}});
function render(){
 const r=parse();currentMode=r.mode;current=r.n;
 document.body.dataset.mode=r.mode;
 heading();

 const f=frames[current-1];
 root.innerHTML=r.mode==="home"||!f?home():r.mode==="transcript"?transcript():r.mode==="ppt"?presenter(f):r.mode==="speaker"?speaker(f):guide(f);

 document.title=(f&&r.mode!=="home"?`${f.slide.title} · `:"")+"해천 실무교육";
 if(oldRoute){window.scrollTo(0,0);root.focus({preventScroll:true});}
 oldRoute=r;notifyStage();
}
function toast(s){status.textContent=s;status.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>{status.classList.remove("show");},2600);}
function modal(title,body,klass=""){
 dialog.className=klass;
 dialogBody.innerHTML=`<div class="dialog-top"><h2 id="dialog-title">${h(title)}</h2><button class="btn plain" data-act="close" aria-label="닫기">${icon("close")} 닫기</button></div>${body}`;
 if(!dialog.open)dialog.showModal();
}
async function copy(txt){
 try{await navigator.clipboard.writeText(txt);toast("복사했습니다. Claude 입력창에 붙여넣으세요.");return;}catch{}
 const input=document.createElement("textarea");input.readOnly=true;input.value=txt;input.setAttribute("aria-label","복사할 내용");input.style.position="fixed";input.style.top="0";(dialog.open?dialogBody:document.body).append(input);input.select();
 let ok=false;try{ok=document.execCommand("copy");}catch{} input.remove();
 if(ok){toast("복사했습니다.");return;}
 modal("직접 복사하기",`<p>아래 글을 길게 누르거나, 선택한 뒤 마우스 오른쪽 버튼에서 복사를 누르세요.</p><pre class="manual-copy" tabindex="0">${h(txt)}</pre>`);
 const range=document.createRange();range.selectNodeContents(dialogBody.querySelector(".manual-copy"));const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);
}
const how=`<ol class="how-list"><li><b>예문 복사</b> 버튼을 한 번 누릅니다.</li><li><b>Claude 열기</b>를 누르거나 이미 열어 둔 Claude 앱으로 이동합니다.</li><li>입력창 안에서 마우스 오른쪽 버튼을 눌러 <b>붙여넣기</b>를 선택합니다. 휴대폰은 입력창을 길게 누르세요.</li><li>글이 보이면 <b>보내기</b> 버튼을 누릅니다. 컴퓨터에서는 <kbd>Ctrl</kbd> + <kbd>V</kbd>로도 붙여넣을 수 있습니다.</li></ol>`;
function sources(){const unique=new Map();Object.values(media).forEach(m=>{if(m.source&&!unique.has(m.source))unique.set(m.source,m.sourceLabel||m.caption||"참고 페이지");});return `<p>강의 예문과 업무 진단 기록 예시는 교육용 가상 자료입니다. 화면마다 실제 제품 화면, 공식 안내, 실습 예시를 표시했습니다.</p><ul class="source-list">${[...unique].map(([u,t])=>`<li>${newTab(u,h(t))}</li>`).join("")}<li>${newTab("https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work","Anthropic · 사용량과 대화 길이")}</li><li>${newTab("https://code.claude.com/docs/en/memory","Anthropic · Claude Code의 지침과 메모리")}</li></ul>`;}
document.addEventListener("click",async e=>{
 const el=e.target.closest("[data-act],[data-copy],[data-media],[data-step]");if(!el)return;
 if(el.dataset.copy){const s=frames[Number(el.dataset.copy)-1]?.slide;const msg=el.dataset.followup?s?.followupPrompt:s?.prompt;if(msg)await copy(msg);return;}
 if(el.dataset.media){const m=media[el.dataset.media];modal("화면 크게 보기",`<img class="enlarged" src="${h(m.src)}" alt="${h(m.alt)}"><p>${h(m.caption)} ${m.source?newTab(m.source,"원본 보기"):""}</p>`,"wide-dialog");return;}
 if(el.dataset.step){go(currentMode,current+Number(el.dataset.step));return;}
 switch(el.dataset.act){
 case "print":window.print();break;
 case "close":dialog.close();break;
 case "join":modal("휴대폰으로 강의실 열기",`<div class="join-dialog"><img src="assets/join-qr.png" alt="해천 강의실 접속 QR"><p>기본 카메라로 QR을 비추세요.</p><strong>zeusk302-png.github.io/hc/</strong><button class="btn dark" data-act="copy-address">${icon("copy")} 주소 복사</button></div>`);break;
 case "copy-address":await copy(publicUrl);toast("강의실 주소를 복사했습니다.");break;
 case "how":modal("예문을 Claude에 붙여넣는 방법",how+(media.paste?`<img class="enlarged" src="${h(media.paste.src)}" alt="${h(media.paste.alt)}"><p>${h(media.paste.caption)}</p>`:""));break;
 case "sources":modal("교육 자료 출처",sources());break;
 case "speaker": {const w=window.open(url("speaker",current),"hc-presenter-notes","popup,width=840,height=850");if(w)w.focus();else go("script",current);break;}
 case "fullscreen":try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}catch{toast("브라우저 메뉴의 전체 화면을 이용하세요.");}break;
 }
});
document.addEventListener("change",e=>{if(e.target.dataset.jump)go(e.target.dataset.jump,Number(e.target.value));});
dialog.addEventListener("click",e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close();}});
document.addEventListener("keydown",e=>{
 if(dialog.open||!["ppt","speaker"].includes(currentMode)||e.altKey||e.ctrlKey||e.metaKey||e.target.closest("input,textarea,select,[contenteditable=true]"))return;
 if(e.key==="ArrowRight"||e.key==="PageDown"){e.preventDefault();go(currentMode,current+1);}
 if(e.key==="ArrowLeft"||e.key==="PageUp"){e.preventDefault();go(currentMode,current-1);}
});
window.addEventListener("hashchange",()=>{if(dialog.open)dialog.close();render();});
render();
})();

