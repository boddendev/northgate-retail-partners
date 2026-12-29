"use client";

import { Logo } from "@/components/Logo";
import { useLanguage } from "@/components/LanguageProvider";
import { siteConfig } from "@/config/site";

export function Footer() {
  const { t, locale } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-deep text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-6 md:grid-cols-[1.3fr_0.7fr]">
        <div>
          <Logo variant="light" />
          <p className="mt-5 max-w-md text-sm leading-6">{t.footer.statement}</p>
          <p className="mt-3 text-sm text-slate-200">
            {locale === "es" ? siteConfig.location.es : siteConfig.location.en}
          </p>
        </div>
        <nav className="grid grid-cols-2 gap-3 text-sm" aria-label="Footer">
          <a href="#models" className="hover:text-white">
            {t.nav.models}
          </a>
          <a href="#standards" className="hover:text-white">
            {t.nav.standards}
          </a>
          <a href="#onboarding" className="hover:text-white">
            {t.nav.onboarding}
          </a>
          <a href="#contact" className="hover:text-white">
            {t.nav.contact}
          </a>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            © {year} {siteConfig.name}. {t.footer.rights}
          </p>
          <a href={`mailto:${siteConfig.contactEmail}`} className="hover:text-white">
            {siteConfig.contactEmail}
          </a>
        </div>
      </div>
    </footer>
  );
}
