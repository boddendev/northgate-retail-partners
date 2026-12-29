"use client";

import { useLanguage } from "@/components/LanguageProvider";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section id="top" className="site-grid relative overflow-hidden bg-surface">
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 bg-[radial-gradient(circle_at_top_right,rgba(15,118,110,0.12),transparent_55%)] lg:block" />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-24">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-accent uppercase">
            {t.hero.eyebrow}
          </p>
          <h1 className="mt-4 max-w-xl text-4xl font-semibold tracking-[-0.04em] text-navy sm:text-5xl sm:leading-[1.08]">
            {t.hero.headline}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-slate sm:text-lg">
            {t.hero.subheadline}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#contact" className="btn-primary h-12 px-5 text-sm">
              {t.hero.primaryCta}
            </a>
            <a href="#models" className="btn-secondary h-12 px-5 text-sm">
              {t.hero.secondaryCta}
            </a>
          </div>
        </div>

        <aside className="rounded-2xl border border-white/10 bg-navy p-6 text-white shadow-[0_24px_60px_rgba(15,30,54,0.22)] sm:p-7">
          <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-teal-200 uppercase">
            {t.hero.cardEyebrow}
          </p>
          <h2 className="mt-2 text-xl font-semibold tracking-[-0.03em]">
            {t.hero.cardTitle}
          </h2>
          <ul className="mt-6 space-y-4">
            {t.hero.cardModels.map((model, index) => (
              <li key={model.title} className="flex gap-3 border-b border-white/10 pb-4 last:border-0 last:pb-0">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white/8 text-xs font-semibold text-teal-200">
                  0{index + 1}
                </span>
                <span>
                  <span className="block text-sm font-semibold">{model.title}</span>
                  <span className="mt-1 block text-sm leading-6 text-slate-300">
                    {model.detail}
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-6 rounded-xl bg-white/6 p-4">
            <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-teal-200 uppercase">
              {t.hero.commitmentsTitle}
            </p>
            <ul className="mt-3 space-y-2">
              {t.hero.commitments.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-slate-100">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-300" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
