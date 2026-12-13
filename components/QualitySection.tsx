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
    title: "Consistent Quality Specs",
    desc: "Supplied to buyer specs & export standards.",
  },
  {
    num: "02",
    icon: Layers,
    title: "Four Commercial Grades",
    desc: "Select, GAQ, FAQ & Industrial grades.",
  },
  {
    num: "03",
    icon: SearchCheck,
    title: "Quality & Inspection",
    desc: "Checked for size, moisture & purity.",
  },
  {
    num: "04",
    icon: Package,
    title: "Custom Packaging",
    desc: "250g–1kg retail & 5kg–20kg bulk packs.",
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
      {/* Desktop (~46% Right Full-Bleed Image Layer) */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-y-0 right-0 w-[46%] overflow-hidden"
        style={{
          clipPath: "polygon(6% 0, 100% 0, 100% 100%, 0% 100%)",
        }}
      >
        <Image
          src={EXPORT_IMAGE}
          alt="Indus Dates export carton and wooden bowl of dates"
          fill
          sizes="46vw"
          className="object-cover object-[92%_68%]"
        />

        {/* Angled Forest Green Accent Divider Strip */}
        <div
          className="absolute inset-y-0 left-0 w-3 bg-[#175C23]"
          style={{ transform: "skewX(-2deg)" }}
        />
      </div>

      {/* Desktop 4 Light-Toned Stacked Badges on Right */}
      {/* <div className="hidden lg:flex flex-col divide-y divide-[#E7E0CE] rounded-2xl border border-[#DFD6C2] bg-[#FAF7F0]/95 p-1 text-[#111814] shadow-md backdrop-blur-xs absolute right-5 top-1/2 -translate-y-1/2 z-20 w-[106px]">
        {rightBadges.map((badge) => {
          const Icon = badge.icon;
          return (
            <div
              key={badge.line1}
              className="flex flex-col items-center justify-center px-2 py-2.5 text-center"
            >
              <Icon
                strokeWidth={1.9}
                className="h-4.5 w-4.5 text-[#175C23] mb-1"
              />
              <span className="text-[9px] font-extrabold tracking-wider text-[#111814] uppercase leading-tight">
                {badge.line1}
              </span>
              <span className="mt-0.5 text-[8px] font-bold tracking-wider text-[#5C4A32] uppercase leading-tight">
                {badge.line2}
              </span>
            </div>
          );
        })}
      </div> */}

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-9 lg:px-8 lg:py-10">
        <div className="lg:w-[53%] lg:pr-6 space-y-3.5 text-left">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-[2.5px] w-6 rounded-full bg-[#D9A136]" />
              <span className="text-[10.5px] sm:text-[11px] font-extrabold tracking-[0.14em] text-[#0E4D1B] uppercase">
                PRODUCT QUALITY &amp; SPECIFICATIONS
              </span>
            </div>

            <h2 className="mt-1 font-sans text-[24px] sm:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.14]">
              <span className="text-[#0E4D1B]">
                Products Prepared to Your{" "}
              </span>
              <span className="text-[#8F3D19]">Requirements</span>
            </h2>

            <p className="mt-1 text-[13px] sm:text-[15px] font-bold text-[#141C17]">
              Consistent quality. Defined grades. Export-ready dates.
            </p>

            <p className="mt-1 max-w-xl text-[12px] sm:text-[13px] leading-[1.5] text-[#2B352E]">
              Clear export grades, strict moisture and purity checks, and
              flexible retail or bulk packaging for global buyers.
            </p>
          </div>

          {/* 01 - 04 Cards Grid (2x2 on Mobile for Compact Height, 4-Col on xl) */}
          <div className="grid grid-cols-2 gap-2.5 xl:grid-cols-4 pt-0.5">
            {numberedSpecs.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.num}
                  className="flex flex-col justify-between rounded-xl border border-[#EAE2D0] bg-[#FAF6EE]/95 p-3 transition-colors duration-200 hover:border-[#0E4D1B] hover:bg-white"
                >
                  <div>
                    <div className="flex justify-center pb-1.5">
                      <span className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg bg-[#E6EFE4] text-[#0E4D1B]">
                        <Icon strokeWidth={1.9} className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
                      </span>
                    </div>

                    <div className="flex items-start gap-1.5">
                      <span className="inline-flex h-4.5 min-w-5.5 items-center justify-center rounded bg-[#0E4D1B] px-1 text-[10px] font-extrabold text-white">
                        {item.num}
                      </span>
                      <h3 className="text-[11.5px] sm:text-[12px] font-extrabold leading-[1.25] text-[#111814]">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-1.5 text-[10.5px] sm:text-[11px] leading-[1.38] text-[#3E4B42]">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Bottom Button + 3 Trust Badges */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 pt-1">
            <Link
              href="/our-dates#specifications"
              className="group inline-flex w-fit items-center gap-2 rounded-lg bg-[#0E4D1B] px-4 py-2 text-[10.5px] sm:text-[11px] font-extrabold tracking-[0.05em] text-white uppercase shadow-xs transition hover:bg-[#0A3A14]"
            >
              <span>VIEW PRODUCT SPECIFICATIONS</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>

            <div className="flex flex-wrap items-center gap-3.5 sm:gap-4">
              {bottomTrustItems.map((trust) => {
                const Icon = trust.icon;
                return (
                  <div
                    key={trust.line1 + trust.line2}
                    className="flex items-center gap-1.5 text-left"
                  >
                    <Icon
                      strokeWidth={1.9}
                      className="h-4.5 w-4.5 shrink-0 text-[#0E4D1B]"
                    />
                    <span className="text-[10.5px] sm:text-[11px] font-extrabold leading-[1.15] text-[#111814]">
                      {trust.line1} {trust.line2}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile / Tablet Compact Image Below Content */}
          <div className="lg:hidden pt-1">
            <div className="relative h-48 sm:h-56 w-full overflow-hidden rounded-xl border border-[#E5DEC9]">
              <Image
                src={EXPORT_IMAGE}
                alt="Indus Dates export carton and wooden bowl of dates"
                fill
                sizes="100vw"
                className="object-cover object-[78%_62%]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Green & Brown Accent Strip */}
      {/* <div
        aria-hidden="true"
        className="h-1.5 w-full bg-gradient-to-r from-[#175C23] via-[#8F3D19] to-[#175C23]"
      /> */}
    </section>
  );
}