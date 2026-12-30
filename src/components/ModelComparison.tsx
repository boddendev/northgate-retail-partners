"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { Reveal } from "@/components/Reveal";

export function ModelComparison() {
  const { t } = useLanguage();
  const c = t.comparison;

  return (
    <section
      id="comparison"
      className="border-b border-[#121518]/10 bg-[#FAF8F3] py-14 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-7">
            <Reveal>
              <p className="nrp-editorial-label">{c.index}</p>
              <h2 className="mt-4 font-display text-[1.85rem] font-bold tracking-[-0.03em] leading-[1.12] text-[#121518] sm:text-[2.5rem]">
                {c.title}
              </h2>
            </Reveal>
          </div>
          <div className="min-w-0 lg:col-span-5">
            <Reveal delay={100}>
              <p className="text-[15px] leading-[1.7] text-[#5A6066]">{c.intro}</p>
            </Reveal>
          </div>
        </div>

        <Reveal delay={120} className="mt-8 sm:mt-12">
          <div
            role="table"
            aria-label={c.tableLabel}
            className="overflow-hidden rounded-lg border border-[#121518]/14 bg-[#F5F2EB]"
          >
            {/* Column headers (desktop) */}
            <div
              role="row"
              className="hidden border-b border-[#121518]/14 md:grid md:grid-cols-12"
            >
              <div
                role="columnheader"
                className="px-5 py-4 font-mono text-[10.5px] font-medium uppercase tracking-[0.16em] text-[#5A6066] md:col-span-3 lg:px-6"
              >
                {c.criterionLabel}
              </div>
              <div
                role="columnheader"
                className="border-l border-[#B87D3B]/35 bg-[#111917] px-5 py-4 font-display text-[15px] font-bold tracking-[-0.02em] text-[#F5F2EB] md:col-span-5 lg:px-6"
              >
                <span className="flex items-center gap-3">
                  <span aria-hidden="true" className="h-2 w-2 shrink-0 bg-[#D49B54]" />
                  {c.northgateLabel}
                </span>
              </div>
              <div
                role="columnheader"
                className="border-l border-[#121518]/12 px-5 py-4 font-display text-[15px] font-semibold tracking-[-0.02em] text-[#5A6066] md:col-span-4 lg:px-6"
              >
                {c.traditionalLabel}
              </div>
            </div>

            {/* Mobile column legend */}
            <div className="grid grid-cols-1 border-b border-[#121518]/14 sm:grid-cols-2 md:hidden">
              <p className="flex items-center gap-3 bg-[#111917] px-5 py-3.5 font-display text-[14px] font-bold tracking-[-0.02em] text-[#F5F2EB]">
                <span aria-hidden="true" className="h-2 w-2 shrink-0 bg-[#D49B54]" />
                {c.northgateLabel}
              </p>
              <p className="border-t border-[#121518]/10 px-5 py-3.5 font-display text-[14px] font-semibold tracking-[-0.02em] text-[#5A6066] sm:border-l sm:border-t-0">
                {c.traditionalLabel}
              </p>
            </div>

            {c.rows.map((row, idx) => (
              <div
                key={row.criterion}
                role="row"
                className={`grid grid-cols-1 md:grid-cols-12 ${
                  idx > 0 ? "border-t border-[#121518]/10" : ""
                }`}
              >
                <div
                  role="rowheader"
                  className="flex items-start gap-3 px-5 pb-3 pt-5 md:col-span-3 md:py-5 lg:px-6"
                >
                  <span className="mt-[3px] font-mono text-[11px] font-medium tracking-[0.12em] text-[#B87D3B]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 font-display text-[15px] font-semibold leading-snug tracking-[-0.02em] text-[#121518]">
                    {row.criterion}
                  </span>
                </div>

                <div
                  role="cell"
                  className="mx-5 border-l-2 border-[#B87D3B] bg-[#111917]/[0.035] px-4 py-3 md:col-span-5 md:mx-0 md:border-l md:border-l-[#B87D3B]/35 md:px-5 md:py-5 lg:px-6"
                >
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#8C5B24] md:hidden">
                    {c.northgateLabel}
                  </p>
                  <p className="mt-1.5 text-[14px] leading-[1.65] text-[#121518]/90 md:mt-0">
                    {row.northgate}
                  </p>
                </div>

                <div
                  role="cell"
                  className="mx-5 mb-5 mt-2 border-l-2 border-[#121518]/15 px-4 py-3 md:col-span-4 md:mx-0 md:mb-0 md:mt-0 md:border-l md:border-l-[#121518]/12 md:px-5 md:py-5 lg:px-6"
                >
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#5A6066] md:hidden">
                    {c.traditionalLabel}
                  </p>
                  <p className="mt-1.5 text-[14px] leading-[1.65] text-[#5A6066] md:mt-0">
                    {row.traditional}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={160}>
          <p className="mt-5 max-w-3xl border-l-2 border-[#B87D3B]/60 pl-4 text-[13px] leading-[1.7] text-[#5A6066]">
            {c.note}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
