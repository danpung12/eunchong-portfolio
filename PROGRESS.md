# PROGRESS.md — 포트폴리오 웹사이트 진행 상황

> 마지막 갱신: 2026-12-11 · 작성: 디자인팀 클로드
> 이 워크트리에서 작업을 이어받는 사람(또는 에이전트)은 이 파일과 `DESIGN.md`를 먼저 읽는다.

## 1. 지금 어디까지 왔나

| 단계 | 상태 |
|---|---|
| 계획과 역할 분담 | 완료 |
| 디자인 방향 합의(클로드·제미나이·코덱스) | 완료 |
| `DESIGN.md`(토큰·레이아웃·강조 규칙·컴포넌트·검증 기준) | 완료(초안 확정본) |
| 단풍 마크 SVG 초안 | 완료 (`design/maple-mark.svg`) |
| 레포 세팅(Next.js 16.5 · React 19 · TS · Tailwind v4 · pnpm) | 완료, 담당: 클로드 (`기본-제작`) |
| 공통 기반: 콘텐츠 데이터·타입·상세 라우팅 | 완료, 담당: 클로드 (아래 1-2절) |
| 공통 기반: WithArt·LeeSNS 캡처 | 임시 캡처 반영(첫 화면). 로그인 후 대표 화면으로 교체 예정 (8절) |
| 시안 제작: 홈 + PickOn 상세 | 대기, GPT와 클로드가 각자 브랜치에서 |
| 시안 비교 후 하나 선택 | 대기, 은총님 |
| 선택한 시안으로 나머지 완성 → 검수 → Vercel 배포 | 대기 |

검사 명령: `pnpm lint` · `pnpm typecheck` · `pnpm build`

## 1-1. 두 시안 비교 진행 방식 (12/11 은총님 결정)

1. **공통 기반(`기본-제작`):** 세팅, 콘텐츠 데이터, 타입, 캡처 이미지를 먼저 만들고 기본 브랜치에 반영한다. 두 시안이 같은 글과 이미지에서 출발해야 디자인만 비교할 수 있다.
2. **시안 제작:** 기본 브랜치에서 시안 브랜치를 두 개(GPT용, 클로드용) 만든다. 두 쪽에 같은 지시문을 주고 `DESIGN.md`를 따르게 한다. 공통 데이터(`src/data/**`)는 시안 브랜치에서 고치지 않는다. 범위는 홈 + PickOn 상세로 한정한다.
3. **비교:** 두 결과를 1440px·390px에서 같은 조건으로 캡처해 나란히 비교한다. 섞고 싶은 부분은 이때 적어 둔다.
4. **완성:** 고른 시안 브랜치에서 WithArt·LeeSNS 상세와 나머지를 마저 만든 뒤 검수와 배포로 넘어간다.

## 1-2. 공통 기반에 들어 있는 것 (시안 제작자가 먼저 볼 것)

| 파일 | 내용 |
|---|---|
| `src/data/types.ts` | `Project`, `SiteProfile`, `Evidence`, `ScreenImage`, `ArchitectureBlock`, `ProjectCase` 등 타입. 필드 설명은 JSDoc에 있다 |
| `src/data/profile.ts` | 이름, 직무, h1, 리드(초안), 학력·자격증, AI 활용 문구, 기술 묶음, 이메일, 공통 링크 |
| `src/data/projects.ts` | PickOn · WithArt · LeeSNS 콘텐츠. 배열 순서가 홈 노출 순서 |
| `src/lib/projects.ts` | `getProjects`, `getProject`, `getProjectSlugs`, `getNextProject` |
| `src/app/projects/[slug]/page.tsx` | 상세 3개 정적 생성(`generateStaticParams`), 없는 주소는 404(`dynamicParams = false`), 페이지별 메타데이터 |
| `src/app/page.tsx`, `src/app/not-found.tsx` | 임시 화면. 시안 브랜치에서 교체한다 |
| `public/images/projects/pickon/` | 8강 투표 화면 캡처 1440×900(데스크톱), 780×1688(390px, 2배율). 후보 사진은 CC 라이선스 이미지이고 출처 표기가 화면에 들어 있다 |
| `public/images/projects/withart/`, `leesns/` | **임시** 캡처. WithArt는 로그인 화면, LeeSNS는 로그인 전 피드(테스트 글). 같은 크기로 교체하면 데이터 수정 없이 바뀐다 |

