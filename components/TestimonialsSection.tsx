"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Star,
  Handshake,
  Award,
  Truck,
  ShieldCheck,
  Users,
  Globe,
  type LucideIcon,
} from "lucide-react";
import { US, AE, JP, SA, GB, CA, MY, DE } from "country-flag-icons/react/3x2";

const TESTIMONIALS_FOLDER = "/testimonials";

type FlagCode = "US" | "AE" | "JP" | "EU" | "SA" | "GB" | "CA" | "MY" | "DE";

interface TestimonialItem {
  id: string;
  name: string;
  company: string;
  country: string;
  flagCode: FlagCode;
  photoFile: string;
  fallbackPhotoFile?: string;
  quote: string;
}

function getTestimonialImageSrc(fileName: string): string {
  return `${TESTIMONIALS_FOLDER}/${encodeURIComponent(fileName)}`;
}

const testimonials: TestimonialItem[] = [
  {
    id: "mark-masten",
    name: "Mark Masten",
    company: "Desert Valley Dates",
    country: "USA",
    flagCode: "US",
    photoFile: "Mark Masten.jpeg",
    fallbackPhotoFile: "Mark Masten.jpeg",
    quote:
      "Excellent quality Aseel dates with consistent size and taste. The team is professional and delivers on time.",
  },
  {
    id: "khalid",
    name: "Khalid Al Mansoori",
    company: "Al Noor Trading LLC",
    country: "UAE",
    flagCode: "AE",
    photoFile: "Khalid Al Mansoori.jpeg",
    quote:
      "We have been importing Pakistani dates for our retail chain in the UAE. The quality, packaging and service are outstanding.",
  },
  {
    id: "hiroshi",
    name: "Hiroshi Tanaka",
    company: "Tanaka Foods Co., Ltd.",
    country: "Japan",
    flagCode: "JP",
    photoFile: "Hriosha Tanaka.jpeg",
    fallbackPhotoFile: "Hriosha Tanaka.jpeg",
    quote:
      "High quality dates with great shelf life and packaging. Indus Dates is a reliable and long-term supplier for our company.",
  },
  {
    id: "thomas",
    name: "Thomas Becker",
    company: "Euro Food Import GmbH",
    country: "Germany",
    flagCode: "DE",
    photoFile: "Thomas Becker.jpeg",
    quote:
      "The dates quality is exceptional and meets our European food safety standards. A very dependable export partner from Pakistan.",
  },
  {
    id: "tariq",
    name: "Tariq Al Harbi",
    company: "Gulf Harvest Provisions",
    country: "Saudi Arabia",
    flagCode: "SA",
    photoFile: "Tariq Al Harbi.jpeg",
    quote:
      "Smooth export documentation, clean grading, and dependable container schedules across every seasonal order.",
  },
  {
    id: "liam",
    name: "Liam O'Connor",
    company: "Atlantic Pantry Imports",
    country: "United Kingdom",
    flagCode: "GB",
    photoFile: "Liam O'Connor.jpeg",
    quote:
      "Private-label and bulk carton standards match retail expectations cleanly, with responsive communication from quote to delivery.",
  },
  {
    id: "david",
    name: "David Chen",
    company: "Maple Leaf Fine Foods Inc.",
    country: "Canada",
    flagCode: "CA",
    photoFile: "David Chen.jpeg",
    quote:
      "Date paste and diced Aseel batches arrive uniform and fresh for our bakery line. Consistent supply every single quarter.",
  },
  {
    id: "farah",
    name: "Farah Rahman",
    company: "Nusantara Dates & Spice Sdn. Bhd.",
    country: "Malaysia",
    flagCode: "MY",
    photoFile: "Farah Rahman.jpeg",
    quote:
      "Strong seasonal readiness ahead of peak demand, clear grading specs, and reliable shipment coordination from start to finish.",
  },
];

const trustStrip: { icon: LucideIcon; line1: string; line2: string }[] = [
  { icon: Handshake, line1: "Trusted by", line2: "Global Buyers" },
  { icon: Award, line1: "Consistent", line2: "Quality" },
  { icon: Truck, line1: "On-Time", line2: "Shipments" },
  { icon: ShieldCheck, line1: "Reliable", line2: "Export Partner" },
  { icon: Users, line1: "Long-Term", line2: "Business Relationships" },
];

