import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import Hero from "@/components/Hero";
import CategoriesSection from "@/components/CategoriesSection";
import FeaturedAseel from "@/components/FeaturedAseel";
import QualitySection from "@/components/QualitySection";
import OemSection from "@/components/OemSection";
import ComplianceSection from "@/components/ComplianceSection";
import CertificationsSection from "@/components/CertificationsSection";
import QuoteSection from "@/components/QuoteSection";
import CtaBanner from "@/components/CtaBanner";
import FaqSection from "@/components/FaqSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import NewsInsightsSection from "@/components/NewsInsightsSection";

export const metadata: Metadata = buildPageMetadata("");

export default function IndusDatesHomePage() {
  return (
    <div className="w-full overflow-x-clip flex flex-col items-center justify-start bg-[#FBF9F5] text-[#1A241E] m-0 p-0">
      <Hero />
      <CategoriesSection />
      <FeaturedAseel />
      <QualitySection />
      <OemSection />
      <ComplianceSection />
      <CertificationsSection />
      <QuoteSection />
      <FaqSection />
      <TestimonialsSection />
      <NewsInsightsSection />
      <CtaBanner />

    </div>
  );
}