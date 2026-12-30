"use client";

import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { Reveal } from "@/components/Reveal";
import type { InquiryType } from "@/lib/i18n";

type PartnershipModelsProps = {
  onSelectModelForInquiry: (inquiryType: InquiryType) => void;
};

export function PartnershipModels({
  onSelectModelForInquiry,
}: PartnershipModelsProps) {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);

  const items = t.models.items;
  const active = items[activeIndex] ?? items[0];

  function handleDiscuss(inquiryType: InquiryType) {
    onSelectModelForInquiry(inquiryType);
    const target = document.getElementById("contact");
    if (target) {
      target.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
      });
    }
  }

  return (
    <section
      id="models"
      className="border-b border-[#121518]/10 bg-[#F5F2EB] py-14 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-7">
            <Reveal>
              <p className="nrp-editorial-label">
                {t.models.index}
              </p>
              <h2 className="mt-4 font-display text-[1.85rem] font-bold tracking-[-0.03em] leading-[1.12] text-[#121518] sm:text-[2.5rem]">
                {t.models.title}
              </h2>
            </Reveal>
          </div>
          <div className="min-w-0 lg:col-span-5">
            <Reveal delay={100}>
              <p className="text-[15px] leading-[1.7] text-[#5A6066]">
                {t.models.intro}
              </p>
            </Reveal>
          </div>
        </div>

        {/* Interactive Tab Selector with Animated Brass Indicator */}
        <div
            role="tablist"
            aria-label={t.models.selectorLabel}
            className="relative mt-8 grid grid-cols-1 gap-2.5 sm:mt-12 md:grid-cols-3 md:gap-4"
          >

            {items.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <Reveal key={item.id} delay={idx * 120} className="h-full" presentation>
                <button
                  role="tab"
                  type="button"
                  id={`tab-${item.id}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${item.id}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`nrp-card group flex min-h-14 cursor-pointer h-full w-full min-w-0 items-center justify-between gap-3 rounded-lg border px-5 py-4 text-left sm:py-6 ${
                    isSelected
                      ? "nrp-card-active border-[#B87D3B] bg-[#FAF8F3] text-[#121518] shadow-[0_12px_30px_rgba(184,125,59,0.12)]"
                      : "border-[#121518]/12 bg-[#F5F2EB] text-[#5A6066]"
                  }`}
                >
                  <span className="min-w-0 font-display tracking-[-0.03em] text-[1.05rem] leading-snug font-semibold sm:text-[1.15rem]">
                    {item.shortTitle}
                  </span>
                  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={`h-4 w-4 shrink-0 transition-colors ${isSelected ? "text-[#B87D3B]" : "text-[#5A6066]/70 group-hover:text-[#B87D3B]"}`}>
                    <path d={isSelected ? "M4 10.5l4 4 8-9" : "M4 10h12m-5-5 5 5-5 5"} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                </Reveal>
              );
            })}
          </div>
        
        {/* Active Model Detail Canvas */}
        <div
          key={active.id}
          role="tabpanel"
          id={`panel-${active.id}`}
          aria-labelledby={`tab-${active.id}`}
          className="mt-8 grid grid-cols-1 gap-8 sm:mt-10 lg:grid-cols-12 lg:gap-12"
        >
          {/* Left 6 cols: Editorial narrative & commercial fit */}
          <Reveal className="lg:col-span-6">
          <div className="flex h-full flex-col justify-between">
            <div>
              <p className="nrp-editorial-label">{active.tag}</p>

              <h3 className="mt-5 font-display text-[1.55rem] font-bold tracking-[-0.03em] leading-[1.2] text-[#121518] sm:text-[2.05rem]">
                {active.title}
              </h3>

              <p className="mt-5 text-[15.5px] leading-[1.75] text-[#5A6066]">
                {active.summary}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-5 border-t border-[#121518]/12 pt-6 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.1em] sm:tracking-[0.2em] text-[#B87D3B]">
                    {t.models.alignmentHeading}
                  </p>
                  <p className="mt-2 text-[13.5px] leading-[1.65] text-[#121518]/85">
                    {active.alignment}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.1em] sm:tracking-[0.2em] text-[#B87D3B]">
                    {t.models.fitHeading}
                  </p>
                  <p className="mt-2 text-[13.5px] leading-[1.65] text-[#121518]/85">
                    {active.fit}
                  </p>
                </div>
              </div>
            </div>
          </div>
          </Reveal>

          {/* Right 6 cols: Hairline Operating Scope Dossier */}
          <Reveal delay={140} className="lg:col-span-6">
          <div className="h-full">
            <div className="nrp-card group flex h-full flex-col justify-between rounded-lg border border-[#121518]/14 bg-[#FAF8F3] p-5 sm:p-9">
              <div>
                <div className="flex items-center justify-between border-b border-[#121518]/10 pb-4">
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] sm:tracking-[0.2em] text-[#121518]">
                    {t.models.scopeHeading}
                  </p>
                </div>

                <ul className="mt-2 divide-y divide-[#121518]/10">
                  {active.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 py-4 text-[14.5px] leading-[1.6] text-[#121518]/90"
                    >
                      <span aria-hidden="true" className="mt-[11px] h-px w-3 shrink-0 bg-[#B87D3B]" />
                      <span className="min-w-0 flex-1">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 border-t border-[#121518]/10 pt-5 sm:mt-8 sm:pt-6">
                <button
                  type="button"
                  onClick={() => handleDiscuss(active.inquiryType)}
                  className="nrp-btn group inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-3 rounded-md text-center sm:w-auto bg-[#111917] px-5 py-3 text-[13.5px] font-semibold text-[#F5F2EB] hover:bg-[#1B2B26]"
                >
                  <span>{t.models.discussCta}</span>
                  <span
                    aria-hidden="true"
                    className="text-[#D49B54] transition-transform duration-200 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </button>
              </div>
            </div>
          </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
