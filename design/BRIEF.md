# 디자인 시안 지시문 (GPT · 클로드 공통)

> 2026-12-11 · 두 시안 모두 이 문서 하나만 지시문으로 받는다. 결과는 은총님이 같은 조건의 캡처로 비교해서 고른다.

## 1. 할 일

이은총 포트폴리오 사이트의 **홈(`/`)** 과 **PickOn 상세(`/projects/pickon`)** 화면을 만든다.

- 작업 브랜치: GPT는 `design/gpt`, 클로드는 `design/claude`. 둘 다 `master`에서 갈라졌다.
- 디자인 기준: 저장소 루트의 `DESIGN.md`(토큰, 레이아웃, 강조 규칙, 컴포넌트, 접근성, 피할 패턴). 이 문서와 다르게 하고 싶으면 이유를 커밋 메시지나 최종 보고에 적는다.
- 상세 화면은 데이터 구조가 같으므로 WithArt·LeeSNS 상세에도 그대로 적용되게 만든다. 단, 비교와 검수는 PickOn 상세로 한다.

## 2. 고치면 안 되는 것

두 시안이 같은 글과 이미지에서 출발해야 디자인만 비교할 수 있다.

- `src/data/**`(타입·프로필·프로젝트 콘텐츠), `src/lib/**`, `public/images/**`는 고치지 않는다. 문구나 데이터에 문제가 보이면 고치지 말고 보고에 적는다.
- `src/app/projects/[slug]/page.tsx`의 `dynamicParams`, `generateStaticParams`, `generateMetadata`는 유지한다. 화면을 그리는 부분만 바꾼다.
- 다른 시안 브랜치는 열어 보지 않는다.

## 3. 자유롭게 해도 되는 것

- `src/components/**` 새로 만들기, `src/app/globals.css`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/not-found.tsx`, 상세 페이지의 화면 부분
- 단풍 마크: `design/maple-mark.svg`를 기준으로 헤더 컴포넌트와 `src/app/icon.svg`(파비콘)를 만든다. 모양을 다듬어도 된다.
- 글꼴: Pretendard Variable을 자체 호스팅한다(`DESIGN.md` 2.3절). 방법은 자유다.
- 의존성 추가는 꼭 필요한 것만 한다. 추가했다면 이유를 보고에 적는다.

## 4. 데이터 사용 규칙

- 홈 카드: `project.cardEvidence`, 상세 상단: `project.heroEvidence`. 형광펜은 `highlight` 필드에만 쓰고 `caveat`(측정 범위)를 바로 옆에 같이 보여 준다.
- 캡처: `project.cover`(홈 카드), `project.screens`(상세). `viewport`가 `desktop`인 이미지와 `mobile`인 이미지의 비율이 다르다(1440×900 / 780×1688).
- `profile.leadIsDraft`가 true여도 리드 문장은 그대로 보여 준다.
- `profile.resumePdf`가 없으면 PDF 버튼을 숨긴다. 빈 링크나 비활성 버튼을 두지 않는다.
- WithArt·LeeSNS 캡처는 임시 이미지다. 화면에는 그대로 쓴다.

## 5. 완료 기준

- `pnpm lint`, `pnpm typecheck`, `pnpm build`가 통과한다.
- 360 / 390 / 768 / 1280 / 1440px에서 가로 스크롤이 생기지 않는다.
- `DESIGN.md` 12절 체크리스트를 홈과 PickOn 상세에 대해 확인한다(Lighthouse는 선택).
- 작업 브랜치에 커밋하고 push한다. `master`로 PR을 만들거나 병합하지 않는다.

## 6. 보고에 적을 것

- 브랜치와 마지막 커밋 해시
- `DESIGN.md`와 다르게 만든 부분과 이유
- 추가한 의존성
- 실행한 검사와 결과, 확인하지 못한 항목
- 데이터·문구에서 발견한 문제(고치지 않고 적기만 한다)

## 7. 비교 방법 (은총님용)

두 브랜치를 각각 `pnpm build && pnpm start`로 띄운 뒤 `design/compare/capture.mjs`로 같은 조건에서 캡처한다. 사용법은 그 파일 맨 위 주석에 있다.
