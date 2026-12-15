"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Tags,
  Layers,
  Box,
  BadgeCheck,
  Globe,
  PackageCheck,
  PenTool,
  Award,
  Ship,
} from "lucide-react";

const PRIVATE_LABEL_PNG = "/private-label.png";

const topRowFeatures = [
  {
    icon: Tags,
    title: "Private Label Packaging",
    desc: "Your brand, our premium quality dates.",
  },
  {
    icon: Layers,
    title: "Custom Branding & Design",
    desc: "Packaging, logo, labels and artwork as per your brand.",
  },
  {
    icon: Box,
    title: "Retail & Bulk Packaging",
    desc: "Flexible packaging options for retail, wholesale and foodservice.",
  },
];

const bottomRowFeatures = [
  {
    icon: BadgeCheck,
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
  { icon: PackageCheck, line1: "Flexible", line2: "MOQs" },
  { icon: PenTool, line1: "Custom", line2: "Designs" },
  { icon: Award, line1: "Premium", line2: "Quality" },
  { icon: Ship, line1: "Export", line2: "Ready" },
  { icon: Globe, line1: "Global", line2: "Markets" },
];

export default function PrivateLabelSection() {
  return (
    <section
      id="private-label"
      className="w-full overflow-x-hidden bg-[#FBF9F5] py-7 sm:py-10 font-sans border-b border-[#EAE4D7]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-center lg:gap-6">
          {/* Left Column: Heading + 3+2 Cards + CTA Button (6 cols) */}
          <div className="lg:col-span-6 space-y-3.5 text-left">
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

              <p className="mt-1.5 max-w-2xl text-[12.5px] sm:text-[13px] leading-[1.52] text-[#3E4B42]">
                We offer complete OEM and private label solutions for dates with
                custom branding, packaging and specifications tailored to your
                market requirements.
              </p>
            </div>

            {/* Top Row: 3 Cards with Clean Naked Icons */}
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 pt-0.5">
              {topRowFeatures.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex flex-col rounded-xl border border-[#EAE2D0] bg-[#FAF7F0] p-3 transition-colors duration-200 hover:border-[#0E4D1B]/50 hover:bg-white"
                  >
                    <div className="pb-1.5">
                      <Icon
                        strokeWidth={1.9}
                        className="h-6 w-6 text-[#0E4D1B]"
                      />
                    </div>
                    <h3 className="text-[12px] sm:text-[12.5px] font-extrabold leading-[1.2] text-[#111814]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[10.5px] sm:text-[11px] leading-[1.38] text-[#4A574D]">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Bottom Row: 2 Cards with Clean Naked Icons */}
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {bottomRowFeatures.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex flex-col rounded-xl border border-[#EAE2D0] bg-[#FAF7F0] p-3 transition-colors duration-200 hover:border-[#0E4D1B]/50 hover:bg-white"
                  >
                    <div className="pb-1.5">
                      <Icon
                        strokeWidth={1.9}
                        className="h-6 w-6 text-[#0E4D1B]"
                      />
                    </div>
                    <h3 className="text-[12px] sm:text-[12.5px] font-extrabold leading-[1.2] text-[#111814]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[10.5px] sm:text-[11px] leading-[1.38] text-[#4A574D]">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* CTA Button */}
            <div className="pt-1">
              <Link
                href="/contact-us#quote-form"
                className="group inline-flex items-center gap-2 rounded-lg bg-[#0E4D1B] px-5 py-2.5 text-[11px] font-extrabold tracking-[0.05em] text-white uppercase shadow-xs transition hover:bg-[#0A3A14]"
              >
                <span>Request Private Label Quote</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          {/* Right Column: Packaging Lineup Image + Clean Normal Trust Cards Below (6 cols) */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div className="relative w-full h-[265px] sm:h-[320px] lg:h-[345px] overflow-hidden rounded-2xl bg-transparent">
              <Image
                src={PRIVATE_LABEL_PNG}
                alt="Your Brand custom private label dates packaging lineup including 10kg cartons, gift boxes, tubs, and pouches"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain object-center"
              />
            </div>

            {/* Bottom 5 Clean & Balanced Trust Cards */}
            <div className="mt-3 grid grid-cols-2 sm:grid-cols-5 gap-2">
              {trustBarItems.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.line1}
                    className={`flex flex-col items-center justify-center rounded-xl border border-[#EAE2D0] bg-[#FAF7F0] px-2 py-2.5 text-center transition-colors duration-200 hover:border-[#0E4D1B]/45 hover:bg-white ${
                      idx === trustBarItems.length - 1
                        ? "col-span-2 sm:col-span-1"
                        : ""
                    }`}
                  >
                    <Icon
                      strokeWidth={2}
                      className="h-8 w-7 text-[#0E4D1B]"
                    />
                    <span className="mt-1.5 text-[12.5px] font-extrabold leading-[1.2] text-[#111814]">
                      {item.line1}{" "}
                      <span className="block text-[#3E4B42] font-bold">
                        {item.line2}
                      </span>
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