"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  TreePalm,
  Sprout,
  Users,
  BadgeCheck,
  Target,
  Eye,
  CheckCircle2,
  Clock,
  Handshake,
  Briefcase,
  Settings,
  Globe,
  Award,
  Compass,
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
const SPECIALIZATION_HERO_IMAGE = "/mobile-hero.jpg";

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
    photo: "/team/aamir-khan.jpg",
    fallbackPhoto: "/testimonials/Mark Masten.jpeg",
  },
  {
    name: "Roshan Ali",
    role: "Director – Business Development",
    focus: "Strategic Partnerships & Market Development",
    photo: "/team/roshan-ali.jpg",
    fallbackPhoto: "/testimonials/Khalid Al Mansoori.jpeg",
  },
  {
    name: "Muhammad Nasir",
    role: "Director – Operations",
    focus: "Supply Chain, Logistics & Export Operations",
    photo: "/team/muhammad-nasir.jpg",
    fallbackPhoto: "/testimonials/Thomas Becker.jpeg",
  },
  {
    name: "Sareena Khan",
    role: "Director – Export Division",
    focus: "Client Relations & International Market Development",
    photo: "/team/sareena-khan.jpg",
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
    <div className="relative h-56 w-full overflow-hidden rounded-t-[18px] bg-[#EFE9DA]">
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

      {/* 1. Hero Banner – About Indus Dates */}
      <section
        id="about-hero"
        className="relative w-full overflow-hidden bg-[#063111] font-sans text-white"
      >
        <Image
          src="/hero.jpg"
          alt="About Indus Dates — Premium Pakistani Dates from Khairpur, Sindh"
          fill
          priority
          sizes="100vw"
          decoding="async"
          className="object-cover object-right md:object-center"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#042A0D] via-[#063512]/90 md:via-[#063512]/65 to-transparent"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#042A0D]/70 via-transparent to-transparent md:hidden"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-6 overflow-hidden leading-none sm:h-9 md:h-11"
        >
          <svg
            viewBox="0 0 1440 70"
            preserveAspectRatio="none"
            className="h-full w-full fill-white"
          >
            <path d="M0,0 L1440,0 L1440,12 Q720,76 0,12 Z" />
          </svg>
        </div>

        <div className="relative z-20 mx-auto flex min-h-[370px] max-w-7xl items-center px-5 pt-14 pb-12 sm:min-h-[430px] sm:px-6 sm:pt-18 sm:pb-14 lg:min-h-[470px] lg:px-8">
          <div className="max-w-[540px] text-left">
            <div className="flex items-center gap-3">
              <span className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-white sm:text-[13px]">
                ABOUT US
              </span>
              <span className="h-[3px] w-10 rounded-full bg-[#F4C41C] sm:w-12" />
            </div>

            <h1 className="mt-2 font-serif text-[40px] font-bold leading-[1.06] tracking-[-0.02em] drop-shadow-sm sm:text-[54px] lg:text-[62px]">
              <span className="text-white">About </span>
              <span className="text-[#F4C41C]">Indus Dates</span>
            </h1>

            <p className="mt-2 text-[17px] font-bold leading-snug text-white drop-shadow-xs sm:text-[21px]">
              A Legacy of Quality. A Commitment to Global Trade.
            </p>

            <p className="mt-3 max-w-[490px] text-[13.5px] font-normal leading-[1.6] text-white/95 drop-shadow-xs sm:text-[15.5px]">
              Specializing in premium Pakistani dates, Indus Dates delivers
              carefully processed, quality-graded products to international
              markets, backed by export expertise and a commitment to global
              standards.
            </p>

            <div className="mt-6">
              <a
                href="#roots-heritage"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#F4C41C] px-6 py-3 text-[13px] font-extrabold text-[#0B2211] shadow-[0_6px_20px_rgba(0,0,0,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFD43B] hover:shadow-[0_10px_24px_rgba(0,0,0,0.28)] active:scale-[0.98] sm:text-[14px]"
              >
                <span>Our Brand Story</span>
                <ArrowRight className="h-4 w-4 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Our Roots & Heritage */}
      <section
        id="roots-heritage"
        ref={roots.ref}
        className="relative w-full overflow-hidden border-b border-[#EAE2D0] bg-white font-sans"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center lg:grid-cols-12">
          <div className="relative h-[260px] w-full sm:h-[340px] lg:col-span-6 lg:h-[420px]">
            <Image
              src="/private-label.png"
              alt="Date palm orchards in Khairpur, Sindh with fresh Pakistani dates in wooden bowl"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              decoding="async"
              className="object-cover object-left lg:object-center"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 hidden w-28 bg-gradient-to-l from-white via-white/80 to-transparent lg:block"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent lg:hidden"
            />
          </div>

          <div
            className={`${
              roots.visible ? "roots-reveal" : "roots-hidden"
            } relative z-10 px-5 py-8 text-left sm:px-8 lg:col-span-6 lg:py-12 lg:pl-6 lg:pr-10`}
          >
            <h2 className="font-serif text-[32px] font-bold leading-[1.1] tracking-[-0.02em] sm:text-[42px] lg:text-[46px]">
              <span className="text-[#0E4D1B]">Our Roots &amp; </span>
              <span className="text-[#9A4312]">Heritage</span>
            </h2>

            <div className="mt-3 flex items-center">
              <span className="h-[3.5px] w-16 rounded-l-full bg-[#0E4D1B]" />
              <span className="h-[3.5px] w-16 rounded-r-full bg-[#9A4312]" />
            </div>

            <p className="mt-5 max-w-[540px] text-[14px] leading-[1.68] text-[#1A241E] sm:text-[15.5px]">
              Our story begins in the heart of Sindh, Pakistan, particularly
              Khairpur - a region renowned for its rich date-growing heritage.
              Generations of cultivation, fertile lands and the expertise of local
              growers contribute to the distinctive taste, natural sweetness and
              exceptional character of Pakistani dates.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-y-6 sm:grid-cols-4 sm:gap-y-0 sm:divide-x sm:divide-[#5E9A4E]/45">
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
                    className={`${
                      roots.visible ? "roots-reveal" : "roots-hidden"
                    } group flex flex-col items-center justify-center px-3 text-center transition-transform duration-200 hover:-translate-y-0.5`}
                  >
                    <Icon
                      strokeWidth={1.7}
                      className="h-10 w-10 text-[#0E4D1B] transition-transform duration-200 group-hover:scale-110 group-hover:text-[#9A4312]"
                    />
                    <span className="mt-2.5 text-[13.5px] font-extrabold leading-[1.2] text-[#111814]">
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
        className="relative overflow-hidden border-b border-[#EAE2D0] bg-[#FAF8F4] py-12 font-sans sm:py-14"
      >
        <div className="pointer-events-none absolute -bottom-2 left-0 z-0 h-32 w-48 sm:h-40 sm:w-60">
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
          className={`${
            team.visible ? "about-visible" : "about-hidden"
          } relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`}
        >
          <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start">
            <div className="flex flex-col justify-start space-y-2.5 text-left lg:col-span-3 lg:pt-2">
              <div className="flex items-center gap-2.5">
                <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0E4D1B]">
                  OUR LEADERSHIP
                </span>
                <span className="h-[2.5px] w-11 rounded-full bg-[#9A4312]" />
              </div>

              <h2 className="font-serif text-[34px] font-bold leading-[1.04] tracking-[-0.02em] sm:text-[40px]">
                <span className="block text-[#0E4D1B]">Meet Our</span>
                <span className="block text-[#9A4312]">Core Team</span>
              </h2>

              <div className="flex items-center pt-0.5">
                <span className="h-[3px] w-11 rounded-l-full bg-[#0E4D1B]" />
                <span className="h-[3px] w-11 rounded-r-full bg-[#9A4312]" />
              </div>

              <p className="pt-1 text-[13.5px] font-extrabold leading-snug text-[#0E4D1B]">
                A Team Behind Our Global Growth
              </p>

              <p className="text-[12px] leading-[1.58] text-[#1A241E]">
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
                    className={`${
                      team.visible ? "about-visible" : "about-hidden"
                    } group flex flex-col overflow-hidden rounded-[18px] border border-[#E6DEC8] bg-white shadow-[0_6px_20px_rgba(14,77,27,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#D9A136] hover:shadow-[0_14px_28px_rgba(14,77,27,0.12)]`}
                  >
                    <TeamAvatar member={member} />

                    <div className="rounded-b-[14px] bg-[#064015] px-3 py-2.5 text-center shadow-xs">
                      <h3 className="font-serif text-[17px] font-bold tracking-[0.01em] text-white">
                        {member.name}
                      </h3>
                    </div>

                    <div className="flex flex-1 flex-col items-center justify-between rounded-b-[18px] bg-white px-3.5 pt-3 pb-4 text-center">
                      <span className="inline-flex min-h-[30px] w-full items-center justify-center rounded-[8px] bg-[#9A4312] px-2.5 py-1.5 text-[11px] font-extrabold leading-[1.2] text-white shadow-2xs">
                        {member.role}
                      </span>

                      <div className="my-2.5 h-[1px] w-4/5 bg-[#E5DEC9]" />

                      <div className="flex w-full items-center justify-center gap-2.5 text-left">
                        <ExpertiseIcon
                          strokeWidth={1.85}
                          className="h-6 w-6 shrink-0 text-[#0E4D1B] transition-transform duration-200 group-hover:scale-110"
                        />
                        <p className="text-[11.5px] font-semibold leading-[1.35] text-[#1A241E]">
                          {member.focus}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="mt-8 rounded-xl border border-[#EAE2D0] bg-white px-4 py-3.5 shadow-2xs">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:divide-x sm:divide-[#DDD5C4]">
              {LEADERSHIP_TRUST_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center justify-center gap-2.5 px-2 text-left"
                  >
                    <Icon
                      strokeWidth={1.9}
                      className="h-5 w-5 shrink-0 text-[#0E4D1B]"
                    />
                    <span className="text-[12px] font-extrabold leading-tight text-[#111814]">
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
        className="relative w-full overflow-hidden border-b border-[#EAE2D0] bg-[#FCFAF6] font-sans"
      >
        <div className="pointer-events-none absolute -top-2 -right-3 z-0 hidden h-28 w-44 sm:block">
          <Image
            src={LEAF_IMAGE_SRC}
            alt="Decorative palm leaf"
            fill
            sizes="176px"
            decoding="async"
            className="object-contain object-right-top opacity-95"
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
              className="pointer-events-none absolute inset-y-0 right-0 hidden w-28 bg-gradient-to-l from-[#FCFAF6] via-[#FCFAF6]/75 to-transparent lg:block"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#FCFAF6] to-transparent lg:hidden"
            />
          </div>

          <div
            className={`${
              spec.visible ? "about-visible" : "about-hidden"
            } relative z-10 px-5 py-7 text-left sm:px-8 lg:col-span-7 lg:py-8 lg:pl-3 lg:pr-9`}
          >
            <h2 className="font-serif text-[32px] font-bold leading-[1.08] tracking-[-0.02em] sm:text-[42px] lg:text-[44px]">
              <span className="text-[#0E4D1B]">Our </span>
              <span className="text-[#9A4312]">Specialization</span>
            </h2>

            <div className="mt-2 flex items-center">
              <span className="h-[3px] w-14 rounded-l-full bg-[#0E4D1B]" />
              <span className="h-[3px] w-14 rounded-r-full bg-[#9A4312]" />
            </div>

            <p className="mt-2.5 text-[14px] font-extrabold leading-snug text-[#0E4D1B] sm:text-[15.5px]">
              Premium Dates &amp; Innovative Date Products
            </p>

            <p className="mt-2 max-w-[660px] text-[12.5px] font-medium leading-[1.55] text-[#1D2620] sm:text-[13.5px]">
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
                    className={`${
                      spec.visible ? "about-visible" : "about-hidden"
                    }`}
                  >
                    <Link
                      href={item.href}
                      className="group flex h-full flex-col items-center justify-between rounded-[10px] border border-[#E7DFC9] bg-[#F6F2E7] p-1.5 text-center shadow-[0_2px_6px_rgba(14,77,27,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D9A136] hover:bg-white hover:shadow-[0_8px_18px_rgba(14,77,27,0.1)]"
                    >
                      <div className="relative h-[54px] w-full overflow-hidden rounded-[6px] bg-white">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="120px"
                          decoding="async"
                          className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <span className="mt-1.5 flex min-h-[28px] items-center justify-center px-0.5 text-[10px] font-extrabold leading-[1.15] text-[#0E4D1B]">
                        {item.title.replace(" ", "\n")}
                      </span>
                    </Link>
                  </div>
                ))}
              </div>

              <div
                aria-hidden="true"
                className="hidden w-[1px] bg-[#D6CEBC] xl:block"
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
                    className={`${
                      spec.visible ? "about-visible" : "about-hidden"
                    }`}
                  >
                    <Link
                      href={item.href}
                      className="group flex h-full flex-col items-center justify-between rounded-[10px] border border-[#E7DFC9] bg-[#F6F2E7] p-1.5 text-center shadow-[0_2px_6px_rgba(14,77,27,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D9A136] hover:bg-white hover:shadow-[0_8px_18px_rgba(14,77,27,0.1)]"
                    >
                      <div className="relative h-[54px] w-full overflow-hidden rounded-[6px] bg-white">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="120px"
                          decoding="async"
                          className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <span className="mt-1.5 flex min-h-[28px] items-center justify-center px-0.5 text-[10px] font-extrabold leading-[1.15] text-[#0E4D1B]">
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
        className="relative w-full overflow-hidden border-b border-[#EAE2D0] bg-[#FCFAF6] font-sans"
      >
        <div className="pointer-events-none absolute -top-2 -right-3 z-0 hidden h-28 w-44 sm:block">
          <Image
            src={LEAF_IMAGE_SRC}
            alt="Decorative palm leaf"
            fill
            sizes="176px"
            decoding="async"
            className="object-contain object-right-top opacity-95"
          />
        </div>

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center lg:grid-cols-12">
          <div className="relative h-[240px] w-full sm:h-[300px] lg:col-span-5 lg:h-[350px]">
            <Image
              src="/private-label.png"
              alt="Sunset over date palm groves with fresh dates in wooden bowl"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              decoding="async"
              className="object-cover object-left lg:object-center"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 hidden w-28 bg-gradient-to-l from-[#FCFAF6] via-[#FCFAF6]/75 to-transparent lg:block"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#FCFAF6] to-transparent lg:hidden"
            />
          </div>

          <div
            className={`${
              mission.visible ? "about-visible" : "about-hidden"
            } relative z-10 px-5 py-7 text-left sm:px-8 lg:col-span-7 lg:py-8 lg:pl-3 lg:pr-9`}
          >
            <h2 className="font-serif text-[32px] font-bold leading-[1.08] tracking-[-0.02em] sm:text-[42px] lg:text-[44px]">
              <span className="text-[#0E4D1B]">Our Mission &amp; </span>
              <span className="text-[#9A4312]">Vision</span>
            </h2>

            <div className="mt-2 flex items-center">
              <span className="h-[3px] w-14 rounded-l-full bg-[#0E4D1B]" />
              <span className="h-[3px] w-16 rounded-r-full bg-[#9A4312]" />
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-stretch">
              <div className="flex flex-col rounded-[16px] border border-[#EDE5D3] bg-[#F7F4EC] p-4 shadow-[0_3px_12px_rgba(14,77,27,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D9A136]/60 hover:bg-white">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] border border-[#E6DEC8] bg-[#FAF7F0] text-[#0E4D1B] shadow-2xs">
                    <Target className="h-7 w-7 stroke-[2.2]" />
                  </div>
                  <div className="inline-flex rounded-[10px] bg-[#0B4A14] px-4 py-2 text-[17px] font-extrabold leading-none text-white shadow-xs">
                    Our Mission
                  </div>
                </div>
                <p className="mt-3.5 text-[14px] font-medium leading-[1.52] text-[#141C17] sm:text-[15px]">
                  To deliver premium-quality Pakistani dates to international
                  markets through consistent quality, responsible business
                  practices and a commitment to supporting Pakistan&apos;s date
                  industry.
                </p>
              </div>

              <div
                aria-hidden="true"
                className="hidden w-[2px] self-stretch rounded-full bg-[#E5A923] sm:block"
              />

              <div className="flex flex-col rounded-[16px] border border-[#EDE5D3] bg-[#F7F4EC] p-4 shadow-[0_3px_12px_rgba(14,77,27,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D9A136]/60 hover:bg-white">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] border border-[#E6DEC8] bg-[#FAF7F0] text-[#0E4D1B] shadow-2xs">
                    <Eye className="h-7 w-7 stroke-[2.2]" />
                  </div>
                  <div className="inline-flex rounded-[10px] bg-[#0B4A14] px-4 py-2 text-[17px] font-extrabold leading-none text-white shadow-xs">
                    Our Vision
                  </div>
                </div>
                <p className="mt-3.5 text-[14px] font-medium leading-[1.52] text-[#141C17] sm:text-[15px]">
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
        className="relative w-full overflow-hidden border-b-[10px] border-[#063111] bg-[#FCFAF6] py-10 font-sans sm:py-12"
      >
        <div
          className={`${
            global.visible ? "about-visible" : "about-hidden"
          } mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`}
        >
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="flex flex-col items-center justify-center lg:col-span-3 lg:border-r lg:border-[#E5A923]/70 lg:pr-5">
              <div className="relative h-46 w-44">
                <Image
                  src="/footer-logo.png"
                  alt="Indus Dates — Premium by Nature"
                  fill
                  sizes="176px"
                  decoding="async"
                  className="object-contain"
                />
              </div>
              <span className="mt-1 inline-flex items-center rounded-full border border-[#E5A923] bg-[#063D12] px-3.5 py-1 text-[10.5px] font-bold text-white shadow-xs">
                A Brand of JAK Gateway (Pvt) Ltd.
              </span>
            </div>

            <div className="space-y-2 text-left lg:col-span-5 lg:pl-2">
              <div className="flex items-center gap-2.5">
                <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0E4D1B]">
                  OUR GLOBAL PRESENCE
                </span>
                <span className="h-[2px] w-12 rounded-full bg-[#9A4312]" />
              </div>

              <h2 className="font-serif text-[32px] font-bold leading-[1.06] tracking-[-0.02em] sm:text-[42px]">
                <span className="text-[#0E4D1B]">Our Global </span>
                <span className="text-[#9A4312]">Presence</span>
              </h2>

              <p className="text-[13.5px] font-bold text-[#0E4D1B]">
                Connecting Markets. Expanding Global Reach.
              </p>

              <p className="text-[13px] font-medium leading-[1.58] text-[#1A241E] sm:text-[14px]">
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
                  className={`${
                    global.visible ? "about-visible" : "about-hidden"
                  } group flex flex-col overflow-hidden rounded-[18px] border border-[#E6DEC8] bg-white shadow-[0_6px_18px_rgba(14,77,27,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#D9A136] hover:shadow-[0_14px_28px_rgba(14,77,27,0.12)]`}
                >
                  <div className="relative h-28 w-full overflow-hidden bg-[#E5DEC9]">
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
                        className="h-9 w-[1.5px] shrink-0 bg-[#E5A923]"
                      />
                      <div className="text-left leading-tight">
                        <h3 className="text-[16px] font-extrabold text-[#0E4D1B]">
                          {office.country}
                        </h3>
                        <p className="mt-0.5 text-[11.5px] font-medium text-[#2B352E]">
                          {office.city}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 flex min-h-[38px] items-center justify-center rounded-[10px] bg-[#063D12] px-2.5 py-1.5 text-center text-[11.5px] font-extrabold leading-tight text-white">
                      {office.entity}
                    </div>

                    <div className="mt-2.5 flex justify-center">
                      <span
                        className={`inline-flex w-[86%] items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-[11.5px] font-extrabold ${
                          isOperational
                            ? "bg-[#DCF4C8] text-[#0B3D16]"
                            : "bg-[#FCE68A] text-[#1A1A1A]"
                        }`}
                      >
                        {isOperational ? (
                          <CheckCircle2 className="h-4 w-4 shrink-0 fill-[#0E6B1E] text-white" />
                        ) : (
                          <Clock className="h-4 w-4 shrink-0 text-[#1A1A1A]" />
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
        className="relative w-full overflow-hidden border-b border-[#EAE2D0] bg-[#FCFAF6] font-sans"
      >
        <div
          className={`${
            whyUs.visible ? "about-visible" : "about-hidden"
          } mx-auto max-w-7xl px-4 pt-6 pb-5 sm:px-6 lg:px-8`}
        >
          {/* Main 3-Part Row */}
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            {/* Left: Wooden Bowl Dates Image with Soft Right Fade */}
            <div className="relative h-[220px] w-full overflow-hidden rounded-xl sm:h-[260px] lg:col-span-4 lg:h-[295px]">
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
                className="pointer-events-none absolute inset-y-0 right-0 hidden w-20 bg-gradient-to-l from-[#FCFAF6] via-[#FCFAF6]/75 to-transparent lg:block"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#FCFAF6] to-transparent lg:hidden"
              />
            </div>

            {/* Center: Why Choose Indus Dates? + Checklist */}
            <div className="space-y-2.5 text-left lg:col-span-5">
              <h2 className="font-serif text-[30px] font-bold leading-[1.08] tracking-[-0.02em] sm:text-[38px]">
                <span className="text-[#0E4D1B]">Why Choose </span>
                <span className="text-[#9A4312]">Indus Dates?</span>
              </h2>

              <div className="flex items-center">
                <span className="h-[3px] w-14 rounded-l-full bg-[#0E4D1B]" />
                <span className="h-[3px] w-16 rounded-r-full bg-[#9A4312]" />
              </div>

              <p className="text-[14px] font-extrabold leading-snug text-[#0E4D1B] sm:text-[15px]">
                Your Trusted Partner for Premium Pakistani Dates.
              </p>

              <p className="text-[12.5px] font-medium leading-[1.55] text-[#1A241E] sm:text-[13px]">
                From authentic Pakistani origins to international export markets,
                Indus Dates combines product variety, quality-focused processing
                and dependable export services to meet the needs of global
                buyers.
              </p>

              <h3 className="pt-0.5 text-[12px] font-extrabold uppercase tracking-[0.08em] text-[#9A4312]">
                Why Choose Us?
              </h3>

              <ul className="space-y-2 text-[13.5px] font-bold text-[#141C17] sm:text-[14.5px]">
                {WHY_CHOOSE_ITEMS.map((point) => (
                  <li key={point} className="flex items-center gap-2.5">
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      style={{ color: "#0B7A0C" }}
                      className="h-5 w-5 shrink-0"
                    >
                      <circle cx="12" cy="12" r="11" fill="#0B7A0C" />
                      <path
                        d="M7.3 12.2l3 3 6.5-6.6"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Partner With Indus Dates CTA */}
            <div className="flex flex-col items-center justify-center gap-2.5 border-t border-[#E5DEC9] pt-5 text-center lg:col-span-3 lg:border-l lg:border-[#E5A923] lg:border-t-0 lg:pl-6 lg:pt-0">
              <svg
                viewBox="0 0 76 52"
                aria-hidden="true"
                style={{ color: "#0B7A0C" }}
                className="h-12 w-16"
                fill="none"
                stroke="#0B7A0C"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 23l9-9c2.5-2.5 6.4-2.6 9-.3l6.2 5.4" />
                <path d="M64 23l-9-9c-2.5-2.5-6.4-2.6-9-.3l-6.2 5.4" />
                <path d="M29 22l7 6.2c2.2 1.9 5.5 1.8 7.6-.2l6.4-6" />
                <path d="M17 28l11 10.5c1.8 1.7 4.6 1.8 6.5.2l2.1-1.8" />
                <path d="M59 28l-11 10.5c-1.8 1.7-4.6 1.8-6.5.2l-2.1-1.8" />
                <path d="M24 35l4 3.8M30 39l4 3.5" />
              </svg>

              <h3 className="font-serif text-[22px] font-bold leading-tight text-[#0B4A14] sm:text-[24px]">
                Partner With Indus Dates
              </h3>
              <p className="max-w-[270px] text-[12.5px] font-medium leading-[1.55] text-[#1A241E]">
                We welcome importers, distributors, wholesalers and private label
                partners worldwide to build lasting business relationships.
              </p>
              <Link
                href="/contact-us#quote-form"
                className="group mt-1 inline-flex items-center gap-2.5 rounded-full bg-[#063D12] px-6 py-2.5 text-[13.5px] font-extrabold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0B5219]"
              >
                <span>Become a Partner</span>
                <ArrowRight className="h-4 w-4 text-white transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Trust Bar */}
          <div className="mt-6 border-t border-[#E6DEC8] pt-4">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:divide-x lg:divide-[#DDD5C4]">
              {/* 1. Export Quality Assured */}
              <div className="flex items-center justify-center gap-2.5 px-2 text-left">
                <svg
                  viewBox="0 0 36 44"
                  aria-hidden="true"
                  className="h-8 w-7 shrink-0"
                  fill="#0B7A0C"
                >
                  <circle cx="18" cy="15" r="12" fill="#0B7A0C" />
                  <polygon
                    points="18,8.5 20.1,12.8 24.8,13.5 21.4,16.8 22.2,21.5 18,19.3 13.8,21.5 14.6,16.8 11.2,13.5 15.9,12.8"
                    fill="#FFFFFF"
                  />
                  <polygon points="12,25 7,41 14.5,37 18,42 18,27" fill="#0B7A0C" />
                  <polygon points="24,25 29,41 21.5,37 18,42 18,27" fill="#0B7A0C" />
                </svg>
                <span className="text-[12px] font-extrabold leading-[1.2] text-[#141C17]">
                  Export Quality
                  <br />
                  Assured
                </span>
              </div>

              {/* 2. Naturally Nutritious */}
              <div className="flex items-center justify-center gap-2.5 px-2 text-left">
                <svg
                  viewBox="0 0 40 36"
                  aria-hidden="true"
                  className="h-8 w-9 shrink-0"
                >
                  <path
                    d="M36 4C21 4 10 11 6 24c-1.5 4.8-1 8-1 8s4.5-1.5 8.5-4.5C24 20 33 13 36 4z"
                    fill="#0B7A0C"
                  />
                  <path
                    d="M9 29C17 22 25 16 32 10"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="text-[12px] font-extrabold leading-[1.2] text-[#141C17]">
                  Naturally
                  <br />
                  Nutritious
                </span>
              </div>

              {/* 3. Food Safety & Compliance */}
              <div className="flex items-center justify-center gap-2.5 px-2 text-left">
                <svg
                  viewBox="0 0 36 40"
                  aria-hidden="true"
                  className="h-8 w-7 shrink-0"
                  fill="none"
                  stroke="#0B7A0C"
                  strokeWidth="2.8"
                  strokeLinejoin="round"
                >
                  <path d="M18 3L5 8.5v10.5c0 8.8 5.6 15.2 13 18.5 7.4-3.3 13-9.7 13-18.5V8.5L18 3z" />
                  <path
                    d="M12.5 20l3.8 3.8 7.5-7.6"
                    stroke="#0B7A0C"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="text-[12px] font-extrabold leading-[1.2] text-[#141C17]">
                  Food Safety &amp;
                  <br />
                  Compliance
                </span>
              </div>

              {/* 4. FCL & LCL Shipment */}
              <div className="flex items-center justify-center gap-2.5 px-2 text-left">
                <svg
                  viewBox="0 0 46 34"
                  aria-hidden="true"
                  className="h-7 w-10 shrink-0"
                  fill="none"
                  stroke="#0B7A0C"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M27 7l5-4h8" />
                  <path d="M32 3v5" />
                  <rect x="3" y="11" width="38" height="20" rx="2" />
                  <path d="M12 11v20M21 11v20M31 11v20" />
                </svg>
                <span className="text-[12px] font-extrabold leading-[1.2] text-[#141C17]">
                  FCL &amp; LCL
                  <br />
                  Shipment
                </span>
              </div>

              {/* 5. Global Delivery */}
              <div className="flex items-center justify-center gap-2.5 px-2 text-left">
                <svg
                  viewBox="0 0 36 36"
                  aria-hidden="true"
                  className="h-8 w-8 shrink-0"
                  fill="none"
                  stroke="#0B7A0C"
                  strokeWidth="2.4"
                >
                  <circle cx="18" cy="18" r="14" />
                  <ellipse cx="18" cy="18" rx="6.5" ry="14" />
                  <path d="M4.5 13.5h27M4.5 22.5h27" />
                </svg>
                <span className="text-[12px] font-extrabold leading-[1.2] text-[#141C17]">
                  Global
                  <br />
                  Delivery
                </span>
              </div>

              {/* 6. Dedicated Export Support */}
              <div className="flex items-center justify-center gap-2.5 px-2 text-left">
                <svg
                  viewBox="0 0 40 36"
                  aria-hidden="true"
                  className="h-8 w-9 shrink-0"
                  fill="none"
                  stroke="#0B7A0C"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7 22v-3a13 13 0 0 1 26 0v3" />
                  <rect x="4" y="18" width="6" height="10" rx="2.5" fill="#0B7A0C" />
                  <rect x="30" y="18" width="6" height="10" rx="2.5" fill="#0B7A0C" />
                  <path d="M33 28a6 6 0 0 1-6 5h-4" />
                  <circle cx="21" cy="33" r="2.2" fill="#0B7A0C" />
                </svg>
                <span className="text-[12px] font-extrabold leading-[1.2] text-[#141C17]">
                  Dedicated
                  <br />
                  Export Support
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CTA — Let's Grow Together */}
      <section className="relative w-full overflow-hidden bg-[#03290C] font-sans text-white">
        {/* Ambient Emerald Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_68%_45%,rgba(16,105,36,0.55)_0%,rgba(5,49,16,0.92)_58%,rgba(2,28,9,1)_100%)]"
        />

        {/* Left Wooden Bowl Dates Image with Seamless Fade */}
        <div
          aria-hidden="true"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 55%, rgba(0,0,0,0) 100%)",
            maskImage:
              "linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 55%, rgba(0,0,0,0) 100%)",
          }}
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-[38%] lg:block"
        >
          <Image
            src="/mobile-hero.jpg"
            alt="Premium Pakistani dates in wooden bowl"
            fill
            sizes="38vw"
            decoding="async"
            className="object-cover object-left"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#022009]/80 via-transparent to-[#022009]/35" />
        </div>

        {/* Content */}
        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-9 pb-12 sm:px-6 lg:grid lg:grid-cols-12 lg:items-center lg:px-8 lg:pt-10 lg:pb-14">
          <div className="hidden lg:col-span-3 lg:block" />

          <div className="flex flex-col items-center text-center lg:col-span-9">
            {/* Eyebrow with Container Icon + Gold Lines */}
            <div className="flex w-full max-w-2xl items-center justify-center gap-3">
              <span className="hidden h-[1.5px] flex-1 bg-gradient-to-r from-transparent via-[#E5A923]/80 to-[#F4C41C] sm:block" />
              <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.12em] text-white sm:text-[12.5px]">
                <svg
                  viewBox="0 0 46 34"
                  aria-hidden="true"
                  className="h-5 w-7 shrink-0"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 10l7-5 7 5" />
                  <path d="M23 2v3" />
                  <rect x="4" y="11" width="38" height="20" rx="2" />
                  <path d="M13 11v20M23 11v20M33 11v20" />
                </svg>
                <span>
                  Looking to Import{" "}
                  <span className="text-[#F4C41C]">
                    Premium Pakistani Dates
                  </span>
                  ?
                </span>
              </div>
              <span className="hidden h-[1.5px] flex-1 bg-gradient-to-l from-transparent via-[#E5A923]/80 to-[#F4C41C] sm:block" />
            </div>

            {/* Serif Italic Headline */}
            <h2 className="mt-2 font-serif text-[36px] font-bold italic leading-[1.08] tracking-[-0.01em] drop-shadow-[0_4px_14px_rgba(0,0,0,0.45)] sm:text-[48px] lg:text-[54px]">
              <span className="text-white">Let&apos;s Grow </span>
              <span className="relative inline-block text-[#F4C41C]">
                Together
                <svg
                  viewBox="0 0 220 18"
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-2 left-0 h-3.5 w-full"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M4 13 Q110 1 216 10"
                    fill="none"
                    stroke="#F4C41C"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>

            {/* Description */}
            <p className="mt-4 max-w-[670px] text-[13.5px] font-medium leading-[1.6] text-white/95 sm:text-[15.5px]">
              Partner with Indus Dates for premium Pakistani dates, competitive
              export pricing and consistent quality. Discover dependable export
              solutions tailored to international importers and distributors.
            </p>

            {/* CTA Buttons */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact-us#quote-form"
                className="group inline-flex items-center gap-2.5 rounded-full border-2 border-[#FFE37A] bg-gradient-to-b from-[#FFE05D] to-[#EAB012] px-6 py-3 text-[13.5px] font-extrabold text-[#0B1D0F] shadow-[0_8px_24px_rgba(244,196,28,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#FFE885] hover:to-[#F4C41C] sm:px-7 sm:text-[14.5px]"
              >
                <svg
                  viewBox="0 0 46 34"
                  aria-hidden="true"
                  className="h-5 w-7 shrink-0"
                  fill="none"
                  stroke="#0B1D0F"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 10l7-5 7 5" />
                  <path d="M23 2v3" />
                  <rect x="4" y="11" width="38" height="20" rx="2" />
                  <path d="M13 11v20M23 11v20M33 11v20" />
                </svg>
                <span>Request Your Wholesale Quote</span>
                <ArrowRight className="h-4 w-4 stroke-[2.6] transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/contact-us"
                className="group inline-flex items-center gap-2.5 rounded-full border-2 border-white/95 bg-[#03250B]/75 px-6 py-3 text-[13.5px] font-extrabold text-white shadow-[0_6px_18px_rgba(0,0,0,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F4C41C] hover:bg-[#063A12] sm:px-7 sm:text-[14.5px]"
              >
                <svg
                  viewBox="0 0 40 36"
                  aria-hidden="true"
                  className="h-5 w-6 shrink-0"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7 22v-3a13 13 0 0 1 26 0v3" />
                  <rect x="4" y="18" width="6" height="10" rx="2.5" fill="#FFFFFF" />
                  <rect x="30" y="18" width="6" height="10" rx="2.5" fill="#FFFFFF" />
                  <path d="M33 28a6 6 0 0 1-6 5h-4" />
                  <circle cx="21" cy="33" r="2" fill="#FFFFFF" />
                </svg>
                <span>Contact Our Export Team</span>
                <ArrowRight className="h-4 w-4 stroke-[2.6] transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Bottom 5-Item Gold Trust Bar */}
            <div className="mt-7 w-full max-w-4xl border-t border-white/15 pt-5">
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-[#E5A923]/75">
                {/* 1. Bulk Export Supply */}
                <div className="flex items-center justify-center gap-2.5 px-2 text-left">
                  <svg
                    viewBox="0 0 46 34"
                    aria-hidden="true"
                    className="h-7 w-9 shrink-0"
                    fill="none"
                    stroke="#F4C41C"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M16 10l7-5 7 5" />
                    <path d="M23 2v3" />
                    <rect x="4" y="11" width="38" height="20" rx="2" />
                    <path d="M13 11v20M23 11v20M33 11v20" />
                  </svg>
                  <span className="text-[11.5px] font-bold leading-[1.25] text-white">
                    Bulk Export
                    <br />
                    Supply
                  </span>
                </div>

                {/* 2. Export-Grade Quality */}
                <div className="flex items-center justify-center gap-2.5 px-2 text-left">
                  <svg
                    viewBox="0 0 36 44"
                    aria-hidden="true"
                    className="h-7 w-6 shrink-0"
                  >
                    <circle cx="18" cy="15" r="11" fill="#F4C41C" />
                    <path
                      d="M13.5 15.2l3 3 6.2-6.3"
                      fill="none"
                      stroke="#053611"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <polygon points="12,24 7,40 14.5,36 18,41 18,26" fill="#F4C41C" />
                    <polygon points="24,24 29,40 21.5,36 18,41 18,26" fill="#F4C41C" />
                  </svg>
                  <span className="text-[11.5px] font-bold leading-[1.25] text-white">
                    Export-Grade
                    <br />
                    Quality
                  </span>
                </div>

                {/* 3. Competitive Wholesale Pricing */}
                <div className="flex items-center justify-center gap-2.5 px-2 text-left">
                  <svg
                    viewBox="0 0 64 48"
                    aria-hidden="true"
                    className="h-7 w-9 shrink-0"
                    fill="none"
                    stroke="#F4C41C"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M10 21l8-8c2.2-2.2 5.5-2.3 7.8-.2l5.2 4.6" />
                    <path d="M54 21l-8-8c-2.2-2.2-5.5-2.3-7.8-.2l-5.2 4.6" />
                    <path d="M25 20l6 5.2c1.8 1.6 4.6 1.5 6.3-.2l5.4-5" />
                    <path d="M14 25l9.5 9c1.5 1.4 3.9 1.5 5.4.2l1.8-1.5" />
                    <path d="M50 25l-9.5 9c-1.5 1.4-3.9 1.5-5.4.2l-1.8-1.5" />
                  </svg>
                  <span className="text-[11.5px] font-bold leading-[1.25] text-white">
                    Competitive
                    <br />
                    Wholesale Pricing
                  </span>
                </div>

                {/* 4. Worldwide Export Solutions */}
                <div className="flex items-center justify-center gap-2.5 px-2 text-left">
                  <svg
                    viewBox="0 0 36 36"
                    aria-hidden="true"
                    className="h-7 w-7 shrink-0"
                    fill="none"
                    stroke="#F4C41C"
                    strokeWidth="2.4"
                  >
                    <circle cx="18" cy="18" r="13.5" />
                    <ellipse cx="18" cy="18" rx="6" ry="13.5" />
                    <path d="M4.8 13.5h26.4M4.8 22.5h26.4" />
                  </svg>
                  <span className="text-[11.5px] font-bold leading-[1.25] text-white">
                    Worldwide Export
                    <br />
                    Solutions
                  </span>
                </div>

                {/* 5. Reliable Long-Term Supply */}
                <div className="col-span-2 flex items-center justify-center gap-2.5 px-2 text-left sm:col-span-1">
                  <svg
                    viewBox="0 0 36 36"
                    aria-hidden="true"
                    className="h-7 w-7 shrink-0"
                    fill="none"
                    stroke="#F4C41C"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="4" y="7" width="28" height="25" rx="4" />
                    <path d="M12 3v7M24 3v7M4 14h28" />
                    <path d="M13 22.5l3.2 3.2 6.8-6.8" />
                  </svg>
                  <span className="text-[11.5px] font-bold leading-[1.25] text-white">
                    Reliable
                    <br />
                    Long-Term Supply
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Curved Gold Ribbon */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-5 overflow-hidden leading-none"
        >
          <svg
            viewBox="0 0 1440 36"
            preserveAspectRatio="none"
            className="h-full w-full"
          >
            <path
              d="M0,18 Q480,0 960,22 T1440,14 L1440,36 L0,36 Z"
              fill="#D4AF37"
              opacity="0.95"
            />
          </svg>
        </div>
      </section>
    </main>
  );
}