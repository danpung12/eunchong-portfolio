import type { Project } from "./types";

// 홈 카드와 상세 페이지에 쓰는 프로젝트 콘텐츠. 배열 순서가 홈 노출 순서다.
// 수치는 측정 범위(caveat·scopeNote)와 함께 써야 하므로 문구를 바꿀 때 PROGRESS.md 4절을 같이 확인한다.

const pickonConcurrencyTest = "https://github.com/danpung12/worldcup-online/blob/b1becc66a84c1d652f5aeac5436d09f15f6b7570/server/src/room/room.concurrency.spec.ts";

const pickon: Project = {
  slug: "pickon",
  title: "PickOn",
  oneLiner: "친구들과 함께하는 온라인 이상형 월드컵",
  intro:
    "친구들과 같이 마음에 드는 후보에 투표하고, 채팅하며 우승자를 가립니다. 중간에 다시 접속해도 진행 중인 정보가 이어집니다.",
  category: "개인 프로젝트",
  period: "2026.05 ~ 2026.10",
  directScope: "백엔드 설계·개발·배포",
  stack: ["NestJS", "Socket.IO", "PostgreSQL", "Prisma", "Redis", "Next.js", "OpenTelemetry", "Oracle Cloud", "Jest", "Docker"],
  cardEvidence: {
    label: "성능 개선",
    cardLead: "DB 연결 풀을 조정해 최대 관측 방 복구 시간 ",
    lead: "최대 관측 방 복구 시간 ",
    highlight: "1,620 → 836ms",
    caveat: "약 48% 감소 · 운영 환경 변경 후 8회 관측, 부하 테스트 아님",
  },
  secondaryCardEvidence: {
    label: "동시성 문제 해결",
    lead: "Jest 통합 테스트로 결승 매치 중복 생성 문제를 발견하고 ",
    highlight: "DB 복합 유니크 제약조건으로 해결",
    caveat: "동시 요청 10건 · 테스트 전용 PostgreSQL 기준",
  },
  keyPointLabel: "핵심 성과",
  features: [
    { title: "공동 투표와 실시간 채팅", body: "초대 링크로 같은 방에서 투표하고 대화합니다." },
    { title: "재접속 이어하기", body: "진행 중인 라운드와 최근 채팅을 복원합니다." },
    { title: "우승 결과와 통계", body: "우승 결과와 플레이 횟수를 확인합니다." },
  ],
  links: [
    { type: "service", label: "서비스", url: "https://worldcup-online.vercel.app/" },
    { type: "github", label: "GitHub", url: "https://github.com/danpung12/worldcup-online" },
    { type: "blog", label: "Tistory 원문", url: "https://eunchong-ing.tistory.com/9" },
  ],
  cover: {
    src: "/images/projects/pickon/room-vote-desktop.png",
    alt: "PickOn 함께하기 방의 투표 화면. 친구 두 명이 서로 다른 후보에 투표해 사진 위에 아바타 도장이 찍혀 있고, 오른쪽 실시간 채팅에서 대화가 오간다",
    width: 2880,
    height: 1800,
    viewport: "desktop",
    isDemoData: true,
  },
  screens: [
    {
      src: "/images/projects/pickon/room-vote-desktop.png",
      alt: "PickOn 함께하기 방의 투표 화면. 민지는 타코야끼, 도윤은 닭도리탕에 투표해 각 사진 위에 아바타 도장이 찍혀 있고, 오른쪽 실시간 채팅에서 세 사람이 대화한다",
      width: 2880,
      height: 1800,
      viewport: "desktop",
      caption: "함께하기 방 투표 · 투표하면 사진 위에 아바타 도장이 찍히고 채팅이 실시간으로 오간다 · 후보 사진은 CC 라이선스",
      isDemoData: true,
    },
    {
      src: "/images/projects/pickon/room-lobby-split-desktop.png",
      alt: "PickOn 함께하는 대기실 화면. 왼쪽에 실시간 채팅이, 오른쪽에 방 제목과 초대 코드, 참여한 친구 3명, 시작 라운드 버튼과 시작하기 버튼이 보인다",
      width: 2880,
      height: 1800,
      viewport: "desktop",
      caption: "함께하는 대기실 · 초대 링크로 들어온 친구들과 채팅하다가 방장이 시작한다",
      isDemoData: true,
    },
    {
      src: "/images/projects/pickon/room-vote-mobile.png",
      alt: "PickOn 모바일 투표 화면. 내가 고른 닭도리탕에 '나 도윤' 도장과 내 선택 표시가 있고, 아래에 실시간 채팅이 이어진다",
      width: 1170,
      height: 2532,
      viewport: "mobile",
      caption: "모바일 참가자 화면 · 내 선택과 친구 도장을 함께 보여 준다",
      isDemoData: true,
    },
  ],
  architecture: [
    {
      kind: "table",
      title: "시스템 구성",
      summary: "NestJS가 실시간 투표를 처리하고 경기 기록과 진행 상태를 나눠 저장합니다.",
      columns: ["구성 요소", "역할"],
      rows: [
        ["브라우저 (Next.js, Vercel)", "투표와 채팅 화면"],
        ["NestJS 서버 (Oracle Cloud)", "HTTP·Socket.IO로 투표와 채팅 이벤트 처리, Pino 구조화 로그"],
        ["PostgreSQL / Prisma", "경기·투표 영속 데이터"],
        ["Redis", "방 진행 상태와 최근 채팅"],
        ["Cloudflare R2", "후보 이미지 저장. 서버가 Presigned URL을 발급하고 브라우저가 직접 업로드"],
        ["Kakao OAuth 2.0", "Passport kakao/jwt 전략, HttpOnly 쿠키 인증"],
        ["Grafana Cloud / Tempo", "OpenTelemetry로 복구 요청 구간 계측(트레이스 전송)"],
      ],
    },
    {
      kind: "table",
      title: "재접속 시 방 진행 상태 저장 위치",
      columns: ["저장 위치", "저장 데이터", "역할"],
      rows: [
        ["PostgreSQL", "방, 참가자, 경기, 투표, 통계", "경기 진행의 영속 데이터"],
        ["Redis", "방 상태, 동점 결정 정보, 최근 채팅", "수명이 있는 진행 상태와 메시지"],
        ["브라우저", "방과 참가자 식별 정보", "재접속할 방과 참가자 식별"],
      ],
      note: "Redis 보관 기준: 방 상태 24시간, 동점 결정 1시간, 최근 채팅 50개",
    },
    {
      kind: "flow",
      title: "재접속 복구 흐름",
      steps: [
        { title: "복구 요청", body: "방 코드와 참가자 ID를 확인합니다." },
        { title: "서버 상태 재구성", body: "경기·투표 기록과 Redis 상태를 조회합니다." },
        { title: "복구 상태 전달", body: "Socket.IO로 라운드와 채팅을 전달합니다." },
      ],
    },
  ],
  cases: [
    {
      title: "방 복구 지연을 줄인 DB 연결 풀 조정",
      cause:
        "OpenTelemetry로 SQL 실행과 DB 연결 획득 시간을 나누어 확인한 결과, 일부 요청에서 DB 연결 획득(pg-pool.connect)이 지연되었고 Redis와 SQL 실행 시간은 평소와 비슷했습니다.",
      action: "유휴 연결 재생성을 원인 후보로 보고 pg.Pool의 idleTimeoutMillis를 10분으로 설정했습니다.",
      result: "최대 관측 복구 시간이 1,620ms에서 836ms로 줄었습니다.",
      metrics: [
        { label: "최대 관측 복구 시간", before: "1,620ms", after: "836ms" },
        { label: "DB 연결 획득 (pg-pool.connect)", before: "두 구간 합 약 879ms", after: "각 1ms 미만" },
      ],
      scopeNote: "운영 환경에서 변경 후 8회 관측(부하 테스트 아님)",
      evidenceLinks: [
        { type: "blog", label: "Tistory 원문", url: "https://eunchong-ing.tistory.com/9" },
        { type: "pr", label: "구현 PR #1", url: "https://github.com/danpung12/worldcup-online/pull/1" },
      ],
    },
    {
      title: "동시 투표의 중복 반영 제한",
      problem: "연속 투표 시 같은 후보가 중복 진출하거나 동점 처리에서 진행이 멈췄습니다.",
      cause: "동시 요청이 같은 승자 상태를 읽고 각각 다음 처리를 시작했습니다.",
      action: "승자 확정과 통계 집계에 조건부 UPDATE를 적용했습니다.",
      resultLabel: "검증",
      result: "같은 경기의 승자 결정 요청 10건을 동시에 실행해 1건만 승자를 갱신하고 나머지 9건은 갱신하지 않는지 확인하는 통합 테스트를 추가했습니다.",
      steps: [
        { title: "투표 저장", body: "참가자·경기 복합 유일 키로 upsert합니다." },
        { title: "승자 결정", body: "winner_id가 비어 있을 때만 갱신하고, 이미 확정되었다면 다시 조회합니다." },
        { title: "통계 집계", body: "winner_counted 갱신에 성공한 트랜잭션만 통계를 늘립니다." },
      ],
      evidenceLinks: [
        {
          type: "code",
          label: "구현 코드 (room.service.ts)",
          url: "https://github.com/danpung12/worldcup-online/blob/main/server/src/room/room.service.ts",
        },
        { type: "code", label: "승자 결정 통합 테스트", url: pickonConcurrencyTest },
      ],
    },
    {
      title: "통합 테스트로 발견한 결승 매치 중복 생성",
      problem: "4강 종료 후 결승 생성 요청 10건을 동시에 실행하자 결승 매치가 10개 생성됐습니다.",
      cause: "같은 게임방의 동일 라운드와 경기 순번에 대한 중복 저장을 제한하는 DB 제약조건이 없었습니다.",
      action: "게임방·라운드·경기 순번에 복합 유니크 제약조건을 적용하고 Prisma의 createMany와 skipDuplicates로 중복 저장을 방지했습니다.",
      resultLabel: "검증",
      result: "Jest와 테스트 전용 PostgreSQL을 이용해 동시 요청 10건에서 결승 매치가 1개만 생성되고 요청 실패가 없는지 검증하도록 구성했습니다.",
      // 반복 검증을 마치면 metrics에 실측값을, scopeNote에 반복 횟수와 회당 동시 요청 수를 추가한다.
      evidenceLinks: [
        { type: "code", label: "문제 재현 코드", url: "https://github.com/danpung12/worldcup-online/commit/be7c1b4ccead01d930a335182f95d28e789aa6bd" },
        { type: "code", label: "해결 코드", url: "https://github.com/danpung12/worldcup-online/commit/b1becc66a84c1d652f5aeac5436d09f15f6b7570" },
        { type: "code", label: "통합 테스트 코드", url: pickonConcurrencyTest },
      ],
    },
  ],
  aiUsage: "화면 제작에 AI를 활용했습니다.",
  verification: {
    scope: [
      "최대 관측 방 복구 시간: 운영 환경에서 변경 후 8회 관측한 값이며 부하 테스트 결과가 아닙니다.",
      "DB 연결 획득: 변경 전 두 구간 합 약 879ms, 변경 후 각 1ms 미만",
    ],
    remaining: ["순차 SQL 구간(700~800ms) 단축"],
    sources: [
      { type: "blog", label: "Tistory 원문", url: "https://eunchong-ing.tistory.com/9" },
      { type: "pr", label: "구현 PR #1", url: "https://github.com/danpung12/worldcup-online/pull/1" },
      {
        type: "code",
        label: "room.service.ts",
        url: "https://github.com/danpung12/worldcup-online/blob/main/server/src/room/room.service.ts",
      },
    ],
  },
};

