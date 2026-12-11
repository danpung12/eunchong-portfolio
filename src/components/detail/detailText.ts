const WORD_JOINER = "\u2060";

/**
 * 가운뎃점(·)으로 묶은 낱말이 줄 첫머리의 점으로 갈라지지 않게 점 앞뒤에 줄바꿈 금지 문자(U+2060)를 넣는다.
 * 화면 표시용 변환이며 데이터 문구는 그대로 둔다. 스크린리더는 이 문자를 읽지 않는다.
 */
export function joinMiddleDots(text: string): string {
  return text.replace(/·/g, `${WORD_JOINER}·${WORD_JOINER}`);
}
