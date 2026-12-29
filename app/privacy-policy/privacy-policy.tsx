"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Calendar,
  Cookie,
  Database,
  ExternalLink,
  FileText,
  Globe,
  Headphones,
  Layers,
  Lock,
  Mail,
  RefreshCw,
  Send,
  Settings,
  ShieldCheck,
  UserCheck,
  Users,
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
      className={`${visible ? visibleClass : hiddenClass} ${className}`}
    >
      {children}
    </div>
  );
}

const heroHighlights = [
  { label: "Your Information\nYour Control", icon: ShieldCheck },
  { label: "Business\nTransparency", icon: Globe },
  { label: "Responsible\nHandling", icon: Lock },
  { label: "B2B Focused\n& Relevant", icon: Users },
  { label: "Premium\nPakistani Dates", icon: Layers },
];

type PolicySection = {
  number: string;
  title: string;
  body: string;
  externalLink?: { label: string; href: string };
  icon: typeof FileText;
};

const leftColumnSections: PolicySection[] = [
  {
    number: "01",
    title: "Introduction",
    body: "This Privacy Policy explains how information is handled when you visit our website, submit business inquiries or communicate with Indus Dates for business-related purposes.",
    icon: FileText,
  },
  {
    number: "02",
    title: "Information We Collect",
    body: "We may collect information you voluntarily provide, such as your name, email address, company name, country, phone number and message, when you submit an inquiry or contact us.",
    icon: Database,
  },
  {
    number: "03",
    title: "How We Use Information",
    body: "Information may be used to respond to inquiries, communicate with business contacts, understand product requirements, prepare quotations and provide relevant information about our Pakistani dates and export activities.",
    icon: Settings,
  },
  {
    number: "04",
    title: "Website Forms and Business Inquiries",
    body: "Our Request a Quote form allows international buyers to contact us regarding Pakistani dates, including Aseel Dates, product grades, packaging and export requirements.",
    icon: Building2,
  },
  {
    number: "05",
    title: "Cookies and Analytics",
    body: "Our website uses Google Analytics to understand website traffic and visitor interactions. You can manage cookies through your browser settings.",
    externalLink: {
      label: "Google Privacy Policy",
      href: "https://policies.google.com/privacy",
    },
    icon: Cookie,
  },
  {
    number: "06",
    title: "Third-Party Services",
    body: "We use third-party services such as Google Analytics (for website analytics) and WhatsApp (for business communication). These services operate under their respective terms and privacy policies.",
    icon: Layers,
  },
  {
    number: "07",
    title: "Sharing of Information",
    body: "Information may be shared where relevant to the purpose for which it was provided or where necessary in connection with applicable business or legal requirements.",
    icon: Users,
  },
  {
    number: "08",
    title: "International Business Communications",
    body: "Indus Dates communicates with buyers, importers and business contacts in different countries. Information you provide may be processed through the relevant communication and service providers.",
    icon: Globe,
  },
];

const rightColumnSections: PolicySection[] = [
  {
    number: "09",
    title: "Data Retention",
    body: "Information received through inquiries and communications may be retained for a period relevant to the inquiry, business relationship or applicable recordkeeping requirements.",
    icon: Database,
  },
  {
    number: "10",
    title: "Data Security",
    body: "We handle information responsibly and take appropriate measures in line with our business needs. You should avoid sharing sensitive financial information through general inquiries.",
    icon: ShieldCheck,
  },
  {
    number: "11",
    title: "Privacy Rights and Requests",
    body: "Depending on your location and applicable requirements, you may contact us to request access, correction, deletion or other information related to your data.",
    icon: UserCheck,
  },
  {
    number: "12",
    title: "Marketing Communications",
    body: "Submitting an inquiry does not automatically subscribe you to promotional communications. You may contact us if you no longer wish to receive such communications.",
    icon: Send,
  },
  {
    number: "13",
    title: "External Website Links",
    body: "Our website may contain links to external websites. These websites operate independently, and we encourage you to review their privacy policies before providing information.",
    icon: ExternalLink,
  },
  {
    number: "14",
    title: "Children's Privacy",
    body: "Our website is intended for business and commercial use. We do not knowingly request children's personal information through our standard business inquiry form.",
    icon: Users,
  },
  {
    number: "15",
    title: "Changes to This Privacy Policy",
    body: "This Privacy Policy may be updated from time to time to reflect changes in our website, business communication practices or relevant requirements. The latest version will be published on this page.",
    icon: RefreshCw,
  },
  {
    number: "16",
    title: "Contact Us",
    body: "For questions, concerns or requests relating to this Privacy Policy or information submitted through the Indus Dates website, please contact us.",
    icon: Headphones,
  },
];

