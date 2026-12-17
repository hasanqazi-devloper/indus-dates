"use client";

import { useState, useEffect, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Download,
  Leaf,
  Gem,
  Layers,
  Droplets,
  Award,
  MapPin,
  Package,
  Ship,
  Container,
  Building2,
} from "lucide-react";

const FEATURE_FOLDER = "/featureSection";

interface BadgeSpec {
  icon: typeof Leaf;
  line1: string;
  line2: string;
}

interface VarietySlide {
  id: string;
  eyebrow: string;
  headingGreen: string;
  headingBrown: string;
  categoryPill: string;
  flagUrl?: string;
  flagAlt?: string;
  titleGreen: string;
  titleBrown: string;
  description: string;
  badges: BadgeSpec[];
  origin: string;
  packaging: ReactNode;
  loadingOptions: string;
  moq: ReactNode;
  fileBase: string;
  href: string;
}

const varietySlides: VarietySlide[] = [
  {
    id: "aseel-gaq",
    eyebrow: "FEATURED PRODUCTS",
    headingGreen: "Commercial Aseel Dates",
    headingBrown: "- GAQ",
    categoryPill: "PAKISTANI DATES",
    flagUrl: "https://flagcdn.com/w80/pk.png",
    flagAlt: "Pakistan Flag",
    titleGreen: "Premium Aseel Dates",
    titleBrown: "- GAQ",
    description:
      "Good Average Quality (GAQ) Pakistani Aseel Dates, selected for their natural sweetness and firm texture. Ideal for bulk wholesale, food processing and commercial applications, carefully graded to ensure consistent quality for international buyers and global export markets.",
    badges: [
      { icon: Leaf, line1: "100%", line2: "Natural" },
      { icon: Layers, line1: "Carefully", line2: "Graded" },
      { icon: Gem, line1: "Quality", line2: "Assured" },
      { icon: Droplets, line1: "Moisture", line2: "Controlled" },
      { icon: Award, line1: "Bulk Export", line2: "Ready" },
    ],
    origin: "Khairpur, Sindh",
    packaging: (
      <>
        10 kg | 12.5kg | 20 kg Bulk Cartons
        <br />
        (Subject to Buyer Requirements)
      </>
    ),
    loadingOptions: "Palletized & Non-Palletized Loading",
    moq: (
      <>
        1 × 40-Foot Container (Standard MOQ)
        <br />
        20-Foot Container (Available on Request)
      </>
    ),
    fileBase: "01.Featured Product Aseel Dates GAQ Indus Dates",
    href: "/our-dates#pakistani-dates",
  },
  {
    id: "aseel-faq",
    eyebrow: "FEATURED PRODUCTS",
    headingGreen: "Commercial Aseel Dates",
    headingBrown: "- FAQ",
    categoryPill: "PAKISTANI DATES",
    flagUrl: "https://flagcdn.com/w80/pk.png",
    flagAlt: "Pakistan Flag",
    titleGreen: "Premium Aseel Dates",
    titleBrown: "– FAQ",
    description:
      "Fair Average Quality (FAQ) Pakistani Aseel Dates, selected for their natural sweetness and high sugar content. Ideal for bulk wholesale and food processing applications, carefully graded to ensure consistent quality for international buyers and global export markets.",
    badges: [
      { icon: Leaf, line1: "100%", line2: "Pure Fruit" },
      { icon: Layers, line1: "Carefully", line2: "Graded" },
      { icon: Gem, line1: "Quality", line2: "Assured" },
      { icon: Droplets, line1: "Moisture", line2: "Controlled" },
      { icon: Award, line1: "Bulk Export", line2: "Ready" },
    ],
    origin: "Khairpur, Sindh",
    packaging: (
      <>
        10 kg | 12.5kg | 20 kg Bulk Cartons
        <br />
        (Subject to Buyer Requirements)
      </>
    ),
    loadingOptions: "Palletized & Non-Palletized Loading",
    moq: (
      <>
        1 × 40-Foot Container (Standard MOQ)
        <br />
        20-Foot Container (Available on Request)
      </>
    ),
    fileBase: "02.Featured Product Aseel Dates FAQ Indus Dates",
    href: "/our-dates#pakistani-dates",
  },
  {
    id: "saudi-dates",
    eyebrow: "FEATURED PRODUCTS",
    headingGreen: "Royal",
    headingBrown: "Saudi Dates",
    categoryPill: "SAUDI DATES",
    flagUrl: "https://flagcdn.com/w80/sa.png",
    flagAlt: "Saudi Arabia Flag",
    titleGreen: "Premium",
    titleBrown: "Saudi Dates",
    description:
      "Premium Saudi Dates, including Ajwa, Amber, Sukri and Medjool varieties, carefully selected for their distinctive flavours, natural sweetness and premium quality. Ideal for bulk wholesale, retail repacking, food service and international export markets.",
    badges: [
      { icon: Leaf, line1: "Premium Saudi", line2: "Varieties" },
      { icon: Gem, line1: "Large", line2: "Caliber" },
      { icon: Layers, line1: "Rich", line2: "Caramel" },
      { icon: Droplets, line1: "Fresh", line2: "Harvest" },
      { icon: Award, line1: "Bulk Export", line2: "Ready" },
    ],
    origin: "Madinah, Buraydah, Saudi Arabia",
    packaging: (
      <>
        5 kg | 10 kg | 12.5 kg | Gift and Bulk Cartons
        <br />
        (Subject to Buyer Requirements)
      </>
    ),
    loadingOptions: "Palletized & Non-Palletized Loading",
    moq: "1 × 20-Foot Container (Standard MOQ)",
    fileBase: "03.Featured Product Royal Saudi Dates Indus Dates",
    href: "/our-dates#saudi-dates",
  },
  {
    id: "irani-dates",
    eyebrow: "FEATURED PRODUCTS",
    headingGreen: "Selected",
    headingBrown: "Iranian Dates",
    categoryPill: "IRANIAN DATES",
    flagUrl: "https://flagcdn.com/w80/ir.png",
    flagAlt: "Iran Flag",
    titleGreen: "Premium",
    titleBrown: "Iranian Dates",
    description:
      "Premium Iranian Dates, including Mazafati, Zahedi and Rabbi varieties, carefully selected for their distinctive flavours, natural sweetness and quality. Ideal for bulk wholesale, retail repacking, food service and international export markets.",
    badges: [
      { icon: Leaf, line1: "Direct", line2: "Origin" },
      { icon: Gem, line1: "Dark", line2: "Sweetness" },
      { icon: Layers, line1: "Naturally", line2: "Sweet" },
      { icon: Droplets, line1: "Carefully", line2: "Selected" },
      { icon: Award, line1: "Export", line2: "Ready" },
    ],
    origin: "Bam, Bushehr, Sistan, Iran",
    packaging: (
      <>
        5 kg | 10 kg | 12.5 kg | Gift and Bulk Cartons
        <br />
        (Subject to Buyer Requirements)
      </>
    ),
    loadingOptions: "Palletized & Non-Palletized Loading",
    moq: "1 × 20-Foot Container (Standard MOQ)",
    fileBase: "04.Featured Product Iranian Dates Indus Dates",
    href: "/our-dates#irani-dates",
  },
  {
    id: "dry-dates-brown",
    eyebrow: "FEATURED PRODUCTS",
    headingGreen: "Natural",
    headingBrown: "Brown Chuhara",
    categoryPill: "DRIED CHUHARA DATES",
    flagUrl: "https://flagcdn.com/w80/pk.png",
    flagAlt: "Pakistan Flag",
    titleGreen: "Dry Dates",
    titleBrown: "- Brown Chuhara",
    description:
      "Rich dark amber-brown dried dates, naturally rich in energy, dietary fiber and essential minerals. Carefully graded for size and cleanliness to meet the quality expectations of global export, wholesale and commodity markets.",
    badges: [
      { icon: Leaf, line1: "High Nutritional", line2: "Value" },
      { icon: Gem, line1: "Naturally", line2: "Dried" },
      { icon: Layers, line1: "Dense", line2: "Texture" },
      { icon: Droplets, line1: "Moisture:", line2: "12%" },
      { icon: Award, line1: "Export", line2: "Graded" },
    ],
    origin: "Khairpur, Sindh",
    packaging: "50 kg Jute (Hessian) with Food-Grade Inner Lining.",
    loadingOptions: "Palletized & Non-Palletized Loading",
    moq: "1 × 20-Foot Container (Standard MOQ)",
    fileBase: "06.Featured Product Brown Dry Dates Indus Dates",
    href: "/our-dates#dried-chuhara",
  },
  {
    id: "dry-dates-yellow",
    eyebrow: "FEATURED PRODUCTS",
    headingGreen: "Natural",
    headingBrown: "Yellow Chuhara",
    categoryPill: "DRIED CHUHARA DATES",
    flagUrl: "https://flagcdn.com/w80/pk.png",
    flagAlt: "Pakistan Flag",
    titleGreen: "Dry Dates",
    titleBrown: "– Yellow Chuhara",
    description:
      "Naturally cured golden-yellow dry dates, featuring a crisp bite, sweet caramel aroma and an extended ambient shelf life of 12 Months Plus. Carefully selected for bulk wholesale, international commodity markets and global export buyers.",
    badges: [
      { icon: Leaf, line1: "Sun", line2: "Cured" },
      { icon: Gem, line1: "Golden", line2: "Color" },
      { icon: Layers, line1: "Firm", line2: "Texture" },
      { icon: Droplets, line1: "Moisture", line2: "12%" },
      { icon: Award, line1: "Export", line2: "Graded" },
    ],
    origin: "Khairpur, Sindh",
    packaging: "50 kg Jute (Hessian) with Food-Grade Inner Lining.",
    loadingOptions: "Palletized & Non-Palletized Loading",
    moq: "1 × 20-Foot Container (Standard MOQ)",
    fileBase: "05.Featured Product Yellow Dry Dates Indus Dates",
    href: "/our-dates#dried-chuhara",
  },
];

