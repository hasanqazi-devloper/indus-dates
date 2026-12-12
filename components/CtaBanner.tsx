"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

const CTA_DESKTOP_IMAGE = "/cta.jpeg";
const CTA_MOBILE_IMAGE = "/cta-mobile.jpeg";

export default function ExportCtaBanner() {
  return (
    <section
      id="export-cta"
      className="w-full overflow-x-hidden bg-[#FBF9F5] py-5 sm:py-8 lg:py-9"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-xl sm:rounded-2xl border border-[#1E3A24] bg-[#07180C] lg:relative lg:min-h-[186px] lg:flex lg:items-center">
          {/* MOBILE (< lg): Dedicated Mobile Image + Compact Content */}
          <div className="block lg:hidden">
            <div className="relative h-28 sm:h-36 w-full overflow-hidden bg-[#0E2416]">
              <img
                src={CTA_MOBILE_IMAGE}
                alt="Global container ship export mobile banner"
                className="h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-7 bg-gradient-to-t from-[#07180C] to-transparent"
              />
            </div>

            <div className="bg-[#07180C] px-3.5 pt-1.5 pb-3.5 space-y-1.5 text-left">
              <div className="flex items-center gap-1.5">
               
              </div>

              <h2 className="font-serif text-[18px] sm:text-[22px] font-bold tracking-[-0.02em] text-white leading-[1.15]">
                Ready to source export-grade dates for your market?
              </h2>

              <p className="text-[10.5px] sm:text-[11.5px] leading-[1.38] text-[#DCE6DF]">
                Grade sheets, custom private-label packs, and reliable export
                shipments worldwide.
              </p>

              <div className="pt-1">
                <Link
                  href="/contact#quote"
                  className="group inline-flex items-center gap-1.5 rounded-[6px] bg-[#D6A637] px-3.5 py-1.5 text-[10.5px] font-extrabold text-[#0B190E] transition hover:brightness-105"
                >
                  <span>Request Export Quote</span>
                  <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* DESKTOP (>= lg): Clear Image + Left Text & Button Below Text */}
          <img
            src={CTA_DESKTOP_IMAGE}
            alt="Global container ship export banner"
            className="hidden lg:block lg:absolute lg:inset-0 lg:h-full lg:w-full lg:object-cover lg:object-center"
          />

          <div
            aria-hidden="true"
            className="hidden lg:block lg:absolute lg:inset-0 lg:bg-gradient-to-r lg:from-[#07180C]/88 lg:via-[#07180C]/52 lg:to-transparent"
          />

          <div className="hidden lg:flex lg:relative lg:z-10 lg:w-full lg:items-center lg:px-8 lg:py-5">
            <div className="max-w-2xl space-y-1.5 text-left">
              <div className="flex items-center gap-2">
                <span className="h-[1.5px] w-4 bg-[#8CC63F]" />
                <span className="text-[10.5px] font-extrabold tracking-[0.16em] text-[#A8D96C] uppercase">
                  GLOBAL EXPORT PARTNERSHIP
                </span>
              </div>

              <h2 className="font-serif text-[27px] xl:text-[30px] font-bold tracking-[-0.02em] text-white leading-[1.15]">
                Ready to source export-grade dates for your market?
              </h2>

              <p className="max-w-xl text-[12px] leading-[1.48] text-[#E8F0EB]">
                Connect with our export team for grade sheets, custom
                private-label packaging, and dependable container shipments
                worldwide.
              </p>

              <div className="pt-1.5">
                <Link
                  href="/contact#quote"
                  className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-[11px] font-extrabold tracking-[0.04em] text-[#0E4619] uppercase transition hover:bg-[#F3EFE6]"
                >
                  <span>REQUEST EXPORT QUOTE</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}