function CountryFlagBadge({
  code,
  country,
}: {
  code: FlagCode;
  country: string;
}) {
  const renderFlag = () => {
    switch (code) {
      case "US":
        return (
          <US
            title="USA"
            className="h-3.5 w-5 rounded-[2px] object-cover shadow-2xs"
          />
        );
      case "AE":
        return (
          <AE
            title="UAE"
            className="h-3.5 w-5 rounded-[2px] object-cover shadow-2xs"
          />
        );
      case "JP":
        return (
          <JP
            title="Japan"
            className="h-3.5 w-5 rounded-[2px] object-cover shadow-2xs"
          />
        );
      case "SA":
        return (
          <SA
            title="Saudi Arabia"
            className="h-3.5 w-5 rounded-[2px] object-cover shadow-2xs"
          />
        );
      case "GB":
        return (
          <GB
            title="United Kingdom"
            className="h-3.5 w-5 rounded-[2px] object-cover shadow-2xs"
          />
        );
      case "CA":
        return (
          <CA
            title="Canada"
            className="h-3.5 w-5 rounded-[2px] object-cover shadow-2xs"
          />
        );
      case "MY":
        return (
          <MY
            title="Malaysia"
            className="h-3.5 w-5 rounded-[2px] object-cover shadow-2xs"
          />
        );
      case "DE":
        return (
          <DE
            title="Germany"
            className="h-3.5 w-5 rounded-[2px] object-cover shadow-2xs"
          />
        );
      case "EU":
      default:
        return (
          <span className="inline-flex h-3.5 w-5 items-center justify-center rounded-[2px] bg-[#003399] text-[#FFCC00] shadow-2xs">
            <Globe className="h-2.5 w-2.5" />
          </span>
        );
    }
  };

  return (
    <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#EFE9DA] px-3 py-0.5 transition-colors duration-200 group-hover/card:bg-[#E7DEC7]">
      {renderFlag()}
      <span className="text-[10.5px] font-extrabold text-[#111814]">
        {country}
      </span>
    </div>
  );
}

function BuyerPhoto({ item }: { item: TestimonialItem }) {
  const [stage, setStage] = useState<"primary" | "fallback" | "missing">(
    "primary"
  );

  const src =
    stage === "fallback" && item.fallbackPhotoFile
      ? getTestimonialImageSrc(item.fallbackPhotoFile)
      : getTestimonialImageSrc(item.photoFile);

  const handleError = () => {
    if (stage === "primary" && item.fallbackPhotoFile) {
      setStage("fallback");
    } else {
      setStage("missing");
    }
  };

  if (stage === "missing") {
    return <span>Photo</span>;
  }

  return (
    <Image
      src={src}
      alt={item.name}
      fill
      sizes="96px"
      loading="lazy"
      decoding="async"
      onError={handleError}
      className="object-cover object-top transition-transform duration-500 ease-out group-hover/card:scale-105"
    />
  );
}