const EXTENSIONS = [".png", ".jpg", ".jpeg", ".webp"];

function getFeatureSrc(fileBase: string, extIndex = 0): string {
  const ext = EXTENSIONS[extIndex] ?? ".png";
  return `${FEATURE_FOLDER}/${encodeURIComponent(`${fileBase}${ext}`)}`;
}

export default function FeaturedAseel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [extMap, setExtMap] = useState<Record<string, number>>({});
  const [imgFailed, setImgFailed] = useState<Record<string, boolean>>({});

  const current = varietySlides[activeIndex];
  const currentExtIdx = extMap[current.id] ?? 0;
  const currentSrc = getFeatureSrc(current.fileBase, currentExtIdx);

  const handleImgError = () => {
    const nextIdx = currentExtIdx + 1;
    if (nextIdx < EXTENSIONS.length) {
      setExtMap((prev) => ({ ...prev, [current.id]: nextIdx }));
    } else {
      setImgFailed((prev) => ({ ...prev, [current.id]: true }));
    }
  };

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? varietySlides.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === varietySlides.length - 1 ? 0 : prev + 1
    );
  };

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) =>
        prev === varietySlides.length - 1 ? 0 : prev + 1
      );
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <section
      id="featured-aseel"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full overflow-x-hidden bg-[#FBF9F5] py-8 sm:py-11 font-sans"
    >
      <style jsx>{`
        @keyframes featuredImageCardIn {
          0% {
            opacity: 0;
            transform: translate3d(-18px, 14px, 0) scale(0.96);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }
        @keyframes featuredTextStaggerIn {
          0% {
            opacity: 0;
            transform: translate3d(18px, 12px, 0);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }
        @keyframes featuredBadgePop {
          0% {
            opacity: 0;
            transform: translate3d(0, 10px, 0) scale(0.94);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }
        .featured-img-card-anim {
          animation: featuredImageCardIn 0.56s cubic-bezier(0.22, 1, 0.36, 1)
            both;
          will-change: transform, opacity;
        }
        .featured-text-anim {
          animation: featuredTextStaggerIn 0.52s cubic-bezier(0.22, 1, 0.36, 1)
            both;
          will-change: transform, opacity;
        }
        .featured-badge-anim {
          animation: featuredBadgePop 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
          will-change: transform, opacity;
        }
      `}</style>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          key={`header-${current.id}`}
          className="featured-text-anim text-center"
        >
          <div className="flex items-center justify-center gap-3">
            <span className="h-[2px] w-10 sm:w-14 rounded-full bg-[#D9A136]" />
            <span className="text-[11px] sm:text-[12px] font-extrabold tracking-[0.18em] text-[#111814] uppercase">
              {current.eyebrow}
            </span>
            <span className="h-[2px] w-10 sm:w-14 rounded-full bg-[#D9A136]" />
          </div>

          <h2 className="mt-1 font-sans text-[28px] sm:text-[42px] font-extrabold tracking-[-0.025em] leading-[1.12]">
            <span className="text-[#0E4D1B]">{current.headingGreen} </span>
            <span className="text-[#8F3D19]">{current.headingBrown}</span>
          </h2>
        </div>

        <div className="relative mt-6 lg:px-8">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous product slide"
            className="hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 z-20 h-10 w-10 items-center justify-center rounded-full border border-[#E5DEC9] bg-white text-[#111814] shadow-md transition-all duration-200 hover:-translate-x-0.5 hover:border-[#8F3D19] hover:text-[#8F3D19] active:scale-95 cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next product slide"
            className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 z-20 h-10 w-10 items-center justify-center rounded-full border border-[#E5DEC9] bg-white text-[#111814] shadow-md transition-all duration-200 hover:translate-x-0.5 hover:border-[#8F3D19] hover:text-[#8F3D19] active:scale-95 cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div
            key={current.id}
            className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-7 lg:items-center"
          >
            {/* Left Image Card (5 cols) */}
            <div className="lg:col-span-5 min-w-0">
              <div className="featured-img-card-anim group/card relative aspect-square w-full max-w-[430px] mx-auto overflow-hidden rounded-[22px] border border-[#E5DEC9] bg-[#F7F3EA] p-2 shadow-[0_8px_24px_rgba(16,42,23,0.08)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#D9A136] hover:shadow-[0_18px_34px_rgba(16,42,23,0.14)]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2.5px] origin-left scale-x-0 bg-gradient-to-r from-[#0E4D1B] via-[#D9A136] to-[#8F3D19] transition-transform duration-300 group-hover/card:scale-x-100"
                />

                <div className="relative h-full w-full overflow-hidden rounded-[16px]">
                  {!imgFailed[current.id] ? (
                    <Image
                      src={currentSrc}
                      alt={`${current.titleGreen} ${current.titleBrown}`}
                      fill
                      sizes="(max-width: 1023px) 92vw, 430px"
                      priority
                      decoding="async"
                      onError={handleImgError}
                      className="object-cover object-center transition-transform duration-500 ease-out group-hover/card:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center p-4 text-center text-xs font-bold text-[#8F3D19]">
                      Missing in {FEATURE_FOLDER}: {current.fileBase}
                    </div>
                  )}

                  {/* Subtle Gloss Sheen on Hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover/card:translate-x-full"
                  />
                </div>

                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous product slide"
                  className="lg:hidden absolute left-3 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-[#111814] shadow-sm transition active:scale-95"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next product slide"
                  className="lg:hidden absolute right-3 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-[#111814] shadow-sm transition active:scale-95"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Right Specs Column (7 cols) */}
            <div className="lg:col-span-7 min-w-0 space-y-3 text-left">
              <div
                style={{ animationDelay: "60ms" }}
                className="featured-text-anim flex items-center gap-2.5"
              >
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9F1E4] px-3 py-1 text-[11px] font-extrabold tracking-[0.06em] text-[#0E4D1B] uppercase transition-colors duration-200 hover:bg-[#DCEAD3]">
                  <Building2 className="h-3.5 w-3.5 text-[#0E4D1B]" />
                  <span>{current.categoryPill}</span>
                </span>

                {current.flagUrl && (
                  <span className="relative h-[20px] w-[30px] overflow-hidden rounded-[3px] shadow-xs ring-1 ring-black/15 transition-transform duration-200 hover:scale-105">
                    <Image
                      src={current.flagUrl}
                      alt={current.flagAlt || "Country Flag"}
                      fill
                      sizes="30px"
                      unoptimized
                      className="object-cover block"
                    />
                  </span>
                )}
              </div>

              <h3
                style={{ animationDelay: "120ms" }}
                className="featured-text-anim font-sans text-[24px] sm:text-[30px] font-extrabold tracking-[-0.02em] leading-[1.15]"
              >
                <span className="text-[#0E4D1B]">{current.titleGreen} </span>
                <span className="text-[#8F3D19]">{current.titleBrown}</span>
              </h3>

              <p
                style={{ animationDelay: "180ms" }}
                className="featured-text-anim text-[13px] sm:text-[13.5px] font-medium leading-[1.55] text-[#1F2923]"
              >
                {current.description}
              </p>

              <div className="grid grid-cols-5 divide-x divide-[#E8E2D4] pt-0.5 pb-1.5">
                {current.badges.map((badge, bIdx) => {
                  const Icon = badge.icon;
                  return (
                    <div
                      key={`${current.id}-${badge.line1}-${badge.line2}`}
                      style={{ animationDelay: `${220 + bIdx * 55}ms` }}
                      className="featured-badge-anim group/badge flex flex-col items-center justify-center px-1 text-center transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      <Icon
                        strokeWidth={1.9}
                        className="h-6 w-6 text-[#0E4D1B] transition-transform duration-200 group-hover/badge:scale-110 group-hover/badge:text-[#8F3D19]"
                      />
                      <span className="mt-1 text-[10.5px] sm:text-[11px] font-extrabold leading-tight text-[#111814]">
                        {badge.line1}
                      </span>
                      <span className="text-[10.5px] sm:text-[11px] font-extrabold leading-tight text-[#111814]">
                        {badge.line2}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div
                style={{ animationDelay: "340ms" }}
                className="featured-text-anim grid grid-cols-1 gap-3 sm:grid-cols-2 rounded-xl bg-[#F4EFE4] px-4 py-3 border border-[#EAE2D0] transition-all duration-200 hover:border-[#D9A136] hover:bg-[#F7F3EA]"
              >
                <div className="flex items-start gap-2.5 min-w-0 transition-transform duration-200 hover:translate-x-0.5">
                  <MapPin
                    strokeWidth={2}
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#0E4D1B]"
                  />
                  <div className="leading-snug min-w-0">
                    <p className="text-[11.5px] font-extrabold text-[#111814]">
                      Origin
                    </p>
                    <p className="text-[11px] font-medium text-[#2B352E] break-words">
                      {current.origin}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 min-w-0 transition-transform duration-200 hover:translate-x-0.5">
                  <Package
                    strokeWidth={2}
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#0E4D1B]"
                  />
                  <div className="leading-snug min-w-0">
                    <p className="text-[11.5px] font-extrabold text-[#111814]">
                      Packaging
                    </p>
                    <div className="text-[11px] font-medium text-[#2B352E] break-words">
                      {current.packaging}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 min-w-0 transition-transform duration-200 hover:translate-x-0.5">
                  <Container
                    strokeWidth={2}
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#0E4D1B]"
                  />
                  <div className="leading-snug min-w-0">
                    <p className="text-[11.5px] font-extrabold text-[#111814]">
                      Loading Options
                    </p>
                    <p className="text-[11px] font-medium text-[#2B352E] break-words">
                      {current.loadingOptions}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 min-w-0 transition-transform duration-200 hover:translate-x-0.5">
                  <Ship
                    strokeWidth={2}
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#0E4D1B]"
                  />
                  <div className="leading-snug min-w-0">
                    <p className="text-[11.5px] font-extrabold text-[#111814]">
                      Minimum Order Quantity (MOQ)
                    </p>
                    <div className="text-[11px] font-medium text-[#2B352E] break-words">
                      {current.moq}
                    </div>
                  </div>
                </div>
              </div>

              <div
                style={{ animationDelay: "400ms" }}
                className="featured-text-anim flex flex-wrap items-center gap-3 pt-1"
              >
                <Link
                  href={current.href}
                  className="group/btn inline-flex items-center justify-center gap-2 rounded-xl bg-[#0E4D1B] px-5 py-2.5 text-xs sm:text-[13px] font-bold text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0A3A14] hover:shadow-md active:scale-[0.98]"
                >
                  <span>View Product Details</span>
                  <ArrowRight className="h-4 w-4 text-[#F4B41A] transition-transform duration-200 group-hover/btn:translate-x-1" />
                </Link>

                <a
                  href="/catalog.pdf"
                  download
                  className="group/dl inline-flex items-center justify-center gap-2 rounded-xl border border-[#D6CEBC] bg-white px-5 py-2.5 text-xs sm:text-[13px] font-bold text-[#111814] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8F3D19] hover:text-[#8F3D19] hover:shadow-sm active:scale-[0.98]"
                >
                  <Download className="h-4 w-4 text-[#0E4D1B] transition-transform duration-200 group-hover/dl:translate-y-0.5" />
                  <span>Download Specification Sheet (PDF)</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2">
          {varietySlides.map((slide, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Go to ${slide.titleGreen} ${slide.titleBrown}`}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  active
                    ? "w-6 bg-[#0E4D1B]"
                    : "w-2.5 bg-[#C8C3B8] hover:bg-[#8F3D19]"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}