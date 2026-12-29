"use client";

import { useLanguage } from "@/components/LanguageProvider";

export function BrandStandards() {
  const { t } = useLanguage();

  return (
    <section id="standards" className="section-anchor bg-surface py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <p className="text-xs font-semibold tracking-[0.16em] text-accent uppercase">
          {t.standards.eyebrow}
        </p>
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-[-0.035em] text-navy sm:text-4xl">
          {t.standards.title}
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-7 text-slate">{t.standards.intro}</p>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {t.standards.items.map((item, index) => (
            <article
              key={item.title}
              className="card-lift rounded-2xl border border-line bg-white p-6"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy text-sm font-semibold text-white">
                0{index + 1}
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-[-0.02em] text-navy">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
