"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { Reveal } from "@/components/Reveal";

export function CompensationTransparency() {
  const { t } = useLanguage();
  const c = t.compensation;

  return (
    <section
      id="compensation"
      className="border-b border-[#121518]/10 bg-[#F5F2EB] py-14 sm:py-20 lg:py-28"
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

        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-12 md:grid-cols-3">
          {c.items.map((item, idx) => (
            <Reveal key={item.code} delay={idx * 120} className="h-full">
              <div className="nrp-card group flex h-full flex-col rounded-lg border border-[#121518]/14 bg-[#FAF8F3] p-5 sm:p-6 lg:p-7">
                <div className="flex items-center justify-between border-b border-[#121518]/10 pb-4">
                  <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#B87D3B]">
                    {item.code}
                  </span>
                  <span aria-hidden="true" className="h-2 w-2 bg-[#B87D3B]" />
                </div>
                <h3 className="mt-5 font-display text-[1.2rem] font-bold leading-[1.25] tracking-[-0.03em] text-[#121518] sm:text-[1.3rem]">
                  {item.title}
                </h3>
                <dl className="mt-4 divide-y divide-[#121518]/10 border-t border-[#121518]/10">
                  <div className="py-3.5">
                    <dt className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#8C5B24]">
                      {c.basisLabel}
                    </dt>
                    <dd className="mt-1.5 text-[14px] leading-[1.65] text-[#121518]/90">{item.basis}</dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#8C5B24]">
                      {c.calculationLabel}
                    </dt>
                    <dd className="mt-1.5 text-[14px] leading-[1.65] text-[#121518]/90">{item.calculation}</dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Reveal delay={120} className="h-full">
            <div className="h-full rounded-lg border border-[#121518]/14 bg-[#FAF8F3] p-5 sm:p-7">
              <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#121518]">
                {c.principlesHeading}
              </p>
              <ul className="mt-3 divide-y divide-[#121518]/10">
                {c.principles.map((item) => (
                  <li key={item} className="flex items-start gap-3 py-3.5 text-[14px] leading-[1.65] text-[#121518]/90">
                    <span aria-hidden="true" className="mt-[11px] h-px w-3 shrink-0 bg-[#B87D3B]" />
                    <span className="min-w-0 flex-1">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={240} className="h-full">
            <div className="nrp-card nrp-card-dark relative h-full overflow-hidden rounded-lg border border-[#16231F] bg-[#111917] p-5 text-[#F5F2EB] sm:p-7">
              <div aria-hidden="true" className="nrp-panel-glow" />
              <div className="relative">
                <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#D49B54]">
                  {c.reportingHeading}
                </p>
                <ul className="mt-3 divide-y divide-[#F5F2EB]/12">
                  {c.reporting.map((item) => (
                    <li key={item} className="flex items-start gap-3 py-3.5 text-[14px] leading-[1.65] text-[#F5F2EB]/88">
                      <span aria-hidden="true" className="mt-[11px] h-px w-3 shrink-0 bg-[#D49B54]" />
                      <span className="min-w-0 flex-1">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
