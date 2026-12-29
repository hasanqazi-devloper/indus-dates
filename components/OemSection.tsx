"use client";

import { useEffect, useState } from "react";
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
  const [imageError, setImageError] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setMounted(true);
      return;
    }
    const raf = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section
      id="private-label"
      className="w-full overflow-x-clip border-b border-[#E5DEC9] bg-[#FBF9F5] py-6 sm:py-8 font-sans"
    >
      <style jsx>{`
        @keyframes oemCardEnter {
          0% {
            opacity: 0;
            transform: translate3d(0, 14px, 0) scale(0.985);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }
        @keyframes oemShowcaseEnter {
          0% {
            opacity: 0;
            transform: translate3d(0, 16px, 0) scale(0.99);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }
        .oem-card-anim {
          animation: oemCardEnter 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
          will-change: transform, opacity;
        }
        .oem-showcase-anim {
          animation: oemShowcaseEnter 0.58s cubic-bezier(0.22, 1, 0.36, 1)
            both;
          will-change: transform, opacity;
        }
        @media (prefers-reduced-motion: reduce) {
          .oem-card-anim,
          .oem-showcase-anim {
            opacity: 1 !important;
            transform: none !important;
            animation: none !important;
            will-change: auto;
          }
        }
      `}</style>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch lg:gap-6">
          {/* Left Column: Heading + 3+2 Equal Cards (6 cols) */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-3.5 text-left">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="h-[2.5px] w-8 rounded-full bg-[#D9A136]" />
                <span className="text-[11px] font-extrabold tracking-[0.16em] text-[#0E4D1B] uppercase">
                  OEM &amp; PRIVATE LABEL SOLUTIONS
                </span>
              </div>

              <h2 className="mt-1 font-sans text-[28px] sm:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.12]">
                <span className="text-[#0E4D1B]">Your Brand, </span>
                <span className="text-[#8F3D19]">Our Quality</span>
              </h2>

              <p className="mt-1 text-[13.5px] sm:text-[14.5px] font-bold text-[#141C17]">
                Custom Packaging. Private Label. Global Supply.
              </p>

              <p className="mt-1 max-w-2xl text-[12.5px] leading-[1.52] text-[#3E4B42]">
                We offer complete OEM and private label solutions for dates with
                custom branding, packaging and specifications tailored to your
                market requirements.
              </p>
            </div>

            <div className="flex flex-col gap-3 flex-1 justify-between">
              {/* Top Row: 3 Equal Feature Cards */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {topRowFeatures.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      style={{
                        animationDelay: mounted ? `${idx * 65}ms` : "0ms",
                      }}
                      className="oem-card-anim group relative flex h-full flex-col overflow-hidden rounded-xl border border-[#E6DEC8] bg-white/90 p-3.5 shadow-[0_2px_10px_rgba(14,77,27,0.03)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#D9A136] hover:bg-white hover:shadow-[0_10px_22px_rgba(14,77,27,0.09)]"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#0E4D1B] via-[#D9A136] to-[#8F3D19] transition-transform duration-300 group-hover:scale-x-100"
                      />
                      <div className="mb-2 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#F4EFE4] text-[#0E4D1B] ring-1 ring-[#E6DEC8] transition-all duration-200 group-hover:scale-105 group-hover:bg-[#0E4D1B] group-hover:text-white">
                        <Icon strokeWidth={1.9} className="h-4.5 w-4.5" />
                      </div>
                      <h3 className="text-[12.5px] font-extrabold leading-[1.25] text-[#111814] transition-colors duration-200 group-hover:text-[#0E4D1B]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[11px] leading-[1.42] text-[#4A574D]">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Row: 2 Equal Feature Cards */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {bottomRowFeatures.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      style={{
                        animationDelay: mounted ? `${(idx + 3) * 65}ms` : "0ms",
                      }}
                      className="oem-card-anim group relative flex h-full flex-col overflow-hidden rounded-xl border border-[#E6DEC8] bg-white/90 p-3.5 shadow-[0_2px_10px_rgba(14,77,27,0.03)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#D9A136] hover:bg-white hover:shadow-[0_10px_22px_rgba(14,77,27,0.09)]"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#0E4D1B] via-[#D9A136] to-[#8F3D19] transition-transform duration-300 group-hover:scale-x-100"
                      />
                      <div className="mb-2 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#F4EFE4] text-[#0E4D1B] ring-1 ring-[#E6DEC8] transition-all duration-200 group-hover:scale-105 group-hover:bg-[#0E4D1B] group-hover:text-white">
                        <Icon strokeWidth={1.9} className="h-4.5 w-4.5" />
                      </div>
                      <h3 className="text-[12.5px] font-extrabold leading-[1.25] text-[#111814] transition-colors duration-200 group-hover:text-[#0E4D1B]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[11px] leading-[1.42] text-[#4A574D]">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Packaging Lineup Showcase + Trust Cards Below (6 cols) */}
          <div
            style={{ animationDelay: mounted ? "120ms" : "0ms" }}
            className="oem-showcase-anim lg:col-span-6 flex flex-col justify-between gap-3"
          >
            <div className="group/box relative flex min-h-[270px] sm:min-h-[310px] lg:flex-1 w-full items-center justify-center overflow-hidden rounded-2xl border border-[#E6DEC8] bg-gradient-to-b from-[#FAF7F0] to-[#F3EDE0] p-3 transition-colors duration-300 hover:border-[#D9A136]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover/box:translate-x-full"
              />

              <div className="relative h-full w-full">
                {!imageError ? (
                  <Image
                    src={PRIVATE_LABEL_PNG}
                    alt="Your Brand custom private label dates packaging lineup including 10kg cartons, gift boxes, tubs, and pouches"
                    fill
                    loading="lazy"
                    decoding="async"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    onError={() => setImageError(true)}
                    className="object-contain object-center transition-transform duration-500 ease-out group-hover/box:scale-[1.02]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-[#0E4D1B]/55">
                    <Box className="h-10 w-10" strokeWidth={1.7} />
                  </div>
                )}
              </div>

              <Link
                href="/contact-us#quote-form"
                className="group/btn absolute bottom-1.5 right-5 sm:right-7 z-20 inline-flex items-center gap-2 rounded-xl bg-[#0E4D1B] px-4 py-2 text-[10.5px] font-extrabold tracking-[0.06em] text-white uppercase ring-1 ring-white/40 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0A3A14] active:scale-[0.98]"
              >
                <span>Request Private Label Quote</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#F4B41A] transition-transform duration-200 group-hover/btn:translate-x-1" />
              </Link>
            </div>

            {/* Bottom 5 Balanced Trust Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {trustBarItems.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.line1}
                    style={{
                      animationDelay: mounted ? `${180 + idx * 55}ms` : "0ms",
                    }}
                    className={`oem-card-anim group/trust flex flex-col items-center justify-center rounded-xl border border-[#E6DEC8] bg-white/90 px-2 py-2.5 text-center shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0E4D1B]/45 hover:bg-white hover:shadow-sm ${
                      idx === trustBarItems.length - 1
                        ? "col-span-2 sm:col-span-1"
                        : ""
                    }`}
                  >
                    <Icon
                      strokeWidth={1.9}
                      className="h-5 w-5 text-[#0E4D1B] transition-transform duration-200 group-hover/trust:scale-110 group-hover/trust:text-[#8F3D19]"
                    />
                    <span className="mt-1 text-[11px] font-extrabold leading-[1.2] text-[#111814]">
                      {item.line1}
                      <span className="block text-[10px] font-semibold text-[#4A574D]">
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