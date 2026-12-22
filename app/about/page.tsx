"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  TreePalm,
  Sprout,
  MapPin,
  Users,
  BadgeCheck,
  Target,
  Eye,
  CheckCircle2,
  Clock,
  Package,
  Handshake,
  Briefcase,
  Settings,
  Globe,
  Award,
  Compass,
  ShieldCheck,
  Leaf,
  Container,
  Headphones,
  CalendarCheck,
  PackageCheck,
} from "lucide-react";

interface TeamMember {
  name: string;
  role: string;
  focus: string;
  photo: string;
  fallbackPhoto: string;
}

interface SpecializationCategory {
  title: string;
  image: string;
  href: string;
  group: "dates" | "products";
}

interface GlobalOffice {
  country: string;
  city: string;
  entity: string;
  status: "Operational" | "Coming Soon";
  flagUrl: string;
  cityImage: string;
}

const LEAF_IMAGE_SRC = "/footer-leaf.png";
const SPECIALIZATION_HERO_IMAGE = "/about/Our Specialization 2.png";

const ROOTS_TRUST_ITEMS = [
  { icon: TreePalm, line1: "Rich", line2: "Heritage" },
  { icon: Sprout, line1: "Fertile", line2: "Lands" },
  { icon: Users, line1: "Skilled", line2: "Growers" },
  { icon: BadgeCheck, line1: "Quality", line2: "Commitment" },
];

const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Aamir Khan",
    role: "Founder & CEO",
    focus: "Global Trade & International Affairs",
    photo: "/about/Aamir.jpeg",
    fallbackPhoto: "/testimonials/Mark Masten.jpeg",
  },
  {
    name: "Roshan Ali",
    role: "Director – Business Development",
    focus: "Strategic Partnerships & Market Development",
    photo: "/about/Roshan.jpeg",
    fallbackPhoto: "/testimonials/Khalid Al Mansoori.jpeg",
  },
  {
    name: "Muhammad Nasir",
    role: "Director – Operations",
    focus: "Supply Chain, Logistics & Export Operations",
    photo: "/about/Nasir.jpeg",
    fallbackPhoto: "/testimonials/Thomas Becker.jpeg",
  },
  {
    name: "Sareena Khan",
    role: "Director – Export Division",
    focus: "Client Relations & International Market Development",
    photo: "/about/Sareena.jpeg",
    fallbackPhoto: "/testimonials/Farah Rahman.jpeg",
  },
];

const LEADERSHIP_TRUST_ITEMS = [
  { icon: Award, label: "Experienced Leadership" },
  { icon: Compass, label: "Strategic Business Vision" },
  { icon: Globe, label: "Global Trade Expertise" },
  { icon: Handshake, label: "International Market Development" },
];

const DATE_CATEGORIES: SpecializationCategory[] = [
  {
    title: "Pakistani Dates",
    image: "/products/01.Our Core Products Pakistani Dates Indus Dates.png",
    href: "/our-dates#pakistani-dates",
    group: "dates",
  },
  {
    title: "Saudi Dates",
    image: "/products/02.Our Core Product Royal Saudi Dates Indu Dates.png",
    href: "/our-dates#saudi-dates",
    group: "dates",
  },
  {
    title: "Irani Dates",
    image: "/products/03.Our Core Products Iranian Dates Indus Dates.png",
    href: "/our-dates#irani-dates",
    group: "dates",
  },
];

const VALUE_ADDED_CATEGORIES: SpecializationCategory[] = [
  {
    title: "Chopped Dates",
    image: "/products/05.Our Core Products Dates Products Indus Dates.png",
    href: "/dates-products#diced-dates",
    group: "products",
  },
  {
    title: "Date Paste",
    image: "/products/05.Our Core Products Dates Products Indus Dates.png",
    href: "/dates-products#date-paste",
    group: "products",
  },
  {
    title: "Date Powder",
    image: "/products/04.Our Core Products Dried Dates Indus Dates.png",
    href: "/dates-products#powder-syrup",
    group: "products",
  },
  {
    title: "Date Syrup",
    image: "/products/05.Our Core Products Dates Products Indus Dates.png",
    href: "/dates-products#powder-syrup",
    group: "products",
  },
  {
    title: "Center Cut Dates",
    image: "/products/04.Our Core Products Dried Dates Indus Dates.png",
    href: "/dates-products#sliced-dates",
    group: "products",
  },
];

const GLOBAL_OFFICES: GlobalOffice[] = [
  {
    country: "USA",
    city: "Austin, Texas",
    entity: "JAK Gateway LLC",
    status: "Operational",
    flagUrl: "https://flagcdn.com/w80/us.png",
    cityImage: "/global/usa-austin.jpg",
  },
  {
    country: "Pakistan",
    city: "Karachi, Sindh",
    entity: "JAK Gateway (Pvt) Ltd.",
    status: "Operational",
    flagUrl: "https://flagcdn.com/w80/pk.png",
    cityImage: "/global/pakistan-karachi.jpg",
  },
  {
    country: "Netherlands",
    city: "Amsterdam",
    entity: "JAK Gateway B.V.",
    status: "Operational",
    flagUrl: "https://flagcdn.com/w80/nl.png",
    cityImage: "/global/netherlands-amsterdam.jpg",
  },
  {
    country: "Sri Lanka",
    city: "Colombo",
    entity: "JAK Gateway (Pvt) Ltd. (Sri Lanka)",
    status: "Coming Soon",
    flagUrl: "https://flagcdn.com/w80/lk.png",
    cityImage: "/global/srilanka-colombo.jpg",
  },
  {
    country: "UAE",
    city: "Dubai",
    entity: "JAK Gateway FZCO",
    status: "Coming Soon",
    flagUrl: "https://flagcdn.com/w80/ae.png",
    cityImage: "/global/uae-dubai.jpg",
  },
];

const WHY_CHOOSE_ITEMS = [
  "Authentic Pakistani Origin (Khairpur, Sindh)",
  "Wide Range of Dates & Date Products",
  "Consistent Quality & Reliable Supply",
  "Customer-Focused & Professional Service",
];