const withart: Project = {
  slug: "withart",
  title: "WithArt",
  oneLiner: "아마추어 작가가 가게에 작품을 전시하는 예약 서비스",
  intro:
    "사장님은 가게의 빈 공간을 소개하고, 작가는 날짜를 골라 작품을 예약·결제합니다.",
  category: "개인 프로젝트",
  // 좁은 화면에서 기간 중간에 줄이 바뀌지 않도록 \u00A0로 묶는다
  period: "2025.09\u00A0~\u00A02026.06, 2026.10\u00A0~\u00A02026.12",
  directScope: "서비스 기획·출시, NestJS 예약·결제 백엔드(2026.10 ~ 2026.12)",
  stack: ["NestJS", "Prisma", "PostgreSQL", "Toss Payments"],
  cardEvidence: {
    label: "특허 출원과 서비스 출시",
    lead: "유휴 벽면 공간 전시 매칭 시스템 ",
    highlight: "특허 출원",
    caveat: "출원번호 제10-2025-0146968호 · 웹·Google Play 출시",
  },
  keyPointLabel: "특허 출원과 서비스 출시",
  // 기능 설명은 아래 사례·흐름 데이터와 WallSpace 저장소의 지도·검색 화면을 근거로 한다
  features: [
    { title: "지도에서 공간 찾기", body: "작가가 지도와 검색으로 등록된 전시 공간을 찾습니다." },
    {
      title: "작품과 날짜를 골라 예약·결제",
      body: "날짜마다 남은 자리를 확인하고, 서버가 계산한 금액으로 토스 결제를 진행합니다.",
    },
    {
      title: "공간 등록과 예약 승인",
      body: "운영자가 유휴 벽면을 전시 공간으로 등록하고, 결제된 예약을 수락하거나 거절합니다.",
    },
  ],
  links: [
    { type: "service", label: "웹 서비스", url: "https://withart.vercel.app" },
    {
      type: "app",
      label: "Google Play",
      url: "https://play.google.com/store/apps/details?id=com.withart.service&hl=ko",
    },
    { type: "github", label: "GitHub", url: "https://github.com/danpung12/wallspace-server" },
    { type: "blog", label: "Tistory 원문", url: "https://eunchong-ing.tistory.com/18" },
  ],
  // 개발 중 테스트 데이터로 찍은 웹·Android 앱 화면. 운영 서버에는 아직 등록된 공간이 없다
  cover: {
    src: "/images/projects/withart/web-map-desktop.png",
    alt: "WithArt 웹 예약 화면. 왼쪽에 전시 공간 목록, 오른쪽 지도에 예약 가능한 공간 위치가 표시된다",
    width: 1726,
    height: 1079,
    viewport: "desktop",
    isDemoData: true,
  },
  screens: [
    {
      src: "/images/projects/withart/web-map-desktop.png",
      alt: "WithArt 웹 예약 화면. 왼쪽에 전시 공간 목록, 오른쪽 지도에 예약 가능한 공간 위치가 표시된다",
      width: 1726,
      height: 1079,
      viewport: "desktop",
      caption: "전시 공간 찾기 · 웹에서 지도와 목록으로 찾는다",
      isDemoData: true,
    },
    {
      src: "/images/projects/withart/web-booking-desktop.png",
      alt: "WithArt 웹 예약 상세 화면. 전시할 작품과 전시 장소, 예약 기간, 결제 금액과 영수증 보기 버튼이 보인다",
      width: 1509,
      height: 943,
      viewport: "desktop",
      caption: "예약 상세 · 웹에서 결제가 끝난 예약과 영수증을 본다",
      isDemoData: true,
    },
    {
      src: "/images/projects/withart/app-space-detail.png",
      alt: "WithArt 앱 공간 상세 화면. 공간 사진과 주소, 예약할 벽(2층 정면 칠판, 1층 정면 칠판)을 고르는 영역이 보인다",
      width: 1080,
      height: 2400,
      viewport: "mobile",
      caption: "벽 고르기 · 앱 공간 상세에서 전시할 벽을 고른다",
      isDemoData: true,
    },
    {
      src: "/images/projects/withart/app-date.png",
      alt: "WithArt 앱 날짜 선택 화면. 달력에서 전시 기간을 고르면 아래에 선택한 벽과 기간, 총 비용이 계산된다",
      width: 1080,
      height: 2400,
      viewport: "mobile",
      caption: "날짜 선택 · 기간을 고르면 비용이 계산된다",
      isDemoData: true,
    },
    {
      src: "/images/projects/withart/app-owner-dashboard.png",
      alt: "WithArt 앱 사장님 대시보드. 작가들이 보낸 예약 요청이 대기중 상태로 쌓여 있다",
      width: 1080,
      height: 2400,
      viewport: "mobile",
      caption: "예약 요청 관리 · 사장님이 수락하거나 거절한다",
      isDemoData: true,
    },
  ],
  architecture: [
    {
      kind: "table",
      title: "날짜별 전시 정원 검증",
      summary: "하루라도 자리가 없으면 예약을 제한합니다.",
      columns: ["신청 날짜", "12/10", "12/11", "12/12"],
      rows: [
        ["기존 작품 수", "1점", "2점", "1점"],
        ["남은 자리", "1점", "0점", "1점"],
      ],
      note: "예시: 공간 정원 2점, 12월 10~12일 전시 신청. 시작일·종료일을 포함하고 취소 건은 제외합니다.",
    },
    {
      kind: "flow",
      title: "결제 후 운영자 승인 흐름",
      steps: [{ title: "토스 승인 완료", body: "결제 paid / 예약 pending" }],
      // 수락과 거절은 순서가 아니라 둘 중 하나만 일어나는 갈림길이다
      branches: {
        label: "운영자 결정",
        options: [
          { title: "운영자 수락", body: "예약 confirmed" },
          { title: "운영자 거절", body: "전액 취소를 확인한 뒤 예약과 결제 cancelled" },
        ],
      },
      note: "수락·거절·환불은 PR #9에서 진행 중입니다.",
    },
  ],
  cases: [
    {
      title: "특허 출원과 서비스 출시",
      action:
        "공간 운영자가 유휴 벽면을 전시 공간으로 등록하고, 작가가 전시 공간을 찾아 일정을 예약하는 구조를 기획했습니다.",
      result: "「유휴 벽면 공간 전시 매칭 및 임대 중개 시스템 및 그 방법」으로 특허를 출원했습니다(제10-2025-0146968호).",
      steps: [
        { title: "서비스 기획", body: "벽면 매칭 구조를 설계했습니다." },
        { title: "결제·행정 절차", body: "토스 결제를 신청하고 통신판매업을 신고했습니다." },
        { title: "웹·앱 출시", body: "웹을 배포하고 Google Play 심사를 거쳐 출시했습니다." },
      ],
      evidenceLinks: [
        { type: "service", label: "웹 서비스", url: "https://withart.vercel.app" },
        {
          type: "app",
          label: "Google Play",
          url: "https://play.google.com/store/apps/details?id=com.withart.service&hl=ko",
        },
      ],
    },
    {
      // 동시 요청 테스트를 마치면 result(필요하면 metrics·scopeNote)를 추가한다. 화면은 칸 수에 맞춰 나뉜다
      title: "동시 예약의 정원 초과 방지",
      problem: "같은 공간의 마지막 자리에 두 예약이 동시에 들어오면 정원을 넘길 수 있었습니다.",
      cause: "두 요청이 모두 예약이 저장되기 전의 정원을 읽어 검사를 통과할 수 있었습니다.",
      action: "공간 행을 FOR UPDATE로 잠그고, 정원 검사와 예약 저장을 한 트랜잭션으로 묶었습니다.",
      evidenceLinks: [
        { type: "pr", label: "구현 PR #11", url: "https://github.com/danpung12/wallspace-server/pull/11" },
      ],
    },
    {
      title: "날짜별 전시 정원 검증과 서버 기준 금액 계산",
      steps: [
        { title: "정원 검증", body: "신청 기간의 날짜마다 남은 자리를 확인합니다. 시작일·종료일을 포함하고 취소 건은 제외합니다." },
        {
          title: "서버 기준 금액 계산",
          body: "일일 요금 × 이용 일수에 수수료 10%를 더합니다. 예: 10,000원 × 2일 → 총 22,000원",
        },
        { title: "대기 예약 생성", body: "검증을 통과하면 작가 ID, 총액, 주문번호를 저장합니다." },
      ],
      evidenceLinks: [
        {
          type: "code",
          label: "구현 코드 (booking.service.ts)",
          url: "https://github.com/danpung12/wallspace-server/blob/main/src/booking/booking.service.ts",
        },
      ],
    },
    {
      title: "결제 완료와 전시 확정의 상태 분리",
      action: "결제 승인 전후를 서버에서 검증하고, 결제 완료와 운영자의 전시 확정을 다른 상태로 분리했습니다.",
      steps: [
        { title: "본인 주문 확인", body: "인증 사용자와 주문번호를 대조합니다." },
        { title: "저장 금액 대조", body: "DB 총액과 요청 금액을 비교합니다." },
        { title: "토스 승인 결과 확인", body: "상태, 주문번호, 결제 키, 총액을 확인합니다." },
      ],
      evidenceLinks: [
        { type: "pr", label: "구현 PR #9", url: "https://github.com/danpung12/wallspace-server/pull/9" },
        { type: "blog", label: "해결 과정 (Tistory)", url: "https://eunchong-ing.tistory.com/18" },
      ],
    },
  ],
  // 출시 이력과 따로 보여 줄 새 백엔드 현황. PR #9는 2026-12-11 기준 열림 상태다. 게시 직전에 다시 확인한다
  statusNotes: [
    { label: "예약 생성·결제 승인", value: "main 반영" },
    { label: "수락·거절·환불", value: "PR #9 진행 중" },
    { label: "기존 웹·앱 연동", value: "새 백엔드와 아직 미연동" },
    { label: "기존 서비스 결제", value: "프로덕션 결제 승인까지 확인" },
  ],
  aiUsage: "기존 서비스 화면 제작에 AI를 활용했습니다.",
  verification: {
    scope: [
      "특허 출원번호 제10-2025-0146968호",
      "새 예약·결제 백엔드 현황은 2026-12-11 기준(PR #9 열림)이며 게시 직전에 다시 확인합니다.",
    ],
    remaining: ["수락·거절·환불(PR #9) 반영", "기존 웹·앱과 새 백엔드 연동"],
    sources: [
      { type: "pr", label: "구현 PR #9", url: "https://github.com/danpung12/wallspace-server/pull/9" },
      {
        type: "code",
        label: "booking.service.ts",
        url: "https://github.com/danpung12/wallspace-server/blob/main/src/booking/booking.service.ts",
      },
      { type: "blog", label: "Tistory 원문", url: "https://eunchong-ing.tistory.com/18" },
    ],
  },
};

