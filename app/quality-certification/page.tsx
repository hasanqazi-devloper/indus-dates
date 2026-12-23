"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    ArrowRight,
    Award,
    CheckCircle2,
    Coins,
    Container,
    FileText,
    Globe,
    Handshake,
    Layers,
    Leaf,
    MapPin,
    Package,
    Search,
    ShieldCheck,
    Sparkles,
    Truck,
    X,
} from "lucide-react";

interface CertificateDoc {
    id: string;
    docLabel: string;
    title: string;
    subtitle: string;
    issuer: string;
    previewImage: string;
    fileUrl: string;
    summary: string;
}

const trustBarItems = [
    { icon: Handshake, label: "Premium Date\nSelection" },
    { icon: Layers, label: "Multiple Quality\nGrades" },
    { icon: Search, label: "Careful Quality\nInspection" },
    { icon: Leaf, label: "Hygienic\nHandling" },
    { icon: Package, label: "Export-Ready\nPackaging" },
    { icon: Globe, label: "Reliable Global\nSupply" },
];

const commitmentItems = [
    { icon: Award, label: "Premium Product Selection" },
    { icon: Layers, label: "Consistent Quality Grades" },
    { icon: Search, label: "Careful Inspection" },
    { icon: Handshake, label: "Buyer Satisfaction" },
];

const harvestingSteps = [
    { icon: Leaf, label: "Appropriate Harvest Maturity" },
    { icon: Handshake, label: "Careful Fruit Handling" },
    { icon: Layers, label: "Initial Sorting and Selection" },
    { icon: Truck, label: "Proper Transportation" },
    { icon: ShieldCheck, label: "Suitable Post-Harvest Handling" },
];

const qcStages = [
    {
        step: "01",
        title: "Raw Material Inspection",
        desc: "Initial assessment of incoming dates.",
    },
    {
        step: "02",
        title: "Sorting & Grading",
        desc: "Selection according to quality and buyer specifications.",
    },
    {
        step: "03",
        title: "Cleaning & Processing",
        desc: "Appropriate cleaning and product preparation.",
    },
    {
        step: "04",
        title: "Quality Assessment",
        desc: "Inspection of appearance, moisture, size and defects.",
    },
    {
        step: "05",
        title: "Final Inspection",
        desc: "Final product and packaging checks before export.",
    },
];

const dateGrades = [
    {
        name: "Select Grade",
        desc: "Premium selection.",
        image: "/grades/select-grade.png",
    },
    {
        name: "GAQ Grade",
        desc: "Good Average Quality.",
        image: "/grades/gaq-grade.png",
    },
    {
        name: "FAQ Grade",
        desc: "Fair Average Quality.",
        image: "/grades/faq-grade.png",
    },
    {
        name: "Industrial Grade",
        desc: "Suitable for applicable processing uses.",
        image: "/grades/industrial-grade.png",
    },
];

const hygienePillars = [
    {
        icon: ShieldCheck,
        title: "Personal Hygiene",
        desc: "Appropriate hygiene practices during product handling.",
    },
    {
        icon: Sparkles,
        title: "Facility Cleanliness",
        desc: "Clean processing and packing environments.",
    },
    {
        icon: Search,
        title: "Pest Prevention",
        desc: "Measures to prevent pest contamination.",
    },
    {
        icon: CheckCircle2,
        title: "Product Protection",
        desc: "Appropriate handling to reduce contamination risks.",
    },
];

const packagingFeatures = [
    "Food-Grade Packaging Materials",
    "Protective Inner Liners",
    "Moisture Protection",
    "Secure Export Cartons",
    "Buyer-Specific Packaging Requirements",
];

const packagingFormats = [
    "500g Buyer Sample Box",
    "1kg Stand-up Pouch",
    "5kg Commercial Carton",
    "10kg Export Carton",
    "12.5kg Bulk Export Pack",
    "20kg Premium Pack",
];

const storageStandards = [
    "Controlled Temperature & Humidity",
    "Clean & Dry Storage Facility",
    "Pest Control & Monitoring",
    "Product Integrity & Traceability",
    "Suitable Conditions for Long-Distance Export",
];

const privateLabelServices = [
    "Private Label Packaging",
    "Custom Brand Labels",
    "Custom Branding & Design",
    "Retail & Bulk Packaging",
    "Multiple Packaging Sizes",
    "Buyer-Specific Requirements",
];

const certificates: CertificateDoc[] = [
    {
        id: "iso-22000",
        docLabel: "DOCUMENT 01",
        title: "ISO 22000:2018",
        subtitle: "Food Safety Management System Certificate.",
        issuer: "Accredited Food Safety Registrar",
        previewImage: "/certs/iso-22000-preview.png",
        fileUrl: "/certs/iso-22000-2018.pdf",
        summary:
            "Verifies food safety management controls across sourcing, grading, handling, and export packing.",
    },
    {
        id: "halal",
        docLabel: "DOCUMENT 02",
        title: "HALAL CERTIFICATE",
        subtitle: "Halal Certification Document.",
        issuer: "Authorized Halal Certification Body",
        previewImage: "/certs/halal-preview.png",
        fileUrl: "/certs/halal-certificate.pdf",
        summary:
            "Confirms compliance with Halal sourcing, processing, storage, and packaging requirements.",
    },
    {
        id: "uvas-lab",
        docLabel: "DOCUMENT 03",
        title: "UVAS LAB TEST REPORT",
        subtitle: "Laboratory Testing Report.",
        issuer: "University of Veterinary and Animal Sciences (UVAS)",
        previewImage: "/certs/uvas-preview.png",
        fileUrl: "/certs/uvas-lab-report.pdf",
        summary:
            "Independent laboratory verification covering sample purity, moisture, and safety parameters.",
    },
];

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

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.unobserve(el);
                }
            },
            { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            style={{ transitionDelay: `${delay}ms` }}
            className={`transition-all duration-700 ease-out will-change-transform ${visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                } ${className}`}
        >
            {children}
        </div>
    );
}

// Note: no overflow-hidden here so hover lift + shadow never clip card edges
const cardAnim =
    "transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#D9A136] hover:shadow-[0_12px_24px_rgba(14,77,27,0.12)]";

