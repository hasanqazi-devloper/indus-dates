"use client";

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

const CTA_DESKTOP_IMAGE = "/cta-banner.jpeg";
const CTA_MOBILE_IMAGE = "/cta-mobile.jpeg";

const highlights = [
  { icon: Gem, label: "Export Quality" },
  { icon: Package, label: "Private Label (OEM)" },
  { icon: Ship, label: "Worldwide Shipping" },
  { icon: Headphones, label: "Dedicated Export Support" },
];

export default function ExportCtaBanner() {
  return (
    <section
      id="export-cta"
      className="w-full overflow-x-hidden bg-[#FBF9F5] py-5 sm:py-8 lg:py-9 font-sans"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-[#1E4725] bg-[#072E11] shadow-[0_12px_28px_rgba(7,46,17,0.18)] sm:rounded-3xl">
          {/* Desktop Container Ship Image Shifted Right */}
          <img
            src={CTA_DESKTOP_IMAGE}
            alt="Global container ship export banner"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
            className="hidden h-full w-[58%] select-none object-cover object-[85%_center] lg:block lg:w-[60%] xl:w-[62%] lg:absolute lg:top-0 lg:right-0"
          />

          {/* Mobile Subtle Background Image */}
          <img
            src={CTA_MOBILE_IMAGE}
            alt="Global container ship export mobile banner"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
            className="absolute inset-0 block h-full w-full scale-105 select-none object-cover object-center opacity-25 lg:hidden"
          />

          {/* Left-to-Right Forest Green Gradient Overlay */}
          <div
            aria-hidden="true"
            style={{
              background:
                "linear-gradient(90deg, #062C0F 0%, #0A4016 42%, rgba(10,64,22,0.85) 54%, rgba(10,64,22,0.12) 68%, rgba(10,64,22,0.0) 100%)",
            }}
            className="pointer-events-none absolute inset-0 z-0"
          />

          {/* Banner Content */}
          <div className="relative z-10 px-4 py-5 sm:px-7 sm:py-6 lg:px-9 lg:py-7">
            {/* Shrink-Wrapped Container: Trust Bar Ends at Exact Right Edge of Buttons */}
            <div className="w-full lg:w-fit max-w-full space-y-4">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-5">
                {/* Left: Eyebrow + Headline + Subtitle */}
                <div className="max-w-[420px] text-left">
                  <div className="flex items-center gap-2">
                    <span className="h-[2.5px] w-4 rounded-full bg-[#E11D2A]" />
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
                    href="/contact#quote"
                    className="group inline-flex min-w-[205px] items-center justify-between gap-3 rounded-lg border border-[#FF6B74]/70 bg-gradient-to-r from-[#E11D2A] to-[#B9121D] px-4 py-2.5 text-white shadow-md transition hover:brightness-105"
                  >
                    <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.04em] sm:text-[11.5px]">
                      <Send className="h-3.5 w-3.5 shrink-0 text-white" />
                      <span>REQUEST A QUOTE</span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-white transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>

                  <Link
                    href="/contact"
                    className="group inline-flex min-w-[205px] items-center justify-between gap-3 rounded-lg border border-white/40 bg-[#083814]/90 px-4 py-2.5 text-white transition hover:border-[#F5D227]/70 hover:bg-[#0B471A]"
                  >
                    <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.04em] sm:text-[11.5px]">
                      <PhoneCall className="h-3.5 w-3.5 shrink-0 text-[#86EFAC]" />
                      <span>CONTACT SALES</span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-white transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>

              {/* Bottom 4-Item Tight Trust Strip */}
              <div className="mt-3 w-fit max-w-full rounded-lg border border-white/20 bg-[#06280E]/85 px-2.5 py-1.5 backdrop-blur-[2px]">
                <div className="grid grid-cols-2 gap-x-3 gap-y-2 sm:flex sm:items-center sm:gap-0 sm:divide-x sm:divide-white/20">
                  {highlights.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.label}
                        className={`flex items-center gap-1.5 text-left ${idx === 0
                            ? "sm:pr-2.5"
                            : idx === highlights.length - 1
                              ? "sm:pl-2.5"
                              : "sm:px-2.5"
                          }`}
                      >
                        <Icon
                          strokeWidth={2}
                          className="h-5 w-5 shrink-0 text-[#F5D227]"
                        />
                        <span className="whitespace-nowrap text-[12px] font-bold leading-none text-white">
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