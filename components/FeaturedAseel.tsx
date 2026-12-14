"use client";

import { useState, useEffect } from "react";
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
  Building2,
} from "lucide-react";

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
  packaging: string;
  moq: string;
  image: string;
  href: string;
}

const varietySlides: VarietySlide[] = [
  {
    id: "aseel-gaq",
    eyebrow: "FEATURED PRODUCT",
    headingGreen: "Commercial",
    headingBrown: "Aseel GAQ",
    categoryPill: "PAKISTANI DATES",
    flagUrl: "https://flagcdn.com/w80/pk.png",
    flagAlt: "Pakistan Flag",
    titleGreen: "Aseel Dates",
    titleBrown: "– GAQ Grade",
    description:
      "Good Average Quality (GAQ) Pakistani Aseel dates prized for natural sweetness, firm texture, and uniform size. Ideal for wholesale distribution, retail repacking, and bulk export supply.",
    badges: [
      { icon: Leaf, line1: "100%", line2: "Natural" },
      { icon: Gem, line1: "Rich", line2: "Sweetness" },
      { icon: Layers, line1: "Firm", line2: "Flesh" },
      { icon: Droplets, line1: "Moisture", line2: "≤ 18%" },
      { icon: Award, line1: "Export", line2: "Graded" },
    ],
    origin: "Khairpur, Pakistan",
    packaging: "10 kg | 12.5 kg | 20 kg Bulk Cartons",
    moq: "1 × 20-Foot Container (As per Buyer Requirement)",
    image: "/aseel-grade.jpeg",
    href: "/our-dates#pakistani-dates",
  },
  {
    id: "aseel-faq",
    eyebrow: "FEATURED PRODUCT",
    headingGreen: "Industrial",
    headingBrown: "Aseel FAQ",
    categoryPill: "PAKISTANI DATES",
    flagUrl: "https://flagcdn.com/w80/pk.png",
    flagAlt: "Pakistan Flag",
    titleGreen: "Aseel Dates",
    titleBrown: "– FAQ Grade",
    description:
      "Fair Average Quality (FAQ) Pakistani Aseel dates specifically sorted for food manufacturing, date paste, chopping, baking, and confectionery applications with high sugar content.",
    badges: [
      { icon: Leaf, line1: "100%", line2: "Pure Fruit" },
      { icon: Gem, line1: "High", line2: "Brix Value" },
      { icon: Layers, line1: "Ideal for", line2: "Processing" },
      { icon: Droplets, line1: "Moisture", line2: "≤ 16%" },
      { icon: Award, line1: "Bulk", line2: "Supply" },
    ],
    origin: "Khairpur, Pakistan",
    packaging: "12.5 kg | 20 kg | 25 kg Industrial Cartons",
    moq: "1 × 20-Foot Container (As per Buyer Requirement)",
    image: "/aseel-faq.jpg",
    href: "/our-dates#pakistani-dates",
  },
  {
    id: "saudi-dates",
    eyebrow: "FEATURED PRODUCT",
    headingGreen: "Royal",
    headingBrown: "Saudi Dates",
    categoryPill: "SAUDI DATES",
    flagUrl: "https://flagcdn.com/w80/sa.png",
    flagAlt: "Saudi Arabia Flag",
    titleGreen: "Saudi Dates",
    titleBrown: "– Sukri, Medjool & Ajwa",
    description:
      "Curated Saudi date varieties including Sukri, Medjool, Amber, and Ajwa—sorted for generous caliber, intact skin, and premium retail or private-label gifting.",
    badges: [
      { icon: Leaf, line1: "Premium", line2: "Cultivars" },
      { icon: Gem, line1: "Large", line2: "Caliber" },
      { icon: Layers, line1: "Rich", line2: "Caramel" },
      { icon: Droplets, line1: "Fresh", line2: "Harvest" },
      { icon: Award, line1: "OEM", line2: "Ready" },
    ],
    origin: "Saudi Arabia",
    packaging: "3 kg | 5 kg | 10 kg Gift & Bulk Cartons",
    moq: "1 × 20-Foot Container (As per Buyer Requirement)",
    image: "/saudi-dates.png",
    href: "/our-dates#saudi-dates",
  },
  {
    id: "irani-dates",
    eyebrow: "FEATURED PRODUCT",
    headingGreen: "Selected",
    headingBrown: "Irani Dates",
    categoryPill: "IRANI DATES",
    flagUrl: "https://flagcdn.com/w80/ir.png",
    flagAlt: "Iran Flag",
    titleGreen: "Irani Dates",
    titleBrown: "– Mazafati & Zahedi",
    description:
      "Direct-sourced Iranian cultivars including soft dark Mazafati and golden semi-dry Zahedi & Rabbi dates, packed under strict cold-chain and hygiene controls.",
    badges: [
      { icon: Leaf, line1: "Origin", line2: "Direct" },
      { icon: Gem, line1: "Dark", line2: "Sweetness" },
      { icon: Layers, line1: "Soft &", line2: "Semi-Dry" },
      { icon: Droplets, line1: "Cold", line2: "Chain" },
      { icon: Award, line1: "Export", line2: "Ready" },
    ],
    origin: "Iran",
    packaging: "5 kg | 10 kg Master Cartons / Retail Boxes",
    moq: "1 × 20-Foot Container (As per Buyer Requirement)",
    image: "/irani-dates.png",
    href: "/our-dates#irani-dates",
  },
  {
    id: "dry-dates-brown",
    eyebrow: "FEATURED PRODUCT",
    headingGreen: "Natural",
    headingBrown: "Brown Chuhara",
    categoryPill: "DRIED CHUHARA",
    flagUrl: "https://flagcdn.com/w80/pk.png",
    flagAlt: "Pakistan Flag",
    titleGreen: "Dry Dates",
    titleBrown: "– Brown Chuhara",
    description:
      "Rich dark amber-brown dried dates packed with natural energy, dietary fiber, and minerals. Graded by size and cleanliness for global wholesale and commodity markets.",
    badges: [
      { icon: Leaf, line1: "High", line2: "Nutrition" },
      { icon: Gem, line1: "Rich", line2: "Amber" },
      { icon: Layers, line1: "Dense", line2: "Texture" },
      { icon: Droplets, line1: "Moisture", line2: "≤ 12%" },
      { icon: Award, line1: "Export", line2: "Graded" },
    ],
    origin: "Pakistan",
    packaging: "25 kg | 50 kg PP Bags / Export Cartons",
    moq: "1 × 20-Foot Container (As per Buyer Requirement)",
    image: "/brown-dry-dates.jpeg",
    href: "/our-dates#dried-chuhara",
  },
  {
    id: "dry-dates-yellow",
    eyebrow: "FEATURED PRODUCT",
    headingGreen: "Sun-Dried",
    headingBrown: "Yellow Chuhara",
    categoryPill: "DRIED CHUHARA",
    flagUrl: "https://flagcdn.com/w80/pk.png",
    flagAlt: "Pakistan Flag",
    titleGreen: "Dry Dates",
    titleBrown: "– Yellow Chuhara",
    description:
      "Naturally cured golden-yellow dry dates with crisp bite, sweet caramel aroma, and extended ambient shelf life for international commodity and wholesale buyers.",
    badges: [
      { icon: Leaf, line1: "Sun", line2: "Cured" },
      { icon: Gem, line1: "Golden", line2: "Color" },
      { icon: Layers, line1: "Crisp", line2: "Texture" },
      { icon: Droplets, line1: "Moisture", line2: "≤ 12%" },
      { icon: Award, line1: "12+ Mo", line2: "Shelf Life" },
    ],
    origin: "Pakistan",
    packaging: "25 kg | 50 kg PP Bags / Export Cartons",
    moq: "1 × 20-Foot Container (As per Buyer Requirement)",
    image: "/yellow-dry-dates.jpeg",
    href: "/our-dates#dried-chuhara",
  },
];