export default function QualityAndCertificationsPage() {
    const [selectedCert, setSelectedCert] = useState<CertificateDoc | null>(null);

    return (
        <main className="min-h-screen bg-[#FBF9F5] text-[#141D17] font-sans overflow-x-clip">
        {/* 01. HERO BANNER + HOME-STYLE TRUST BAR */}
<section className="relative w-full overflow-x-clip bg-[#FBF9F5] pb-6 lg:pb-7 font-sans">
  {/* ================= MOBILE LAYOUT (< lg) ================= */}
  <div className="block lg:hidden w-full">
    <div className="relative h-[190px] sm:h-[220px] w-full overflow-hidden bg-[#F4F1EA]">
      <Image
        src="/hero1.jpeg"
        alt="Quality inspection of Pakistani Aseel dates"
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

    <ScrollReveal className="relative z-20 mx-auto w-full max-w-xl px-4 pt-2 text-center">
      <div className="inline-flex items-center justify-center gap-2">
        <span className="h-[2px] w-4 bg-[#E6A03C]" />
        <span className="text-[10px] font-extrabold tracking-[0.14em] text-[#111814] uppercase">
          QUALITY &amp; PRODUCT STANDARDS
        </span>
        <span className="h-[2px] w-4 bg-[#E6A03C]" />
      </div>

      <h1 className="mt-1.5 font-serif text-[26px] sm:text-[31px] font-bold tracking-[-0.025em] leading-[1.1]">
        <span className="text-[#114E1D]">Quality, Naturally Delivered.</span>
        <br />
        <span className="text-[#8F3D19]">Excellence in Every Date.</span>
      </h1>

      <div className="mt-2 inline-block rounded-full bg-[#7A3B12] px-3.5 py-1 text-[10.5px] sm:text-[11px] font-bold tracking-[0.01em] text-[#FFD800] shadow-2xs">
        Certified Export-Grade Inspection &amp; Processing
      </div>

      <p className="mt-2 text-[12.5px] sm:text-[13px] leading-[1.48] text-[#1C2620]">
        From careful sourcing in Khairpur, Sindh, to grading, inspection and
        export-ready packaging, Indus Dates focuses on delivering premium
        Pakistani dates to international buyers.
      </p>

      {/* 2 Home-Style Buttons */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
        <Link
          href="/contact-us#quote-form"
          className="group/btn inline-flex items-center gap-1.5 rounded-md bg-gradient-to-b from-[#176124] to-[#0E4619] px-4 py-2 text-xs font-bold text-white shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-md active:scale-[0.98]"
        >
          <span>Request a Quote</span>
          <ArrowRight className="h-3.5 w-3.5 text-white transition-transform duration-200 group-hover/btn:translate-x-1" />
        </Link>
        <Link
          href="/export-markets"
          className="group/btn inline-flex items-center gap-1.5 rounded-md border border-[#7A3B12]/60 bg-white/95 px-3.5 py-2 text-xs font-bold text-[#7A3B12] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7A3B12] hover:bg-white hover:shadow-sm active:scale-[0.98]"
        >
          <span>Export Markets</span>
          <ArrowRight className="h-3.5 w-3.5 text-[#7A3B12] transition-transform duration-200 group-hover/btn:translate-x-1" />
        </Link>
      </div>

      {/* Mobile 2x2 Clean Highlights Grid (Home Style) */}
      <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-xl border border-[#EAE4D7] bg-white p-3 text-left shadow-2xs">
        {trustBarItems.slice(0, 4).map((item) => {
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
    </ScrollReveal>
  </div>

  {/* ================= DESKTOP LAYOUT (>= lg) ================= */}
  <div className="hidden lg:block overflow-x-hidden">
    <div className="relative min-h-[300px] xl:min-h-[320px] w-full overflow-hidden border-b border-[#E5DEC9] bg-[#F4F1EA]">
      <Image
        src="/hero1.jpeg"
        alt="Quality inspection of Pakistani Aseel dates"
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
        <ScrollReveal className="max-w-[490px] space-y-2">
          <div className="flex items-center gap-2">
            <span className="h-[2px] w-5 bg-[#E6A03C]" />
            <span className="text-[10.5px] font-extrabold tracking-[0.14em] text-[#111814] uppercase">
              QUALITY &amp; PRODUCT STANDARDS
            </span>
          </div>

          <h1 className="font-serif text-[36px] xl:text-[40px] font-bold tracking-[-0.025em] leading-[1.08]">
            <span className="text-[#114E1D]">Quality, Naturally Delivered.</span>
            <br />
            <span className="text-[#8F3D19]">Excellence in Every Date.</span>
          </h1>

          <div className="inline-block rounded-full bg-[#7A3B12] px-3.5 py-1 text-[11px] font-bold tracking-[0.01em] text-[#F4B41A] shadow-2xs">
            Certified Export-Grade Inspection &amp; Processing
          </div>

          <p className="text-[13px] leading-[1.48] text-[#1C2620]">
            From careful sourcing in Khairpur, Sindh, to grading, inspection and
            export-ready packaging, Indus Dates focuses on delivering premium
            Pakistani dates to international buyers.
          </p>

          {/* 2 Home-Style Buttons */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <Link
              href="/contact-us#quote-form"
              className="group/btn inline-flex items-center gap-1.5 rounded-md bg-gradient-to-b from-[#176124] to-[#0E4619] px-4 py-2 text-xs font-bold text-white shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-md active:scale-[0.98]"
            >
              <span>Request a Quote</span>
              <ArrowRight className="h-3.5 w-3.5 text-white transition-transform duration-200 group-hover/btn:translate-x-1" />
            </Link>
            <Link
              href="/export-markets"
              className="group/btn inline-flex items-center gap-1.5 rounded-md border border-[#7A3B12]/60 bg-white/95 px-3.5 py-2 text-xs font-bold text-[#7A3B12] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7A3B12] hover:bg-white hover:shadow-sm active:scale-[0.98]"
            >
              <span>Export Markets</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#7A3B12] transition-transform duration-200 group-hover/btn:translate-x-1" />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </div>

    {/* Overlapping 6-Item Desktop Strip (Home Style) */}
    <div className="relative z-20 mx-auto -mt-7 max-w-7xl px-8">
      <div className="grid grid-cols-6 divide-x divide-[#ECE7DC] rounded-xl border border-[#E6DFD1] bg-white px-2 py-3 shadow-[0_4px_16px_rgba(10,41,18,0.05)] transition-shadow duration-300 hover:shadow-[0_10px_24px_rgba(10,41,18,0.08)]">
        {trustBarItems.map((item) => {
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
              <span className="text-[11px] font-extrabold leading-[1.18] tracking-[-0.01em] text-[#111814] whitespace-pre-line transition-colors duration-200 group-hover/desk:text-[#0E4D1B]">
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  </div>
</section>

            {/* TRUST BAR */}
            {/* <section className="w-full border-b border-[#EAE4D7] bg-white shadow-[0_2px_10px_rgba(16,42,23,0.04)]">
        <ScrollReveal className="mx-auto max-w-7xl px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-stretch justify-between overflow-x-auto lg:overflow-visible no-scrollbar">
            {trustBarItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className={`group flex shrink-0 lg:shrink items-center justify-center gap-2.5 px-4 lg:px-5 py-1.5 lg:flex-1 transition-transform duration-200 hover:-translate-y-0.5 ${
                    idx !== trustBarItems.length - 1
                      ? "border-r border-[#E5DEC9]"
                      : ""
                  }`}
                >
                  <Icon
                    strokeWidth={2.2}
                    className="h-7 w-7 sm:h-8 sm:w-8 shrink-0 text-[#0E4D1B] transition-transform duration-300 group-hover:scale-110"
                  />
                  <span className="text-[12px] sm:text-[13px] font-extrabold leading-[1.15] tracking-[-0.01em] text-[#111814] whitespace-pre-line">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </section> */}

            {/* 02. OUR QUALITY COMMITMENT */}
            <section className="w-full border-b border-[#EAE4D7] bg-[#FBF9F5]">
                <ScrollReveal className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
                    <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
                        <div className="lg:col-span-7">
                            <div className="flex items-center gap-3">
                                <span className="h-[2.5px] w-9 rounded-full bg-[#D9A136]" />
                                <h2 className="font-sans text-[28px] sm:text-[34px] lg:text-[38px] font-extrabold leading-tight tracking-[-0.025em] text-[#0E4D1B]">
                                    Our Quality <span className="text-[#8F3D19]">Commitment</span>
                                </h2>
                            </div>

                            <div className="mt-3.5 inline-block rounded-full bg-gradient-to-r from-[#072E11] via-[#0E4D1B] to-[#175C23] px-5 py-2 sm:px-6 sm:py-2.5 shadow-sm">
                                <p className="text-[15px] sm:text-[19px] lg:text-[21px] font-extrabold tracking-[-0.01em] text-white">
                                    Quality Is at the Heart of{" "}
                                    <span className="text-[#F4B41A]">Everything We Do.</span>
                                </p>
                            </div>

                            <div className="mt-5 border-l-[3px] border-[#0E4D1B] pl-4">
                                <p className="max-w-2xl text-[14px] sm:text-[15.5px] leading-[1.58] text-[#141D17]">
                                    At Indus Dates, we focus on careful product selection, consistent
                                    grading, proper handling and buyer-specific quality requirements to
                                    deliver premium Pakistani dates for international markets.
                                </p>
                            </div>

                            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-3.5">
                                {commitmentItems.map((item) => {
                                    const Icon = item.icon;
                                    return (
                                        <div
                                            key={item.label}
                                            className={`group flex flex-col items-center justify-center rounded-[20px] border border-[#EAE4D7] bg-white px-3 py-4 text-center shadow-[0_6px_18px_rgba(16,42,23,0.05)] ${cardAnim}`}
                                        >
                                            <Icon
                                                strokeWidth={2}
                                                className="h-9 w-9 sm:h-10 sm:w-10 text-[#0E4D1B] transition-transform duration-300 group-hover:scale-110"
                                            />
                                            <span className="mt-2.5 text-[12.5px] sm:text-[13.5px] font-extrabold leading-[1.2] text-[#111814]">
                                                {item.label}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="lg:col-span-5">
                            <div className="group relative h-[280px] sm:h-[340px] lg:h-[390px] w-full overflow-hidden rounded-[20px] border border-[#EAE4D7] bg-white shadow-[0_6px_18px_rgba(16,42,23,0.06)] transition-shadow duration-300 hover:shadow-lg">
                                <Image
                                    src="/products/02.Our Core Product Royal Saudi Dates Indu Dates.png"
                                    alt="Quality specialist inspecting Pakistani Aseel dates"
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 42vw"
                                    className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                                />
                            </div>
                        </div>
                    </div>
                </ScrollReveal>
            </section>

            {/* 03. DATES SOURCING & ORIGIN */}
            <section className="relative w-full border-b border-[#EAE4D7] bg-white overflow-hidden">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#FAF6EE]/90 via-[#FBF9F5]/50 to-transparent"
                />

                <div
                    aria-hidden="true"
                    className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 z-10 w-[340px] xl:w-[390px]"
                >
                    <div className="relative h-full w-full">
                        <div className="absolute right-4 top-5 h-44 w-56 xl:right-6 xl:h-48 xl:w-64">
                            <Image
                                src="/q&c/map.png"
                                alt="Pakistan map highlighting Sindh and Khairpur origin"
                                fill
                                sizes="260px"
                                className="object-contain object-right-top drop-shadow-[0_6px_12px_rgba(0,0,0,0.08)]"
                            />
                        </div>

                        <div className="absolute bottom-0 right-0 h-32 w-72 xl:h-36 xl:w-84">
                            <Image
                                src="/q&c/fort.png"
                                alt="Faiz Mahal historic palace, Khairpur, Sindh"
                                fill
                                sizes="340px"
                                className="object-contain object-right-bottom"
                            />
                        </div>
                    </div>
                </div>

                <ScrollReveal className="relative z-20 mx-auto max-w-7xl">
                    <div className="grid items-center lg:grid-cols-12 gap-0">
                        <div className="group relative h-[250px] sm:h-[320px] lg:col-span-4 lg:h-[390px] w-full overflow-hidden">
                            <Image
                                src="/q&c/dateGarden.jpeg"
                                alt="Dates palm trees orchard in Khairpur, Sindh, Pakistan"
                                fill
                                priority
                                sizes="(max-width: 1024px) 100vw, 33vw"
                                className="object-cover object-left transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-r from-transparent via-white/45 to-white"
                            />
                        </div>

                        <div className="lg:col-span-8 lg:pr-[340px] xl:pr-[390px] px-4 py-7 sm:px-8 lg:pl-7">
                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <span className="h-[2.5px] w-9 rounded-full bg-[#D9A136]" />
                                    <h2 className="font-sans text-[26px] sm:text-[32px] lg:text-[35px] font-extrabold leading-tight tracking-[-0.025em] text-[#0E4D1B]">
                                        Dates Sourcing &amp;{" "}
                                        <span className="text-[#8F3D19]">Origin</span>
                                    </h2>
                                </div>

                                <div className="inline-block rounded-full border border-[#D9A136] bg-[#0E4D1B] px-5 py-2 shadow-xs">
                                    <p className="text-[14px] sm:text-[15.5px] font-extrabold text-white leading-tight">
                                        From the Fertile Lands of{" "}
                                        <span className="text-[#F4B41A]">
                                            Khairpur, Sindh, Pakistan.
                                        </span>
                                    </p>
                                </div>

                                <div className="border-l-[3px] border-[#0E4D1B] pl-4 space-y-2.5 max-w-xl">
                                    <p className="text-[13.5px] sm:text-[15px] font-bold leading-[1.48] text-[#111814]">
                                        Our dates are sourced from the renowned date-growing regions of
                                        Khairpur, Sindh, known for producing premium Pakistani Aseel
                                        Dates.
                                    </p>
                                    <p className="text-[12.5px] sm:text-[13.5px] leading-[1.48] text-[#4A554D]">
                                        We focus on selecting suitable dates based on variety, maturity,
                                        appearance, texture and intended market requirements.
                                    </p>
                                </div>

                                <div className="inline-flex items-center overflow-hidden rounded-full border-2 border-[#D9A136] bg-[#0E4D1B] shadow-xs transition-transform duration-300 hover:scale-[1.03]">
                                    <div className="flex items-center justify-center bg-[#8F3D19] px-3.5 py-1.5">
                                        <MapPin className="h-4 w-4 text-white" />
                                    </div>
                                    <div className="px-4 py-1.5">
                                        <span className="text-[12px] sm:text-[13.5px] font-extrabold uppercase tracking-wide text-[#F4B41A]">
                                            ORIGIN:{" "}
                                            <span className="text-white font-bold normal-case">
                                                Khairpur, Sindh – Pakistan.
                                            </span>
                                        </span>
                                    </div>
                                </div>

                                <div className="flex lg:hidden items-end justify-between gap-4 pt-3">
                                    <div className="relative h-28 w-36 shrink-0">
                                        <Image
                                            src="/q&c/map.png"
                                            alt="Pakistan map highlighting Sindh and Khairpur origin"
                                            fill
                                            sizes="144px"
                                            className="object-contain object-left"
                                        />
                                    </div>
                                    <div className="relative h-32 w-64 shrink-0">
                                        <Image
                                            src="/q&c/fort.png"
                                            alt="Faiz Mahal historic palace, Khairpur, Sindh"
                                            fill
                                            sizes="230px"
                                            className="object-contain object-right-bottom"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </ScrollReveal>
            </section>

            {/* 04. HARVESTING & POST-HARVEST HANDLING */}
            <section className="relative w-full border-b border-[#EAE4D7] bg-[#FBF9F5]">
                <ScrollReveal className="mx-auto max-w-7xl">
                    <div className="grid items-stretch lg:grid-cols-12">
                        <div className="group relative min-h-[210px] sm:min-h-[240px] lg:col-span-3 overflow-hidden">
                            <Image
                                src="/quality/harvesting-farmer.jpg"
                                alt="Harvesting dates carefully in Pakistan"
                                fill
                                sizes="(max-width: 1024px) 100vw, 25vw"
                                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-y-0 right-0 w-14 bg-gradient-to-r from-transparent to-[#FBF9F5]"
                            />
                        </div>

                        <div className="lg:col-span-9 px-4 py-6 sm:px-6 lg:px-8 lg:py-7">
                            <div className="flex flex-col xl:flex-row xl:items-center gap-4">
                                <div className="xl:w-[40%] space-y-2.5">
                                    <div className="flex items-center gap-2.5">
                                        <span className="h-[2.5px] w-8 rounded-full bg-[#D9A136]" />
                                        <h2 className="font-sans text-[22px] sm:text-[26px] lg:text-[28px] font-extrabold leading-tight tracking-[-0.025em] text-[#0E4D1B]">
                                            Harvesting &amp;{" "}
                                            <span className="text-[#8F3D19]">Post-Harvest Handling</span>
                                        </h2>
                                    </div>

                                    <div className="inline-block rounded-full bg-gradient-to-r from-[#072E11] via-[#0E4D1B] to-[#175C23] px-4 py-1.5 shadow-2xs">
                                        <p className="text-[12.5px] sm:text-[14px] font-extrabold text-white leading-tight">
                                            Preserving Natural Quality from{" "}
                                            <span className="text-[#F4B41A]">Harvest to Processing.</span>
                                        </p>
                                    </div>

                                    <div className="border-l-[3px] border-[#0E4D1B] pl-3.5">
                                        <p className="text-[12.5px] sm:text-[13.5px] leading-[1.48] text-[#1A241D]">
                                            Careful harvesting and appropriate post-harvest handling play an
                                            important role in preserving the natural quality, taste and
                                            appearance of dates.
                                        </p>
                                    </div>
                                </div>

                                <div className="xl:w-[60%] flex items-stretch justify-between gap-1.5 overflow-x-auto py-2">
                                    {harvestingSteps.map((step, idx) => {
                                        const Icon = step.icon;
                                        return (
                                            <div
                                                key={step.label}
                                                className="flex items-center gap-1.5 shrink-0 xl:shrink xl:flex-1"
                                            >
                                                <div
                                                    className={`group flex h-full w-[112px] xl:w-full flex-col items-center justify-center rounded-2xl border border-[#EAE4D7] bg-white px-2 py-3 text-center shadow-[0_2px_6px_rgba(14,77,27,0.05)] ${cardAnim}`}
                                                >
                                                    <Icon
                                                        strokeWidth={2.1}
                                                        className="h-7 w-7 text-[#0E4D1B] transition-transform duration-300 group-hover:scale-110"
                                                    />
                                                    <span className="mt-2 text-[10.5px] font-extrabold leading-[1.18] text-[#111814]">
                                                        {step.label}
                                                    </span>
                                                </div>
                                                {idx < harvestingSteps.length - 1 && (
                                                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#8F3D19]" />
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                </ScrollReveal>
            </section>

            {/* 05. QUALITY CONTROL & INSPECTION */}
            <section className="relative w-full border-b border-[#EAE4D7] bg-white">
                <ScrollReveal className="mx-auto max-w-7xl">
                    <div className="grid items-stretch lg:grid-cols-12">
                        <div className="group relative min-h-[210px] sm:min-h-[240px] lg:col-span-3 overflow-hidden">
                            <Image
                                src="/quality/qc-inspector.jpg"
                                alt="Quality control inspection of dates"
                                fill
                                sizes="(max-width: 1024px) 100vw, 25vw"
                                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-y-0 right-0 w-14 bg-gradient-to-r from-transparent to-white"
                            />
                        </div>

                        <div className="lg:col-span-9 px-4 py-6 sm:px-6 lg:px-8 lg:py-7">
                            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2.5">
                                        <span className="h-[2.5px] w-8 rounded-full bg-[#D9A136]" />
                                        <h2 className="font-sans text-[22px] sm:text-[27px] lg:text-[30px] font-extrabold leading-tight tracking-[-0.025em] text-[#0E4D1B]">
                                            Quality Control &amp;{" "}
                                            <span className="text-[#8F3D19]">Inspection</span>
                                        </h2>
                                    </div>

                                    <div className="inline-block rounded-full bg-gradient-to-r from-[#072E11] via-[#0E4D1B] to-[#175C23] px-4 py-1.5 shadow-2xs">
                                        <p className="text-[13px] sm:text-[15px] font-extrabold text-white leading-tight">
                                            Careful Inspection at{" "}
                                            <span className="text-[#F4B41A]">Every Stage.</span>
                                        </p>
                                    </div>
                                </div>

                                <div className="max-w-md border-l-[3px] border-[#0E4D1B] pl-3.5">
                                    <p className="text-[12.5px] sm:text-[13.5px] leading-[1.48] text-[#1A241D]">
                                        Our quality control approach focuses on product selection, grading,
                                        cleaning, inspection and final packaging checks to support
                                        consistent product quality.
                                    </p>
                                </div>
                            </div>

                            <div className="mt-3 flex items-stretch justify-between gap-1.5 overflow-x-auto py-2">
                                {qcStages.map((stage, idx) => (
                                    <div
                                        key={stage.step}
                                        className="flex items-center gap-1.5 shrink-0 lg:shrink lg:flex-1"
                                    >
                                        <div
                                            className={`group flex h-full w-[176px] lg:w-full flex-col justify-between rounded-2xl border border-[#EAE4D7] bg-[#FAF6EE] p-3 shadow-[0_2px_6px_rgba(14,77,27,0.05)] ${cardAnim}`}
                                        >
                                            <div className="flex items-start gap-2">
                                                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0E4D1B] text-[11px] font-extrabold text-[#F4B41A] transition-transform duration-300 group-hover:scale-110">
                                                    {stage.step}
                                                </span>
                                                <h3 className="text-[12px] font-extrabold leading-tight text-[#111814]">
                                                    {stage.title}
                                                </h3>
                                            </div>
                                            <p className="mt-2 text-[11px] leading-[1.35] text-[#2F3B32]">
                                                {stage.desc}
                                            </p>
                                        </div>
                                        {idx < qcStages.length - 1 && (
                                            <ArrowRight className="h-4 w-4 shrink-0 text-[#8F3D19]" />
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </ScrollReveal>
            </section>

            {/* 06. DATE GRADES & CLASSIFICATION */}
            <section className="relative w-full border-b border-[#EAE4D7] bg-[#FBF9F5]">
                <ScrollReveal className="mx-auto max-w-7xl">
                    <div className="grid items-stretch lg:grid-cols-12">
                        <div className="group relative min-h-[210px] sm:min-h-[240px] lg:col-span-3 overflow-hidden">
                            <Image
                                src="/quality/grades-bowl.jpg"
                                alt="Pakistani Aseel dates in wooden bowl"
                                fill
                                sizes="(max-width: 1024px) 100vw, 25vw"
                                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-y-0 right-0 w-14 bg-gradient-to-r from-transparent to-[#FBF9F5]"
                            />
                        </div>

                        <div className="lg:col-span-9 px-4 py-6 sm:px-6 lg:px-8 lg:py-7">
                            <div className="grid xl:grid-cols-12 gap-5 items-center">
                                <div className="xl:col-span-8 space-y-3">
                                    <div className="flex items-center gap-2.5">
                                        <span className="h-[2.5px] w-8 rounded-full bg-[#D9A136]" />
                                        <h2 className="font-sans text-[22px] sm:text-[27px] lg:text-[30px] font-extrabold leading-tight tracking-[-0.025em] text-[#0E4D1B]">
                                            Date Grades &amp;{" "}
                                            <span className="text-[#8F3D19]">Classification</span>
                                        </h2>
                                    </div>

                                    <div className="inline-block rounded-full bg-gradient-to-r from-[#072E11] via-[#0E4D1B] to-[#175C23] px-4 py-1.5 shadow-2xs">
                                        <p className="text-[12.5px] sm:text-[14px] font-extrabold text-white leading-tight">
                                            Multiple Grades to Meet{" "}
                                            <span className="text-[#F4B41A]">
                                                International Buyer Requirements.
                                            </span>
                                        </p>
                                    </div>

                                    <div className="border-l-[3px] border-[#0E4D1B] pl-3.5">
                                        <p className="text-[12.5px] sm:text-[13.5px] leading-[1.48] text-[#1A241D]">
                                            Indus Dates offers different Aseel Dates grades to accommodate
                                            varying product requirements and international market preferences.
                                        </p>
                                    </div>

                                    <div className="pt-1">
                                        <div className="flex items-center gap-3 mb-2.5">
                                            <span className="h-[1.5px] flex-1 bg-[#E5DEC9]" />
                                            <span className="inline-block rounded-full bg-[#0E4D1B] px-4 py-1 text-[11px] font-extrabold uppercase tracking-wide text-white">
                                                Available Date Grades
                                            </span>
                                            <span className="h-[1.5px] flex-1 bg-[#E5DEC9]" />
                                        </div>

                                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 py-1">
                                            {dateGrades.map((grade) => (
                                                <div
                                                    key={grade.name}
                                                    className={`group flex flex-col items-center rounded-2xl border border-[#EAE4D7] bg-white p-2.5 text-center shadow-[0_2px_6px_rgba(14,77,27,0.04)] ${cardAnim}`}
                                                >
                                                    <div className="relative h-14 w-24 overflow-hidden rounded-lg">
                                                        <Image
                                                            src={grade.image}
                                                            alt={grade.name}
                                                            fill
                                                            sizes="96px"
                                                            className="object-cover transition-transform duration-300 group-hover:scale-110"
                                                        />
                                                    </div>
                                                    <p className="mt-1.5 text-[12px] font-extrabold text-[#0E4D1B]">
                                                        {grade.name}
                                                    </p>
                                                    <p className="mt-0.5 text-[10.5px] leading-snug text-[#39453D]">
                                                        {grade.desc}
                                                    </p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div
                                    className={`xl:col-span-4 space-y-3 rounded-2xl border border-[#EAE4D7] bg-white p-4 ${cardAnim}`}
                                >
                                    <div className="mx-auto w-fit rounded-full bg-[#0E4D1B] px-4 py-1 text-[11px] font-extrabold uppercase tracking-wide text-white">
                                        Available Product Options
                                    </div>

                                    <div className="grid grid-cols-2 gap-2.5">
                                        <div className="flex flex-col items-center rounded-xl border border-[#E5DEC9] bg-[#FAF6EE] px-2 py-3 text-center transition-transform duration-200 hover:-translate-y-0.5">
                                            <CheckCircle2 className="h-5 w-5 text-[#0E4D1B]" />
                                            <span className="mt-1.5 text-xs font-extrabold text-[#0E4D1B]">
                                                Pitted Dates
                                            </span>
                                        </div>
                                        <div className="flex flex-col items-center rounded-xl border border-[#E5DEC9] bg-[#FAF6EE] px-2 py-3 text-center transition-transform duration-200 hover:-translate-y-0.5">
                                            <CheckCircle2 className="h-5 w-5 text-[#0E4D1B]" />
                                            <span className="mt-1.5 text-xs font-extrabold text-[#0E4D1B]">
                                                Unpitted Dates
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-2 rounded-xl bg-[#FAF6EE] p-2.5 border border-[#E5DEC9]">
                                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8F3D19]" />
                                        <p className="text-[11px] leading-[1.35] font-semibold text-[#2B372F]">
                                            Final grading and acceptance criteria are subject to agreed
                                            product specifications and buyer requirements.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </ScrollReveal>
            </section>

            {/* 07. FOOD SAFETY & HYGIENE STANDARDS */}
            <section className="relative w-full border-b border-[#EAE4D7] bg-white">
                <ScrollReveal className="mx-auto max-w-7xl">
                    <div className="grid items-stretch lg:grid-cols-12">
                        <div className="group relative min-h-[210px] sm:min-h-[240px] lg:col-span-3 overflow-hidden">
                            <Image
                                src="/quality/hygiene-line.jpg"
                                alt="Hygienic dates processing facility"
                                fill
                                sizes="(max-width: 1024px) 100vw, 25vw"
                                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-y-0 right-0 w-14 bg-gradient-to-r from-transparent to-white"
                            />
                        </div>

                        <div className="lg:col-span-9 px-4 py-6 sm:px-6 lg:px-8 lg:py-7">
                            <div className="flex flex-col xl:flex-row xl:items-center gap-5">
                                <div className="xl:w-[42%] space-y-2.5">
                                    <div className="flex items-center gap-2.5">
                                        <span className="h-[2.5px] w-8 rounded-full bg-[#D9A136]" />
                                        <h2 className="font-sans text-[22px] sm:text-[27px] lg:text-[30px] font-extrabold leading-tight tracking-[-0.025em] text-[#0E4D1B]">
                                            Food Safety &amp;{" "}
                                            <span className="text-[#8F3D19]">Hygiene Standards</span>
                                        </h2>
                                    </div>

                                    <div className="inline-block rounded-full bg-gradient-to-r from-[#072E11] via-[#0E4D1B] to-[#175C23] px-4 py-1.5 shadow-2xs">
                                        <p className="text-[13px] sm:text-[15px] font-extrabold text-white leading-tight">
                                            Maintaining Clean and{" "}
                                            <span className="text-[#F4B41A]">
                                                Hygienic Product Handling.
                                            </span>
                                        </p>
                                    </div>

                                    <div className="border-l-[3px] border-[#0E4D1B] pl-3.5">
                                        <p className="text-[12.5px] sm:text-[13.5px] leading-[1.48] text-[#1A241D]">
                                            Maintaining proper hygiene and product handling practices is
                                            essential throughout the dates processing and packaging stages.
                                        </p>
                                    </div>
                                </div>

                                <div className="xl:w-[58%] grid grid-cols-2 sm:grid-cols-4 gap-2.5 py-1">
                                    {hygienePillars.map((item) => {
                                        const Icon = item.icon;
                                        const isPest = item.title.toLowerCase().includes("pest");
                                        return (
                                            <div
                                                key={item.title}
                                                className={`group flex flex-col items-center justify-center rounded-2xl border border-[#EAE4D7] bg-[#FAF6EE] px-3 py-3.5 text-center shadow-[0_2px_6px_rgba(14,77,27,0.05)] ${cardAnim}`}
                                            >
                                                <Icon
                                                    strokeWidth={2.2}
                                                    className={`h-8 w-8 transition-transform duration-300 group-hover:scale-110 ${isPest ? "text-[#8F3D19]" : "text-[#0E4D1B]"
                                                        }`}
                                                />
                                                <h3 className="mt-2 text-[12px] font-extrabold leading-tight text-[#111814]">
                                                    {item.title}
                                                </h3>
                                                <p className="mt-1 text-[11px] leading-[1.35] text-[#2F3B32]">
                                                    {item.desc}
                                                </p>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                </ScrollReveal>
            </section>

            {/* 08. EXPORT-READY PACKAGING & STORAGE */}
            <section className="relative w-full border-b border-[#EAE4D7] bg-[#FBF9F5]">
                <ScrollReveal className="mx-auto max-w-7xl">
                    <div className="grid items-stretch lg:grid-cols-12">
                        <div className="group relative min-h-[210px] sm:min-h-[250px] lg:col-span-3 overflow-hidden">
                            <Image
                                src="/quality/export-packing.jpg"
                                alt="Indus Dates export cartons and pouches"
                                fill
                                sizes="(max-width: 1024px) 100vw, 25vw"
                                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-y-0 right-0 w-14 bg-gradient-to-r from-transparent to-[#FBF9F5]"
                            />
                        </div>

                        <div className="lg:col-span-9 px-4 py-6 sm:px-6 lg:px-8 lg:py-7 space-y-4">
                            <div className="space-y-2.5">
                                <div className="flex items-center gap-2.5">
                                    <span className="h-[2.5px] w-8 rounded-full bg-[#D9A136]" />
                                    <h2 className="font-sans text-[22px] sm:text-[27px] lg:text-[30px] font-extrabold leading-tight tracking-[-0.025em] text-[#0E4D1B]">
                                        Export-Ready Packaging &amp;{" "}
                                        <span className="text-[#8F3D19]">Storage</span>
                                    </h2>
                                </div>

                                <div className="inline-block rounded-full bg-gradient-to-r from-[#072E11] via-[#0E4D1B] to-[#175C23] px-4 py-1.5 shadow-2xs">
                                    <p className="text-[13px] sm:text-[15px] font-extrabold text-white leading-tight">
                                        Protecting Product Quality from{" "}
                                        <span className="text-[#F4B41A]">Packing to Delivery.</span>
                                    </p>
                                </div>

                                <div className="border-l-[3px] border-[#0E4D1B] pl-3.5 max-w-2xl">
                                    <p className="text-[12.5px] sm:text-[13.5px] leading-[1.48] text-[#1A241D]">
                                        We focus on suitable packaging and storage solutions to protect
                                        dates during handling, transportation and international shipment.
                                    </p>
                                </div>
                            </div>

                            <div className="grid sm:grid-cols-3 gap-3.5 py-1">
                                <div
                                    className={`rounded-2xl border border-[#EAE4D7] bg-white p-4 shadow-[0_2px_6px_rgba(14,77,27,0.04)] ${cardAnim}`}
                                >
                                    <div className="inline-block rounded-full bg-[#0E4D1B] px-4 py-1 text-[11px] font-extrabold uppercase tracking-wide text-white">
                                        Packaging Features
                                    </div>
                                    <ul className="mt-3 space-y-1.5 text-xs font-bold text-[#141D17]">
                                        {packagingFeatures.map((item) => (
                                            <li key={item} className="flex items-start gap-2">
                                                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0E4D1B]" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div
                                    className={`rounded-2xl border border-[#EAE4D7] bg-white p-4 shadow-[0_2px_6px_rgba(14,77,27,0.04)] ${cardAnim}`}
                                >
                                    <div className="inline-block rounded-full bg-[#8F3D19] px-4 py-1 text-[11px] font-extrabold uppercase tracking-wide text-white">
                                        Packaging Formats
                                    </div>
                                    <ul className="mt-3 space-y-1.5 text-xs font-bold text-[#141D17]">
                                        {packagingFormats.map((item) => (
                                            <li key={item} className="flex items-start gap-2">
                                                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8F3D19]" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div
                                    className={`rounded-2xl border border-[#EAE4D7] bg-white p-4 shadow-[0_2px_6px_rgba(14,77,27,0.04)] ${cardAnim}`}
                                >
                                    <div className="inline-block rounded-full bg-[#0E4D1B] px-4 py-1 text-[11px] font-extrabold uppercase tracking-wide text-white">
                                        Our Storage Standards
                                    </div>
                                    <ul className="mt-3 space-y-1.5 text-xs font-bold text-[#141D17]">
                                        {storageStandards.map((item) => (
                                            <li key={item} className="flex items-start gap-2">
                                                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0E4D1B]" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </ScrollReveal>
            </section>

            {/* 09. OEM & PRIVATE LABEL SOLUTIONS */}
            <section className="relative w-full border-b border-[#EAE4D7] bg-white">
                <ScrollReveal className="mx-auto max-w-7xl">
                    <div className="grid items-stretch lg:grid-cols-12">
                        <div className="group relative min-h-[220px] sm:min-h-[260px] lg:col-span-3 overflow-hidden">
                            <Image
                                src="/quality/oem-packaging-mockup.jpg"
                                alt="Your brand private label dates packaging"
                                fill
                                sizes="(max-width: 1024px) 100vw, 25vw"
                                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-y-0 right-0 w-14 bg-gradient-to-r from-transparent to-white"
                            />
                        </div>

                        <div className="lg:col-span-9 px-4 py-6 sm:px-6 lg:px-8 lg:py-7">
                            <div className="grid xl:grid-cols-12 gap-5 items-center">
                                <div className="xl:col-span-5 space-y-2.5">
                                    <div className="flex items-center gap-2.5">
                                        <span className="h-[2.5px] w-8 rounded-full bg-[#D9A136]" />
                                        <h2 className="font-sans text-[22px] sm:text-[27px] lg:text-[30px] font-extrabold leading-tight tracking-[-0.025em] text-[#0E4D1B]">
                                            OEM &amp; Private Label{" "}
                                            <span className="text-[#8F3D19]">Solutions</span>
                                        </h2>
                                    </div>

                                    <div className="inline-block rounded-full bg-gradient-to-r from-[#072E11] via-[#0E4D1B] to-[#175C23] px-4 py-1.5 shadow-2xs">
                                        <p className="text-[13px] sm:text-[15px] font-extrabold text-white leading-tight">
                                            Your Brand,{" "}
                                            <span className="text-[#F4B41A]">
                                                Our Premium Pakistani Dates.
                                            </span>
                                        </p>
                                    </div>

                                    <div className="border-l-[3px] border-[#0E4D1B] pl-3.5">
                                        <p className="text-[12.5px] sm:text-[13.5px] leading-[1.48] text-[#1A241D]">
                                            Indus Dates offers OEM and private label solutions for
                                            international importers, distributors and wholesale buyers
                                            looking to introduce premium Pakistani dates under their own
                                            brand.
                                        </p>
                                    </div>
                                </div>

                                <div className="xl:col-span-7 space-y-3.5">
                                    <div
                                        className={`rounded-2xl border border-[#EAE4D7] bg-[#FAF6EE] p-4 ${cardAnim}`}
                                    >
                                        <div className="mx-auto w-fit rounded-full bg-[#0E4D1B] px-5 py-1 text-xs font-extrabold uppercase tracking-wide text-white">
                                            Our Private Label Services
                                        </div>

                                        <div className="mt-3 grid sm:grid-cols-2 gap-x-5 gap-y-2 sm:divide-x sm:divide-[#E5DEC9]">
                                            <ul className="space-y-2 text-xs sm:text-[13px] font-bold text-[#141D17]">
                                                {privateLabelServices.slice(0, 3).map((srv) => (
                                                    <li key={srv} className="flex items-center gap-2">
                                                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0E4D1B]" />
                                                        <span>{srv}</span>
                                                    </li>
                                                ))}
                                            </ul>

                                            <ul className="space-y-2 text-xs sm:text-[13px] font-bold text-[#141D17] sm:pl-5">
                                                {privateLabelServices.slice(3).map((srv) => (
                                                    <li key={srv} className="flex items-center gap-2">
                                                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#8F3D19]" />
                                                        <span>{srv}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>

                                    <Link
                                        href="/contact-us?subject=private-label#quote-form"
                                        className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#D9A136] bg-gradient-to-r from-[#072E11] via-[#0E4D1B] to-[#175C23] px-6 py-3 text-sm sm:text-base font-extrabold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-md"
                                    >
                                        <span>Discuss Your Private Label Requirements</span>
                                        <ArrowRight className="h-4 w-4 text-[#F4B41A]" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </ScrollReveal>
            </section>

            {/* 10. CERTIFICATIONS & LAB REPORTS */}
            <section
                id="certifications"
                className="relative w-full border-b border-[#EAE4D7] bg-[#FBF9F5]"
            >
                <ScrollReveal className="mx-auto max-w-7xl">
                    <div className="grid items-stretch lg:grid-cols-12">
                        <div className="group relative min-h-[210px] sm:min-h-[260px] lg:col-span-2 overflow-hidden">
                            <Image
                                src="/quality/hero-lab-inspection.jpg"
                                alt="Laboratory microscope inspection for quality verification"
                                fill
                                sizes="(max-width: 1024px) 100vw, 18vw"
                                className="object-cover object-left transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-y-0 right-0 w-14 bg-gradient-to-r from-transparent to-[#FBF9F5]"
                            />
                        </div>

                        <div className="lg:col-span-10 px-4 py-6 sm:px-6 lg:px-8 lg:py-7">
                            <div className="text-center">
                                <div className="inline-flex items-center justify-center gap-2.5">
                                    <span className="h-[2.5px] w-8 rounded-full bg-[#D9A136]" />
                                    <h2 className="font-sans text-[24px] sm:text-[30px] lg:text-[36px] font-extrabold leading-tight tracking-[-0.025em] text-[#0E4D1B]">
                                        Certifications &amp;{" "}
                                        <span className="text-[#8F3D19]">Lab Reports</span>
                                    </h2>
                                </div>

                                <div className="mt-2 flex items-center justify-center gap-3">
                                    <span className="hidden sm:block h-[2px] flex-1 max-w-[140px] bg-[#E5DEC9]" />
                                    <span className="inline-block rounded-full bg-gradient-to-r from-[#072E11] via-[#0E4D1B] to-[#175C23] px-5 py-1.5 text-[11px] sm:text-[13px] font-extrabold tracking-wide text-white uppercase shadow-2xs">
                                        OFFICIAL CERTIFICATES &amp; LAB REPORTS
                                    </span>
                                    <span className="hidden sm:block h-[2px] flex-1 max-w-[140px] bg-[#E5DEC9]" />
                                </div>
                            </div>

                            <div className="mt-5 grid xl:grid-cols-12 gap-5 items-center">
                                <div className="xl:col-span-3 space-y-2.5">
                                    <h3 className="font-sans text-[19px] sm:text-[21px] font-extrabold leading-tight text-[#0E4D1B]">
                                        Verified Certificates &amp;{" "}
                                        <span className="block text-[#8F3D19]">Lab Documents</span>
                                    </h3>
                                    <div className="border-l-[3px] border-[#0E4D1B] pl-3">
                                        <p className="text-[12.5px] sm:text-[13px] leading-[1.48] text-[#1A241D]">
                                            Click any certificate to open the full original document. Each
                                            card displays the issued certificate or laboratory test report
                                            for verification.
                                        </p>
                                    </div>
                                </div>

                                <div className="xl:col-span-9 grid sm:grid-cols-3 gap-3.5 py-1">
                                    {certificates.map((cert) => (
                                        <button
                                            key={cert.id}
                                            type="button"
                                            onClick={() => setSelectedCert(cert)}
                                            className={`group flex items-center gap-3 rounded-[20px] border border-[#EAE4D7] bg-white p-2.5 text-left shadow-[0_6px_18px_rgba(16,42,23,0.06)] cursor-pointer ${cardAnim}`}
                                        >
                                            <div className="relative h-32 w-24 shrink-0 overflow-hidden rounded-lg border border-[#E5DEC9] bg-[#FAF6EE] shadow-2xs">
                                                <Image
                                                    src={cert.previewImage}
                                                    alt={cert.title}
                                                    fill
                                                    sizes="96px"
                                                    className="object-contain p-0.5 transition-transform duration-300 group-hover:scale-105"
                                                />
                                            </div>

                                            <div className="min-w-0 flex flex-col items-center text-center flex-1">
                                                <span className="inline-block rounded-full bg-[#0E4D1B] px-2.5 py-0.5 text-[10px] font-extrabold tracking-wide text-white uppercase">
                                                    {cert.docLabel}
                                                </span>
                                                <p className="mt-2 text-[13px] font-extrabold leading-tight text-[#0E4D1B]">
                                                    {cert.title}
                                                </p>
                                                <p className="mt-1 text-[10.5px] leading-snug text-[#39453D]">
                                                    {cert.subtitle}
                                                </p>
                                                <CheckCircle2 className="mt-2 h-5 w-5 text-[#0E4D1B] transition-transform duration-300 group-hover:scale-110" />
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-5 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
                                <div className="flex flex-1 items-center gap-3 rounded-full border border-[#EAE4D7] bg-white px-4 py-2.5">
                                    <ShieldCheck className="h-6 w-6 shrink-0 text-[#0E4D1B]" />
                                    <span className="h-5 w-[1.5px] bg-[#E5DEC9] shrink-0" />
                                    <p className="text-xs sm:text-[13.5px] font-bold text-[#141D17]">
                                        Only valid, current and verifiable documents will be displayed.
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() =>
                                        certificates[0] && setSelectedCert(certificates[0])
                                    }
                                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-[#D9A136] bg-gradient-to-r from-[#4A1C12] via-[#8F3D19] to-[#9A4E1A] px-6 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105 cursor-pointer"
                                >
                                    <span>View All Certificates &amp; Lab Reports</span>
                                    <ArrowRight className="h-4 w-4 text-[#F4B41A]" />
                                </button>
                            </div>
                        </div>
                    </div>
                </ScrollReveal>
            </section>

         {/* 11. FINAL CTA */}
      <section
        id="final-cta"
        className="w-full overflow-x-hidden bg-[#FBF9F5] py-5 sm:py-8 lg:py-9 font-sans"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="group/banner relative overflow-hidden rounded-2xl border border-[#1E4725] bg-[#072E11] text-white shadow-[0_12px_28px_rgba(7,46,17,0.18)] transition-shadow duration-300 hover:shadow-[0_18px_36px_rgba(7,46,17,0.25)] sm:rounded-3xl">
              {/* Desktop Container Ship Image Shifted Right */}
              <div className="pointer-events-none hidden h-full w-[58%] select-none lg:block lg:w-[60%] xl:w-[62%] lg:absolute lg:top-0 lg:right-0">
                <Image
                  src="/cta-banner.jpg"
                  alt="International cargo ship and port cranes for Pakistani dates export"
                  fill
                  sizes="(max-width: 1279px) 60vw, 62vw"
                  decoding="async"
                  className="object-cover object-[85%_center] transition-transform duration-700 ease-out group-hover/banner:scale-[1.03]"
                />
              </div>

              {/* Mobile Subtle Background Image */}
              <div className="pointer-events-none absolute inset-0 block h-full w-full scale-105 select-none opacity-25 lg:hidden">
                <Image
                  src="/cta-mobile.jpg"
                  alt="International cargo ship and port cranes for Pakistani dates export"
                  fill
                  sizes="100vw"
                  decoding="async"
                  className="object-cover object-center"
                />
              </div>

              {/* Left-to-Right Forest Green Gradient Overlay */}
              <div
                aria-hidden="true"
                style={{
                  background:
                    "linear-gradient(90deg, #062C0F 0%, #0A4016 42%, rgba(10,64,22,0.85) 54%, rgba(10,64,22,0.12) 68%, rgba(10,64,22,0.0) 100%)",
                }}
                className="pointer-events-none absolute inset-0 z-0"
              />

              {/* Subtle Gloss Sweep Across Banner on Hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-1000 ease-out group-hover/banner:translate-x-full"
              />

              {/* Banner Content */}
              <div className="relative z-10 px-4 py-5 sm:px-7 sm:py-6 lg:px-9 lg:py-7">
                <div className="w-full lg:w-fit max-w-full space-y-4">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-5">
                    {/* Left: Eyebrow + Headline + Subtitle */}
                    <div className="max-w-[420px] text-left">
                      <div className="flex items-center gap-2">
                        <span className="h-[2.5px] w-4 rounded-full bg-[#E11D2A] transition-all duration-300 group-hover/banner:w-6" />
                        <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-white/95 sm:text-[11px]">
                          GLOBAL EXPORT SUPPLY
                        </span>
                      </div>

                      <h2 className="mt-1.5 text-[23px] font-extrabold leading-[1.12] tracking-[-0.025em] text-white sm:text-[29px] xl:text-[32px]">
                        Ready to Source
                        <br />
                        <span className="text-[#F5D227]">
                          Premium Pakistani Dates?
                        </span>
                      </h2>

                      <p className="mt-1.5 text-[11.5px] font-medium leading-[1.45] text-[#E5EFE7] sm:text-[12.5px]">
                        Partner with Indus Dates for carefully selected dates,
                        consistent quality grades and reliable export supply
                        solutions.
                      </p>
                    </div>

                    {/* Vertical Divider Right Next to Heading */}
                    <div className="hidden h-24 w-[1px] shrink-0 bg-white/25 lg:block" />

                    {/* Action Buttons Directly Beside Heading */}
                    <div className="flex shrink-0 flex-col items-stretch gap-2.5 sm:flex-row sm:items-center lg:flex-col lg:items-stretch">
                      <Link
                        href="/contact-us#quote-form"
                        className="group/btn inline-flex min-w-[205px] items-center justify-between gap-3 rounded-lg border border-[#FF6B74]/70 bg-gradient-to-r from-[#E11D2A] to-[#B9121D] px-4 py-2.5 text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-lg active:scale-[0.98]"
                      >
                        <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.04em] sm:text-[11.5px]">
                          <Container className="h-3.5 w-3.5 shrink-0 text-white transition-transform duration-200 group-hover/btn:-translate-y-0.5" />
                          <span>REQUEST A QUOTE</span>
                        </span>
                        <ArrowRight className="h-3.5 w-3.5 text-white transition-transform duration-200 group-hover/btn:translate-x-1" />
                      </Link>

                      <Link
                        href="/contact-us"
                        className="group/btn inline-flex min-w-[205px] items-center justify-between gap-3 rounded-lg border border-white/40 bg-[#083814]/90 px-4 py-2.5 text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F5D227]/70 hover:bg-[#0B471A] active:scale-[0.98]"
                      >
                        <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.04em] sm:text-[11.5px]">
                          <Globe className="h-3.5 w-3.5 shrink-0 text-[#86EFAC] transition-transform duration-200 group-hover/btn:scale-110" />
                          <span>CONTACT SALES</span>
                        </span>
                        <ArrowRight className="h-3.5 w-3.5 text-white transition-transform duration-200 group-hover/btn:translate-x-1" />
                      </Link>
                    </div>
                  </div>

                  {/* Bottom 5-Item Tight Trust Strip */}
                  <div className="mt-3 w-fit max-w-full rounded-lg border border-white/20 bg-[#06280E]/85 px-2.5 py-1.5 backdrop-blur-[2px] transition-colors duration-200 group-hover/banner:border-white/30">
                    <div className="grid grid-cols-2 gap-x-3 gap-y-2 sm:flex sm:flex-wrap sm:items-center sm:gap-0 sm:divide-x sm:divide-white/20">
                      {[
                        { label: "Bulk Export Supply (FCL Only)", icon: Container },
                        { label: "Export-Grade Quality", icon: Award },
                        { label: "Competitive Wholesale Pricing", icon: Coins },
                        { label: "Worldwide Export Solutions", icon: Globe },
                        { label: "Reliable Long-Term Supply", icon: Handshake },
                      ].map((item, idx) => {
                        const Icon = item.icon;
                        return (
                          <div
                            key={item.label}
                            className={`group/item flex items-center gap-1.5 text-left ${
                              idx === 0
                                ? "sm:pr-2.5"
                                : idx === 4
                                  ? "sm:pl-2.5"
                                  : "sm:px-2.5"
                            }`}
                          >
                            <Icon
                              strokeWidth={2}
                              className="h-4 w-4 shrink-0 text-[#F5D227] transition-transform duration-200 group-hover/item:scale-110"
                            />
                            <span className="whitespace-nowrap text-[11.5px] font-bold leading-none text-white">
                              {item.label}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

            {/* CERTIFICATE PREVIEW MODAL */}
            {selectedCert && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={selectedCert.title}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
                    onClick={() => setSelectedCert(null)}
                >
                    <div
                        className="w-full max-w-2xl rounded-[20px] border border-[#EAE4D7] bg-white p-6 shadow-xl transition-all duration-300"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-start justify-between gap-4 border-b border-[#EAE4D7] pb-4">
                            <div>
                                <span className="text-[11px] font-extrabold uppercase tracking-wide text-[#8F3D19]">
                                    {selectedCert.docLabel}
                                </span>
                                <h3 className="font-sans text-xl font-extrabold text-[#0E4D1B]">
                                    {selectedCert.title}
                                </h3>
                                <p className="text-xs text-[#4A584E]">{selectedCert.issuer}</p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setSelectedCert(null)}
                                aria-label="Close document preview"
                                className="rounded-full border border-[#E5DEC9] p-2 text-[#111814] hover:bg-[#FAF6EE] cursor-pointer"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>

                        <div className="relative mt-4 h-72 w-full overflow-hidden rounded-xl border border-[#E5DEC9] bg-[#FAF6EE]">
                            <Image
                                src={selectedCert.previewImage}
                                alt={selectedCert.title}
                                fill
                                sizes="(max-width: 768px) 100vw, 640px"
                                className="object-contain p-4"
                            />
                        </div>

                        <p className="mt-4 text-sm text-[#1C2620]">{selectedCert.summary}</p>

                        <div className="mt-5 flex flex-wrap items-center justify-end gap-3">
                            <a
                                href={selectedCert.fileUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-xl bg-[#0E4D1B] px-4 py-2 text-sm font-bold text-white hover:bg-[#072E11]"
                            >
                                <FileText className="h-4 w-4" />
                                <span>Open Original Document</span>
                            </a>
                            <button
                                type="button"
                                onClick={() => setSelectedCert(null)}
                                className="rounded-xl border border-[#E5DEC9] px-4 py-2 text-sm font-bold text-[#111814] hover:bg-[#FAF6EE] cursor-pointer"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}