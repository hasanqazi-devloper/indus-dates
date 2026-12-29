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
  type LucideIcon,
} from "lucide-react";

interface TeamMember {
  name: string;
  role: string;
  focus: string;
  icon: LucideIcon;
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

const SPECIALIZATION_HERO_IMAGE = "/about/Our Specialization 2.jpeg";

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
    icon: Briefcase,
    photo: "/about/Aamir.jpeg",
    fallbackPhoto: "/testimonials/Mark Masten.jpeg",
  },
  {
    name: "Roshan Ali",
    role: "Director – Business Development",
    focus: "Strategic Partnerships & Market Development",
    icon: Handshake,
    photo: "/about/Roshan.jpeg",
    fallbackPhoto: "/testimonials/Khalid Al Mansoori.jpeg",
  },
  {
    name: "Muhammad Nasir",
    role: "Director – Operations",
    focus: "Supply Chain, Logistics & Export Operations",
    icon: Settings,
    photo: "/about/Nasir.jpeg",
    fallbackPhoto: "/testimonials/Thomas Becker.jpeg",
  },
  {
    name: "Sareena Khan",
    role: "Director – Export Division",
    focus: "Client Relations & International Market Development",
    icon: Globe,
    photo: "/about/Khan.jpeg",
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
    image: "/about/Pakistani Dates.jpeg",
    href: "/our-dates#pakistani-dates",
    group: "dates",
  },
  {
    title: "Saudi Dates",
    image: "/about/Saudi Dates.jpeg",
    href: "/our-dates#saudi-dates",
    group: "dates",
  },
  {
    title: "Irani Dates",
    image: "/about/Iranian Dates.jpeg",
    href: "/our-dates#irani-dates",
    group: "dates",
  },
];

