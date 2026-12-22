// 수강생 교재와 발표의 도입부가 같은 사례를 쓴다.
(() => {
  'use strict';
  const day = Number(new URLSearchParams(location.search).get('day'));
  if (![4,5].includes(day)) return;
  const cases = [...window.HC_EXCEL_OPS,...window.HC_EXCEL_MONEY,...window.HC_EXCEL_FIELD];
  const groups = [
    ['자료 정리','현장 이름 통일, 날짜와 금액 정리, 파일 합치기'],
    ['수식·검산','조건별 합계, 코드로 단가 찾기, 빠진 행 찾기'],
    ['영수증·매입','카드 결제액 계산, 전표 대조, 미수금 정리'],
    ['근태·급여','근무 시간 대조, 누락 확인, 전월 수당 비교'],
    ['현장·보고','입고 잔량, 견적 비교, 피벗표와 마감 보고']
  ];
  const initial = day===4 ? 8 : 12;
  const esc = val => String(val).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const pad = i => String(i+1).padStart(2,'0');
  const common = '내가 제공한 사본만 읽고 원본은 그대로 둬. 필요한 파일이나 열이 없으면 빠진 항목을 알려 주고 멈춰. 기존 결과는 덮어쓰지 마.';
  const final = '결과에는 확인이 필요한 이유와 원본 행 번호를 남겨 줘. 직접 검산한 항목과 확인하지 못한 항목을 구분해 줘. 승인·발송·지급·신고는 하지 마.';
  function demo(c) { return '아래 가상 자료만 사용해 줘. 파일은 따로 열지 마.\n'+c.ask+'\n\n'+c.sample; }
  function work(c) { return common+'\n'+c.work+'\n'+final; }
  function downloadText() {
    const lines=['해천 4·5회차   |   클로드로 할 수 있는 엑셀 업무 20가지',
      '연습할 때는 ‘가상 자료로 연습’ 아래의 요청문과 표를 함께 복사하세요.',
      '업무에 적용할 때는 회사에서 허용한 자료만 사용하고 개인정보를 지운 사본으로 먼저 시험하세요.',
      '파일을 만들 수 있는 환경에서 실제 파일명과 열 이름을 맞춰 주세요. 예시 결과는 강의용 검산 기준입니다.'];
    cases.forEach((c,i)=>{
      if(i%4===0) lines.push('','━━━━━━━━━━  '+groups[i/4][0]+'  ━━━━━━━━━━');
      lines.push('',pad(i)+'  '+c.title,c.task,c.input,'','[가상 자료로 연습]',demo(c),'','[예상 결과]',c.result,'[직접 확인]',c.check,'','[내 파일용 요청문]',work(c),'');
    });
    return lines.join('\n').replace(/\n/g,'\r\n');
  }
  function table(sample) {
    return sample.split('\n\n').map(block=>{
      const rows=block.split('\n');
      const label=rows.length>1&&!rows[0].includes('\t') ? rows.shift() : '';
      return '<div class="xw-scroll" tabindex="0" aria-label="가상 원본 표"><table>'+
        (label?'<caption>'+esc(label)+'</caption>':'')+
        '<thead><tr>'+rows.shift().split('\t').map(t=>'<th scope="col">'+esc(t)+'</th>').join('')+
        '</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.split('\t').map(t=>'<td>'+esc(t)+'</td>').join('')+'</tr>').join('')+
        '</tbody></table></div>';
    }).join('');
  }
  const button = (label,prompt) => '<button type="button" data-prompt="'+esc(prompt)+'">'+label+'</button>';
  function mount() {
    const parent = document.getElementById('contents');
    parent.insertAdjacentHTML('beforebegin',
      '<section class="g-wrap" id="excel-work" aria-labelledby="xw-title">'+
      '<div class="xw-head"><div><p>수업을 시작하며　/　업무 20가지</p><h2 id="xw-title">클로드로 할 수 있는 엑셀 업무</h2></div>'+
      '<div><button type="button" id="xw-save">전체 예문 저장 ↓</button><a href="#contents">수업 차례로 →</a></div></div>'+
      '<p class="xw-how">오늘은 한 가지만 해 봅니다. <b>예제와 요청문 복사</b>를 눌러 클로드에 붙여넣고, 답이 오면 <b>예상 결과와 검산 방법</b>을 펼쳐 보세요. 파일 없이 연습할 수 있습니다.</p>'+
      '<div class="xw-groups" role="group" aria-label="업무 분류">'+groups.map(([g],i)=>'<button type="button" data-group="'+i+'">'+g+'</button>').join('')+'</div>'+
      '<div class="xw-body"><div class="xw-side"><div id="xw-index" role="group" aria-label="업무 선택"></div>'+
      '<p>다른 업무가 궁금하면 위에서 분류를 바꿔 보세요. 모든 예제는 가상 자료입니다.</p>'+
      '<button type="button" id="xw-reset">'+day+'회 대표 예제로 돌아가기</button></div>'+
      '<article id="xw-detail" aria-labelledby="xw-case"></article></div>'+
      '<div class="xw-note"><p><b>내 파일로 할 때</b>　회사에서 사용을 허용한 사본에서 이름·계좌번호 등 개인정보를 지우세요. 원본 파일 수, 행 수, 합계와 예외 몇 건은 직접 대조하세요. 이 화면은 클로드나 회사 시스템에 자료를 보내지 않습니다.</p>'+
      '<a href="https://support.claude.com/ko/articles/12111783" target="_blank" rel="noopener noreferrer">클로드 파일 기능 안내 ↗</a></div></section>');
    const root=document.getElementById('excel-work');
    const index=root.querySelector('#xw-index');
    const detail=root.querySelector('#xw-detail');
    let currentGroup=-1;
    function choose(i) {
      const item=cases[i], group=Math.floor(i/4);
      if(group!==currentGroup) {
        currentGroup=group;
        root.querySelectorAll('[data-group]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.group===group)));
        index.innerHTML=cases.slice(4*group,4*group+4).map((c,n)=>{
          const id=4*group+n;
          return '<button type="button" data-job="'+id+'"><span>'+pad(id)+'</span>'+esc(c.title)+'</button>';
        }).join('');
      }
      index.querySelectorAll('[data-job]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.job===i)));
      detail.innerHTML='<h3 id="xw-case" aria-live="polite">'+esc(item.title)+'</h3>'+
        '<p>'+esc(item.task)+'</p><div class="xw-data">'+table(item.sample)+'</div>'+
        '<div class="xw-request"><p>'+esc(item.ask)+'</p>'+button('예제와 요청문 복사',demo(item))+'</div>'+
        '<details class="xw-result"><summary>예상 결과와 검산 방법</summary><p>'+esc(item.result)+'</p><p><b>직접 확인</b>　'+esc(item.check)+'</p></details>'+
        '<details class="xw-work"><summary>내 엑셀 파일에 적용하려면</summary><p><b>준비할 자료</b>　'+esc(item.input)+'</p>'+
        '<p>파일을 첨부하거나 Claude Code에서 실습용 사본이 있는 폴더를 여세요. 아래 파일명과 열 이름을 실제 이름에 맞추세요. 파일 생성이 어려우면 표와 수식을 대화창에 받으세요.</p>'+
        '<p class="xw-prompt">'+esc(work(item))+'</p>'+button('내 파일용 요청문 복사',work(item))+'</details>';
    }
    root.addEventListener('click',e=>{
      const b=e.target.closest('button');
      if(!b) return;
      if (b.dataset.group!==undefined) choose(+b.dataset.group*4);
      if (b.dataset.job!==undefined) choose(+b.dataset.job);
      if(b.id==='xw-reset') choose(initial);
      if(b.id==='xw-save'){
        const link=document.createElement('a');
        const url=URL.createObjectURL(new Blob(['\uFEFF',downloadText()],{type:'text/plain;charset=utf-8'}));
        link.href=url;
        link.download='해천_클로드_엑셀업무_20가지.txt';
        document.body.append(link);
        link.click();
        link.remove();
        setTimeout(()=>URL.revokeObjectURL(url),30000);
      }
    });
    choose(initial);
  }
  const isCard=day===4;
  const intro={
    id:'excel-work',label:'엑셀 업무',min:0,
    pages:[
      {deckOnly:true,title:'클로드로 할 수 있는 엑셀 업무',body:'매달 엑셀을 열면 가장 먼저 무엇을 하시나요? 반복해서 손으로 맞추는 표를 하나 떠올려 보세요.',visual:'excelOverview',links:[['업무 20가지와 요청문 열기','#excel-work']]},
      {deckOnly:true,title:isCard?'OCR로 읽은 영수증에서 카드액 찾기':'합계가 같으면 급여도 맞을까요?',body:isCard?'OCR(오씨알)은 사진 속 글자와 숫자를 읽는 광학 문자 인식입니다. 읽은 숫자 중 카드로 낸 금액을 고르고 취소분을 빼는 일은 다음 단계입니다.':'“사번별로 급여에 반영한 시간에서 근태 시간을 빼 줘. 합계가 같아도 차이가 난 직원은 모두 보여 줘.”',visual:'excelDemo',links:isCard?[['영수증 사진으로 OCR 이해하기','#ocr-basics'],['요청문 보기','#excel-work']]:[['가상 자료와 요청문 복사하러 가기','#excel-work']]}
    ]
  };
  function excelOverview(){
    return '<div class="xw-overview">'+groups.map(([g,detail],i)=>'<div'+(i===Math.floor(initial/4)?' class="today"':'')+'><b>'+esc(g)+'</b><span>'+esc(detail)+'</span></div>').join('')+'</div>';
  }
  function excelDemo(){
    const rows=isCard?[['승인','결제 내역'],['8101','48,000원 − 쿠폰 5,000원 − 포인트 3,000원'],['8102','60,000원 중 현금 20,000원'],['8103','8101 카드 승인 전액 취소'],['8104','총 55,000원 · 카드액 가림']]:
        [['사번','근태','ERP 급여'],['E002','480분','360분'],['E003','720분','840분'],['합계','1,200분','1,200분']];
    const explanation=isCard?'8101과 8103이 상쇄됩니다. 8102의 카드 40,000원만 남고 8104는 재촬영을 요청합니다.':'E002는 120분 부족하고 E003은 120분이 많습니다. 두 사람의 근태 조정 내역을 각각 확인합니다.';
    return '<div class="xw-live">'+table(rows.map(row=>row.join('\t')).join('\n'))+
      '<button type="button" data-xw-show aria-expanded="false">검산 결과 보기</button><p hidden>'+explanation+'</p></div>';
  }
  document.addEventListener('click',event=>{
    const b=event.target.closest('[data-xw-show]');
    if (!b) return;
    const open=b.getAttribute('aria-expanded')!=='true';
    b.setAttribute('aria-expanded',String(open));
    b.nextElementSibling.hidden=!open;
    b.textContent=open?'검산 결과 접기':'검산 결과 보기';
  });
  window.HC_EXCEL_WORK={mount,intro,visuals:{excelOverview,excelDemo}};
})();
