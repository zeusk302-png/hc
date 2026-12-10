(() => {
  "use strict";
  const company = "http://www.haechun.com/";
  const demo = "https://claude.com/ko/product/claude-code";
  window.HC_MEDIA = {
    logo: {
      src: "assets/haechun-logo.png",
      alt: "주식회사 해천 HAECHUN",
      caption: "㈜해천 공식 홈페이지 상단 로고",
      source: company,
      sourceLabel: "㈜해천 공식 홈페이지 · 회사 마크와 해양 장비 사진"
    },
    ship: {
      src: "assets/haechun-ship.webp",
      alt: "해상 작업 선박에 설치된 주황색 대형 장비",
      caption: "㈜해천 공식 홈페이지의 선박 사진",
      source: company,
      sourceLabel: "㈜해천 공식 홈페이지 · 선박 사진"
    },
    equipment: {
      src: "assets/haechun-equipment.jpg",
      alt: "㈜해천의 주요장비 소개에 실린 선박 사진",
      caption: "㈜해천 홈페이지의 주요장비 소개 사진",
      source: company,
      sourceLabel: "㈜해천 공식 홈페이지 · 주요장비 사진"
    },
    download: {
      src: "assets/screen-download.webp",
      alt: "Claude 다운로드 페이지의 검은색 Windows용 다운로드 버튼",
      caption: "Anthropic 한국어 다운로드 페이지에서 직접 캡처했습니다. 일반 Windows PC에서는 왼쪽의 검은 버튼을 누릅니다.",
      source: "https://claude.com/ko/download",
      sourceLabel: "Anthropic · Claude 공식 다운로드"
    },
    login: {
      src: "assets/screen-login.webp",
      alt: "Claude 로그인 창. Google로 계속 버튼과 이메일 입력란, 이메일로 계속 버튼",
      caption: "펜실베이니아대 와튼스쿨이 공개한 Claude 영문 로그인 화면입니다. 회사에서 초대받은 이메일 주소를 사용합니다.",
      source: "https://support.wharton.upenn.edu/help/anthropic-claude",
      sourceLabel: "펜실베이니아대 와튼스쿨 · Claude 로그인 화면"
    },
    code: {
      src: "assets/screen-code.webp",
      alt: "Claude Code 공식 데모. 왼쪽에 대화 목록, 오른쪽에 열린 대화와 입력칸",
      caption: "Anthropic의 공개 Code 데모를 캡처했습니다. 오른쪽 본문 아래에 입력칸이 있고 왼쪽에 작업 목록이 있습니다.",
      source: demo,
      sourceLabel: "Anthropic · Claude Code 공식 화면 데모"
    },
    usage: {
      src: "assets/screen-usage.webp",
      alt: "Claude 사용량 설정. 메뉴의 사용량 항목과 현재 세션 16%, 이번 주 89%가 보이는 개인 계정 예시",
      caption: "AI툴101이 공개한 개인 Max 플랜의 한국어 화면입니다. 현재 세션 16%와 이번 주 89%는 촬영 당시의 예시입니다. 각자의 Team 사용률과 재설정 시각은 본인 화면에서 확인합니다.",
      source: "https://aitool101.tistory.com/entry/claude-usage-check-limit-reset",
      sourceLabel: "AI툴101 · 한국어 사용량 화면 실례"
    },
    folder: {
      src: "assets/screen-folder.webp",
      alt: "Windows 폴더 선택 창의 해천 AI 연습 폴더와 아래쪽 폴더 선택 버튼",
      caption: "연습용 폴더를 만든 Windows 폴더 선택 창을 직접 촬영했습니다. 필요한 윗부분과 아랫부분을 확대했습니다.",
      source: "https://code.claude.com/docs/ko/desktop-quickstart",
      sourceLabel: "Anthropic · 로컬 환경과 작업 폴더 선택 안내"
    },
    paste: {
      src: "assets/screen-paste.webp",
      alt: "Microsoft Edge의 실제 우클릭 메뉴에서 붙여넣기와 Ctrl+V가 보인다",
      caption: "Windows의 Microsoft Edge에서 빈 연습 입력칸을 오른쪽 클릭해 직접 촬영했습니다. 노란 테두리 안 ‘붙여넣기’를 누릅니다. 앱에 따라 메뉴 위치는 달라질 수 있습니다.",
      source: "",
      sourceLabel: "강의용 직접 촬영 · Microsoft Edge 우클릭 메뉴"
    },
    files: {
      src: "assets/screen-files.webp",
      alt: "Windows 파일 열기 창에 보이는 CLAUDE, 배차요약, 첫공지 세 파일",
      caption: "연습 파일을 만들어 Windows에서 직접 촬영했습니다. 확장자를 숨긴 화면에서는 CLAUDE.md, 배차요약.txt, 첫공지.txt가 각각 ‘CLAUDE’, ‘배차요약’, ‘첫공지’로 표시됩니다.",
      source: "",
      sourceLabel: "강의용 직접 촬영 · Windows 파일 열기 창"
    },
    input: {
      src: "assets/screen-input.webp",
      alt: "Claude의 빈 메시지 입력칸. 왼쪽에 첨부 버튼, 오른쪽에 위쪽 화살표 모양의 전송 버튼",
      caption: "Anthropic 도움말에 실린 입력칸입니다. 예문을 붙여 넣은 뒤 오른쪽 위쪽 화살표를 눌러 전송합니다. 표시되는 모델명은 계정마다 다를 수 있습니다.",
      source: "https://support.claude.com/en/articles/8114491-get-started-with-claude",
      sourceLabel: "Anthropic 도움말 · Claude 입력칸 예시"
    },
    session: {
      src: "assets/screen-session.webp",
      alt: "Claude Code 공개 데모에서 New를 눌러 새 세션을 연 모습. 왼쪽 목록에 New session이 선택됨",
      caption: "Anthropic 공식 데모에서 새 세션을 연 화면입니다. 왼쪽에서 이전 작업을 다시 선택할 수 있습니다.",
      source: demo,
      sourceLabel: "Anthropic · Claude Code 공식 새 세션 데모"
    },
    changes: {
      src: "assets/screen-changes.webp",
      alt: "Anthropic이 공개한 Claude Code의 파일 변경 내역. 파일명 옆에 추가·삭제된 줄과 변경 구간이 표시됨",
      caption: "Anthropic이 공개한 파일 변경 검토 예시입니다. 강의 실습에서는 이 자리에 표시되는 파일명이 CLAUDE.md인지 먼저 확인합니다.",
      source: "https://claude.com/resources/articles/preview-review-and-merge-with-claude-code",
      sourceLabel: "Anthropic · Claude Code 변경 결과 검토 화면"
    },
    permission: {
      src: "assets/screen-permission.webp",
      alt: "Claude Code 공개 데모에서 입력칸의 모드 선택 메뉴를 펼친 모습",
      caption: "Anthropic 공개 데모의 권한 모드 메뉴입니다. 강사가 파일 쓰기 요청을 보여 줄 때 현재 선택된 모드를 함께 확인합니다. 메뉴 이름은 앱 버전에 따라 다를 수 있습니다.",
      source: demo,
      sourceLabel: "Anthropic · Claude Code 공식 권한 모드 데모"
    }
  };
})();
