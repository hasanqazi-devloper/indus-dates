"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Award,
  Leaf,
  BarChart3,
  Handshake,
} from "lucide-react";

const certifications = [
  {
    id: "haccp",
    src: "/haccp.png",
    fallbackText: "HACCP",
    badge: "HACCP",
    title: "Food Safety Management System",
  },
  {
    id: "iso22000",
    src: "/iso.png",
    fallbackText: "ISO 22000",
    badge: "ISO 22000",
    title: "Food Safety Management System",
  },
  {
    id: "halal",
    src: "/halal.png",
    fallbackText: "HALAL",
    badge: "HALAL",
    title: "Halal Certified Processing & Handling",
  },
  {
    id: "kosher",
    src: "/k.png",
    fallbackText: "KOSHER",
    badge: "KOSHER",
    title: "Kosher Certified for Global Markets",
  },
  {
    id: "fda",
    src: "/fda.png",
    fallbackText: "FDA",
    badge: "FDA",
    title: "U.S. FDA Food Facility Registered",
  },
  {
    id: "gmp",
    src: "/gmp.png",
    fallbackText: "GMP",
    badge: "GMP",
    title: "Good Manufacturing Practice",
  },
  {
    id: "brcgs",
    src: "/brgs.png",
    fallbackText: "BRCGS",
    badge: "BRC GLOBAL STANDARD",
    title: "BRC Global Standard for Food Safety",
  },
  {
    id: "usda",
    src: "/usda.png",
    fallbackText: "USDA ORGANIC",
    badge: "USDA ORGANIC",
    title: "Certified Organic (USDA)",
  },
  {
    id: "fssc22000",
    src: "/FSSC.png",
    fallbackText: "FSSC 22000",
    badge: "FSSC 22000",
    title: "Food Safety System Certification",
  },
];

const trustIndicators = [
  { icon: ShieldCheck, line1: "Food Safety", line2: "Assured" },
  { icon: Award, line1: "International", line2: "Compliance" },
  { icon: Leaf, line1: "Hygienic", line2: "Processing" },
  { icon: BarChart3, line1: "Market", line2: "Acceptance" },
  { icon: Handshake, line1: "Trusted by", line2: "Global Buyers" },
];

export default function CertificationsSection() {
  const sliderItems = [...certifications, ...certifications];

  return (
    <section
      id="certifications"
      className="w-full overflow-x-hidden bg-[#FBF9F5] border-y border-[#EAE4D7] py-9 sm:py-12 font-sans"
    >
      <style jsx>{`
        @keyframes certSliderScroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .cert-slider-track {
          display: flex;
          width: max-content;
          animation: certSliderScroll 32s linear infinite;
        }
        .cert-slider-wrap:hover .cert-slider-track {
          animation-play-state: paused;
        }
      `}</style>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header Matching Reference */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-[2px] w-10 sm:w-14 rounded-full bg-[#D9A136]" />
            <span className="text-[11px] sm:text-[12px] font-extrabold tracking-[0.18em] text-[#111814] uppercase">
              OUR CERTIFICATIONS
            </span>
            <span className="h-[2px] w-10 sm:w-14 rounded-full bg-[#D9A136]" />
          </div>

          <h2 className="mt-1 font-sans text-[28px] sm:text-[40px] font-extrabold tracking-[-0.025em] leading-[1.12]">
            <span className="text-[#0E4D1B]">Internationally Certified </span>
            <span className="text-[#8F3D19]">Quality</span>
          </h2>

          <p className="mx-auto mt-1.5 max-w-2xl text-[12.5px] sm:text-[14px] font-medium text-[#2B352E]">
            Indus Dates is committed to global food safety, quality and
            compliance standards, ensuring premium dates for international
            markets.
          </p>
        </div>

        {/* Continuous Cards Slider with Larger Logos Filling Card Space */}
        <div className="cert-slider-wrap relative mt-7 w-full overflow-hidden py-1">
          <div className="cert-slider-track items-stretch gap-3.5">
            {sliderItems.map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="flex w-[176px] sm:w-[192px] shrink-0 flex-col items-center justify-between rounded-2xl border border-[#EAE2D0] bg-[#FAF6EE]/95 px-2.5 py-3 text-center shadow-2xs transition hover:border-[#0E4D1B] hover:bg-white"
              >
                <div className="flex h-24 sm:h-28 w-full items-center justify-center overflow-hidden">
                  <Image
                    src={item.src}
                    alt={item.badge}
                    width={168}
                    height={112}
                    className="h-22 sm:h-26 w-full scale-110 object-contain transition-transform duration-200 hover:scale-115"
                  />
                </div>

                <div className="mt-1.5 w-full">
                  <span className="inline-block rounded-full bg-[#0E4D1B] px-3 py-1 text-[9.5px] font-extrabold tracking-[0.04em] text-white uppercase">
                    {item.badge}
                  </span>
                </div>

                <p className="mt-1.5 text-[11px] font-semibold leading-[1.32] text-[#222B25]">
                  {item.title}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom 5-Item Trust Bar */}
        <div className="mt-6 rounded-xl border border-[#EAE2D0] bg-[#F4EFE4] px-4 py-3">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-[#DDD5C4]">
            {trustIndicators.map((trust) => {
              const Icon = trust.icon;
              return (
                <div
                  key={trust.line1 + trust.line2}
                  className="flex items-center justify-center gap-2 px-2 text-left"
                >
                  <Icon
                    strokeWidth={2}
                    className="h-5 w-5 shrink-0 text-[#0E4D1B]"
                  />
                  <span className="text-[11px] font-extrabold leading-[1.15] text-[#111814]">
                    {trust.line1}
                    <br />
                    {trust.line2}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Centered CTA Button */}
        <div className="mt-6 text-center">
          <Link
            href="/our-dates#certifications"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0E4D1B] px-6 py-2.5 text-xs sm:text-[13px] font-bold text-white shadow-xs transition hover:bg-[#0A3A14]"
          >
            <span>View All Certifications</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
