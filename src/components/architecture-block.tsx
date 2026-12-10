import type { ArchitectureBlock as ArchitectureBlockData, Step } from "@/data/types";
import { keepTogether } from "./keep-together";

// 구조 블록 하나: 제목, 한 줄 설명, 표(table) 또는 단순한 흐름(flow), 보조 설명
export function ArchitectureBlock({ block }: { block: ArchitectureBlockData }) {
  return (
    <div>
      <h3 className="text-block">{block.title}</h3>
      {block.summary && <p className="mt-2 max-w-text text-muted">{keepTogether(block.summary)}</p>}
      <div className="mt-5">
        {block.kind === "table" ? (
          <ArchitectureTable title={block.title} columns={block.columns} rows={block.rows} />
        ) : (
          <ArchitectureFlow steps={block.steps} />
        )}
      </div>
      {block.note && <p className="mt-3 max-w-text text-caption text-muted tabular-nums">{keepTogether(block.note)}</p>}
    </div>
  );
}

// 값이 짧은 표(예: 날짜별 정원)는 360px에서도 그대로 읽히므로 모바일에서도 표로 둔다
function isCompactTable(columns: string[], rows: string[][]) {
  return columns.length <= 5 && rows.every((row) => row.slice(1).every((cell) => cell.length <= 6));
}

const cellClass = "px-4 py-3 text-left align-top";

// 저장 위치·구성 요소 표. 글이 긴 표는 sm 미만에서 행마다 "열 이름: 값" 목록으로 바꿔 가로 스크롤을 막는다
function ArchitectureTable({ title, columns, rows }: { title: string; columns: string[]; rows: string[][] }) {
  const compact = isCompactTable(columns, rows);

  return (
    <>
      <div className={`overflow-hidden rounded-panel border border-line bg-surface ${compact ? "" : "hidden sm:block"}`}>
        <table className="w-full border-collapse tabular-nums">
          <caption className="sr-only">{title}</caption>
          <thead className="bg-surface-muted">
            <tr>
              {columns.map((column) => (
                <th key={column} scope="col" className={`${cellClass} text-label leading-[1.7] text-muted`}>
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.join("|")} className="border-t border-line">
                {row.map((cell, index) =>
                  index === 0 ? (
                    <th key={index} scope="row" className={`${cellClass} font-semibold`}>
                      {keepTogether(cell)}
                    </th>
                  ) : (
                    <td key={index} className={cellClass}>
                      {keepTogether(cell)}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 모바일 목록: 행 이름(첫 칸)을 제목으로, 나머지 칸을 값으로 둔다. 값이 한 칸뿐이면 열 이름은 생략한다 */}
      {!compact && (
        <ul role="list" className="divide-y divide-line rounded-panel border border-line bg-surface sm:hidden">
          {rows.map((row) => (
            <li key={row.join("|")} className="px-4 py-3.5">
              <p className="font-semibold">{keepTogether(row[0])}</p>
              {columns.length === 2 ? (
                <p className="mt-0.5">{keepTogether(row[1])}</p>
              ) : (
                <dl className="mt-1.5 space-y-1.5">
                  {row.slice(1).map((cell, index) => (
                    <div key={index}>
                      <dt className="text-caption text-muted">{columns[index + 1]}</dt>
                      <dd>{keepTogether(cell)}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

// 단순한 흐름. md 이상은 가로로 놓고 단계 사이에 화살표를 그린다(globals.css의 .flow-step)
function ArchitectureFlow({ steps }: { steps: Step[] }) {
  return (
    <ol role="list" className="grid gap-3 md:grid-flow-col md:auto-cols-fr md:gap-11">
      {steps.map((step, index) => (
        <li key={step.title} className="flow-step relative rounded-panel border border-line bg-surface p-5">
          <span aria-hidden="true" className="text-label text-muted tabular-nums">
            {String(index + 1).padStart(2, "0")}
          </span>
          <p className="mt-1 font-semibold">{keepTogether(step.title)}</p>
          {step.body && <p className="mt-1 text-muted">{keepTogether(step.body)}</p>}
        </li>
      ))}
    </ol>
  );
}
