"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

type FlagCode = "PK" | "SA" | "IR";

interface CategoryItem {
  title: string;
  description: string;
  href: string;
  image: string;
  flag?: FlagCode;
}

const categories: CategoryItem[] = [
  {
    title: "PAKISTANI DATES",
    description: "Aseel, Begum Jungi, Turbat Mix & Organic Dates",
    href: "/our-dates#pakistani-dates",
    image: "/pakistani-dates.png",
    flag: "PK",
  },
  {
    title: "SAUDI DATES",
    description: "Sukri, Medjool, Amber and Ajwa",
    href: "/our-dates#saudi-dates",
    image: "/saudi-dates.png",
    flag: "SA",
  },
  {
    title: "IRANI DATES",
    description: "Mazafati, Zahedi and Rabbi",
    href: "/our-dates#irani-dates",
    image: "/irani-dates.png",
    flag: "IR",
  },
  {
    title: "DATE PRODUCTS",
    description: "Date Paste, Diced, Sliced, Powder & Syrup",
    href: "/dates-products",
    image: "/date-products.png",
  },
  {
    title: "DRIED CHUHARA",
    description: "Naturally dried brown and yellow dates",
    href: "/our-dates#dried-chuhara",
    image: "/dry-dates.png",
  },
];

function CountryFlag({ code }: { code: FlagCode }) {
  if (code === "PK") {
    return (
      <svg
        viewBox="0 0 36 24"
        className="h-4.5 w-6.5 rounded-[3px] shadow-xs ring-1 ring-white/40"
        aria-label="Pakistan Flag"
      >
        <rect width="36" height="24" fill="#01411C" />
        <rect width="9" height="24" fill="#FFFFFF" />
        <circle cx="22.5" cy="12" r="6" fill="#FFFFFF" />
        <circle cx="24.2" cy="10.7" r="4.9" fill="#01411C" />
        <polygon
          points="25.5,8.5 26.2,10.5 28.2,10.5 26.6,11.7 27.2,13.6 25.5,12.4 23.8,13.6 24.4,11.7 22.8,10.5 24.8,10.5"
          fill="#FFFFFF"
        />
      </svg>
    );
  }
  if (code === "SA") {
    return (
      <svg
        viewBox="0 0 36 24"
        className="h-4.5 w-6.5 rounded-[3px] shadow-xs ring-1 ring-white/40"
        aria-label="Saudi Arabia Flag"
      >
        <rect width="36" height="24" fill="#006C35" />
        <rect x="8" y="7.5" width="20" height="2" rx="1" fill="#FFFFFF" />
        <rect x="10" y="11" width="16" height="1.8" rx="0.9" fill="#FFFFFF" />
        <rect x="9" y="15.5" width="18" height="1.5" rx="0.75" fill="#FFFFFF" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 36 24"
      className="h-4.5 w-6.5 rounded-[3px] shadow-xs ring-1 ring-white/40"
      aria-label="Iran Flag"
    >
      <rect width="36" height="8" y="0" fill="#239F40" />
      <rect width="36" height="8" y="8" fill="#FFFFFF" />
      <rect width="36" height="8" y="16" fill="#DA0000" />
      <circle cx="18" cy="12" r="2.2" fill="#DA0000" />
    </svg>
  );
}

export default function DateCategories() {
  return (
    <section
      id="categories"
      className="w-full overflow-x-hidden bg-[#FBF9F5] py-9 sm:py-11"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-[1px] w-10 sm:w-14 bg-[#C7B99E]" />
            <span className="text-[10.5px] sm:text-[11px] font-bold tracking-[0.18em] text-[#6E5329] uppercase">
              OUR CORE PRODUCTS
            </span>
            <span className="h-[1px] w-10 sm:w-14 bg-[#C7B99E]" />
          </div>

          <h2 className="mt-1 font-serif text-[26px] sm:text-[34px] font-bold tracking-[-0.02em] text-[#111814] leading-[1.15]">
            Our Date Categories
          </h2>

          <p className="mt-1 text-xs sm:text-[13px] text-[#4C5950]">
            A complete range of premium dates and date products for global markets.
          </p>
        </div>

        {/* 5-Card Categories Grid */}
        <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[#E4DCC7] bg-white shadow-[0_2px_10px_rgba(10,41,18,0.04)] transition duration-200 hover:-translate-y-0.5 hover:border-[#B89B64] hover:shadow-[0_8px_20px_rgba(10,41,18,0.08)]"
            >
              <div>
                {/* Compact Landscape Category Image Frame */}
                <div className="relative h-36 sm:h-34 lg:h-32 xl:h-36 w-full overflow-hidden border-b border-[#EFE8D8] bg-[#EFECE4]">
                  {cat.image && (
                    <img
                      src={cat.image}
                      alt={cat.title}
                      className="h-full w-full object-cover object-center transition duration-300 group-hover:scale-103"
                    />
                  )}

                  {cat.flag && (
                    <span className="absolute left-2.5 top-2.5">
                      <CountryFlag code={cat.flag} />
                    </span>
                  )}
                </div>

                {/* Card Text Body */}
                <div className="px-3.5 pt-3.5 pb-2 text-center">
                  <h3 className="text-[12.5px] xl:text-[13px] font-extrabold tracking-[0.025em] text-[#111814] uppercase">
                    {cat.title}
                  </h3>
                  <p className="mt-1 text-[11px] leading-[1.42] text-[#56635A] min-h-[31px]">
                    {cat.description}
                  </p>
                </div>
              </div>

              {/* Polished Bottom CTA Button */}
              <div className="px-3.5 pb-3.5 pt-1 text-center">
                <Link
                  href={cat.href}
                  className="group/btn inline-flex items-center justify-center gap-1.5 rounded-[5px] bg-gradient-to-b from-[#1A6827] to-[#0E4619] px-3.5 py-1.5 text-[10px] font-extrabold tracking-[0.07em] text-white uppercase shadow-xs ring-1 ring-inset ring-white/15 transition hover:from-[#1E752C] hover:to-[#10501D]"
                >
                  <span>VIEW PRODUCTS</span>
                  <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}