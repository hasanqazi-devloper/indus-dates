"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Download,
  Leaf,
  Sparkles,
  Gem,
  Droplets,
  Trophy,
  MapPin,
  Package,
  Ship,
  ImageOff,
} from "lucide-react";

const aseelSlides = [
  {
    src: "/aseel-slied-1.png",
    alt: "Aseel Dates – Select Grade in woven harvest basket and wooden bowl",
  },
  {
    src: "/aseel-slied-2.png",
    alt: "Fresh ripe Aseel date bunches hanging on date palm trees",
  },
  {
    src: "/aseel-slied-3.png",
    alt: "Aseel Dates – Select Grade in wooden bowl on rustic burlap",
  },
];

const featureBadges = [
  { icon: Leaf, line1: "100%", line2: "Natural" },
  { icon: Sparkles, line1: "Rich", line2: "Taste" },
  { icon: Gem, line1: "Soft", line2: "Texture" },
  { icon: Droplets, line1: "Moisture", line2: "≤ 20%" },
  { icon: Trophy, line1: "Export", line2: "Quality" },
];

export default function FeaturedAseel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [imgError, setImgError] = useState(false);

  const currentSlide = aseelSlides[activeIndex];

  const handleSelect = (nextIndex: number) => {
    setImgError(false);
    setActiveIndex(nextIndex);
  };

  const handlePrev = () => {
    handleSelect(
      activeIndex === 0 ? aseelSlides.length - 1 : activeIndex - 1
    );
  };

  const handleNext = () => {
    handleSelect(
      activeIndex === aseelSlides.length - 1 ? 0 : activeIndex + 1
    );
  };

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setImgError(false);
      setActiveIndex((prev) =>
        prev === aseelSlides.length - 1 ? 0 : prev + 1
      );
    }, 4000);

    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <section
      id="featured-aseel"
      className="w-full overflow-x-hidden bg-[#FBF9F5] py-7 sm:py-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ================= MOBILE VIEW (< lg) ================= */}
        <div className="block lg:hidden">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2">
              <span className="h-[1px] w-7 bg-[#9A6B2F]" />
              <span className="text-[10px] font-extrabold tracking-[0.16em] text-[#7A4B1E] uppercase">
                FEATURED PRODUCT
              </span>
              <span className="h-[1px] w-7 bg-[#9A6B2F]" />
            </div>

            <h2 className="mt-1 font-serif text-[23px] sm:text-[27px] font-bold tracking-[-0.02em] text-[#114E1D] leading-[1.15]">
              Aseel Dates – Select Grade
            </h2>
          </div>

          {/* Side-by-Side Image Slider + Fixed Key Specs */}
          <div className="mt-3.5 grid grid-cols-12 gap-2.5 sm:gap-4 items-center">
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="relative col-span-6 h-32 sm:h-40 w-full overflow-hidden rounded-xl border border-[#E5DEC9] bg-[#F1ECE1] shadow-xs"
            >
              {!imgError && currentSlide.src ? (
                <img
                  src={currentSlide.src}
                  alt={currentSlide.alt}
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-center transition-opacity duration-500"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-1 px-2 text-center text-[#5A665E]">
                  <ImageOff className="h-5 w-5 text-[#175C23]" />
                  <span className="text-[10px] font-semibold">
                    Aseel Dates – Select Grade
                  </span>
                </div>
              )}

              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous Aseel image"
                className="absolute left-1.5 top-1/2 -translate-y-1/2 flex h-6 w-6 items-center justify-center rounded-full bg-white/92 text-[#111814] shadow-xs hover:bg-white"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next Aseel image"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 flex h-6 w-6 items-center justify-center rounded-full bg-white/92 text-[#111814] shadow-xs hover:bg-white"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="col-span-6 space-y-1.5 text-left">
              <div className="flex items-start gap-1.5 text-[11px] leading-snug text-[#1A241E]">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#175C23]" />
                <span>
                  <strong className="font-bold">Origin:</strong> Khairpur, Pakistan
                </span>
              </div>

              <div className="flex items-start gap-1.5 text-[11px] leading-snug text-[#1A241E]">
                <Droplets className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#175C23]" />
                <span>
                  <strong className="font-bold">Moisture:</strong> ≤ 20%
                </span>
              </div>

              <div className="flex items-start gap-1.5 text-[11px] leading-snug text-[#1A241E]">
                <Package className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#175C23]" />
                <span>
                  <strong className="font-bold">Packaging:</strong> 5kg, 10kg, 20kg
                </span>
              </div>

              <div className="flex items-start gap-1.5 text-[11px] leading-snug text-[#1A241E]">
                <Ship className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#175C23]" />
                <span>
                  <strong className="font-bold">MOQ:</strong> 1 x 20ft FCL
                </span>
              </div>
            </div>
          </div>

          {/* Centered Mobile Pill Buttons */}
          <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2">
            <Link
              href="/our-dates#pakistani-dates"
              className="inline-flex items-center gap-1 rounded-full bg-gradient-to-b from-[#176124] to-[#0E4619] px-3.5 py-1.5 text-[11px] font-bold text-white shadow-2xs hover:brightness-105 transition"
            >
              <span>View Specs</span>
              <ArrowRight className="h-3 w-3" />
            </Link>

            <a
              href="/catalog.pdf"
              download
              className="inline-flex items-center gap-1 rounded-full border border-[#B56B27] bg-white px-3.5 py-1.5 text-[11px] font-bold text-[#7B3E16] hover:bg-[#FAF6EC] transition"
            >
              <Download className="h-3 w-3 text-[#7B3E16]" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        {/* ================= DESKTOP / LAPTOP VIEW (>= lg) ================= */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:gap-7 lg:items-center">
          {/* Left Image Carousel (5 cols) */}
          <div className="lg:col-span-5">
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="relative h-[275px] w-full overflow-hidden rounded-xl border border-[#E5DEC9] bg-[#F1ECE1] shadow-[0_4px_16px_rgba(10,41,18,0.06)]"
            >
              {!imgError && currentSlide.src ? (
                <img
                  src={currentSlide.src}
                  alt={currentSlide.alt}
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-center transition-opacity duration-500"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 px-4 text-center text-[#5A665E]">
                  <ImageOff className="h-6 w-6 text-[#175C23]" />
                  <span className="text-xs font-semibold">
                    Aseel Dates – Select Grade
                  </span>
                </div>
              )}

              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous Aseel image"
                className="absolute left-3 top-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full bg-white/92 text-[#111814] shadow-xs transition hover:bg-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next Aseel image"
                className="absolute right-3 top-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full bg-white/92 text-[#111814] shadow-xs transition hover:bg-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right Fixed Product Specs & CTA (7 cols) */}
          <div className="lg:col-span-7 space-y-2.5">
            <div className="flex items-center gap-2">
              <span className="h-[1.5px] w-3.5 bg-[#175C23]" />
              <span className="text-[10.5px] font-extrabold tracking-[0.14em] text-[#175C23] uppercase">
                PAKISTANI DATES
              </span>
              <svg
                viewBox="0 0 36 24"
                className="h-3.5 w-5 rounded-[2px] shadow-2xs"
                aria-label="Pakistan Flag"
              >
                <rect width="36" height="24" fill="#01411C" />
                <rect width="9" height="24" fill="#FFFFFF" />
                <circle cx="22.5" cy="12" r="6" fill="#FFFFFF" />
                <circle cx="24.2" cy="10.7" r="4.9" fill="#01411C" />
                <polygon
                  points="25.5,8.5 26.2,10.5 28.2,10.5 26.6,11.7 27.2,13.6 25.5,12.4 23.8,13.6 24.4,11.7 22.8,10.5 24.8,10.5"
                  fill="#FFFFFF"
                />
              </svg>
            </div>

            <h2 className="font-serif text-[32px] font-bold tracking-[-0.02em] text-[#111814] leading-[1.12]">
              Aseel Dates – Select Grade
            </h2>

            <p className="max-w-2xl text-[12.5px] leading-[1.5] text-[#3B473F]">
              Premium quality Aseel dates from Pakistan, known for their natural
              sweetness, rich taste, and soft meaty texture. Carefully sorted,
              hygienically processed and export-ready.
            </p>

            {/* 5 Feature Icons Strip */}
            <div className="grid grid-cols-5 divide-x divide-[#EAE4D7] border-y border-[#EAE4D7] py-2">
              {featureBadges.map((badge) => {
                const Icon = badge.icon;
                return (
                  <div
                    key={badge.line1}
                    className="flex items-center justify-center gap-1.5 px-2"
                  >
                    <Icon
                      strokeWidth={1.9}
                      className="h-6 w-6 shrink-0 text-[#175C23]"
                    />
                    <div className="leading-tight text-left">
                      <p className="text-[10.5px] font-extrabold text-[#111814]">
                        {badge.line1}
                      </p>
                      <p className="text-[10.5px] font-bold text-[#111814]">
                        {badge.line2}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Origin, Packaging & MOQ Row */}
            <div className="text-[11.5px] leading-[1.48] text-[#1F2A23] space-y-0.5">
              <p>
                <strong className="font-bold text-[#111814]">Origin:</strong>{" "}
                Pakistan |{" "}
                <strong className="font-bold text-[#111814]">Packaging:</strong>{" "}
                5 kg | 10 kg | 20 kg Cartons / Bulk
              </p>
              <p>
                <strong className="font-bold text-[#111814]">MOQ:</strong> 1 ×
                20-Foot Container (as per buyer requirement)
              </p>
            </div>

            {/* Pill Action Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Link
                href="/our-dates#pakistani-dates"
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-b from-[#176124] to-[#0E4619] px-4 py-2 text-xs font-bold text-white shadow-2xs hover:brightness-105 transition"
              >
                <span>View Product Details</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>

              <a
                href="/catalog.pdf"
                download
                className="inline-flex items-center gap-1.5 rounded-full border border-[#B56B27] bg-white px-4 py-2 text-xs font-bold text-[#7B3E16] hover:bg-[#FAF6EC] transition"
              >
                <Download className="h-3.5 w-3.5 text-[#7B3E16]" />
                <span>Download Specification Sheet (PDF)</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}