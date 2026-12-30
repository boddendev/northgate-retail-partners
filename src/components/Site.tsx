"use client";

import { useState } from "react";
import { BrandStandards } from "@/components/BrandStandards";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { InquirySection } from "@/components/InquirySection";
import { LanguageProvider } from "@/components/LanguageProvider";
import { CompensationTransparency } from "@/components/CompensationTransparency";
import { MarqueeBand } from "@/components/MarqueeBand";
import { ModelComparison } from "@/components/ModelComparison";
import { Navbar } from "@/components/Navbar";
import { Onboarding } from "@/components/Onboarding";
import { WorkShowcase } from "@/components/WorkShowcase";
import { PartnershipModels } from "@/components/PartnershipModels";
import type { InquiryType } from "@/lib/i18n";

export function Site() {
  const [selectedInquiryType, setSelectedInquiryType] = useState<InquiryType | "">(
    "",
  );

  return (
    <LanguageProvider>
      <div className="w-full min-w-0 min-h-screen overflow-x-clip bg-[#F5F2EB] text-[#121518]">
        <Navbar />
        <main className="w-full min-w-0">
          <Hero />
          <MarqueeBand />
          <WorkShowcase />
          <PartnershipModels
            onSelectModelForInquiry={(type) => setSelectedInquiryType(type)}
          />
          <ModelComparison />
          <CompensationTransparency />
          <BrandStandards />
          <Onboarding />
          <InquirySection selectedInquiryType={selectedInquiryType} />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
