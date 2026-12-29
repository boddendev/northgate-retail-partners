"use client";

import { BrandStandards } from "@/components/BrandStandards";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { InquirySection } from "@/components/InquirySection";
import { LanguageProvider } from "@/components/LanguageProvider";
import { Navbar } from "@/components/Navbar";
import { Onboarding } from "@/components/Onboarding";
import { PartnershipModels } from "@/components/PartnershipModels";

export function Site() {
  return (
    <LanguageProvider>
      <Navbar />
      <main id="main">
        <Hero />
        <PartnershipModels />
        <BrandStandards />
        <Onboarding />
        <InquirySection />
      </main>
      <Footer />
    </LanguageProvider>
  );
}
