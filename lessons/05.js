// 5회차도 4회차와 같은 guide.js, deck.js, app.js에서 읽는다.
(() => {
'use strict';
if(Number(new URLSearchParams(location.search).get('day'))!==5)return;
const {name,site,file,evidence,scores,flow,prompt1,prompt2,prompt3}=window.HC5_SOURCE;
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=i=>String(i).padStart(2,'0');
const arrow='<svg class="g-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6"/></svg>';
const refs=(items)=>`<div class="b5-refs">${items.map(([text,url])=>`<a href="${esc(url)}" target="_blank" rel="noreferrer">${esc(text)} ↗</a>`).join('')}</div>`;
const pic=(file,caption,w,h)=>`<figure class="b5-shot"><img src="assets/${file}" width="${w}" height="${h}" alt="${esc(caption)}"><figcaption>${esc(caption)}</figcaption></figure>`;
const plate=(label,html,note='')=>`<figure class="ep-example b5-plate"><figcaption>${label}</figcaption>${html}${note?`<p class="ep-note">${note}</p>`:''}</figure>`;
const rows=items=>`<dl class="b5-lines">${items.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
const table=(head,arr)=>`<table class="b5-grid"><thead><tr>${head.map(v=>`<th scope="col">${v}</th>`).join('')}</tr></thead><tbody>${arr.map(r=>'<tr>'+r.map((v,i)=>i?`<td>${v}</td>`:`<th scope="row">${v}</th>`).join('')+'</tr>').join('')}</tbody></table>`;
const visual={};
const page=(id,title,body,html)=>{visual[id]=html;return {id,title,body,visual:id}};
const unit=(id,min,label,title,lead,pages)=>({id,min,label,short:label,title,lead,pages});
const ask=s=>`<p class="b5-request"><b>Claude Code에 이렇게 말해 보세요</b>“${esc(s)}”</p>`;
const sourceLinks=refs([['나라장터 공고',site],['공고문 PDF',file(4)],['과업지시서 한글 파일',file(2)],['등록 일정','https://bid24.kr/b/R26BK01917038']]);
const companyLinks=refs([['3회차 회사정보 원문','assets/real3/company.txt'],['수행실적','http://www.haechun.com/pages/performance.php'],['주요 장비','http://www.haechun.com/pages/equipment.php']]);

const art=window.HC5_ART;
const cover=plate('해상풍력 해저케이블 연결 <small>공고 과업 개념도</small>',art.sea+
 '<span class="hc5-notice">고정식 GIS 플랫폼 사양설계</span>',
 '한국조선해양기자재연구원　·　5,700만 원　·　계약 후 3개월');
const diagram=art.half(art.compare,'과업지시서 1장 4항을 그린 수업용 개념도입니다. 노란 선을 따라가세요.');
const opening=unit('notices',10,'실제 입찰 공고','이 공고에 어떤 경험을 쓸까요?','먼저 평가위원이 읽을 한 문장을 정합니다. 회사 소개 자료와 공고문에서 각각 근거를 찾아봅니다.',[
 page('brief-fact','“해상풍력 설계를 해 봤습니까?”','제주 파력시험장의 공사 기록으로 어디까지 답할 수 있을까요?',
 plate('같은 실적을 두고 쓴 두 문장',`<div class="b5-before"><b>근거를 넘은 문장</b>부유식 해상풍력 설계 실적을 보유했습니다.</div><div class="b5-after"><b>공개 실적에서 확인한 문장</b>2019년 7월 제주 파력시험장에서 다이나믹 해저케이블 공사를 수행했습니다.</div>`,'설계도 맡았다면 계약서에 적힌 업무 범위를 확인하세요.')+companyLinks),
 page('bid-name','발주처가 맡기는 일은 사양설계입니다','어떤 케이블을 고를지, 그 선택을 어떻게 검증할지 설명합니다.',
 plate('나라장터 용역 재공고',`<p class="b5-subject">${name}</p>`+rows([['공고번호','R26BK01917038-000'],['발주기관','(재)한국조선해양기자재연구원'],['과업 기간','계약 체결 후 3개월']]),'2026년 12월 23일 원문 확인. 수업에서는 제안서를 연습하며 실제 입찰 신청은 하지 않습니다.')+sourceLinks),
 page('deadline','마감일을 달력에 두 번 적습니다','12월 29일 18시까지 참가자격을 등록합니다. 30일 오전 10시까지 제안서와 가격입찰을 모두 제출해야 합니다.',
 pic('brief/sources/gis.webp','공고문 2쪽　위쪽의 사업금액과 아래쪽의 접수 시작·마감 시각을 구분합니다.',1850,988)),
 page('two-lines','어느 발전기가 어디로 연결될까요?','위쪽 선은 바다에서, 아래쪽 선은 육지에서 끝납니다. GIS는 전기 회로를 연결하거나 끊는 가스절연개폐장치입니다.',diagram)
]);
const casePages=window.HC5_CASES.map(({title,body,ask:question,html},i)=>{
 return page('case-'+(i+1),pad(i+1)+'　'+title,body,html+ask(question));
});
const gallery=unit('gallery',20,'업무 활용 예시 10가지','말 한마디로 달라지는 업무 자료','가상의 솔빛항에서 생긴 열 가지 일입니다. 그림을 보고 현장 담당자가 다음에 무엇을 할지 짚어 보세요.',casePages);
const step=(n,label,body,request,full,done,help)=>page('try-'+n,'실습 '+n+'　'+label,body,
 `<section class="copy-panel b5-copy"><div><strong>Claude Code에 보내기　${n} / 3</strong><button type="button" data-prompt="${esc(full)}">요청문 복사</button></div><pre>${esc(request)}</pre></section>
 <p class="practice-direction"><b>완료 기준</b>　${done}</p><p class="b5-help">${help}</p>`);
const setup=unit('practice',20,'실습 1 · 공고와 회사 자료','공고와 해천의 기록을 맞춰 봅니다','3회차에 만든 ‘오늘공고’ 폴더와 입찰 조회 스킬을 이어 씁니다. 폴더가 없어도 요청문에 들어 있는 공개 자료로 진행할 수 있습니다.',[
 page('open-folder','Claude Code에서 ‘오늘공고’를 엽니다','Claude의 Code 화면에서 입력칸 아래 폴더 이름을 누릅니다. 메뉴 맨 아래의 ‘폴더 열기’를 고른 뒤 바탕화면의 ‘오늘공고’를 선택하세요.',
 pic('real3/today/folder-open.png','① 메뉴 맨 아래에서 ‘폴더 열기’를 선택합니다.',369,142)+pic('real3/today/code-ready.png','② 입력칸 아래에 ‘오늘공고’와 ‘로컬’이 보이면 준비가 됐습니다.',724,201)),
 page('where-to-paste','복사한 문장이 들어가는 자리는 ②입니다','교재에서 ‘요청문 복사’를 누른 뒤 Claude Code 창으로 돌아갑니다. ② 안쪽을 한 번 누르고 Ctrl 키를 누른 채 V를 누르세요. 긴 문장이 들어오면 Enter를 한 번만 누릅니다.',
 pic('ui-input.webp','①은 파일 첨부입니다. 이번에는 ②에 붙여넣고 ③이나 Enter로 보냅니다.',1240,344)+pic('ui-paste.webp','키보드가 불편하면 입력칸에서 마우스 오른쪽을 누르고 붙여넣기를 고릅니다.',1240,609)),
 step(1,'공고에 맞는 해천 실적 찾기','회사정보.md에 있는 과거 실적과 이번에 설계할 일을 구분합니다. 요청문을 복사하면 공고 요약, 원문 주소, 해천 공개 자료가 포함됩니다.',
 '지난번 입찰 조회 스킬로 R26BK01917038-000의 정정과 취소 여부를 확인해 주세요. 공고의 요구, 관련 실적, 발표에서 할 말, 추가 증빙을 표로 정리해 주세요. 아직 PPT는 만들지 마세요.',prompt1,
 '제주 파력시험장 실적 옆에 설계 범위를 확인할 증빙이 보입니다.','조회에 실패하면 12월 23일 확인본으로 연습합니다. 조회 실패와 공고 마감은 구분하세요.'),
 page('first-reply','답변에서 이 두 줄을 찾아보세요','왼쪽은 해천이 한 일, 가운데는 제안할 일, 오른쪽은 확인할 서류입니다.',
 plate('실습 1에서 받을 표의 예',table(['해천 기록','이번 과업에 쓸 내용','추가 증빙'],[['제주 파력시험장','케이블 접속부의 현장 제약을 검토','상세설계 업무가 포함된 계약서'],['서고창 154kV 외부망','해상과 육상 접속부의 시공 조건을 비교','직접 담당한 범위와 실적증명서']]),'“입찰 가능”이라고 답했다면 상세설계 자격을 입증하는 서류 이름과 해당 조항을 다시 묻습니다.'))
]);
const points=plate('기술평가 총 100점',`<div class="b5-rank">${scores.map(([title,n])=>`<div><b>${title}</b><span><i style="width:${n*2.5}%"></i></span><strong>${n}점</strong></div>`).join('')}</div>`,'기술적격 기준은 85점입니다. 공고문 5쪽에 따르면 적격자 중 예정가격 이하 최저가로 낙찰자를 정합니다.');

const illustratedRecords=[
 ['제주에서 맡은 일은 어디까지였나요?',art.sea,'이번 과업 개념도 · 부유식 발전기 쪽 연결','제주 공사에서 겪은 접속부 점검 경험을 설명합니다. 상세설계 이력은 계약서에서 확인합니다.'],
 ['154kV와 66kV가 함께 나오는 이유',art.land,'이번 과업 개념도 · 해저와 육상 전압 구분','서고창은 과거 건설 실적입니다. 이번 과업의 66kV는 해저케이블, 154kV는 영덕변전소 쪽입니다.'],
 ['정비할 때 어떤 기록이 필요했나요?',art.cable,'정비 예시 · 점검할 위치 표시','접속부 위치와 도면 번호, 마지막 변경일을 인계표에 남기는 방법을 제안합니다.'],
 ['케이블을 놓는 배에서 뭘 확인할까요?',null,'포설 작업 수업용 개념도','장비 사양서에서 케이블을 다룰 수 있는 범위를 찾습니다. 실제 장비 투입 여부는 별도 확인합니다.']
];
const evidencePages=evidence.map(([,record],i)=>{
 const [title,picture,label,note]=illustratedRecords[i];
 return page('record-'+(i+1),title,'해천 기록　'+record,
   plate(label,picture||'<img class="hc5-drawing" src="assets/brief/show/cable.jpg" alt="포설선에서 바다로 케이블을 내리는 모습">',note));
});
const analysis=unit('evidence',30,'해천 실적과 평가표','평가표에 답하는 순서로 정리합니다','평가표를 옆에 두고 사실, 제안, 증빙이 필요한 내용을 분리합니다. 장비·실적·매출은 각각 쓰이는 자리가 다릅니다.',[
 page('weight','가장 오래 설명할 부분은 어디일까요?','회사 현황과 실적은 10점입니다. 수행 능력과 계획에는 그 네 배인 40점이 걸려 있습니다. 발표 20분 중 8분을 방법과 검증에 쓰는 이유입니다.',points),
 ...evidencePages,

 page('finance','804억 원을 유사 실적으로 쓸 수 있나요?','그래프는 회사 전체 매출입니다. 유사사업은 증빙을 갖춘 계약에서 인정받은 자사 지분만 계산합니다.',
 plate('3회차 회사정보 6절 · 사람인과 인크루트 공개값',art.sales,'자본금은 각 연도의 결산서를 확인한 뒤 적습니다.')+companyLinks),
 page('zero','실적증명서가 없으면 몇 점일까요?','신용평가등급과 유사 실적은 각각 5점입니다. 아무리 큰 공사를 수행했어도 실적을 제출하지 않거나 증빙할 수 없으면 해당 항목은 0점입니다.',
 plate('5,700만 원을 기준으로 계산한 예',table(['인정 실적 비율','인정 실적 금액','배점'],[['300% 이상','1억 7,100만 원 이상','5점'],['200% 이상 300% 미만','1억 1,400만 원 이상 1억 7,100만 원 미만','4점'],['100% 이상 200% 미만','5,700만 원 이상 1억 1,400만 원 미만','3점'],['100% 미만','기준 미만의 인정 실적','2점'],['증빙 불가','실적 미제출 포함','0점']]),'과업지시서 3장 평가표로 계산한 구간입니다. 해천이 받은 점수는 아닙니다.')),

 page('scope','사업 이해 30점은 어디에서 나올까요?','연결과 분리가 쉬워야 하는 이유가 15점, 설계 범위를 빠짐없이 반영하는 일이 15점입니다.',
 art.half(art.compare,'발전기는 모두 22MW급입니다. 위쪽은 수심 약 50m의 플랫폼, 아래쪽은 육상 진입부의 수평방향시추(HDD) 회선까지 살펴봅니다.')),
 page('methods','케이블을 고른 근거가 있나요?','설계 방법과 기술적 타당성은 20점입니다. 후보들을 같은 조건에서 비교하고 선정 근거를 남깁니다.',
 plate('케이블 선정 예시',art.cable+
 rows([['기초 자료','터빈 위치와 해저면 토양 정보'],['비교할 값','길이, 무게, 도체 단면적, 허용전류'],['남길 기록','사양 선정표와 검토 의견, 보완 결과']]))),
 page('timeline','두 보고서의 숫자가 다르면요?','국문과 영문 보고서를 원자료와 대조합니다. 두 문서에서 고친 숫자와 단위를 인계표에 남깁니다.',
 plate('계약 후 3개월 · 보고 일정 제안',
 '<div class="hc5-week"><span><b>1개월 차</b>누락 자료 협의<small>자료 수령표</small></span><span><b>2개월 차</b>설계안 비교<small>검토 의견서</small></span><span><b>3개월 차</b>국·영문 대조<small>보완·인계표</small></span></div>',
 '자료가 늦어지면 영향을 받는 작업과 대체 일정을 발주처와 협의합니다.')),
 page('submission','전송 버튼을 누르면 제출이 끝날까요?','공고문에는 전자 제출과 별도로 발표용 제안서 6부를 마감일까지 직접 또는 등기로 내라고 적혀 있습니다. 과업지시서와 함께 발주처에 확인합니다.',
 pic('brief/sources/submit.webp','공고문 3~5쪽 발췌　동영상 금지, 인쇄본 제출과 서면평가 가능성을 함께 확인합니다.',1850,1077)),
 page('eligibility','제안서를 쓰기 전에 회사에 물어볼 세 가지','공동계약은 허용되지 않습니다. 해천의 상세설계 자격은 확인이 필요합니다.',
 plate('담당자에게 전달할 확인 메모',rows([['기술 담당','해상풍력 설비 또는 구조물의 상세설계를 맡은 계약과 기술자 증빙이 있습니까?'],['재무 담당','최근 3년 재무제표와 유효한 신용평가등급확인서를 받을 수 있습니까?'],['발주처','서식 3에 적힌 ‘전국단위 사업체 조사’ 문구와 관련해 이번에 인정하는 실적 범위는 어디까지입니까?']]),'확인 전에는 “입찰 가능”이나 “자격 미달”로 확정하지 않습니다.'))
]);
const pause=unit('break',10,'휴식','휴식','',[{deckOnly:true,title:'휴식',pauseTitle:'15시 30분에 다시 시작합니다',pauseBody:'실습 1의 표가 있는 대화는 그대로 두세요. 다음 시간에는 공개된 발표자료의 표현 방식을 골라 봅니다.'}]);

const recommendations=unit('tools',20,'무료 스킬과 결과물 10가지','어떤 그림으로 보여 줄까요?','그림은 제작자가 공개한 결과물입니다. 따옴표 안은 수업용 예문입니다. 스킬을 미리 등록한 Claude Code에서 이름과 함께 말해 보세요.',[
 page('plugin','공고와 실적을 PPT로 만들려면','스킬은 Claude에게 알려 둔 일하는 순서입니다. 문서 작업 플러그인에는 PDF, 엑셀, 워드, PPT 스킬이 들어 있습니다.',
 plate('Claude Code · 문서 작업 플러그인',art.documents,'오늘은 설치 없이 예시를 봅니다. 무료 스킬도 준비할 프로그램이 있을 수 있고, Claude 이용료는 별도입니다.')+ask('PPTX 스킬로 공고와 해천 실적을 묶어 줘. 표와 글자를 고칠 수 있는 발표자료 20장으로 만들어 줘.')+refs([['Anthropic · 문서 작업 플러그인','https://github.com/anthropics/skills#try-in-claude-code-claudeai-and-the-api']])),
 page('github','GitHub에서 스킬을 찾는 법','검색칸에 스킬 이름을 넣고 왼쪽 위 제작자 이름을 확인합니다. 아래 설명서에서 결과 그림을, 오른쪽에서 이용 조건을 찾으세요.',
 pic('brief/show/github.png','제작자 zarazhangrui　/　스킬 frontend-slides　/　이용 조건 MIT',1280,720)+refs([['GitHub 검색 예시','https://github.com/search?q=frontend-slides&type=repositories'],['결과물 출처와 이용 조건','assets/brief/reference/credits.html']])),
 ...window.HC5_TOOLS.map(({title,body,html},i)=>page('tool-'+(i+1),pad(i+1)+'　'+title,body,html))
]);
const creation=unit('create',35,'실습 2 · 제안 발표 PPT','20분 발표를 한 편 만듭니다','공고가 예상한 시간은 발표 20분과 질의 10분입니다. 수업용으로 표지 포함 본편 20장을 잡았습니다. 발주처가 지정한 장수는 아니며 실제 발표 시간은 추후 통보됩니다.',[
 page('outline','수행 방법 여섯 장에 8분을 씁니다','기술평가 100점 중 수행 능력과 계획이 40점입니다. 20분의 40%인 8분을 여기 씁니다.',
 plate('수업용 발표 시간표', '<div class="hc5-datebar" aria-hidden="true">'+flow.map(([,t,m])=>'<i style="flex:'+parseInt(m,10)+'"></i>').join('')+'</div>'+table(['본편','설명할 내용','시간'],flow.map(([r,t,m])=>[r+'장',t,m])),'본편 합계 20분. 약어표와 예상 질문은 별첨으로 빼고 질의 시간에 참고합니다.')),
 step(2,'편집할 수 있는 PPT 만들기','실습 1과 같은 대화에서 요청합니다. 공고와 회사 정보, 본편 20장 구성, 별첨과 검토 기준이 함께 복사됩니다. 새 대화에서도 이 자료를 쓸 수 있습니다.',
 '기술평가위원이 읽을 20분짜리 제안 발표를 만들어 주세요. 해천의 제주·서고창 실적을 과업과 연결하고 두 전력 경로를 그림으로 보여 주세요. 편집 가능한 PPTX로 저장하고 위치를 알려 주세요.',prompt2,
 'GIS_제안발표_초안.pptx의 실제 저장 경로와 미리보기가 나옵니다.','복사한 뒤 Claude Code 입력칸에 Ctrl + V, Enter 순으로 보냅니다. 만드는 동안 구성표와 원문을 대조합니다.'),
 ...[[0,5,'첫 다섯 장에 무엇을 증명할까요?','회사명은 표지에만 씁니다. 본문은 ‘본 제안사’로 바꾸고 인용 출처를 남깁니다.'],
 [5,10,'6~10장에 두 연결 경로가 보이나요?','두 경로의 도착점과 6기에 이미 포함된 확장용 2기를 짚습니다.'],
 [10,16,'11~16장은 검토하는 방법을 설명합니다','입력 자료, 비교 후보, 검토 기록 순으로 봅니다. 허용전류는 근거가 있어야 적습니다.'],
 [16,20,'마지막 네 장에서 인계까지 설명합니다','지연 시 협의할 곳과 국문·영문 보고서의 숫자를 대조하는 방법을 적습니다.']].map(([a,b,t,desc])=>page('plan-'+(a+1),t,desc,plate('제작 요청에 포함된 구성　/　'+(a+1)+'~'+b+'장',art.outline(a,b)))),
 page('saved','“다 만들었습니다”라는 답이 왔나요?','Windows 키와 E를 함께 누르세요. 탐색기에서 방금 만든 파일의 이름과 수정 시각을 확인합니다.',
 plate('작업 폴더에서 찾을 두 가지',rows([['초안 파일','GIS_제안발표_초안.pptx'],['검토 메모','증빙이 필요한 숫자, 담당 역할, 상세 출처를 따로 정리한 기록']]),'미리보기가 빠졌다면 다시 요청하세요.')+ask('저장 위치와 파일 크기를 알려 줘. 표지, 연결 경로, 마지막 장을 보여 줘.'))
]);

const compare=unit('compare',20,'AI 초안 수정 전후 10쌍','한 장씩 어떻게 고칠까요?','수정 전은 일부러 오류를 넣은 수업용 예시입니다. 잘못된 숫자, 말뿐인 약속, 읽기 힘든 그림이 어떻게 달라졌는지 보세요.',
 window.HC5_EDITS.map(({title,body,html,ask:q},i)=>page('edit-'+(i+1),pad(i+1)+'　'+title,body,html+ask(q))));
const finalCheck=unit('revise',15,'실습 3 · 심사 질문과 수정','평가위원의 질문으로 고쳐 봅니다','발표할 때 답을 못 하는 장을 먼저 고칩니다. 같은 대화에서 수정본을 만들고 초안과 나란히 확인합니다.',[
 page('judges','평가위원이 근거를 물으면 어디를 펼칠까요?','확인한 사실부터 답합니다. 모르는 부분은 어떤 자료에서 확인할지 말합니다.',
 plate('예상 질문과 답변 연습',rows([['실적','“설계도 맡았나요?”　공개 실적에서는 시공을 확인했습니다. 설계 범위는 계약서와 증명서를 대조해야 합니다.'],['설계 범위','“확장하면 8기인가요?”　과업지시서의 6기에는 이미 확장용 2기가 포함됩니다.'],['품질','“영문본의 수치가 다르면요?”　원자료와 대조한 뒤 두 보고서의 정정 이력을 함께 남기겠습니다.']]))),
 step(3,'근거가 약한 장을 찾아 수정하기','실습 2의 초안이 있는 대화에서 요청합니다. 평가위원 질문 세 가지와 자료의 출처를 대조한 뒤, 원본을 유지한 채 별도 파일에 고칩니다.',
 '제주 파력시험장 실적, 발전기 수, 자료가 지연될 때의 대책을 각각 검토해 주세요. 수정 전후 문장과 장 번호를 보여 주고 수정본을 따로 저장해 주세요.',
 prompt3,
 'GIS_제안발표_수정본.pptx와 초안이 함께 있습니다.','표가 잘리면 “그 장의 문장을 줄이고 표 안의 숫자와 단위가 보이게 배치해 줘”라고 요청하세요.'),
 page('finish','제출 전 세 곳을 직접 짚어 보세요','서면평가를 가정해 보세요. 발표자의 설명 없이 인쇄본만 보고도 이 세 가지가 보이나요?',
 plate('옆 사람과 서로 확인할 내용',rows([['표지와 목차','정식 과업명이 맞고 회사명은 표지에만 있나요? 목차에 적힌 쪽수와 실제 번호가 맞나요?'],['실적과 경로','해천의 실제 경험과 제안할 일이 구분되나요? 두 노선과 발전기 수가 맞나요?'],['검증과 인계','국문·영문 보고서에서 무엇을 대조하나요? 약어표와 인용 출처가 보이나요?']]),'30초 발표　이번 과업에 도움이 되는 경험 하나와 더 확인할 증빙 하나를 설명하세요.'))
]);
const units=[opening,gallery,setup,analysis,pause,recommendations,creation,compare,finalCheck];
const minutes=units.reduce((total,u)=>total+u.min,0);
const duration='총 '+minutes+'분 · 휴식 10분 포함';
let t=14*60;
const clock=m=>Math.floor(m/60)+':'+pad(m%60);
for(const u of units){u.time=clock(t)+'–'+clock(t+=u.min)}
const lesson={
 title:'입찰 공고로 만드는 제안 발표',
 subtitle:'Claude Code로 해천의 시공 기록을 해상풍력 설계 공고에 맞춰 20분 발표용 PPT로 만듭니다.',
 question:'제주 파력시험장 공사 경험을 이번 해상풍력 설계 제안에 어떻게 담을까요?',
 systems:'Claude Code · 입찰과 PPT',
 visual(id){
   if(id==='agenda')return '<ol class="d-agenda">'+units.map(u=>`<li><a href="#ppt/${window.HC_DECK.firstFor(u.id)}"><b>${u.label}</b><span>${u.min}분 ${arrow}</span></a></li>`).join('')+'</ol>';
   return '<div class="b5-result">'+visual[id]+'</div>';
 },
 cover(exhibit,qr){
   return `<article class="pd-cover series-cover"><div class="pd-cover-copy"><p class="session-date">5회 / ${lesson.systems}</p><h1>${lesson.title}</h1><p>${lesson.question}</p><div class="pd-cover-actions"><a class="pd-solid" href="#ppt/2">발표 목차 ${arrow}</a><button type="button" data-qr>${qr}참가자 교재 QR</button></div></div>${exhibit}</article>`;
 },
 prepare(){
   document.body.classList.add('series-day','workshop2','applied','expense-course','hc5');
   window.HC_SESSION={day:5,lesson,exhibit:cover};
   window.HC_PRACTICE={};
   window.HC_COURSE=[{id:'agenda',label:'수업 순서',pages:[{deckOnly:true,title:'오늘의 수업',body:'12월 24일 목요일　14:00–17:00\n'+duration+'\n\n'+lesson.subtitle,visual:'agenda'}]},...units];
   document.title='5회 · '+lesson.title+' | 해천 임직원 교육';
   $('meta[name="description"]').content=lesson.subtitle;
   $('.brand span').textContent='5회차 교재';
   $('.session-date').textContent='5회 / '+lesson.systems;
   $('#guide-heading').textContent=lesson.title;
   $('.hero-standfirst').textContent=lesson.subtitle;
   $('.hero-map').outerHTML=cover;
   $('.hero-actions').innerHTML=`<a class="guide-action primary" href="#notices">공고 읽기 ${arrow}</a><a class="quiet-action" href="#gallery">업무 예시 10가지 ${arrow}</a><a class="quiet-action" href="#tools">무료 스킬 10가지 ${arrow}</a>`;
   $('.nav-material').textContent='실습 예문';
   $('.nav-material').href='#practice';
   $('#contents-title').textContent='수업 순서';
   $('#contents .section-heading').insertAdjacentHTML('beforeend','<p>12월 24일 목요일　14:00–17:00<br>'+duration+'</p>');
   $('#instructor').hidden=true;
   $('.guide-foot p span').textContent='5회 · '+lesson.title;
   $('.guide-foot nav').insertAdjacentHTML('afterbegin','<a href="?day=6">6회 직무별 비서 →</a>');
 },
 decorate(chapters){
   const links=document.querySelectorAll('#contents-links li a');
   $('#contents-links').style.setProperty('--ep-count',Math.ceil(chapters.length/2));
   chapters.forEach((u,i)=>{
     document.getElementById(u.id).querySelector('h2').insertAdjacentHTML('afterbegin',`<span class="chapter-no">${u.time}　/　${u.min}분</span> `);
     links[i].insertAdjacentHTML('beforeend',`<small>${u.min}분 ${arrow}</small>`);
   });
   $('#compare .chapter-reading').insertAdjacentHTML('afterbegin',`<div class="hc5-compare-sample">
     <p>같은 호텔을 소개한 두 화면입니다. 어디서 바다가 먼저 보이나요?</p>
     <figure class="hc5-tool"><div class="hc5-preview hc5-duo"><img src="assets/brief/reference/impeccable-before.webp" alt="수정 전, 작은 그림을 글 옆에 배치한 호텔 소개"><img src="assets/brief/reference/impeccable-after.webp" alt="수정 후, 바다 전경 위에 커다란 제목을 붙인 호텔 소개"></div>
     <figcaption><a href="https://github.com/pbakaus/impeccable#readme" target="_blank" rel="noreferrer">Impeccable 공개 비교 ↗</a><span>삽화로 소개한 모습과 바다 풍경을 강조한 모습</span></figcaption></figure>
   </div>`);
   document.querySelectorAll('#guide .b5-copy').forEach(box=>{
     box.insertAdjacentHTML('afterend',pic('ui-input.webp','요청문 복사 → Claude Code의 ② 입력칸 클릭 → Ctrl + V → ③ 또는 Enter',1240,344));
   });
   $('#contents').insertAdjacentHTML('beforeend',`<nav class="ep-steps" aria-label="필수 실습 바로가기"><strong>실습 번호로 찾아가기</strong><div><a href="#try-1"><b>1</b>공고와 해천 자료</a><a href="#try-2"><b>2</b>제안 발표 PPT</a><a href="#try-3"><b>3</b>심사 질문과 수정</a></div><p>번호에 맞는 문장을 Claude Code에 한 번씩 보냅니다. 처음 오신 분은 1번 앞에 있는 폴더와 입력칸 사진부터 따라오세요.</p></nav>`);
   $('#evidence').insertAdjacentHTML('afterend','<aside class="d-intermission" id="break"><div class="g-wrap"><strong>10분 휴식</strong><span>15시 30분에 다시 시작합니다. 실습 1의 대화는 그대로 두세요.</span><a href="#tools">다음 순서 '+arrow+'</a></div></aside>');
 }
};
window.HC_LESSONS[5]=lesson;
})();
