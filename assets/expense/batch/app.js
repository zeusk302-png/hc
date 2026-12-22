(() => {
  'use strict';
  const offline = document.documentElement.hasAttribute('data-offline');
  const get = id => document.getElementById(id);
  const text = (id, value) => {get(id).textContent = value};
  const fmt = n => n.toLocaleString('ko-KR');
  const clean = value => String(value ?? '').trim();
  const searchKey = value => clean(value).toLowerCase().replace(/\s|,/g, '');
  const hold = '확인 필요';
  const modes = ['all', 'pending', 'after'];
  const mobile = matchMedia('(max-width:960px)');
  const limit = 8;
  const applied = new Set();
  let model, type, page, totalPages, current, mode, unit, filtered;
  let all, first, last;
  const el = (name, str) => {
    const node = document.createElement(name);
    node.textContent = str;
    return node;
  };
  function countsSelect(id, label, values, preserve) {
    const tally = new Map();
    if (id === 'team' && mode === 'after') {
      for (const row of all) tally.set(row.team,0);
    }
    const selected = preserve ? get(id).value : '';
    // 회신으로 마지막 한 건이 해결돼도 사용자가 고른 조건은 유지한다.
    if (selected) tally.set(selected,0);
    for (const value of values) {
      if (value) tally.set(value,(tally.get(value) || 0) + 1);
    }
    const options = [...tally].sort((a,b) => b[1] - a[1] || a[0].localeCompare(b[0],'ko'));
    get(id).replaceChildren(new Option(label, ''), ...options.map(([name,count]) =>
      new Option(name+' ('+fmt(count)+')', name)));
    get(id).value = selected;
  }
  function stageRows() {
    return mode === 'all' ? all : mode === 'after' ? last : first;
  }
  function chooseMode(nextMode, keepSearch=false, preserve=false) {
    mode = nextMode;
    for (const name of modes) get(name).setAttribute('aria-pressed',String(name === mode));
    const pool = stageRows();
    countsSelect('reason','사유 전체', pool.map(r=>r.reason),preserve);
    countsSelect('team',type === 'payroll' ? '소속 전체' : '현장 전체',pool.map(r=>r.team),preserve);
    text('number',type === 'payroll' ? '사번' : '거래 번호');
    text('teamHeading',type === 'payroll' ? '소속' : '현장');
    get('reply').hidden = !model.extra || (mode !== 'after' && !applied.has(type));
    get('exportRequests').hidden = mode !== 'after';
    get('rowHint').hidden = mode === 'after';
    if (!keepSearch) get('search').value = '';
    filter(preserve ? page : 1);
  }
  // 사례는 최초 접수 시점에서 판단한다. 엑셀 검산은 다운로드한 기본판의 행만 센다.
  const jobs = {
    receipts: [
      ['진해','C0015','상품 합계는 읽히지만 카드 금액은 가려졌습니다. 무엇을 요청할까요?',
       '상품 합계로 신청서 정정','카드 금액이 보이는 사진',1,'현금과 카드를 나눠 냈을 수 있습니다. 사진에 나온 합계를 카드 금액으로 옮기지 않습니다.'],
      ['부산항','C0930','취소 전표에 원승인이 빠졌습니다. 무엇부터 확인할까요?',
       '원승인 700901과 취소 내역','취소 금액을 양수로 바꾸기',0,'취소한 거래의 원승인번호와 금액을 맞춰 보고 취소는 음수로 둡니다.'],
      ['거제','C0274','한 거래가 두 번 접수됐습니다. 어떻게 처리할까요?',
       '나중 행을 지우기','담당자에게 유효한 접수 건 확인',1,'처음 신청과 정정 신청을 구분할 자료가 필요합니다. 두 이력을 모두 남깁니다.'],
      ['여수','C0275','폴더에는 사진이 있지만 접수 건은 없습니다. 다음 단계는 무엇인가요?',
       '신청서와 사진의 연결 확인','파일 번호로 자동 승인',0,'파일이 있어도 누가 어느 거래로 신청했는지 확인할 자료가 필요합니다.'],
      ['본사','C0966','거래일은 23일, 신청서에는 24일입니다. 어느 정보를 확인할까요?',
       '두 날짜가 다른 사유','다음 영업일로 일괄 변경',0,'카드 대장과 영수증의 거래일을 확인하고 신청서의 날짜가 달라진 사유를 받습니다.'],
      ['울산항','C0968','승인금액은 맞지만 사용 목적이 비었습니다. 어떤 회신이 필요한가요?',
       '같은 금액의 영수증 한 장 더','무엇을 어떤 업무에 썼는지',1,'추가 회신은 현장 소모품 구매입니다. C1088은 별도 회신이 필요합니다.']
    ],
    payroll: [
      ['본사','E002','회사 전체 연장근로 합계가 맞습니다. 급여 마감 전에 무엇을 보나요?',
       '합계 3,000시간만 확인','E002와 E003의 사번별 차이',1,'한 명은 120분 부족하고 다른 한 명은 120분이 많습니다. 두 조정서를 각각 확인합니다.'],
      ['울산항','E108','식대 지급액과 한도가 같지만 D04가 연결됐습니다. 어떤 근거가 필요한가요?',
       '해당 기간의 승인본 H04','금액이 같은 초안 D04',0,'초안은 회사가 승인한 규정으로 사용할 수 없습니다. E107은 차량 신청서를 별도로 받아야 합니다.'],
      ['진해','E209','12월 급여에 11월 급식 기록이 붙었습니다. 무엇을 받을까요?',
       '11월 기록에 월만 고쳐 쓰기','12월 급식대장',1,'같은 직원이어도 대상 월이 다릅니다. 12월 자료가 확인될 때까지 보류합니다.'],
      ['여수','E261','사규 기준 안이지만 식대가 전월보다 2만 원 늘었습니다. 어떤 자료를 받을까요?',
       '수당 변동 근거','무조건 초과 지급으로 처리',0,'이 실습에서 2만 원은 변동 사유를 확인하는 기준입니다. 지급 상한과 구분합니다.'],
      ['부산항','E054','식사 제공 여부를 아직 받지 못했습니다. 어떤 상태로 남길까요?',
       '회사 식사 미제공','회신 전까지 미확인',1,'공란은 미제공을 입증하지 않습니다. 급식확인서가 오면 다시 검사합니다.'],
      ['거제','E154','급식확인서가 도착했습니다. 이 회신을 어디까지 반영할까요?',
       '해당 귀속월 E154에만','식사를 확인하지 못한 전 직원에게',0,'한 사람의 회신은 해당 사번과 월에만 적용합니다. 여수의 E254는 미회신입니다.']
    ]
  };
  const pick=get('locationPick');
  function assignment() {
    const [team,id,q,a,b,correct,explain]=jobs[type][pick.selectedIndex];
    text('sample',id+' 원본 대조 보기 ↓');
    text('question',id+'　'+q);
    text('why','');
    text('feedback','');
    get('hint').open=false;
    get('answer').value='';
    get('choices').replaceChildren();
    [a,b].forEach((label,idx)=>{
      const btn=el('button',label);
      btn.type='button';
      btn.setAttribute('aria-pressed','false');
      btn.addEventListener('click',()=>{
        for (const option of get('choices').children) option.setAttribute('aria-pressed',String(option===btn));
        text('why',(idx===correct?'맞습니다. ':'다시 확인하세요. ')+explain);
        get('why').classList.toggle('right',idx===correct);
      });
      get('choices').append(btn);
    });
    text('countQuestion',team+'에서 기본 회신을 반영한 뒤 몇 '+unit+'이 남나요? 추가 회신은 제외합니다. 남은 항목이 없으면 0을 적으세요.');
    const end=model.rows.length+6;
    text('formula','=COUNTIFS(B7:B'+end+',"'+team+'",F7:F'+end+',"확인 필요")');
    function findSample(byTeam) {
      chooseMode('pending');
      if (byTeam) get('team').value=team;
      else get('search').value=id;
      filter();
      if (!byTeam) reveal(true);
      get(byTeam?'list':'case').scrollIntoView({block:'start'});
    }
    get('sample').onclick=()=>findSample(false);
    get('siteRows').onclick=()=>findSample(true);
    get('tally').onsubmit=e=>{
      e.preventDefault();
      const data=model.rows.filter(r=>r.team===team);
      const original=data.filter(r=>r.before===hold).length;
      const remain=data.filter(r=>r.after===hold).length;
      const ans=get('answer').value.trim();
      const ok=/^\d+$/.test(ans) && Number(ans)===remain;
      text('feedback',ok ? '맞습니다. '+team+' 최초 '+original+unit+' 중 '+(original-remain)+unit+' 해결, '+remain+unit+' 인계입니다.'
                         : 'B열에서 '+team+'만, F열에서 확인 필요만 남겨 보세요. E열은 최초 판정입니다.');
      get('feedback').classList.toggle('right',ok);
    };
  }
  pick.addEventListener('change',assignment);
  function load() {
    if (get('viewer').open) get('viewer').close();
    type = location.hash === '#payroll' ? 'payroll' : 'receipts';
    const pay = type === 'payroll';
    unit = pay ? '명' : '건';
    model = window.HC_BATCH?.[type];
    for (const name of ['receipts','payroll']) {
      const link = get(name+'-tab');
      if (name === type) link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    }
    if (!offline) get('back').href = '../../../'+(pay?'5':'4')+'/index.html#batch-practice';
    const valid = Array.isArray(model?.rows) && model.rows.length > 0;
    get('error').hidden = valid;
    get('app').hidden = !valid;
    if (!valid) return;
    const heading = model.title || (pay ? '근태와 급여 대조' : '영수증과 카드 대조');
    text('title', heading);
    document.title = heading+' · 해천 월말 대조 실습';
    text('caption','가상 자료　·　'+model.caption);
    get('excel').href = (offline?'예시/':'')+type+'.xlsx';
    if (!offline) get('pack').href = type+'.zip';
    refresh();
    chooseMode(first.length ? 'pending' : 'all');
    pick.replaceChildren(...jobs[type].map(([team])=>new Option(team,team)));
    assignment();
  }
  function refresh(previousCount) {
    const pay = type === 'payroll';
    const active = applied.has(type);
    const extra = model.extra;
    // 기본 자료를 덮어쓰지 않고, 추가 회신으로 다시 대조한 행만 교체한다.
    all = model.rows.map(original => {
      const r = active && extra?.id === original.id ? extra : original;
      const query = [r.id,r.team,r.reason,r.next,r.detail,r.after_reason,r.after_detail,r.after_next,r.source,r.target,r.after_target,r.after_source,r.filename,r.photo,r.after_photo].join(' ');
      return {...r, id:clean(r.id), team:clean(r.team), reason:clean(r.reason), query:searchKey(query)};
    });
    // 첫 화면에서 한 건을 함께 읽도록 지정 사례를 목록 맨 앞에 놓는다.
    const featured = all.findIndex(r=>r.id === clean(model.featured));
    if (featured > 0) all.unshift(all.splice(featured,1)[0]);
    first = all.filter(r => r.before === hold);
    last = all.filter(r => r.after === hold);
    text('count',fmt(all.length)+unit);
    text('beforeCount',fmt(first.length)+unit);
    text('afterCount',fmt(last.length)+unit);
    if (extra) {
      const from = previousCount ?? (active ? model.rows.filter(r=>r.after===hold).length : last.length);
      const change = from === last.length ? '' : fmt(from)+unit+' → ';
      text('remaining','전체 미결 '+change+fmt(last.length)+unit+(active ? ' · 회신 반영' : ''));
      const info = pay ? '급식대장 ‘식사 미제공’' : '사용 목적 ‘현장 소모품’';
      text('replyContent',extra.id+' '+extra.team+'　'+info);
      text('applyReply',active ? '되돌리기' : '추가 회신 1건 반영');
      get('applyReply').classList.toggle('applied',active);
    }
    text('after', pay ? '보완 후 남은 직원' : '보완 후 남은 건');
    get('afterCount').previousElementSibling.textContent = pay ? '보완 후 남은 직원' : '보완 후 남은 건';
    get('metrics').replaceChildren();
    for (const [k,v] of Object.entries(model.summary || {}).slice(0,3)) {
      const box = document.createElement('div');
      const val = active && pay && k === '회신' ? fmt(parseInt(v,10)+1)+'건' : v;
      box.append(el('dt',k),el('dd',typeof val === 'number'?fmt(val):clean(val)));
      get('metrics').append(box);
    }
  }
  function filter(number=1) {
    const term = searchKey(get('search').value);
    const team = get('team').value, reason = get('reason').value;
    filtered = stageRows().filter(row => (!team || row.team === team) &&
      (!reason || row.reason === reason) && (!term || row.query.includes(term)));
    totalPages = Math.ceil(filtered.length / limit);
    get('page').replaceChildren(...Array.from({length:totalPages},(_,i)=>new Option((i+1)+'쪽',String(i+1))));
    text('pages','/ '+totalPages+'쪽');
    get('pager').hidden = totalPages < 2;
    get('empty').hidden = !!filtered.length;
    const cleared = mode === 'after' && team && !reason && !term && !filtered.length;
    text('noResults',cleared ? team+'에 보완 후 남은 요청이 없습니다.' :
      stageRows().length === 0 ? '해당 단계에 확인할 항목이 없습니다.' : '해당 조건과 일치하는 항목이 없습니다.');
    get('searchAll').hidden = mode === 'all' && !team && !reason;
    text('exportRequests','미결 요청 CSV ↓ (전체 '+fmt(filtered.length)+'행)');
    get('exportRequests').disabled = !filtered.length;
    go(number);
  }
  function exportRequests() {
    if (mode !== 'after' || !filtered.length) return;
    // 검색과 필터를 적용한 전체 페이지를 저장한다.
    const rows = [['번호','현장','사유','요청'],...filtered.map(row =>
      [row.id,row.team,row.after_reason || row.reason,row.after_next || row.next])];
    const quote = value => '"'+clean(value).replaceAll('"','""')+'"';
    const csv = rows.map(row=>row.map(quote).join(',')).join('\r\n')+'\r\n';
    const url = URL.createObjectURL(new Blob(['\uFEFF',csv],{type:'text/csv;charset=utf-8'}));
    const link = document.createElement('a');
    link.href = url;
    const stage = applied.has(type) ? '추가회신후' : '기본';
    link.download = (type === 'payroll' ? '급여' : '영수증')+'_미결요청_'+stage+'_'+filtered.length+'행.csv';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(()=>URL.revokeObjectURL(url),30000);
  }
  function go(number) {
    page = Math.max(1,Math.min(number,totalPages));
    const start = (page-1) * limit;
    const group = filtered.slice(start,start+limit);
    const selected = fmt(filtered.length) + unit;
    text('found','목록 '+selected+(group.length ? ' 중 '+fmt(start+1)+'–'+fmt(start+group.length)+' 표시' : ''));
    get('prev').disabled = page <= 1;
    get('next').disabled = page >= totalPages;
    get('page').value=String(page);
    const body = get('rows');
    body.replaceChildren();
    for (const row of group) {
      const tr = document.createElement('tr');
      const btn = el('button',row.id);
      btn.type = 'button';
      btn.setAttribute('aria-controls','case');
      const num = tr.insertCell();
      num.append(btn);
      tr.insertCell().textContent = row.team || '미지정';
      tr.insertCell().textContent = row.reason || '—';
      const status = tr.insertCell();
      status.textContent = mode === 'after' ? row.after : row.before;
      status.classList.toggle('hold',status.textContent===hold);
      tr.addEventListener('click',()=>{
        select(row);
        if (mobile.matches) {
          get('case').focus({preventScroll:true});
          get('case').scrollIntoView({block:'start'});
        }
      });
      body.append(tr);
    }
    select(group[0]);
  }
  function reveal(open) {
    get('outcome').hidden = !open;
    get('compare').setAttribute('aria-expanded',String(open));
    text('compare',open?'보완 결과 접기':'이 건의 보완 결과 보기');
  }
  function requested(row, after=false) {
    const val = after ? row.after_request : row.request;
    const line = clean(after ? row.after_detail : row.detail);
    const result = /^신청 ([-+]?\d[\d,]*원)/.exec(line);
    if (Number.isFinite(val)) return fmt(val)+'원';
    return result?.[1] || '';
  }
  function highlight(row) {
    const info = clean(row.detail);
    const [key,...rest] = info.split(' / ');
    get('detail').replaceChildren();
    if (key && rest.length && row.before === hold) {
      get('detail').append(el('strong',key),document.createTextNode(rest.join(' / ')));
    } else text('detail', info || '세부 내용은 결과 엑셀에서 확인하세요.');
  }
  function select(row) {
    current = row;
    get('details').hidden = !row;
    get('noCase').hidden = !!row;
    if (!row) return;
    const index = filtered.indexOf(row) % limit;
    [...get('rows').rows].forEach((el,i) => {
      el.classList.toggle('active', i===index);
      el.querySelector('button').setAttribute('aria-pressed',String(i===index));
    });
    const initial = mode !== 'after';
    const state = initial ? row.before : row.after;
    const hasTask = state === hold;
    text('caseTitle',initial ? '선택한 항목 · 첫 대조' : '보완 후에도 확인할 항목');
    text('key',row.id);
    text('caseTeam',row.team);
    text('status',state);
    get('status').classList.toggle('hold',hasTask);
    get('caseReason').classList.toggle('good',row.before !== hold);
    text('caseReason',row.reason || (row.before === hold ? '처음 확인한 사유' : '일치'));
    get('pair').hidden = !(clean(row.source) && clean(row.target));
    const prefix = initial ? '' : '최초 ';
    text('sourceLabel',prefix+(type === 'payroll' ? '근태 기록' : '사진 판독'));
    text('targetLabel',prefix+(type === 'payroll' ? '급여 반영' : '카드 대장'));
    text('source',row.source);
    text('target',row.target);
    const purchase = type === 'receipts';
    const sum = purchase ? requested(row) : '';
    get('pair').classList.toggle('triple',!!sum);
    get('requestColumn').hidden = !sum;
    get('requestValue').classList.toggle('hold',row.reason === '신청액 차이');
    text('requestValue',sum);
    highlight(row);
    const image = initial ? row.photo : row.after_photo;
    get('photo').hidden = !purchase || !localPhoto(image);
    text('photo',initial ? '원본 사진 보기' : '연결 사진 보기');
    get('missingPhoto').hidden = !purchase || !initial || localPhoto(image);
    get('afterPhoto').hidden = !purchase || !initial || !localPhoto(row.after_photo) || row.photo === row.after_photo;
    get('afterMissing').hidden = !purchase || localPhoto(row.after_photo);
    get('trace').hidden = !clean(row.trace);
    get('trace').open = false;
    text('traceText',row.trace);
    const retry = !initial && clean(row.after_next);
    const requestText = retry || clean(row.next);
    get('request').hidden = !hasTask || !requestText;
    get('request').querySelector('h3').textContent = initial ? '확인 요청 문장' : retry ? '추가 요청 문장' : '처음 요청한 내용';
    text('sentence',requestText);
    text('copied','');
    text('change',row.before+' → '+row.after);
    get('change').classList.toggle('hold',row.after === hold);
    const diff = [
      [purchase ? '사진 판독' : '근태 기록', row.source, row.after_source],
      [purchase ? '카드 대장' : '급여 반영', row.target, row.after_target],
      ['신청액', sum, purchase ? requested(row,true) : '']
    ].filter(([,a,b])=>clean(a) && clean(b) && clean(a)!==clean(b));
    get('changedValues').hidden = !diff.length;
    text('changedValues',diff.map(([label,a,b])=>label+'　'+a+' → '+b).join('\n'));
    const reasons = [clean(row.after_reason),clean(row.after_detail)].filter(Boolean);
    text('explanation',[...new Set(reasons)].join('\n') || '보완 자료와 결과 엑셀을 확인하세요.');
    get('showAfter').hidden = !initial || !last.length;
    text('showAfter','보완 후 남은 '+fmt(last.length)+unit+' 보기 →');
    reveal(!initial);
  }
  function localPhoto(src) {
    return typeof src === 'string' && !/[:\\?#]/.test(src) && !src.startsWith('/') &&
      !src.split('/').includes('..') && /\.(png|jpe?g|webp)$/i.test(src);
  }
  function showList() {
    get('list').scrollIntoView({block:'start'});
    get('rows').querySelector('.active button')?.focus({preventScroll:true});
  }
  async function copyRequest() {
    const sentence = get('sentence');
    const value = sentence.textContent;
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      if (sentence.textContent === value) text('copied','복사했습니다. 받는 사람과 문장을 확인하세요.');
    } catch {
      if (sentence.textContent !== value) return;
      const range = document.createRange();
      range.selectNodeContents(sentence);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      text('copied','선택한 문장을 직접 복사하세요.');
    }
  }
  for (const id of modes) get(id).addEventListener('click',()=>chooseMode(id));
  get('example').addEventListener('click',()=>{
    chooseMode(first.length?'pending':'all');
    if (mobile.matches) get('rows').querySelector('.active button')?.click();
  });
  get('reason').addEventListener('change',()=>filter());
  get('team').addEventListener('change',()=>filter());
  get('search').addEventListener('input',()=>filter());
  get('applyReply').addEventListener('click',()=>{
    if (!model.extra) return;
    if (applied.has(type)) applied.delete(type);
    else applied.add(type);
    refresh(last.length);
    chooseMode(mode,true,true);
  });
  get('exportRequests').addEventListener('click',exportRequests);
  get('reset').addEventListener('click',()=>chooseMode(mode));
  get('searchAll').addEventListener('click',()=>chooseMode('all',true));
  function turn(number) {
    go(number);
    if (mobile.matches || get('rows').getBoundingClientRect().top<0) showList();
  }
  get('page').addEventListener('change',()=>turn(Number(get('page').value)));
  get('prev').addEventListener('click',()=>turn(page-1));
  get('next').addEventListener('click',()=>turn(page+1));
  get('toList').addEventListener('click',showList);
  get('copy').addEventListener('click',copyRequest);
  get('compare').addEventListener('click',()=>{
    reveal(get('outcome').hidden);
    if (!get('outcome').hidden) get('outcome').scrollIntoView({block:'nearest'});
  });
  get('showAfter').addEventListener('click',()=>{
    chooseMode('after');
    showList();
  });
  function zoom(enlarged) {
    get('picture').classList.toggle('enlarged',enlarged);
    get('zoomPhoto').setAttribute('aria-pressed',String(enlarged));
    text('zoomPhoto',enlarged ? '축소' : '확대');
    get('viewer').querySelector('.zoom').scrollTo(0,0);
  }
  function showPhoto(after) {
    const file = after ? current?.after_photo : current?.photo;
    if (!localPhoto(file)) return;
    text('imageTitle',current.id+' · '+(after ? '보완 후' : '최초')+' · '+file.split('/').pop());
    get('noImage').hidden=true;
    get('picture').hidden=false;
    get('picture').alt=current.id+' 영수증';
    get('picture').src=offline ? file.replace(/^photos\//,'입력/영수증/') : file;
    get('zoomPhoto').hidden=false;
    get('viewer').showModal();
    zoom(false);
  }
  get('photo').addEventListener('click',()=>showPhoto(mode==='after'));
  get('afterPhoto').addEventListener('click',()=>showPhoto(true));
  get('zoomPhoto').addEventListener('click',()=>zoom(!get('picture').classList.contains('enlarged')));
  get('picture').addEventListener('click',()=>get('zoomPhoto').click());
  get('picture').addEventListener('error',()=>{
    get('picture').hidden=true;
    get('zoomPhoto').hidden=true;
    get('noImage').hidden=false;
  });
  get('close').addEventListener('click',()=>get('viewer').close());
  window.addEventListener('hashchange',()=>{load();window.scrollTo(0,0)});
  load();
})();
