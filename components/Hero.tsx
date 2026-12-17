"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Download,
  ChevronLeft,
  ChevronRight,
  Award,
  Sprout,
  ShieldCheck,
  Briefcase,
  Package,
  Globe,
  MapPin,
  Layers,
} from "lucide-react";

interface HeroSlide {
  id: string;
  eyebrow: string;
  headingGreen: string;
  headingBrown?: string;
  headingLine2Green: string;
  headingLine2Brown?: string;
  headingLine3Brown?: string;
  pillBadge?: string;
  description: React.ReactNode;
  primaryCta: {
    label: string;
    href: string;
    isExternalAnchor?: boolean;
  };
  secondaryCta: {
    label: string;
    href: string;
    withDownloadIcon?: boolean;
    isExternalAnchor?: boolean;
  };
  desktopImage: string;
  mobileImage: string;
  imageAlt: string;
  desktopImageClass: string;
  mobileObjectClass: string;
}

const heroSlides: HeroSlide[] = [
  {
    id: "product-dates",
    eyebrow: "PREMIUM PAKISTANI DATES EXPORTER",
    headingGreen: "Premium Pakistani",
    headingLine2Green: "Aseel Dates,",
    headingLine3Brown: "Delivered to the World.",
    pillBadge: "Aseel Dates, Dried Dates & Date Products",
    description: (
      <>
        <strong className="font-bold text-[#0A2912]">Indus Dates</strong>, a
        premium Pakistani dates brand of{" "}
        <strong className="font-bold text-[#0A2912]">
          JAK Gateway (Pvt) Ltd.
        </strong>
        , specializes in quality Aseel Dates from{" "}
        <strong className="font-semibold text-[#0A2912]">
          Khairpur, Sindh
        </strong>
        . We also supply selected Saudi and Iranian dates, offering multiple
        grades, varieties and packaging solutions to international markets.
      </>
    ),
    primaryCta: {
      label: "Request a Quote",
      href: "/contact-us#quote-form",
    },
    secondaryCta: {
      label: "Download Product Catalog",
      href: "#featured-aseel",
      withDownloadIcon: true,
      isExternalAnchor: true,
    },
    desktopImage: "/hero.jpg",
    mobileImage: "/mobile-hero.jpg",
    imageAlt: "Pakistani Aseel dates in wooden bowl with palm trees",
    desktopImageClass: "object-[76%_58%]",
    mobileObjectClass: "object-center",
  },
  {
    id: "origin-palm-trees",
    eyebrow: "ROOTED IN PAKISTAN. RICH IN NATURAL GOODNESS.",
    headingGreen: "Premium Dates from",
    headingLine2Green: "the Heart of ",
    headingLine2Brown: "Sindh (Indus)",
    description:
      "Discover the rich agricultural heritage of Khairpur, Pakistan, renowned for its premium Aseel Dates and traditional date cultivation.",
    primaryCta: {
      label: "Explore Our Dates",
      href: "#categories",
      isExternalAnchor: true,
    },
    secondaryCta: {
      label: "Our Origin",
      href: "/our-dates",
    },
    desktopImage: "/sec-hero.png",
    mobileImage: "/sec-hero-mobile.png",
    imageAlt: "Date palm trees and harvest origin in Khairpur, Sindh, Pakistan",
    desktopImageClass: "object-[78%_54%] scale-[1.12] origin-right",
    mobileObjectClass: "object-[78%_55%]",
  },
  {
    id: "factory-quality",
    eyebrow: "QUALITY YOU CAN TRUST. CARE IN EVERY STEP.",
    headingGreen: "Carefully Handled.",
    headingLine2Green: "Professionally ",
    headingLine2Brown: "Supplied.",
    description:
      "We focus on careful product handling, quality inspection and reliable storage solutions to maintain product quality and meet international buyer requirements.",
    primaryCta: {
      label: "Our Quality Standards",
      href: "#specifications",
      isExternalAnchor: true,
    },
    secondaryCta: {
      label: "Request a Quote",
      href: "/contact-us#quote-form",
    },
    desktopImage: "/3rd-hero.png",
    mobileImage: "/3rd-hero-mobile.png",
    imageAlt:
      "Indus Dates processing facility, quality inspection and export storage",
    desktopImageClass: "object-[80%_52%] scale-[1.1] origin-right",
    mobileObjectClass: "object-[50%_38%]",
  },
  {
    id: "tailored-global-supply",
    eyebrow: "FROM PAKISTAN TO THE WORLD.",
    headingGreen: "Your Global ",
    headingBrown: "Dates",
    headingLine2Green: "Supply ",
    headingLine2Brown: "Partner",
    description:
      "Connecting international buyers with premium Pakistani Aseel Dates, dried dates and selected international varieties through dependable export and supply solutions.",
    primaryCta: {
      label: "Explore Export Markets",
      href: "#categories",
      isExternalAnchor: true,
    },
    secondaryCta: {
      label: "Partner With Us",
      href: "/contact-us",
    },
    desktopImage: "/4-hero.png",
    mobileImage: "/4-hero-mobile.png",
    imageAlt: "Global export supply chain and container transport from Pakistan",
    desktopImageClass: "object-[80%_55%] scale-[1.1] origin-right",
    mobileObjectClass: "object-[55%_58%]",
  },
];