export default function TestimonialsSection() {
  const [mounted, setMounted] = useState(false);
  const loopItems = [...testimonials, ...testimonials];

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
      id="testimonials"
      className="w-full overflow-x-clip bg-[#FBF9F5] border-y border-[#EAE4D7] py-8 sm:py-11 font-sans"
    >
      <style jsx>{`
        @keyframes testimonialMarquee {
          0% {
            transform: translate3d(0%, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        @keyframes testimonialCardEnter {
          0% {
            opacity: 0;
            transform: translate3d(0, 14px, 0) scale(0.985);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }
        .testimonial-marquee-track {
          display: flex;
          width: max-content;
          animation: testimonialMarquee 36s linear infinite;
          will-change: transform;
        }
        .testimonial-marquee-wrapper:hover .testimonial-marquee-track {
          animation-play-state: paused;
        }
        .testimonial-card-anim {
          animation: testimonialCardEnter 0.5s cubic-bezier(0.22, 1, 0.36, 1)
            both;
          will-change: transform, opacity;
        }
        @media (prefers-reduced-motion: reduce) {
          .testimonial-marquee-track {
            animation: none !important;
            will-change: auto;
          }
          .testimonial-card-anim {
            opacity: 1 !important;
            transform: none !important;
            animation: none !important;
            will-change: auto;
          }
        }
      `}</style>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-[2px] w-10 sm:w-14 rounded-full bg-[#D9A136]" />
            <span className="text-[11px] sm:text-[12px] font-extrabold tracking-[0.18em] text-[#111814] uppercase">
              BUYER TESTIMONIALS
            </span>
            <span className="h-[2px] w-10 sm:w-14 rounded-full bg-[#D9A136]" />
          </div>

          <h2 className="mt-1 font-sans text-[28px] sm:text-[40px] font-extrabold tracking-[-0.025em] leading-[1.12]">
            <span className="text-[#0E4D1B]">What Our Buyers </span>
            <span className="text-[#8F3D19]">Say</span>
          </h2>

          <p className="mx-auto mt-1.5 max-w-2xl text-[12px] sm:text-[13.5px] font-medium text-[#2B352E]">
            Trusted by importers, distributors and retail brands across the world
            for our premium quality Pakistani dates, reliable supply and
            professional service.
          </p>
        </div>

        {/* Continuous Marquee Track (Pauses on Hover) */}
        <div className="testimonial-marquee-wrapper relative mt-7 overflow-hidden py-1">
          <div className="testimonial-marquee-track">
            {loopItems.map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                style={{
                  animationDelay: mounted ? `${(idx % 6) * 60}ms` : "0ms",
                }}
                className="testimonial-card-anim w-[295px] sm:w-[305px] shrink-0 px-2"
              >
                <article className="group/card relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#EAE2D0] bg-[#FAF6EE] p-3.5 shadow-[0_4px_14px_rgba(16,42,23,0.04)] text-left transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#D9A136] hover:bg-white hover:shadow-[0_14px_28px_rgba(16,42,23,0.1)]">
                  {/* Top Gold Accent Bar on Hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2.5px] origin-left scale-x-0 bg-gradient-to-r from-[#0E4D1B] via-[#D9A136] to-[#8F3D19] transition-transform duration-300 group-hover/card:scale-x-100"
                  />

                  {/* Subtle Gloss Sweep on Hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover/card:translate-x-full"
                  />

                  <div className="flex items-start gap-3">
                    <div className="relative flex h-28 sm:h-32 w-20 sm:w-22 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#E2D8C3] bg-[#EFE9DA] text-[10px] font-bold text-[#5A675E]">
                      <BuyerPhoto item={item} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-0.5 text-[#E5A923]">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className="h-3.5 w-3.5 fill-[#E5A923] text-[#E5A923] transition-transform duration-200 group-hover/card:scale-110"
                          />
                        ))}
                      </div>

                      <p className="mt-1.5 text-[11px] sm:text-[11.5px] font-medium leading-[1.38] text-[#1D2620]">
                        <span className="mr-1 font-serif text-[14px] font-black text-[#111814]">
                          “
                        </span>
                        {item.quote}
                        <span className="ml-1 inline-block font-serif text-[14px] font-black text-[#111814]">
                          ”
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 pt-2 border-t border-[#EFE8D8]">
                    <h3 className="text-[13px] sm:text-[13.5px] font-extrabold leading-tight text-[#111814] transition-colors duration-200 group-hover/card:text-[#0E4D1B]">
                      {item.name}
                    </h3>
                    <p className="mt-0.5 text-[10.5px] font-medium text-[#46534A] truncate">
                      {item.company}
                    </p>

                    <CountryFlagBadge
                      code={item.flagCode}
                      country={item.country}
                    />
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom 5-Item Trust Bar */}
        <div className="mt-6 rounded-xl border border-[#EAE2D0] bg-[#F2EDE1] px-4 py-3">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-[#DDD5C4]">
            {trustStrip.map((trust) => {
              const Icon = trust.icon;
              return (
                <div
                  key={trust.line1 + trust.line2}
                  className="group/tr flex items-center justify-center gap-2.5 px-2 text-left transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <Icon
                    strokeWidth={1.9}
                    className="h-6 w-6 shrink-0 text-[#0E4D1B] transition-transform duration-200 group-hover/tr:scale-110 group-hover/tr:text-[#8F3D19]"
                  />
                  <span className="text-[11px] font-extrabold leading-[1.18] text-[#111814]">
                    {trust.line1}
                    <br />
                    {trust.line2}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}