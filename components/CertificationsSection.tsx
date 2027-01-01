"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Award,
  Leaf,
  BarChart3,
  Handshake,
} from "lucide-react";

const CERTIFICATION_FOLDER = "/certification";

interface CertificationItem {
  id: string;
  order: number;
  fileName: string;
  badge: string;
  title: string;
  darkBg?: boolean;
}

const certifications: CertificationItem[] = [
  {
    id: "halal",
    order: 1,
    fileName: "1.HALAL.png",
    badge: "HALAL",
    title: "Halal Certified Processing & Handling",
  },
  {
    id: "kosher",
    order: 2,
    fileName: "2.KOSHER.png",
    badge: "KOSHER",
    title: "Kosher Certified for Global Markets",
  },
  {
    id: "iso22000",
    order: 3,
    fileName: "3.ISO 22000.png",
    badge: "ISO 22000",
    title: "Food Safety Management System",
  },
  {
    id: "iso9001",
    order: 4,
    fileName: "ISO.png",
    badge: "ISO 9001:2015",
    title: "Quality Management System",
  },
  {
    id: "haccp",
    order: 5,
    fileName: "4.HACCP.png",
    badge: "HACCP",
    title: "Hazard Analysis & Critical Control Points",
  },
  {
    id: "brcgs",
    order: 6,
    fileName: "5.BRCGS.png",
    badge: "BRCGS",
    title: "BRC Global Standard for Food Safety",
  },
  {
    id: "usda-organic",
    order: 7,
    fileName: "usda.jpeg",
    badge: "USDA Organic",
    title: "United States Department of Agriculture",
  },
  {
    id: "fda",
    order: 8,
    fileName: "6.FDA.png",
    badge: "FDA",
    title: "U.S. FDA Food Facility Registered",
  },
  {
    id: "ocs",
    order: 9,
    fileName: "7.ORGANIC CONTENT STANDARD.png",
    badge: "ORGANIC CONTENT STANDARD",
    title: "Verified Organic Content Standard",
  },
  {
    id: "phytosanitary",
    order: 10,
    fileName: "8.PHYTOSANITARY CERTIFICATE.png",
    badge: "PHYTOSANITARY CERTIFICATE",
    title: "Export Phytosanitary Compliance",
  },
  {
    id: "nafsa",
    order: 11,
    fileName: "9.NAFSA.png",
    badge: "NAFSA",
    title: "National Agri-Trade & Food Safety Authority",
  },
  {
    id: "coo",
    order: 12,
    fileName: "origin.png",
    badge: "COO",
    title: "Certificate of Origin by Chamber of Commerce",
  },
  {
    id: "gmp",
    order: 13,
    fileName: "10.GOOD MANUFACTURING PRACTICE.png",
    badge: "GOOD MANUFACTURING PRACTICE",
    title: "Good Manufacturing Practice",
  },
  {
    id: "fssc22000",
    order: 14,
    fileName: "11.FSSC 22000.png",
    badge: "FSSC 22000",
    title: "Food Safety System Certification",
  },
  {
    id: "pcsir",
    order: 15,
    fileName: "12.PCSIR.png",
    badge: "PCSIR",
    title: "Pakistan Council of Scientific & Industrial Research",
  },
  {
    id: "nmip",
    order: 16,
    fileName: "13.NMIP.png",
    badge: "NMIP",
    title: "National Metrology Institute of Pakistan",
  },
  {
    id: "sgs",
    order: 17,
    fileName: "14.SGS.png",
    badge: "SGS",
    title: "SGS Global Inspection & Quality Assurance",
  },
];

function getCertificationImageSrc(fileName: string): string {
  return `${CERTIFICATION_FOLDER}/${encodeURIComponent(fileName)}`;
}

const trustIndicators = [
  { icon: ShieldCheck, line1: "Food Safety", line2: "Assured" },
  { icon: Award, line1: "International", line2: "Compliance" },
  { icon: Leaf, line1: "Hygienic", line2: "Processing" },
  { icon: BarChart3, line1: "Market", line2: "Acceptance" },
  { icon: Handshake, line1: "Trusted by", line2: "Global Buyers" },
];

