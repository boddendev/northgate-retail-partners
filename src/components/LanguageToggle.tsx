"use client";

import { useLanguage } from "@/components/LanguageProvider";

export function LanguageToggle({ dark = false, className = "" }: { dark?: boolean; className?: string }) {
  const { locale, setLocale, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.nav.language}
      data-locale={locale}
      className={`nrp-lang ${dark ? "nrp-lang-dark" : ""} ${className}`}
    >
      <span aria-hidden="true" className="nrp-lang-indicator" />
      {(["en", "es"] as const).map((language) => (
        <button
          key={language}
          type="button"
          onClick={() => setLocale(language)}
          aria-pressed={locale === language}
          className="nrp-lang-button"
        >
          {language.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
