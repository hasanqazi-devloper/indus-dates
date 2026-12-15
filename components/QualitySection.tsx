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
    title: "Quality Control and Inspection",
    desc: "Checked for size, moisture, foreign matter & purity.",
  },
  {
    num: "04",
    icon: Package,
    title: "Customized Packaging Solutions",
    desc: "Retail (500g–1kg) & bulk (5kg–10kg) packs with custom labeling.",
  },
];

const bottomTrustItems = [
  { icon: ShieldCheck, label: "Premium Quality" },
  { icon: Sprout, label: "Consistent Supply" },
  { icon: Globe, label: "Global Standards" },
];

const imageHighlights = [
  { icon: ShieldCheck, label: "Quality Checked" },
  { icon: PackageCheck, label: "Export Ready" },
  { icon: SlidersHorizontal, label: "Custom Specs" },
  { icon: Globe, label: "Global Markets" },
];

export default function QualitySpecifications() {
  return (
    <section
      id="specifications"
      className="relative w-full overflow-hidden border-y border-[#EAE4D7] bg-[#FBF9F5] py-7 sm:py-9 lg:py-10 font-sans"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Content Column (7 cols) */}
          <div className="space-y-3.5 text-left lg:col-span-7">
            <div>
              <div className="flex items-center gap-2">
                <span className="h-[2.5px] w-6 rounded-full bg-[#D9A136]" />
                <span className="text-[10.5px] font-extrabold tracking-[0.14em] text-[#0E4D1B] uppercase">
                  PRODUCT QUALITY &amp; SPECIFICATIONS
                </span>
              </div>

              <h2 className="mt-1 font-sans text-[24px] sm:text-[34px] font-extrabold leading-[1.12] tracking-[-0.025em]">
                <span className="text-[#0E4D1B]">
                  Products Prepared to Your{" "}
                </span>
                <span className="text-[#8F3D19]">Requirements</span>
              </h2>

              <p className="mt-1.5 text-[12.5px] sm:text-[14px] font-bold text-[#141C17]">
                Consistent quality. Defined grades. Export-ready dates.
              </p>

              <p className="mt-1 max-w-2xl text-[12px] leading-[1.48] text-[#2B352E]">
                Clear specs, commercial grades, quality checks, and custom
                packaging for global buyers.
              </p>
            </div>

            {/* 01 - 04 Specification Cards */}
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3 xl:grid-cols-4 pt-0.5">
              {numberedSpecs.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.num}
                    className="flex flex-col justify-between rounded-xl border border-[#EAE2D0] bg-[#FAF6EE] p-3 text-left transition-colors duration-200 hover:border-[#0E4D1B]/45 hover:bg-white"
                  >
                    <div>
                      <div className="flex justify-center pb-2">
                        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E5F0DE] text-[#0E4D1B]">
                          <Icon strokeWidth={2} className="h-6 w-6" />
                        </span>
                      </div>

                      <div className="flex items-start gap-2">
                        <span className="mt-0.5 inline-flex h-5 min-w-6 shrink-0 items-center justify-center rounded-[5px] bg-[#0B4A18] px-1.5 text-[10.5px] font-extrabold leading-none text-white">
                          {item.num}
                        </span>
                        <h3 className="text-[12px] font-extrabold leading-[1.22] text-[#0A3B14]">
                          {item.title}
                        </h3>
                      </div>

                      <div className="mt-1.5 h-[2.5px] w-7 rounded-full bg-[#F0A818]" />
                    </div>

                    <p className="mt-1.5 text-[10.5px] leading-[1.38] text-[#3B463E]">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Primary CTA + Trust Strip */}
            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              <Link
                href="/our-dates#specifications"
                className="group inline-flex w-fit items-center gap-2 rounded-lg bg-[#0E4D1B] px-4 py-2.5 text-[10.5px] font-extrabold tracking-[0.05em] text-white uppercase shadow-xs transition hover:bg-[#0A3A14]"
              >
                <span>VIEW PRODUCT SPECIFICATIONS</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>

              <div className="flex flex-wrap items-center gap-3 sm:gap-0 sm:divide-x sm:divide-[#DDD5C4]">
                {bottomTrustItems.map((trust, idx) => {
                  const Icon = trust.icon;
                  return (
                    <div
                      key={trust.label}
                      className={`flex items-center gap-1.5 text-left ${
                        idx > 0 ? "sm:pl-3" : ""
                      } ${idx < bottomTrustItems.length - 1 ? "sm:pr-3" : ""}`}
                    >
                      <Icon
                        strokeWidth={2}
                        className="h-4 w-4 shrink-0 text-[#0E4D1B]"
                      />
                      <span className="text-[10.5px] font-extrabold text-[#111814]">
                        {trust.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Framed Image Box Column (5 cols) */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#DFD5BE] bg-white p-2.5 shadow-[0_10px_28px_rgba(10,41,18,0.08)]">
              <div className="relative h-[250px] sm:h-[300px] lg:h-[330px] w-full overflow-hidden rounded-xl bg-[#EFECE4]">
                <Image
                  src={EXPORT_IMAGE}
                  alt="Indus Dates export carton and wooden bowl of dates"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-[78%_62%]"
                />
              </div>

              {/* Clean Footer Strip Inside Image Frame */}
              <div className="mt-2.5 grid grid-cols-2 gap-1.5 rounded-xl border border-[#EAE2D0] bg-[#FAF6EE] p-2 sm:grid-cols-4">
                {imageHighlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center justify-center gap-1.5 rounded-lg bg-white px-2 py-1.5 text-center shadow-2xs"
                    >
                      <Icon
                        strokeWidth={2}
                        className="h-3.5 w-3.5 shrink-0 text-[#0E4D1B]"
                      />
                      <span className="text-[9.5px] font-extrabold tracking-tight text-[#111814] whitespace-nowrap">
                        {item.label}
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
