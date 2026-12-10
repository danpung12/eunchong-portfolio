import type { ArchitectureBlock } from "@/data/types";

interface ArchitectureTableProps {
  block: ArchitectureBlock;
}

/**
 * 상세 페이지 구조 블록.
 * - kind === "table": 저장 위치·시스템 구성·정원 검증 표
 * - kind === "flow": 실제 순서가 있는 처리 단계(01/02/03)
 */
export function ArchitectureTable({ block }: ArchitectureTableProps) {
  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <h3 className="text-[1.25rem] leading-[1.35] font-bold tracking-[-0.02em] text-text lg:text-[1.375rem]">
          {block.title}
        </h3>
        {block.summary ? (
          <p className="max-w-[40rem] text-[1rem] leading-[1.7] text-muted md:text-[1.0625rem]">
            {block.summary}
          </p>
        ) : null}
      </div>

      {block.kind === "table" ? (
        <div className="overflow-x-auto rounded-panel border border-line bg-surface">
          <table className="w-full border-collapse text-left text-[0.875rem] leading-[1.6] md:text-[0.9375rem]">
            <thead>
              <tr className="border-b border-line bg-surface-muted/70">
                {block.columns.map((column) => (
                  <th
                    key={column}
                    scope="col"
                    className="px-3.5 py-3 text-[0.8125rem] font-semibold break-keep [overflow-wrap:normal] text-muted md:px-5 md:py-3.5 md:text-[0.875rem]"
                  >
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {block.rows.map((row, rowIndex) => (
                <tr key={`${block.title}-row-${rowIndex}`}>
                  {row.map((cell, cellIndex) => (
                    <td
                      key={`${block.title}-cell-${rowIndex}-${cellIndex}`}
                      className={
                        cellIndex === 0
                          ? "px-3.5 py-3 align-top font-semibold break-keep [overflow-wrap:normal] text-text tabular-nums md:px-5 md:py-3.5"
                          : "px-3.5 py-3 align-top text-text/90 tabular-nums md:px-5 md:py-3.5"
                      }
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <ol className="grid gap-4 md:grid-cols-3">
          {block.steps.map((step, index) => (
            <li
              key={step.title}
              className="flex flex-col gap-2 rounded-panel border border-line bg-surface p-5"
            >
              <span className="text-[0.8125rem] font-semibold text-muted tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="text-[1rem] leading-[1.45] font-bold text-text">
                {step.title}
              </p>
              {step.body ? (
                <p className="text-[0.9375rem] leading-[1.65] text-muted">
                  {step.body}
                </p>
              ) : null}
            </li>
          ))}
        </ol>
      )}

      {block.note ? (
        <p className="text-[0.8125rem] leading-[1.6] text-muted tabular-nums md:text-[0.875rem]">
          {block.note}
        </p>
      ) : null}
    </div>
  );
}
