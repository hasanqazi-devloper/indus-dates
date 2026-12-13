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

export default function IndusDatesHomePage() {
  return (
    <div className="w-full flex flex-col items-center justify-start bg-[#FBF9F5] text-[#1A241E] m-0 p-0">
      {/* Section 2: Executive Hero & 6-Item Feature Bar */}
      <Hero />

      {/* Section 3: Our Core Products — 5 Date Categories */}
      <CategoriesSection />

      {/* Section 4: Featured Spotlight — Aseel Dates Select Grade */}
      <FeaturedAseel />

      {/* Section 5: Products Prepared to Your Requirements (01–04 Grades & Specs) */}
      <QualitySection />

      {/* Section 6: OEM & Private Label Solutions — Your Brand, Our Quality */}
      <OemSection />

      {/* Section 7: Registered & Compliant (SECP, FBR, IPO, KCCI, PSW, WeBOC) */}
      <ComplianceSection />

      {/* Section 8: Internationally Certified Quality (HACCP, ISO, Halal, Kosher, FDA, etc.) */}
      <CertificationsSection />

      {/* Section 9: Request Your Export Quotation (RFQ Form + Cargo Ship Visual) */}
      <QuoteSection />

      {/* Section 10: Let's Do Business Together — Full-Width CTA Banner */}
      <CtaBanner />

      {/* Section 11: Frequently Asked Questions (12-Item 2-Column Accordion) */}
      <FaqSection />

      {/* Section 12: Customer Testimonials */}
      <TestimonialsSection />
      
      {/* Section 13: News & Insights */}
      <NewsInsightsSection />
    </div>
  );
}

