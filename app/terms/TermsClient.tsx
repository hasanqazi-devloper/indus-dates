"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  Copyright,
  ExternalLink,
  FileCheck2,
  FileText,
  Globe,
  Headphones,
  Layers,
  Package,
  RefreshCw,
  Scale,
  ShieldCheck,
} from "lucide-react";

function useScrollReveal(threshold = 0.1) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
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
      { threshold, rootMargin: "0px 0px -30px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
}

function ScrollReveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left";
}) {
  const { ref, visible } = useScrollReveal();
  const hiddenClass =
    direction === "left" ? "about-hidden-left" : "about-hidden";
  const visibleClass =
    direction === "left" ? "about-visible-left" : "about-visible";

  return (
    <div
      ref={ref}
      style={{ animationDelay: visible ? `${delay}ms` : "0ms" }}
      className={`h-full ${visible ? visibleClass : hiddenClass} ${className}`}
    >
      {children}
    </div>
  );
}

const heroHighlights = [
  { label: "Clear Website\nTerms", icon: FileCheck2 },
  { label: "B2B Inquiry\nPlatform", icon: Globe },
  { label: "Verified Grade\nConfirmation", icon: Package },
  { label: "Protected Brand\nAssets", icon: Copyright },
  { label: "Lawful & Fair\nUsage", icon: ShieldCheck },
];

type TermsSection = {
  number: string;
  title: string;
  body: string;
  points?: string[];
  icon: typeof FileText;
};

const leftColumnSections: TermsSection[] = [
  {
    number: "01",
    title: "Introduction",
    body: "Welcome to Indus Dates. Indus Dates is a brand owned and operated by JAK Gateway (Pvt) Ltd, supplying premium Pakistani dates (including Aseel Dates sourced from Khairpur, Sindh) to international importers, distributors, wholesalers and business buyers. These Terms and Conditions govern use of the website and its inquiry facilities.",
    icon: FileText,
  },
  {
    number: "02",
    title: "Acceptance of Terms",
    body: "By accessing or using the Indus Dates website, you agree to comply with these Terms and Conditions and applicable laws. Using the website does not automatically establish a commercial relationship, purchase agreement or contract.",
    icon: CheckCircle2,
  },
  {
    number: "03",
    title: "Website Purpose",
    body: "The website operates as a B2B information and inquiry platform—not an online shopping cart or direct checkout—allowing buyers to explore varieties, review general packaging details and submit Request a Quote inquiries.",
    points: [
      "Explore Pakistani dates, Aseel Dates and export categories",
      "Submit wholesale & export inquiries via Request a Quote",
    ],
    icon: Globe,
  },
  {
    number: "04",
    title: "Products and Information",
    body: "Product names, descriptions, grades, packaging details and images are provided for informational purposes. Actual specifications may vary by crop, selection and commercial requirements, so confirm details directly before transacting.",
    icon: Package,
  },
  {
    number: "05",
    title: "Business Inquiries and Quotations",
    body: "Submitting a Request a Quote form helps us understand grades, quantities, packaging and destinations, but does not constitute an order or confirmed transaction. Any quotation is subject to stated validity and separate agreement.",
    icon: Layers,
  },
  {
    number: "06",
    title: "Intellectual Property",
    body: "The Indus Dates name, identity, logo, written content, photographs and graphics belong to JAK Gateway (Pvt) Ltd and may not be copied, reproduced, modified or used commercially without authorization.",
    icon: Copyright,
  },
];