function PolicyCard({ section }: { section: PolicySection }) {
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

          {section.externalLink && (
            <a
              href={section.externalLink.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-[11.5px] font-bold text-[#0E4D1B] underline decoration-[#D9A136] underline-offset-4 transition-colors duration-200 hover:text-[#8F3D19]"
            >
              <span>{section.externalLink.label}</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function PrivacyPolicyPage() {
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
              <span className="text-[#114E1D]">Privacy </span>
              <span className="text-[#8F3D19]">Policy</span>
            </h1>

            <div className="mt-2 inline-block rounded-full bg-[#7A3B12] px-3.5 py-1 text-[10.5px] sm:text-[11px] font-bold tracking-[0.01em] text-[#F4B41A] shadow-2xs">
              Your Privacy Matters to Us
            </div>

            <p className="mt-2 text-[12.5px] sm:text-[13px] leading-[1.48] text-[#1C2620]">
              How We Handle Your Information with Trust, Transparency and Responsibility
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
                <span>JAK Gateway (Pvt.) Ltd.</span>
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
                  <span className="text-white">Privacy </span>
                  <span className="text-[#F4B41A]">Policy</span>
                </h1>

                <div className="inline-block rounded-full border border-[#F4B41A]/35 bg-[#7A3B12] px-3.5 py-1 text-[11px] font-bold tracking-[0.01em] text-[#F4B41A] shadow-2xs">
                  Your Privacy Matters to Us
                </div>

                <p className="text-[13px] leading-[1.48] text-[#E5EFE7]">
                  How We Handle Your Information with Trust, Transparency and
                  Responsibility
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
                    <span>Operator: JAK Gateway (Pvt.) Ltd.</span>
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

      {/* POLICY HEADER & EQUAL 2-COLUMN CARDS */}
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
                    <span className="text-[#8F3D19]">– Privacy Policy</span>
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
                    JAK Gateway (Pvt) Ltd.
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
                  from{" "}
                  <strong className="font-extrabold text-[#0E4D1B]">
                    Khairpur, Sindh, Pakistan
                  </strong>
                  , serving international importers, distributors, wholesalers
                  and other business buyers.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <div className="grid gap-4 lg:grid-cols-2 lg:items-stretch">
            <div className="flex flex-col gap-4">
              {leftColumnSections.map((section, idx) => (
                <ScrollReveal key={section.number} delay={idx * 25} className="flex-1">
                  <PolicyCard section={section} />
                </ScrollReveal>
              ))}
            </div>

            <div className="flex flex-col gap-4">
              {rightColumnSections.map((section, idx) => (
                <ScrollReveal key={section.number} delay={idx * 25} className="flex-1">
                  <PolicyCard section={section} />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT STRIP */}
      <section className="w-full bg-gradient-to-r from-[#062C0F] via-[#0E4D1B] to-[#072E11] text-white">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F4B41A]/35 bg-white/10 text-[#F4B41A]">
                <Mail className="h-5 w-5" />
              </div>
              <div className="border-l border-white/25 pl-3.5">
                <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#DCECD9]">
                  Privacy Contact
                </p>
                <a
                  href="mailto:inquiry@indusdates.com?subject=Privacy%20Policy%20Inquiry"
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
                  A Brand of JAK Gateway (Pvt.) Ltd. Pakistan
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