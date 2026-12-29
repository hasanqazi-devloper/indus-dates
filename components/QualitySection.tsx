"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Globe,
  Sprout,
  ClipboardCheck,
  Layers,
  SearchCheck,
  Package,
} from "lucide-react";

const EXPORT_IMAGE = "/indus-packing.jpeg";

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

export default function QualitySpecifications() {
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
      id="specifications"
      className="relative w-full overflow-x-clip border-y border-[#EAE4D7] bg-[#FBF9F5] py-7 sm:py-9 lg:py-10 font-sans"
    >
      <style jsx>{`
        @keyframes qualityCardEnter {
          0% {
            opacity: 0;
            transform: translate3d(0, 14px, 0) scale(0.985);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }
        @keyframes qualityFrameEnter {
          0% {
            opacity: 0;
            transform: translate3d(0, 16px, 0) scale(0.99);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }
        .quality-card-anim {
          animation: qualityCardEnter 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
          will-change: transform, opacity;
        }
        .quality-frame-anim {
          animation: qualityFrameEnter 0.58s cubic-bezier(0.22, 1, 0.36, 1)
            both;
          will-change: transform, opacity;
        }
        @media (prefers-reduced-motion: reduce) {
          .quality-card-anim,
          .quality-frame-anim {
            opacity: 1 !important;
            transform: none !important;
            animation: none !important;
            will-change: auto;
          }
        }
      `}</style>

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
              {numberedSpecs.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.num}
                    style={{
                      animationDelay: mounted ? `${idx * 65}ms` : "0ms",
                    }}
                    className="quality-card-anim group relative flex flex-col justify-between overflow-hidden rounded-xl border border-[#EAE2D0] bg-[#FAF6EE] p-3 text-left transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#D9A136] hover:bg-white hover:shadow-[0_10px_22px_rgba(14,77,27,0.09)]"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#0E4D1B] via-[#D9A136] to-[#8F3D19] transition-transform duration-300 group-hover:scale-x-100"
                    />

                    <div>
                      <div className="flex justify-center pb-2">
                        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E5F0DE] text-[#0E4D1B] transition-all duration-200 group-hover:scale-105 group-hover:bg-[#0E4D1B] group-hover:text-white">
                          <Icon strokeWidth={2} className="h-6 w-6" />
                        </span>
                      </div>

                      <div className="flex items-start gap-2">
                        <span className="mt-0.5 inline-flex h-5 min-w-6 shrink-0 items-center justify-center rounded-[5px] bg-[#0B4A18] px-1.5 text-[10.5px] font-extrabold leading-none text-white transition-colors duration-200 group-hover:bg-[#8F3D19]">
                          {item.num}
                        </span>
                        <h3 className="text-[12px] font-extrabold leading-[1.22] text-[#0A3B14] transition-colors duration-200 group-hover:text-[#0E4D1B]">
                          {item.title}
                        </h3>
                      </div>

                      <div className="mt-1.5 h-[2.5px] w-7 rounded-full bg-[#F0A818] transition-all duration-300 group-hover:w-11" />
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
                href="/quality-certification#specifications"
                className="group/btn inline-flex w-fit items-center gap-2 rounded-lg bg-[#0E4D1B] px-4 py-2.5 text-[10.5px] font-extrabold tracking-[0.05em] text-white uppercase shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0A3A14] hover:shadow-md active:scale-[0.98]"
              >
                <span>VIEW PRODUCT SPECIFICATIONS</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#F4B41A] transition-transform duration-200 group-hover/btn:translate-x-1" />
              </Link>

              <div className="flex flex-wrap items-center gap-3 sm:gap-0 sm:divide-x sm:divide-[#DDD5C4]">
                {bottomTrustItems.map((trust, idx) => {
                  const Icon = trust.icon;
                  return (
                    <div
                      key={trust.label}
                      className={`group/tr flex items-center gap-1.5 text-left ${
                        idx > 0 ? "sm:pl-3" : ""
                      } ${idx < bottomTrustItems.length - 1 ? "sm:pr-3" : ""}`}
                    >
                      <Icon
                        strokeWidth={2}
                        className="h-4 w-4 shrink-0 text-[#0E4D1B] transition-transform duration-200 group-hover/tr:scale-110"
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
          <div
            style={{ animationDelay: mounted ? "120ms" : "0ms" }}
            className="quality-frame-anim lg:col-span-5"
          >
            <div className="group/img overflow-hidden rounded-2xl border border-[#DFD5BE] bg-white p-2.5 shadow-[0_10px_28px_rgba(10,41,18,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D9A136] hover:shadow-[0_16px_32px_rgba(10,41,18,0.12)]">
              <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#EFECE4]">
                {!imageError ? (
                  <Image
                    src={EXPORT_IMAGE}
                    alt="Indus Dates packaging range from 500g to 50kg dried dates"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    loading="lazy"
                    decoding="async"
                    onError={() => setImageError(true)}
                    className="object-contain object-center transition-transform duration-500 ease-out group-hover/img:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#FAF6EE] text-[#0E4D1B]/55">
                    <Package className="h-10 w-10" strokeWidth={1.7} />
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover/img:translate-x-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}