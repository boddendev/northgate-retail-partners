"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { BrandDivider } from "@/components/Logo";
import { Reveal } from "@/components/Reveal";

function StandardMark({ code }: { code: string }) {
  switch (code) {
    case "01":
      // Precision price/balance line mark
      return (
        <svg viewBox="0 0 28 28" fill="none" className="h-6 w-6" aria-hidden="true">
          <path d="M4 20H24" stroke="#D49B54" strokeWidth="1.35" />
          <path d="M7 14H21" stroke="#F5F2EB" strokeOpacity="0.65" strokeWidth="1.2" />
          <path d="M14 6V20" stroke="#D49B54" strokeWidth="1.35" />
          <rect x="12.25" y="4.25" width="3.5" height="3.5" stroke="#D49B54" strokeWidth="1.2" />
        </svg>
      );
    case "02":
      // Documented authorization frame
      return (
        <svg viewBox="0 0 28 28" fill="none" className="h-6 w-6" aria-hidden="true">
          <rect x="5" y="4" width="18" height="20" stroke="#F5F2EB" strokeOpacity="0.55" strokeWidth="1.2" />
          <path d="M9 10H19M9 14H16" stroke="#D49B54" strokeWidth="1.35" />
          <path d="M9.5 18.5L11.5 20.5L15.5 16.5" stroke="#D49B54" strokeWidth="1.35" />
        </svg>
      );
    case "03":
      // Architectural catalog symmetry
      return (
        <svg viewBox="0 0 28 28" fill="none" className="h-6 w-6" aria-hidden="true">
          <path d="M6 23V13C6 8.6 9.6 5 14 5C18.4 5 22 8.6 22 13V23" stroke="#D49B54" strokeWidth="1.35" />
          <path d="M10.5 23V14.5C10.5 12.6 12.1 11 14 11C15.9 11 17.5 12.6 17.5 14.5V23" stroke="#F5F2EB" strokeOpacity="0.6" strokeWidth="1.2" />
          <path d="M4 23H24" stroke="#D49B54" strokeWidth="1.2" />
        </svg>
      );
    default:
      // Direct single-point accountability
      return (
        <svg viewBox="0 0 28 28" fill="none" className="h-6 w-6" aria-hidden="true">
          <circle cx="14" cy="14" r="9" stroke="#F5F2EB" strokeOpacity="0.5" strokeWidth="1.2" />
          <circle cx="14" cy="14" r="2.5" fill="#D49B54" />
          <path d="M14 5V8.5M14 19.5V23M5 14H8.5M19.5 14H23" stroke="#D49B54" strokeWidth="1.2" />
        </svg>
      );
  }
}

export function BrandStandards() {
  const { t } = useLanguage();

  return (
    <section
      id="standards"
      className="nrp-arch-grid-dark relative overflow-hidden border-b border-[#F5F2EB]/10 bg-[#111917] py-14 text-[#F5F2EB] sm:py-20 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,155,84,0.09),transparent_55%)]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left 5 cols: Editorial statement */}
          <div className="min-w-0 lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <p className="nrp-editorial-label nrp-editorial-label-dark">
                  {t.standards.index}
                </p>
                <h2 className="mt-4 font-display text-[1.85rem] font-bold tracking-[-0.03em] leading-[1.12] text-[#F5F2EB] sm:text-[2.5rem]">
                  {t.standards.title}
                </h2>
                <p className="mt-5 text-[15px] leading-[1.75] text-[#9BA6A1]">
                  {t.standards.intro}
                </p>
              </Reveal>

              <Reveal delay={140}>
                <blockquote className="mt-6 border-l-2 border-[#D49B54] pl-4 sm:mt-8 sm:pl-5">
                  <p className="font-display text-[1.15rem] font-semibold tracking-[-0.02em] leading-[1.5] text-[#F5F2EB]/92">
                    “{t.standards.quote}”
                  </p>
                </blockquote>
              </Reveal>
            </div>
          </div>

          {/* Right 7 cols: Hairline architectural 2x2 grid */}
          <div className="min-w-0 lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {t.standards.items.map((item, idx) => (
                <Reveal
                  key={item.code}
                  delay={idx * 120}
                  className="h-full"
                >
                  <div className="nrp-card nrp-card-dark group h-full rounded-lg border border-[#F5F2EB]/14 bg-[#111917]/80 p-5 sm:p-6 lg:p-8">
                  <div className="flex items-center">
                    <span className="nrp-card-icon inline-flex"><StandardMark code={item.code} /></span>
                  </div>

                  <h3 className="mt-4 font-display text-[1.25rem] sm:text-[1.35rem] font-bold tracking-[-0.03em] leading-[1.25] text-[#F5F2EB] transition-colors group-hover:text-[#D49B54]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-[14px] leading-[1.7] text-[#9BA6A1]">
                    {item.body}
                  </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-10" delay={120}>
              <BrandDivider dark />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
