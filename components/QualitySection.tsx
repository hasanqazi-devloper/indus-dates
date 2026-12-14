"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Globe,
  SlidersHorizontal,
  PackageCheck,
  Sprout,
  ClipboardCheck,
  Layers,
  SearchCheck,
  Package,
} from "lucide-react";

const EXPORT_IMAGE = "/induspacking.png";

const numberedSpecs = [
  {
    num: "01",
    icon: ClipboardCheck,
    title: "Consistent Quality Specifications",
    desc: "Supplied as per agreed specs, export standards & buyer needs.",
  },
  {
    num: "02",
    icon: Layers,
    title: "Four Commercial Grades",
    desc: "Aseel in Select, GAQ, FAQ & Industrial grades for global markets.",
  },
  {
    num: "03",
    icon: SearchCheck,
    title: "Quality Control & Inspection",
    desc: "Checked for size, moisture, foreign matter & purity.",
  },
  {
    num: "04",
    icon: Package,
    title: "Customized Packaging Solutions",
    desc: "Retail (250g–1kg) & bulk (5kg–20kg) packs with custom labeling.",
  },
];

const bottomTrustItems = [
  { icon: ShieldCheck, line1: "Premium", line2: "Quality" },
  { icon: Sprout, line1: "Consistent", line2: "Supply" },
  { icon: Globe, line1: "Global", line2: "Standards" },
];

const rightBadges = [
  { icon: ShieldCheck, line1: "QUALITY", line2: "CHECKED" },
  { icon: PackageCheck, line1: "EXPORT", line2: "READY" },
  { icon: SlidersHorizontal, line1: "CUSTOM", line2: "SPECIFICATIONS" },
  { icon: Globe, line1: "GLOBAL", line2: "MARKETS" },
];

