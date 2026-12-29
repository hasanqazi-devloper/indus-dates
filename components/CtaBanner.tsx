"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Send,
  PhoneCall,
  ArrowRight,
  Gem,
  Package,
  Ship,
  Headphones,
} from "lucide-react";

const CTA_DESKTOP_IMAGE = "/cta-banner.jpg";
const CTA_MOBILE_IMAGE = "/cta-mobile.jpg";

const highlights = [
  { icon: Gem, label: "Export Quality" },
  { icon: Package, label: "Private Label (OEM)" },
  { icon: Ship, label: "Worldwide Shipping" },
  { icon: Headphones, label: "Dedicated Export Support" },
];

export default function ExportCtaBanner() {
  const [mounted, setMounted] = useState(false);
  const [desktopImgError, setDesktopImgError] = useState(false);
  const [mobileImgError, setMobileImgError] = useState(false);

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
      id="export-cta"
      className="w-full overflow-x-clip bg-[#FBF9F5] py-5 sm:py-8 lg:py-9 font-sans"
    >
      <style jsx>{`
        @keyframes ctaBannerEnter {
          0% {
            opacity: 0;
            transform: translate3d(0, 16px, 0) scale(0.99);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }
        @keyframes ctaHighlightEnter {
          0% {
            opacity: 0;
            transform: translate3d(0, 8px, 0);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }
        .cta-banner-anim {
          animation: ctaBannerEnter 0.58s cubic-bezier(0.22, 1, 0.36, 1) both;
          will-change: transform, opacity;
        }
        .cta-highlight-anim {
          animation: ctaHighlightEnter 0.45s cubic-bezier(0.22, 1, 0.36, 1)
            both;
        }
        @media (prefers-reduced-motion: reduce) {
          .cta-banner-anim,
          .cta-highlight-anim {
            opacity: 1 !important;
            transform: none !important;
            animation: none !important;
            will-change: auto;
          }
        }
      `}</style>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="cta-banner-anim group/banner relative overflow-hidden rounded-2xl border border-[#1E4725] bg-[#072E11] shadow-[0_12px_28px_rgba(7,46,17,0.18)] transition-shadow duration-300 hover:shadow-[0_18px_36px_rgba(7,46,17,0.25)] sm:rounded-3xl">
          {/* Desktop Container Ship Image Shifted Right */}
          {!desktopImgError && (
            <div className="pointer-events-none hidden h-full w-[58%] select-none lg:block lg:w-[60%] xl:w-[62%] lg:absolute lg:top-0 lg:right-0">
              <Image
                src={CTA_DESKTOP_IMAGE}
                alt="Global container ship export banner"
                fill
                sizes="(max-width: 1279px) 60vw, 62vw"
                loading="lazy"
                decoding="async"
                onError={() => setDesktopImgError(true)}
                className="object-cover object-[85%_center] transition-transform duration-700 ease-out group-hover/banner:scale-[1.03]"
              />
            </div>
          )}

          {/* Mobile Subtle Background Image */}
          {!mobileImgError && (
            <div className="pointer-events-none absolute inset-0 block h-full w-full scale-105 select-none opacity-25 lg:hidden">
              <Image
                src={CTA_MOBILE_IMAGE}
                alt="Global container ship export mobile banner"
                fill
                sizes="100vw"
                loading="lazy"
                decoding="async"
                onError={() => setMobileImgError(true)}
                className="object-cover object-center"
              />
            </div>
          )}

          {/* Left-to-Right Forest Green Gradient Overlay */}
          <div
            aria-hidden="true"
            style={{
              background:
                "linear-gradient(90deg, #062C0F 0%, #0A4016 42%, rgba(10,64,22,0.85) 54%, rgba(10,64,22,0.12) 68%, rgba(10,64,22,0.0) 100%)",
            }}
            className="pointer-events-none absolute inset-0 z-0"
          />

          {/* Subtle Gloss Sweep Across Banner on Hover */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-1000 ease-out group-hover/banner:translate-x-full"
          />

          {/* Banner Content */}
          <div className="relative z-10 px-4 py-5 sm:px-7 sm:py-6 lg:px-9 lg:py-7">
            {/* Shrink-Wrapped Container: Trust Bar Ends at Exact Right Edge of Buttons */}
            <div className="w-full lg:w-fit max-w-full space-y-4">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-5">
                {/* Left: Eyebrow + Headline + Subtitle */}
                <div className="max-w-[420px] text-left">
                  <div className="flex items-center gap-2">
                    <span className="h-[2.5px] w-4 rounded-full bg-[#E11D2A] transition-all duration-300 group-hover/banner:w-6" />
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-white/95 sm:text-[11px]">
                      LET&apos;S DO BUSINESS TOGETHER
                    </span>
                  </div>

                  <h2 className="mt-1.5 text-[23px] font-extrabold leading-[1.12] tracking-[-0.025em] text-white sm:text-[29px] xl:text-[32px]">
                    Source Premium Pakistani Dates
                    <br />
                    for <span className="text-[#F5D227]">Global Markets</span>
                  </h2>

                  <p className="mt-1.5 text-[11.5px] font-medium text-[#E5EFE7] sm:text-[12.5px]">
                    Trusted by Importers, Distributors and Retail Brands
                    Worldwide.
                  </p>
                </div>

                {/* Vertical Divider Right Next to Heading */}
                <div className="hidden h-24 w-[1px] shrink-0 bg-white/25 lg:block" />

                {/* Action Buttons Directly Beside Heading */}
                <div className="flex shrink-0 flex-col items-stretch gap-2.5 sm:flex-row sm:items-center lg:flex-col lg:items-stretch">
                  <Link
                    href="/contact-us#quote-form"
                    className="group inline-flex min-w-[205px] items-center justify-between gap-3 rounded-lg border border-[#FF6B74]/70 bg-gradient-to-r from-[#E11D2A] to-[#B9121D] px-4 py-2.5 text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-lg active:scale-[0.98]"
                  >
                    <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.04em] sm:text-[11.5px]">
                      <Send className="h-3.5 w-3.5 shrink-0 text-white transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      <span>REQUEST A QUOTE</span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-white transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>

                  <Link
                    href="/contact-us"
                    className="group inline-flex min-w-[205px] items-center justify-between gap-3 rounded-lg border border-white/40 bg-[#083814]/90 px-4 py-2.5 text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F5D227]/70 hover:bg-[#0B471A] active:scale-[0.98]"
                  >
                    <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.04em] sm:text-[11.5px]">
                      <PhoneCall className="h-3.5 w-3.5 shrink-0 text-[#86EFAC] transition-transform duration-200 group-hover:rotate-12" />
                      <span>CONTACT SALES</span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-white transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              {/* Bottom 4-Item Tight Trust Strip */}
            <div className="mt-3 w-full max-w-full rounded-lg border border-white/20 bg-[#06280E]/85 px-2.5 py-2 backdrop-blur-[2px] transition-colors duration-200 group-hover/banner:border-white/30 sm:w-fit sm:py-1.5">
                <div className="grid grid-cols-1 gap-1.5 divide-y divide-white/15 xs:grid-cols-2 xs:gap-x-3 xs:gap-y-2 xs:divide-y-0 sm:flex sm:items-center sm:gap-0 sm:divide-x sm:divide-white/20">
                  {highlights.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.label}
                        style={{
                          animationDelay: mounted ? `${idx * 70}ms` : "0ms",
                        }}
                        className={`cta-highlight-anim group/item flex min-w-0 items-center gap-2 text-left ${
                          idx > 0 ? "pt-1.5 xs:pt-0" : ""
                        } ${
                          idx === 0
                            ? "sm:pr-2.5 sm:pt-0"
                            : idx === highlights.length - 1
                              ? "sm:pl-2.5 sm:pt-0"
                              : "sm:px-2.5 sm:pt-0"
                        }`}
                      >
                        <Icon
                          strokeWidth={2}
                          className="h-4 w-4 shrink-0 text-[#F5D227] transition-transform duration-200 group-hover/item:scale-110 sm:h-5 sm:w-5"
                        />
                        <span className="text-[11px] font-bold leading-snug text-white sm:whitespace-nowrap sm:text-[12px] sm:leading-none">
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
      </div>
    </section>
  );
}