const leesns: Project = {
  slug: "leesns",
  title: "LeeSNS",
  oneLiner: "글과 사진을 나누고 DM으로 대화하는 SNS",
  intro:
    "피드에 글과 사진을 올리고 댓글·좋아요로 반응하며, 실시간 DM과 알림을 주고받습니다. 내 게시글의 조회 추이도 볼 수 있습니다.",
  category: "개인 프로젝트",
  period: "2026.03 ~ 2026.05",
  directScope: "백엔드 개발과 배포, 초기 프론트엔드의 피드 캐시·팝업·보호 경로 구현",
  stack: ["NestJS", "Prisma", "Passport", "Cloudflare R2", "Next.js", "TanStack Query", "Zustand"],
  cardEvidence: {
    label: "피드 캐시 설계",
    lead: "목록은 ID와 커서만 보관하고 본문은 ",
    highlight: "게시글 ID 단위 캐시",
    tail: "에 저장",
    caveat: "TanStack Query로 서버 데이터, Zustand로 화면 상태를 분리",
  },
  keyPointLabel: "피드 캐시 설계",
  features: [
    { title: "피드·소셜 활동", body: "공개 글, 이미지 게시, 댓글과 좋아요" },
    { title: "실시간 DM·알림", body: "사용자 간 메시지와 활동 알림" },
    { title: "게시글 애널리틱스", body: "게시글별 누적 조회 추이와 좋아요 수" },
  ],
  links: [
    { type: "service", label: "서비스", url: "https://snsservice.vercel.app/" },
    { type: "github", label: "GitHub", url: "https://github.com/danpung12/snsService" },
    {
      type: "api-docs",
      label: "API 문서",
      url: "https://snsservice.onrender.com/api-docs",
      note: "첫 접속 시 서버가 깨어나는 데 시간이 걸릴 수 있습니다.",
    },
  ],
  // LeeSNS 화면 개선 때 시연 데이터로 찍은 캡처(2026-10-25). 데스크톱 피드는 계정이 보이는 푸터를 잘라 1440×900만 쓴다
  cover: {
    src: "/images/projects/leesns/feed-photo-desktop.png",
    alt: "LeeSNS 피드 화면. 게시글 작성 입력, 전체·팔로잉 탭, 골목 사진이 붙은 게시글과 좋아요·댓글·조회수",
    width: 2880,
    height: 1800,
    viewport: "desktop",
    isDemoData: true,
  },
  screens: [
    {
      src: "/images/projects/leesns/feed-photo-desktop.png",
      alt: "LeeSNS 피드 화면. 게시글 작성 입력, 전체·팔로잉 탭, 골목 사진이 붙은 게시글과 좋아요·댓글·조회수",
      width: 2880,
      height: 1800,
      viewport: "desktop",
      caption: "피드 · 사진 게시글과 좋아요·댓글·조회수",
      isDemoData: true,
    },
    {
      src: "/images/projects/leesns/analytics-photo-desktop.png",
      alt: "LeeSNS 게시물 애널리틱스 창. 게시글 사진과 본문, 조회수 96, 최근 일주일 조회수 82, 좋아요 18과 최근 7일 조회수 막대 차트",
      width: 2880,
      height: 1800,
      viewport: "desktop",
      caption: "게시물 애널리틱스 · 예시 수치",
      isDemoData: true,
    },
    {
      src: "/images/projects/leesns/feed-photo-mobile.png",
      alt: "LeeSNS 모바일 피드 화면. 골목 사진이 붙은 게시글과 좋아요를 누른 상태, 알림 1개",
      width: 1170,
      height: 2532,
      viewport: "mobile",
      caption: "모바일 피드 · 좋아요를 누른 상태와 알림 표시",
      isDemoData: true,
    },
  ],
  architecture: [
    {
      kind: "table",
      title: "목록 쿼리와 ID별 캐시 분리",
      summary: "목록은 ID와 커서를 보관하고, 본문은 ID별 캐시에 저장합니다.",
      columns: ["캐시", "보관 내용"],
      rows: [
        ["목록 쿼리", "postIds [12, 11, 10] · nextCursor · hasNextPage"],
        ["post.byId(12)", "게시글 본문"],
        ["post.byId(11)", "게시글 본문 ← 수정 응답 반영"],
        ["post.byId(10)", "게시글 본문"],
      ],
      note: "서버 인증: Passport Local, Google OAuth 2.0, JWT / HttpOnly 쿠키",
    },
    {
      kind: "flow",
      title: "게시글 누적 조회 추이",
      steps: [
        { title: "조회 기록", body: "게시글 상세 조회 시 Post.viewCount를 늘립니다." },
        { title: "스냅샷 갱신", body: "NestJS Schedule이 30분마다 수집해 게시글·날짜별 PostDailyStat을 갱신합니다." },
        { title: "조회·시각화", body: "TanStack Query로 조회해 Recharts에 표시합니다." },
      ],
      note: "누적 조회수 스냅샷이며 순방문자·일별 신규 조회수가 아닙니다.",
    },
  ],
  cases: [
    {
      title: "피드 캐시와 편집 팝업 상태 분리",
      action: "TanStack Query로 서버 데이터를, Zustand로 화면 상태를 관리했습니다.",
      steps: [
        { title: "게시글 ID 단위 캐시", body: "목록은 ID와 커서를 보관하고, 본문은 ID별 캐시에 저장합니다." },
        { title: "팝업 상태와 액션 분리", body: "작성·수정 모드와 대상 게시글 ID를 하나의 스토어에서 관리합니다." },
        { title: "편집 동작을 공통 훅으로 제공", body: "팝업 열기·닫기와 모드 전환을 여러 화면에서 재사용합니다." },
        { title: "미들웨어", body: "보호 경로에서 로그인으로 연결하고 복귀 경로를 유지합니다." },
      ],
      evidenceLinks: [{ type: "github", label: "GitHub", url: "https://github.com/danpung12/snsService" }],
    },
  ],
  aiUsage: "후속 화면 개선에 AI를 활용했습니다.",
  verification: {
    scope: [
      "분석 화면은 시연 화면이며 수치는 예시입니다.",
      "조회 추이는 30분 주기 누적 조회수 스냅샷이며 순방문자·일별 신규 조회수가 아닙니다.",
    ],
    remaining: [],
    sources: [
      { type: "github", label: "GitHub", url: "https://github.com/danpung12/snsService" },
      { type: "api-docs", label: "API 문서", url: "https://snsservice.onrender.com/api-docs" },
    ],
  },
};

export const projects: Project[] = [pickon, withart, leesns];
