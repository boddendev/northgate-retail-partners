"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { Reveal } from "@/components/Reveal";

const images: Record<string, string> = {
  brand: "/images/work-brand-management.webp",
  wholesale: "/images/work-wholesale-operations.webp",
  brokerage: "/images/work-b2b-brokerage.webp",
};

export function WorkShowcase() {
  const { t } = useLanguage();
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="relative border-b border-[#121518]/10 bg-[#ECE7DC] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-6">
            <Reveal>
              <p className="nrp-editorial-label">{t.work.label}</p>
              <h2
                id="work-title"
                className="mt-4 font-display text-[1.85rem] font-bold tracking-[-0.03em] leading-[1.12] text-[#121518] sm:text-[2.5rem]"
              >
                {t.work.title}
              </h2>
            </Reveal>
          </div>
          <div className="min-w-0 lg:col-span-6">
            <Reveal delay={100}>
              <p className="text-[15px] leading-[1.7] text-[#5A6066]">
                {t.work.intro}
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-12 md:grid-cols-3 lg:gap-6">
          {t.work.items.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 120} className="h-full">
              <article className="nrp-category-card group flex h-full flex-col overflow-hidden rounded-lg border border-[#121518]/12 bg-[#FAF8F3]">
                <div className="overflow-hidden bg-[#F5F2EB]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={images[item.id]}
                    width={1152}
                    height={864}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="nrp-category-image block aspect-[4/3] h-auto w-full max-w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div aria-hidden="true" className="mb-4 h-px w-8 bg-[#B87D3B]" />
                  <h3 className="font-display text-[1.25rem] font-bold leading-[1.25] tracking-[-0.03em] text-[#121518]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-[1.7] text-[#5A6066]">
                    {item.body}
                  </p>
                  <a
                    href="#models"
                    className="nrp-underline mt-auto inline-flex min-h-11 items-center gap-2 self-start pt-4 text-[13.5px] font-semibold text-[#8C5B24]"
                  >
                    <span>{t.work.cardLink}</span>
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-6 sm:mt-8">
          <div className="flex flex-col gap-4 border-t border-[#121518]/15 pt-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
            <p className="max-w-2xl text-[13.5px] leading-relaxed text-[#5A6066]">
              {t.work.note}
            </p>
            <a
              href="#contact"
              className="nrp-btn nrp-btn-light group inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-3 rounded-md border border-[#121518]/15 bg-[#FAF8F3] px-5 py-3 text-center text-[14px] font-semibold text-[#121518] hover:border-[#B87D3B] hover:text-[#8C5B24] sm:w-auto"
            >
              <span>{t.work.cta}</span>
              <span aria-hidden="true" className="text-[#8C5B24] transition-transform duration-200 group-hover:translate-x-1">→</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
