// 5회차도 4회차와 같은 guide.js, deck.js, app.js에서 읽는다.
(() => {
'use strict';
if(Number(new URLSearchParams(location.search).get('day'))!==5)return;
const {name,site,file,evidence,scores,flow,topics,sales,prompt1,prompt2,prompt3}=window.HC5_SOURCE;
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
const ask=s=>`<p class="b5-request"><b>Claude에 이렇게 요청합니다</b>“${esc(s)}”</p>`;
const sourceLinks=refs([['나라장터 공고',site],['공고문 PDF',file(4)],['과업지시서 한글 파일',file(2)],['등록 일정','https://bid24.kr/b/R26BK01917038']]);
const companyLinks=refs([['3회차 회사정보 원문','assets/real3/company.txt'],['수행실적','http://www.haechun.com/pages/performance.php'],['주요 장비','http://www.haechun.com/pages/equipment.php']]);
const cover=plate('기술제안 검토서 <small>R26BK01917038-000</small>',
  `<p class="b5-subject">해상풍력 해저케이블 연결을 위한<br>고정식 GIS 플랫폼 사양설계</p>`+
  rows([['발주기관','한국조선해양기자재연구원'],['사업금액','5,700만 원 <small>부가세 포함</small>'],['해천의 경험','제주 파력시험장 해저케이블 공사'],['확인할 자료','상세설계 담당 범위를 보여 주는 증명서']]),
  '검토 의견　시공 경험은 설명할 수 있습니다. 설계 자격과 실적 인정 여부는 추가 확인이 필요합니다.');
const diagram=plate('과업지시서 1장 4항　/　전기가 가는 길',
 `<div class="b5-paths"><div><b>부유식 6기<small>확장용 2기 포함</small></b><span>66kV 다이나믹</span><b>고정식<br>GIS 플랫폼</b></div><div><b>고정식 3기<small>별도 설비</small></b><span>66kV 스태틱</span><b>육상변전소<small>영덕 고래불 인근</small></b></div></div>`,
 '육상변전소에서 영덕 154kV 변전소까지의 구간도 설계합니다. 실제 거리와 축척은 생략했습니다.');
const opening=unit('notices',10,'실제 입찰 공고','이 공고에 어떤 경험을 쓸까요?','먼저 평가위원이 읽을 한 문장을 정합니다. 회사 소개 자료와 공고문에서 각각 근거를 찾아봅니다.',[
 page('brief-fact','“해상풍력 설계를 해 봤습니까?”','해천의 홈페이지에는 제주 파력시험장에서 다이나믹 해저케이블 공사를 했다는 기록이 있습니다. 이 기록만 들고 평가위원에게 어디까지 말할 수 있을까요?',
 plate('같은 실적을 두고 쓴 두 문장',`<div class="b5-before"><b>근거를 넘은 문장</b>부유식 해상풍력 설계 실적을 보유했습니다.</div><div class="b5-after"><b>공개 실적에서 확인한 문장</b>2019년 7월 제주 파력시험장에서 다이나믹 해저케이블 공사를 수행했습니다.</div>`,'공사와 설계는 맡은 일이 다릅니다. 설계를 맡았다면 계약서에서 해당 업무를 찾아야 합니다.')+companyLinks),
 page('bid-name','발주처가 맡기는 일은 사양설계입니다','이번에 제출할 제안에는 케이블을 어떻게 선정하고 검증할지 들어가야 합니다. 선박과 장비 사진으로 설명을 끝내면 정작 설계 방법이 빠집니다.',
 plate('나라장터 용역 재공고',`<p class="b5-subject">${name}</p>`+rows([['공고번호','R26BK01917038-000'],['발주기관','(재)한국조선해양기자재연구원'],['과업 기간','계약 체결 후 3개월']]),'2026년 12월 23일 원문 확인. 수업에서는 제안서를 연습하며 실제 입찰 신청은 하지 않습니다.')+sourceLinks),
 page('deadline','마감일을 달력에 두 번 적습니다','12월 29일 18시는 입찰참가자격 등록 마감입니다. 제안서와 가격입찰은 30일 오전 10시까지입니다. 둘 중 하나를 빠뜨리면 무효입니다. 사업금액 5,700만 원에는 부가세가 포함됩니다.',
 pic('brief/sources/gis.webp','공고문 2쪽　위쪽의 사업금액과 아래쪽의 접수 시작·마감 시각을 구분합니다.',1850,988)),
 page('two-lines','어느 발전기가 어디로 연결될까요?','바다에 떠 있는 발전기와 바닥에 고정된 발전기는 케이블 종류와 연결 지점이 다릅니다. 여기서 GIS는 전기 회로를 연결하거나 끊는 가스절연개폐장치입니다.',diagram)
]);
const casePages=window.HC5_CASES.map(({title,body,ask:question,html},i)=>{
 return page('case-'+(i+1),pad(i+1)+'　'+title,body,html+ask(question));
});
const gallery=unit('gallery',20,'업무 활용 예시 10가지','같은 자료도 질문에 따라 달라집니다','가상 현장 솔빛항의 예시입니다. 실제 수치가 있는 답, 무엇을 할지 정해 주는 답을 찾아보세요. 이곳의 가상 자료는 해천 실적에 넣지 않습니다.',casePages);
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
 page('first-reply','답변에서 이 두 줄을 찾아보세요','시공 이력만 적으면 평가위원이 이번 설계와 어떤 관련이 있는지 알기 어렵습니다. 두 번째 열에 이번 과업에서 검토할 일을, 마지막 열에 아직 필요한 증거를 적습니다.',
 plate('실습 1에서 받을 표의 예',table(['해천 기록','이번 과업에 쓸 내용','추가 증빙'],[['제주 파력시험장','케이블 접속부의 현장 제약을 검토','상세설계 업무가 포함된 계약서'],['서고창 154kV 외부망','해상과 육상 접속부의 시공 조건을 비교','직접 담당한 범위와 실적증명서']]),'“입찰 가능”이라고 답했다면 상세설계 자격을 입증하는 서류 이름과 해당 조항을 다시 묻습니다.'))
]);
const points=plate('기술평가 총 100점',`<div class="b5-rank">${scores.map(([title,n])=>`<div><b>${title}</b><span><i style="width:${n*2.5}%"></i></span><strong>${n}점</strong></div>`).join('')}</div>`,'기술적격 기준은 85점입니다. 공고문 5쪽에 따르면 적격자 중 예정가격 이하 최저가로 낙찰자를 정합니다.');
const evidencePages=evidence.map(([t,record,connect,proof],i)=>page('record-'+(i+1),
 ['제주에서는 어떤 일을 맡았나요?','154kV와 66kV가 한 장에 있어도 될까요?','정비 이력이 설계 제안에 왜 필요할까요?','장비 보유 목록에서 뭘 가져올까요?'][i],
 ['물에 떠 있는 설비와 연결하는 케이블을 다뤄 본 경험은 유용합니다. 다만 파력시험장의 공사 기록으로 이번 해상풍력 설계 자격을 확정할 수는 없습니다.',
 '서고창 154kV는 과거 공사 기록에 나오는 전압입니다. 이번 66kV 해저케이블과는 적용 구간이 다릅니다. 각각의 숫자 앞에 장소와 역할을 적습니다.',
 '현장에서 다시 점검하려면 어떤 기록이 필요했는지 되짚습니다. 정비 중 확인해야 할 접속 위치와 변경 사항을 인계 목록에 넣겠다고 제안할 수 있습니다.',
 '포설 부선은 케이블을 놓을 때 쓰는 배입니다. 사양설계 제안서에서는 장비 수를 자랑하기보다 현장 제약을 어떤 자료로 확인할지 설명합니다.'][i],
 plate(t,rows([['3회차 기록',record],['이번에 쓸 내용',connect],['추가 확인',proof]]),
 ['검토 메모　시공만 맡았는지, 설계 검토도 맡았는지 계약서에서 담당 범위를 찾습니다.',
 '표기 예　과거 서고창 외부망 건설 154kV / 이번 설계 대상 해저케이블 66kV',
 '작성 예　접속부 도면 번호와 변경 일자를 점검 기록에 함께 남기겠습니다.',
 '작성 예　케이블 취급 조건을 검토할 때 장비 사양서에서 적용 범위를 대조하겠습니다.'][i])));