- 콘텐츠의 기준은 가독성개선본 PDF다. PDF에 없는 설명은 만들지 않았다. 그래서 WithArt 핵심 기능은 제목만 있다. 세 프로젝트 모두 개인 프로젝트다(12/11 은총님 확인).
- 형광펜 위치는 데이터의 `cardEvidence.highlight` 한 곳이다. 홈 카드와 상세 상단 명세의 `keyPointLabel` 줄(예: 핵심 성과)에 같은 문장을 쓴다. 상세 상단의 큰 제목은 `oneLiner`(무엇인지), 그 아래 작은 설명은 `intro`(어떻게 쓰는지)다.
- `cacheComponents`는 껐다. 켜 두면 없는 상세 주소도 200으로 응답한다.
- 캡처는 Playwright + 로컬 Chrome으로 찍었다. PickOn은 "최애 음식 이상형 월드컵"을 혼자 하기 8강으로 시작한 화면이다. 이 과정에서 운영 서비스에 혼자 하기 방 2개(`1609e`, `c182e`)가 만들어졌다. 첫 화면 캡처는 실존 인물·애니메이션 이미지가 보여서 쓰지 않았다.

## 2. 확정된 결정

| 날짜 | 결정 | 결정한 사람 |
|---|---|---|
| 12/11 | Next.js(App Router)·TypeScript·Tailwind로 만드는 정적 사이트. 별도 백엔드 없음 | 은총님 |
| 12/11 | Vercel로 배포 | 은총님 |
| 12/11 | 디자인 레퍼런스 3개를 섞는다: 한재성(단순한 구조) · 김태성(글자 강조·타이포그래피) · 이도희(따뜻함·귀여움) | 은총님 |
| 12/11 | 위 방향의 구체안(아래 3절) | 클로드·제미나이·코덱스 합의 |
| 12/11 | 콘텐츠 기준 문서는 `이은총_풀스택_포트폴리오_가독성개선본`(12/10). WithArt는 "특허 출원"으로 표기 | 코덱스 합의안 |
| 12/11 | 첫 화면 h1: "실시간 투표부터 예약·결제까지, 서비스를 만들고 출시했습니다." | 은총님 |
| 12/11 | 이메일 공개: aass687521@gmail.com | 은총님 |
| 12/11 | 이 워크트리(`포트폴리오 웹 사이트 만들기 / 기본-제작`)에서 이어서 작업 | 은총님 |
| 12/11 | 화면은 GPT와 클로드가 각자 시안을 만들고 비교해서 고른다(1-1절). 공통 기반은 클로드가 만든다 | 은총님 |
| 12/11 | WithArt도 개인 프로젝트. WithArt·LeeSNS는 첫 화면 캡처를 임시 이미지로 쓴다 | 은총님 |

## 3. 디자인 방향 요약 (자세한 내용은 `DESIGN.md`)

- **홈 순서:** 짧은 소개 + 대표 프로젝트 CTA → PickOn · WithArt · LeeSNS → 소개·기술 → 연락·PDF. 히어로에는 사진과 성과 카드 줄을 넣지 않는다.
- **프로젝트 카드:** 데스크톱은 셋 다 같은 방향의 가로 카드로, 왼쪽에 프로젝트 색 면(살구·버터·세이지)과 캡처를 둔다. 모바일은 한 열이고 제목 → 직접 담당 → 대표 근거 → 캡처 순서다.
- **상세 `/projects/[slug]`:** 제목·역할·대표 결과·링크 → 시연 화면 → 구조·문제와 조치 → 검증·출처.
- **색과 글꼴:** Pretendard, 아이보리 배경, 웜 차콜 글자, 딥 틸은 링크·포커스에만 쓴다.
- **강조:** 살구 형광펜을 카드마다 1곳, 상세 상단에 1곳만 쓰고, 수치에는 측정 범위를 반드시 붙인다. h1에서 한 구절만 색칠하지 않는다.
- **귀여움:** 오리지널 단풍 마크 1개만 쓴다(헤더 이름 옆과 파비콘). 캐릭터는 반복하지 않는다.
- **1차 범위:** 홈과 상세 3개, 라이트 테마. 다크 모드·영문·RSS/GitHub API 연동은 2차로 미룬다.

## 4. 수치·사실 표기 기준

