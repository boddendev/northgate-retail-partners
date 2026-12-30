"use client";

import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { Reveal } from "@/components/Reveal";

export function Onboarding() {
  const { t } = useLanguage();
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section
      id="onboarding"
      className="border-b border-[#121518]/10 bg-[#ECE7DC] py-14 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-7">
            <Reveal>
              <p className="nrp-editorial-label">
                {t.onboarding.index}
              </p>
              <h2 className="mt-4 font-display text-[1.85rem] font-bold tracking-[-0.03em] leading-[1.12] text-[#121518] sm:text-[2.5rem]">
                {t.onboarding.title}
              </h2>
            </Reveal>
          </div>
          <div className="min-w-0 lg:col-span-5">
            <Reveal delay={100}>
              <p className="text-[15px] leading-[1.7] text-[#5A6066]">
                {t.onboarding.intro}
              </p>
            </Reveal>
          </div>
        </div>

        {/* Interactive 3-step timeline */}
        <div className="relative mt-8 sm:mt-14">
          {/* Animated connecting progress track */}
          <Reveal className="mb-5 sm:mb-6">
            <div aria-hidden="true" className="relative h-[3px] overflow-hidden rounded-full bg-[#121518]/12">
              <div className="nrp-progress-draw absolute inset-0">
                <div
                  className="h-full origin-left rounded-full bg-[#B87D3B] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{ transform: `scaleX(${(activeStep + 1) / t.onboarding.steps.length})` }}
                />
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-3 lg:gap-8">
            {t.onboarding.steps.map((step, idx) => {
              const isActive = idx === activeStep;
              const isCompleted = idx <= activeStep;

              return (
                <Reveal key={step.code} delay={idx * 130} className="h-full">
                  <button
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    onMouseEnter={() => setActiveStep(idx)}
                    onFocus={() => setActiveStep(idx)}
                    aria-pressed={isActive}
                    className={`nrp-card nrp-step group flex h-full w-full min-w-0 cursor-pointer flex-col justify-between rounded-lg border p-5 text-left sm:p-7 ${
                      isActive
                        ? "nrp-card-active border-[#B87D3B] bg-[#FAF8F3] shadow-[0_18px_40px_rgba(17,25,23,0.08)]"
                        : "border-[#121518]/12 bg-[#F5F2EB]/75 hover:border-[#B87D3B] hover:bg-[#FAF8F3]"
                    }`}
                  >
                    <div>
                      <div className="flex min-w-0 items-center justify-between gap-3 border-b border-[#121518]/10 pb-3">
                        <span
                          className={`nrp-step-number inline-flex shrink-0 items-center whitespace-nowrap font-display text-[13px] font-bold leading-5 tracking-[-0.01em] ${
                            isActive
                              ? "text-[#111917]"
                              : isCompleted
                                ? "text-[#8C5B24]"
                                : "text-[#5A6066]"
                          }`}
                        >
                          {t.onboarding.stepLabel} {idx + 1}
                        </span>
                        <span
                          className={`min-w-0 text-right font-mono text-[10px] uppercase leading-5 tracking-[0.08em] transition-colors sm:tracking-[0.12em] ${
                            isActive ? "text-[#B87D3B]" : "text-[#5A6066]"
                          }`}
                        >
                          {step.phase}
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-[1.3rem] font-bold tracking-[-0.03em] leading-[1.25] sm:text-[1.45rem] text-[#121518]">
                        {step.title}
                      </h3>

                      <p className="mt-3.5 text-[14.5px] leading-[1.7] text-[#5A6066]">
                        {step.body}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-[#121518]/10 pt-4 sm:mt-7">
                      <p className="text-[12.5px] font-medium leading-[1.55] text-[#8C5B24]">
                        {step.deliverable}
                      </p>
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Governance assurance bar */}
        <Reveal delay={220}>
          <div className="mt-8 flex flex-col gap-3 border-y border-[#121518]/14 py-5 sm:flex-row sm:items-center sm:justify-between">
            <span className="nrp-editorial-label sm:w-auto sm:shrink-0">
              {t.onboarding.noteLabel}
            </span>
            <p className="min-w-0 text-[14px] font-medium leading-relaxed text-[#121518]">
              {t.onboarding.noteText}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
