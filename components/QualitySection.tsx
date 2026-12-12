"use client";

import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Globe,
  SlidersHorizontal,
  PackageCheck,
  CheckCircle2,
  Award,
  FlaskConical,
  Package,
} from "lucide-react";

const EXPORT_PNG_IMAGE = "/indus-packing.png";

const mobileHighlights = [
  {
    icon: ShieldCheck,
    label: "Quality Control",
    circleBg: "bg-[#0F511E]",
  },
  {
    icon: Award,
    label: "Four Commercial Grades",
    circleBg: "bg-[#19722A]",
  },
  {
    icon: FlaskConical,
    label: "Lab & Moisture Standards",
    circleBg: "bg-[#438A2A]",
  },
  {
    icon: Package,
    label: "Custom Packaging",
    circleBg: "bg-[#7FA127]",
  },
];

const numberedSpecs = [
  {
    num: "01",
    title: "Consistent Quality Specifications",
    desc: "Products supplied to buyer specs & standards",
  },
  {
    num: "02",
    title: "Four Commercial Grades",
    desc: "(Select, GAQ, FAQ, Industrial)",
  },
  {
    num: "03",
    title: "Quality Control & Inspection",
    desc: "Sorting, cleaning, moisture, purity checks",
  },
  {
    num: "04",
    title: "Customized Packaging Solutions",
    desc: "Retail 250g–1kg and Bulk 5kg–20kg",
  },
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
      className="w-full overflow-x-hidden bg-[#FBF9F5] border-y border-[#EAE4D7] py-7 sm:py-12 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ================= MOBILE VIEW (< lg) — Exact Match to Reference ================= */}
        <div className="block lg:hidden">
          <h2 className="text-center font-sans text-[19px] sm:text-[23px] font-extrabold tracking-[-0.015em] text-[#114E1D]">
            Products Prepared to Your Requirements
          </h2>

          <div className="mt-4 grid grid-cols-12 items-center gap-2 sm:gap-4">
            {/* Left 4 Green Circle Check Items (6 cols) */}
            <ul className="col-span-6 space-y-2.5 sm:space-y-3">
              {mobileHighlights.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.label} className="flex items-center gap-2">
                    <span
                      className={`flex h-5.5 w-5.5 shrink-0 items-center justify-center rounded-full ${item.circleBg} text-white shadow-2xs`}
                    >
                      <Icon strokeWidth={2.2} className="h-3 w-3" />
                    </span>
                    <span className="text-[11.5px] sm:text-[13px] font-semibold leading-tight text-[#1A4B23]">
                      {item.label}
                    </span>
                  </li>
                );
              })}
            </ul>

            {/* Right Transparent PNG Box + Dates Bowl (6 cols, Zero BG/Shadow) */}
            <div className="col-span-6 flex items-center justify-center bg-transparent">
              <img
                src={EXPORT_PNG_IMAGE}
                alt="Indus Dates export carton and wooden bowl of dates"
                className="h-auto max-h-36 sm:max-h-48 w-full object-contain bg-transparent"
              />
            </div>
          </div>

          {/* Centered Bottom Pill Button */}
          <div className="mt-4 flex justify-center">
            <Link
              href="/our-dates#specifications"
              className="group inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-b from-[#176124] to-[#0B3F16] px-7 py-2 text-[12px] font-bold tracking-[0.02em] text-white shadow-xs transition hover:brightness-105"
            >
              <span>View Specifications</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        {/* ================= DESKTOP / LAPTOP VIEW (>= lg) ================= */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:items-center lg:gap-10 lg:min-h-[430px]">
          {/* Left Content & 4 Numbered Cards (7 cols) */}
          <div className="lg:col-span-7 space-y-5 text-left">
            <div className="flex items-center gap-2">
              <span className="h-[1.5px] w-5 bg-[#175C23]" />
              <span className="text-[11px] font-extrabold tracking-[0.16em] text-[#175C23] uppercase">
                PRODUCTS PREPARED TO YOUR REQUIREMENTS
              </span>
            </div>

            <h2 className="font-serif text-[36px] font-bold tracking-[-0.025em] text-[#111814] leading-[1.14]">
              Consistent quality. Defined grades. Export-ready dates.
            </h2>

            <p className="max-w-2xl text-[14px] leading-[1.6] text-[#3B473F]">
              Through strict sorting, cleaning, moisture control and adherence
              to international phytosanitary standards, we ensure the highest
              quality dates.
            </p>

            {/* 01 - 04 Cards Grid */}
            <div className="grid grid-cols-4 gap-3 pt-1 text-left">
              {numberedSpecs.map((item) => (
                <div
                  key={item.num}
                  className="flex min-h-[124px] flex-col justify-between overflow-hidden rounded-xl border border-[#E5DEC9] bg-white transition-colors duration-200 hover:border-[#175C23]"
                >
                  <div>
                    <div className="bg-gradient-to-r from-[#DCEAD8] to-[#EEF5EC] px-3 py-1.5">
                      <span className="text-[11.5px] font-extrabold text-[#175C23]">
                        {item.num}
                      </span>
                    </div>
                    <div className="px-3 pt-2.5 pb-1">
                      <h3 className="text-[12px] font-extrabold leading-[1.3] text-[#111814]">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  <p className="px-3 pb-3 text-[11px] leading-[1.4] text-[#5B685F]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Bottom Green CTA Button */}
            <div className="pt-2 flex justify-start">
              <Link
                href="/our-dates#specifications"
                className="group inline-flex items-center gap-1.5 rounded-full bg-gradient-to-b from-[#176124] to-[#0E4619] px-5 py-2.5 text-[11px] font-extrabold tracking-[0.05em] text-white uppercase transition hover:brightness-105"
              >
                <span>VIEW PRODUCT SPECIFICATIONS</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          {/* Right Transparent PNG Carton + Bowl & 4 Stacked Badges (5 cols) */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-12 gap-3.5 items-center">
              {/* Transparent PNG Slot — Zero background, zero border, zero shadow */}
              <div className="col-span-9 flex items-center justify-center bg-transparent">
                <img
                  src={EXPORT_PNG_IMAGE}
                  alt="Indus Dates export carton and wooden bowl of dates"
                  className="h-auto max-h-80 w-full object-contain bg-transparent"
                />
              </div>

              {/* 4 Stacked Vertical Badges */}
              <div className="col-span-3 flex flex-col gap-2">
                {rightBadges.map((badge) => {
                  const Icon = badge.icon;
                  return (
                    <div
                      key={badge.line1}
                      className="flex flex-col items-center justify-center rounded-lg border border-[#E5DEC9] bg-[#F6F1E6] px-1.5 py-3 text-center transition-colors duration-200 hover:border-[#175C23] hover:bg-white"
                    >
                      <Icon
                        strokeWidth={1.8}
                        className="h-4.5 w-4.5 text-[#175C23] mb-1"
                      />
                      <span className="text-[9px] font-extrabold tracking-wide text-[#111814] uppercase leading-none">
                        {badge.line1}
                      </span>
                      <span className="mt-1 text-[8.5px] font-bold tracking-wide text-[#3B473F] uppercase leading-none">
                        {badge.line2}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}