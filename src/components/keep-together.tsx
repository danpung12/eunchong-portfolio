import type { ReactNode } from "react";

// 가운뎃점으로 붙여 쓴 묶음("예약·결제", "웹·Google")과 하이픈으로 이은 번호("제10-2025-0146968호")
const unbreakable = /(\S+·\S+|제?\d+(?:-\d+)+호?)/g;

// 위 묶음을 한 덩어리로 줄바꿈하게 감싼다.
// Chrome은 keep-all이어도 한글과 가운뎃점 사이를 줄바꿈 지점으로 써서 "웹 / ·Google Play"처럼 끊기 때문이다.
// 보이지 않는 문자를 넣지 않고 span으로 묶어 복사·찾기 결과가 원문과 같게 둔다
export function keepTogether(text: string): ReactNode {
  if (!text.includes("·") && !/\d-\d/.test(text)) return text;
  // split에 캡처 그룹을 쓰면 홀수 번째 조각이 묶을 덩어리다
  return text.split(unbreakable).map((part, index) =>
    index % 2 === 1 ? (
      <span key={index} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}
