"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const PRODUCTS_FOLDER = "/products";

interface FlagData {
  src: string;
  alt: string;
}

interface CategoryItem {
  title: string;
  description: string;
  href: string;
  image: string;
  flag?: FlagData;
}

function getProductImageSrc(fileName: string): string {
  return `${PRODUCTS_FOLDER}/${encodeURIComponent(fileName)}`;
}

const categories: CategoryItem[] = [
  {
    title: "PAKISTANI DATES",
    description:
      "Aseel, Begum Jungi, Turbat Mix and Organic Dates from Pakistan.",
    href: "/fresh-table-dates",
    image: getProductImageSrc("Pakistani Dates.jpeg"),
    flag: {
      src: "https://flagcdn.com/w80/pk.png",
      alt: "Pakistan Flag",
    },
  },
  {
    title: "SAUDI DATES",
    description: "Premium varieties including Sukri, Medjool, Amber and Ajwa.",
    href: "/ajwa",
    image: getProductImageSrc("Saudi Dates.jpeg"),
    flag: {
      src: "https://flagcdn.com/w80/sa.png",
      alt: "Saudi Arabia Flag",
    },
  },
  {
    title: "IRANI DATES",
    description:
      "Popular Iranian varieties such as Mazafati, Zahedi and Rabbi.",
    href: "/mazafati",
    image: getProductImageSrc("Irani Dates.jpeg"),
    flag: {
      src: "https://flagcdn.com/w80/ir.png",
      alt: "Iran Flag",
    },
  },
  {
    title: "DATE PRODUCTS",
    description:
      "Value-added date products like paste, diced, sliced, powder and syrup.",
    href: "/date-paste",
    image: getProductImageSrc("Date Products.jpeg"),
  },
  {
    title: "DRIED CHUHARA",
    description:
      "Naturally dried dates (Brown & Yellow) with long shelf life and high nutrition.",
    href: "/dry-dates-brown-chuhara",
    image: getProductImageSrc("Dried Dates.jpeg"),
  },
];