const rightColumnSections: TermsSection[] = [
  {
    number: "07",
    title: "Acceptable Website Use",
    body: "Visitors must use the website lawfully and are responsible for voluntarily submitted information. False inquiries, unauthorized access, interference, malicious code or unlawful content misuse are strictly prohibited.",
    icon: ShieldCheck,
  },
  {
    number: "08",
    title: "Third-Party Links",
    body: "External websites, platforms or services linked for information or communication operate independently. Indus Dates does not control their content or practices, so review their terms before using them.",
    icon: ExternalLink,
  },
  {
    number: "09",
    title: "Disclaimer",
    body: "Website content is provided for general business information and is not a substitute for formal product specifications or a separate commercial contract. Details and availability may be updated when necessary.",
    icon: AlertTriangle,
  },
  {
    number: "10",
    title: "Limitation of Liability",
    body: "To the extent permitted by law, JAK Gateway (Pvt) Ltd and Indus Dates are not liable for losses arising solely from reliance on general website information without prior confirmation, except where law bars limitation.",
    icon: Scale,
  },
  {
    number: "11",
    title: "Changes to Terms and Conditions",
    body: "Indus Dates may revise these Terms and Conditions as needed and publish updates on this page with a revised Last Updated date. Continued use after publication is subject to the updated terms where permitted by law.",
    icon: RefreshCw,
  },
  {
    number: "12",
    title: "Contact Information",
    body: "For questions or inquiries concerning these Terms and Conditions or website use, contact Indus Dates (JAK Gateway (Pvt) Ltd, Pakistan) at inquiry@indusdates.com with subject 'Terms & Conditions Inquiry'.",
    icon: Headphones,
  },
];

const pairedSections: [TermsSection, TermsSection][] = leftColumnSections.map(
  (left, index) => [left, rightColumnSections[index]]
);

