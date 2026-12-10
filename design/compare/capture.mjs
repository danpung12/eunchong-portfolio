// 디자인 시안 비교용 캡처 스크립트
//
// 사용법 (저장소 루트에서)
//   1. 비교할 브랜치를 빌드해서 띄운다: pnpm build && pnpm start -p 3000
//   2. node design/compare/capture.mjs <라벨> [기본 주소]
//      예) node design/compare/capture.mjs gpt http://localhost:3000
//   3. 두 라벨을 다 찍었으면 비교 페이지를 만든다: node design/compare/report.mjs gpt claude
//
// 결과는 design/compare/out/<라벨>/ 에 저장된다(git에 올리지 않는다).
// 로컬 Chrome을 쓰고, 화면 폭마다 첫 화면과 전체 페이지를 찍는다. 가로 스크롤이 생기면 경고를 남긴다.
import { mkdir, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const label = process.argv[2];
const base = (process.argv[3] ?? "http://localhost:3000").replace(/\/$/, "");
if (!label) {
  console.error("라벨이 필요합니다. 예) node design/compare/capture.mjs gpt http://localhost:3000");
  process.exit(1);
}

const pages = [
  { name: "home", path: "/" },
  { name: "pickon", path: "/projects/pickon" },
];
const widths = [
  { width: 360, height: 780, scale: 2 },
  { width: 390, height: 844, scale: 2 },
  { width: 768, height: 1024, scale: 1 },
  { width: 1280, height: 800, scale: 1 },
  { width: 1440, height: 900, scale: 1 },
];

// Windows·macOS 기본 설치 경로에서 Chrome을 찾는다. CHROME_PATH 환경 변수가 있으면 그 경로를 쓴다
const chromeCandidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
].filter(Boolean);
const executablePath = chromeCandidates.find((candidate) => existsSync(candidate));
if (!executablePath) {
  console.error("Chrome을 찾지 못했습니다. CHROME_PATH 환경 변수로 경로를 지정하세요.");
  process.exit(1);
}

const outDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "out", label);
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch({ executablePath });
const summary = [];
for (const target of pages) {
  for (const size of widths) {
    const context = await browser.newContext({
      viewport: { width: size.width, height: size.height },
      deviceScaleFactor: size.scale,
      locale: "ko-KR",
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    const response = await page.goto(base + target.path, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    const file = `${target.name}-${size.width}`;
    await page.screenshot({ path: path.join(outDir, `${file}-first.png`) });
    await page.screenshot({ path: path.join(outDir, `${file}-full.png`), fullPage: true });
    summary.push({ page: target.name, width: size.width, status: response?.status(), horizontalOverflowPx: overflow });
    console.log(`${file}: HTTP ${response?.status()}${overflow > 0 ? ` · 가로 스크롤 ${overflow}px` : ""}`);
    await context.close();
  }
}
await browser.close();
await writeFile(path.join(outDir, "summary.json"), JSON.stringify({ label, base, capturedAt: new Date().toISOString(), summary }, null, 2));
console.log(`저장 위치: ${outDir}`);
