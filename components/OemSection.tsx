"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Tags,
  Palette,
  PackageCheck,
  Package,
  Globe,
  Box,
  PenTool,
  Award,
  Ship,
} from "lucide-react";

const PRIVATE_LABEL_PNG = "/private-label.png";

const features = [
  {
    icon: Tags,
    title: "Private Label Packaging",
    desc: "Your brand, our premium quality dates.",
  },
  {
    icon: Palette,
    title: "Custom Branding & Design",
    desc: "Packaging, logo, labels and artwork as per your brand.",
  },
  {
    icon: PackageCheck,
    title: "Retail & Bulk Packaging",
    desc: "Flexible packaging options for retail, wholesale and foodservice.",
  },
  {
    icon: Package,
    title: "Customized Cartons & Packaging Options",
    desc: "Pouches, boxes, cartons and bulk packs in various sizes (250 g – 25 kg+).",
  },
  {
    icon: Globe,
    title: "Global Export Support",
    desc: "Documentation, compliance and logistics for international shipments.",
  },
];

const trustBarItems = [
  { icon: Box, line1: "Flexible", line2: "MOQs" },
  { icon: PenTool, line1: "Custom", line2: "Designs" },
  { icon: Award, line1: "Premium", line2: "Quality" },
  { icon: Ship, line1: "Export", line2: "Ready" },
  { icon: Globe, line1: "Global", line2: "Markets" },
];

export default function PrivateLabelSection() {
  return (
    <section
      id="private-label"
      className="w-full overflow-x-hidden bg-[#FBF9F5] py-8 sm:py-11 font-sans border-b border-[#EAE4D7]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-center lg:gap-8">
          {/* Left Column: Heading + Subheadings + 5 Cards + CTA Button (6 cols) */}
          <div className="lg:col-span-6 space-y-4 text-left">
            <div>
              <div className="flex items-center gap-2">
                <span className="h-[2.5px] w-7 rounded-full bg-[#D9A136]" />
                <span className="text-[11px] font-extrabold tracking-[0.14em] text-[#0E4D1B] uppercase">
                  OEM &amp; PRIVATE LABEL SOLUTIONS
                </span>
              </div>

              <h2 className="mt-1 font-sans text-[28px] sm:text-[38px] font-extrabold tracking-[-0.025em] leading-[1.12]">
                <span className="text-[#0E4D1B]">Your Brand, </span>
                <span className="text-[#8F3D19]">Our Quality</span>
              </h2>

              <p className="mt-1 text-[13.5px] sm:text-[15px] font-bold text-[#141C17]">
                Custom Packaging. Private Label. Global Supply.
              </p>

              <p className="mt-1.5 max-w-2xl text-[12.5px] sm:text-[13.5px] leading-[1.55] text-[#3E4B42]">
                We offer complete OEM and private label solutions for dates with
                custom branding, packaging and specifications tailored to your
                market requirements.
              </p>
            </div>

          {/* 5 Cards Grid */}
<div className="grid grid-cols-2 gap-2 sm:gap-2.5 xl:grid-cols-3 pt-1">
  {features.map((item, idx) => {
    const Icon = item.icon;
    const isLastOddOnMobile = idx === features.length - 1;
    return (
      <div
        key={item.title}
        className={`flex flex-col justify-between rounded-xl border border-[#EAE2D0] bg-[#FAF6EE]/90 p-2.5 sm:p-3 transition-colors duration-200 hover:border-[#0E4D1B] hover:bg-white ${
          isLastOddOnMobile ? "col-span-2 sm:col-span-1" : ""
        }`}
      >
        <div>
          <div className="flex items-center gap-1.5 sm:gap-2 pb-1 sm:pb-1.5">
            <span className="flex h-6 w-6 sm:h-7 sm:w-7 shrink-0 items-center justify-center rounded-md bg-[#E6EFE4] text-[#0E4D1B]">
              <Icon strokeWidth={2} className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </span>
            <h3 className="text-[11px] sm:text-[11.5px] font-extrabold leading-[1.2] text-[#111814]">
              {item.title}
            </h3>
          </div>
          <p className="text-[10px] sm:text-[10.5px] leading-[1.35] sm:leading-[1.4] text-[#556358]">
            {item.desc}
          </p>
        </div>
      </div>
    );
  })}
</div>

            {/* CTA Button */}
            <div className="pt-2">
              <Link
                href="/contact-us#quote-form"
                className="group inline-flex items-center gap-2 rounded-lg bg-[#0E4D1B] px-5 py-2.5 text-[11px] font-extrabold tracking-[0.05em] text-white uppercase shadow-xs transition hover:bg-[#0A3A14]"
              >
                <span>Request Private Label Quote</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          {/* Right Column: Pure Transparent PNG Image + Trust Bar Directly Below It (6 cols) */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] flex items-center justify-center bg-transparent">
              <Image
                src={PRIVATE_LABEL_PNG}
                alt="Your Brand custom private label dates packaging lineup including 10kg cartons, gift boxes, tubs, and pouches"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain object-center"
              />
            </div>

            {/* Trust Bar Directly Below Image Matching Reference */}
            <div className="mt-3 w-full flex flex-wrap items-center justify-center sm:justify-between gap-y-2 border-t border-[#EAE4D7] pt-3 px-1">
              {trustBarItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={item.line1} className="flex items-center">
                    <div className="flex items-center gap-1.5 px-2 text-left">
                      <Icon
                        strokeWidth={2}
                        className="h-5 w-5 shrink-0 text-[#0E4D1B]"
                      />
                      <span className="text-[10.5px] font-extrabold leading-[1.15] text-[#111814]">
                        {item.line1}
                        <br />
                        {item.line2}
                      </span>
                    </div>
                    {index < trustBarItems.length - 1 && (
                      <span className="hidden sm:inline-block h-6 w-[1px] bg-[#DDD5C4] ml-1" />
                    )}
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