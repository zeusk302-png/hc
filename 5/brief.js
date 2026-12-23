(() => {
'use strict';
const {agenda,name,site,file,evidence,scores,flow,topics,sales,company,tender,tasks,prompt1,prompt2,choices,improve,examples,tools}=course5;
const $=s=>document.querySelector(s);
const all=s=>Array.from(document.querySelectorAll(s));
const src='../assets/brief/';
const esc=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const external=(url,title)=>`<a class="plain" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${title} ↗</a>`;
const btn=(attr,label,style='line')=>`<button type="button" class="${style}" ${attr}>${label}</button>`;
const dimensions={'gis.webp':[1850,988],'submit.webp':[1850,1077],'tongyeong.webp':[1850,787],'github.png':[1280,720],'ui-input.webp':[1240,344]};
const size=path=>{const [w,h]=dimensions[path.split('/').pop()];return 'width="'+w+'" height="'+h+'"'}
const image=(path,title)=>`<button class="shot" data-photo="${path}" aria-label="${title} 크게 보기"><img src="${path}" alt="${title}" ${size(path)} loading="lazy"><span>크게 보기 ＋</span></button>`;
const qr=`<img class="qr" src="join.png" alt="해천 5회차 교재 접속 QR">`;
const lab=(i,label,style='action')=>btn('data-lab="'+i+'"',label,style);
const labPhoto=i=>`<button class="labphoto img-${i}" data-lab="${i}" aria-label="${examples[i][1]} 열기"><img src="${src}show/${examples[i][0]}.jpg" alt=""><span>${i===0?'▶ 포설 장면 보기':'예시 열기 ↗'}</span></button>`;
const picture=path=>image(src+'sources/'+path+'.webp',path==='gis'?'공고문 2쪽 사업금액과 접수 기한':path==='submit'?'공고문 발췌, 제출과 평가 조건':'통영 공고 3쪽 제출 서류');
const info=(rows)=>`<dl class="facts">${rows.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
const head=(n,h,lead)=>`<p class="over">${agenda[n][3]}　/　${agenda[n][0]}분</p><h2>${h}</h2><p class="intro">${lead}</p>`;
const links=`<div class="actions">${external(site,'나라장터 공고')}${external(file(4),'공고문 PDF')}${external(file(2),'과업지시서 한글 파일')}${external('https://bid24.kr/b/R26BK01917038','등록 일정')}</div>`;
const companyLinks=`<div class="actions">${btn('data-read="company"','해천 자료 요약')}${external('../assets/real3/company.txt','3회차 회사 자료 원문')}${external('http://www.haechun.com/pages/performance.php','해천 수행실적')}${external('http://www.haechun.com/pages/equipment.php','주요 장비')}${external('http://www.haechun.com/pages/business3.php','해상풍력')}</div>`;
const intro=`<p class="over">(재)한국조선해양기자재연구원　/　용역</p><h3>${name}</h3><p>R26BK01917038-000　·　2026년 12월 23일 원문 확인</p>`;
const terms=info([['사업금액','57,000,000원 (부가세 포함)'],['납품기한','계약일부터 3개월 이내'],['자격등록 마감','2026년 12월 29일 18시'],['제안서·가격 마감','2026년 12월 30일 10시']]);
const scorecard=`<div class="scores">${scores.map(([h,p,d])=>`<div><b>${h}</b><strong>${p}점</strong><div><i style="width:${p*2.5}%"></i></div><p>${d}</p></div>`).join('')}</div>`;
const paths=`<div class="routes">${[['부유식 6기','66kV 다이나믹 케이블','고정식 GIS 플랫폼','확장용 2기를 포함한 6기입니다. 플랫폼 예정 지점의 수심은 약 50m입니다.'],['고정식 3기','66kV 스태틱 케이블','육상변전소','영덕 고래불 인근 육상변전소와 영덕 154kV 변전소 사이도 설계 범위입니다.']].map(([l,m,r,n])=>`<div><div class="route"><b>${l}</b><span>${m}</span><b>${r}</b></div><p>${n}</p></div>`).join('')}</div>`;
const compare=(i)=>`<div class="compare">
  <div class="sample raw"><small>수정 전　/　교육용 예문</small>${[
  '<h3>미래를 선도하는 글로벌 경쟁력</h3><div class="badges"><b>혁신 기술</b><b>풍부한 경험</b><b>최고의 품질</b></div><p>당사는 차별화된 역량으로 최상의 솔루션을 제공합니다.</p>',
  '<h3>해상풍력 통합 솔루션</h3><div class="badges"><b>부유식 6기</b><b>고정식 3기</b><b>66kV</b></div><p>여러 발전기를 효율적으로 연결합니다.</p>',
  '<h3>완벽한 프로젝트 관리</h3><div class="badges"><b>계획</b><b>실행</b><b>완료</b></div><p>체계적인 관리로 최고의 결과를 약속합니다.</p>'
  ][i]}</div><div class="sample good"><small>수정 후　/　작성 예시</small>${[
  '<h3>시공 경험을 연결부 검토에 활용합니다</h3><p>본 제안사는 파력시험장에서 다이나믹 해저케이블 공사를 수행했습니다.</p><p>이번 과업에서는 접속부의 현장 제약을 설계 검토표에 기록하겠습니다.</p><small>근거　2019년 7월 수행 이력 · 설계 실적은 별도 확인</small>',
  '<h3>발전기 종류에 따라 도착점이 다릅니다</h3><p><b>부유식 6기</b>　다이나믹 케이블로 고정식 GIS 플랫폼과 연결합니다.</p><p><b>고정식 3기</b>　스태틱 케이블로 육상변전소와 연결합니다.</p><small>근거　과업지시서 1장 4항</small>',
  '<h3>검수 전에 두 언어의 수치를 대조합니다</h3><p>국문 보고서와 영문 보고서의 설비 수량, 전압, 단위를 한 표에 모아 대조하겠습니다.</p><p>차이가 있으면 원자료를 확인하고 수정 이력을 남기겠습니다.</p><small>성과물 근거　과업지시서 1장 5항 · 대조 방법은 제안</small>'
  ][i]}</div></div>`;
const contrast=['어느 쪽이 실제 수행 경험을 보여 주나요?','두 종류의 발전기가 어디에 연결되는지 찾을 수 있나요?','검수 전에 어떤 자료를 확인할지 알 수 있나요?'];
const about=[
  '모호한 수식어와 반복 상자를 덜고 실제 사례 하나, 이번에 할 일 하나를 남깁니다.',
  '같은 크기의 숫자 상자를 읽는 순서대로 배열해도 연결 관계가 사라질 수 있습니다. 출발점 옆에 도착점을 붙입니다.',
  '결과를 약속하는 문장 대신 무엇을 확인하고 기록할지 씁니다. 발주처 요구와 제안사의 방법을 구분합니다.'];
const matrix=`<div class="matrix">${evidence.map(([a,b,c,d],i)=>`<div><span>0${i+1}</span><div><h4>${a}</h4><p>${b}</p></div><div><p>${c}</p><strong>${d}</strong></div></div>`).join('')}</div>`;
const finance=info(sales.map(([year,value])=>[year+'년 매출',value]));
const evidenceNote='3회차 회사정보.md 6절에 수록한 공개 매출액입니다. 결산서와 대조해야 하며 유사사업 계약금액으로 쓸 수 없습니다.';
const structure=`<div class="flow">${flow.map(([n,h,t,b])=>`<div><span>${n}장</span><b>${h}</b><i>${t}</i><p>${b}</p></div>`).join('')}</div>`;
let picked=0, pair=0;
const options=()=>`<div class="options" role="group" aria-label="심사 질문 고르기">${choices.map(([title],i)=>btn('data-pick="'+i+'" aria-pressed="'+(i===picked)+'"',title)).join('')}</div>`;
const textFor=k=>k==='1'?prompt1:k==='2'?prompt2:k==='3'?improve(picked):k.startsWith('ex')?examples[Number(k.slice(2))][3]:k.startsWith('tool')?'이 공개 도구가 우리 회사의 발표자료에 어떻게 도움이 되는지 한국어로 설명해 주세요. 제작자, 활용 예시, 무료 범위, 별도 가입·결제, 회사 파일의 외부 전송 여부를 살펴보고 확인이 어려운 것은 미확인으로 남겨 주세요. 설치하거나 파일을 보내지 마세요. '+tools[Number(k.slice(4))][1]:'';
const copy=(k,label='요청문 복사',style='action')=>btn('data-copy="'+k+'"',label,style);
const askBar=i=>`<div class="actions">${copy(String(i+1),i===0?'공고와 해천 자료까지 복사':'실습 '+(i+1)+' 요청문 복사')}${btn('data-read="'+(i+1)+'"','복사할 내용 보기','plain')}</div>`;
const task=i=>{
 const t=tasks[i];
 return `<article class="task" id="${t.id}"><p class="over">필수 실습 ${i+1} / 3　　${agenda[t.time][3]}</p>
 <h2>${t.title}</h2><div class="split"><div><ol>${t.steps.map(s=>`<li>${s}</li>`).join('')}</ol>
 ${i===2?options():'<button class="plain" data-help>어디에 붙여 넣나요? ＋</button>'}</div>
 <div class="request">${i===2?'<p data-question>'+choices[picked][1]+'</p>':'<p>'+shortAsk(i)+'</p>'}${askBar(i)}
 <small>${['공고 요약과 3회차 회사 정보도 함께 복사됩니다.','공고와 해천 자료도 함께 복사됩니다. 첫 대화를 잃어버려도 새 대화에서 이어갈 수 있습니다.','선택한 질문에 따라 복사할 문장이 달라집니다.'][i]}</small></div></div>
 <div class="criteria"><p><b>확인</b>${t.done}</p><details><summary>막혔을 때</summary><p>${t.rescue}</p></details></div></article>`;
};
const checks=[
 '과업명과 발주기관이 원문과 맞고, 회사명은 표지에만 있나요?',
 '제주 파력시험장과 서고창 외부망 사례를 실제 수행 범위 안에서 썼나요?',
 '확장용 2기를 부유식 6기에 포함했고 고정식 3기는 별도로 표시했나요?',
 '상세설계 자격, 유사 실적 금액과 기술 인력에 증빙 없는 주장이 없나요?',
 '수행 계획의 검증 방법과 3개월 일정, 국·영문 보고서 검수가 연결되나요?',
 '출처·약어표·목차 쪽수가 맞고 동영상 없이 인쇄해도 읽히나요?',
 '초안과 수정본을 구분하고 발표 본편 20분을 연습했나요?'
];
const testRows=`<div class="checks">${checks.map((s,i)=>`<label><input type="checkbox" data-check="${i}"><span>${s}</span></label>`).join('')}<output>0 / 7 확인</output><button class="plain" data-reset>다시 보기</button></div>`;
const toolNames=['공개 양식 · Apache 2.0 및 개별 양식 조건','디자인 점검 · Apache 2.0','웹 발표 · MIT','문서 작성 · Apache 2.0'];
function toolCard(i){
 const [h,u,l,desc,p,label]=tools[i];
 return `<div class="tool"><div><small>${toolNames[i]}</small><h3>${h}</h3></div><div><b>${l}</b><p>${desc}</p><div class="actions">${btn('data-tool="'+i+'"','활용 예시')}${external(u,'GitHub')}${external(p,label)}${copy('tool'+i,'확인 문장 복사','plain')}</div></div></div>`;
}
const note=`<p class="note">수업에서는 공개된 화면을 함께 봅니다. 도구 설치나 추가 가입은 필요 없습니다. 공개 양식의 사용 조건과 별도 서비스 요금은 각각 확인하세요. Claude 사용량은 기존 계정에 적용됩니다.</p>`;
const help=`<div class="help"><h3>요청문을 붙이는 곳</h3><p>교재에서 복사한 뒤 Claude Code 입력칸 ②를 한 번 누르세요. 키보드에서 Ctrl을 누른 채 V를 누르고, 문장이 들어오면 Enter를 누르세요.</p><img src="../assets/ui-input.webp" alt="Claude Code 입력칸 ②와 보내기 ③"><p>마우스 오른쪽 버튼을 누른 뒤 ‘붙여넣기’를 선택해도 됩니다.</p><img src="../assets/ui-paste.webp" alt="붙여넣기 메뉴"></div>`;
function drawCompare(){
 $('#swap').innerHTML=`<div class="options">${['경험을 설명할 때','숫자를 비교할 때','계획을 말할 때'].map((l,i)=>btn('data-swap="'+i+'" aria-pressed="'+(i===pair)+'"',l)).join('')}</div><h3>${contrast[pair]}</h3>${compare(pair)}<p class="note">${about[pair]}</p>`;
}

const toolsExtra=[
 [['weekly.png','주간 지표를 좌우로 대조한 예시'],['blueprint.png','연결 구조를 한 화면에 보여 주는 예시']],
 [['impeccable-before.webp','개선 전 호텔 페이지'],['impeccable-after.webp','개선 후 호텔 페이지']],
 [['frontend.png','큰 제목과 여백을 활용한 웹 발표 예시']],[]];
const examplesForTool=i=>i===3?`<p>문서 플러그인에서 참고할 흐름입니다. PDF로 된 공고와 엑셀에 있는 회사 자료를 비교해 PPT에 넣을 표 하나를 만드는 상황을 가정합니다.</p><p class="note">“사업수행 40점 중 설계 방법 20점과 인력 10점의 근거를 찾아 주세요. 각 검토 단계 옆에 책임 역할과 확인할 증빙이 보이도록 구성해 주세요.”</p>${info([['공고','설계 검증방법과 참여 인력의 전문성'],['회사 자료','실적증명, 담당 범위와 역할별 자격 확인'],['PPT에 넣을 내용','검토 단계와 검증 기록을 연결한 표']])}`:
 `<div class="refs">${toolsExtra[i].map(([f,l])=>`<figure><button type="button" class="enlarge" aria-label="${l} 확대" aria-pressed="false"><img src="${src}reference/${f}" alt="${l}"></button><figcaption>${l}</figcaption></figure>`).join('')}</div><p>${['첫 번째 배치는 해천의 연도별 매출 비교에, 두 번째는 발전기와 변전소의 연결 경로 설명에 어울립니다. 그림 아래쪽의 작은 글자가 상자를 벗어난 곳도 확인하세요.','같은 주제에서 무엇이 가장 먼저 보이나요? 큰 제목, 여백, 사진과 버튼의 비중을 비교하세요.','긴 설명을 줄이고 한 줄 제목부터 읽게 만드는 방식입니다.'][i]}</p>${external(src+'reference/credits.html','원본과 이용 조건')}`;
const tip='회사명은 표지에만 표시하고 본문에는 ‘본 제안사’를 씁니다. 영상은 넣지 않습니다.';
const stamp=()=>{const n=new Date(Date.now()+9*3600e3).toISOString().slice(0,16); return n>='2026-12-30T10:00'?'공고상 마감 시각이 지난 자료입니다. 복습에만 사용하세요.':n>='2026-12-29T18:00'?'공고상 자격등록 마감 시각이 지났습니다. 등록 여부를 확인하세요.':'2026. 12. 23. 확인본입니다. 실제 접수 전 정정·취소 여부를 다시 확인하세요.'};
const openGallery=(i)=>`<article>${labPhoto(i)}<h3>${examples[i][1]}</h3><p>${examples[i][2]}</p><div class="actions">${lab(i,'예시 열기','line')}${copy('ex'+i,'예문 복사','plain')}</div></article>`;
const shortAsk=i=>i===0?'나라장터 R26BK01917038-000과 해천의 회사 자료를 읽고, 공고가 요구하는 일과 관련 경험, 추가로 확인할 증빙을 한 표에 정리해 주세요.':tasks[i].text;
const scoreTitle='가장 큰 배점은 수행 능력과 계획입니다';
const origin=`<div class="split"><div>${intro}${terms}</div><div>${picture('gis')}<p class="source">나라장터 공고문 2쪽 발췌</p></div></div>`;
const submission=info([['제출 방식','공고문 3쪽에 따르면 전자 제출 외에 접수마감일까지 발표용 제안서 6부를 직접 또는 등기로 제출합니다.'],['발표 형식','과업지시서의 예상 시간은 발표 20분과 질의 10분입니다. 공고문에는 서면평가 가능성도 있습니다.'],['발표자료','동영상은 제외합니다. 출력한 표와 그림만으로 내용이 전달되는지 확인합니다.']]);
const githubSteps=info([['1. 검색','GitHub는 사람들이 만든 도구와 예시를 공개하는 자료실입니다. 검색어는 frontend-slides입니다.'],['2. 출처','화면 왼쪽 위에서 만든 사람 zarazhangrui와 도구 이름을 확인합니다.'],['3. 설명','오른쪽 About은 용도, Readme는 설명서, License는 사용 조건입니다. 별 개수만 보고 사용을 결정하지 않습니다.']]);
const skills=info([['스킬','반복할 작업의 순서를 저장합니다. 지난 시간의 공고 조회가 한 예입니다.'],['플러그인','Claude Code에 여러 기능을 묶어 더합니다. 자료 설명과 사용 예시부터 살펴봅니다.'],['공개 양식','색과 배치를 참고할 수 있는 자료입니다. 회사 자료를 올리기 전에 권한과 이용 조건을 확인합니다.']]);
const cardMsg=`<p class="note">해천 홈페이지에 기재된 실적과 장비는 출발점입니다. 발주처가 인정하는 실적과 계약 금액은 증명서로 확인합니다. 공개 자료만으로 해천의 입찰 자격을 확정할 수 없습니다.</p>`;
const training='업무 예시에는 가상의 솔빛항 자료를 씁니다. 실제 과업의 설계 수치나 회사 실적으로 사용하지 마세요.';
function book(){
 $('#cover').innerHTML=`<figure class="opening">${labPhoto(0)}<figcaption><b>해저케이블은 어디에 놓일까요?</b><span>가상 사업의 이해를 돕는 입체 그림</span></figcaption></figure>`;
 $('#contents').innerHTML=`<div class="rowtitle"><h2>오늘의 순서</h2><b>180분　/　휴식 10분 포함</b></div><div class="times">${agenda.map(([m,h,id,t])=>`<a href="#${id}"><time>${t}</time><b>${h}</b><span>${m}분</span></a>`).join('')}</div>`;
 $('#gallery').innerHTML=head(0,'업무에 맞는 표현을 골라보세요','공정률은 그래프로, 설치 과정은 움직이는 그림으로 살펴봅니다. 그림을 누르면 바로 열립니다.')+
 `<div class="ex-grid">${examples.map((_,i)=>openGallery(i)).join('')}</div><p class="note">${training} 오늘의 공고는 동영상 삽입을 금지하므로 PPT에는 정지 그림을 사용합니다.</p>`;
 $('#practice').innerHTML=task(0)+`<details class="extra"><summary>화면에서 확인하는 방법과 붙여넣기</summary>${help}</details>`;
 $('#notices').innerHTML=head(2,'발주처가 확인하려는 것은 무엇일까요?','이번 과업은 해상풍력발전기에서 전기를 보내기 위한 설비와 케이블의 사양을 설계하는 일입니다.')+origin+
 `<p class="note">${stamp()} 사업금액에는 부가세가 포함됩니다. 공동계약은 허용되지 않습니다. 실제 제출은 하지 않습니다.</p>
 <div class="actions">${btn('data-read="tender"','공고 요약 읽기')}</div>${links}
 <h3 class="sub">두 연결 경로를 구분합니다</h3>
 <p>이 공고에서 GIS는 가스절연개폐장치입니다. 전기 회로를 연결하거나 끊는 장치를 말합니다. 연결 대상을 먼저 구분하세요.</p>${paths}
 <p class="source">과업지시서 1장 4항 기준. 두 케이블의 길이와 허용전류는 설계 때 검토할 항목입니다.</p>
 <h3 class="sub">해천의 어떤 경험을 근거로 삼을까요?</h3>${matrix}${cardMsg}${companyLinks}
 <details class="extra"><summary>제안사 현황에 넣을 3년 매출과 증빙을 구분해 볼까요?</summary><div class="split"><div>${finance}</div><div><p>${evidenceNote}</p><p>자본금은 한 시점의 공개값만 있습니다. 연도별 자본금과 신용등급은 회사의 재무제표와 등급확인서를 받아야 채울 수 있습니다.</p></div></div></details>
 <h3 class="sub">${scoreTitle}</h3><p>과업지시서 3장의 기술평가 100점 중 85점 이상이 기술적격 기준입니다. 공고문 5쪽에 따르면 기술적격자 중 예정가격 이하 최저가로 낙찰자를 정합니다.</p>${scorecard}
 <p class="note">유사사업 실적 5점은 증빙을 제출하지 못하면 0점입니다. 과거에 공동으로 수주했다면 해천 지분만 계산합니다. 서식 3에는 이번 용역과 다른 ‘전국단위 사업체 조사’라는 표현이 남아 있으므로 어떤 실적을 인정할지 발주처에 확인합니다.</p>
 <div class="split later"><div><h3>제안서와 발표자료의 제출 조건</h3>${submission}</div><div>${picture('submit')}<p class="source">공고문 3~5쪽 발췌. 과업지시서의 온라인 제출 목록과 공고문 3쪽의 6부 안내를 함께 보고 발주처에 접수 방식을 확인합니다.</p></div></div>
 <p>가격입찰과 제안서 중 하나라도 빠지면 무효입니다. 각 접수 내역을 따로 확인하세요.</p><details class="extra"><summary>다른 공고에서도 똑같이 제출하나요?</summary><div class="split"><p>지난 3회차에 본 통영해상실증기지 해저케이블 설치 공고는 2026년 10월 26일 마감했습니다. 당시에는 발표자료 1부와 기술제안서 원본·사본을 요구했습니다. 공고마다 부수와 제출 방법을 따로 읽으세요.</p>${picture('tongyeong')}</div></details>`;
 $('#tools').innerHTML=head(3,'다른 사람은 어떻게 보여 줬을까요?','설치할 필요 없이 아래 활용 예시를 누르세요. 같은 자료에서 어떤 점을 참고할지 먼저 정합니다.')+tools.map((_,i)=>toolCard(i)).join('')+note+
 `<div class="split later"><div><h3>GitHub에서 찾는 세 곳</h3>${githubSteps}${external('https://github.com/search?q=frontend-slides&type=repositories','검색 결과')}</div><div>${image(src+'show/github.png','Frontend Slides의 실제 GitHub 화면')}<p class="source">2026년 12월 23일에 본 공개 화면입니다. 도구 이름과 오른쪽 설명에 주목하세요.</p></div></div>
 <details class="extra"><summary>스킬, 플러그인, 공개 양식은 무엇인가요?</summary>${skills}</details><aside id="break">15:20–15:30　　10분 쉬고 만나요.</aside>`;
 $('#compare').innerHTML=head(5,'AI가 쓴 문장을 보고서에 맞게 고칩니다','화려한 색, 반복되는 상자나 추상적인 표현이 근거를 가릴 때가 있습니다. 두 화면에서 어느 쪽이 읽기 편한지 고르세요.')+'<div id="swap"></div>';drawCompare();
 $('#create').innerHTML=task(1)+`<h3 class="sub">20분 동안 어떤 순서로 말할까요?</h3><p>본편 20장은 수업에서 정한 구성입니다. 발주처가 지정한 장수는 없습니다. 약어표와 질문에 대비한 자료는 별첨에 둡니다.</p>${structure}<details class="extra"><summary>본편 1장부터 20장까지 다룰 내용</summary><ol class="topics">${topics.map(x=>'<li>'+x+'</li>').join('')}</ol></details><p class="note">${tip} 발표 시간은 추후 통보될 수 있습니다. 검토용 PPT를 오늘 실제로 제출하지 않습니다.</p>`;
 $('#revise').innerHTML=task(2);
 $('#finish').innerHTML=head(8,'발표 전에 함께 확인합니다','현재 화면에서만 표시됩니다. 하나씩 짚어 보며 같은 조의 자료를 검토하세요.')+testRows+'<p class="note">마지막으로 옆 사람에게 30초 동안 설명해 보세요. “우리의 경험이 어디까지 연결되고, 어떤 자료가 더 필요합니까?”</p>';
 $('#sessions').innerHTML=Array.from({length:8},(_,i)=>`<a href="${i===4?'#top':'../index.html'+(i?'?day='+(i+1):'')}" ${i===4?'aria-current="page"':''}>${i+1}회</a>`).join('');
}

const split=(a,b)=>`<div class="split"><div>${a}</div><div>${b}</div></div>`;
const p=s=>`<p>${s}</p>`;
const view=(n,title,body,anchor=agenda[n][2])=>({n,title,body,anchor});
const step=i=>view(tasks[i].time,`실습 ${i+1}. ${tasks[i].title}`,()=>split(`<ol>${tasks[i].steps.map(s=>'<li>'+s+'</li>').join('')}</ol>`,
  `<div class="request">${i===2?options()+'<p data-question>'+choices[picked][1]+'</p>':p(shortAsk(i))}${askBar(i)}</div>`));
const toolPic=(i,filename,title)=>`<button data-tool="${i}" class="shot"><img src="${src}reference/${filename}" alt="${title}"><span>예시 크게 보기 ＋</span></button>`;
const deck=[
  view(0,'실제 공고로 만드는 해천 제안 발표',split(`<h3>해천이 해저케이블을 설치한 경험을 이번 사양설계 제안에서 어떻게 설명할까요?</h3><div class="join">${qr}<p>해천 5회차 교재<br>12월 24일 목요일<br>14:00–17:00</p></div>`,labPhoto(0)),'top'),
  view(0,'오늘 직접 만드는 것은 제안 발표 한 편입니다',info([['실습 1','지정된 공고 한 건을 3회차 해천 자료와 연결합니다.'],['실습 2','Claude Code에서 기술평가위원에게 설명할 20분 발표용 PPT를 만듭니다.'],['실습 3','평가위원의 질문을 받아 근거가 약한 부분을 수정합니다.']])+p('공개 자료만 사용합니다. 실제 입찰 신청이나 자료 전송은 하지 않습니다.')),
  ...[[0,1],[2,3]].map((ids,i)=>view(0,i?'조건을 바꾸면 무엇이 달라질까요?':'그림과 그래프로 설명하는 현장 업무',split(...ids.map(j=>labPhoto(j)+'<h3>'+examples[j][1]+'</h3>'+p(examples[j][2])))+'<small>'+training+'</small>')),
  view(1,'해상풍력 설계 공고 한 건을 읽습니다',origin),
  view(1,'Claude Code에서 입력칸을 찾으세요',split(info([['먼저','지난번 ‘오늘공고’ 폴더를 엽니다. 없으면 새 작업 폴더에서도 됩니다.'],['붙여넣기','복사한 뒤 입력칸 ②에서 Ctrl과 V를 함께 누릅니다.'],['보내기','공고와 회사 자료가 보이면 Enter를 누릅니다.']]),image('../assets/ui-input.webp','Claude Code 입력칸과 보내기'))),
  step(0),
  view(1,'조회 결과가 없어도 계속할 수 있습니다',p(tasks[0].rescue)+info([['실시간 조회 성공','공고번호 끝자리 17038과 정정 여부를 확인하세요.'],['조회 실패 또는 마감','12월 23일 확인본을 사용했는지 살펴봅니다.'],['확인할 칸','제주 파력시험장 시공 경험 옆에 필요한 증빙이 있나요?']])+btn('data-read="company"','회사 자료 열기')),
  view(2,'전기를 어디에서 어디로 보내나요?',p('GIS는 가스절연개폐장치입니다. 두 발전기 집단은 연결 대상과 케이블 종류가 다릅니다.')+paths+'<small>과업지시서 1장 4항의 연결 관계를 단순화했습니다.</small>'),
  view(2,'현장 경험이 어느 부분에 도움이 될까요?',matrix+btn('data-read="company"','해천 자료 열기')),
  view(2,'시공 실적만으로 상세설계가 확인될까요?',info([['공고문 3쪽','해상풍력 설비 또는 구조물 관련 상세설계 가능 여부를 확인합니다.'],['해천 공개 실적','파력시험장 케이블 공사와 해상풍력 외부망 건설 이력이 있습니다.'],['추가로 필요한 자료','설계 계약 범위, 담당 기술자와 실적증명서를 요청합니다. 참여 자격은 아직 미확인입니다.']])+links),
  view(2,scoreTitle,scorecard+p('기술평가 85점 이상이 적격입니다. 적격자 중 예정가격 이하 최저가로 낙찰자를 정합니다.')),
  view(2,'파일 제출과 발표용 인쇄물을 구별합니다',split(submission,picture('submit'))+'<small>공고문 3쪽과 과업지시서 3장의 제출 안내를 함께 읽고 발주처에 확인합니다.</small>'),
  view(3,'공개 도구와 양식에서 무엇을 볼까요?',skills+note),
  view(3,'GitHub 화면에서 만든 사람과 설명 찾기',split(githubSteps,image(src+'show/github.png','Frontend Slides의 GitHub 화면'))),
  view(3,'Open Design에서 고르는 두 가지 표현',split(toolPic(0,'weekly.png','주간 지표 예시')+p('몇 개의 수치를 비교할 때'),toolPic(0,'blueprint.png','구성도 예시')+p('연결 경로를 설명할 때'))+p('오른쪽 그림의 작은 상자에서 글자가 밖으로 나간 곳도 찾아보세요.')),
  view(3,'Impeccable로 보는 수정 전과 후',split(toolPic(1,'impeccable-before.webp','개선 전'),toolPic(1,'impeccable-after.webp','개선 후'))+p('사진과 글자의 비중을 바꾸니 가장 먼저 읽히는 내용이 달라졌나요?')),
  view(3,'웹 발표와 편집용 PPT는 언제 쓸까요?',split(toolPic(2,'frontend.png','Frontend Slides 제목 예시'),info([['Frontend Slides','웹에서 화면을 넘기며 내용을 설명합니다.'],['문서 플러그인','Anthropic의 document-skills에는 PDF, 엑셀, PPT, 워드용 스킬이 들어 있습니다.'],['이번 공고','인쇄한 자료에서도 관계가 드러나는 정지 그림을 요청합니다.']]))),
  view(4,'10분 쉬고 15시 30분에 돌아옵니다',`<div class="join">${qr}<p>실습 1의 공고와 회사 자료가 있는 대화를 그대로 두세요.</p></div>`),
  ...contrast.map((s,i)=>view(5,s,compare(i)+p(about[i]))),
  view(6,'20분을 어떻게 나눠 말할까요?',structure+'<small>수업용 본편 20장입니다. 약어표와 추가 질문에 대비한 자료는 별첨으로 둡니다.</small>'),
  view(6,'설계 방법을 설명하려면 어떤 자료가 필요할까요?',info([['발주처 제공 예정','플랫폼과 가상 터빈 위치, 변전소 접속점, 해저면 토양 정보'],['설계에서 검토할 값','길이, 무게, 도체 단면적과 허용전류는 검토 대상입니다. 수치를 임의로 채우지 않습니다.'],['결과물','사양 선정 근거, 검토 기록과 보완 절차를 설명하고 국문·영문 결과보고서로 연결합니다.']])),
  step(1),
  view(6,'저장한 파일에서 세 곳을 확인하세요',info([['표지와 본문','표지에만 해천을 표기하고 본문에서는 본 제안사라고 썼나요?'],['사업 이해','부유식 6기에 확장용 2기가 포함됐나요? 고정식 3기의 연결 경로는 따로 보이나요?'],['수행 계획','무엇을 검증하고 어떤 기록을 남길지 구체적으로 썼나요?']])+p('대화에 파일 이름만 있다면 실제로 저장한 폴더와 미리보기를 요청하세요.')),
  step(2),
  view(7,'위원이 “그 근거는 어디 있습니까?”라고 묻는다면',info([['주장','해저케이블 현장 경험을 연결부 검토에 활용하겠습니다.'],['근거','파력시험장 다이나믹 해저케이블 공사 이력이 있습니다.'],['확인 요청','설계 담당 범위는 계약서와 실적증명서로 확인하겠습니다.']])+p('초안과 수정본에서 근거 없이 늘어난 숫자나 확정된 인력이 있는지 봅니다.')),
  view(8,'마지막으로 일곱 가지를 점검합니다',testRows),
  view(8,'30초 안에 우리 제안을 설명해 보세요',split('<h3>해천의 어떤 경험이 이번 과업에 도움이 되나요?</h3>'+p('확인된 경험 하나와 추가로 받을 증빙 하나를 옆 사람에게 설명하세요.'),'<div class="join">'+qr+'<p>5회차 교재<br>실습 문장과 공고 근거 다시 보기</p></div>'))
];
let slide=0,last,timeout;
const modal=$('#viewer'),panel=$('#modal-body');
function message(t){clearTimeout(timeout);$('#status').textContent=t;timeout=setTimeout(()=>$('#status').textContent='',3200)}
function openModal(title,body,kind=''){
 last=document.activeElement;modal.className=kind;
 $('#modal-title').textContent=title;panel.innerHTML=body;panel.scrollTop=0;
 if(!modal.open)modal.showModal();
 $('#close').focus({preventScroll:true});
}
modal.addEventListener('close',()=>{panel.replaceChildren();if(last?.isConnected)last.focus({preventScroll:true})});
$('#close').onclick=()=>modal.close();
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
async function copying(id){
 const text=textFor(id);
 try{await navigator.clipboard.writeText(text)}
 catch{
  const input=document.createElement('textarea');input.value=text;input.style='position:fixed;inset:0;opacity:0';
  (modal.open?modal:document.body).append(input);input.select();
  let ok=false;try{ok=document.execCommand('copy')}catch{}input.remove();
  if(!ok){openModal('선택한 문장을 Ctrl+C로 복사하세요','<textarea aria-label="복사할 문장" readonly>'+esc(text)+'</textarea>');panel.querySelector('textarea').select();return}
 }
 if(modal.open) modal.close(); message('복사했습니다. Claude Code 입력칸에서 Ctrl + V를 누르세요.');
}
function route(){
 if(modal.open)modal.close();
 const hash=location.hash.slice(1),match=/^ppt\/(\d+)$/.exec(hash);
 const old={review:'practice','kclep-work':'notices','excel-work':'tools','month-practice':'try-1','batch-practice':'gallery','time-source':'notices','time-result':'finish','source-practice':'try-1','guard-practice':'compare','scope-practice':'compare'};
 const to=Object.hasOwn(old,hash)?old[hash]:hash;
 $('#deck').hidden=!match;$('#book').hidden=!!match;
 document.body.classList.toggle('presenting',!!match);
 if(!match){
   slide=0; document.title='5회차 · 해천 제안 발표 | 해천 임직원 교육';
   if(!hash||hash==='top')window.scrollTo(0,0);
   else document.getElementById(to)?.scrollIntoView({block:'start'});
   return
 }
 slide=Math.min(deck.length,Math.max(1,Number(match[1])));
 const v=deck[slide-1],a=agenda[v.n];
 $('#slide').innerHTML=`<article><h1>${v.title}</h1>${typeof v.body==='function'?v.body():v.body}</article>`;
 $('#slide').scrollTop=0;
 $('#slide').dataset.page=String(slide);
 $('#part').textContent='5회　/　'+a[1]+'　 '+a[3];
 $('#count').textContent=slide+' / '+deck.length;
 $('#track').style.width=slide/deck.length*100+'%';
 $('#back').href='#'+v.anchor;$('#prev').disabled=slide===1;
 $('#next').textContent=slide===deck.length?'교재로 →':'다음 →';
 document.title=slide+'장 · '+v.title;
 syncChecks();window.scrollTo(0,0);
}
function go(n){
 if(n<1)return;
 const to=n>deck.length?'#finish':'#ppt/'+n;
 history.replaceState(null,'',to);route();
}
$('#prev').onclick=()=>go(slide-1);$('#next').onclick=()=>go(slide+1);
$('#list').onclick=()=>openModal('발표 차례',deck.map((v,i)=>btn('data-go="'+(i+1)+'"',(i+1)+'　'+v.title,'jump')).join(''));
$('#full').onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{message('브라우저의 전체 화면 메뉴를 이용하세요.')}};
document.addEventListener('fullscreenchange',()=>$('#full').textContent=document.fullscreenElement?'전체 화면 종료':'전체 화면');
document.addEventListener('keydown',e=>{
 if(modal.open||!slide||e.altKey||e.metaKey||e.ctrlKey)return;
 if(e.target.closest('input,button,a')&&['Enter',' '].includes(e.key))return;
 const target=({ArrowRight:slide+1,PageDown:slide+1,' ':slide+1,ArrowLeft:slide-1,PageUp:slide-1,Home:1,End:deck.length})[e.key];
 if(e.key==='Escape'){location.hash=$('#back').hash;return}
 if(typeof target==='number'){e.preventDefault();go(target)}
});
const checked=new Set();
function syncChecks(){
 all('[data-check]').forEach(c=>c.checked=checked.has(c.dataset.check));
 all('.checks output').forEach(o=>o.textContent=checked.size+' / '+checks.length+' 확인');
}
document.addEventListener('change',e=>{if(e.target.matches('[data-check]')){const c=e.target;checked[c.checked?'add':'delete'](c.dataset.check);syncChecks()}});
document.addEventListener('click',e=>{
 const el=e.target.closest('button');if(!el)return;
 const d=el.dataset;
 if(el.matches('.enlarge')){
   const state=el.getAttribute('aria-pressed')==='false';
   panel.querySelectorAll('.enlarge').forEach(x=>x.setAttribute('aria-pressed',String(state && el===x)));
   el.parentElement.scrollIntoView({block:'nearest'});
 }
 if(d.copy!==undefined)copying(d.copy);
 if(d.help!==undefined)openModal('Claude Code에 붙여넣기',help);
 if(d.qr!==undefined)openModal('해천 5회차 접속',`<div class="qrbox">${qr}<p>zeusk302-png.github.io/hc/5/</p></div>`,'compact');
 if(d.photo)openModal(el.querySelector('img').alt,`<img class="full-img" src="${esc(d.photo)}" alt="${esc(el.querySelector('img').alt)}">`,'zoom');
 if(d.lab!==undefined){
   const a=examples[+d.lab];
   openModal('가상 사례　/　'+a[1],`<iframe src="${src}lab/index.html#${a[0]}" title="${a[1]}" allow="fullscreen"></iframe>`,'lab');
 }
 if(d.pick!==undefined){picked=+d.pick;all('[data-pick]').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.pick===picked));all('[data-question]').forEach(x=>x.textContent=choices[picked][1])}
 if(d.swap!==undefined){pair=+d.swap;drawCompare();$('#swap [aria-pressed=true]').focus({preventScroll:true})}
 if(d.go){modal.close();go(+d.go)}
 if(d.reset!==undefined){checked.clear();syncChecks()}
 if(d.tool!==undefined){const i=+d.tool;openModal(tools[i][0]+' 활용 예시',examplesForTool(i),'reference')}
 if(d.read){
   const k=d.read,full=k==='company'?company:k==='tender'?tender:textFor(k);
   openModal(k==='company'?'3회차 회사 자료와 이번 과업에 적용할 때의 주의점':k==='tender'?'공고와 과업지시서 요약':'실습 '+k+'에서 복사할 문장',`<div class="fulltext">${esc(full)}</div>`+(/^[123]$/.test(k)?copy(k):''));
 }
});
book();window.addEventListener('hashchange',route);route();
})();