export default function FeaturedAseel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const current = varietySlides[activeIndex];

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
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Centered Eyebrow + Two-Tone Geometric Heading */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-[2px] w-10 sm:w-14 rounded-full bg-[#D9A136]" />
            <span className="text-[11px] sm:text-[12px] font-extrabold tracking-[0.18em] text-[#111814] uppercase">
              {current.eyebrow}
            </span>
            <span className="h-[2px] w-10 sm:w-14 rounded-full bg-[#D9A136]" />
          </div>

          <h2 className="mt-1 font-sans text-[30px] sm:text-[42px] font-extrabold tracking-[-0.025em] leading-[1.12]">
            <span className="text-[#0E4D1B]">{current.headingGreen} </span>
            <span className="text-[#8F3D19]">{current.headingBrown}</span>
          </h2>
        </div>

        {/* Main Content Grid with Side Navigation Arrows */}
        <div className="relative mt-6 lg:px-6">
          {/* Left Floating Circular Arrow (Desktop) */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous product slide"
            className="hidden lg:flex absolute -left-2 top-1/2 -translate-y-1/2 z-20 h-10 w-10 items-center justify-center rounded-full border border-[#E5DEC9] bg-white text-[#111814] shadow-md transition hover:border-[#8F3D19] hover:text-[#8F3D19] cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Right Floating Circular Arrow (Desktop) */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next product slide"
            className="hidden lg:flex absolute -right-2 top-1/2 -translate-y-1/2 z-20 h-10 w-10 items-center justify-center rounded-full border border-[#E5DEC9] bg-white text-[#111814] shadow-md transition hover:border-[#8F3D19] hover:text-[#8F3D19] cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8 lg:items-center">
            {/* Left Rounded Image Frame (5 cols) */}
            <div className="lg:col-span-5">
              <div className="relative h-[260px] sm:h-[330px] lg:h-[345px] w-full overflow-hidden rounded-[22px] border border-[#E5DEC9] bg-[#EFECE4] shadow-[0_8px_24px_rgba(16,42,23,0.08)]">
                <Image
                  src={current.image}
                  alt={`${current.titleGreen} ${current.titleBrown}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center transition duration-300"
                />

                {/* Mobile Left/Right Arrows */}
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous product slide"
                  className="lg:hidden absolute left-3 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-[#111814] shadow-sm"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next product slide"
                  className="lg:hidden absolute right-3 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-[#111814] shadow-sm"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Right Product Specs & Actions (7 cols) */}
            <div className="lg:col-span-7 space-y-3.5 text-left">
              {/* Category Pill + Country Flag */}
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9F1E4] px-3 py-1 text-[11px] font-extrabold tracking-[0.06em] text-[#0E4D1B] uppercase">
                  <Building2 className="h-3.5 w-3.5 text-[#0E4D1B]" />
                  <span>{current.categoryPill}</span>
                </span>

                {current.flagUrl && (
                  <span className="overflow-hidden rounded-[3px] shadow-xs ring-1 ring-black/15">
                    <Image
                      src={current.flagUrl}
                      alt={current.flagAlt || "Country Flag"}
                      width={30}
                      height={20}
                      className="h-[20px] w-[30px] object-cover block"
                    />
                  </span>
                )}
              </div>

              {/* Two-Tone Product Title */}
              <h3 className="font-sans text-[24px] sm:text-[31px] font-extrabold tracking-[-0.02em] leading-[1.15]">
                <span className="text-[#0E4D1B]">{current.titleGreen} </span>
                <span className="text-[#8F3D19]">{current.titleBrown}</span>
              </h3>

              {/* Description */}
              <p className="max-w-2xl text-[13px] sm:text-[14px] font-medium leading-[1.55] text-[#1F2923]">
                {current.description}
              </p>

              {/* 5 Feature Icons Row */}
              <div className="grid grid-cols-5 divide-x divide-[#E8E2D4] pt-1 pb-2">
                {current.badges.map((badge) => {
                  const Icon = badge.icon;
                  return (
                    <div
                      key={badge.line1 + badge.line2}
                      className="flex flex-col items-center justify-center px-1 text-center"
                    >
                      <Icon
                        strokeWidth={1.9}
                        className="h-6 w-6 sm:h-7 sm:w-7 text-[#0E4D1B]"
                      />
                      <span className="mt-1.5 text-[10.5px] sm:text-[11.5px] font-extrabold leading-tight text-[#111814]">
                        {badge.line1}
                      </span>
                      <span className="text-[10.5px] sm:text-[11.5px] font-extrabold leading-tight text-[#111814]">
                        {badge.line2}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Origin | Packaging | MOQ Soft Cream Box */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 rounded-xl bg-[#F4EFE4] px-4 py-3 border border-[#EAE2D0]">
                <div className="flex items-start gap-2.5">
                  <MapPin
                    strokeWidth={2}
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#0E4D1B]"
                  />
                  <div className="leading-snug">
                    <p className="text-[11.5px] font-extrabold text-[#111814]">
                      Origin
                    </p>
                    <p className="text-[11px] font-medium text-[#2B352E]">
                      {current.origin}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Package
                    strokeWidth={2}
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#0E4D1B]"
                  />
                  <div className="leading-snug">
                    <p className="text-[11.5px] font-extrabold text-[#111814]">
                      Packaging
                    </p>
                    <p className="text-[11px] font-medium text-[#2B352E]">
                      {current.packaging}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Ship
                    strokeWidth={2}
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#0E4D1B]"
                  />
                  <div className="leading-snug">
                    <p className="text-[11.5px] font-extrabold text-[#111814]">
                      MOQ
                    </p>
                    <p className="text-[11px] font-medium text-[#2B352E]">
                      {current.moq}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href={current.href}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0E4D1B] px-6 py-2.5 text-xs sm:text-[13px] font-bold text-white shadow-xs transition hover:bg-[#0A3A14]"
                >
                  <span>View Product Details</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <a
                  href="/catalog.pdf"
                  download
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#D6CEBC] bg-white px-5 py-2.5 text-xs sm:text-[13px] font-bold text-[#111814] shadow-2xs transition hover:border-[#8F3D19] hover:text-[#8F3D19]"
                >
                  <Download className="h-4 w-4 text-[#0E4D1B]" />
                  <span>Download Specification Sheet (PDF)</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 6 Pagination Dots */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {varietySlides.map((slide, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Go to ${slide.titleGreen} ${slide.titleBrown}`}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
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