const WHY_TRUST_BAR = [
  { icon: Award, line1: "Export Quality", line2: "Assured" },
  { icon: Leaf, line1: "Naturally", line2: "Nutritious" },
  { icon: ShieldCheck, line1: "Food Safety &", line2: "Compliance" },
  { icon: Container, line1: "FCL & LCL", line2: "Shipment" },
  { icon: Globe, line1: "Global", line2: "Delivery" },
  { icon: Headphones, line1: "Dedicated", line2: "Export Support" },
];

const CTA_TRUST_BAR = [
  { icon: PackageCheck, line1: "Bulk Export", line2: "Supply" },
  { icon: Award, line1: "Export-Grade", line2: "Quality" },
  { icon: Handshake, line1: "Competitive", line2: "Wholesale Pricing" },
  { icon: Globe, line1: "Worldwide Export", line2: "Solutions" },
  { icon: CalendarCheck, line1: "Reliable", line2: "Long-Term Supply" },
];

function useScrollReveal(threshold = 0.14) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold, rootMargin: "0px 0px -25px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
}

function TeamAvatar({ member }: { member: TeamMember }) {
  const [src, setSrc] = useState(member.photo);

  return (
    <div className="relative h-56 w-full overflow-hidden rounded-t-[18px] bg-[#EFECE4]">
      <Image
        src={src}
        alt={`${member.name} — ${member.role}`}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        decoding="async"
        onError={() => {
          if (src !== member.fallbackPhoto) setSrc(member.fallbackPhoto);
        }}
        className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
      />
    </div>
  );
}

