"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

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

const categories: CategoryItem[] = [
  {
    title: "PAKISTANI DATES",
    description:
      "Aseel, Begum Jungi, Turbat Mix and Organic Dates from Pakistan.",
    href: "/our-dates#pakistani-dates",
    image: "/pakistani-dates.png",
    flag: {
      src: "https://flagcdn.com/w80/pk.png",
      alt: "Pakistan Flag",
    },
  },
  {
    title: "SAUDI DATES",
    description: "Premium varieties including Sukri, Medjool, Amber and Ajwa.",
    href: "/our-dates#saudi-dates",
    image: "/saudi-dates.png",
    flag: {
      src: "https://flagcdn.com/w80/sa.png",
      alt: "Saudi Arabia Flag",
    },
  },
  {
    title: "IRANI DATES",
    description:
      "Popular Iranian varieties such as Mazafati, Zahedi and Rabbi.",
    href: "/our-dates#irani-dates",
    image: "/irani-dates.png",
    flag: {
      src: "https://flagcdn.com/w80/ir.png",
      alt: "Iran Flag",
    },
  },
  {
    title: "DATE PRODUCTS",
    description:
      "Value-added date products like paste, diced, sliced, powder and syrup.",
    href: "/dates-products",
    image: "/date-products.png",
  },
  {
    title: "DRIED CHUHARA",
    description:
      "Naturally dried dates (Brown & Yellow) with long shelf life and high nutrition.",
    href: "/our-dates#dried-chuhara",
    image: "/dry-dates.png",
  },
];

function GlobalExportMap() {
  return (
    <svg
      viewBox="0 0 260 105"
      aria-hidden="true"
      className="h-16 w-44 shrink-0 overflow-visible"
    >
      {/* Subtle Latitude Grid */}
      <line
        x1="6"
        y1="32"
        x2="254"
        y2="32"
        stroke="#E4DEC9"
        strokeWidth="0.7"
        strokeDasharray="2 3"
      />
      <line
        x1="6"
        y1="56"
        x2="254"
        y2="56"
        stroke="#E4DEC9"
        strokeWidth="0.7"
        strokeDasharray="2 3"
      />
      <line
        x1="6"
        y1="80"
        x2="254"
        y2="80"
        stroke="#E4DEC9"
        strokeWidth="0.7"
        strokeDasharray="2 3"
      />

      {/* Continents Silhouette */}
      <g fill="#D5D0C3" stroke="#C8C1B1" strokeWidth="0.6">
        {/* North America */}
        <path d="M18,22 C28,15 52,15 66,22 C74,26 73,35 63,40 C56,43 53,48 48,51 L41,49 C37,43 26,41 18,35 C13,31 13,25 18,22 Z" />
        {/* South America */}
        <path d="M56,55 C64,55 73,59 76,66 C78,72 72,82 65,91 C61,96 58,97 56,92 C54,82 52,69 52,61 C52,57 54,55 56,55 Z" />
        {/* Europe */}
        <path d="M114,20 C123,17 136,18 143,23 C146,26 144,33 138,35 L125,35 C119,35 112,31 112,26 C112,23 113,21 114,20 Z" />
        {/* Africa */}
        <path d="M112,41 C121,39 133,41 139,48 C144,54 143,63 137,72 C132,79 127,84 123,84 C119,84 116,76 113,67 C109,58 107,45 112,41 Z" />
        {/* Asia & Middle East */}
        <path d="M145,21 C164,17 195,18 216,25 C225,28 228,36 221,43 C214,49 205,52 197,57 L191,66 C188,68 185,65 183,59 C179,52 171,52 165,50 C156,47 148,42 145,35 C143,30 143,24 145,21 Z" />
        {/* Australia */}
        <path d="M198,70 C208,68 219,71 223,77 C225,82 221,88 213,89 C204,90 196,86 195,80 C194,75 195,71 198,70 Z" />
      </g>

      {/* Origin Point (Pakistan / Khairpur) + Global Export Arc */}
      <path
        d="M174,44 Q132,16 64,29"
        fill="none"
        stroke="#9A4E1A"
        strokeWidth="1.1"
        strokeDasharray="2.5 2.5"
        opacity="0.7"
      />
      <path
        d="M174,44 Q154,28 128,27"
        fill="none"
        stroke="#175C23"
        strokeWidth="1.1"
        strokeDasharray="2.5 2.5"
        opacity="0.7"
      />
      <circle cx="174" cy="44" r="3" fill="#9A4E1A" />
      <circle
        cx="174"
        cy="44"
        r="5.5"
        fill="none"
        stroke="#9A4E1A"
        strokeWidth="0.9"
        opacity="0.55"
      />
    </svg>
  );
}