function TermsCard({ section }: { section: TermsSection }) {
  const Icon = section.icon;

  return (
    <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#EAE4D7] bg-white p-4 shadow-[0_6px_18px_rgba(16,42,23,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D9A136] hover:shadow-[0_12px_24px_rgba(14,77,27,0.11)]">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] origin-left scale-x-0 bg-gradient-to-r from-[#0E4D1B] via-[#D9A136] to-[#8F3D19] transition-transform duration-300 group-hover:scale-x-100"
      />

      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#EAE4D7] bg-[#FAF6EE] text-[#0E4D1B] transition-all duration-200 group-hover:scale-105 group-hover:bg-[#0E4D1B] group-hover:text-[#F4B41A]">
          <Icon className="h-4.5 w-4.5" strokeWidth={2} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span className="rounded-md bg-[#FAF6EE] border border-[#EAE4D7] px-1.5 py-0.5 text-[10.5px] font-extrabold text-[#8F3D19]">
              {section.number}
            </span>
            <h2 className="font-sans text-[14.5px] font-extrabold leading-snug text-[#0E4D1B]">
              {section.title}
            </h2>
          </div>

          <p className="mt-1.5 text-[12.5px] leading-[1.58] text-[#2B352E]">
            {section.body}
          </p>

          {section.points && (
            <ul className="mt-2 space-y-1 text-[12px] font-bold text-[#0E4D1B]">
              {section.points.map((point) => (
                <li key={point} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#8F3D19]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </article>
  );
}

export default function TermsAndConditionsPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#FBF9F5] text-[#141D17] font-sans">
      <style jsx>{`
        @keyframes aboutReveal {
          0% {
            opacity: 0;
            transform: translate3d(0, 16px, 0) scale(0.99);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }
        @keyframes aboutRevealLeft {
          0% {
            opacity: 0;
            transform: translate3d(-18px, 0, 0) scale(0.99);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }
        .about-hidden {
          opacity: 0;
          transform: translate3d(0, 16px, 0) scale(0.99);
        }
        .about-hidden-left {
          opacity: 0;
          transform: translate3d(-18px, 0, 0) scale(0.99);
        }
        .about-visible {
          animation: aboutReveal 0.62s cubic-bezier(0.22, 1, 0.36, 1) both;
          will-change: transform, opacity;
        }
        .about-visible-left {
          animation: aboutRevealLeft 0.68s cubic-bezier(0.22, 1, 0.36, 1) both;
          will-change: transform, opacity;
        }
        @media (prefers-reduced-motion: reduce) {
          .about-hidden,
          .about-hidden-left,
          .about-visible,
          .about-visible-left {
            opacity: 1 !important;
            transform: none !important;
            animation: none !important;
          }
        }
      `}</style>

      {/* HERO BANNER */}
      <header className="relative w-full overflow-x-clip bg-[#FBF9F5] pb-6 lg:pb-7 font-sans">
        {/* ================= MOBILE LAYOUT (< lg) ================= */}
        <div className="block lg:hidden w-full">
          <div className="relative h-[215px] sm:h-[250px] w-full overflow-hidden bg-[#072E11]">
            <Image
              src="/mobile-hero.jpg"
              alt="Indus Dates palm grove and Pakistani dates"
              fill
              priority
              decoding="async"
              sizes="100vw"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#072E11]/85 via-[#072E11]/35 to-transparent z-10"
            />
          </div>

          <div className="relative z-20 mx-auto w-full max-w-xl px-4 pt-2 text-center">
            <div className="inline-flex items-center justify-center gap-2">
              <span className="h-[2px] w-4 bg-[#E6A03C]" />
              <span className="text-[10px] font-extrabold tracking-[0.14em] text-[#111814] uppercase">
                INDUS DATES
              </span>
              <span className="h-[2px] w-4 bg-[#E6A03C]" />
            </div>

            <h1 className="mt-1.5 font-serif text-[27px] sm:text-[31px] font-bold tracking-[-0.025em] leading-[1.08]">
              <span className="text-[#114E1D]">Terms &amp; </span>
              <span className="text-[#8F3D19]">Conditions</span>
            </h1>

            <div className="mt-2 inline-block rounded-full bg-[#7A3B12] px-3.5 py-1 text-[10.5px] sm:text-[11px] font-bold tracking-[0.01em] text-[#F4B41A] shadow-2xs">
              Clear Terms for Global B2B Inquiries
            </div>

            <p className="mt-2 text-[12.5px] sm:text-[13px] leading-[1.48] text-[#1C2620]">
              Guidelines Governing Website Access, Product Information and Export
              Quotations
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
              <Link
                href="/contact-us#quote-form"
                className="group/btn inline-flex items-center gap-1.5 rounded-md bg-gradient-to-b from-[#176124] to-[#0E4619] px-4 py-2 text-xs font-bold text-white shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-md active:scale-[0.98]"
              >
                <span>Request a Quote</span>
                <ArrowRight className="h-3.5 w-3.5 text-white transition-transform duration-200 group-hover/btn:translate-x-1" />
              </Link>
              <Link
                href="/contact-us"
                className="group/btn inline-flex items-center gap-1.5 rounded-md border border-[#7A3B12]/60 bg-white/95 px-3.5 py-2 text-xs font-bold text-[#7A3B12] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7A3B12] hover:bg-white hover:shadow-sm active:scale-[0.98]"
              >
                <span>JAK Gateway (Pvt) Ltd</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#7A3B12] transition-transform duration-200 group-hover/btn:translate-x-1" />
              </Link>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-xl border border-[#EAE4D7] bg-white p-3 text-left shadow-2xs">
              {heroHighlights.slice(0, 4).map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="group/mob flex items-center gap-2.5 rounded-lg border border-[#EAE4D7] bg-[#FAF6EE] px-2.5 py-2 transition-colors duration-200 hover:border-[#D9A136]/60"
                  >
                    <Icon
                      strokeWidth={1.9}
                      className="h-5 w-5 shrink-0 text-[#175C23] transition-transform duration-200 group-hover/mob:scale-110"
                    />
                    <span className="text-[11px] font-extrabold leading-tight text-[#111814] whitespace-pre-line">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ================= DESKTOP LAYOUT (>= lg) ================= */}
        <div className="hidden lg:block overflow-x-hidden">
          <div className="relative min-h-[320px] xl:min-h-[340px] w-full overflow-hidden border-b border-[#1E4725] bg-[#072E11]">
            <Image
              src="/hero.jpg"
              alt="Indus Dates palm grove and Pakistani dates"
              fill
              priority
              decoding="async"
              sizes="100vw"
              className="object-cover object-[76%_58%]"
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
                    INDUS DATES
                  </span>
                </div>

                <h1 className="font-serif text-[42px] xl:text-[46px] font-bold tracking-[-0.025em] leading-[1.08]">
                  <span className="text-white">Terms &amp; </span>
                  <span className="text-[#F4B41A]">Conditions</span>
                </h1>

                <div className="inline-block rounded-full border border-[#F4B41A]/35 bg-[#7A3B12] px-3.5 py-1 text-[11px] font-bold tracking-[0.01em] text-[#F4B41A] shadow-2xs">
                  Clear Terms for Global B2B Inquiries
                </div>

                <p className="text-[13px] leading-[1.48] text-[#E5EFE7]">
                  Guidelines Governing Website Access, Product Information and Export
                  Quotations
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <Link
                    href="/contact-us#quote-form"
                    className="group/btn inline-flex items-center gap-1.5 rounded-md bg-gradient-to-b from-[#1E7A2F] to-[#114E1D] border border-[#F4B41A]/40 px-4 py-2 text-xs font-bold text-white shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-md active:scale-[0.98]"
                  >
                    <span>Request a Quote</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#F4B41A] transition-transform duration-200 group-hover/btn:translate-x-1" />
                  </Link>
                  <Link
                    href="/contact-us"
                    className="group/btn inline-flex items-center gap-1.5 rounded-md border border-white/50 bg-white/95 px-3.5 py-2 text-xs font-bold text-[#7A3B12] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F4B41A] hover:bg-white hover:shadow-sm active:scale-[0.98]"
                  >
                    <span>Operator: JAK Gateway (Pvt) Ltd</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#7A3B12] transition-transform duration-200 group-hover/btn:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-20 mx-auto -mt-7 max-w-7xl px-8">
            <div className="grid grid-cols-5 divide-x divide-[#EAE4D7] rounded-xl border border-[#EAE4D7] bg-white px-2 py-3 shadow-[0_4px_16px_rgba(10,41,18,0.05)] transition-shadow duration-300 hover:shadow-[0_10px_24px_rgba(10,41,18,0.08)]">
              {heroHighlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="group/desk flex items-center gap-2.5 px-3.5 py-1 transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <Icon
                      strokeWidth={1.9}
                      className="h-7 w-7 shrink-0 text-[#175C23] transition-transform duration-200 group-hover/desk:scale-110 group-hover/desk:text-[#8F3D19]"
                    />
                    <span className="text-[11.5px] font-extrabold leading-[1.2] tracking-[-0.01em] text-[#111814] whitespace-pre-line transition-colors duration-200 group-hover/desk:text-[#0E4D1B]">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      {/* TERMS HEADER & EQUAL 2-COLUMN CARDS */}
      <section className="w-full border-b border-[#EAE4D7] bg-[#FBF9F5] py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="left">
            <div className="group relative mb-6 grid gap-4 overflow-hidden rounded-2xl border border-[#EAE4D7] bg-white p-5 shadow-[0_6px_18px_rgba(16,42,23,0.05)] transition-all duration-300 hover:border-[#D9A136] hover:shadow-[0_12px_24px_rgba(14,77,27,0.1)] lg:grid-cols-12 lg:items-center">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] origin-left scale-x-0 bg-gradient-to-r from-[#0E4D1B] via-[#D9A136] to-[#8F3D19] transition-transform duration-300 group-hover:scale-x-100"
              />

              <div className="lg:col-span-5">
                <div className="flex items-center gap-2.5">
                  <span className="h-[3px] w-7 rounded-full bg-[#D9A136]" />
                  <h2 className="font-sans text-[22px] sm:text-[26px] font-extrabold tracking-tight text-[#0E4D1B]">
                    Indus Dates{" "}
                    <span className="text-[#8F3D19]">– Terms &amp; Conditions</span>
                  </h2>
                </div>
                <div className="mt-2.5 inline-flex items-center gap-2 rounded-full border border-[#EAE4D7] bg-[#FAF6EE] px-3.5 py-1 text-[11.5px] font-bold text-[#2B352E]">
                  <Calendar className="h-3.5 w-3.5 text-[#0E4D1B]" />
                  <span>Last Updated: December 20, 2026</span>
                </div>
              </div>

              <div className="border-l-[3px] border-[#0E4D1B] pl-4 lg:col-span-7">
                <p className="text-[13px] leading-[1.6] text-[#2B352E]">
                  <strong className="font-extrabold text-[#0E4D1B]">
                    Indus Dates
                  </strong>{" "}
                  is a brand owned and operated by{" "}
                  <strong className="font-extrabold text-[#0E4D1B]">
                    JAK Gateway (Pvt) Ltd
                  </strong>
                  , supplying premium Pakistani dates to global markets with
                  trust, quality and consistency. Our business focuses on{" "}
                  <strong className="font-extrabold text-[#0E4D1B]">
                    Pakistani dates
                  </strong>
                  , including{" "}
                  <strong className="font-extrabold text-[#0E4D1B]">
                    Aseel Dates
                  </strong>{" "}
                  sourced from{" "}
                  <strong className="font-extrabold text-[#0E4D1B]">
                    Khairpur, Sindh, Pakistan
                  </strong>
                  , serving international importers, distributors, wholesalers
                  and other business buyers.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <div className="grid gap-4 lg:grid-cols-2 lg:auto-rows-fr">
            {pairedSections.map(([leftSection, rightSection], rowIdx) => (
              <div key={leftSection.number} className="contents">
                <ScrollReveal delay={rowIdx * 25}>
                  <TermsCard section={leftSection} />
                </ScrollReveal>
                <ScrollReveal delay={rowIdx * 25 + 15}>
                  <TermsCard section={rightSection} />
                </ScrollReveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT STRIP */}
      <section className="w-full bg-gradient-to-r from-[#062C0F] via-[#0E4D1B] to-[#072E11] text-white">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F4B41A]/35 bg-white/10 text-[#F4B41A]">
                <Headphones className="h-5 w-5" />
              </div>
              <div className="border-l border-white/25 pl-3.5">
                <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#DCECD9]">
                  Terms &amp; Conditions Inquiry
                </p>
                <a
                  href="mailto:inquiry@indusdates.com?subject=Terms%20%26%20Conditions%20Inquiry"
                  className="text-base sm:text-xl font-extrabold text-[#F4B41A] hover:underline"
                >
                  inquiry@indusdates.com
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3.5 md:border-l md:border-white/25 md:pl-6">
              <Building2 className="h-6 w-6 shrink-0 text-[#F4B41A]" />
              <div className="text-xs leading-snug">
                <p className="font-extrabold text-white">Indus Dates</p>
                <p className="text-[#DCECD9]">
                  A Brand of JAK Gateway (Pvt) Ltd, Pakistan
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM LEGAL BAR */}
      <footer className="w-full border-t-[8px] border-[#0E4D1B] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2.5 px-4 py-3.5 text-xs font-semibold text-[#232D26] sm:flex-row sm:px-6 lg:px-8">
          <span className="text-sm font-black tracking-tight text-[#0E4D1B]">
            Indus Dates<sup className="text-[9px]">®</sup>
          </span>
          <span className="hidden sm:inline text-[#D5CEBE]">|</span>
          <span>Premium Pakistani Dates for Global Markets</span>
          <span className="hidden sm:inline text-[#D5CEBE]">|</span>
          <span>© 2026 Indus Dates. All Rights Reserved.</span>
        </div>
      </footer>
    </main>
  );
}