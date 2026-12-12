"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

const certifications = [
  {
    id: "haccp",
    src: "/HACCP.png",
    fallbackText: "HACCP",
    badge: "HACCP",
    title: "Food Safety Management System",
  },
  {
    id: "iso22000",
    src: "/ISO.png",
    fallbackText: "ISO 22000",
    badge: "ISO 22000",
    title: "Food Safety Management System",
  },
  {
    id: "halal",
    src: "/Halal.png",
    fallbackText: "HALAL",
    badge: "HALAL",
    title: "Halal Certified Processing & Handling",
  },
  {
    id: "kosher",
    src: "/kosher.png",
    fallbackText: "KOSHER",
    badge: "KOSHER",
    title: "Kosher Certified for Global Markets",
  },
  {
    id: "fda",
    src: "/FDA.png",
    fallbackText: "FDA",
    badge: "FDA",
    title: "U.S. FDA Food Facility Registered",
  },
  {
    id: "gmp",
    src: "/GMP.png",
    fallbackText: "GMP",
    badge: "GMP",
    title: "Good Manufacturing Practice",
  },
  {
    id: "brcgs",
    src: "/BRCGS.png",
    fallbackText: "BRCGS",
    badge: "BRC GLOBAL STANDARD",
    title: "BRC Global Standard for Food Safety & Quality",
  },
  {
    id: "usda",
    src: "/USDA.png",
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
  "Food Safety Assured",
  "International Compliance",
  "Hygienic Processing",
  "Market Acceptance",
  "Trusted by Global Buyers",
];

export default function CertificationsSection() {
  const sliderItems = [...certifications, ...certifications];

  return (
    <section
      id="certifications"
      className="w-full overflow-x-hidden bg-[#FBF9F5] border-y border-[#EAE4D7] py-10 sm:py-14"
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
          animation: certSliderScroll 28s linear infinite;
        }
        .cert-slider-wrap:hover .cert-slider-track {
          animation-play-state: paused;
        }
      `}</style>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-8">
          {/* Left Content & CTA (4 cols) */}
          <div className="lg:col-span-4 space-y-3 text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-2">
              <span className="h-[1.5px] w-4 bg-[#175C23]" />
              <span className="text-[10.5px] font-extrabold tracking-[0.15em] text-[#175C23] uppercase">
                OUR CERTIFICATIONS
              </span>
              <span className="h-[1.5px] w-4 bg-[#175C23]" />
            </div>

            <h2 className="font-serif text-[28px] sm:text-[34px] font-bold tracking-[-0.02em] text-[#111814] leading-[1.12]">
              Internationally Certified Quality
            </h2>

            <p className="mx-auto lg:mx-0 max-w-md text-[12.5px] sm:text-[13px] leading-[1.55] text-[#3B473F]">
              Our dates are produced and processed under strict food safety
              standards and are certified by internationally recognised bodies.
            </p>

            <div className="pt-1 flex justify-center lg:justify-start">
              <Link
                href="/our-dates#certifications"
                className="group inline-flex items-center gap-1.5 rounded-[6px] bg-gradient-to-b from-[#176124] to-[#0E4619] px-4 py-2 text-[11.5px] font-bold text-white shadow-2xs transition hover:brightness-105"
              >
                <span>View All Certifications</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          {/* Right Large Logos Slider + Bottom Trust Strip (8 cols) */}
          <div className="lg:col-span-8 flex flex-col justify-between min-h-[160px] sm:min-h-[190px]">
            <div className="cert-slider-wrap relative w-full overflow-hidden py-2">
              <div className="cert-slider-track items-center">
                {sliderItems.map((item, idx) => (
                  <div
                    key={`${item.id}-${idx}`}
                    title={`${item.badge} — ${item.title}`}
                    className="mx-4 sm:mx-6 flex h-20 sm:h-24 w-24 sm:w-28 shrink-0 items-center justify-center bg-transparent"
                  >
                    <img
                      src={item.src}
                      alt={item.badge}
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                        const parent = e.currentTarget.parentElement;
                        if (parent) {
                          parent.innerHTML = `<span class="text-[11px] font-extrabold text-[#175C23] tracking-wide">${item.fallbackText}</span>`;
                        }
                      }}
                      className="h-16 sm:h-20 md:h-[84px] w-auto max-w-[110px] object-contain bg-transparent transition-transform duration-200 hover:scale-105"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Horizontal Trust Strip */}
            <div className="mt-5 w-full flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[10.5px] sm:text-[11.5px] font-bold text-[#1F2A23]">
              {trustIndicators.map((text, index) => (
                <span key={text} className="inline-flex items-center gap-2.5">
                  <span>{text}</span>
                  {index < trustIndicators.length - 1 && (
                    <span className="text-[#B8B09E]">|</span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}