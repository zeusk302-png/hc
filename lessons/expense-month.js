// ZIP의 근거 JSON에서 생성한 동일한 가상 데이터를 발표와 교재에서 각각 조작한다.
(() => {
  'use strict';
  const day = Number(new URLSearchParams(location.search).get('day'));
  if (![4,5].includes(day)) return;
  const purchase = day === 4;
  const data = window.HC_MONTHLY?.[purchase ? '매입':'근태'];
  const key = purchase ? '승인번호':'사번';
  const labels = ['두 원본',key+'별 대조','보완 후','조회 실패'];
  const esc = v => String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const amount = n => n.toLocaleString('ko-KR');
  const diff = n => (n>0?'+':'')+amount(n);
  const guide = [
    purchase?'S-102와 S-103은 같은 업체의 22만 원짜리 거래입니다. ERP에 두 번호가 모두 있나요?':'E02와 E03의 시간을 각각 대조하세요. 두 사람의 시간 차이를 더하면 어떻게 될까요?',
    purchase?'S-102에 V-02와 V-03이 연결됐습니다. S-103에 연결된 전표는 없습니다. 두 전표의 원본을 요청하세요.':'E02는 2시간 적고 E03은 2시간 많습니다. 근태 마감본과 이월·조정 내역을 확인하세요.',
    purchase?'담당자 확인본에서 V-03의 승인번호가 S-103으로 바뀌었습니다. 전표를 삭제하지 않았습니다.':'이월·조정이 없다는 가상 회신과 새 산정표를 확인했습니다. 식대 검토에는 별도 회신이 필요합니다.',
    'ERP에서 응답을 받지 못했습니다. 합계와 대조를 보류하고, 기간과 조회 권한을 확인하세요. 이전 결과도 쓰지 않습니다.'
  ];
  function source(packet, right) {
    const field = purchase ? '합계금액': right ? '반영시간':'마감시간';
    const head = purchase ? (right?'ERP 전표':'홈택스 매입') : (right?'ERP 급여 산정':'다우오피스 근태');
    return '<table><caption>'+head+'</caption><thead><tr><th scope="col">'+key+
      '</th><th scope="col">'+(purchase?'금액':'시간')+'</th></tr></thead><tbody>'+
      packet.행.map(row=>'<tr><th scope="row">'+esc(row[key])+
        (right?'<small>'+esc(row[purchase?'전표':'산정행'])+'</small>':'')+
        '</th><td>'+amount(row[field])+'</td></tr>').join('')+'</tbody></table>';
  }
  function detail(pass) {
    const {요약:info,대조:rows,원천:first,ERP:second}=data[pass===2?'보완':'최초'];
    const failed=pass===3;
    const balance = '<div class="em-sum"><span>'+(purchase?'매입 · 세액 포함':'12월 연장근로')+'</span><b>'+
      (failed?'검토 보류':amount(info.원천합계)+info.단위+' = '+amount(info.ERP합계)+info.단위)+'</b></div>';
    let body;
    if (!pass) {
      body='<div class="em-inputs">'+source(first,false)+source(second,true)+'</div>';
    } else if (failed) {
      body='<div class="em-block"><b>조회 실패 ≠ 거래 0건</b><p>원천 '+first.총건수+'건　/　ERP 미수신</p><p>새 대조표를 만들지 않습니다.</p></div>';
    } else {
      body='<table class="em-output"><caption>'+info.조회월+'　·　'+(pass===1?'최초':'담당자 확인본')+
        '　·　차이 = ERP − 원천</caption><thead><tr><th scope="col">'+key+
        '</th><th scope="col">원천</th><th scope="col">ERP</th><th scope="col">차이</th></tr></thead><tbody>'+
        rows.map(row=>'<tr><th scope="row">'+esc(row[key])+'</th><td>'+amount(row.원천합계)+'</td><td>'+amount(row.ERP합계)+
          '</td><td class="'+(row.상태==='일치'?'ep-clear':'ep-warning')+'">'+diff(row.차이)+'</td></tr>').join('')+
        '</tbody></table><div class="em-status">일치 '+info.일치+'건　·　확인 필요 '+info.확인필요+'건</div>';
    }
    return balance+body+'<p class="ep-note">'+guide[pass]+'</p>';
  }
  window.HC_MONTH_LAB = () => {
    if(!data) return '<p>교재의 월말자료를 읽지 못했습니다. 대조를 보류합니다.</p>';
    return '<figure class="ep-example em-review"><figcaption>'+(purchase?'매입 세금계산서와 전표':'근태와 급여 산정 시간')+
      '<small>가상 자료</small></figcaption><div class="ep-options" role="group" aria-label="대조 단계">'+
      labels.map((label,i)=>'<button type="button" data-month="'+i+'" aria-pressed="'+(i===0)+'">'+label+'</button>').join('')+
      '</div><div class="em-content" role="status" aria-live="polite" aria-atomic="true">'+detail(0)+'</div></figure>';
  };
  document.addEventListener('click',event=>{
    const button=event.target.closest('button[data-month]');
    if(!button) return;
    const box=button.closest('.em-review');
    box.querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',String(el===button)));
    box.querySelector('.em-content').innerHTML=detail(Number(button.dataset.month));
  });
})();
