"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    Building2,
    Calendar,
    Cookie,
    ArrowRight,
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

function ScrollReveal({
    children,
    className = "",
    delay = 0,
}: {
    children: ReactNode;
    className?: string;
    delay?: number;
}) {
    const ref = useRef<HTMLDivElement | null>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const prefersReduced =
            typeof window !== "undefined" &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (prefersReduced) {
            setVisible(true);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.unobserve(entry.target);
                }
            },
            { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            style={{ transitionDelay: `${delay}ms` }}
            className={`transform transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
            } ${className}`}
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

function PolicyRow({ section }: { section: PolicySection }) {
    const Icon = section.icon;

    return (
        <article className="group flex items-start gap-4 border-b border-[#DCE7D7] py-4.5 transition-colors duration-200 hover:bg-[#F3F8F1] px-2 -mx-2 rounded-xl">
            <div className="flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-2xl border border-[#C6DEC0] bg-[#EEF6EA] text-[#0B5A18] transition-all duration-200 group-hover:bg-[#0B5A18] group-hover:text-white group-hover:border-[#0B5A18]">
                <Icon className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={2} />
            </div>

            <div className="min-w-0 flex-1 pt-0.5">
                <h2 className="text-[16px] sm:text-[18px] font-black leading-snug text-[#072B0E]">
                    <span className="mr-1.5 text-[#8F470B]">{section.number}.</span>
                    {section.title}
                </h2>
                <p className="mt-1 text-[13px] sm:text-[14px] font-medium leading-[1.52] text-[#222E25]">
                    {section.body}
                </p>

                {section.externalLink && (
                    <a
                        href={section.externalLink.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1.5 text-[12px] font-extrabold text-[#0B5A18] underline decoration-[#C2862B] underline-offset-4 hover:text-[#063612]"
                    >
                        <span>{section.externalLink.label}</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                )}
            </div>
        </article>
    );
}

export default function PrivacyPolicyPage() {
    return (
        <main className="min-h-screen bg-[#FCFBF7] text-[#141D17] font-sans">
        {/* HERO BANNER */}
<header className="relative w-full bg-[#FBF9F5] pb-6 lg:pb-7 font-sans">
  {/* ================= MOBILE LAYOUT (< lg) ================= */}
  <div className="block lg:hidden w-full">
    <div className="relative h-[190px] sm:h-[220px] w-full overflow-hidden bg-[#F4F1EA]">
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
        className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#FBF9F5] to-transparent z-10"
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

      <h1 className="mt-1.5 font-serif text-[26px] sm:text-[31px] font-bold tracking-[-0.025em] leading-[1.1]">
        <span className="text-[#114E1D]">Privacy </span>
        <span className="text-[#8F3D19]">Policy</span>
      </h1>

      <div className="mt-2 inline-block rounded-full bg-[#7A3B12] px-3.5 py-1 text-[10.5px] sm:text-[11px] font-bold tracking-[0.01em] text-[#FFD800] shadow-2xs">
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

      {/* Mobile 2x2 Highlights Grid */}
      <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-xl border border-[#EAE4D7] bg-white p-3 text-left shadow-2xs">
        {heroHighlights.slice(0, 4).map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="group/mob flex items-center gap-2.5 rounded-lg border border-[#F1ECE2] bg-[#FCFBF8] px-2.5 py-2 transition-colors duration-200 hover:border-[#D9A136]/60"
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
    <div className="relative min-h-[300px] xl:min-h-[320px] w-full overflow-hidden border-b border-[#E5DEC9] bg-[#F4F1EA]">
      <Image
        src="/hero.jpg"
        alt="Indus Dates palm grove and Pakistani dates"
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
              INDUS DATES
            </span>
          </div>

          <h1 className="font-serif text-[38px] xl:text-[42px] font-bold tracking-[-0.025em] leading-[1.08]">
            <span className="text-[#114E1D]">Privacy </span>
            <span className="text-[#8F3D19]">Policy</span>
          </h1>

          <div className="inline-block rounded-full bg-[#7A3B12] px-3.5 py-1 text-[11px] font-bold tracking-[0.01em] text-[#F4B41A] shadow-2xs">
            Your Privacy Matters to Us
          </div>

          <p className="text-[13px] leading-[1.48] text-[#1C2620]">
            How We Handle Your Information with Trust, Transparency and
            Responsibility
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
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
              <span>Operator: JAK Gateway (Pvt.) Ltd.</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#7A3B12] transition-transform duration-200 group-hover/btn:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </div>

    {/* Single Overlapping Desktop Trust Bar */}
    <div className="relative z-20 mx-auto -mt-7 max-w-7xl px-8">
      <div className="grid grid-cols-5 divide-x divide-[#ECE7DC] rounded-xl border border-[#E6DFD1] bg-white px-2 py-3 shadow-[0_4px_16px_rgba(10,41,18,0.05)] transition-shadow duration-300 hover:shadow-[0_10px_24px_rgba(10,41,18,0.08)]">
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

            {/* POLICY HEADER & 2-COLUMN CONTENT */}
            <section className="w-full bg-white py-9 sm:py-12">
                <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
                    <ScrollReveal>
                        <div className="mb-6 grid gap-5 border-b border-[#DCE6D8] pb-6 lg:grid-cols-12 lg:items-center">
                            <div className="lg:col-span-5">
                                <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-[#072B0E]">
                                    Indus Dates{" "}
                                    <span className="text-[#8F470B]">– Privacy Policy</span>
                                </h2>
                                <div className="mt-3 inline-flex items-center gap-2 rounded-lg border border-[#E4D9BF] bg-[#F8F3E6] px-3.5 py-2 text-xs sm:text-sm font-bold text-[#2D2A24]">
                                    <Calendar className="h-4 w-4 text-[#0B5A18]" />
                                    <span>Last Updated: December 20, 2026</span>
                                </div>
                            </div>

                            <div className="lg:col-span-7">
                                <p className="text-[13px] sm:text-[14.5px] font-medium leading-relaxed text-[#222E25]">
                                    <strong className="font-extrabold text-[#072B0E]">Indus Dates</strong> is a
                                    brand owned and operated by{" "}
                                    <strong className="font-extrabold text-[#072B0E]">
                                        JAK Gateway (Pvt.) Ltd.
                                    </strong>
                                    , supplying premium Pakistani dates to global markets with trust,
                                    quality and consistency. Our business focuses on{" "}
                                    <strong className="font-extrabold text-[#072B0E]">
                                        Pakistani dates
                                    </strong>
                                    , including{" "}
                                    <strong className="font-extrabold text-[#072B0E]">
                                        Aseel Dates
                                    </strong>{" "}
                                    from{" "}
                                    <strong className="font-extrabold text-[#072B0E]">
                                        Khairpur, Sindh, Pakistan
                                    </strong>
                                    , serving international importers, distributors, wholesalers and
                                    other business buyers.
                                </p>
                            </div>
                        </div>
                    </ScrollReveal>

                    <div className="grid gap-x-10 lg:grid-cols-2">
                        <div>
                            {leftColumnSections.map((section, idx) => (
                                <ScrollReveal key={section.number} delay={idx * 30}>
                                    <PolicyRow section={section} />
                                </ScrollReveal>
                            ))}
                        </div>

                        <div>
                            {rightColumnSections.map((section, idx) => (
                                <ScrollReveal key={section.number} delay={idx * 30}>
                                    <PolicyRow section={section} />
                                </ScrollReveal>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CONTACT STRIP */}
            <section className="w-full bg-gradient-to-r from-[#042B0E] via-[#0B5A18] to-[#063612] text-white">
                <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-8 lg:px-12">
                    <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#FFD000]">
                                <Mail className="h-6 w-6" />
                            </div>
                            <div className="border-l border-white/30 pl-4">
                                <p className="text-xs font-bold uppercase tracking-wider text-[#DCECD9]">
                                    Privacy Contact
                                </p>
                                <a
                                    href="mailto:inquiry@indusdates.com?subject=Privacy%20Policy%20Inquiry"
                                    className="text-lg sm:text-2xl font-black text-[#FFD000] hover:underline"
                                >
                                    inquiry@indusdates.com
                                </a>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 md:border-l md:border-white/30 md:pl-6">
                            <Building2 className="h-7 w-7 shrink-0 text-[#FFD000]" />
                            <div className="text-xs sm:text-sm leading-snug">
                                <p className="font-black text-white">Indus Dates</p>
                                <p className="text-[#DCECD9]">
                                    A Brand of JAK Gateway (Pvt.) Ltd. Pakistan
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* BOTTOM LEGAL BAR */}
            <footer className="w-full border-t border-[#E0E7DD] bg-white">
                <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-3 px-4 py-4 text-xs sm:text-sm font-semibold text-[#232D26] sm:flex-row sm:px-8 lg:px-12">
                    <span className="text-lg font-black tracking-tight text-[#0B5A18]">
                        Indus Dates<sup className="text-[10px]">®</sup>
                    </span>
                    <span className="hidden sm:inline text-[#C3CEC0]">|</span>
                    <span>Premium Pakistani Dates for Global Markets</span>
                    <span className="hidden sm:inline text-[#C3CEC0]">|</span>
                    <span>© 2026 Indus Dates. All Rights Reserved.</span>
                </div>
            </footer>
        </main>
    );
}