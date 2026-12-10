// 캡처 두 벌을 나란히 보는 비교 페이지 생성
//
// 사용법: node design/compare/report.mjs <라벨 A> <라벨 B>
//   예) node design/compare/report.mjs gpt claude
// 결과: design/compare/out/compare-<A>-vs-<B>.html (브라우저로 연다)
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const [a, b] = process.argv.slice(2);
if (!a || !b) {
  console.error("라벨 두 개가 필요합니다. 예) node design/compare/report.mjs gpt claude");
  process.exit(1);
}
const outRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), "out");
const load = async (label) => JSON.parse(await readFile(path.join(outRoot, label, "summary.json"), "utf8"));
const [summaryA, summaryB] = await Promise.all([load(a), load(b)]);

// 같은 페이지·폭의 캡처를 한 줄에 좌우로 배치한다
const rows = summaryA.summary.map((item) => {
  const other = summaryB.summary.find((x) => x.page === item.page && x.width === item.width);
  const name = `${item.page}-${item.width}`;
  const note = (s) => (s && s.horizontalOverflowPx > 0 ? ` · 가로 스크롤 ${s.horizontalOverflowPx}px` : "");
  return `<section>
  <h2>${item.page === "home" ? "홈" : "PickOn 상세"} · ${item.width}px</h2>
  <div class="pair">
    <figure><figcaption>${a}${note(item)}</figcaption><img loading="lazy" src="${a}/${name}-full.png" alt="${a} ${name}"></figure>
    <figure><figcaption>${b}${note(other)}</figcaption><img loading="lazy" src="${b}/${name}-full.png" alt="${b} ${name}"></figure>
  </div>
</section>`;
});

const html = `<!doctype html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>시안 비교 ${a} vs ${b}</title>
<style>
  body { margin: 0; padding: 24px; font-family: system-ui, sans-serif; background: #f4f4f4; color: #222; }
  h1 { font-size: 20px; } h2 { font-size: 16px; margin: 40px 0 12px; }
  .pair { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; align-items: start; }
  figure { margin: 0; background: #fff; border: 1px solid #ddd; border-radius: 8px; padding: 8px; }
  figcaption { font-weight: 600; margin-bottom: 8px; }
  img { width: 100%; height: auto; display: block; }
</style></head>
<body><h1>시안 비교: ${a} vs ${b}</h1>
<p>${a} 캡처 ${summaryA.capturedAt} · ${b} 캡처 ${summaryB.capturedAt}</p>
${rows.join("\n")}
</body></html>`;
const file = path.join(outRoot, `compare-${a}-vs-${b}.html`);
await writeFile(file, html);
console.log(`비교 페이지: ${file}`);