const analysis=unit('evidence',30,'해천 실적과 평가표','평가표에 답하는 순서로 정리합니다','평가표를 옆에 두고 사실, 제안, 증빙이 필요한 내용을 분리합니다. 장비·실적·매출은 각각 쓰이는 자리가 다릅니다.',[
 page('weight','가장 오래 설명할 부분은 어디일까요?','회사 현황과 실적은 10점입니다. 수행 능력과 계획에는 그 네 배인 40점이 걸려 있습니다. 발표 20분 중 8분을 방법과 검증에 쓰는 이유입니다.',points),
 ...evidencePages,
 page('finance','804억 원을 유사사업 금액에 넣어도 될까요?','2025년 공개 매출은 회사 전체의 매출입니다. 유사사업 실적에는 발주처가 인정하는 계약 중 증빙이 있는 금액만 씁니다. 공동으로 수주한 과거 실적은 자사 지분만 확인합니다.',
 plate('제안사 현황에 쓸 공개 참고값',table(['연도','매출액','연도별 자본금'],sales.map(([y,v])=>[y+'년',v,'결산서 확인'])),
 '3회차 회사정보.md 6절의 사람인·인크루트 공개값입니다. 자본금 18억 8,241만 원은 한 시점의 값이므로 3개 연도에 복사하지 않습니다.')+companyLinks),
 page('zero','실적증명서가 없으면 몇 점일까요?','신용평가등급과 유사 실적은 각각 5점입니다. 아무리 큰 공사를 수행했어도 실적을 제출하지 않거나 증빙할 수 없으면 해당 항목은 0점입니다.',
 plate('5,700만 원을 기준으로 계산한 예',table(['인정 실적 비율','인정 실적 금액','배점'],[['300% 이상','1억 7,100만 원 이상','5점'],['200% 이상 300% 미만','1억 1,400만 원 이상 1억 7,100만 원 미만','4점'],['100% 이상 200% 미만','5,700만 원 이상 1억 1,400만 원 미만','3점'],['100% 미만','기준 미만의 인정 실적','2점'],['증빙 불가','실적 미제출 포함','0점']]),'과업지시서 3장 평가표로 계산한 구간입니다. 해천이 받은 점수는 아닙니다.')),
 page('scope','사업 이해 30점은 두 질문에 달렸습니다','첫째, 왜 연결과 분리가 편해야 하는가. 둘째, 실제로 설계할 구간을 하나도 빠뜨리지 않았는가. 설계 범위에 색을 칠하듯 한 줄씩 따라갑니다.',
 plate('사업 이해 15점 + 요구 반영 15점',rows([['부유식','22MW급 6기와 수심 약 50m 지점의 고정식 GIS 플랫폼, 접속 방식과 차단기'],['고정식','22MW급 3기와 육상변전소, 스태틱 케이블의 경로와 수평방향시추(HDD) 회선'],['육상','육상변전소의 전기 설계와 영덕 154kV 변전소까지의 구간']]),'발전기 수량에서 확장용 2기를 더하면 부유식이 8기로 잘못 계산됩니다.')),
 page('methods','“검증하겠습니다” 다음 문장은 무엇인가요?','가장 큰 세부 항목은 설계 방법과 기술적 타당성 20점입니다. “어떤 자료를 받아 무엇을 검토하고 어디에 남길지”까지 쓰면 평가자가 방법을 확인할 수 있습니다.',
 plate('예시　케이블 사양 검토 기록',rows([['받을 자료','터빈·접속점 위치와 해저면 토양 정보'],['비교할 값','후보별 길이, 무게, 도체 단면적, 허용전류'],['검토할 일','같은 조건으로 비교했는지 점검하고 차이가 생긴 원인을 기록'],['남길 자료','사양 선정표, 검토 의견, 보완 후 확인 기록']]),'여기에 구체성 10점과 인력 10점이 더해집니다. 사람 이름과 자격은 확인한 뒤 씁니다.')),
 page('timeline','보고서 두 권의 숫자가 다르면 어떻게 할까요?','사업관리는 일정·품질 15점과 성과·지원 5점입니다. 납품일 하나만 적으면 중간에 문제가 생겼을 때 어떻게 바로잡을지 보이지 않습니다.',
 plate('계약 후 3개월의 운영 예시',table(['시기','확인할 일','남길 기록'],[['1개월 차','제공 자료와 빠진 조건 협의','자료 수령표'],['2개월 차','설계 후보 비교와 오류 점검','검토 의견서'],['3개월 차','국문·영문 수치와 단위 대조','보완·인계표']]),'자료 지연과 위험이 생기면 영향 구간과 대응 계획을 발주처에 보고합니다. 월별 배치는 수업용 제안입니다.')),
 page('submission','전송 버튼을 누르면 제출이 끝날까요?','공고문에는 전자 제출과 별도로 발표용 제안서 6부를 접수마감일까지 직접 또는 등기로 내라는 조건이 있습니다. 과업지시서의 온라인 제출 안내와 대조해 접수 방법을 발주처에 확인합니다.',
 pic('brief/sources/submit.webp','공고문 3~5쪽 발췌　동영상 금지, 인쇄본 제출과 서면평가 가능성을 함께 확인합니다.',1850,1077)),
 page('eligibility','제안서를 쓰기 전에 회사에 물어볼 세 가지','이번 공고는 공동계약을 허용하지 않습니다. 해천 공개 자료만으로 상세설계 자격을 확인할 수 없어, 실제로 입찰할 수 있는지는 보류합니다.',
 plate('담당자에게 전달할 확인 메모',rows([['기술 담당','해상풍력 설비 또는 구조물의 상세설계를 맡은 계약과 기술자 증빙이 있습니까?'],['재무 담당','최근 3년 재무제표와 유효한 신용평가등급확인서를 받을 수 있습니까?'],['발주처','서식 3에 적힌 ‘전국단위 사업체 조사’ 문구와 관련해 이번에 인정하는 실적 범위는 어디까지입니까?']]),'확인 전에는 “입찰 가능”이나 “자격 미달”로 확정하지 않습니다.'))
]);
const pause=unit('break',10,'휴식','휴식','',[{deckOnly:true,title:'휴식',pauseTitle:'15시 30분에 다시 시작합니다',pauseBody:'실습 1의 표가 있는 대화는 그대로 두세요. 다음 시간에는 공개된 발표자료의 표현 방식을 골라 봅니다.'}]);
const recommendations=unit('tools',20,'발표에 쓰는 공개 도구 10가지','어떤 결과가 필요할 때 쓰나요?','첫 세 가지는 공개된 디자인 사례입니다. 뒤에서는 표, 경로도, 배점 그래프, 발표 메모를 비교합니다. 실습은 Claude Code에서 진행하고 다른 도구를 설치하지 않습니다.',[
 page('plugin','스킬과 플러그인은 어떻게 다를까요?','지난번 공고 조회처럼 반복하는 일을 순서대로 적어 둔 것이 스킬입니다. 여러 스킬과 기능을 한꺼번에 쓰도록 묶어서 배포하는 방식이 플러그인입니다.',
 plate('공고에서 발표까지',rows([['스킬','공고를 읽을 때마다 마감, 참가자격, 제출물 순으로 확인'],['플러그인','문서 작업에 쓰는 PDF·엑셀·PPT·워드 스킬을 한 묶음으로 제공'],['디자인 양식','표지의 글자 크기와 두 경로를 배치한 모양을 참고']]),'공개 자료의 이용 조건과 Claude 계정 사용량은 구분합니다. 설치나 결제는 수업에 포함하지 않습니다.')),
 page('github','GitHub에서 이름과 설명을 먼저 봅니다','검색칸에 frontend-slides를 입력한다고 생각해 보세요. 결과에서 왼쪽 위 제작자와 이름을 맞추고, 오른쪽 About에서 어떤 자료를 만드는지 확인합니다. Readme는 설명서, License는 사용 조건입니다.',
 pic('brief/show/github.png','제작자 zarazhangrui　/　프로젝트 frontend-slides　/　오른쪽에 MIT license가 보입니다.',1280,720)+refs([['GitHub 검색 결과','https://github.com/search?q=frontend-slides&type=repositories'],['예시 원본과 이용 조건','assets/brief/reference/credits.html']])),
 ...window.HC5_TOOLS.map(({title,body,ask:question,html,url,license},i)=>page('tool-'+(i+1),pad(i+1)+'　'+title,body,html+ask(question)+refs([['공식 자료 · '+license,url]])))
]);
const creation=unit('create',35,'실습 2 · 제안 발표 PPT','20분 발표를 한 편 만듭니다','공고가 예상한 시간은 발표 20분과 질의 10분입니다. 수업용으로 표지 포함 본편 20장을 잡았습니다. 발주처가 지정한 장수는 아니며 실제 발표 시간은 추후 통보됩니다.',[
 page('outline','수행 방법 여섯 장에 8분을 씁니다','회사 소개에 시간을 다 쓰면 어떻게 설계하고 검증할지 설명하지 못합니다. 평가표의 40점짜리 질문부터 시간을 배분하고, 나머지 장의 시간을 맞춥니다.',
 plate('수업용 발표 시간표',table(['본편','설명할 내용','시간'],flow.map(([r,t,m])=>[r+'장',t,m])),'본편 합계 20분. 약어표와 예상 질문은 별첨으로 빼고 질의 시간에 참고합니다.')),
 step(2,'편집할 수 있는 PPT 만들기','실습 1과 같은 대화에서 요청합니다. 공고와 회사 정보, 본편 20장 구성, 별첨과 검토 기준이 함께 복사됩니다. 새 대화에서도 이 자료를 쓸 수 있습니다.',
 '기술평가위원이 읽을 20분짜리 제안 발표를 만들어 주세요. 해천의 제주·서고창 실적을 과업과 연결하고 두 전력 경로를 그림으로 보여 주세요. 편집 가능한 PPTX로 저장하고 위치를 알려 주세요.',prompt2,
 'GIS_제안발표_초안.pptx의 실제 저장 경로와 미리보기가 나옵니다.','복사한 뒤 Claude Code 입력칸에 Ctrl + V, Enter 순으로 보냅니다. 만드는 동안 구성표와 원문을 대조합니다.'),
 ...[[0,5,'첫 다섯 장에 무엇을 증명할까요?','표지에만 주식회사 해천을 적습니다. 본문에는 ‘본 제안사’를 쓰고, 주소와 로고가 반복되지 않는지 봅니다. 인용한 자료의 이름과 항목은 남깁니다.'],
 [5,10,'6~10장에 두 연결 경로가 보이나요?','부유식과 고정식을 한 그림에서 출발점부터 도착점까지 따로 따라갑니다. 공고에서 제공한다고 한 자료와 설계자가 검토할 값을 나눕니다.'],
 [10,16,'11~16장은 검토하는 방법을 설명합니다','먼저 받은 자료, 비교할 후보, 검토 기록의 순서로 말합니다. 신뢰할 만한 자료가 없는 허용전류나 장비 수치는 아직 결정할 항목으로 남깁니다.'],
 [16,20,'마지막 네 장에서 인계까지 설명합니다','일정이 밀렸을 때 협의할 곳과 보완 방법을 명시합니다. 국문과 영문 보고서의 숫자와 단위를 대조한 뒤 검수 결과를 남기는 과정까지 보여 줍니다.']].map(([a,b,t,desc])=>page('plan-'+(a+1),t,desc,plate('제작 요청에 포함된 구성　/　'+(a+1)+'~'+b+'장',rows(topics.slice(a,b).map((s,i)=>[a+i+1+'장',s]))))),
 page('saved','“다 만들었습니다”라는 답이 왔나요?','답변에서 저장 위치를 먼저 찾습니다. Windows 키와 E를 함께 눌러 파일 탐색기를 열고, 작업 폴더에서 방금 만든 파일 이름과 수정 시각을 확인합니다.',
 plate('작업 폴더에서 찾을 두 가지',rows([['초안 파일','GIS_제안발표_초안.pptx'],['검토 메모','증빙이 필요한 숫자, 담당 역할, 상세 출처를 따로 정리한 기록']]),'파일 이름만 답하거나 미리보기가 안 보이면 이렇게 요청합니다.')+ask('초안을 실제로 저장한 경로와 파일 크기를 알려 줘. 첫 장, 연결 경로 그림, 마지막 장을 미리 보여 줘. 안 된 부분은 이유를 말해 줘.'))
]);
const edits=[
 ['회사 이름만 바꿔도 통하는 제목','“혁신”과 “전문성”만 남으면 어떤 일을 했는지 알 수 없습니다. 과거에 맡은 일을 먼저 읽히게 합니다.','글로벌 해양에너지 혁신을 이끄는 압도적 전문성','제주 파력시험장에서 다이나믹 해저케이블 공사를 수행했습니다.','회사명 대신 구체적인 현장과 수행 범위가 보이는 제목으로 바꿔 줘.','2019년 7월 수행 이력'],
 ['시공 실적이 설계 실적으로 변한 문장','그럴듯한 동사 하나가 계약 범위를 바꿉니다. 과거에 한 일과 이번에 제안하는 검토를 두 문장으로 나눕니다.','서고창 해상풍력 154kV 상세설계를 완료했습니다.','서고창 외부망 해저케이블 건설 이력이 있습니다. 이 경험을 바탕으로 육상 접속부의 시공 조건을 검토하겠습니다.','원문에 없는 설계 이력을 걷어 내고, 제안하는 일은 미래형으로 써 줘.','2019년 5월 수행 이력'],
 ['화려한 상자에 가려진 연결 관계','숫자만 큰 상자로 나란히 놓으면 읽는 사람이 연결 경로를 다시 조립해야 합니다. 한 줄에 출발점과 도착점을 묶습니다.', '<div class="b5-boxes"><i>6기</i><i>3기</i><i>66kV</i></div>','부유식 6기 → 다이나믹 → GIS 플랫폼<br>고정식 3기 → 스태틱 → 육상변전소','반복 상자를 빼고 같은 방향으로 읽는 두 줄의 도식으로 고쳐 줘.','과업지시서 1장 4항'],
 ['확장용 두 기를 두 번 센 합계','“포함”이라는 말이 사라지면 설비가 늘어납니다. 총수 옆에 포함 관계를 바로 표시합니다.','부유식 6기 + 확장 2기 = 총 8기','부유식 총 6기 <small>그중 확장용 2기 포함</small><br>고정식 3기는 별도입니다.','확장용 두 기가 전체 여섯 기에 포함된다는 것을 같은 줄에 표시해 줘.','과업지시서 1장 4항'],
 ['금액은 맞지만 항목이 틀린 표','회사 전체 매출은 특정 사업의 계약금액을 증명하지 못합니다. 금액 앞에 연도와 해당 항목을 붙입니다.','유사사업 실적 804억 8,679만 원','2025년 공개 매출 804억 8,679만 원<br>유사사업 인정 금액은 실적증명서 확인 전입니다.','경영 현황과 유사 실적을 분리하고 매출 출처와 단위를 남겨 줘.','회사정보.md 6절 · 과업지시서 3장'],
 ['빈칸을 채운 듯한 기술 수치','사양을 선정하는 용역인데 근거 없이 설계값을 먼저 적으면 평가위원이 산출 근거를 물었을 때 답할 수 없습니다.','케이블 길이와 허용전류를 최적값으로 확정했습니다.','터빈 위치와 토양 정보를 받으면 후보별 길이와 허용전류를 비교해 선정 근거를 기록하겠습니다.','이미 확정된 조건과 앞으로 검토할 값을 표의 다른 열에 놓아 줘.','과업지시서 1장 4항·6항'],
 ['위원이 묻는 사람과 역할이 빠진 계획','“전문가 투입”만 적으면 누가 검토 기록을 만들지 보이지 않습니다. 담당자의 실명과 자격은 확인이 필요합니다.','국내 최고의 전문 인력을 즉시 투입합니다.','전기 설계 담당은 차단기 검토표를 작성하고, 검토 담당은 선정 근거와 보완 이력을 대조합니다.','필요 역할과 검토 결과를 연결하고 실제 투입자와 자격은 확인 항목으로 남겨 줘.','역할 분담 제안 예시'],
 ['일정표에서 사라진 지연 대응','착수·진행·완료 세 단어만 있으면 자료가 늦을 때 어떤 일이 멈추는지 모릅니다. 영향을 받는 작업부터 씁니다.','체계적인 원스톱 관리로 납기를 완벽히 준수합니다.','토양 정보가 늦어지면 열용량 검토에 미치는 영향을 보고하고 발주처와 대체 일정을 협의하겠습니다.','지연 원인, 영향이 있는 작업, 협의 대상 순서로 한 문장에 적어 줘.','과업지시서 2장 · 대응 방안 예시'],
 ['읽기 어려운 영문 약어 나열','발표자가 아는 말도 처음 듣는 분은 따라가기 어렵습니다. 처음 나오는 자리에서 뜻을 한 번 설명합니다.','GIS · HDD · HVDC 기반의 통합 솔루션','GIS는 가스절연개폐장치입니다. 이번 설계에서는 발전기와 해저케이블을 연결하고 분리하기 쉽게 만드는 역할을 설명합니다.','처음 나온 약어 옆에 뜻을 적고, 사용한 영문 약어는 별첨 표로 정리해 줘.','과업지시서 3장 작성 지침'],
 ['애니메이션이 멈추면 사라지는 설명','화면에서 순서대로 나타나는 여러 도형을 한 곳에 겹쳐 놓으면 종이에서는 마지막 그림만 남습니다. 출력본을 기준으로 봅니다.','재생 후 동영상에서 세부 연결 과정을 확인해 주십시오.','① 발전기　→　② 케이블　→　③ 접속점<br>각 단계 이름과 도착점이 한 화면에 남습니다.','동영상을 빼고 인쇄했을 때도 흐름이 보이도록 번호와 화살표를 붙여 줘.','공고문 동영상 삽입 금지']
];
const compare=unit('compare',20,'AI 초안 수정 전후 10쌍','그럴듯한 문장에서 근거를 찾습니다','수정 전 문장에서 근거를 확인하기 어려운 곳을 먼저 찾아보세요. 수정 전 문구는 수업에서 만든 오류 예문입니다. 초안 파일을 그대로 두고 수정할 장 번호를 적습니다.',edits.map(([t,body,a,b,q,n],i)=>page('edit-'+(i+1),pad(i+1)+'　'+t,body,
 `<div class="b5-compare"><div class="b5-before"><b>수정 전　/　오류 예문</b>${a}</div><div class="b5-after"><b>수정 후</b>${b}<small>${n}</small></div></div>`+ask(q))));