const desktopHighlights = [
  {
    icon: Award,
    title: "Aseel Dates Specialist",
    sub: "4 Commercial Grades",
  },
  {
    icon: Sprout,
    title: "Premium Quality",
    sub: "Naturally Grown in Pakistan",
  },
  {
    icon: ShieldCheck,
    title: "Hygienic Processing",
    sub: "Quality Control & Inspection",
  },
  {
    icon: Briefcase,
    title: "Bulk Export Supply",
    sub: "Container & FCL Orders",
  },
  {
    icon: Package,
    title: "Private Label",
    sub: "Customized Packaging Options",
  },
  {
    icon: Globe,
    title: "Global Distribution",
    sub: "Top 50+ Countries",
  },
];

const mobileHighlights = [
  {
    icon: Layers,
    line1: "4 Commercial",
    line2: "Grades",
  },
  {
    icon: Briefcase,
    line1: "FCL & Bulk",
    line2: "Supply",
  },
  {
    icon: MapPin,
    line1: "Khairpur Origin",
    line2: "",
  },
  {
    icon: Package,
    line1: "Private Label",
    line2: "OEM",
  },
];

function ActionButton({
  label,
  href,
  variant,
  withDownloadIcon,
  isExternalAnchor,
}: {
  label: string;
  href: string;
  variant: "primary" | "secondary";
  withDownloadIcon?: boolean;
  isExternalAnchor?: boolean;
}) {
  const baseClass =
    variant === "primary"
      ? "group/btn inline-flex items-center gap-1.5 rounded-md bg-gradient-to-b from-[#176124] to-[#0E4619] px-4 py-2 text-xs font-bold text-white shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-md active:scale-[0.98]"
      : "group/btn inline-flex items-center gap-1.5 rounded-md border border-[#7A3B12]/60 bg-white/95 px-3.5 py-2 text-xs font-bold text-[#7A3B12] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7A3B12] hover:bg-white hover:shadow-sm active:scale-[0.98]";

  const content = (
    <>
      {withDownloadIcon && (
        <Download
          className={`h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-y-0.5 ${
            variant === "primary" ? "text-white" : "text-[#7A3B12]"
          }`}
        />
      )}
      <span>{label}</span>
      <ArrowRight
        className={`h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-1 ${
          variant === "primary" ? "text-white" : "text-[#7A3B12]"
        }`}
      />
    </>
  );

  if (isExternalAnchor) {
    return (
      <a href={href} className={baseClass}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={baseClass}>
      {content}
    </Link>
  );
}

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [mounted, setMounted] = useState(false);

  const current = heroSlides[activeIndex];

  useEffect(() => {
    const raf = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1));
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev === heroSlides.length - 1 ? 0 : prev + 1));
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      handleNext();
    }, 6500);
    return () => clearInterval(timer);
  }, [isPaused, handleNext]);

  return (
    <section
      id="hero"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full bg-[#FBF9F5] pb-6 lg:pb-7 font-sans"
    >
      <style jsx>{`
        @keyframes heroContentEnter {
          0% {
            opacity: 0;
            transform: translate3d(0, 10px, 0);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }
        @keyframes heroStripEnter {
          0% {
            opacity: 0;
            transform: translate3d(0, 14px, 0);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }
        .hero-content-anim {
          animation: heroContentEnter 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
          will-change: transform, opacity;
        }
        .hero-strip-anim {
          animation: heroStripEnter 0.6s cubic-bezier(0.22, 1, 0.36, 1) both;
          will-change: transform, opacity;
        }
      `}</style>

      {/* ================= MOBILE LAYOUT (< lg) ================= */}
      <div className="block lg:hidden w-full">
        {/* Smooth Horizontal Image Track */}
        <div className="relative h-[225px] sm:h-[265px] w-full overflow-hidden bg-[#F4F1EA]">
          <div
            style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
            className="flex h-full w-full transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
          >
            {heroSlides.map((slide, idx) => (
              <div
                key={slide.id}
                className="relative h-full w-full shrink-0 overflow-hidden"
              >
                <Image
                  src={slide.mobileImage}
                  alt={slide.imageAlt}
                  fill
                  priority={idx === 0}
                  loading={idx === 0 ? "eager" : "lazy"}
                  decoding="async"
                  sizes="100vw"
                  className={`object-cover ${slide.mobileObjectClass}`}
                />
              </div>
            ))}
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#FBF9F5] to-transparent z-10"
          />

          {/* Mobile Prev / Next Arrows */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous hero slide"
            className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-[#111814] shadow-xs transition active:scale-95"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next hero slide"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-[#111814] shadow-xs transition active:scale-95"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Mobile Content Block */}
        <div className="relative z-20 mx-auto w-full max-w-xl px-4 pt-2 text-center">
          <div className="min-h-[265px] flex flex-col justify-between">
            <div key={`mob-top-${current.id}`} className="hero-content-anim">
              <div className="inline-flex items-center justify-center gap-2">
                <span className="h-[2px] w-4 bg-[#E6A03C]" />
                <span className="text-[10px] font-extrabold tracking-[0.14em] text-[#111814] uppercase">
                  {current.eyebrow}
                </span>
                <span className="h-[2px] w-4 bg-[#E6A03C]" />
              </div>

              <h1 className="mt-2 font-serif text-[27px] sm:text-[33px] font-bold tracking-[-0.025em] leading-[1.1]">
                <span className="text-[#114E1D]">{current.headingGreen}</span>
                {current.headingBrown && (
                  <span className="text-[#8F3D19]">{current.headingBrown}</span>
                )}
                <br />
                <span className="text-[#0E4619]">
                  {current.headingLine2Green}
                </span>
                {current.headingLine2Brown && (
                  <span className="text-[#8F3D19]">
                    {current.headingLine2Brown}
                  </span>
                )}
                {current.headingLine3Brown && (
                  <>
                    <br />
                    <span className="text-[#8F3D19]">
                      {current.headingLine3Brown}
                    </span>
                  </>
                )}
              </h1>

              {current.pillBadge && (
                <div className="mt-2.5 inline-block rounded-full bg-[#7A3B12] px-3.5 py-1 text-[10.5px] sm:text-[11px] font-bold tracking-[0.01em] text-[#FFD800] shadow-2xs">
                  {current.pillBadge}
                </div>
              )}

              <p className="mt-2.5 text-[12.5px] sm:text-[13px] leading-[1.52] text-[#1C2620]">
                {current.description}
              </p>
            </div>

            {/* Lower Mobile Buttons Position */}
            <div
              key={`mob-cta-${current.id}`}
              style={{ animationDelay: "90ms" }}
              className="hero-content-anim mt-6 flex flex-wrap items-center justify-center gap-2.5"
            >
              <ActionButton
                label={current.primaryCta.label}
                href={current.primaryCta.href}
                variant="primary"
                isExternalAnchor={current.primaryCta.isExternalAnchor}
              />
              <ActionButton
                label={current.secondaryCta.label}
                href={current.secondaryCta.href}
                variant="secondary"
                withDownloadIcon={current.secondaryCta.withDownloadIcon}
                isExternalAnchor={current.secondaryCta.isExternalAnchor}
              />
            </div>
          </div>

          {/* Mobile Slide Dots */}
          <div className="mt-3.5 flex items-center justify-center gap-2">
            {heroSlides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Go to slide ${idx + 1}: ${slide.headingGreen}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === activeIndex ? "w-6 bg-[#0E4D1B]" : "w-2 bg-[#C8C3B8]"
                }`}
              />
            ))}
          </div>

          {/* Mobile 2x2 Clean Highlights Grid */}
          <div
            style={{ animationDelay: mounted ? "120ms" : "0ms" }}
            className="hero-strip-anim mt-4 grid grid-cols-2 gap-2.5 rounded-xl border border-[#EAE4D7] bg-white p-3 text-left shadow-2xs"
          >
            {mobileHighlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.line1}
                  className="group/mob flex items-center gap-2.5 rounded-lg border border-[#F1ECE2] bg-[#FCFBF8] px-2.5 py-2 transition-colors duration-200 hover:border-[#D9A136]/60"
                >
                  <Icon
                    strokeWidth={1.9}
                    className="h-5 w-5 shrink-0 text-[#175C23] transition-transform duration-200 group-hover/mob:scale-110"
                  />
                  <div className="leading-tight min-w-0">
                    <p className="text-[11.5px] font-extrabold text-[#111814]">
                      {item.line1}
                    </p>
                    {item.line2 && (
                      <p className="text-[11px] font-bold text-[#111814]">
                        {item.line2}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ================= DESKTOP LAYOUT (>= lg) ================= */}
      <div className="hidden lg:block overflow-x-hidden">
        <div className="relative min-h-[455px] w-full overflow-hidden border-b border-[#E5DEC9] bg-[#F4F1EA]">
          {/* Smooth Horizontal Desktop Image Track */}
          <div
            style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
            className="flex min-h-[455px] w-full transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
          >
            {heroSlides.map((slide, idx) => (
              <div
                key={slide.id}
                className="relative min-h-[455px] w-full shrink-0 overflow-hidden"
              >
                <Image
                  src={slide.desktopImage}
                  alt={slide.imageAlt}
                  fill
                  priority={idx === 0}
                  loading={idx === 0 ? "eager" : "lazy"}
                  decoding="async"
                  sizes="100vw"
                  className={`object-cover ${slide.desktopImageClass}`}
                />
              </div>
            ))}
          </div>

          {/* Tight Left White Shade Only Where Text Sits */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[5]"
            style={{
              background:
                "linear-gradient(90deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.74) 28%, rgba(255,255,255,0.18) 42%, rgba(255,255,255,0) 48%)",
            }}
          />

          {/* Desktop Left/Right Arrows */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous hero slide"
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#E5DEC9] bg-white/95 text-[#111814] shadow-sm transition-all duration-200 hover:-translate-x-0.5 hover:border-[#8F3D19] hover:text-[#8F3D19] active:scale-95 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next hero slide"
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#E5DEC9] bg-white/95 text-[#111814] shadow-sm transition-all duration-200 hover:translate-x-0.5 hover:border-[#8F3D19] hover:text-[#8F3D19] active:scale-95 cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          {/* Foreground Left Content (Locked Heading & Lower Button Position Across All 4 Slides) */}
          <div className="pointer-events-none absolute inset-0 z-10 mx-auto max-w-7xl px-14 pt-9 pb-10">
            <div className="pointer-events-auto flex min-h-[372px] max-w-[515px] flex-col justify-between">
              <div
                key={`desk-top-${current.id}`}
                className="hero-content-anim space-y-2.5"
              >
                <div className="flex items-center gap-2">
                  <span className="h-[2px] w-5 bg-[#E6A03C]" />
                  <span className="text-[10.5px] font-extrabold tracking-[0.14em] text-[#111814] uppercase">
                    {current.eyebrow}
                  </span>
                </div>

                <h1 className="font-serif text-[42px] xl:text-[46px] font-bold tracking-[-0.025em] leading-[1.08]">
                  <span className="text-[#114E1D]">{current.headingGreen}</span>
                  {current.headingBrown && (
                    <span className="text-[#8F3D19]">
                      {current.headingBrown}
                    </span>
                  )}
                  <br />
                  <span className="text-[#0E4619]">
                    {current.headingLine2Green}
                  </span>
                  {current.headingLine2Brown && (
                    <span className="text-[#8F3D19]">
                      {current.headingLine2Brown}
                    </span>
                  )}
                  {current.headingLine3Brown && (
                    <>
                      <br />
                      <span className="text-[#8F3D19]">
                        {current.headingLine3Brown}
                      </span>
                    </>
                  )}
                </h1>

                {current.pillBadge && (
                  <div className="inline-block rounded-full bg-[#7A3B12] px-3.5 py-1 text-[11px] font-bold tracking-[0.01em] text-[#F4B41A] shadow-2xs">
                    {current.pillBadge}
                  </div>
                )}

                <p className="text-[13.5px] leading-[1.52] text-[#1C2620]">
                  {current.description}
                </p>
              </div>

              {/* Lower Fixed Anchor for Buttons & Dots */}
              <div className="pt-5 space-y-2.5">
                <div
                  key={`desk-cta-${current.id}`}
                  style={{ animationDelay: "90ms" }}
                  className="hero-content-anim flex flex-wrap items-center gap-3"
                >
                  <ActionButton
                    label={current.primaryCta.label}
                    href={current.primaryCta.href}
                    variant="primary"
                    isExternalAnchor={current.primaryCta.isExternalAnchor}
                  />
                  <ActionButton
                    label={current.secondaryCta.label}
                    href={current.secondaryCta.href}
                    variant="secondary"
                    withDownloadIcon={current.secondaryCta.withDownloadIcon}
                    isExternalAnchor={current.secondaryCta.isExternalAnchor}
                  />
                </div>

                {/* Desktop Slide Dots */}
                <div className="flex items-center gap-2">
                  {heroSlides.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Go to slide ${idx + 1}: ${slide.headingGreen}`}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        idx === activeIndex
                          ? "w-6 bg-[#0E4D1B]"
                          : "w-2 bg-[#C8C3B8] hover:bg-[#8F3D19]"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Overlapping 6-Item Desktop Strip */}
        <div
          style={{ animationDelay: mounted ? "120ms" : "0ms" }}
          className="hero-strip-anim relative z-20 mx-auto -mt-7 max-w-7xl px-8"
        >
          <div className="grid grid-cols-6 divide-x divide-[#ECE7DC] rounded-xl border border-[#E6DFD1] bg-white px-2 py-3 shadow-[0_4px_16px_rgba(10,41,18,0.05)] transition-shadow duration-300 hover:shadow-[0_10px_24px_rgba(10,41,18,0.08)]">
            {desktopHighlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group/desk flex items-center gap-2.5 px-3.5 py-1 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <Icon
                    strokeWidth={1.9}
                    className="h-7 w-7 shrink-0 text-[#175C23] transition-transform duration-200 group-hover/desk:scale-110 group-hover/desk:text-[#8F3D19]"
                  />
                  <div className="leading-tight min-w-0">
                    <p className="text-[11.5px] font-extrabold tracking-[-0.01em] text-[#111814] whitespace-nowrap transition-colors duration-200 group-hover/desk:text-[#0E4D1B]">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-[9.5px] font-medium text-[#637067] whitespace-nowrap">
                      {item.sub}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}