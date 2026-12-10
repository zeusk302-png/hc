(() => {
  'use strict';

  const notice = [
    '가상 다우오피스 공지 | 다음 주 자재 반입 준비',
    '현장팀은 12월 14일 16시까지 자재별 반입 수량을 구매팀에 회신해 주세요.',
    '구매팀은 회신을 모아 12월 15일 11시까지 반입 계획 품의를 상신해 주세요.',
    '하역 장소는 추후 공지합니다. 장소를 정할 담당자와 기한은 아직 정하지 않았습니다.'
  ].join('\n');

  const meetingMemo = [
    '가상 회의 메모 | 자재 반입 준비 회의',
    '결정. 현장팀이 12월 14일 16시까지 반입 수량을 구매팀에 회신.',
    '결정. 구매팀은 12월 15일 11시까지 반입 계획 품의 상신.',
    '검토. 하역 장소로 동쪽 야적장 제안. 사용 가능 여부는 확인 전. 확인 담당과 기한 미정.'
  ].join('\n');

  const reportRequest = '팀장이 결재 준비 상황을 파악하도록 다우오피스 업무보고 초안을 써 줘. 제목 한 줄과 ‘결정 사항 / 부서별 할 일과 기한 / 확인할 사항’ 세 항목으로 구성해. 원문의 날짜·시각을 유지하고, 미정인 담당·기한은 그대로 미정으로 남겨.';

  window.HC_PRACTICE = {
    prompt: [
      {
        id: 'participant-notice', title: '공지에서 내가 할 일과 기한 찾기',
        body: '예문 복사를 누르고 Claude 입력칸에 붙여넣어 보내세요. 아래 가상 공지가 질문에 들어 있습니다. 공지가 요약되면 표부터 읽어 보세요.',
        prompt: notice + '\n\n나는 구매팀 담당자야. 이 공지를 바탕으로 결재를 준비해야 해. 공지를 세 줄로 요약하고, ‘담당 | 할 일 | 기한’ 표를 만들어 줘. 날짜와 시각은 원문 그대로 써. 원문에 없는 담당·기한은 “미정”으로 써 줘.'
      },
      {
        id: 'participant-notice-check', title: '회신 마감과 품의 마감을 구분했나요?',
        body: '내 답과 아래 세 항목을 대조하세요. 두 시각이 서로 바뀌었거나 빠졌다면 같은 대화에서 “원문과 다시 대조해 틀린 행만 고쳐 줘”라고 요청합니다.',
        pairs: [['현장팀', '반입 수량 회신 · 12월 14일 16시까지'], ['구매팀', '반입 계획 품의 상신 · 12월 15일 11시까지'], ['하역 장소', '추후 공지 · 정할 담당과 기한 모두 미정']]
      }
    ],
    models: [
      {
        id: 'participant-minutes', title: '짧은 메모를 회의록으로 정리하기',
        body: '예문 전체를 Claude에 보내세요. 회의에서 정한 일과 아직 검토 중인 일이 나뉘었는지 확인하고, 결과가 나온 대화를 열어 두세요.',
        prompt: meetingMemo + '\n\n이 메모를 팀에 공유할 회의록으로 바꿔 줘. 안건을 한 줄로 쓰고 ‘결정·검토 | 내용 | 담당 | 기한’ 표로 정리해. 메모에 없는 사람이나 날짜는 만들지 말고 “미정”으로 써.'
      },
      {
        id: 'participant-minutes-check', title: '‘장소를 제안했다’는 말이 어떻게 기록됐나요?',
        body: '회의록에서 ‘동쪽 야적장’이 들어간 줄을 읽어 보세요. 아래 세 판단을 확인합니다.',
        pairs: [['결정', '반입 수량 회신과 반입 계획 품의 상신, 두 건입니다.'], ['검토', '동쪽 야적장 사용 여부는 검토 중입니다. 하역 장소를 확정했다고 쓰면 고칩니다.'], ['담당·기한', '야적장 확인 담당과 기한은 둘 다 미정입니다. 구매팀의 상신 기한을 여기에 옮기면 고칩니다.']]
      }
    ],
    memory: [
      {
        id: 'participant-report', title: '방금 만든 회의록을 업무보고로 바꾸기',
        body: '회의록이 있는 같은 대화에 아래 한 문단만 보내세요. 팀장이 무엇을 결정했고 무엇을 더 확인해야 하는지 한눈에 읽을 수 있는 초안을 받습니다.',
        prompt: '방금 작성한 회의록을 사용해. ' + reportRequest
      },
      {
        id: 'participant-report-restart', title: '새 대화에서 시작한 분의 업무보고 예문',
        body: '새 대화에는 앞의 회의록이 없습니다. 원자료가 들어 있는 이 예문 한 개를 복사하면 같은 과제를 진행할 수 있습니다.',
        prompt: meetingMemo + '\n\n이 메모로 회의록을 간단히 정리한 뒤, 그 내용을 사용해. ' + reportRequest
      },
      {
        id: 'participant-report-check', title: '결재 전에 원문과 세 군데 대조하기',
        body: '초안을 읽고 결재자가 잘못 이해할 문장을 고칩니다. 이 수업에서는 내 화면의 초안까지 작성합니다.',
        pairs: [['두 마감', '수량 회신은 12월 14일 16시까지, 품의 상신은 12월 15일 11시까지입니다.'], ['장소', '“동쪽 야적장을 사용한다”는 확정 문구를 “동쪽 야적장 사용 여부 검토 중”으로 고칩니다.'], ['확인 주체', '야적장 확인 담당·기한은 미정입니다. 담당자 실명이나 부서를 임의로 채우지 않습니다.']]
      }
    ],
    work: [
      {
        id: 'participant-finish', title: '처음 적은 다섯 업무의 순위 확정하기',
        body: '처음 적어 둔 자동화 후보 다섯 가지를 다시 보세요. 오늘 직접 해본 결과를 떠올리고 순서를 유지하거나 바꾸세요. 다음 주에 시험할 1순위 하나에 동그라미를 칩니다.',
        points: ['반복 빈도와 걸리는 시간, 원문으로 확인할 수 있는지를 기준으로 1~5위를 정합니다.', '1순위 옆에 첫 시도 한 줄을 적습니다. 예를 들어 “구매 공지에서 기한표 초안을 받고, 담당과 날짜는 원문에서 확인한다.”']
      },
      {
        id: 'participant-input-rules', title: '사내 AI 입력 기준 한 장과 현업 과제',
        body: '아래는 현업에 맞춰 검토할 한 장짜리 교육용 초안입니다. 복사해 내 문서에 남기세요. 다음 회차에는 우선순위 업무의 대표 서류 2~3건을 골라 개인정보와 기밀을 제거한 연습용 사본을 준비합니다.',
        prompt: [
          '사내 AI 입력 기준 · 검토용 초안',
          '□ 사용 목적과 회사가 허용한 도구·자료 범위를 먼저 확인한다.',
          '□ 이름·전화번호·이메일·계좌·서명·얼굴 등 불필요한 개인정보를 지운다. 직책과 현장명만으로 개인이 드러나는지도 본다.',
          '□ 거래처별 단가·미공개 입찰가·도면은 사내 반출 기준을 따른다. 비밀번호·인증키는 입력에서 제외한다.',
          '□ 필요한 부분만 사본에 남긴다. 다시 열어 숨은 글자·주석·파일명에 식별 정보가 남았는지 확인한다.',
          '□ 날짜·금액·담당은 원문과 대조한다. 자료 범위가 불명확하면 입력 전에 사내 담당자에게 확인한다.'
        ].join('\n')
      }
    ]
  };

  // Place each answer check after the example that illustrates what to verify.
  const checkAfter = {prompt: 'prompt-p-4', models: 'models-p-3', memory: 'memory-p-5'};
  window.HC_LESSON_FLOW = function (unit) {
    const tasks = (window.HC_PRACTICE[unit.id] || []).map(page => ({page, instructor: false}));
    const examples = unit.pages.map((page, index) => ({
      page: {...page, id: page.id || unit.id + '-p-' + (index + 1)},
      instructor: page.audience === 'instructor' || unit.audience === 'instructor'
    }));
    if (!tasks.length || !examples.length) return [...tasks, ...examples];
    const checks = tasks.filter(({page}) => page.id.endsWith('-check'));
    const flow = tasks.filter(({page}) => !page.id.endsWith('-check'));
    const after = examples.findIndex(({page}) => page.id === checkAfter[unit.id]);
    const split = after < 0 ? examples.length : after + 1;
    return [...flow, ...examples.slice(0,split), ...checks, ...examples.slice(split)];
  };
})();
