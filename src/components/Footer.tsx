"use client";

import { LanguageToggle } from "@/components/LanguageToggle";
import { Reveal } from "@/components/Reveal";
import { Logo } from "@/components/Logo";
import { useLanguage } from "@/components/LanguageProvider";
import { siteConfig } from "@/config/site";

function SocialIcon({ id }: { id: (typeof siteConfig.socialLinks)[number]["id"] }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-[17px] w-[17px] shrink-0 text-[#B87D3B] transition-colors duration-200 group-hover:text-[#D49B54] group-focus-visible:text-[#D49B54] motion-reduce:transition-none"
    >
      {id === "linkedin" && (
        <>
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M8 10.5V17M12 17v-6.5M12 13.5c0-4 5-4 5 0V17" />
          <circle cx="8" cy="7.25" r="0.6" fill="currentColor" stroke="none" />
        </>
      )}
      {id === "instagram" && (
        <>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.25" cy="6.75" r="0.75" fill="currentColor" stroke="none" />
        </>
      )}
      {id === "facebook" && (
        <path d="M14 21v-8h3l.5-3.5H14V7.5c0-1 .4-1.75 1.8-1.75H17.5V3c-.4-.1-1.2-.2-2.1-.2-2.7 0-4.4 1.6-4.4 4.4v2.3H8V13h3v8" />
      )}
      {id === "tiktok" && (
        <>
          <path d="M21 7.917v4.034a9.948 9.948 0 0 1-5-1.951v4.5a6.5 6.5 0 1 1-8-6.326v4.326a2.5 2.5 0 1 0 4 2V3h4.083a6.005 6.005 0 0 0 4.917 4.917z" />
        </>
      )}
    </svg>
  );
}

export function Footer() {
  const { t, locale } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#D49B54]/25 bg-[#0C1311] text-[#F5F2EB]">
      <Reveal className="mx-auto max-w-6xl px-5 sm:px-6 py-10 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-5">
            <Logo variant="dark" size="md" />
            <p className="mt-4 max-w-sm break-words text-[14px] sm:mt-5 leading-[1.7] text-[#9BA6A1]">
              {t.footer.tagline}
            </p>
          </div>

          <div className="min-w-0 lg:col-span-3">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#D49B54] sm:tracking-[0.22em]">
              {t.footer.navigationHeading}
            </p>
            <ul className="mt-2 grid grid-cols-2 gap-x-4 text-[14px] text-[#F5F2EB]/80 sm:mt-4 sm:block sm:space-y-2.5">
              <li>
                <a href="#models" className="nrp-underline inline-flex min-h-11 items-center py-2 transition-colors hover:text-[#D49B54] sm:inline-block sm:min-h-0 sm:py-0">
                  {t.nav.models}
                </a>
              </li>
              <li>
                <a href="#standards" className="nrp-underline inline-flex min-h-11 items-center py-2 transition-colors hover:text-[#D49B54] sm:inline-block sm:min-h-0 sm:py-0">
                  {t.nav.standards}
                </a>
              </li>
              <li>
                <a href="#onboarding" className="nrp-underline inline-flex min-h-11 items-center py-2 transition-colors hover:text-[#D49B54] sm:inline-block sm:min-h-0 sm:py-0">
                  {t.nav.onboarding}
                </a>
              </li>
              <li>
                <a href="#contact" className="nrp-underline inline-flex min-h-11 items-center py-2 transition-colors hover:text-[#D49B54] sm:inline-block sm:min-h-0 sm:py-0">
                  {t.nav.contact}
                </a>
              </li>
            </ul>
          </div>

          <div className="min-w-0 lg:col-span-4">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#D49B54] sm:tracking-[0.22em]">
              {t.footer.correspondenceHeading}
            </p>
            <div className="mt-4 space-y-2 text-[14px] text-[#F5F2EB]/85">
              <p>
                {siteConfig.commercialTeam.name} —{" "}
                <span className="text-[#9BA6A1]">
                  {siteConfig.commercialTeam.title[locale]}
                </span>
              </p>
              <p className="text-[13.5px] text-[#9BA6A1]">
                {siteConfig.location[locale]}
              </p>
              <p className="pt-1">
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="inline-block max-w-full py-1 text-[13.5px] text-[#F5F2EB] [overflow-wrap:anywhere] underline decoration-[#D49B54]/60 sm:py-0 sm:text-[14px] underline-offset-4 transition-colors hover:text-[#D49B54]"
                >
                  {siteConfig.contactEmail}
                </a>
              </p>
            </div>

            <LanguageToggle dark className="mt-6" />
          </div>
        </div>

        <nav
          aria-label={t.footer.socialHeading}
          className="mt-8 flex min-w-0 flex-col gap-1 border-t border-[#F5F2EB]/10 pt-5 sm:mt-14 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-6 sm:pt-6"
        >
          <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#D49B54] sm:tracking-[0.22em]">
            {t.footer.socialHeading}
          </p>
          <ul className="grid min-w-0 grid-cols-2 items-center gap-x-5 gap-y-0 text-[13px] sm:flex sm:flex-wrap sm:gap-x-8 sm:text-[14px]">
            {siteConfig.socialLinks.map((social) => (
              <li key={social.id} className="min-w-0 max-w-full">
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex max-w-full min-h-11 items-center gap-2 py-2 text-[#F5F2EB]/80 transition-colors duration-200 hover:text-[#D49B54] focus-visible:text-[#D49B54] motion-reduce:transition-none"
                >
                  <SocialIcon id={social.id} />
                  <span className="relative after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-right after:scale-x-0 after:bg-[#D49B54] after:transition-transform after:duration-300 group-hover:after:origin-left group-hover:after:scale-x-100 group-focus-visible:after:origin-left group-focus-visible:after:scale-x-100 after:content-[''] motion-reduce:after:transition-none">{social.label}</span>
                  <span className="sr-only">{t.footer.opensInNewTab}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-3 flex flex-col gap-2 border-t sm:mt-4 border-[#F5F2EB]/10 pt-6 text-[12px] text-[#9BA6A1] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. {t.footer.rights}
          </p>
          <p>{t.footer.disclaimer}</p>
        </div>
      </Reveal>
    </footer>
  );
}