const finalCheck=unit('revise',15,'실습 3 · 심사 질문과 수정','평가위원의 질문으로 고쳐 봅니다','발표할 때 답을 못 하는 장을 먼저 고칩니다. 같은 대화에서 수정본을 만들고 초안과 나란히 확인합니다.',[
 page('judges','평가위원이 근거를 물으면 어디를 펼칠까요?','답변은 기록에서 확인한 사실부터 시작합니다. 모르는 부분은 어떤 자료를 더 확인해야 하는지 말합니다.',
 plate('예상 질문과 답변 연습',rows([['실적','“설계도 맡았나요?”　공개 실적에서는 시공을 확인했습니다. 설계 범위는 계약서와 증명서를 대조해야 합니다.'],['설계 범위','“확장하면 8기인가요?”　과업지시서의 6기에는 이미 확장용 2기가 포함됩니다.'],['품질','“영문본의 수치가 다르면요?”　원자료와 대조한 뒤 두 보고서의 정정 이력을 함께 남기겠습니다.']]))),
 step(3,'근거가 약한 장을 찾아 수정하기','실습 2의 초안이 있는 대화에서 요청합니다. 평가위원 질문 세 가지와 자료의 출처를 대조한 뒤, 원본을 유지한 채 별도 파일에 고칩니다.',
 '제주 파력시험장 실적, 발전기 수, 자료가 지연될 때의 대책을 각각 검토해 주세요. 수정 전후 문장과 장 번호를 보여 주고 수정본을 따로 저장해 주세요.',
 prompt3,
 'GIS_제안발표_수정본.pptx와 초안이 함께 있습니다.','표가 잘리면 “그 장의 문장을 줄이고 표 안의 숫자와 단위가 보이게 배치해 줘”라고 요청하세요.'),
 page('finish','제출 전 세 곳을 직접 짚어 보세요','첫 장, 두 경로가 나오는 장, 검수 계획이 나오는 장을 차례로 찾습니다. 본편 발표 20분과 질의 10분은 예상 시간입니다. 서면평가 가능성도 있어 인쇄본만 읽어도 이해돼야 합니다.',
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
 subtitle:'해상풍력 설계 공고와 해천의 시공 기록을 대조합니다. Claude Code에서 20분 발표용 PPT를 만들고, 평가위원의 질문에 맞춰 고칩니다.',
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
   $('.hero-actions').innerHTML=`<a class="guide-action primary" href="#notices">공고 읽기 ${arrow}</a><a class="quiet-action" href="#gallery">업무 예시 10가지 ${arrow}</a><a class="quiet-action" href="#tools">발표 도구 10가지 ${arrow}</a>`;
   $('.nav-material').textContent='실습 예문';
   $('.nav-material').href='#practice';
   $('#contents-title').textContent='수업 순서';
   $('#contents .section-heading').insertAdjacentHTML('beforeend','<p>12월 24일 목요일　14:00–17:00<br>'+duration+'</p>');
   $('#instructor').hidden=true;
   $('.guide-foot p span').textContent='5회 · '+lesson.title;
   $('.guide-foot nav').insertAdjacentHTML('afterbegin','<a href="?day=6">6회 구매 대조 →</a>');
 },
 decorate(chapters){
   const links=document.querySelectorAll('#contents-links li a');
   $('#contents-links').style.setProperty('--ep-count',Math.ceil(chapters.length/2));
   chapters.forEach((u,i)=>{
     document.getElementById(u.id).querySelector('h2').insertAdjacentHTML('afterbegin',`<span class="chapter-no">${u.time}　/　${u.min}분</span> `);
     links[i].insertAdjacentHTML('beforeend',`<small>${u.min}분 ${arrow}</small>`);
   });
   document.querySelectorAll('#guide .b5-copy').forEach(box=>{
     box.insertAdjacentHTML('afterend',pic('ui-input.webp','요청문 복사 → Claude Code의 ② 입력칸 클릭 → Ctrl + V → ③ 또는 Enter',1240,344));
   });
   $('#contents').insertAdjacentHTML('beforeend',`<nav class="ep-steps" aria-label="필수 실습 바로가기"><strong>실습 번호로 찾아가기</strong><div><a href="#try-1"><b>1</b>공고와 해천 자료</a><a href="#try-2"><b>2</b>제안 발표 PPT</a><a href="#try-3"><b>3</b>심사 질문과 수정</a></div><p>번호에 맞는 문장을 Claude Code에 한 번씩 보냅니다. 처음 오신 분은 1번 앞에 있는 폴더와 입력칸 사진부터 따라오세요.</p></nav>`);
   $('#evidence').insertAdjacentHTML('afterend','<aside class="d-intermission" id="break"><div class="g-wrap"><strong>10분 휴식</strong><span>15시 30분에 다시 시작합니다. 실습 1의 대화는 그대로 두세요.</span><a href="#tools">다음 순서 '+arrow+'</a></div></aside>');
 }
};
window.HC_LESSONS[5]=lesson;
})();
