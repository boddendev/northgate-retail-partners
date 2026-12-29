"use client";

import { useLanguage } from "@/components/LanguageProvider";

export function Onboarding() {
  const { t } = useLanguage();

  return (
    <section id="onboarding" className="section-anchor bg-white py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <p className="text-xs font-semibold tracking-[0.16em] text-accent uppercase">
          {t.onboarding.eyebrow}
        </p>
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-[-0.035em] text-navy sm:text-4xl">
          {t.onboarding.title}
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-7 text-slate">{t.onboarding.intro}</p>

        <ol className="mt-12 grid gap-5 lg:grid-cols-3">
          {t.onboarding.steps.map((step, index) => (
            <li key={step.number} className="relative">
              {index < t.onboarding.steps.length - 1 ? (
                <span className="absolute top-7 left-[3.25rem] hidden h-px w-[calc(100%-1.5rem)] bg-line lg:block" />
              ) : null}
              <article className="card-lift relative h-full rounded-2xl border border-line bg-surface p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-lg font-semibold text-white">
                  {step.number}
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-[-0.02em] text-navy">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate">{step.body}</p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
