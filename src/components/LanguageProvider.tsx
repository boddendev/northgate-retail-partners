"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { copy, type Copy, type Locale } from "@/lib/i18n";

type LanguageContextValue = {
  locale: Locale;
  t: Copy;
  setLocale: (locale: Locale) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "nrp-locale";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "es") {
      setLocaleState(stored);
    }
  }, []);

  useEffect(() => {
    const applyMetadata = () => {
      const current = copy[locale];
      if (document.documentElement.lang !== locale) document.documentElement.lang = locale;
      if (document.title !== current.metaTitle) document.title = current.metaTitle;
      const setMeta = (selector: string, value: string) => {
        const element = document.querySelector(selector);
        if (element && element.getAttribute("content") !== value) {
          element.setAttribute("content", value);
        }
      };
      setMeta('meta[name="description"]', current.metaDescription);
      setMeta('meta[property="og:title"]', current.metaTitle);
      setMeta('meta[name="twitter:title"]', current.metaTitle);
      setMeta('meta[property="og:description"]', current.metaDescription);
      setMeta('meta[name="twitter:description"]', current.metaDescription);
    };
    applyMetadata();
    // Next.js may restore the default metadata after hydrating a saved language.
    const observer = new MutationObserver(applyMetadata);
    observer.observe(document.head, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["content"],
    });
    window.localStorage.setItem(STORAGE_KEY, locale);
    return () => observer.disconnect();
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
  }, []);

  const value = useMemo(
    () => ({
      locale,
      t: copy[locale],
      setLocale,
    }),
    [locale, setLocale],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