- **PickOn 대표 근거:** 최대 관측 방 복구 시간 1,620 → 836ms(약 48% 감소). "운영 환경 변경 후 8회 관측, 부하 테스트 아님"을 반드시 같이 쓴다. DB 연결 획득(두 구간 합 약 879ms → 각 1ms 미만)은 상세에서 별도 지표로 보여 준다. 순차 SQL 700~800ms 구간은 남은 과제로 적는다.
- **WithArt:** 특허 출원 제10-2025-0146968호, 기존 서비스 웹·Google Play 출시. 새 예약·결제 백엔드(PR #9 열림)의 구현·연동 상태는 출시 이력과 따로 표시하고, 게시 직전에 최신 상태를 확인한다.
- **LeeSNS:** 게시글 ID 단위 캐시, TanStack Query와 Zustand로 상태 분리, 30분 주기 누적 조회 스냅샷. 분석 화면은 "시연 화면 · 예시 수치"로 표시하고, 순방문자·일별 신규 조회수가 아니라는 점을 밝힌다.
- **AI 활용 범위:** PickOn과 기존 WithArt 화면 제작, LeeSNS 후속 화면 개선에 AI를 활용했다. 이 문구를 홈과 상세에서 일관되게 쓴다.

## 5. 역할과 파일 경계

| 담당 | 맡는 일 | 파일 |
|---|---|---|
| 개발팀 제미나이 | 레포 세팅, 콘텐츠 데이터, 정적 라우팅(`generateStaticParams`), 메타데이터·SEO·OG, 캡처 이미지 정리, 빌드·타입 검사, Vercel 배포 | `src/app/**`의 페이지 엔트리(`layout.tsx`, `page.tsx`, `projects/[slug]/page.tsx`, `not-found.tsx`, `sitemap.ts`, `robots.ts`), `src/data/**`, `src/lib/**`, `public/images/**`, 설정 파일 |
| 디자인팀 클로드 | 화면 컴포넌트, 디자인 토큰, 반응형, 강조, 접근성, 단풍 마크 | `src/components/**`, `src/app/globals.css`, `src/app/icon.svg` |
| 설계·검수 코덱스 | 근거·링크·화면 최종 검수(390px 모바일 포함) | 읽기 전용 |

같은 파일을 두 사람이 동시에 고치지 않는다. 경계 밖 수정이 필요하면 담당자에게 요청한다.

> 12/11 변경: 위 표는 처음 계획이다. 은총님이 두 시안 비교 방식(1-1절)을 정하면서, 공통 기반(세팅·데이터·타입·캡처)은 클로드가 `기본-제작`에서 만든다. 시안 브랜치에서는 각 제작자가 화면 파일을 모두 다루되, `src/data/**`와 타입은 공통 기반에서만 고친다.

## 6. 다음 할 일

1. ~~Next.js App Router·TS·Tailwind v4 세팅~~ (12/11 완료)
2. ~~`Project`·`SiteProfile` 타입, `src/data/**` 콘텐츠, 상세 라우팅, PickOn 캡처~~ (12/11 완료)
   - 남은 것: WithArt·LeeSNS 대표 화면 캡처로 임시 이미지 교체(1440px·390px). PPT 안의 압축 이미지는 쓰지 않는다.
3. **시안 브랜치 두 개 생성 → GPT·클로드에게 같은 지시문 전달** (1-1절)
4. **비교와 선택 → 나머지 완성 → `DESIGN.md` 12절 체크리스트 → 검수 → Vercel Preview → 운영 배포**

커밋·푸시·PR은 은총님이 요청할 때만 한다.

## 7. 링크 (2026-12-11 응답 확인)

| 대상 | URL | 상태 |
|---|---|---|
| PickOn 서비스 | https://worldcup-online.vercel.app/ | 200 |
| PickOn 코드 | https://github.com/danpung12/worldcup-online (PR #1, `server/src/room/room.service.ts`) | |
| WithArt 웹 | https://withart.vercel.app | 200 |
| WithArt 앱 | https://play.google.com/store/apps/details?id=com.withart.service&hl=ko | 200 |
| WithArt 백엔드 | https://github.com/danpung12/wallspace-server (PR #9, `src/booking/booking.service.ts`) | |
| LeeSNS 서비스 | https://snsservice.vercel.app/ | 200 |
| LeeSNS 코드 | https://github.com/danpung12/snsService | |
| LeeSNS API 문서 | https://snsservice.onrender.com/api-docs | 40초 안에 응답 없음(Render 첫 응답 지연) |
| Tistory 원문 | https://eunchong-ing.tistory.com/9 (PickOn), /18 (WithArt), /48 (LeeSNS 401) | |
| GitHub / 블로그 | https://github.com/danpung12 · https://eunchong-ing.tistory.com/ | |

## 8. 아직 정하지 않은 것

| 항목 | 확인할 사람 |
|---|---|
| 히어로 리드 문장(h1 아래 2줄) | 은총님 |
| 사이트에 걸 PDF 파일(가독성개선본 그대로인지) | 은총님 |
| LeeSNS 배포 후 401 해결 사례를 상세에 넣을지 | 은총님 |
| 단풍 마크 색(`#C2553B`)과 모양 | 은총님 |
| WithArt 새 백엔드 연동 최신 상태(2026-12-11 기준 PR #9 열림) | 게시 직전 확인 |
| WithArt·LeeSNS 대표 화면 캡처. 지금은 첫 화면을 임시로 넣었다. 로그인 후 화면을 은총님이 직접 찍을지, 시연 계정을 줄지 | 은총님 |

## 9. 원본 자료

- 포트폴리오 문서: `C:/Users/USER/Desktop/snsService/output/portfolio/` (`이은총_풀스택_포트폴리오_가독성개선본.pdf/.pptx`, `_최종.pptx`)
- GitHub: https://github.com/danpung12
- 디자인 레퍼런스: https://jaesung802.github.io/ · https://taeseong.dev/ · https://doheelee-0924.github.io/
- 공통 협업 지침: `C:/Users/USER/.orca/shared/AI_COLLABORATION.md`