export default function AboutPage() {
  const roots = useScrollReveal();
  const team = useScrollReveal();
  const spec = useScrollReveal();
  const mission = useScrollReveal();
  const global = useScrollReveal();
  const whyUs = useScrollReveal();

  return (
    <main className="w-full overflow-x-hidden bg-[#FBF9F5] font-sans text-[#141C17]">
      <style jsx>{`
        @keyframes aboutReveal {
          0% {
            opacity: 0;
            transform: translate3d(0, 22px, 0) scale(0.985);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }
        @keyframes rootsFadeUp {
          0% {
            opacity: 0;
            transform: translate3d(0, 18px, 0);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }
        .about-hidden,
        .roots-hidden {
          opacity: 0;
          transform: translate3d(0, 22px, 0) scale(0.985);
        }
        .about-visible {
          animation: aboutReveal 0.6s cubic-bezier(0.22, 1, 0.36, 1) both;
          will-change: transform, opacity;
        }
        .roots-reveal {
          animation: rootsFadeUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) both;
          will-change: transform, opacity;
        }
      `}</style>
      {/* hero  */}
      <section
        id="about-hero"
        className="relative w-full overflow-x-clip bg-[#FBF9F5] pb-6 lg:pb-7 font-sans"
      >
        {/* ================= MOBILE LAYOUT (< lg) ================= */}
        <div className="block lg:hidden w-full">
          <div className="relative h-[190px] sm:h-[220px] w-full overflow-hidden bg-[#F4F1EA]">
            <Image
              src="/about/About US Hero Banner.png"
              alt="About Indus Dates — Premium Pakistani Dates from Khairpur, Sindh"
              fill
              priority
              decoding="async"
              sizes="100vw"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#FBF9F5] to-transparent z-10"
            />
          </div>

          <div className="relative z-20 mx-auto w-full max-w-xl px-4 pt-2 text-center">
            <div className="inline-flex items-center justify-center gap-2">
              <span className="h-[2px] w-4 bg-[#E6A03C]" />
              <span className="text-[10px] font-extrabold tracking-[0.14em] text-[#111814] uppercase">
                ABOUT US
              </span>
              <span className="h-[2px] w-4 bg-[#E6A03C]" />
            </div>

            <h1 className="mt-1.5 font-serif text-[26px] sm:text-[31px] font-bold tracking-[-0.025em] leading-[1.1]">
              <span className="text-[#114E1D]">About </span>
              <span className="text-[#8F3D19]">Indus Dates</span>
            </h1>

            <div className="mt-2 inline-block rounded-full bg-[#7A3B12] px-3.5 py-1 text-[10.5px] sm:text-[11px] font-bold tracking-[0.01em] text-[#FFD800] shadow-2xs">
              A Legacy of Quality. A Commitment to Global Trade.
            </div>

            <p className="mt-2 text-[12.5px] sm:text-[13px] leading-[1.48] text-[#1C2620]">
              Specializing in premium Pakistani dates, Indus Dates delivers carefully
              processed, quality-graded products to international markets, backed by
              export expertise and a commitment to global standards.
            </p>

            {/* 2 Home-Style Buttons */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
              <a
                href="#roots-heritage"
                className="group/btn inline-flex items-center gap-1.5 rounded-md bg-gradient-to-b from-[#176124] to-[#0E4619] px-4 py-2 text-xs font-bold text-white shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-md active:scale-[0.98]"
              >
                <span>Our Brand Story</span>
                <ArrowRight className="h-3.5 w-3.5 text-white transition-transform duration-200 group-hover/btn:translate-x-1" />
              </a>
              <Link
                href="/contact-us#quote-form"
                className="group/btn inline-flex items-center gap-1.5 rounded-md border border-[#7A3B12]/60 bg-white/95 px-3.5 py-2 text-xs font-bold text-[#7A3B12] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7A3B12] hover:bg-white hover:shadow-sm active:scale-[0.98]"
              >
                <span>Request a Quote</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#7A3B12] transition-transform duration-200 group-hover/btn:translate-x-1" />
              </Link>
            </div>

            {/* Mobile 2x2 Clean Highlights Grid (Home Style) */}
            <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-xl border border-[#EAE4D7] bg-white p-3 text-left shadow-2xs">
              {[
                { icon: Award, line1: "4 Commercial", line2: "Grades" },
                { icon: MapPin, line1: "Khairpur Origin", line2: "Sindh, Pakistan" },
                { icon: Briefcase, line1: "FCL & Bulk", line2: "Supply" },
                { icon: Globe, line1: "Global Trade", line2: "50+ Countries" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.line1}
                    className="group/mob flex items-center gap-2.5 rounded-lg border border-[#F1ECE2] bg-[#FCFBF8] px-2.5 py-2 transition-colors duration-200 hover:border-[#D9A136]/60"
                  >
                    <Icon
                      strokeWidth={1.9}
                      className="h-5 w-5 shrink-0 text-[#175C23] transition-transform duration-200 group-hover/mob:scale-110"
                    />
                    <div className="leading-tight min-w-0">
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

        {/* ================= DESKTOP LAYOUT (>= lg) ================= */}
        <div className="hidden lg:block overflow-x-hidden">
          <div className="relative min-h-[300px] xl:min-h-[320px] w-full overflow-hidden border-b border-[#E5DEC9] bg-[#F4F1EA]">
            <Image
              src="/about/About US Hero Banner.png"
              alt="About Indus Dates — Premium Pakistani Dates from Khairpur, Sindh"
              fill
              priority
              decoding="async"
              sizes="100vw"
              className="object-cover object-[76%_58%]"
            />

            {/* Left White Shade Where Text Sits */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[5]"
              style={{
                background:
                  "linear-gradient(90deg, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.92) 36%, rgba(255,255,255,0.35) 50%, rgba(255,255,255,0) 60%)",
              }}
            />

            {/* Foreground Left Content */}
            <div className="relative z-10 mx-auto flex min-h-[300px] xl:min-h-[320px] max-w-7xl items-center px-14 pt-6 pb-12">
              <div className="max-w-[490px] space-y-2">
                <div className="flex items-center gap-2">
                  <span className="h-[2px] w-5 bg-[#E6A03C]" />
                  <span className="text-[10.5px] font-extrabold tracking-[0.14em] text-[#111814] uppercase">
                    ABOUT US
                  </span>
                </div>

                <h1 className="font-serif text-[38px] xl:text-[42px] font-bold tracking-[-0.025em] leading-[1.08]">
                  <span className="text-[#114E1D]">About </span>
                  <span className="text-[#8F3D19]">Indus Dates</span>
                </h1>

                <div className="inline-block rounded-full bg-[#7A3B12] px-3.5 py-1 text-[11px] font-bold tracking-[0.01em] text-[#F4B41A] shadow-2xs">
                  A Legacy of Quality. A Commitment to Global Trade.
                </div>

                <p className="text-[13px] leading-[1.48] text-[#1C2620]">
                  Specializing in premium Pakistani dates, Indus Dates delivers
                  carefully processed, quality-graded products to international
                  markets, backed by export expertise and a commitment to global
                  standards.
                </p>

                {/* 2 Home-Style Buttons */}
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href="#roots-heritage"
                    className="group/btn inline-flex items-center gap-1.5 rounded-md bg-gradient-to-b from-[#176124] to-[#0E4619] px-4 py-2 text-xs font-bold text-white shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-md active:scale-[0.98]"
                  >
                    <span>Our Brand Story</span>
                    <ArrowRight className="h-3.5 w-3.5 text-white transition-transform duration-200 group-hover/btn:translate-x-1" />
                  </a>
                  <Link
                    href="/contact-us#quote-form"
                    className="group/btn inline-flex items-center gap-1.5 rounded-md border border-[#7A3B12]/60 bg-white/95 px-3.5 py-2 text-xs font-bold text-[#7A3B12] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7A3B12] hover:bg-white hover:shadow-sm active:scale-[0.98]"
                  >
                    <span>Request a Quote</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#7A3B12] transition-transform duration-200 group-hover/btn:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Overlapping 6-Item Desktop Strip (Home Style) */}
          <div className="relative z-20 mx-auto -mt-7 max-w-7xl px-8">
            <div className="grid grid-cols-6 divide-x divide-[#ECE7DC] rounded-xl border border-[#E6DFD1] bg-white px-2 py-3 shadow-[0_4px_16px_rgba(10,41,18,0.05)] transition-shadow duration-300 hover:shadow-[0_10px_24px_rgba(10,41,18,0.08)]">
              {[
                {
                  icon: Award,
                  title: "Aseel Dates Specialist",
                  sub: "4 Commercial Grades",
                },
                {
                  icon: MapPin,
                  title: "Khairpur Origin",
                  sub: "Sindh, Pakistan",
                },
                {
                  icon: ShieldCheck,
                  title: "Hygienic Processing",
                  sub: "Quality Inspection",
                },
                {
                  icon: Briefcase,
                  title: "Bulk Export Supply",
                  sub: "Container & FCL Orders",
                },
                {
                  icon: Package,
                  title: "Private Label",
                  sub: "Custom OEM Packaging",
                },
                {
                  icon: Globe,
                  title: "Global Distribution",
                  sub: "Top 50+ Countries",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="group/desk flex items-center gap-2.5 px-3.5 py-1 transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <Icon
                      strokeWidth={1.9}
                      className="h-7 w-7 shrink-0 text-[#175C23] transition-transform duration-200 group-hover/desk:scale-110 group-hover/desk:text-[#8F3D19]"
                    />
                    <div className="leading-tight min-w-0">
                      <p className="text-[11.5px] font-extrabold tracking-[-0.01em] text-[#111814] whitespace-nowrap transition-colors duration-200 group-hover/desk:text-[#0E4D1B]">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-[9.5px] font-medium text-[#637067] whitespace-nowrap">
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

      {/* 2. Our Roots & Heritage */}
      <section
        id="roots-heritage"
        ref={roots.ref}
        className="relative w-full overflow-hidden border-b border-[#EAE4D7] bg-[#FBF9F5] font-sans"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center lg:grid-cols-12">
          <div className="relative h-[260px] w-full sm:h-[340px] lg:col-span-6 lg:h-[420px]">
            <Image
              src="/about/Our Roots & Heritage 1.png"
              alt="Date palm orchards in Khairpur, Sindh with fresh Pakistani dates in wooden bowl"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              decoding="async"
              className="object-cover object-left lg:object-center"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 hidden w-28 bg-gradient-to-l from-[#FBF9F5] via-[#FBF9F5]/80 to-transparent lg:block"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#FBF9F5] to-transparent lg:hidden"
            />
          </div>

          <div
            className={`${roots.visible ? "roots-reveal" : "roots-hidden"
              } relative z-10 px-4 py-8 text-left sm:px-6 lg:col-span-6 lg:py-12 lg:pl-6 lg:pr-8`}
          >
            <h2 className="font-sans text-[28px] font-extrabold leading-[1.12] tracking-[-0.025em] sm:text-[36px] lg:text-[40px]">
              <span className="text-[#0E4D1B]">Our Roots &amp; </span>
              <span className="text-[#8F3D19]">Heritage</span>
            </h2>

            <div className="mt-2.5 flex items-center">
              <span className="h-[3px] w-14 rounded-l-full bg-[#0E4D1B]" />
              <span className="h-[3px] w-14 rounded-r-full bg-[#D9A136]" />
            </div>

            <p className="mt-4 max-w-[540px] text-[13.5px] font-medium leading-[1.62] text-[#2B352E] sm:text-[15px]">
              Our story begins in the heart of Sindh, Pakistan, particularly
              Khairpur - a region renowned for its rich date-growing heritage.
              Generations of cultivation, fertile lands and the expertise of local
              growers contribute to the distinctive taste, natural sweetness and
              exceptional character of Pakistani dates.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {ROOTS_TRUST_ITEMS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.line1 + item.line2}
                    style={{
                      animationDelay: roots.visible
                        ? `${120 + idx * 70}ms`
                        : "0ms",
                    }}
                    className={`${roots.visible ? "roots-reveal" : "roots-hidden"
                      } group flex flex-col items-center justify-center rounded-xl border border-[#EAE2D0] bg-white px-3 py-3.5 text-center shadow-[0_4px_12px_rgba(14,77,27,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-[#D9A136] hover:shadow-[0_10px_20px_rgba(14,77,27,0.09)]`}
                  >
                    <Icon
                      strokeWidth={1.8}
                      className="h-8 w-8 text-[#0E4D1B] transition-transform duration-200 group-hover:scale-110 group-hover:text-[#8F3D19]"
                    />
                    <span className="mt-2 text-[12.5px] font-extrabold leading-[1.2] text-[#111814]">
                      {item.line1}
                      <br />
                      {item.line2}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Our Leadership – Meet Our Core Team */}
      <section
        id="leadership"
        ref={team.ref}
        className="relative overflow-hidden border-b border-[#EAE4D7] bg-[#FBF9F5] py-9 font-sans sm:py-12"
      >
        <div className="pointer-events-none absolute -bottom-2 left-0 z-0 h-32 w-48 sm:h-40 sm:w-60 opacity-90">
          <Image
            src={LEAF_IMAGE_SRC}
            alt="Decorative palm leaf"
            fill
            sizes="240px"
            decoding="async"
            className="object-contain object-left-bottom"
          />
        </div>

        <div
          className={`${team.visible ? "about-visible" : "about-hidden"
            } relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`}
        >
          <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start">
            <div className="flex flex-col justify-start space-y-2.5 text-left lg:col-span-3 lg:pt-2">
              <div className="flex items-center gap-2">
                <span className="h-[2.5px] w-7 rounded-full bg-[#D9A136]" />
                <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0E4D1B]">
                  OUR LEADERSHIP
                </span>
              </div>

              <h2 className="font-sans text-[28px] font-extrabold leading-[1.08] tracking-[-0.025em] sm:text-[36px]">
                <span className="block text-[#0E4D1B]">Meet Our</span>
                <span className="block text-[#8F3D19]">Core Team</span>
              </h2>

              <div className="flex items-center pt-0.5">
                <span className="h-[3px] w-11 rounded-l-full bg-[#0E4D1B]" />
                <span className="h-[3px] w-11 rounded-r-full bg-[#D9A136]" />
              </div>

              <p className="pt-1 text-[13.5px] font-extrabold leading-snug text-[#0E4D1B]">
                A Team Behind Our Global Growth
              </p>

              <p className="text-[12px] font-medium leading-[1.58] text-[#2B352E]">
                Driven by JAK Gateway Pvt Ltd&apos;s business vision, our
                leadership brings together expertise in international trade,
                business development and global export operations, driving the
                growth of brands like Indus Dates across international markets.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-9 xl:grid-cols-4">
              {TEAM_MEMBERS.map((member, idx) => {
                const ExpertiseIcon =
                  idx === 0
                    ? Briefcase
                    : idx === 1
                      ? Handshake
                      : idx === 2
                        ? Settings
                        : Globe;

                return (
                  <article
                    key={member.name}
                    style={{
                      animationDelay: team.visible ? `${idx * 75}ms` : "0ms",
                    }}
                    className={`${team.visible ? "about-visible" : "about-hidden"
                      } group relative flex flex-col overflow-hidden rounded-[20px] border border-[#EAE4D7] bg-white shadow-[0_6px_18px_rgba(16,42,23,0.06)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#D9A136] hover:shadow-[0_16px_30px_rgba(14,77,27,0.13)]`}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#0E4D1B] via-[#D9A136] to-[#8F3D19] transition-transform duration-300 ease-out group-hover:scale-x-100"
                    />

                    <TeamAvatar member={member} />

                    <div className="bg-[#0E4D1B] px-3 py-2.5 text-center shadow-xs transition-colors duration-200 group-hover:bg-[#175C23]">
                      <h3 className="font-sans text-[15.5px] font-extrabold tracking-[0.01em] text-white">
                        {member.name}
                      </h3>
                    </div>

                    <div className="flex flex-1 flex-col items-center justify-between bg-white px-3.5 pt-3 pb-4 text-center">
                      <span className="inline-flex min-h-[30px] w-full items-center justify-center rounded-lg bg-[#8F3D19] px-2.5 py-1.5 text-[10.5px] font-extrabold leading-[1.2] text-white shadow-2xs">
                        {member.role}
                      </span>

                      <div className="my-2.5 h-[1px] w-4/5 bg-[#E5DEC9]" />

                      <div className="flex w-full items-center justify-center gap-2.5 text-left">
                        <ExpertiseIcon
                          strokeWidth={1.85}
                          className="h-5 w-5 shrink-0 text-[#0E4D1B] transition-transform duration-200 group-hover:scale-110 group-hover:text-[#8F3D19]"
                        />
                        <p className="text-[11.5px] font-semibold leading-[1.35] text-[#2B352E]">
                          {member.focus}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="mt-7 rounded-xl border border-[#EAE2D0] bg-[#F4EFE4] px-4 py-3.5 shadow-2xs">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:divide-x sm:divide-[#DDD5C4]">
              {LEADERSHIP_TRUST_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center justify-center gap-2.5 px-2 text-left"
                  >
                    <Icon
                      strokeWidth={2}
                      className="h-5 w-5 shrink-0 text-[#0E4D1B]"
                    />
                    <span className="text-[11.5px] font-extrabold leading-tight text-[#111814]">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Specialization */}
      <section
        id="specialization"
        ref={spec.ref}
        className="relative w-full overflow-hidden border-b border-[#EAE4D7] bg-[#FBF9F5] font-sans"
      >
        <div className="pointer-events-none absolute -top-2 -right-3 z-0 hidden h-28 w-44 sm:block opacity-90">
          <Image
            src={LEAF_IMAGE_SRC}
            alt="Decorative palm leaf"
            fill
            sizes="176px"
            decoding="async"
            className="object-contain object-right-top"
          />
        </div>

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center lg:grid-cols-12">
          <div className="relative h-[240px] w-full sm:h-[300px] lg:col-span-5 lg:h-[355px]">
            <Image
              src={SPECIALIZATION_HERO_IMAGE}
              alt="Premium Pakistani dates in wooden bowl with palm trees"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              decoding="async"
              className="object-cover object-left lg:object-center"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 hidden w-28 bg-gradient-to-l from-[#FBF9F5] via-[#FBF9F5]/75 to-transparent lg:block"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#FBF9F5] to-transparent lg:hidden"
            />
          </div>

          <div
            className={`${spec.visible ? "about-visible" : "about-hidden"
              } relative z-10 px-4 py-7 text-left sm:px-6 lg:col-span-7 lg:py-9 lg:pl-3 lg:pr-8`}
          >
            <h2 className="font-sans text-[28px] font-extrabold leading-[1.12] tracking-[-0.025em] sm:text-[36px] lg:text-[40px]">
              <span className="text-[#0E4D1B]">Our </span>
              <span className="text-[#8F3D19]">Specialization</span>
            </h2>

            <div className="mt-2 flex items-center">
              <span className="h-[3px] w-14 rounded-l-full bg-[#0E4D1B]" />
              <span className="h-[3px] w-14 rounded-r-full bg-[#D9A136]" />
            </div>

            <p className="mt-2.5 text-[14px] font-extrabold leading-snug text-[#0E4D1B] sm:text-[15.5px]">
              Premium Dates &amp; Innovative Date Products
            </p>

            <p className="mt-2 max-w-[660px] text-[12.5px] font-medium leading-[1.55] text-[#2B352E] sm:text-[13.5px]">
              Indus Dates specializes in a diverse range of premium dates,
              including Pakistani Aseel Dates (Select, GAQ, FAQ &amp; Industrial
              Grades), Begum Jungi (BJ), Turbat Mix, Organic Dates, and
              international varieties. Our product range also includes carefully
              processed date ingredients and value-added products for global
              wholesale, food manufacturing and export markets.
            </p>

            <div className="mt-5 flex flex-col gap-2.5 xl:flex-row xl:items-stretch">
              <div className="grid grid-cols-3 gap-2 xl:w-[37.5%]">
                {DATE_CATEGORIES.map((item, idx) => (
                  <div
                    key={item.title}
                    style={{
                      animationDelay: spec.visible ? `${70 + idx * 50}ms` : "0ms",
                    }}
                    className={`${spec.visible ? "about-visible" : "about-hidden"
                      }`}
                  >
                    <Link
                      href={item.href}
                      className="group relative flex h-full flex-col items-center justify-between overflow-hidden rounded-xl border border-[#EAE2D0] bg-[#FAF6EE] p-1.5 text-center shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D9A136] hover:bg-white hover:shadow-[0_10px_20px_rgba(14,77,27,0.1)]"
                    >
                      <div className="relative h-[54px] w-full overflow-hidden rounded-lg bg-white">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="120px"
                          decoding="async"
                          className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <span className="mt-1.5 flex min-h-[28px] items-center justify-center px-0.5 text-[10px] font-extrabold leading-[1.15] text-[#0E4D1B] group-hover:text-[#8F3D19]">
                        {item.title.replace(" ", "\n")}
                      </span>
                    </Link>
                  </div>
                ))}
              </div>

              <div
                aria-hidden="true"
                className="hidden w-[1px] bg-[#E5DEC9] xl:block"
              />

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-5 xl:flex-1">
                {VALUE_ADDED_CATEGORIES.map((item, idx) => (
                  <div
                    key={item.title}
                    style={{
                      animationDelay: spec.visible
                        ? `${220 + idx * 50}ms`
                        : "0ms",
                    }}
                    className={`${spec.visible ? "about-visible" : "about-hidden"
                      }`}
                  >
                    <Link
                      href={item.href}
                      className="group relative flex h-full flex-col items-center justify-between overflow-hidden rounded-xl border border-[#EAE2D0] bg-[#FAF6EE] p-1.5 text-center shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D9A136] hover:bg-white hover:shadow-[0_10px_20px_rgba(14,77,27,0.1)]"
                    >
                      <div className="relative h-[54px] w-full overflow-hidden rounded-lg bg-white">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="120px"
                          decoding="async"
                          className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <span className="mt-1.5 flex min-h-[28px] items-center justify-center px-0.5 text-[10px] font-extrabold leading-[1.15] text-[#0E4D1B] group-hover:text-[#8F3D19]">
                        {item.title.replace(" ", "\n")}
                      </span>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Our Mission & Vision */}
      <section
        id="mission-vision"
        ref={mission.ref}
        className="relative w-full overflow-hidden border-b border-[#EAE4D7] bg-[#FBF9F5] font-sans"
      >
        <div className="pointer-events-none absolute -top-2 -right-3 z-0 hidden h-28 w-44 sm:block opacity-90">
          <Image
            src={LEAF_IMAGE_SRC}
            alt="Decorative palm leaf"
            fill
            sizes="176px"
            decoding="async"
            className="object-contain object-right-top"
          />
        </div>

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center lg:grid-cols-12">
          <div className="relative h-[240px] w-full sm:h-[300px] lg:col-span-5 lg:h-[350px]">
            <Image
              src="/about/Our Mission & Vision.jpeg"
              alt="Sunset over date palm groves with fresh dates in wooden bowl"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              decoding="async"
              className="object-cover object-left lg:object-center"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 hidden w-28 bg-gradient-to-l from-[#FBF9F5] via-[#FBF9F5]/75 to-transparent lg:block"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#FBF9F5] to-transparent lg:hidden"
            />
          </div>

          <div
            className={`${mission.visible ? "about-visible" : "about-hidden"
              } relative z-10 px-4 py-7 text-left sm:px-6 lg:col-span-7 lg:py-9 lg:pl-3 lg:pr-8`}
          >
            <h2 className="font-sans text-[28px] font-extrabold leading-[1.12] tracking-[-0.025em] sm:text-[36px] lg:text-[40px]">
              <span className="text-[#0E4D1B]">Our Mission &amp; </span>
              <span className="text-[#8F3D19]">Vision</span>
            </h2>

            <div className="mt-2 flex items-center">
              <span className="h-[3px] w-14 rounded-l-full bg-[#0E4D1B]" />
              <span className="h-[3px] w-16 rounded-r-full bg-[#D9A136]" />
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-stretch">
              <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#EAE2D0] bg-[#FAF6EE] p-4 shadow-[0_3px_12px_rgba(14,77,27,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D9A136] hover:bg-white hover:shadow-[0_12px_24px_rgba(14,77,27,0.09)]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] origin-left scale-x-0 bg-gradient-to-r from-[#0E4D1B] via-[#D9A136] to-[#8F3D19] transition-transform duration-300 group-hover:scale-x-100"
                />
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E6DEC8] bg-[#F4EFE4] text-[#0E4D1B] transition-colors group-hover:bg-[#0E4D1B] group-hover:text-white">
                    <Target className="h-6 w-6 stroke-[2]" />
                  </div>
                  <div className="inline-flex rounded-lg bg-[#0E4D1B] px-4 py-2 text-[15.5px] font-extrabold leading-none text-white shadow-xs">
                    Our Mission
                  </div>
                </div>
                <p className="mt-3.5 text-[13.5px] font-medium leading-[1.54] text-[#1F2923] sm:text-[14.5px]">
                  To deliver premium-quality Pakistani dates to international
                  markets through consistent quality, responsible business
                  practices and a commitment to supporting Pakistan&apos;s date
                  industry.
                </p>
              </div>

              <div
                aria-hidden="true"
                className="hidden w-[2px] self-stretch rounded-full bg-[#D9A136]/75 sm:block"
              />

              <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#EAE2D0] bg-[#FAF6EE] p-4 shadow-[0_3px_12px_rgba(14,77,27,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D9A136] hover:bg-white hover:shadow-[0_12px_24px_rgba(14,77,27,0.09)]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] origin-left scale-x-0 bg-gradient-to-r from-[#0E4D1B] via-[#D9A136] to-[#8F3D19] transition-transform duration-300 group-hover:scale-x-100"
                />
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E6DEC8] bg-[#F4EFE4] text-[#0E4D1B] transition-colors group-hover:bg-[#0E4D1B] group-hover:text-white">
                    <Eye className="h-6 w-6 stroke-[2]" />
                  </div>
                  <div className="inline-flex rounded-lg bg-[#0E4D1B] px-4 py-2 text-[15.5px] font-extrabold leading-none text-white shadow-xs">
                    Our Vision
                  </div>
                </div>
                <p className="mt-3.5 text-[13.5px] font-medium leading-[1.54] text-[#1F2923] sm:text-[14.5px]">
                  To establish Indus Dates as a globally recognized and trusted
                  Pakistani dates brand, known for product excellence,
                  authenticity and lasting international partnerships.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Our Global Presence */}
      <section
        id="global-presence"
        ref={global.ref}
        className="relative w-full overflow-hidden border-b-[8px] border-[#0E4D1B] bg-[#FBF9F5] py-9 font-sans sm:py-12"
      >
        <div
          className={`${global.visible ? "about-visible" : "about-hidden"
            } mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`}
        >
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="flex flex-col items-center justify-center lg:col-span-3 lg:border-r lg:border-[#DDD5C4] lg:pr-5">
              <div className="relative h-44 w-44">
                <Image
                  src="/footer-logo.png"
                  alt="Indus Dates — Premium by Nature"
                  fill
                  sizes="176px"
                  decoding="async"
                  className="object-contain"
                />
              </div>
              <span className="mt-1 inline-flex items-center rounded-full border border-[#E5C158] bg-[#4A1C12] px-3.5 py-1 text-[10px] font-bold tracking-wide text-[#FFD800] shadow-xs">
                A Brand of JAK Gateway (Pvt) Ltd.
              </span>
            </div>

            <div className="space-y-2 text-left lg:col-span-5 lg:pl-2">
              <div className="flex items-center gap-2">
                <span className="h-[2.5px] w-7 rounded-full bg-[#D9A136]" />
                <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0E4D1B]">
                  OUR GLOBAL PRESENCE
                </span>
              </div>

              <h2 className="font-sans text-[28px] font-extrabold leading-[1.1] tracking-[-0.025em] sm:text-[38px]">
                <span className="text-[#0E4D1B]">Our Global </span>
                <span className="text-[#8F3D19]">Presence</span>
              </h2>

              <p className="text-[13.5px] font-bold text-[#0E4D1B]">
                Connecting Markets. Expanding Global Reach.
              </p>

              <p className="text-[12.5px] font-medium leading-[1.58] text-[#2B352E] sm:text-[13.5px]">
                JAK Gateway operates through an expanding international business
                network, supporting global trade and the distribution of premium
                Pakistani products under its brand portfolio, including Indus
                Dates. With an established presence in key markets and plans for
                further expansion, we are building international business
                connections to serve customers across borders.
              </p>
            </div>

            <div className="relative h-40 w-full sm:h-44 lg:col-span-4">
              <Image
                src="/footer-map.png"
                alt="JAK Gateway global business network map"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                decoding="async"
                className="object-contain object-center"
              />
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {GLOBAL_OFFICES.map((office, idx) => {
              const isOperational = office.status === "Operational";
              return (
                <article
                  key={office.country}
                  style={{
                    animationDelay: global.visible ? `${idx * 70}ms` : "0ms",
                  }}
                  className={`${global.visible ? "about-visible" : "about-hidden"
                    } group relative flex flex-col overflow-hidden rounded-[20px] border border-[#EAE4D7] bg-white shadow-[0_6px_18px_rgba(16,42,23,0.06)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#D9A136] hover:shadow-[0_14px_28px_rgba(14,77,27,0.12)]`}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2.5px] origin-left scale-x-0 bg-gradient-to-r from-[#0E4D1B] via-[#D9A136] to-[#8F3D19] transition-transform duration-300 group-hover:scale-x-100"
                  />

                  <div className="relative h-28 w-full overflow-hidden bg-[#EFECE4]">
                    <Image
                      src={office.cityImage}
                      alt={`${office.country} — ${office.city}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 33vw, 20vw"
                      decoding="async"
                      className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-3.5">
                    <div className="flex items-center gap-2.5">
                      <Image
                        src={office.flagUrl}
                        alt={`${office.country} flag`}
                        width={46}
                        height={32}
                        unoptimized
                        className="h-8 w-11 shrink-0 rounded-[4px] object-cover shadow-xs ring-1 ring-black/10"
                      />
                      <span
                        aria-hidden="true"
                        className="h-9 w-[1.5px] shrink-0 bg-[#D9A136]"
                      />
                      <div className="text-left leading-tight">
                        <h3 className="text-[15px] font-extrabold text-[#0E4D1B]">
                          {office.country}
                        </h3>
                        <p className="mt-0.5 text-[11.5px] font-medium text-[#2B352E]">
                          {office.city}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 flex min-h-[38px] items-center justify-center rounded-lg bg-[#0E4D1B] px-2.5 py-1.5 text-center text-[11px] font-extrabold leading-tight text-white">
                      {office.entity}
                    </div>

                    <div className="mt-2.5 flex justify-center">
                      <span
                        className={`inline-flex w-[88%] items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-extrabold ${isOperational
                          ? "bg-[#E9F1E4] text-[#0E4D1B]"
                          : "bg-[#FAF0CA] text-[#7A3B12]"
                          }`}
                      >
                        {isOperational ? (
                          <CheckCircle2 className="h-4 w-4 shrink-0 fill-[#0E4D1B] text-white" />
                        ) : (
                          <Clock className="h-4 w-4 shrink-0 text-[#8F3D19]" />
                        )}
                        <span>{office.status}</span>
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Why Choose Indus Dates + Partner CTA */}
      <section
        id="why-choose-us"
        ref={whyUs.ref}
        className="relative w-full overflow-hidden border-b border-[#EAE4D7] bg-[#FBF9F5] font-sans"
      >
        <div
          className={`${whyUs.visible ? "about-visible" : "about-hidden"
            } mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10`}
        >
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="relative h-[220px] w-full overflow-hidden rounded-2xl border border-[#EAE2D0] sm:h-[260px] lg:col-span-4 lg:h-[295px]">
              <Image
                src="/mobile-hero.jpg"
                alt="Freshly graded Pakistani dates in wooden bowl"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                decoding="async"
                className="object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 hidden w-20 bg-gradient-to-l from-[#FBF9F5] via-[#FBF9F5]/75 to-transparent lg:block"
              />
            </div>

            <div className="space-y-2.5 text-left lg:col-span-5">
              <h2 className="font-sans text-[28px] font-extrabold leading-[1.12] tracking-[-0.025em] sm:text-[36px]">
                <span className="text-[#0E4D1B]">Why Choose </span>
                <span className="text-[#8F3D19]">Indus Dates?</span>
              </h2>

              <div className="flex items-center">
                <span className="h-[3px] w-14 rounded-l-full bg-[#0E4D1B]" />
                <span className="h-[3px] w-16 rounded-r-full bg-[#D9A136]" />
              </div>

              <p className="text-[14px] font-extrabold leading-snug text-[#0E4D1B] sm:text-[15px]">
                Your Trusted Partner for Premium Pakistani Dates.
              </p>

              <p className="text-[12.5px] font-medium leading-[1.55] text-[#2B352E] sm:text-[13px]">
                From authentic Pakistani origins to international export markets,
                Indus Dates combines product variety, quality-focused processing
                and dependable export services to meet the needs of global
                buyers.
              </p>

              <h3 className="pt-0.5 text-[11.5px] font-extrabold uppercase tracking-[0.12em] text-[#8F3D19]">
                Why Choose Us?
              </h3>

              <ul className="space-y-2 text-[13px] font-bold text-[#141C17] sm:text-[14px]">
                {WHY_CHOOSE_ITEMS.map((point) => (
                  <li key={point} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-5 w-5 shrink-0 fill-[#0E4D1B] text-white" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col items-center justify-center gap-2.5 rounded-2xl border border-[#EAE2D0] bg-[#FAF6EE] p-5 text-center shadow-2xs lg:col-span-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E9F1E4] text-[#0E4D1B]">
                <Handshake strokeWidth={1.9} className="h-7 w-7" />
              </div>

              <h3 className="font-sans text-[19px] font-extrabold leading-tight text-[#0E4D1B]">
                Partner With Indus Dates
              </h3>
              <p className="max-w-[270px] text-[12px] font-medium leading-[1.5] text-[#2B352E]">
                We welcome importers, distributors, wholesalers and private label
                partners worldwide to build lasting business relationships.
              </p>
              <Link
                href="/contact-us#quote-form"
                className="group mt-1 inline-flex items-center gap-2 rounded-xl bg-[#0E4D1B] px-5 py-2.5 text-[12px] font-extrabold uppercase tracking-[0.04em] text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#175C23] hover:shadow-md"
              >
                <span>Become a Partner</span>
                <ArrowRight className="h-4 w-4 text-[#F4B41A] transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-[#EAE2D0] bg-[#F4EFE4] px-4 py-3.5">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:divide-x lg:divide-[#DDD5C4]">
              {WHY_TRUST_BAR.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.line1 + item.line2}
                    className="flex items-center justify-center gap-2 px-2 text-left"
                  >
                    <Icon strokeWidth={2} className="h-5 w-5 shrink-0 text-[#0E4D1B]" />
                    <span className="text-[11px] font-extrabold leading-[1.2] text-[#111814]">
                      {item.line1}
                      <br />
                      {item.line2}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 8. CTA — Let's Grow Together */}
      <section className="relative w-full overflow-hidden bg-[#072E11] font-sans text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, #062C0F 0%, #0A4016 48%, #072E11 100%)",
          }}
        />

        <div
          aria-hidden="true"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 55%, rgba(0,0,0,0) 100%)",
            maskImage:
              "linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 55%, rgba(0,0,0,0) 100%)",
          }}
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-[36%] lg:block"
        >
          <Image
            src="/mobile-hero.jpg"
            alt="Premium Pakistani dates in wooden bowl"
            fill
            sizes="36vw"
            decoding="async"
            className="object-cover object-left"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-9 pb-12 sm:px-6 lg:grid lg:grid-cols-12 lg:items-center lg:px-8 lg:pt-11 lg:pb-14">
          <div className="hidden lg:col-span-3 lg:block" />

          <div className="flex flex-col items-center text-center lg:col-span-9">
            <div className="flex w-full max-w-2xl items-center justify-center gap-3">
              <span className="hidden h-[2px] flex-1 rounded-full bg-[#D9A136]/75 sm:block" />
              <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.12em] text-white sm:text-[12px]">
                <Container className="h-4 w-4 shrink-0 text-[#F5D227]" />
                <span>
                  Looking to Import{" "}
                  <span className="text-[#F5D227]">
                    Premium Pakistani Dates
                  </span>
                  ?
                </span>
              </div>
              <span className="hidden h-[2px] flex-1 rounded-full bg-[#D9A136]/75 sm:block" />
            </div>

            <h2 className="mt-2 font-sans text-[34px] font-extrabold leading-[1.08] tracking-[-0.025em] sm:text-[44px] lg:text-[48px]">
              <span className="text-white">Let&apos;s Grow </span>
              <span className="text-[#F5D227]">Together</span>
            </h2>

            <p className="mt-3.5 max-w-[670px] text-[13.5px] font-medium leading-[1.58] text-[#E5EFE7] sm:text-[15px]">
              Partner with Indus Dates for premium Pakistani dates, competitive
              export pricing and consistent quality. Discover dependable export
              solutions tailored to international importers and distributors.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/contact-us#quote-form"
                className="group inline-flex items-center gap-2 rounded-xl border border-[#FF6B74]/70 bg-gradient-to-r from-[#E11D2A] to-[#B9121D] px-6 py-3 text-[12.5px] font-extrabold uppercase tracking-[0.04em] text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-lg sm:text-[13px]"
              >
                <Container className="h-4 w-4 shrink-0 text-white" />
                <span>Request Your Wholesale Quote</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/contact-us"
                className="group inline-flex items-center gap-2 rounded-xl border border-white/40 bg-[#083814]/90 px-6 py-3 text-[12.5px] font-extrabold uppercase tracking-[0.04em] text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F5D227]/70 hover:bg-[#0B471A] sm:text-[13px]"
              >
                <Headphones className="h-4 w-4 shrink-0 text-[#F5D227]" />
                <span>Contact Our Export Team</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="mt-7 w-full max-w-4xl rounded-xl border border-white/20 bg-[#06280E]/80 px-4 py-3.5 backdrop-blur-[2px]">
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-white/20">
                {CTA_TRUST_BAR.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.line1 + item.line2}
                      className={`flex items-center justify-center gap-2 px-2 text-left ${idx === CTA_TRUST_BAR.length - 1
                        ? "col-span-2 sm:col-span-1"
                        : ""
                        }`}
                    >
                      <Icon
                        strokeWidth={2}
                        className="h-5 w-5 shrink-0 text-[#F5D227]"
                      />
                      <span className="text-[11px] font-bold leading-[1.2] text-white">
                        {item.line1}
                        <br />
                        {item.line2}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-4 overflow-hidden leading-none"
        >
          <svg
            viewBox="0 0 1440 36"
            preserveAspectRatio="none"
            className="h-full w-full"
          >
            <path
              d="M0,18 Q480,0 960,22 T1440,14 L1440,36 L0,36 Z"
              fill="#D9A136"
              opacity="0.95"
            />
          </svg>
        </div>
      </section>
    </main>
  );
}