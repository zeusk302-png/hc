(() => {
'use strict';
const $ = id=>document.getElementById(id);
const buttons = key=>Array.from(document.querySelectorAll('[data-'+key+']'));
const select = (key,n)=>buttons(key).forEach(el=>el.setAttribute('aria-pressed', Number(el.dataset[key])===n));
const amount = n=>Math.abs(n).toLocaleString('ko-KR')+'만 원';
const row=(label,val)=>'<div class="row"><span>'+label+'</span><b>'+val+'</b></div>';
const pages={
 progress:['계획한 만큼 공사가 진행됐을까요?','월을 누르면 계획과 실제 완료 구간, 사용 금액을 함께 볼 수 있습니다.'],
 delay:['작업조를 늘리면 일정과 비용은 어떻게 달라질까요?','남은 기간은 21일, 총예산은 1억 2천만 원입니다. 작업조 수와 쉬는 날을 바꿔 보세요.'],
 cable:['배가 움직이면 케이블은 어디에 놓일까요?','노란 선을 따라가 보세요. 장면을 고르거나 처음부터 이어 볼 수 있습니다.'],
 safety:['이 사진을 현장 소식지에 실어도 될까요?','외부에도 공개되는 소식지입니다. 응답을 하나 골라 사진에 어떤 정보가 남는지 확인해 보세요.']
};
const monthData=[
 // 월, 누적 계획, 월중 완료, 월중 집행액(만원)
 [7,8,7,1020],[8,20,12,1430],[9,33,11,1280],[10,45,13,1620],[11,58,12,1390],[12,70,7,860]
];
let completed=0,spent=0,month=5;
const records=monthData.map(([m,target,done,cost])=>({m,target,done,cost,total:completed+=done,paid:spent+=cost}));
$('months').innerHTML=records.map(({m},i)=>'<button data-month="'+i+'">'+m+'월</button>').join('');
buttons('month').forEach(el=>el.onclick=()=>drawChart(Number(el.dataset.month)));
function drawChart(n=month){
 month=n;
 const rec=records[n];
 const {m,target,total,paid,done,cost}=rec;
 select('month',n);
 $('measure').innerHTML='<div>'+m+'월 공정률<strong>'+total+'%</strong></div><div>계획과 차이<strong>'+(target-total)+'%p 미달</strong></div><div>누적 집행액<strong>'+amount(paid)+'</strong></div>';
 $('month-title').textContent=m+'월 '+(m===12?'20일':'말')+' 기준';
 $('rows').innerHTML=row('계획 / 실제 완료',target+'구간 / '+total+'구간')+row('이달 완료',done+'구간')+row('이달 집행액',amount(cost));
 const compact=$('plot').clientWidth<510;
 const w=compact?410:700,H=compact?236:254;
 const stride=compact?(w-6)/6:(w-46)/6;
 const X=i=>Math.round((compact?3:46)+(i+.5)*stride),Y=v=>H-19-(H-45)*v/80;
 const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
 const lines=[0,20,40,60,80].map(v=>'<path d="M'+(compact?32:48)+' '+Y(v)+'H'+w+'" stroke="#d5dede"/><text x="0" y="'+(Y(v)+5)+'" fill="#4d646a">'+v+'%</text>').join('');
 const pts=k=>records.map((r,i)=>X(i)+','+Y(r[k])).join(' ');
 const x=X(n), y=Y(total);
 $('plot').innerHTML='<svg viewBox="0 0 '+w+' '+H+'" role="img" aria-label="7월부터 12월까지 계획과 실적 추이. 자세한 월별 수치는 아래 월별 공정표에서 확인하세요." style="font-size:'+(compact?15:17)+'px">'+lines+
  '<polygon points="'+X(0)+','+Y(0)+' '+pts('total')+' '+X(5)+','+Y(0)+'" fill="#66c2ac" fill-opacity=".19"/>'+
  '<polyline points="'+pts('target')+'" fill="none" stroke="#70868e" stroke-width="3" stroke-dasharray="8,5"/>'+
  '<polyline points="'+pts('total')+'" fill="none" stroke="#006f6a" stroke-width="4"/>'+
  records.map((r,i)=>dot(X(i),Y(r.target),4,'#70868e')+dot(X(i),Y(r.total),5,'#006f6a')).join('')+
  '<path d="M'+x+' '+(Y(target)-4)+'V'+Y(0)+'" stroke="#006f6a" stroke-dasharray="3,4"/>'+dot(x,y,10,'#006f6a')+dot(x,y,5,'white')+
  '<text x="'+x+'" y="'+(Y(target)-12)+'" text-anchor="middle" font-size="19" font-weight="bold" fill="#536970">'+target+'%</text>'+
  '<text x="'+x+'" y="'+(y+31)+'" text-anchor="middle" font-size="21" font-weight="bold" stroke="#edf7f3" stroke-width="4" paint-order="stroke" fill="#006f6a">'+total+'%</text></svg>';
 $('data').innerHTML='<table aria-label="월별 누적 구간 수와 집행액"><thead><tr><th>기준일</th><th>계획</th><th>완료</th><th>이달 집행</th><th>누적 집행</th></tr></thead><tbody>'+
 records.map((r,i)=>'<tr class="'+(i===n?'current':'')+'"><td>'+r.m+'월 '+(r.m===12?'20일':'말')+'</td><td>'+r.target+'%</td><td>'+r.total+'%</td><td>'+r.cost.toLocaleString('ko-KR')+'</td><td>'+r.paid.toLocaleString('ko-KR')+'</td></tr>').join('')+
 '</tbody></table><p>금액 단위는 만 원입니다. 12월은 20일까지의 기록입니다. 예를 들어 계획 70%에서 실적 62%를 빼면 차이는 8%포인트(8%p)입니다.</p>';
}
let team=1;
const remaining=100-completed,budget=12000,limit=21;
function estimate(count,rain){
 const work=Math.ceil(remaining/(count*2)),days=work+rain;
 const labor=work*160*count,base=days*50,extra=(count-1)*550;
 return {work,days,labor,base,extra,sum:spent+labor+base+extra};
}
function meter(title,actual,plan,compare,description){
 const over=actual>plan?' class="over"':'';
 return '<div class="figures"><strong>'+title+'</strong><b'+over+'>'+compare+'</b></div><div class="indicator"><i'+over+' style="width:'+Math.min(100,70*actual/plan)+'%"></i></div><small>흰 선은 '+description+'입니다.</small>';
}
function calculate(){
 const rain=Number($('rain').value);
 const {days,work,labor,base,extra,sum}=estimate(team,rain);
 const other=3-team,alt=estimate(other,rain);
 select('team',team);
 $('rain-count').textContent=rain+'일';
 $('rain').setAttribute('aria-valuetext',rain+'일');
 $('minus').disabled=!rain;$('plus').disabled=rain===10;
 $('capacity').textContent='하루 '+(team*2)+'구간씩 진행합니다.'+(team===2?' 추가 조 준비비는 550만 원입니다.':'');
 $('outputs').innerHTML=meter('예상 '+days+'일',days,limit,days===limit?'기한에 맞춤':Math.abs(days-limit)+'일 '+(days>limit?'지연':'여유'),'기한 21일')+
 meter('총 '+amount(sum),sum,budget,sum===budget?'예산과 일치':amount(sum-budget)+(sum>budget?' 초과':' 여유'),'예산 1억 2천만 원');
 $('comparison').textContent='같은 우천 조건에서 '+other+'개 조로 바꾸면 '+Math.abs(days-alt.days)+'일 '+(days>alt.days?'빨라지고':'늦어지고')+' 총비용은 '+(sum===alt.sum?'같습니다.':amount(sum-alt.sum)+(alt.sum>sum?' 늘어납니다.':' 줄어듭니다.'));
 const parts = [['남은 구간','전체 100구간 − 완료 '+completed+'구간 = '+remaining+'구간'],
 ['작업일',remaining+'구간 ÷ 하루 '+team*2+'구간 = '+work+'일'+(team===2?' (9.5일을 올림)':'')],
 ['남은 공사 기간',work+'일 + 우천 '+rain+'일 = '+days+'일'],
 ['작업 인건비',work+'일 × '+team+'개 조 × 160만 원 = '+amount(labor)],
 ['현장 유지비',days+'일 × 50만 원 = '+amount(base)],
 ['추가 조 준비비',extra?'550만 원 (한 번)':'없음'],
 ['총비용','이미 쓴 '+amount(spent)+' + '+amount(labor)+' + '+amount(base)+(extra?' + '+amount(extra):'')+' = '+amount(sum)]];
 $('math').innerHTML=parts.map(([name,value])=>'<div class="row"><b>'+name+'</b><span>'+value+'</span></div>').join('');
}
buttons('team').forEach(el=>el.onclick=()=>{team=Number(el.dataset.team);calculate()});
$('rain').oninput=calculate;
$('plus').onclick=()=>{$('rain').stepUp();calculate()};
$('minus').onclick=()=>{$('rain').stepDown();calculate()};
$('reset').onclick=()=>{team=1;$('rain').value=4;calculate()};
const feedback=[
 ['한 번 더 살펴보세요.','얼굴과 명찰로 사람을 알아볼 수 있고, 뒤쪽 게시판에는 내부 일정도 있습니다.'],
 ['아직 두 곳이 남았어요.','명찰에 이름이 보이고, 뒤쪽 게시판에는 내부 일정이 남아 있습니다.'],
 ['검토를 요청할 준비가 됐습니다.','얼굴과 명찰, 내부 게시판을 모두 가렸습니다. 공개 범위와 승인 여부를 담당자에게 확인한 뒤 사용하세요.']
];
function mask(n){
 select('answer',n);
 $('feedback').innerHTML=n<0?'그림에서 사람을 알아볼 수 있는 단서와 사내 정보가 있는 곳을 찾아보세요.':'<b>'+feedback[n][0]+'</b>'+feedback[n][1];
 $('feedback').classList.toggle('again',n===0||n===1);
 $('cover-state').textContent=n<=0?'공유 전 원본 · 가상 삽화':n===1?'얼굴만 가린 모습':'세 곳을 가린 검토용 사본';
 $('site').setAttribute('aria-label',['얼굴, 명찰, 내부 게시판이 보입니다.','얼굴을 가려도 명찰과 게시판이 보입니다.','얼굴, 명찰, 내부 게시판을 가렸습니다.'][Math.max(0,n)]);
 window.paintSite($('site'),n);
}
buttons('answer').forEach(el=>el.onclick=()=>mask(Number(el.dataset.answer)));
$('retry').onclick=()=>mask(-1);
function render(first){
 const key=Object.hasOwn(pages,location.hash.slice(1))?location.hash.slice(1):'progress';
 const [title,intro]=pages[key];
 document.querySelectorAll('nav a').forEach(a=>{
  if(a.hash==='#'+key){a.setAttribute('aria-current','page');document.title=a.textContent+' · 솔빛항 프로젝트'}
  else a.removeAttribute('aria-current');
 });
 document.querySelector('h1').textContent=title;
 $('guide').textContent=intro;
 Object.keys(pages).forEach(name=>$('page-'+name).hidden=key!==name);
 if(key==='progress')drawChart();
 if(key==='delay')calculate();
 if(key==='safety')mask(-1);
 window.cableScene(key==='cable');
 if(!first)document.querySelector('h1').focus({preventScroll:true});
 window.scrollTo(0,0);
}
if(window.self!==window.top){
 $('back').hidden=true;
 document.body.classList.add('embedded');
}else if(location.protocol==='file:'&&!location.pathname.includes('/assets/brief/lab/')){
 $('back').textContent='솔빛항 프로젝트';$('back').href='#progress';
}
window.addEventListener('resize',()=>{if(!$('page-progress').hidden)drawChart()});
window.addEventListener('hashchange',()=>render(false));
if('scrollRestoration' in history)history.scrollRestoration='manual';
render(true);
window.addEventListener('load',()=>window.scrollTo(0,0));
})();