export default function CertificationsSection() {
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});
  const [mounted, setMounted] = useState(false);
  const sliderItems = [...certifications, ...certifications];

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setMounted(true);
      return;
    }
    const raf = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section
      id="certifications"
      className="w-full overflow-x-clip border-y border-[#EAE4D7] bg-[#FBF9F5] py-9 sm:py-12 font-sans"
    >
      <style jsx>{`
        @keyframes certSliderScroll {
          0% {
            transform: translate3d(0%, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        @keyframes certCardEnter {
          0% {
            opacity: 0;
            transform: translate3d(0, 14px, 0);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }
        .cert-slider-track {
          display: flex;
          width: max-content;
          animation: certSliderScroll 38s linear infinite;
          will-change: transform;
        }
        .cert-slider-wrap:hover .cert-slider-track {
          animation-play-state: paused;
        }
        .cert-card-enter {
          animation: certCardEnter 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @media (prefers-reduced-motion: reduce) {
          .cert-slider-track {
            animation: none !important;
            will-change: auto;
          }
          .cert-card-enter {
            opacity: 1 !important;
            transform: none !important;
            animation: none !important;
          }
        }
      `}</style>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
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

        {/* Continuous Cards Slider */}
        <div className="cert-slider-wrap relative mt-7 w-full overflow-x-clip overflow-y-visible py-1">
          <div className="cert-slider-track items-stretch gap-3.5">
            {sliderItems.map((item, idx) => {
              const src = getCertificationImageSrc(item.fileName);
              const key = `${item.id}-${idx}`;
              const hasError = !!failedSrcs[key];
              const isFirstSet = idx < certifications.length;

              return (
                <div
                  key={key}
                  aria-hidden={!isFirstSet}
                  style={{
                    animationDelay: mounted ? `${(idx % 6) * 60}ms` : "0ms",
                  }}
                  className="cert-card-enter group relative flex w-[176px] sm:w-[202px] shrink-0 flex-col items-center justify-between overflow-hidden rounded-2xl border border-[#EAE2D0] bg-[#FAF6EE]/95 px-2.5 pt-2.5 pb-3.5 text-center shadow-2xs transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#0E4D1B] hover:bg-white hover:shadow-[0_12px_24px_rgba(14,77,27,0.1)]"
                >
                  {/* Top Gold Accent Bar on Hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] origin-left scale-x-0 bg-gradient-to-r from-[#0E4D1B] via-[#D9A136] to-[#8F3D19] transition-transform duration-300 group-hover:scale-x-100"
                  />

                  <div
                    className={`flex h-[108px] sm:h-[116px] w-full items-center justify-center overflow-hidden rounded-xl ${
                      item.darkBg ? "bg-[#09120B] px-2 py-1" : "bg-transparent"
                    }`}
                  >
                    {!hasError ? (
                      <img
                        src={src}
                        alt={isFirstSet ? `${item.badge} - ${item.title}` : ""}
                        loading={idx < 6 ? "eager" : "lazy"}
                        decoding="async"
                        onError={() =>
                          setFailedSrcs((prev) => ({ ...prev, [key]: true }))
                        }
                        className="h-[92px] sm:h-[98px] w-auto max-w-[92%] object-contain object-center"
                      />
                    ) : (
                      <span className="px-1 text-[9px] font-bold text-[#8F3D19] break-all">
                        Missing: {item.fileName}
                      </span>
                    )}
                  </div>

                  <div className="mt-2 w-full">
                    <span className="inline-block max-w-full truncate rounded-full bg-[#0E4D1B] px-2.5 py-1 text-[9px] font-extrabold tracking-[0.04em] text-white uppercase transition-colors duration-200 group-hover:bg-[#8F3D19]">
                      {item.badge}
                    </span>
                  </div>

                  <p className="mt-1.5 text-[11px] font-semibold leading-[1.35] text-[#222B25]">
                    {item.title}
                  </p>
                </div>
              );
            })}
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
            href="/quality-certification"
            className="group/btn inline-flex items-center justify-center gap-2 rounded-lg bg-[#0E4D1B] px-6 py-2.5 text-xs sm:text-[13px] font-bold text-white shadow-xs transition-all duration-200 hover:bg-[#0A3A14] hover:shadow-md active:scale-[0.98]"
          >
            <span>View All Certifications</span>
            <ArrowRight className="h-4 w-4 text-[#F4B41A] transition-transform duration-200 group-hover/btn:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