const VALUE_ADDED_CATEGORIES: SpecializationCategory[] = [
  {
    title: "Chopped Dates",
    image: "/about/Chopped Diced Dates.jpeg",
    href: "/dates-products#diced-dates",
    group: "products",
  },
  {
    title: "Date Paste",
    image: "/about/Date Paste.jpeg",
    href: "/dates-products#date-paste",
    group: "products",
  },
  {
    title: "Date Powder",
    image: "/about/Date Powder.jpeg",
    href: "/dates-products#powder-syrup",
    group: "products",
  },
  {
    title: "Date Syrup",
    image: "/about/Date Syrup.jpeg",
    href: "/dates-products#powder-syrup",
    group: "products",
  },
  {
    title: "Center Cut Dates",
    image: "/about/Center Cut Date.jpeg",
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
    cityImage: "/about/American Austin 1.jpeg",
  },
  {
    country: "Pakistan",
    city: "Karachi, Sindh",
    entity: "JAK Gateway (Pvt) Ltd.",
    status: "Operational",
    flagUrl: "https://flagcdn.com/w80/pk.png",
    cityImage: "/about/Mazar E Quaid 2.jpeg",
  },
  {
    country: "Netherlands",
    city: "Amsterdam",
    entity: "JAK Gateway B.V.",
    status: "Operational",
    flagUrl: "https://flagcdn.com/w80/nl.png",
    cityImage: "/about/Netherlands Amsterdam 3.jpeg",
  },
  {
    country: "Sri Lanka",
    city: "Colombo",
    entity: "JAK Gateway (Pvt) Ltd.",
    status: "Coming Soon",
    flagUrl: "https://flagcdn.com/w80/lk.png",
    cityImage: "/about/Lotus Tower Sri Lanka 4.jpeg",
  },
  {
    country: "UAE",
    city: "Dubai",
    entity: "JAK Gateway FZCO",
    status: "Coming Soon",
    flagUrl: "https://flagcdn.com/w80/ae.png",
    cityImage: "/about/Burj Khalifa 3.jpeg",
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
  { icon: PackageCheck, line1: "Bulk", line2: "Supply" },
  { icon: Handshake, line1: "Wholesale", line2: "Pricing" },
  { icon: Globe, line1: "Export", line2: "Solutions" },
  { icon: CalendarCheck, line1: "Long-Term", line2: "Supply" },
];

function useScrollReveal(threshold = 0.12) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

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
      { threshold, rootMargin: "0px 0px -40px 0px" }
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
        loading="lazy"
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

function GlobalBrandLogo() {
  const [logoSrc, setLogoSrc] = useState("/footer-logo.png");

  return (
    <div className="relative flex h-52 w-52 sm:h-56 sm:w-56 items-center justify-center rounded-2xl border border-[#EAE4D7] bg-white p-3 shadow-[0_8px_22px_rgba(14,77,27,0.07)]">
      <Image
        src={logoSrc}
        alt="Indus Dates — Premium by Nature"
        fill
        sizes="224px"
        loading="lazy"
        decoding="async"
        onError={() => {
          if (logoSrc !== "/logo.png") setLogoSrc("/logo.png");
        }}
        className="object-contain p-3"
      />
    </div>
  );
}

function OfficeFlag({ office }: { office: GlobalOffice }) {
  const [flagSrc, setFlagSrc] = useState(office.flagUrl);

  return (
    <Image
      src={flagSrc}
      alt={`${office.country} flag`}
      width={46}
      height={32}
      unoptimized
      loading="lazy"
      decoding="async"
      onError={() => {
        if (flagSrc !== "/fav.png") setFlagSrc("/fav.png");
      }}
      className="h-8 w-11 shrink-0 rounded-[4px] object-cover shadow-xs ring-1 ring-black/10"
    />
  );
}

export default function AboutClient() {
  const roots = useScrollReveal();
  const team = useScrollReveal();
  const spec = useScrollReveal();
  const mission = useScrollReveal();
  const global = useScrollReveal();
  const whyUs = useScrollReveal();
  const cta = useScrollReveal();

  return (
    <div className="w-full overflow-x-clip bg-[#FBF9F5] font-sans text-[#141C17]">
      <style jsx>{`
        @keyframes aboutFadeUp {
          0% {
            opacity: 0;
            transform: translate3d(0, 16px, 0);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }
        @keyframes aboutFadeLeft {
          0% {
            opacity: 0;
            transform: translate3d(-18px, 0, 0);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }
        .about-hidden {
          opacity: 0;
          transform: translate3d(0, 16px, 0);
        }
        .about-visible {
          animation: aboutFadeUp 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .about-hidden-left {
          opacity: 0;
          transform: translate3d(-18px, 0, 0);
        }
        .about-visible-left {
          animation: aboutFadeLeft 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @media (prefers-reduced-motion: reduce) {
          .about-hidden,
          .about-visible,
          .about-hidden-left,
          .about-visible-left {
            opacity: 1 !important;
            transform: none !important;
            animation: none !important;
          }
        }
      `}</style>

      {/* 1. Hero */}
      <section
        id="about-hero"
        className="relative w-full overflow-x-clip bg-[#FBF9F5] pb-6 lg:pb-7 font-sans"
      >
        {/* Mobile Layout (< lg) */}
        <div className="block lg:hidden w-full">
          <div className="relative h-[215px] sm:h-[250px] w-full overflow-hidden bg-[#072E11]">
            <Image
              src="/about/About US Hero Banner.jpeg"
              alt="About Indus Dates — Premium Pakistani Dates from Khairpur, Sindh"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[78%_66%]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-10 bg-gradient-to-t from-[#072E11]/85 via-[#072E11]/35 to-transparent"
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

            <p className="mt-1.5 font-serif text-[27px] sm:text-[31px] font-bold tracking-[-0.025em] leading-[1.1]">
              <span className="text-[#114E1D]">About </span>
              <span className="text-[#8F3D19]">Indus Dates</span>
            </p>

            <div className="mt-2 inline-block rounded-full bg-[#7A3B12] px-3.5 py-1 text-[10.5px] sm:text-[11px] font-bold tracking-[0.01em] text-[#F4B41A] shadow-2xs">
              A Legacy of Quality. A Commitment to Global Trade.
            </div>

            <p className="mt-2 text-[12.5px] sm:text-[13px] leading-[1.48] text-[#1C2620]">
              Specializing in premium Pakistani dates, Indus Dates delivers carefully
              processed, quality-graded products to international markets, backed by
              export expertise and a commitment to global standards.
            </p>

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
                    <div className="min-w-0 leading-tight">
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

        {/* Desktop Layout (>= lg) */}
        <div className="hidden lg:block overflow-x-clip">
          <div className="relative min-h-[320px] xl:min-h-[340px] w-full overflow-hidden border-b border-[#1E4725] bg-[#072E11]">
            <Image
              src="/about/About US Hero Banner.jpeg"
              alt="About Indus Dates — Premium Pakistani Dates from Khairpur, Sindh"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[85%_72%]"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[5]"
              style={{
                background:
                  "linear-gradient(90deg, rgba(6,44,15,0.97) 0%, rgba(10,64,22,0.92) 36%, rgba(10,64,22,0.48) 54%, rgba(10,64,22,0) 68%)",
              }}
            />

            <div className="relative z-10 mx-auto flex min-h-[320px] xl:min-h-[340px] max-w-7xl items-center px-14 pt-6 pb-12">
              <div className="about-visible max-w-[490px] space-y-2">
                <div className="flex items-center gap-2">
                  <span className="h-[2px] w-5 bg-[#E6A03C]" />
                  <span className="text-[10.5px] font-extrabold tracking-[0.14em] text-[#F4B41A] uppercase">
                    ABOUT US
                  </span>
                </div>

                <h1 className="font-serif text-[42px] xl:text-[46px] font-bold tracking-[-0.025em] leading-[1.08]">
                  <span className="text-white">About </span>
                  <span className="text-[#F4B41A]">Indus Dates</span>
                </h1>

                <div className="inline-block rounded-full border border-[#F4B41A]/35 bg-[#7A3B12] px-3.5 py-1 text-[11px] font-bold tracking-[0.01em] text-[#F4B41A] shadow-2xs">
                  A Legacy of Quality. A Commitment to Global Trade.
                </div>

                <p className="text-[13px] leading-[1.48] text-[#E5EFE7]">
                  Specializing in premium Pakistani dates, Indus Dates delivers
                  carefully processed, quality-graded products to international
                  markets, backed by export expertise and a commitment to global
                  standards.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href="#roots-heritage"
                    className="group/btn inline-flex items-center gap-1.5 rounded-md bg-gradient-to-b from-[#1E7A2F] to-[#114E1D] border border-[#F4B41A]/40 px-4 py-2 text-xs font-bold text-white shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-md active:scale-[0.98]"
                  >
                    <span>Our Brand Story</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#F4B41A] transition-transform duration-200 group-hover/btn:translate-x-1" />
                  </a>
                  <Link
                    href="/contact-us#quote-form"
                    className="group/btn inline-flex items-center gap-1.5 rounded-md border border-white/50 bg-white/95 px-3.5 py-2 text-xs font-bold text-[#7A3B12] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F4B41A] hover:bg-white hover:shadow-sm active:scale-[0.98]"
                  >
                    <span>Request a Quote</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#7A3B12] transition-transform duration-200 group-hover/btn:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-20 mx-auto -mt-7 max-w-7xl px-8">
            <div className="grid grid-cols-3 xl:grid-cols-6 divide-y xl:divide-y-0 xl:divide-x divide-[#EAE4D7] rounded-xl border border-[#EAE4D7] bg-white px-2 py-3 shadow-[0_4px_16px_rgba(10,41,18,0.05)] transition-shadow duration-300 hover:shadow-[0_10px_24px_rgba(10,41,18,0.08)]">
              {[
                { icon: Award, title: "Aseel Dates Specialist", sub: "4 Commercial Grades" },
                { icon: MapPin, title: "Khairpur Origin", sub: "Sindh, Pakistan" },
                { icon: ShieldCheck, title: "Hygienic Processing", sub: "Quality Inspection" },
                { icon: Briefcase, title: "Bulk Export Supply", sub: "Container & FCL Orders" },
                { icon: Package, title: "Private Label", sub: "Custom OEM Packaging" },
                { icon: Globe, title: "Global Distribution", sub: "Top 50+ Countries" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="group/desk flex items-center gap-2 px-2.5 py-1 transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <Icon
                      strokeWidth={1.9}
                      className="h-6 w-6 shrink-0 text-[#175C23] transition-transform duration-200 group-hover/desk:scale-110 group-hover/desk:text-[#8F3D19]"
                    />
                    <div className="min-w-0 leading-tight">
                      <p className="text-[11px] font-extrabold tracking-[-0.01em] text-[#111814] truncate transition-colors duration-200 group-hover/desk:text-[#0E4D1B]">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-[9.5px] font-medium text-[#637067] truncate">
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
        className="relative w-full overflow-x-clip border-b border-[#EAE4D7] bg-[#FBF9F5] py-9 font-sans sm:py-12"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-7 px-4 sm:px-6 lg:grid-cols-12 lg:gap-9 lg:px-8">
          <div
            className={`${roots.visible ? "about-visible-left" : "about-hidden-left"} group relative h-[260px] w-full overflow-hidden rounded-2xl border border-[#EAE4D7] bg-white shadow-[0_10px_28px_rgba(14,77,27,0.08)] sm:h-[340px] lg:col-span-6 lg:h-[400px]`}
          >
            <Image
              src="/about/Our Roots  Heritage 1.jpeg"
              alt="Date palm orchards in Khairpur, Sindh with fresh Pakistani dates in wooden bowl"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              loading="lazy"
              decoding="async"
              className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <span className="pointer-events-none absolute bottom-3 left-3 rounded-lg bg-[#072E11]/90 px-3 py-1 text-[10.5px] font-bold tracking-wide text-[#F5D227] shadow-xs">
              Khairpur, Sindh — Origin Groves
            </span>
          </div>

          <div
            style={{ animationDelay: roots.visible ? "90ms" : "0ms" }}
            className={`${roots.visible ? "about-visible" : "about-hidden"} relative z-10 text-left lg:col-span-6`}
          >
            <h2 className="font-sans text-[26px] font-extrabold leading-[1.12] tracking-[-0.025em] sm:text-[34px] lg:text-[38px]">
              <span className="text-[#0E4D1B]">Our Roots &amp; </span>
              <span className="text-[#8F3D19]">Heritage</span>
            </h2>

            <div className="mt-2.5 flex items-center">
              <span className="h-[3px] w-14 rounded-l-full bg-[#0E4D1B]" />
              <span className="h-[3px] w-14 rounded-r-full bg-[#D9A136]" />
            </div>

            <p className="mt-4 max-w-[560px] text-[13px] font-medium leading-[1.62] text-[#2B352E] sm:text-[14.5px]">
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
                      animationDelay: roots.visible ? `${150 + idx * 65}ms` : "0ms",
                    }}
                    className={`${roots.visible ? "about-visible" : "about-hidden"} group flex flex-col items-center justify-center rounded-xl border border-[#EAE4D7] bg-white px-3 py-3.5 text-center shadow-[0_4px_12px_rgba(14,77,27,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-[#D9A136] hover:shadow-[0_10px_20px_rgba(14,77,27,0.09)]`}
                  >
                    <Icon
                      strokeWidth={1.8}
                      className="h-8 w-8 text-[#0E4D1B] transition-transform duration-200 group-hover:scale-110 group-hover:text-[#8F3D19]"
                    />
                    <span className="mt-2 text-[12px] font-extrabold leading-[1.2] text-[#111814]">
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
        className="relative overflow-x-clip border-b border-[#EAE4D7] bg-[#FBF9F5] py-9 font-sans sm:py-12"
      >
        <div
          className={`${team.visible ? "about-visible" : "about-hidden"} relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`}
        >
          <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start">
            <div className="flex flex-col justify-start space-y-2.5 text-left lg:col-span-3 lg:pt-2">
              <div className="flex items-center gap-2">
                <span className="h-[2.5px] w-7 rounded-full bg-[#D9A136]" />
                <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0E4D1B]">
                  OUR LEADERSHIP
                </span>
              </div>

              <h2 className="font-sans text-[26px] font-extrabold leading-[1.08] tracking-[-0.025em] sm:text-[34px]">
                <span className="block text-[#0E4D1B]">Meet Our</span>
                <span className="block text-[#8F3D19]">Core Team</span>
              </h2>

              <div className="flex items-center pt-0.5">
                <span className="h-[3px] w-11 rounded-l-full bg-[#0E4D1B]" />
                <span className="h-[3px] w-11 rounded-r-full bg-[#D9A136]" />
              </div>

              <p className="pt-1 text-[13px] font-extrabold leading-snug text-[#0E4D1B]">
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
                const ExpertiseIcon = member.icon;

                return (
                  <article
                    key={member.name}
                    style={{
                      animationDelay: team.visible ? `${80 + idx * 75}ms` : "0ms",
                    }}
                    className={`${team.visible ? "about-visible" : "about-hidden"} group relative flex flex-col overflow-hidden rounded-[20px] border border-[#EAE4D7] bg-white shadow-[0_6px_18px_rgba(16,42,23,0.06)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#D9A136] hover:shadow-[0_16px_30px_rgba(14,77,27,0.13)]`}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#0E4D1B] via-[#D9A136] to-[#8F3D19] transition-transform duration-300 ease-out group-hover:scale-x-100"
                    />

                    <TeamAvatar member={member} />

                    <div className="bg-[#0E4D1B] px-3 py-2.5 text-center shadow-xs transition-colors duration-200 group-hover:bg-[#175C23]">
                      <h3 className="font-sans text-[14.5px] font-extrabold tracking-[0.01em] text-white">
                        {member.name}
                      </h3>
                    </div>

                    <div className="flex flex-1 flex-col items-center justify-between bg-white px-3.5 pt-3 pb-4 text-center">
                      <span className="inline-flex min-h-[30px] w-full items-center justify-center rounded-lg bg-[#8F3D19] px-2.5 py-1.5 text-[10.5px] font-extrabold leading-[1.2] text-white shadow-2xs">
                        {member.role}
                      </span>

                      <div className="my-2.5 h-[1px] w-4/5 bg-[#EAE4D7]" />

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

          <div
            style={{ animationDelay: team.visible ? "260ms" : "0ms" }}
            className={`${team.visible ? "about-visible" : "about-hidden"} mt-7 rounded-xl border border-[#EAE4D7] bg-[#FAF6EE] px-4 py-3.5 shadow-2xs`}
          >
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:divide-x sm:divide-[#EAE4D7]">
              {LEADERSHIP_TRUST_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center justify-center gap-2.5 px-2 text-left"
                  >
                    <Icon strokeWidth={2} className="h-5 w-5 shrink-0 text-[#0E4D1B]" />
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
        className="relative w-full overflow-x-clip border-b border-[#EAE4D7] bg-[#FBF9F5] py-9 font-sans sm:py-12"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-7 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
          <div
            className={`${spec.visible ? "about-visible-left" : "about-hidden-left"} group relative h-[240px] w-full overflow-hidden rounded-2xl border border-[#EAE4D7] bg-white shadow-[0_10px_24px_rgba(14,77,27,0.08)] sm:h-[300px] lg:col-span-5 lg:h-[365px]`}
          >
            <Image
              src={SPECIALIZATION_HERO_IMAGE}
              alt="Premium Pakistani dates in wooden bowl with palm trees"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              loading="lazy"
              decoding="async"
              className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <span className="pointer-events-none absolute bottom-3 left-3 rounded-lg bg-[#072E11]/90 px-3 py-1 text-[10.5px] font-bold tracking-wide text-[#F5D227] shadow-xs">
              Export Varieties &amp; Value-Added Line
            </span>
          </div>

          <div
            style={{ animationDelay: spec.visible ? "90ms" : "0ms" }}
            className={`${spec.visible ? "about-visible" : "about-hidden"} relative z-10 text-left lg:col-span-7`}
          >
            <h2 className="font-sans text-[26px] font-extrabold leading-[1.12] tracking-[-0.025em] sm:text-[34px] lg:text-[38px]">
              <span className="text-[#0E4D1B]">Our </span>
              <span className="text-[#8F3D19]">Specialization</span>
            </h2>

            <div className="mt-2 flex items-center">
              <span className="h-[3px] w-14 rounded-l-full bg-[#0E4D1B]" />
              <span className="h-[3px] w-14 rounded-r-full bg-[#D9A136]" />
            </div>

            <p className="mt-2.5 text-[14px] font-extrabold leading-snug text-[#0E4D1B] sm:text-[15px]">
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

            <div className="mt-5 flex flex-col gap-3 xl:flex-row xl:items-stretch">
              <div className="rounded-xl border border-[#EAE4D7] bg-[#FAF6EE] p-2.5 xl:w-[39%]">
                <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#8F3D19]">
                  Dates Varieties
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {DATE_CATEGORIES.map((item, idx) => (
                    <Link
                      key={item.title}
                      href={item.href}
                      style={{
                        animationDelay: spec.visible ? `${140 + idx * 50}ms` : "0ms",
                      }}
                      className={`${spec.visible ? "about-visible" : "about-hidden"} group flex flex-col overflow-hidden rounded-xl border border-[#EAE4D7] bg-white p-1.5 text-center shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D9A136] hover:shadow-[0_10px_20px_rgba(14,77,27,0.1)]`}
                    >
                      <div className="relative h-16 w-full overflow-hidden rounded-lg bg-[#F4F1EA]">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="140px"
                          loading="lazy"
                          decoding="async"
                          className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <span className="mt-1.5 text-[10px] font-extrabold leading-[1.15] text-[#0E4D1B] group-hover:text-[#8F3D19]">
                        {item.title}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[#EAE4D7] bg-[#FAF6EE] p-2.5 xl:flex-1">
                <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#0E4D1B]">
                  Value-Added Date Products
                </p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                  {VALUE_ADDED_CATEGORIES.map((item, idx) => (
                    <Link
                      key={item.title}
                      href={item.href}
                      style={{
                        animationDelay: spec.visible ? `${260 + idx * 50}ms` : "0ms",
                      }}
                      className={`${spec.visible ? "about-visible" : "about-hidden"} group flex flex-col overflow-hidden rounded-xl border border-[#EAE4D7] bg-white p-1.5 text-center shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D9A136] hover:shadow-[0_10px_20px_rgba(14,77,27,0.1)]`}
                    >
                      <div className="relative h-16 w-full overflow-hidden rounded-lg bg-[#F4F1EA]">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="140px"
                          loading="lazy"
                          decoding="async"
                          className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <span className="mt-1.5 text-[10px] font-extrabold leading-[1.15] text-[#0E4D1B] group-hover:text-[#8F3D19]">
                        {item.title}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Our Mission & Vision */}
      <section
        id="mission-vision"
        ref={mission.ref}
        className="relative w-full overflow-x-clip border-b border-[#EAE4D7] bg-[#FBF9F5] py-9 font-sans sm:py-12"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-7 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
          <div
            className={`${mission.visible ? "about-visible-left" : "about-hidden-left"} group relative h-[240px] w-full overflow-hidden rounded-2xl border border-[#EAE4D7] bg-white shadow-[0_10px_24px_rgba(14,77,27,0.08)] sm:h-[300px] lg:col-span-5 lg:h-[345px]`}
          >
            <Image
              src="/about/Our Mission & Vision.jpeg"
              alt="Sunset over date palm groves with fresh dates in wooden bowl"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              loading="lazy"
              decoding="async"
              className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <span className="pointer-events-none absolute bottom-3 left-3 rounded-lg bg-[#072E11]/90 px-3 py-1 text-[10.5px] font-bold tracking-wide text-[#F5D227] shadow-xs">
              Purpose-Driven Export Growth
            </span>
          </div>

          <div
            style={{ animationDelay: mission.visible ? "90ms" : "0ms" }}
            className={`${mission.visible ? "about-visible" : "about-hidden"} relative z-10 text-left lg:col-span-7`}
          >
            <h2 className="font-sans text-[26px] font-extrabold leading-[1.12] tracking-[-0.025em] sm:text-[34px] lg:text-[38px]">
              <span className="text-[#0E4D1B]">Our Mission &amp; </span>
              <span className="text-[#8F3D19]">Vision</span>
            </h2>

            <div className="mt-2 flex items-center">
              <span className="h-[3px] w-14 rounded-l-full bg-[#0E4D1B]" />
              <span className="h-[3px] w-16 rounded-r-full bg-[#D9A136]" />
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-stretch">
              <div
                style={{ animationDelay: mission.visible ? "160ms" : "0ms" }}
                className={`${mission.visible ? "about-visible" : "about-hidden"} group relative flex flex-col overflow-hidden rounded-2xl border border-[#EAE4D7] bg-white p-4 shadow-[0_4px_14px_rgba(14,77,27,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D9A136] hover:shadow-[0_12px_24px_rgba(14,77,27,0.1)]`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] origin-left scale-x-0 bg-gradient-to-r from-[#0E4D1B] via-[#D9A136] to-[#8F3D19] transition-transform duration-300 group-hover:scale-x-100"
                />
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#EAE4D7] bg-[#FAF6EE] text-[#0E4D1B] transition-colors group-hover:bg-[#0E4D1B] group-hover:text-white">
                    <Target className="h-6 w-6 stroke-[2]" />
                  </div>
                  <div className="inline-flex rounded-lg bg-[#0E4D1B] px-4 py-2 text-[14.5px] font-extrabold leading-none text-white shadow-xs">
                    Our Mission
                  </div>
                </div>
                <p className="mt-3.5 text-[13px] font-medium leading-[1.54] text-[#1F2923] sm:text-[14px]">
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

              <div
                style={{ animationDelay: mission.visible ? "240ms" : "0ms" }}
                className={`${mission.visible ? "about-visible" : "about-hidden"} group relative flex flex-col overflow-hidden rounded-2xl border border-[#EAE4D7] bg-white p-4 shadow-[0_4px_14px_rgba(14,77,27,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D9A136] hover:shadow-[0_12px_24px_rgba(14,77,27,0.1)]`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] origin-left scale-x-0 bg-gradient-to-r from-[#0E4D1B] via-[#D9A136] to-[#8F3D19] transition-transform duration-300 group-hover:scale-x-100"
                />
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#EAE4D7] bg-[#FAF6EE] text-[#0E4D1B] transition-colors group-hover:bg-[#0E4D1B] group-hover:text-white">
                    <Eye className="h-6 w-6 stroke-[2]" />
                  </div>
                  <div className="inline-flex rounded-lg bg-[#0E4D1B] px-4 py-2 text-[14.5px] font-extrabold leading-none text-white shadow-xs">
                    Our Vision
                  </div>
                </div>
                <p className="mt-3.5 text-[13px] font-medium leading-[1.54] text-[#1F2923] sm:text-[14px]">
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
        className="relative w-full overflow-x-clip border-b-[8px] border-[#0E4D1B] bg-[#FBF9F5] py-9 font-sans sm:py-12"
      >
        <div
          className={`${global.visible ? "about-visible" : "about-hidden"} mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`}
        >
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="flex flex-col items-center justify-center lg:col-span-3 lg:border-r lg:border-[#EAE4D7] lg:pr-5">
              <GlobalBrandLogo />
              <span className="mt-2 inline-flex w-52 sm:w-56 items-center justify-center rounded-full border border-[#E5C158] bg-[#4A1C12] px-3.5 py-1.5 text-center text-[10.5px] font-bold tracking-wide text-[#FFD800] shadow-xs">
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

              <h2 className="font-sans text-[26px] font-extrabold leading-[1.1] tracking-[-0.025em] sm:text-[36px]">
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

            <div className="group relative h-44 w-full sm:h-48 lg:col-span-4 cursor-pointer">
              <Image
                src="/footer-map.png"
                alt="JAK Gateway global business network map"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                loading="lazy"
                decoding="async"
                className="object-contain object-center transition-all duration-500 ease-out group-hover:scale-105 group-hover:-translate-y-1 group-hover:drop-shadow-[0_12px_24px_rgba(217,161,54,0.35)]"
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
                    animationDelay: global.visible ? `${100 + idx * 70}ms` : "0ms",
                  }}
                  className={`${global.visible ? "about-visible" : "about-hidden"} group relative flex flex-col overflow-hidden rounded-[20px] border border-[#EAE4D7] bg-white shadow-[0_6px_18px_rgba(16,42,23,0.06)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#D9A136] hover:shadow-[0_14px_28px_rgba(14,77,27,0.12)]`}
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
                      loading="lazy"
                      decoding="async"
                      className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-3.5">
                    <div className="flex items-center gap-2.5">
                      <OfficeFlag office={office} />
                      <span
                        aria-hidden="true"
                        className="h-9 w-[1.5px] shrink-0 bg-[#D9A136]"
                      />
                      <div className="text-left leading-tight">
                        <h3 className="text-[14.5px] font-extrabold text-[#0E4D1B]">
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
                        className={`inline-flex w-[88%] items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-extrabold ${
                          isOperational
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
        className="relative w-full overflow-x-clip border-b border-[#EAE4D7] bg-[#FBF9F5] font-sans"
      >
        <div
          className={`${whyUs.visible ? "about-visible" : "about-hidden"} mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10`}
        >
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="group relative h-[220px] w-full overflow-hidden rounded-2xl border border-[#EAE4D7] bg-white shadow-[0_8px_22px_rgba(14,77,27,0.08)] sm:h-[260px] lg:col-span-4 lg:h-[295px]">
              <Image
                src="/about/Why Choose Indus Dates.jpeg"
                alt="Freshly graded Pakistani dates in wooden bowl"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                loading="lazy"
                decoding="async"
                className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>

            <div
              style={{ animationDelay: whyUs.visible ? "80ms" : "0ms" }}
              className={`${whyUs.visible ? "about-visible" : "about-hidden"} space-y-2.5 text-left lg:col-span-5`}
            >
              <h2 className="font-sans text-[26px] font-extrabold leading-[1.12] tracking-[-0.025em] sm:text-[34px]">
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

              <ul className="space-y-2 text-[13px] font-bold text-[#141C17] sm:text-[13.5px]">
                {WHY_CHOOSE_ITEMS.map((point) => (
                  <li key={point} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-5 w-5 shrink-0 fill-[#0E4D1B] text-white" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              style={{ animationDelay: whyUs.visible ? "160ms" : "0ms" }}
              className={`${whyUs.visible ? "about-visible" : "about-hidden"} flex flex-col items-center justify-center gap-2.5 rounded-2xl border border-[#EAE4D7] bg-white p-5 text-center shadow-[0_6px_18px_rgba(14,77,27,0.06)] lg:col-span-3`}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E9F1E4] text-[#0E4D1B]">
                <Handshake strokeWidth={1.9} className="h-7 w-7" />
              </div>

              <h3 className="font-sans text-[18px] font-extrabold leading-tight text-[#0E4D1B]">
                Partner With Indus Dates
              </h3>
              <p className="max-w-[270px] text-[12px] font-medium leading-[1.5] text-[#2B352E]">
                We welcome importers, distributors, wholesalers and private label
                partners worldwide to build lasting business relationships.
              </p>
              <Link
                href="/contact-us#quote-form"
                className="group mt-1 inline-flex items-center gap-2 rounded-xl bg-gradient-to-b from-[#176124] to-[#0E4619] px-5 py-2.5 text-[12px] font-extrabold uppercase tracking-[0.04em] text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-md"
              >
                <span>Become a Partner</span>
                <ArrowRight className="h-4 w-4 text-[#F5D227] transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <div
            style={{ animationDelay: whyUs.visible ? "220ms" : "0ms" }}
            className={`${whyUs.visible ? "about-visible" : "about-hidden"} mt-6 rounded-xl border border-[#EAE4D7] bg-[#FAF6EE] px-4 py-3.5`}
          >
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:divide-x lg:divide-[#EAE4D7]">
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

      {/* 8. CTA — Elevated Home-Theme Banner */}
      <section
        ref={cta.ref}
        className="w-full overflow-x-clip bg-[#FBF9F5] py-5 sm:py-8 lg:py-9 font-sans"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={`${cta.visible ? "about-visible" : "about-hidden"} group/banner relative overflow-hidden rounded-2xl border border-[#1E4725] bg-[#072E11] shadow-[0_12px_28px_rgba(7,46,17,0.18)] transition-shadow duration-300 hover:shadow-[0_18px_36px_rgba(7,46,17,0.25)] sm:rounded-3xl`}
          >
            <div className="pointer-events-none hidden h-full w-[58%] select-none lg:block lg:w-[60%] xl:w-[62%] lg:absolute lg:top-0 lg:right-0">
              <Image
                src="/cta-banner.jpg"
                alt="Global container ship export banner"
                fill
                sizes="(max-width: 1279px) 60vw, 62vw"
                loading="lazy"
                decoding="async"
                className="object-cover object-[85%_center] transition-transform duration-700 ease-out group-hover/banner:scale-[1.03]"
              />
            </div>

            <div className="pointer-events-none absolute inset-0 block h-full w-full scale-105 select-none opacity-25 lg:hidden">
              <Image
                src="/cta-mobile.jpg"
                alt="Global container ship export mobile banner"
                fill
                sizes="100vw"
                loading="lazy"
                decoding="async"
                className="object-cover object-center"
              />
            </div>

            <div
              aria-hidden="true"
              style={{
                background:
                  "linear-gradient(90deg, #062C0F 0%, #0A4016 42%, rgba(10,64,22,0.85) 54%, rgba(10,64,22,0.12) 68%, rgba(10,64,22,0.0) 100%)",
              }}
              className="pointer-events-none absolute inset-0 z-0"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-1000 ease-out group-hover/banner:translate-x-full"
            />

            <div className="relative z-10 px-4 py-5 sm:px-7 sm:py-6 lg:px-9 lg:py-7">
              <div className="w-full lg:w-fit max-w-full space-y-4">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-5">
                  <div className="max-w-[420px] text-left">
                    <div className="flex items-center gap-2">
                      <span className="h-[2.5px] w-4 rounded-full bg-[#E11D2A] transition-all duration-300 group-hover/banner:w-6" />
                      <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-white/95 sm:text-[11px]">
                        Global B2B Export Partnership
                      </span>
                    </div>

                    <h2 className="mt-1.5 text-[23px] font-extrabold leading-[1.12] tracking-[-0.025em] text-white sm:text-[29px] xl:text-[32px]">
                      Let&apos;s Grow{" "}
                      <span className="text-[#F5D227]">Together</span>
                    </h2>

                    <p className="mt-1.5 text-[11.5px] font-medium leading-[1.45] text-[#E5EFE7] sm:text-[12.5px]">
                      Partner with Indus Dates for premium Pakistani dates,
                      competitive export pricing and consistent quality.
                      Discover dependable export solutions tailored to
                      international importers and distributors.
                    </p>
                  </div>

                  <div className="hidden h-24 w-[1px] shrink-0 bg-white/25 lg:block" />

                  <div className="flex shrink-0 flex-col items-stretch gap-2.5 sm:flex-row sm:items-center lg:flex-col lg:items-stretch">
                    <Link
                      href="/contact-us#quote-form"
                      className="group inline-flex min-w-[205px] items-center justify-between gap-3 rounded-lg border border-[#FF6B74]/70 bg-gradient-to-r from-[#E11D2A] to-[#B9121D] px-4 py-2.5 text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-lg active:scale-[0.98]"
                    >
                      <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.04em] sm:text-[11.5px]">
                        <Container className="h-3.5 w-3.5 shrink-0 text-white transition-transform duration-200 group-hover:-translate-y-0.5" />
                        <span>Request Your Wholesale Quote</span>
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-white transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>

                    <Link
                      href="/contact-us"
                      className="group inline-flex min-w-[205px] items-center justify-between gap-3 rounded-lg border border-white/40 bg-[#083814]/90 px-4 py-2.5 text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F5D227]/70 hover:bg-[#0B471A] active:scale-[0.98]"
                    >
                      <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.04em] sm:text-[11.5px]">
                        <Headphones className="h-3.5 w-3.5 shrink-0 text-[#86EFAC] transition-transform duration-200 group-hover:rotate-12" />
                        <span>Contact Our Export Team</span>
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-white transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>

                <div className="mt-3 w-fit max-w-full rounded-lg border border-white/20 bg-[#06280E]/85 px-2.5 py-1.5 backdrop-blur-[2px] transition-colors duration-200 group-hover/banner:border-white/30">
                  <div className="grid grid-cols-2 gap-x-3 gap-y-2 sm:flex sm:items-center sm:gap-0 sm:divide-x sm:divide-white/20">
                    {CTA_TRUST_BAR.map((item, idx) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.line1 + item.line2}
                          className={`group/item flex items-center gap-1.5 text-left ${
                            idx === 0
                              ? "sm:pr-2.5"
                              : idx === CTA_TRUST_BAR.length - 1
                                ? "sm:pl-2.5"
                                : "sm:px-2.5"
                          }`}
                        >
                          <Icon
                            strokeWidth={2}
                            className="h-5 w-5 shrink-0 text-[#F5D227] transition-transform duration-200 group-hover/item:scale-110"
                          />
                          <span className="whitespace-nowrap text-[11.5px] font-bold leading-tight text-white">
                            {item.line1} {item.line2}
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
    </div>
  );
}