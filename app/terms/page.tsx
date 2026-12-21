"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    AlertTriangle,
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

function TermsRow({ section }: { section: TermsSection }) {
    const Icon = section.icon;

    return (
        <article className="group flex items-start gap-4 rounded-xl border-b border-[#DCE7D7] px-2 -mx-2 py-4.5 transition-colors duration-200 hover:bg-[#F3F8F1]">
            <div className="flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-2xl border border-[#C6DEC0] bg-[#EEF6EA] text-[#0B5A18] transition-all duration-200 group-hover:border-[#0B5A18] group-hover:bg-[#0B5A18] group-hover:text-white">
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

                {section.points && (
                    <ul className="mt-2 space-y-1 text-[12.5px] sm:text-[13px] font-bold text-[#0B5A18]">
                        {section.points.map((point) => (
                            <li key={point} className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#8F470B]" />
                                <span>{point}</span>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </article>
    );
}

export default function TermsAndConditionsPage() {
    return (
        <main className="min-h-screen bg-[#FCFBF7] text-[#141D17] font-sans">
            {/* HERO BANNER */}
            <header className="relative w-full overflow-hidden bg-[#063612] text-white">
                <Image
                    src="/hero.jpg"
                    alt="Indus Dates palm grove and Pakistani dates"
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover object-right"
                />

                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                        background:
                            "linear-gradient(90deg, #043211 0%, #074A19 36%, rgba(7, 74, 25, 0.86) 54%, rgba(7, 74, 25, 0.25) 78%, rgba(7, 74, 25, 0.08) 100%)",
                    }}
                />

                <div className="relative z-10 mx-auto max-w-[1440px] px-4 py-10 sm:px-8 lg:px-12 lg:py-12">
                    <div className="max-w-[620px]">
                        <div className="inline-flex items-center gap-2.5">
                            <span className="text-xs sm:text-sm font-black uppercase tracking-[0.18em] text-[#E6F4E8]">
                                INDUS DATES
                            </span>
                            <span className="h-[3px] w-14 rounded-full bg-[#FFD000]" />
                        </div>

                        <h1 className="mt-2 text-3xl sm:text-5xl font-black tracking-tight text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)]">
                            Terms &amp; Conditions
                        </h1>

                        <p className="mt-2 text-lg sm:text-2xl font-extrabold text-[#FFD000]">
                            Clear Terms for Global B2B Inquiries
                        </p>

                        <p className="mt-2 max-w-[540px] text-sm sm:text-base font-medium leading-relaxed text-[#EEF6EF]">
                            Guidelines Governing Website Access, Product Information and Export Quotations
                        </p>

                        <div className="mt-5 flex flex-wrap items-center gap-3">
                            <Link
                                href="/contact-us#quote-form"
                                className="inline-flex items-center gap-2 rounded-xl border border-[#FFD000] bg-gradient-to-b from-[#E31E26] to-[#A50C12] px-5 py-2.5 text-sm font-black text-white shadow-md transition hover:brightness-110"
                            >
                                <span>Request a Quote</span>
                            </Link>
                            <span className="rounded-lg bg-black/25 px-3 py-2 text-xs font-bold text-[#E6F4E8] backdrop-blur-xs">
                                Operator: JAK Gateway (Pvt) Ltd
                            </span>
                        </div>
                    </div>
                </div>
            </header>

            {/* TRUST STRIP */}
            <section className="w-full border-y border-[#FFD000]/30 bg-gradient-to-r from-[#042B0E] via-[#0B5A18] to-[#063612] text-white">
                <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 lg:divide-x divide-white/20">
                        {heroHighlights.map((item) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={item.label}
                                    className="flex items-center justify-center gap-3 px-4 py-3.5 text-left"
                                >
                                    <Icon className="h-6 w-6 shrink-0 text-[#FFD000]" strokeWidth={2.2} />
                                    <span className="text-xs sm:text-[13px] font-extrabold leading-tight whitespace-pre-line text-white">
                                        {item.label}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* TERMS HEADER & 2-COLUMN CONTENT */}
            <section className="w-full bg-white py-9 sm:py-12">
                <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
                    <ScrollReveal>
                        <div className="mb-6 grid gap-5 border-b border-[#DCE6D8] pb-6 lg:grid-cols-12 lg:items-center">
                            <div className="lg:col-span-5">
                                <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-[#072B0E]">
                                    Indus Dates{" "}
                                    <span className="text-[#8F470B]">– Terms &amp; Conditions</span>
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
                                        JAK Gateway (Pvt) Ltd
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
                                    sourced from{" "}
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
                                    <TermsRow section={section} />
                                </ScrollReveal>
                            ))}
                        </div>

                        <div>
                            {rightColumnSections.map((section, idx) => (
                                <ScrollReveal key={section.number} delay={idx * 30}>
                                    <TermsRow section={section} />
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
                                <Headphones className="h-6 w-6" />
                            </div>
                            <div className="border-l border-white/30 pl-4">
                                <p className="text-xs font-bold uppercase tracking-wider text-[#DCECD9]">
                                    Terms &amp; Conditions Inquiry
                                </p>
                                <a
                                    href="mailto:inquiry@indusdates.com?subject=Terms%20%26%20Conditions%20Inquiry"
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
                                    A Brand of JAK Gateway (Pvt) Ltd, Pakistan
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