export default function QualitySpecifications() {
  return (
    <section
      id="specifications"
      className="relative w-full overflow-hidden bg-[#FBF9F5] border-y border-[#EAE4D7] font-sans"
    >
      {/* Desktop (~45% Right Full-Bleed Image Layer) */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-y-0 right-0 w-[45%] overflow-hidden"
        style={{
          clipPath: "polygon(7% 0, 100% 0, 100% 100%, 0% 100%)",
        }}
      >
        <Image
          src={EXPORT_IMAGE}
          alt="Indus Dates export carton and wooden bowl of dates"
          fill
          sizes="45vw"
          className="object-cover object-[78%_65%]"
        />

        <div
          style={{
            background:
              "linear-gradient(180deg, rgba(7,46,17,0.2) 0%, rgba(7,46,17,0.05) 50%, rgba(7,46,17,0.22) 100%)",
          }}
          className="pointer-events-none absolute inset-0"
        />

        <div
          className="absolute inset-y-0 left-0 w-3 bg-[#175C23]"
          style={{ transform: "skewX(-2deg)" }}
        />
      </div>

      {/* Desktop 4 Dark Forest-Green Stacked Badges */}
      <div
        style={{
          background:
            "linear-gradient(165deg, #166525 0%, #0B4717 55%, #073110 100%)",
        }}
        className="hidden lg:flex flex-col divide-y divide-white/15 rounded-2xl border border-[#227D33] px-2 py-1.5 text-white shadow-[0_8px_20px_rgba(7,46,17,0.24)] absolute right-5 top-1/2 -translate-y-1/2 z-20 w-[106px]"
      >
        {rightBadges.map((badge) => {
          const Icon = badge.icon;
          return (
            <div
              key={badge.line1}
              className="flex flex-col items-center justify-center px-1 py-2 text-center"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#F2C94C]/45 bg-white/10 text-white mb-1">
                <Icon strokeWidth={2} className="h-4.5 w-4.5" />
              </div>
              <span className="text-[9px] font-extrabold tracking-wider text-white uppercase leading-[1.12]">
                {badge.line1}
              </span>
              <span className="mt-0.5 text-[8px] font-bold tracking-wider text-[#E5EFE7] uppercase leading-[1.12]">
                {badge.line2}
              </span>
            </div>
          );
        })}
      </div>

      {/* Foreground Content (Compact Height) */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-7">
        <div className="lg:w-[56%] lg:pr-5 space-y-2.5 text-left">
          {/* Header Block */}
          <div>
            <div className="flex items-center gap-2">
              <span className="h-[2.5px] w-6 rounded-full bg-[#D9A136]" />
              <span className="text-[10px] sm:text-[10.5px] font-extrabold tracking-[0.14em] text-[#0E4D1B] uppercase">
                PRODUCT QUALITY &amp; SPECIFICATIONS
              </span>
            </div>

            <h2 className="mt-0.5 font-sans text-[23px] sm:text-[32px] font-extrabold tracking-[-0.025em] leading-[1.12]">
              <span className="text-[#0E4D1B]">
                Products Prepared to Your{" "}
              </span>
              <span className="text-[#8F3D19]">Requirements</span>
            </h2>

            <p className="mt-1 text-[12px] sm:text-[13.5px] font-bold text-[#141C17]">
              Consistent quality. Defined grades. Export-ready dates.
            </p>

            <p className="mt-0.5 max-w-xl text-[11.5px] sm:text-[12px] leading-[1.42] text-[#2B352E]">
              Clear specs, commercial grades, quality checks, and custom
              packaging for global buyers.
            </p>
          </div>

          {/* 01 - 04 Cards with Large Icons Matching Reference */}
          <div className="grid grid-cols-2 gap-2.5 xl:grid-cols-4 pt-0.5">
            {numberedSpecs.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.num}
                  className="flex flex-col justify-between rounded-2xl border border-[#EAE2D0] bg-[#FAF6EE] p-3 text-left transition-colors duration-200 hover:border-[#0E4D1B]/50 hover:bg-white"
                >
                  <div>
                    {/* Large Centered Soft Sage-Green Circle Icon */}
                    <div className="flex justify-center pb-2">
                      <span className="flex h-13 w-13 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#E5F0DE] text-[#0E4D1B]">
                        <Icon strokeWidth={2} className="h-7 w-7 sm:h-8 sm:w-8" />
                      </span>
                    </div>

                    {/* Left-Aligned Dark Green Number Badge + Multi-Line Title */}
                    <div className="flex items-start gap-2">
                      <span className="mt-0.5 inline-flex h-5 min-w-6 shrink-0 items-center justify-center rounded-[5px] bg-[#0B4A18] px-1.5 text-[10.5px] font-extrabold leading-none text-white">
                        {item.num}
                      </span>
                      <h3 className="text-[12px] sm:text-[12.5px] font-extrabold leading-[1.2] text-[#0A3B14]">
                        {item.title}
                      </h3>
                    </div>

                    {/* Short Golden Accent Bar Under Title */}
                    <div className="mt-1.5 h-[2.5px] w-7 rounded-full bg-[#F0A818]" />
                  </div>

                  {/* Short Crisp Paragraph Below Bar */}
                  <p className="mt-1.5 text-[10.5px] leading-[1.35] text-[#3B463E]">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Bottom Button + 3 Trust Badges */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 pt-0.5">
            <Link
              href="/our-dates#specifications"
              className="group inline-flex w-fit items-center gap-2 rounded-lg bg-[#0E4D1B] px-3.5 py-2 text-[10px] sm:text-[10.5px] font-extrabold tracking-[0.05em] text-white uppercase shadow-xs transition hover:bg-[#0A3A14]"
            >
              <span>VIEW PRODUCT SPECIFICATIONS</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-0 sm:divide-x sm:divide-[#DDD5C4]">
              {bottomTrustItems.map((trust, idx) => {
                const Icon = trust.icon;
                return (
                  <div
                    key={trust.line1 + trust.line2}
                    className={`flex items-center gap-1.5 text-left ${
                      idx > 0 ? "sm:pl-3" : ""
                    } ${idx < bottomTrustItems.length - 1 ? "sm:pr-3" : ""}`}
                  >
                    <Icon
                      strokeWidth={2}
                      className="h-4.5 w-4.5 shrink-0 text-[#0E4D1B]"
                    />
                    <span className="text-[10px] sm:text-[10.5px] font-extrabold leading-[1.12] text-[#111814]">
                      {trust.line1} {trust.line2}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile / Tablet Compact Image + Badges Below Content */}
          <div className="lg:hidden pt-1 space-y-2">
            <div className="relative h-40 sm:h-48 w-full overflow-hidden rounded-xl border border-[#E5DEC9]">
              <Image
                src={EXPORT_IMAGE}
                alt="Indus Dates export carton and wooden bowl of dates"
                fill
                sizes="100vw"
                className="object-cover object-[78%_62%]"
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              {rightBadges.map((badge) => {
                const Icon = badge.icon;
                return (
                  <div
                    key={badge.line1}
                    style={{
                      background:
                        "linear-gradient(155deg, #166525 0%, #093C13 100%)",
                    }}
                    className="flex items-center gap-1.5 rounded-xl border border-[#227D33] px-2 py-1.5 text-white"
                  >
                    <Icon
                      strokeWidth={2}
                      className="h-4 w-4 shrink-0 text-[#F2C94C]"
                    />
                    <span className="text-[9px] font-extrabold tracking-wide uppercase leading-tight">
                      {badge.line1} {badge.line2}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}