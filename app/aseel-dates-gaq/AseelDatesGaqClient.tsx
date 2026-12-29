"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Container,
  Globe,
  Handshake,
  Home,
  Infinity as InfinityIcon,
  Leaf,
  Package,
  ShieldCheck,
  Ship,
  Sparkles,
} from "lucide-react";

const GALLERY_IMAGES = [
  {
    src: "/hero.jpg",
    alt: "Aseel Dates Select Grade – Main View",
    label: "Select Grade",
  },
  {
    src: "/dates/aseel-pitted.png",
    alt: "Pitted Aseel Dates – Seed Removed",
    label: "Pitted",
  },
  {
    src: "/dates/aseel-unpitted.png",
    alt: "Un-pitted Aseel Dates – Natural Seed",
    label: "Un-pitted",
  },
  {
    src: "/mobile-hero.jpg",
    alt: "Bulk Export Aseel Dates Bowl",
    label: "Bulk Export",
  },
];

const PRODUCT_SPECS = [
  { label: "Product Name", value: "Aseel Dates – Select Grade" },
  { label: "Origin", value: "Pakistan" },
  { label: "Grade", value: "Select" },
  { label: "Form", value: "Pitted / Un-pitted" },
  { label: "Size", value: "Medium to Large (Natural)" },
  { label: "Moisture", value: "≤ 20%" },
  { label: "Foreign Matter", value: "≤ 0.5%" },
  { label: "Shelf Life", value: "12 – 18 Months" },
  { label: "Storage", value: "Cool & Dry Place (5°C – 25°C)" },
  { label: "MOQ", value: "Minimum 1 x 20ft FCL (≈ 20 Metric Tons)" },
];

const KEY_BENEFITS = [
  "Rich in Natural Energy",
  "Source of Dietary Fiber",
  "Naturally Sweet & Nutritious",
  "No Added Sugar or Preservatives",
  "Ideal for Retail, Horeca & Food Industry",
];

const APPLICATIONS = [
  {
    title: "Direct Consumption",
    img: "/mobile-hero.jpg",
  },
  {
    title: "Food & Beverage Industry",
    img: "/dates/aseel-pitted.png",
  },
  {
    title: "Bakery & Confectionery",
    img: "/dates/aseel-unpitted.png",
  },
  {
    title: "Snacks & Healthy Foods",
    img: "/hero.jpg",
  },
];

const RELATED_DATES = [
  {
    title: "Aseel Dates – GAQ",
    href: "/our-dates/pakistani-dates/aseel-dates/gaq",
    img: "/dates/aseel-pitted.png",
  },
  {
    title: "Aseel Dates – FAQ",
    href: "/our-dates/pakistani-dates/aseel-dates/faq",
    img: "/dates/aseel-unpitted.png",
  },
  {
    title: "Begum Jungi (BJ)",
    href: "/our-dates/pakistani-dates/begum-jungi",
    img: "/mobile-hero.jpg",
  },
  {
    title: "Turbat Mix (T-Mix)",
    href: "/our-dates/pakistani-dates/turbat-mix",
    img: "/hero.jpg",
  },
];

