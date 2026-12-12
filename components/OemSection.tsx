"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const PRIVATE_LABEL_PNG = "/packing-collection.png";

const capabilities = [
  "Private Label Packaging",
  "Retail & Bulk Packaging",
  "Global Export Support",
  "Custom Branding & Design",
  "Customized Cartons & Packaging Options",
];

const bottomHighlights = [
  "Flexible MOQs",
  "Custom Designs",
  "Premium Quality",
  "Export Ready",
  "Global Markets",
];

export default function PrivateLabelSection() {
  return (
    <section
      id="private-label"
      className="w-full overflow-x-hidden bg-[#FBF9F5] border-b border-[#EAE4D7] py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-8">
          {/* Left Content & Capabilities (6 cols) */}
          <div className="lg:col-span-6 space-y-3.5 text-center lg:text-left">
            <p className="text-[11px] font-extrabold tracking-[0.15em] text-[#175C23] uppercase">
              OEM &amp; PRIVATE LABEL SOLUTIONS
            </p>

            <div className="space-y-1">
              <h2 className="font-serif text-[28px] sm:text-[36px] font-bold tracking-[-0.025em] text-[#111814] leading-[1.12]">
                Your Brand, Our Quality
              </h2>
              <p className="text-[14px] sm:text-[16px] font-bold text-[#1A241E]">
                Custom Packaging. Private Label. Global Supply.
              </p>
            </div>

            <p className="mx-auto lg:mx-0 max-w-xl text-[12.5px] sm:text-[13px] leading-[1.55] text-[#435047]">
              From retail stand-up pouches and clear tubs to custom-printed
              export cartons, we pack premium Pakistani dates under your brand
              with full international compliance.
            </p>

            {/* Checkmark Features Grid */}
            <ul className="grid grid-cols-1 gap-x-4 gap-y-2.5 sm:grid-cols-2 xl:grid-cols-3 pt-1 text-left">
              {capabilities.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2
                    strokeWidth={2.3}
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#175C23]"
                  />
                  <span className="text-[11.5px] font-bold leading-[1.3] text-[#1A241E]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            {/* CTA Button */}
            <div className="pt-2 flex justify-center lg:justify-start">
              <Link
                href="/contact#quote"
                className="group inline-flex items-center gap-2 rounded-[6px] bg-gradient-to-b from-[#176124] to-[#0E4619] px-5 py-2.5 text-[12px] font-bold text-white shadow-2xs transition hover:brightness-105"
              >
                <span>Request Private Label Quote</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          {/* Right Transparent PNG Packaging Lineup + Bottom Strip (6 cols) */}
          <div className="lg:col-span-6 flex flex-col items-center">
            {/* Transparent PNG Container — Zero background, zero border, zero shadow */}
            <div className="w-full flex items-center justify-center bg-transparent">
              <img
                src={PRIVATE_LABEL_PNG}
                alt="Private label pouches, tubs, and custom export carton packaging"
                className="h-auto max-h-56 sm:max-h-64 lg:max-h-72 w-full object-contain bg-transparent"
              />
            </div>

            {/* Bottom Horizontal Feature Strip */}
            <div className="mt-3 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[10.5px] sm:text-[11px] font-bold text-[#1F2A23]">
              <span className="inline-block h-2 w-2 rounded-full bg-[#175C23]" />
              {bottomHighlights.map((tag, index) => (
                <span key={tag} className="inline-flex items-center gap-2.5">
                  <span>{tag}</span>
                  {index < bottomHighlights.length - 1 && (
                    <span className="text-[#B8B09E]">|</span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}