export default function DateCategories() {
  return (
    <section
      id="categories"
      className="relative w-full overflow-x-hidden bg-[#FBF9F5] py-7 sm:py-9"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Row: Left-Aligned Heading + Right Global Map & Tagline */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          {/* Left Side Heading */}
          <div className="text-left">
            <div className="flex items-center gap-2">
              <span className="h-[3px] w-7 rounded-full bg-[#E5A93B]" />
              <span className="text-[11px] font-extrabold tracking-[0.08em] text-[#175C23] uppercase">
                OUR CORE PRODUCTS
              </span>
            </div>

            <h2 className="mt-1 text-[28px] sm:text-[36px] font-extrabold tracking-[-0.02em] leading-[1.12]">
              <span className="text-[#175C23]">Our Date </span>
              <span className="text-[#9A4E1A]">Categories</span>
            </h2>

            <p className="mt-1 text-xs sm:text-[14px] font-medium text-[#222B25]">
              A complete range of premium dates and date products for global
              markets.
            </p>
          </div>

          {/* Right Side Global Map + Vertical Brown Accent + QUALITY DATES GLOBAL MARKETS */}
          <div className="hidden md:flex items-center gap-3.5 shrink-0">
            <GlobalExportMap />

            <div className="flex items-center gap-2.5 border-l-2 border-[#9A4E1A] pl-3 py-0.5 text-left">
              <div className="text-[11px] font-extrabold leading-[1.25] tracking-[0.04em] text-[#1E4627] uppercase">
                <span className="block">QUALITY DATES</span>
                <span className="block">GLOBAL MARKETS</span>
              </div>
            </div>
          </div>
        </div>

        {/* 5-Card Categories Grid with Curved Image Bottom */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className="group flex flex-col justify-between overflow-hidden rounded-[20px] border border-[#EAE4D7] bg-white shadow-[0_6px_18px_rgba(16,42,23,0.06)] transition duration-200 hover:-translate-y-1 hover:border-[#C7AE7E] hover:shadow-[0_12px_24px_rgba(16,42,23,0.1)]"
            >
              <div>
                {/* Top Photo with Smooth Bottom Arch */}
                <div className="relative h-40 sm:h-38 lg:h-36 xl:h-40 w-full overflow-hidden rounded-b-[26px] bg-[#EFECE4] shadow-[0_3px_10px_rgba(0,0,0,0.06)]">
                  <Image
                    src={cat.image}
                    alt={cat.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                    className="object-cover object-center transition duration-300 group-hover:scale-105"
                  />

                  {/* Original Country Flag from FlagCDN */}
                  {cat.flag && (
                    <span className="absolute left-3 top-3 z-10 overflow-hidden rounded-[4px] shadow-md ring-1 ring-black/15 bg-white">
                      <Image
                        src={cat.flag.src}
                        alt={cat.flag.alt}
                        width={32}
                        height={22}
                        className="h-[22px] w-[32px] object-cover block"
                      />
                    </span>
                  )}
                </div>

                {/* Card Text Body */}
                <div className="px-4 pt-4 pb-2 text-center">
                  <h3 className="text-[13.5px] xl:text-[14px] font-extrabold tracking-[0.02em] text-[#175C23] uppercase">
                    {cat.title}
                  </h3>

                  {/* Short Gold Accent Line */}
                  <div className="mx-auto mt-1.5 h-[2.5px] w-7 rounded-full bg-[#E5A93B]" />

                  <p className="mt-2.5 text-[11.5px] leading-[1.45] text-[#2B352E] min-h-[48px]">
                    {cat.description}
                  </p>
                </div>
              </div>

              {/* Bottom Rounded Green CTA Button */}
              <div className="px-4 pb-4 pt-1 text-center">
                <Link
                  href={cat.href}
                  className="group/btn inline-flex w-full max-w-[165px] items-center justify-center gap-1.5 rounded-[9px] bg-[#175C23] px-3.5 py-2 text-[10.5px] font-extrabold tracking-[0.05em] text-white uppercase shadow-xs transition hover:bg-[#11461A]"
                >
                  <span>VIEW PRODUCTS</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}