export default function DateCategories() {
  const gridRef = useRef<HTMLDivElement | null>(null);
  const [cardsVisible, setCardsVisible] = useState(false);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      setCardsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setCardsVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -30px 0px",
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="categories"
      className="relative w-full overflow-x-clip bg-[#FBF9F5] pt-0 pb-7 sm:pb-9"
    >
      <style jsx>{`
        @keyframes categoryScrollReveal {
          0% {
            opacity: 0;
            transform: translate3d(0, 26px, 0) scale(0.965);
          }
          65% {
            opacity: 1;
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }
        .category-card-hidden {
          opacity: 0;
          transform: translate3d(0, 26px, 0) scale(0.965);
        }
        .category-card-reveal {
          animation: categoryScrollReveal 0.65s cubic-bezier(0.22, 1, 0.36, 1)
            both;
          will-change: transform, opacity;
        }
        @media (prefers-reduced-motion: reduce) {
          .category-card-hidden,
          .category-card-reveal {
            opacity: 1 !important;
            transform: none !important;
            animation: none !important;
          }
        }
      `}</style>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Row: Left-Aligned Heading + Right Global Map & Tagline */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          {/* Left Side Heading */}
          <div className="text-left pt-1">
            <div className="flex items-center gap-2">
              <span className="h-[3px] w-7 rounded-full bg-[#E5A93B]" />
              <span className="text-[11px] font-extrabold tracking-[0.08em] text-[#175C23] uppercase">
                OUR CORE PRODUCTS
              </span>
            </div>

            <h2 className="mt-0.5 text-[28px] sm:text-[36px] font-extrabold tracking-[-0.02em] leading-[1.12]">
              <span className="text-[#175C23]">Our Date </span>
              <span className="text-[#9A4E1A]">Categories</span>
            </h2>

            <p className="mt-1 text-xs sm:text-[14px] font-medium text-[#222B25]">
              A complete range of premium dates and date products for global
              markets.
            </p>
          </div>

          {/* Right Side: Map (Same Size) + Vertical Brown Accent + Label */}
          <div className="hidden md:flex items-center gap-4 shrink-0">
            <div className="relative h-40 w-64 overflow-hidden">
              <Image
                src="/footer-map.png"
                alt="Global export map from Pakistan"
                fill
                sizes="256px"
                loading="lazy"
                decoding="async"
                className="object-contain transition-transform duration-300 ease-out hover:scale-[1.03] [backface-visibility:hidden] will-change-transform"
              />
            </div>

            <div className="flex items-center gap-2.5 border-l-2 border-[#9A4E1A] pl-3 py-0.5 text-left">
              <div className="text-[11px] font-extrabold leading-[1.25] tracking-[0.04em] text-[#1E4627] uppercase">
                <span className="block">QUALITY DATES</span>
                <span className="block">GLOBAL MARKETS</span>
              </div>
            </div>
          </div>
        </div>

        {/* 5-Card Categories Grid — Reveals on Scroll into View */}
        <div
          ref={gridRef}
          className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5"
        >
          {categories.map((cat, idx) => (
            <div
              key={cat.title}
              style={{
                animationDelay: cardsVisible ? `${idx * 90}ms` : "0ms",
              }}
              className={`${
                cardsVisible ? "category-card-reveal" : "category-card-hidden"
              } group relative flex flex-col justify-between overflow-hidden rounded-[20px] border border-[#EAE4D7] bg-white shadow-[0_6px_18px_rgba(16,42,23,0.06)] transition-all duration-300 ease-out hover:-translate-y-2 hover:border-[#D9A136] hover:shadow-[0_18px_34px_rgba(23,92,35,0.14)]`}
            >
              {/* Top Gradient Accent Bar */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#175C23] via-[#E5A93B] to-[#9A4E1A] transition-transform duration-300 ease-out group-hover:scale-x-100"
              />

              {/* Soft Ambient Corner Glow on Hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#E5A93B]/0 blur-xl transition-all duration-500 group-hover:bg-[#E5A93B]/20"
              />

              <div>
                {/* Top Photo with Smooth Bottom Arch + Light Sheen */}
                <div className="relative h-40 sm:h-38 lg:h-36 xl:h-40 w-full overflow-hidden rounded-b-[26px] bg-[#EFECE4] shadow-[0_3px_10px_rgba(0,0,0,0.06)]">
                  <Image
                    src={cat.image}
                    alt={cat.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                    loading="lazy"
                    decoding="async"
                    className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-110"
                  />

                  {/* Subtle Gloss Sweep on Hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                  />

                  {/* Country Flag with Pop + Slight Tilt */}
                  {cat.flag && (
                    <span className="absolute left-3 top-3 z-10 overflow-hidden rounded-[4px] bg-white shadow-md ring-1 ring-black/15 transition-all duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-110 group-hover:-rotate-3">
                      <Image
                        src={cat.flag.src}
                        alt={cat.flag.alt}
                        width={32}
                        height={22}
                        loading="lazy"
                        decoding="async"
                        unoptimized
                        className="h-[22px] w-[32px] object-cover block"
                      />
                    </span>
                  )}
                </div>

                {/* Card Text Body */}
                <div className="px-4 pt-4 pb-2 text-center">
                  <h3 className="text-[13.5px] xl:text-[14px] font-extrabold tracking-[0.02em] text-[#175C23] uppercase transition-colors duration-200 group-hover:text-[#9A4E1A]">
                    {cat.title}
                  </h3>

                  {/* Expanding Gold Accent Line */}
                  <div className="mx-auto mt-1.5 h-[2.5px] w-7 rounded-full bg-[#E5A93B] transition-all duration-300 ease-out group-hover:w-14 group-hover:bg-gradient-to-r group-hover:from-[#175C23] group-hover:via-[#E5A93B] group-hover:to-[#9A4E1A]" />

                  <p className="mt-2.5 text-[11.5px] leading-[1.45] text-[#2B352E] transition-colors duration-200 group-hover:text-[#141C17] min-h-[48px]">
                    {cat.description}
                  </p>
                </div>
              </div>

              {/* Bottom Rounded Green CTA Button */}
              <div className="px-4 pb-4 pt-1 text-center">
                <Link
                  href={cat.href}
                  className="group/btn relative inline-flex w-full max-w-[165px] items-center justify-center gap-1.5 overflow-hidden rounded-[9px] bg-[#175C23] px-3.5 py-2 text-[10.5px] font-extrabold tracking-[0.05em] text-white uppercase shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#11461A] hover:shadow-md active:scale-[0.97]"
                >
                  <span>VIEW PRODUCTS</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#F4B41A] transition-transform duration-200 ease-out group-hover/btn:translate-x-1.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
