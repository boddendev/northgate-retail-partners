"use client";

import { useState } from "react";
import { Logo } from "@/components/Logo";
import { useLanguage } from "@/components/LanguageProvider";
import type { Locale } from "@/lib/i18n";

const links = [
  { href: "#models", key: "models" as const },
  { href: "#standards", key: "standards" as const },
  { href: "#onboarding", key: "onboarding" as const },
  { href: "#contact", key: "contact" as const },
];

export function Navbar() {
  const { t, locale, setLocale } = useLanguage();
  const [open, setOpen] = useState(false);

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-white/90 backdrop-blur-md">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-navy focus:px-3 focus:py-2 focus:text-sm focus:text-white"
      >
        {t.skipToContent}
      </a>
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-4 px-5 sm:px-6">
        <a href="#top" className="shrink-0" onClick={closeMenu}>
          <Logo />
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link text-sm font-medium text-slate transition-colors hover:text-navy"
            >
              {t.nav[link.key]}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageToggle locale={locale} setLocale={setLocale} label={t.nav.language} />
          <a href="#contact" className="btn-primary h-10 px-4 text-sm">
            {t.nav.cta}
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageToggle locale={locale} setLocale={setLocale} label={t.nav.language} />
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line text-navy"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? t.nav.closeMenu : t.nav.openMenu}</span>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              {open ? (
                <path d="M4 4l10 10M14 4 4 14" stroke="currentColor" strokeWidth="1.7" />
              ) : (
                <path d="M3 5h12M3 9h12M3 13h12" stroke="currentColor" strokeWidth="1.7" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-nav" className="border-t border-line bg-white px-5 py-4 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-md px-2 py-2.5 text-sm font-medium text-navy hover:bg-surface"
                onClick={closeMenu}
              >
                {t.nav[link.key]}
              </a>
            ))}
            <a
              href="#contact"
              className="btn-primary mt-2 h-11 px-4 text-sm"
              onClick={closeMenu}
            >
              {t.nav.cta}
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

function LanguageToggle({
  locale,
  setLocale,
  label,
}: {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  label: string;
}) {
  return (
    <div
      className="inline-flex rounded-md border border-line bg-surface p-0.5"
      role="group"
      aria-label={label}
    >
      {(["en", "es"] as const).map((code) => {
        const active = locale === code;
        return (
          <button
            key={code}
            type="button"
            className={`lang-btn min-w-9 rounded px-2 py-1 text-xs font-semibold tracking-wide uppercase transition-colors ${
              active ? "bg-navy text-white" : "text-muted hover:text-navy"
            }`}
            aria-pressed={active}
            onClick={() => setLocale(code)}
          >
            {code}
          </button>
        );
      })}
    </div>
  );
}
