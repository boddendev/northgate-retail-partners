"use client";

import { useLanguage } from "@/components/LanguageProvider";

export function PartnershipModels() {
  const { t } = useLanguage();

  return (
    <section id="models" className="section-anchor bg-white py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <p className="text-xs font-semibold tracking-[0.16em] text-accent uppercase">
          {t.models.eyebrow}
        </p>
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-[-0.035em] text-navy sm:text-4xl">
          {t.models.title}
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-7 text-slate">{t.models.intro}</p>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {t.models.items.map((item) => (
            <article
              key={item.id}
              className="card-lift flex h-full flex-col rounded-2xl border border-line bg-surface p-6"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-semibold tracking-[0.16em] text-accent">
                  {item.kicker}
                </span>
                <span className="rounded-full border border-line bg-white px-2.5 py-1 text-[0.7rem] font-medium text-muted">
                  {item.subtitle}
                </span>
              </div>
              <h3 className="mt-5 text-xl font-semibold tracking-[-0.03em] text-navy">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate">{item.body}</p>
              <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
                {item.points.map((point) => (
                  <li key={point} className="flex gap-2 text-sm leading-6 text-slate">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
