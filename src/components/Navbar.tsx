"use client";

import { useEffect, useState } from "react";
import { LanguageToggle } from "@/components/LanguageToggle";
import { Logo } from "@/components/Logo";
import { useLanguage } from "@/components/LanguageProvider";

export function Navbar() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
      let current = "";
      for (const id of ["models", "standards", "onboarding", "contact"]) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= 140) {
          current = "#" + id;
        }
      }
      setActiveSection(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onResize = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onResize);
    };
  }, [menuOpen]);

  const navLinks = [
    { href: "#models", label: t.nav.models },
    { href: "#standards", label: t.nav.standards },
    { href: "#onboarding", label: t.nav.onboarding },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow,border-color,padding] duration-300 ${
        scrolled
          ? "border-b border-[#121518]/12 bg-[#F5F2EB]/92 py-3 shadow-[0_8px_30px_rgba(17,25,23,0.05)] backdrop-blur-md"
          : "border-b border-[#121518]/8 bg-[#F5F2EB]/80 py-4 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 sm:px-6 md:gap-4 lg:px-8">
        <a
          href="#top"
          aria-label="Northgate Retail Partners"
          className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B87D3B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F2EB]"
        >
          <Logo variant="light" size="sm" />
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={activeSection === item.href ? "location" : undefined}
              className="nrp-nav-link group inline-flex items-baseline whitespace-nowrap text-[13px] font-medium text-[#121518]/80 transition-colors hover:text-[#121518]"
            >
              <span className="nrp-underline relative py-1">
                {item.label}
              </span>
            </a>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <LanguageToggle />

          <a
            href="#contact"
            className="nrp-btn group inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-[#111917] px-4 py-2 text-[13px] font-semibold text-[#F5F2EB] hover:bg-[#1B2B26]"
          >
            <span>{t.nav.cta}</span>
            <span
              aria-hidden="true"
              className="text-[#D49B54] transition-transform duration-200 group-hover:translate-x-1"
            >
              →
            </span>
          </a>
        </div>

        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <LanguageToggle />

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="nrp-menu-button inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-[#121518]/15 bg-[#FAF8F3] text-[#121518]"
          >
            {menuOpen ? (
              <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                <path
                  d="M5 5L15 15M15 5L5 15"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>
            ) : (
              <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                <path
                  d="M3.5 6H16.5M3.5 10H16.5M3.5 14H16.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-navigation" className="nrp-panel-in mt-3 max-h-[calc(100dvh-76px)] overflow-y-auto border-t border-[#121518]/10 bg-[#F5F2EB] px-5 pb-4 pt-2 sm:px-6 lg:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col" aria-label="Mobile">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                aria-current={activeSection === item.href ? "location" : undefined}
                className="nrp-mobile-link flex min-h-12 w-full items-center justify-between gap-3 border-b border-[#121518]/8 py-3 text-base font-medium text-[#121518] aria-[current=location]:text-[#8C5B24]"
              >
                <span>{item.label}</span>
                <span aria-hidden="true" className="shrink-0 text-[#B87D3B]">→</span>
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="nrp-btn group mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-[#111917] px-4 py-2.5 text-sm font-semibold text-[#F5F2EB]"
            >
              <span>{t.nav.cta}</span>
              <span aria-hidden="true" className="inline-block text-[#D49B54] transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
