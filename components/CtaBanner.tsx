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

const CTA_DESKTOP_IMAGE = "/cta.jpeg";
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
        <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-[#1E4725] bg-[#072E11] shadow-[0_12px_28px_rgba(7,46,17,0.18)]">
          {/* Desktop Container Ship Image */}
          <img
            src={CTA_DESKTOP_IMAGE}
            alt="Global container ship export banner"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
            className="hidden lg:block absolute inset-0 h-full w-full object-cover object-right scale-[1.08] origin-bottom-right select-none"
          />

          {/* Mobile Subtle Background Image */}
          <img
            src={CTA_MOBILE_IMAGE}
            alt="Global container ship export mobile banner"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
            className="block lg:hidden absolute inset-0 h-full w-full object-cover object-center opacity-25 scale-105 select-none"
          />

          {/* Left-to-Right Forest Green Gradient Overlay */}
          <div
            aria-hidden="true"
            style={{
              background:
                "linear-gradient(90deg, #062C0F 0%, #0A4016 42%, rgba(10,64,22,0.88) 56%, rgba(10,64,22,0.18) 72%, rgba(10,64,22,0.0) 100%)",
            }}
            className="pointer-events-none absolute inset-0 z-0"
          />

          {/* Banner Content */}
          <div className="relative z-10 px-4 py-5 sm:px-7 sm:py-6 lg:px-9 lg:py-7">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-start lg:gap-7 xl:gap-9">
              {/* Left: Eyebrow + Headline + Subtitle */}
              <div className="max-w-[430px] text-left shrink-0">
                <div className="flex items-center gap-2">
                  <span className="h-[2.5px] w-4 rounded-full bg-[#E11D2A]" />
                  <span className="text-[10px] sm:text-[11px] font-extrabold tracking-[0.14em] text-white/95 uppercase">
                    LET&apos;S DO BUSINESS TOGETHER
                  </span>
                </div>

                <h2 className="mt-1.5 text-[23px] sm:text-[30px] xl:text-[34px] font-extrabold tracking-[-0.025em] leading-[1.12] text-white">
                  Source Premium Pakistani Dates
                  <br />
                  for <span className="text-[#F5D227]">Global Markets</span>
                </h2>

                <p className="mt-1.5 text-[11.5px] sm:text-[12.5px] font-medium text-[#E5EFE7]">
                  Trusted by Importers, Distributors and Retail Brands
                  Worldwide.
                </p>
              </div>

              {/* Vertical Divider Near Heading */}
              <div className="hidden lg:block h-24 w-[1px] bg-white/25 shrink-0" />

              {/* Buttons Shifted Further Left Beside Divider */}
              <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-start gap-2.5 shrink-0">
                <Link
                  href="/contact#quote"
                  className="group inline-flex items-center justify-between gap-3 rounded-lg border border-[#FF6B74]/70 bg-gradient-to-r from-[#E11D2A] to-[#B9121D] px-4 py-2.5 text-white shadow-md transition hover:brightness-105 min-w-[205px] sm:min-w-[210px]"
                >
                  <span className="inline-flex items-center gap-2 text-[11px] sm:text-[11.5px] font-extrabold tracking-[0.04em] uppercase">
                    <Send className="h-3.5 w-3.5 text-white shrink-0" />
                    <span>REQUEST A QUOTE</span>
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-white transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>

                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-between gap-3 rounded-lg border border-white/40 bg-[#083814]/90 px-4 py-2.5 text-white transition hover:border-[#F5D227]/70 hover:bg-[#0B471A] min-w-[205px] sm:min-w-[210px]"
                >
                  <span className="inline-flex items-center gap-2 text-[11px] sm:text-[11.5px] font-extrabold tracking-[0.04em] uppercase">
                    <PhoneCall className="h-3.5 w-3.5 text-[#86EFAC] shrink-0" />
                    <span>CONTACT SALES</span>
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-white transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>

            {/* Bottom 4-Item Yellow Icon Strip */}
            <div className="mt-5 max-w-3xl rounded-xl border border-white/20 bg-[#06280E]/80 px-3 py-2.5 sm:px-4 backdrop-blur-[2px]">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-0 sm:divide-x sm:divide-white/20">
                {highlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center justify-start sm:justify-center gap-2 px-2 text-left"
                    >
                      <Icon
                        strokeWidth={1.9}
                        className="h-6 w-6 shrink-0 text-[#F5D227]"
                      />
                      <span className="text-[11px] font-bold leading-[1.2] text-white">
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