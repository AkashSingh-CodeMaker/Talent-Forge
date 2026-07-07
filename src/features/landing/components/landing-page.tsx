"use client";

import { MarketingHeader } from "@/components/layout/marketing-layout";
import { AiMatchingSection } from "./ai-matching-section";
import { FaqSection } from "./faq-section";
import { FeaturedFreelancersSection } from "./featured-freelancers-section";
import { HeroSection } from "./hero-section";
import { LandingFooter } from "./landing-footer";
import { PopularCategoriesSection } from "./popular-categories-section";
import { PricingSection } from "./pricing-section";
import { StatisticsSection } from "./statistics-section";
import { SuccessStoriesSection } from "./success-stories-section";
import { TestimonialsSection } from "./testimonials-section";
import { TrustedCompaniesSection } from "./trusted-companies-section";
import { WhyTalentForgeSection } from "./why-talentforge-section";

export function LandingPage() {
  return (
    <div className="bg-ambient flex min-h-screen flex-col">
      <MarketingHeader />
      <main className="flex-1">
        <HeroSection />
        <TrustedCompaniesSection />
        <FeaturedFreelancersSection />
        <PopularCategoriesSection />
        <WhyTalentForgeSection />
        <AiMatchingSection />
        <SuccessStoriesSection />
        <StatisticsSection />
        <TestimonialsSection />
        <PricingSection />
        <FaqSection />
      </main>
      <LandingFooter />
    </div>
  );
}
