"use client";

import { useLanguage } from "@/components/LanguageProvider";

export function MarqueeBand() {
  const { t } = useLanguage();

  return (
    <div
      className="nrp-marquee w-full max-w-full overflow-hidden border-y border-[#D49B54]/25 bg-[#111917] py-4 text-[#F5F2EB]"
      role="region"
      aria-label={t.models.index}
    >
      <div className="nrp-marquee-track">
        {[0, 1].map((group) => (
          <div key={group} className="nrp-marquee-group" aria-hidden={group === 1 ? true : undefined}>
            {[...t.marquee, ...t.marquee].map((label, idx) => (
              <div
                key={group + "-" + idx}
                aria-hidden={group === 0 && idx >= t.marquee.length ? true : undefined}
                className="flex shrink-0 items-center gap-7 pr-7"
              >
                <span className="whitespace-nowrap font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#F5F2EB]/85">
                  {label}
                </span>
                <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rotate-45 bg-[#D49B54]" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
