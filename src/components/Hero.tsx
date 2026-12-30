"use client";

import type { CSSProperties } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { Monogram } from "@/components/Logo";
function delay(ms: number): CSSProperties {
  return { animationDelay: ms + "ms" };
}

function HeadlineBlock({
  text,
  start,
  className = "",
}: {
  text: string;
  start: number;
  className?: string;
}) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((word, index) => (
        <span key={index}>
          <span className="nrp-hero-mask">
            <span className="nrp-hero-word" style={delay(start)}>
              {word}
            </span>
          </span>
          {index < words.length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
}

export function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="top"
      className="nrp-arch-grid relative overflow-hidden border-b border-[#121518]/10 bg-[#F5F2EB]"
    >
      {/* Subtle warm vignette so the architectural grid breathes cleanly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(184,125,59,0.08),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(17,25,23,0.05),transparent_50%)]"
      />

      <div aria-hidden="true" className="nrp-hero-ambient" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6 pb-14 pt-10 sm:pb-20 sm:pt-14 lg:px-8 lg:pb-20 lg:pt-16">
        <div className="nrp-hero-grid grid grid-cols-1 items-start gap-8 lg:items-center lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] lg:gap-10">
          {/* Left 6 columns: Editorial Typography */}
          <div className="nrp-hero-copy min-w-0">
            <div className="nrp-hero-in nrp-mobile-first" style={delay(0)}>
              <p className="nrp-editorial-label">{t.hero.eyebrow}</p>
            </div>

            <div className="nrp-mobile-heading">
              <h1 className="mt-5 font-display text-[2.1rem] font-bold leading-[1.12] tracking-[-0.03em] text-[#121518] min-[390px]:text-[2.25rem] sm:mt-6 sm:text-[3.2rem] sm:leading-[1.08] lg:text-[3.2rem] xl:text-[3.7rem]">
                <HeadlineBlock text={t.hero.headlineLead} start={110} />{" "}
                <HeadlineBlock text={t.hero.headlineAccent} start={220} className="font-extrabold text-[#8C5B24]" />{" "}
                <HeadlineBlock text={t.hero.headlineTail} start={330} />
              </h1>
            </div>

            <div className="nrp-hero-in nrp-mobile-description" style={delay(440)}>
              <p className="mt-6 max-w-xl text-[16px] sm:mt-7 leading-[1.72] text-[#5A6066] sm:text-[17px]">
                {t.hero.subheadline}
              </p>
            </div>

            <div className="nrp-hero-in nrp-mobile-actions" style={delay(550)}>
              <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 lg:gap-3 xl:gap-3">
                <a
                  href="#contact"
                  className="nrp-btn group inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-md bg-[#111917] px-6 lg:px-4 xl:px-5 text-center sm:w-auto py-3.5 text-[14px] font-semibold text-[#F5F2EB] shadow-[0_10px_28px_rgba(17,25,23,0.14)] hover:bg-[#1B2B26]"
                >
                  <span>{t.hero.primaryCta}</span>
                  <span
                    aria-hidden="true"
                    className="text-[#D49B54] transition-transform duration-200 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </a>

                <a
                  href="#models"
                  className="nrp-btn nrp-btn-light group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md text-center sm:w-auto border border-[#121518]/15 bg-[#FAF8F3] px-5 lg:px-4 xl:px-5 py-3.5 text-[14px] font-semibold text-[#121518] hover:border-[#B87D3B] hover:text-[#8C5B24]"
                >
                  <span>{t.hero.secondaryCta}</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-y-1"
                  >
                    ↓
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Right 6 columns: Brand management workspace photograph */}
          <div className="nrp-hero-visual min-w-0">
            <figure className="nrp-hero-in m-0 overflow-hidden rounded-lg border border-[#111917] bg-[#111917] text-[#F5F2EB] shadow-[0_24px_60px_rgba(17,25,23,0.18)]" style={delay(220)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/hero-work.webp"
                srcSet="/images/hero-work-640.webp 640w, /images/hero-work.webp 1152w"
                sizes="(min-width: 640px) 1152px, 100vw"
                width={1152}
                height={864}
                alt={t.hero.imageAlt}
                fetchPriority="high"
                decoding="async"
                className="block aspect-[4/3] h-auto w-full max-w-full object-cover"
              />
              <figcaption className="border-t border-[#D49B54]/35 px-5 py-4 sm:px-6 sm:py-5">
                <p className="font-display text-[1.05rem] font-bold leading-snug tracking-[-0.02em] text-[#F5F2EB] sm:text-[1.15rem]">
                  {t.hero.imageTitle}
                </p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#B8C0BA]">
                  {t.hero.imageCaption}
                </p>
              </figcaption>
            </figure>
          </div>
        </div>

          {/* Commercial models summary */}
          <div className="nrp-hero-in mt-10 sm:mt-12" style={delay(660)}>
            <div className="nrp-dark-panel relative overflow-hidden rounded-lg border border-[#111917] bg-[#111917] p-5 text-[#F5F2EB] shadow-[0_24px_60px_rgba(17,25,23,0.12)] sm:p-8">
              <div aria-hidden="true" className="nrp-accent-line" />
              <div className="relative">
                <div className="flex items-center justify-between gap-3 border-b border-[#F5F2EB]/12 pb-5">
                  <div className="grid min-w-0 flex-1 gap-3 lg:grid-cols-2 lg:items-end lg:gap-8">
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-[#D49B54] sm:tracking-[0.22em]">
                        {t.hero.panelTag}
                      </p>
                      <h2 className="mt-1.5 font-display text-[1.3rem] leading-tight font-bold sm:text-[1.45rem] tracking-[-0.03em] text-[#F5F2EB]">
                        {t.hero.panelTitle}
                      </h2>
                    </div>
                    <p className="text-[13px] leading-relaxed text-[#9BA6A1]">
                      {t.hero.panelCaption}
                    </p>
                  </div>
                  <Monogram variant="dark" className="h-10 w-10 shrink-0" />
                </div>

                <div className="mt-5 grid grid-cols-1 gap-2.5 md:grid-cols-3 md:gap-4">
                  {t.hero.panelTracks.map((track, idx) => (
                    <a
                      href="#models"
                      key={track.code}
                      className="nrp-track nrp-hero-in group flex items-center justify-between gap-4 rounded-md border border-[#F5F2EB]/10 bg-[#111917]/55 px-4 py-4"
                      style={delay(780 + idx * 110)}
                    >
                      <div className="min-w-0 flex-1">
                        <p className="font-display text-[14px] font-semibold tracking-[-0.02em] text-[#F5F2EB]">
                          {track.title}
                        </p>
                        <p className="mt-1 text-[12.5px] leading-relaxed text-[#9BA6A1]">
                          {track.detail}
                        </p>
                      </div>
                      <span aria-hidden="true" className="shrink-0 text-[#D49B54] transition-transform duration-200 group-hover:translate-x-1">→</span>
                    </a>
                  ))}
                </div>

                <div className="mt-5 flex flex-col items-start gap-2 border-t border-[#F5F2EB]/12 pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <span className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-[#9BA6A1]">
                    {t.hero.panelFooterLabel}
                  </span>
                  <span className="min-w-0 text-left text-[12px] font-medium leading-relaxed text-[#D49B54]">
                    {t.hero.panelFooterValue}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
  );
}