export default function AseelSelectGradePage() {
  const [activeImgIndex, setActiveImgIndex] = useState(0);

  const handlePrev = () => {
    setActiveImgIndex((prev) =>
      prev === 0 ? GALLERY_IMAGES.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveImgIndex((prev) =>
      prev === GALLERY_IMAGES.length - 1 ? 0 : prev + 1
    );
  };

  const activeImage = GALLERY_IMAGES[activeImgIndex];

  return (
    <main className="w-full overflow-x-hidden bg-[#FBF9F5] font-sans text-[#141C17]">
      {/* Breadcrumb Strip */}
      <div className="border-b border-[#EAE4D7] bg-white">
        <div className="mx-auto flex max-w-7xl items-center gap-1.5 overflow-x-auto px-4 py-2.5 text-[11.5px] font-semibold text-[#5C665F] sm:px-6 lg:px-8 whitespace-nowrap">
          <Link
            href="/"
            className="inline-flex items-center gap-1 hover:text-[#0E4D1B]"
          >
            <Home className="h-3.5 w-3.5 text-[#0E4D1B]" />
            <span>Home</span>
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#9AA39D]" />
          <Link href="/our-dates" className="hover:text-[#0E4D1B]">
            Our Dates
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#9AA39D]" />
          <Link
            href="/our-dates/pakistani-dates"
            className="hover:text-[#0E4D1B]"
          >
            Pakistani Dates
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#9AA39D]" />
          <Link
            href="/our-dates/pakistani-dates/aseel-dates"
            className="hover:text-[#0E4D1B]"
          >
            Aseel Dates
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#9AA39D]" />
          <span className="font-bold text-[#7A3B12]">Select Grade</span>
        </div>
      </div>

      {/* 1. Home-Style Hero Section */}
      <section className="relative w-full overflow-x-clip bg-[#FBF9F5] pb-6 lg:pb-7">
        {/* MOBILE LAYOUT (< lg) */}
        <div className="block w-full lg:hidden">
          <div className="relative h-[200px] w-full overflow-hidden bg-[#F4F1EA] sm:h-[230px]">
            <Image
              src="/mobile-hero.jpg"
              alt="Aseel Dates Select Grade Pakistani Export"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-8 bg-gradient-to-t from-[#FBF9F5] to-transparent"
            />
          </div>

          <div className="relative z-20 mx-auto max-w-xl px-4 pt-2 text-center">
            <div className="inline-flex items-center gap-2">
              <span className="h-[2px] w-4 bg-[#E6A03C]" />
              <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#111814]">
                PAKISTANI DATES
              </span>
              <span className="h-[2px] w-4 bg-[#E6A03C]" />
            </div>

            <h1 className="mt-1.5 font-serif text-[28px] font-bold leading-[1.08] tracking-[-0.025em] sm:text-[32px]">
              <span className="block text-[#114E1D]">Aseel Dates</span>
              <span className="block text-[#8F3D19]">Select Grade</span>
            </h1>

            <div className="mt-2 inline-block rounded-full bg-[#7A3B12] px-3.5 py-1 text-[10.5px] font-bold text-[#FFD800] shadow-2xs">
              Premium Aseel Grade Pakistani Dates
            </div>

            <p className="mt-2 text-[12.5px] leading-[1.5] text-[#1C2620]">
              Handpicked from Pakistan&apos;s finest orchards, cleaned and sorted
              under strict export standards for global wholesalers and retail
              brands.
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
              <Link
                href="/contact-us#quote-form"
                className="inline-flex items-center gap-1.5 rounded-md bg-gradient-to-b from-[#176124] to-[#0E4619] px-4 py-2 text-xs font-bold text-white shadow-2xs"
              >
                <span>Request a Quote</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href="#specs"
                className="inline-flex items-center gap-1.5 rounded-md border border-[#7A3B12]/60 bg-white px-3.5 py-2 text-xs font-bold text-[#7A3B12]"
              >
                <span>View Specifications</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-xl border border-[#EAE4D7] bg-white p-3 text-left shadow-2xs">
              {[
                { icon: Leaf, line1: "100%", line2: "Natural" },
                { icon: Award, line1: "Export", line2: "Quality" },
                { icon: Ship, line1: "Bulk Supply", line2: "(FCL Only)" },
                { icon: Globe, line1: "Worldwide", line2: "Export" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.line1}
                    className="flex items-center gap-2.5 rounded-lg border border-[#F1ECE2] bg-[#FCFBF8] px-2.5 py-2"
                  >
                    <Icon className="h-5 w-5 shrink-0 text-[#175C23]" />
                    <div className="leading-tight">
                      <p className="text-[11.5px] font-extrabold text-[#111814]">
                        {item.line1}
                      </p>
                      <p className="text-[11px] font-bold text-[#111814]">
                        {item.line2}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* DESKTOP LAYOUT (>= lg) */}
        <div className="hidden lg:block">
          <div className="relative min-h-[300px] w-full overflow-hidden border-b border-[#E5DEC9] bg-[#F4F1EA] xl:min-h-[325px]">
            <Image
              src="/hero.jpg"
              alt="Aseel Dates Select Grade in wooden bowl"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[80%_center]"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[5]"
              style={{
                background:
                  "linear-gradient(90deg, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.92) 36%, rgba(255,255,255,0.32) 50%, rgba(255,255,255,0) 60%)",
              }}
            />

            <div className="relative z-10 mx-auto flex min-h-[300px] max-w-7xl items-center px-14 pt-6 pb-12 xl:min-h-[325px]">
              <div className="max-w-[490px] space-y-2">
                <div className="flex items-center gap-2">
                  <span className="h-[2px] w-5 bg-[#E6A03C]" />
                  <span className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#111814]">
                    PAKISTANI DATES
                  </span>
                </div>

                <h1 className="font-serif text-[38px] font-bold leading-[1.06] tracking-[-0.025em] xl:text-[42px]">
                  <span className="block text-[#114E1D]">Aseel Dates</span>
                  <span className="block text-[#8F3D19]">Select Grade</span>
                </h1>

                <div className="inline-block rounded-full bg-[#7A3B12] px-3.5 py-1 text-[11px] font-bold text-[#F4B41A] shadow-2xs">
                  Premium Aseel Grade Pakistani Dates
                </div>

                <p className="text-[13px] leading-[1.5] text-[#1C2620]">
                  Handpicked from Pakistan&apos;s premium date farms, offering a
                  perfect balance of natural sweetness, rich taste, soft texture,
                  and export-grade consistency.
                </p>

                <div className="flex items-center gap-3 pt-2">
                  <Link
                    href="/contact-us#quote-form"
                    className="group/btn inline-flex items-center gap-1.5 rounded-md bg-gradient-to-b from-[#176124] to-[#0E4619] px-4 py-2 text-xs font-bold text-white shadow-2xs transition-all hover:-translate-y-0.5 hover:brightness-105"
                  >
                    <span>Request a Quote</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-1" />
                  </Link>
                  <a
                    href="#specs"
                    className="group/btn inline-flex items-center gap-1.5 rounded-md border border-[#7A3B12]/60 bg-white/95 px-3.5 py-2 text-xs font-bold text-[#7A3B12] transition-all hover:-translate-y-0.5 hover:border-[#7A3B12]"
                  >
                    <span>View Specifications</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-1" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Overlapping 4-Item Trust Strip */}
          <div className="relative z-20 mx-auto -mt-7 max-w-5xl px-8">
            <div className="grid grid-cols-4 divide-x divide-[#ECE7DC] rounded-xl border border-[#E6DFD1] bg-white px-2 py-3 shadow-[0_6px_20px_rgba(10,41,18,0.06)]">
              {[
                { icon: Leaf, title: "100% Natural", sub: "No Preservatives" },
                { icon: Award, title: "Export Quality", sub: "Select Grade" },
                { icon: Ship, title: "Bulk Supply", sub: "FCL Container Only" },
                { icon: Globe, title: "Worldwide Export", sub: "50+ Countries" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-center justify-center gap-2.5 px-3 py-1"
                  >
                    <Icon className="h-7 w-7 shrink-0 text-[#175C23]" />
                    <div className="leading-tight">
                      <p className="text-[12px] font-extrabold text-[#111814]">
                        {item.title}
                      </p>
                      <p className="text-[10px] font-medium text-[#637067]">
                        {item.sub}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Product Gallery + Overview & Pitted / Un-pitted Cards */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Gallery + Thumbnails */}
          <div className="lg:col-span-6">
            <div className="relative h-[280px] w-full overflow-hidden rounded-2xl border border-[#E5DEC9] bg-white shadow-sm sm:h-[360px]">
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center transition-all duration-300"
              />
            </div>

            <div className="mt-3 flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous image"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0E4D1B] text-white shadow-sm hover:bg-[#093813] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="grid flex-1 grid-cols-4 gap-2">
                {GALLERY_IMAGES.map((img, idx) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setActiveImgIndex(idx)}
                    className={`relative h-16 overflow-hidden rounded-xl border-2 bg-white transition-all sm:h-20 cursor-pointer ${
                      activeImgIndex === idx
                        ? "border-[#7A3B12] shadow-sm"
                        : "border-[#E5DEC9] opacity-80 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="140px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next image"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0E4D1B] text-white shadow-sm hover:bg-[#093813] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right: Heading + Description + Pitted / Un-pitted Variant Cards */}
          <div className="lg:col-span-6">
            <h2 className="font-serif text-[28px] font-bold leading-tight text-[#0E4D1B] sm:text-[34px]">
              Aseel Dates – <span className="text-[#8F3D19]">Select Grade</span>
            </h2>
            <p className="mt-3 text-[14px] leading-[1.65] text-[#2A352E]">
              Our Aseel Dates – Select Grade are carefully handpicked from
              Pakistan&apos;s premier date farms, offering a perfect balance of
              natural sweetness, rich taste, soft texture, and high nutritional
              value. They are cleaned, sorted, and processed under strict
              quality standards, making them ideal for retail, wholesale, and
              bulk export.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* Pitted Card */}
              <div className="overflow-hidden rounded-2xl border border-[#E5DEC9] bg-white p-4 shadow-xs transition-all hover:border-[#0E4D1B]/60 hover:shadow-md">
                <div className="relative mx-auto h-32 w-full">
                  <Image
                    src="/dates/aseel-pitted.png"
                    alt="Pitted Aseel Dates"
                    fill
                    sizes="240px"
                    className="object-contain"
                  />
                </div>
                <div className="mt-2 rounded-lg bg-[#E6F4EA] py-1.5 text-center text-[13px] font-extrabold text-[#0E4D1B]">
                  Pitted Aseel Dates
                </div>
                <ul className="mt-3 space-y-1.5 text-[12px] font-semibold text-[#1A241E]">
                  {[
                    "Seed Removed (Pitted)",
                    "Ready to Use",
                    "Ideal for Food Processing",
                    "Convenient & Versatile",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#0E4D1B]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Un-pitted Card */}
              <div className="overflow-hidden rounded-2xl border border-[#E5DEC9] bg-white p-4 shadow-xs transition-all hover:border-[#7A3B12]/60 hover:shadow-md">
                <div className="relative mx-auto h-32 w-full">
                  <Image
                    src="/dates/aseel-unpitted.png"
                    alt="Un-pitted Aseel Dates"
                    fill
                    sizes="240px"
                    className="object-contain"
                  />
                </div>
                <div className="mt-2 rounded-lg bg-[#FEF3C7] py-1.5 text-center text-[13px] font-extrabold text-[#7A3B12]">
                  Un-pitted Aseel Dates
                </div>
                <ul className="mt-3 space-y-1.5 text-[12px] font-semibold text-[#1A241E]">
                  {[
                    "With Natural Seed (Un-pitted)",
                    "Longer Shelf Life",
                    "Natural Taste & Texture",
                    "Ideal for Retail & Bulk Export",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#0E4D1B]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 6-Item Feature Strip */}
      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 rounded-2xl border border-[#E5DEC9] bg-white p-4 shadow-xs sm:grid-cols-3 lg:grid-cols-6 lg:divide-x lg:divide-[#ECE7DC]">
          {[
            { icon: Sparkles, label: "Naturally\nSweet" },
            { icon: Award, label: "Premium\nSelect Grade" },
            { icon: ShieldCheck, label: "Hygienic\nProcessing" },
            { icon: Package, label: "Multiple\nPackaging Options" },
            { icon: Ship, label: "Bulk Export\n(FCL Only)" },
            { icon: InfinityIcon, label: "Consistent\nYear-Round Supply" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex flex-col items-center gap-1.5 px-2 text-center"
              >
                <Icon className="h-6 w-6 text-[#0E4D1B]" />
                <span className="whitespace-pre-line text-[11.5px] font-extrabold leading-tight text-[#141C17]">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Packaging Options + Product Specifications */}
      <section
        id="specs"
        className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Packaging Options */}
          <div className="flex flex-col overflow-hidden rounded-2xl border border-[#E5DEC9] bg-white shadow-sm lg:col-span-7">
            <div className="bg-gradient-to-r from-[#072E11] to-[#175C23] px-5 py-3 text-white">
              <h2 className="font-serif text-[20px] font-bold">
                Packaging Options
              </h2>
            </div>
            <div className="relative min-h-[260px] flex-1 bg-[#FAF6EE] sm:min-h-[320px]">
              <Image
                src="/dates/packaging-showcase.jpg"
                alt="Indus Dates Bulk and Retail Packaging Options"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-center"
              />
            </div>
          </div>

          {/* Product Specifications Table */}
          <div className="flex flex-col overflow-hidden rounded-2xl border border-[#E5DEC9] bg-white shadow-sm lg:col-span-5">
            <div className="bg-gradient-to-r from-[#072E11] to-[#175C23] px-5 py-3 text-white">
              <h2 className="font-serif text-[20px] font-bold">
                Product Specifications
              </h2>
            </div>
            <div className="divide-y divide-[#EFEAE0] px-5 py-2">
              {PRODUCT_SPECS.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-12 gap-2 py-2.5 text-[12.5px]"
                >
                  <span className="col-span-5 font-extrabold text-[#141C17]">
                    {row.label}
                  </span>
                  <span className="col-span-1 font-bold text-[#7A3B12]">:</span>
                  <span className="col-span-6 font-semibold text-[#2A352E]">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Key Benefits + Applications / Ideal Use */}
      <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Key Benefits */}
          <div className="overflow-hidden rounded-2xl border border-[#E5DEC9] bg-white shadow-sm lg:col-span-4">
            <div className="bg-gradient-to-r from-[#072E11] to-[#175C23] px-5 py-3 text-white">
              <h2 className="font-serif text-[19px] font-bold">Key Benefits</h2>
            </div>
            <ul className="space-y-2.5 p-5 text-[13px] font-semibold text-[#1A241E]">
              {KEY_BENEFITS.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0E4D1B]" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Applications / Ideal Use */}
          <div className="overflow-hidden rounded-2xl border border-[#E5DEC9] bg-white shadow-sm lg:col-span-8">
            <div className="bg-gradient-to-r from-[#072E11] to-[#175C23] px-5 py-3 text-white">
              <h2 className="font-serif text-[19px] font-bold">
                Applications / Ideal Use
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-4 p-5 sm:grid-cols-4">
              {APPLICATIONS.map((app) => (
                <div
                  key={app.title}
                  className="flex flex-col items-center rounded-xl border border-[#EFEAE0] bg-[#FCFBF8] p-2.5 text-center transition-all hover:border-[#D9A136]"
                >
                  <div className="relative h-24 w-full overflow-hidden rounded-lg bg-white">
                    <Image
                      src={app.img}
                      alt={app.title}
                      fill
                      sizes="180px"
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-2.5 text-[12px] font-extrabold leading-tight text-[#141C17]">
                    {app.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Explore More Pakistani Dates */}
      <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-1 border-b-2 border-[#E5DEC9] pb-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-center gap-2">
            <Leaf className="h-5 w-5 text-[#0E4D1B]" />
            <h2 className="font-serif text-[24px] font-bold text-[#0E4D1B] sm:text-[28px]">
              Explore More <span className="text-[#8F3D19]">Pakistani Dates</span>
            </h2>
          </div>
          <p className="text-[12.5px] font-medium italic text-[#5C665F]">
            Discover our premium range of Pakistani dates for global markets.
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {RELATED_DATES.map((item) => (
            <div
              key={item.title}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E5DEC9] bg-white p-4 text-center shadow-xs transition-all hover:-translate-y-1 hover:border-[#D9A136] hover:shadow-md"
            >
              <div className="relative mx-auto h-32 w-full">
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  sizes="240px"
                  className="object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-3 text-[14px] font-extrabold text-[#141C17]">
                {item.title}
              </h3>
              <Link
                href={item.href}
                className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0E4D1B] px-4 py-2 text-[12px] font-bold text-white transition hover:bg-[#093813]"
              >
                <span>View Product</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#F4B41A]" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Home-Style Final CTA Banner */}
      <section className="w-full bg-[#FBF9F5] pb-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="group/banner relative overflow-hidden rounded-2xl border border-[#1E4725] bg-[#072E11] text-white shadow-[0_12px_28px_rgba(7,46,17,0.18)] sm:rounded-3xl">
            <div className="pointer-events-none hidden h-full w-[58%] lg:block lg:absolute lg:top-0 lg:right-0">
              <Image
                src="/cta-banner.jpg"
                alt="Container vessel at port for bulk export"
                fill
                sizes="60vw"
                className="object-cover object-[85%_center]"
              />
            </div>

            <div
              aria-hidden="true"
              style={{
                background:
                  "linear-gradient(90deg, #062C0F 0%, #0A4016 44%, rgba(10,64,22,0.82) 56%, rgba(10,64,22,0.12) 70%, rgba(10,64,22,0) 100%)",
              }}
              className="pointer-events-none absolute inset-0"
            />

            <div className="relative z-10 flex flex-col gap-5 px-5 py-6 sm:px-8 sm:py-7 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-lg">
                <span className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#F5D227]">
                  BULK EXPORT &amp; FCL ORDERS
                </span>
                <h2 className="mt-1 font-serif text-[26px] font-bold leading-tight sm:text-[32px]">
                  Request a Quote for Aseel Dates – Select Grade
                </h2>
                <p className="mt-1.5 text-[12.5px] text-[#E5EFE7]">
                  Get the best pricing for bulk container orders, custom OEM
                  packaging, and reliable year-round export supply.
                </p>
              </div>

              <div className="flex flex-col gap-2.5 sm:flex-row lg:flex-col">
                <Link
                  href="/contact-us#quote-form"
                  className="inline-flex min-w-[205px] items-center justify-between gap-3 rounded-lg border border-[#FF6B74]/70 bg-gradient-to-r from-[#E11D2A] to-[#B9121D] px-4 py-2.5 text-[11.5px] font-extrabold uppercase text-white shadow-md hover:brightness-105"
                >
                  <span className="inline-flex items-center gap-2">
                    <Handshake className="h-4 w-4" />
                    <span>Request a Quote</span>
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/contact-us"
                  className="inline-flex min-w-[205px] items-center justify-between gap-3 rounded-lg border border-white/40 bg-[#083814]/90 px-4 py-2.5 text-[11.5px] font-extrabold uppercase text-white hover:border-[#F5D227]"
                >
                  <span className="inline-flex items-center gap-2">
                    <Container className="h-4 w-4 text-[#86EFAC]" />
                    <span>Contact Export Team</span>
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}