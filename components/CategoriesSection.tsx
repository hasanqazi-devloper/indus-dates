"use client";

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
    href: "/our-dates#pakistani-dates",
    image: getProductImageSrc(
      "01.Our Core Products Pakistani Dates Indus Dates.png"
    ),
    flag: {
      src: "https://flagcdn.com/w80/pk.png",
      alt: "Pakistan Flag",
    },
  },
  {
    title: "SAUDI DATES",
    description: "Premium varieties including Sukri, Medjool, Amber and Ajwa.",
    href: "/our-dates#saudi-dates",
    image: getProductImageSrc(
      "02.Our Core Product Royal Saudi Dates Indu Dates.png"
    ),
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
    image: getProductImageSrc(
      "03.Our Core Products Iranian Dates Indus Dates.png"
    ),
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
    image: getProductImageSrc(
      "05.Our Core Products Dates Products Indus Dates.png"
    ),
  },
  {
    title: "DRIED CHUHARA",
    description:
      "Naturally dried dates (Brown & Yellow) with long shelf life and high nutrition.",
    href: "/our-dates#dried-chuhara",
    image: getProductImageSrc(
      "04.Our Core Products Dried Dates Indus Dates.png"
    ),
  },
];

export default function DateCategories() {
  return (
    <section
      id="categories"
      className="relative w-full overflow-x-hidden bg-[#FBF9F5] pt-0 pb-7 sm:pb-9"
    >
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
            <div className="relative h-40 w-64">
              <Image
                src="/footer-map.png"
                alt="Global export map from Pakistan"
                fill
                sizes="256px"
                className="object-contain"
                priority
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

        {/* 5-Card Categories Grid with Curved Image Bottom */}
        <div className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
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

                  {/* Country Flag from FlagCDN */}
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