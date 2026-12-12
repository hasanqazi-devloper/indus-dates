"use client";

import Link from "next/link";
import {
  ArrowRight,
  Download,
  Award,
  Sprout,
  ShieldCheck,
  Briefcase,
  Package,
  Globe,
  MapPin,
  Layers,
} from "lucide-react";

const DESKTOP_HERO_IMAGE = "/hero.jpeg";
const MOBILE_HERO_IMAGE = "/mobile-hero.jpeg";

const desktopHighlights = [
  {
    icon: Award,
    title: "Aseel Dates Specialist",
    sub: "(4 Commercial Grades)",
  },
  {
    icon: Sprout,
    title: "Premium Quality",
    sub: "(Naturally Grown in Pakistan)",
  },
  {
    icon: ShieldCheck,
    title: "Hygienic Processing",
    sub: "(Quality Control & Inspection)",
  },
  {
    icon: Briefcase,
    title: "Bulk Export Supply",
    sub: "(Container & FCL Orders)",
  },
  {
    icon: Package,
    title: "Private Label",
    sub: "(Customized Packaging Options)",
  },
  {
    icon: Globe,
    title: "Global Distribution",
    sub: "(Top 50+ Countries)",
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

export default function Hero() {
  return (
    <section className="relative w-full bg-[#FBF9F5] pb-6 lg:pb-7">
      {/* ================= MOBILE LAYOUT (< lg) ================= */}
      <div className="block lg:hidden">
        {/* Top Photo Frame */}
        <div className="relative h-[215px] sm:h-[260px] w-full overflow-hidden bg-[#F4F1EA]">
          {MOBILE_HERO_IMAGE && (
            <img
              src={MOBILE_HERO_IMAGE}
              alt="Pakistani Aseel dates in wooden bowl with palm trees"
              className="h-full w-full object-cover object-center"
            />
          )}
        </div>

        {/* Centered Mobile Content Block */}
        <div className="relative z-10 mx-auto max-w-xl px-4 -mt-3.5 text-center">
          <div className="inline-block rounded-full bg-[#175C23] px-4 py-1 text-[10.5px] font-extrabold tracking-wider text-white shadow-xs uppercase">
            Premium Pakistani Dates Exporter
          </div>

          <h1 className="mt-3 font-serif text-[30px] sm:text-[36px] font-bold tracking-[-0.025em] text-[#114E1D] leading-[1.1]">
            Premium Pakistani
            <br />
            Aseel Dates,
            <br />
            <span className="text-[#0D4418]">Delivered to the World.</span>
          </h1>

          {/* Mobile Pill Buttons */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
            <Link
              href="/contact-us#quote-form"
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-b from-[#176124] to-[#0E4619] px-4 py-2 text-xs font-bold text-white shadow-xs hover:brightness-105 transition"
            >
              <span>Request &amp; Quote</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>

            <a
              href="#featured-aseel"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#A6652A] bg-white px-4 py-2 text-xs font-bold text-[#7B3E16] hover:bg-[#FAF6EC] transition"
            >
              <span>Download Catalog (PDF)</span>
            </a>
          </div>

          {/* Mobile 2x2 Clean Highlights Grid */}
          <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-2.5 rounded-xl border border-[#EAE4D7] bg-white p-3.5 text-left shadow-2xs">
            {mobileHighlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.line1}
                  className="flex items-center gap-2.5 rounded-lg border border-[#F1ECE2] bg-[#FCFBF8] px-2.5 py-2"
                >
                  <Icon
                    strokeWidth={1.9}
                    className="h-6 w-6 shrink-0 text-[#175C23]"
                  />
                  <div className="leading-tight">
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
      <div className="hidden lg:block">
        <div className="relative min-h-[455px] w-full overflow-hidden border-b border-[#E5DEC9] bg-[#F4F1EA]">
          {DESKTOP_HERO_IMAGE && (
            <img
              src={DESKTOP_HERO_IMAGE}
              alt="Pakistani Aseel dates in wooden bowl with palm trees"
              className="absolute inset-0 h-full w-full object-cover object-[76%_58%]"
            />
          )}

          {/* Crisp Left White Fade so Right Grove & Dates Stay Rich and Natural */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.86) 36%, rgba(255,255,255,0.12) 62%, rgba(255,255,255,0) 82%)",
            }}
          />

          {/* Foreground Left Content */}
          <div className="relative z-10 mx-auto flex min-h-[455px] max-w-7xl items-center px-8 pt-5 pb-12">
            <div className="max-w-[500px] space-y-2.5">
              <h1 className="font-serif text-[46px] font-bold tracking-[-0.025em] text-[#114E1D] leading-[1.08]">
                Premium Pakistani
                <br />
                Aseel Dates,
                <br />
                <span className="text-[#0E4619]">Delivered to the World.</span>
              </h1>

              <div className="inline-block rounded-full bg-[#C97E17] px-3.5 py-1 text-[11px] font-bold tracking-[0.01em] text-white shadow-2xs">
                Aseel Dates, Dried Dates &amp; Value-Added Date Products
              </div>

              <p className="text-[13.5px] leading-[1.52] text-[#1C2620]">
                <strong className="font-bold text-[#0A2912]">Indus Dates</strong>, a premium
                Pakistani dates brand of{" "}
                <strong className="font-bold text-[#0A2912]">JAK Gateway (Pvt.) Ltd.</strong>,
                specializes in quality Aseel Dates from{" "}
                <strong className="font-semibold text-[#0A2912]">Khairpur, Sindh</strong>. We also
                supply selected Saudi and Iranian dates, offering multiple grades and packaging
                solutions for international markets.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/contact-us#quote-form"
                  className="inline-flex items-center gap-1.5 rounded-md bg-gradient-to-b from-[#176124] to-[#0E4619] px-4 py-2 text-xs font-bold text-white shadow-2xs hover:brightness-105 transition"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>

                <a
                  href="#featured-aseel"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#9BAE8E] bg-[#FBF8F1] px-3.5 py-2 text-xs font-bold text-[#1A241E] hover:bg-white transition"
                >
                  <Download className="h-3.5 w-3.5 text-[#176124]" />
                  <span>Download Product Catalog</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#1A241E]" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Overlapping 6-Item Desktop Strip */}
        <div className="relative z-20 mx-auto -mt-7 max-w-7xl px-8">
          <div className="grid grid-cols-6 divide-x divide-[#ECE7DC] rounded-xl border border-[#E6DFD1] bg-white px-2 py-3 shadow-[0_4px_16px_rgba(10,41,18,0.05)]">
            {desktopHighlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-center gap-2.5 px-3.5 py-1"
                >
                  <Icon
                    strokeWidth={1.9}
                    className="h-7 w-7 shrink-0 text-[#175C23]"
                  />
                  <div className="leading-tight min-w-0">
                    <p className="text-[11.5px] font-extrabold tracking-[-0.01em] text-[#111814] whitespace-nowrap">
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