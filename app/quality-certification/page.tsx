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
            className={`transition-all duration-700 ease-out will-change-transform ${
                visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            } ${className}`}
        >
            {children}
        </div>
    );
}

const cardAnim =
    "transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#118A24]/60 hover:shadow-[0_10px_24px_rgba(11,90,24,0.12)]";

export default function QualityAndCertificationsPage() {
    const [selectedCert, setSelectedCert] = useState<CertificateDoc | null>(null);

    return (
        <main className="min-h-screen bg-white text-[#141D17] font-sans overflow-x-clip">
            {/* 01. HERO BANNER */}
            <section className="relative w-full overflow-hidden bg-[#063612]">
                <Image
                    src="/hero.jpg"
                    alt="Quality inspection of Pakistani Aseel dates"
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover object-right lg:object-[78%_center] transition-transform duration-1000 ease-out"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none hidden lg:block absolute inset-0"
                    style={{
                        background:
                            "linear-gradient(90deg, #063811 0%, #074115 36%, rgba(8, 68, 22, 0.88) 47%, rgba(8, 68, 22, 0.35) 60%, rgba(8, 68, 22, 0) 74%)",
                    }}
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none block lg:hidden absolute inset-0 bg-gradient-to-r from-[#063811]/95 via-[#074115]/85 to-[#074115]/55"
                />

                <div className="relative z-10 mx-auto flex min-h-[290px] sm:min-h-[320px] lg:min-h-[360px] max-w-[1440px] items-center px-6 py-10 sm:px-10 lg:px-14">
                    <ScrollReveal className="max-w-[590px]">
                        <span className="inline-block rounded-full bg-[#F5C000] px-4 py-1 text-[11px] sm:text-xs font-extrabold tracking-wide text-[#082B11] uppercase shadow-xs">
                            QUALITY &amp; PRODUCT STANDARDS
                        </span>

                        <h1 className="mt-4 font-sans text-[28px] sm:text-[36px] lg:text-[46px] font-extrabold leading-[1.1] tracking-[-0.02em] text-white">
                            Quality, Naturally Delivered.
                            <span className="block text-[#F7D000]">
                                Excellence in Every Date.
                            </span>
                        </h1>

                        <p className="mt-3.5 max-w-[520px] text-[13.5px] sm:text-[15px] leading-[1.52] text-[#EDF5EE]">
                            From careful sourcing in Khairpur, Sindh, to grading, inspection and
                            export-ready packaging, Indus Dates focuses on delivering premium
                            Pakistani dates to international buyers.
                        </p>
                    </ScrollReveal>
                </div>
            </section>

            {/* TRUST BAR */}
            <section className="w-full border-b border-[#DCE2DC] bg-white shadow-[0_2px_10px_rgba(0,0,0,0.04)]">
                <ScrollReveal className="mx-auto max-w-[1440px] px-4 py-3.5 sm:px-6 lg:px-10">
                    <div className="flex items-stretch justify-between overflow-x-auto lg:overflow-visible no-scrollbar">
                        {trustBarItems.map((item, idx) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={item.label}
                                    className={`group flex shrink-0 lg:shrink items-center justify-center gap-2.5 px-4 lg:px-5 py-1.5 lg:flex-1 transition-transform duration-200 hover:-translate-y-0.5 ${
                                        idx !== trustBarItems.length - 1
                                            ? "border-r border-[#C9D1C8]"
                                            : ""
                                    }`}
                                >
                                    <Icon
                                        strokeWidth={2.2}
                                        className="h-7 w-7 sm:h-8 sm:w-8 shrink-0 text-[#12802B] transition-transform duration-300 group-hover:scale-110"
                                    />
                                    <span className="text-[12px] sm:text-[13px] font-extrabold leading-[1.15] tracking-[-0.01em] text-[#111814] whitespace-pre-line">
                                        {item.label}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </ScrollReveal>
            </section>

            {/* 02. OUR QUALITY COMMITMENT */}
            <section className="w-full border-b border-[#EAE6DA] bg-[#FCFBF7]">
                <ScrollReveal className="mx-auto max-w-[1440px] px-4 py-10 sm:px-8 lg:px-12 lg:py-12">
                    <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
                        <div className="lg:col-span-7">
                            <div className="flex items-center gap-3">
                                <span className="h-1.5 w-9 rounded-full bg-[#D9161E]" />
                                <h2 className="font-sans text-[28px] sm:text-[34px] lg:text-[38px] font-extrabold leading-tight tracking-[-0.02em] text-[#0B5A18]">
                                    Our Quality <span className="text-[#D9161E]">Commitment</span>
                                </h2>
                            </div>

                            <div className="mt-3.5 inline-block rounded-full bg-gradient-to-r from-[#0B5A18] to-[#0E6A1E] px-5 py-2 sm:px-6 sm:py-2.5 shadow-sm">
                                <p className="text-[15px] sm:text-[19px] lg:text-[21px] font-extrabold tracking-[-0.01em] text-white">
                                    Quality Is at the Heart of{" "}
                                    <span className="text-[#FFD000]">Everything We Do.</span>
                                </p>
                            </div>

                            <div className="mt-5 border-l-[3px] border-[#0B5A18] pl-4">
                                <p className="max-w-2xl text-[14px] sm:text-[16px] leading-[1.55] text-[#141D17]">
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
                                            className={`group flex flex-col items-center justify-center rounded-2xl border border-[#DCE8D5] bg-gradient-to-b from-white via-[#F9FCF7] to-[#E3F2DA] px-3 py-4 text-center shadow-[0_2px_8px_rgba(11,90,24,0.05)] ${cardAnim}`}
                                        >
                                            <Icon
                                                strokeWidth={2}
                                                className="h-9 w-9 sm:h-10 sm:w-10 text-[#0F8A1E] transition-transform duration-300 group-hover:scale-110"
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
                            <div className="group relative h-[280px] sm:h-[340px] lg:h-[390px] w-full overflow-hidden rounded-2xl border border-[#E5DEC9] bg-white shadow-sm transition-shadow duration-300 hover:shadow-lg">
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
            <section className="relative w-full border-b border-[#EAE6DA] bg-white overflow-hidden">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#DCECC8]/85 via-[#EEF6E4]/40 to-transparent"
                />

                {/* Desktop Right-Edge Anchored PNGs */}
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

                <ScrollReveal className="relative z-20 mx-auto max-w-[1440px]">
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

                        <div className="lg:col-span-8 lg:pr-[340px] xl:pr-[390px] px-5 py-7 sm:px-10 lg:pl-7">
                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <span className="h-1.5 w-9 rounded-full bg-[#D9161E]" />
                                    <h2 className="font-sans text-[26px] sm:text-[32px] lg:text-[35px] font-extrabold leading-tight tracking-[-0.025em] text-[#0B5A18]">
                                        Dates Sourcing &amp;{" "}
                                        <span className="text-[#D9161E]">Origin</span>
                                    </h2>
                                </div>

                                <div className="inline-block rounded-full border border-[#FFD000] bg-[#0B5A18] px-5 py-2 shadow-xs">
                                    <p className="text-[14px] sm:text-[15.5px] font-extrabold text-white leading-tight">
                                        From the Fertile Lands of{" "}
                                        <span className="text-[#FFD000]">
                                            Khairpur, Sindh, Pakistan.
                                        </span>
                                    </p>
                                </div>

                                <div className="border-l-[3px] border-[#0B5A18] pl-4 space-y-2.5 max-w-xl">
                                    <p className="text-[13.5px] sm:text-[15px] font-bold leading-[1.45] text-[#111814]">
                                        Our dates are sourced from the renowned date-growing regions of
                                        Khairpur, Sindh, known for producing premium Pakistani Aseel
                                        Dates.
                                    </p>
                                    <p className="text-[12.5px] sm:text-[13.5px] leading-[1.45] text-[#4A554D]">
                                        We focus on selecting suitable dates based on variety, maturity,
                                        appearance, texture and intended market requirements.
                                    </p>
                                </div>

                                <div className="inline-flex items-center overflow-hidden rounded-full border-2 border-[#FFD000] bg-[#0B5A18] shadow-xs transition-transform duration-300 hover:scale-[1.03]">
                                    <div className="flex items-center justify-center bg-[#D9161E] px-3.5 py-1.5">
                                        <MapPin className="h-4 w-4 text-white" />
                                    </div>
                                    <div className="px-4 py-1.5">
                                        <span className="text-[12px] sm:text-[13.5px] font-extrabold uppercase tracking-wide text-[#FFD000]">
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
            <section className="relative w-full border-b border-[#E4E7E0] bg-[#FCFBF7] overflow-hidden">
                <ScrollReveal className="mx-auto max-w-[1440px]">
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
                                className="pointer-events-none absolute inset-y-0 right-0 w-14 bg-gradient-to-r from-transparent to-[#FCFBF7]"
                            />
                        </div>

                        <div className="lg:col-span-9 px-4 py-6 sm:px-7 lg:py-7">
                            <div className="flex flex-col xl:flex-row xl:items-center gap-4">
                                <div className="xl:w-[40%] space-y-2.5">
                                    <div className="flex items-center gap-2.5">
                                        <span className="h-1.5 w-8 rounded-full bg-[#D9161E]" />
                                        <h2 className="font-sans text-[22px] sm:text-[26px] lg:text-[28px] font-extrabold leading-tight tracking-[-0.02em] text-[#0B5A18]">
                                            Harvesting &amp;{" "}
                                            <span className="text-[#D9161E]">Post-Harvest Handling</span>
                                        </h2>
                                    </div>

                                    <div className="inline-block rounded-full bg-gradient-to-r from-[#0B5A18] to-[#136F23] px-4 py-1.5 shadow-2xs">
                                        <p className="text-[12.5px] sm:text-[14px] font-extrabold text-white leading-tight">
                                            Preserving Natural Quality from{" "}
                                            <span className="text-[#FFD000]">Harvest to Processing.</span>
                                        </p>
                                    </div>

                                    <div className="border-l-[3px] border-[#0B5A18] pl-3.5">
                                        <p className="text-[12.5px] sm:text-[13.5px] leading-[1.48] text-[#1A241D]">
                                            Careful harvesting and appropriate post-harvest handling play an
                                            important role in preserving the natural quality, taste and
                                            appearance of dates.
                                        </p>
                                    </div>
                                </div>

                                <div className="xl:w-[60%] flex items-stretch justify-between gap-1.5 overflow-x-auto pb-1 xl:pb-0">
                                    {harvestingSteps.map((step, idx) => {
                                        const Icon = step.icon;
                                        return (
                                            <div
                                                key={step.label}
                                                className="flex items-center gap-1.5 shrink-0 xl:shrink xl:flex-1"
                                            >
                                                <div
                                                    className={`group flex h-full w-[112px] xl:w-full flex-col items-center justify-center rounded-xl border border-[#DCE8D4] bg-gradient-to-b from-[#F8FCF6] to-[#EAF5E4] px-2 py-3 text-center shadow-[0_2px_6px_rgba(11,90,24,0.05)] ${cardAnim}`}
                                                >
                                                    <Icon
                                                        strokeWidth={2.1}
                                                        className="h-7 w-7 text-[#118A24] transition-transform duration-300 group-hover:scale-110"
                                                    />
                                                    <span className="mt-2 text-[10.5px] font-extrabold leading-[1.18] text-[#111814]">
                                                        {step.label}
                                                    </span>
                                                </div>
                                                {idx < harvestingSteps.length - 1 && (
                                                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#118A24]" />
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
            <section className="relative w-full border-b border-[#E4E7E0] bg-white overflow-hidden">
                <ScrollReveal className="mx-auto max-w-[1440px]">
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

                        <div className="lg:col-span-9 px-4 py-6 sm:px-7 lg:py-7">
                            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2.5">
                                        <span className="h-1.5 w-8 rounded-full bg-[#D9161E]" />
                                        <h2 className="font-sans text-[22px] sm:text-[27px] lg:text-[30px] font-extrabold leading-tight tracking-[-0.02em] text-[#0B5A18]">
                                            Quality Control &amp;{" "}
                                            <span className="text-[#D9161E]">Inspection</span>
                                        </h2>
                                    </div>

                                    <div className="inline-block rounded-full bg-gradient-to-r from-[#0B5A18] to-[#178A29] px-4 py-1.5 shadow-2xs">
                                        <p className="text-[13px] sm:text-[15px] font-extrabold text-white leading-tight">
                                            Careful Inspection at{" "}
                                            <span className="text-[#FFD000]">Every Stage.</span>
                                        </p>
                                    </div>
                                </div>

                                <div className="max-w-md border-l-[3px] border-[#0B5A18] pl-3.5">
                                    <p className="text-[12.5px] sm:text-[13.5px] leading-[1.48] text-[#1A241D]">
                                        Our quality control approach focuses on product selection, grading,
                                        cleaning, inspection and final packaging checks to support
                                        consistent product quality.
                                    </p>
                                </div>
                            </div>

                            <div className="mt-4 flex items-stretch justify-between gap-1.5 overflow-x-auto pb-1 lg:pb-0">
                                {qcStages.map((stage, idx) => (
                                    <div
                                        key={stage.step}
                                        className="flex items-center gap-1.5 shrink-0 lg:shrink lg:flex-1"
                                    >
                                        <div
                                            className={`group flex h-full w-[176px] lg:w-full flex-col justify-between rounded-xl border border-[#DCE8D4] bg-gradient-to-b from-[#F8FCF6] to-[#EAF5E4] p-3 shadow-[0_2px_6px_rgba(11,90,24,0.05)] ${cardAnim}`}
                                        >
                                            <div className="flex items-start gap-2">
                                                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#118A24] text-[11px] font-extrabold text-white transition-transform duration-300 group-hover:scale-110">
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
                                            <ArrowRight className="h-4 w-4 shrink-0 text-[#118A24]" />
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </ScrollReveal>
            </section>

            {/* 06. DATE GRADES & CLASSIFICATION */}
            <section className="relative w-full border-b border-[#E4E7E0] bg-[#FCFBF7] overflow-hidden">
                <ScrollReveal className="mx-auto max-w-[1440px]">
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
                                className="pointer-events-none absolute inset-y-0 right-0 w-14 bg-gradient-to-r from-transparent to-[#FCFBF7]"
                            />
                        </div>

                        <div className="lg:col-span-9 px-4 py-6 sm:px-7 lg:py-7">
                            <div className="grid xl:grid-cols-12 gap-5 items-center">
                                <div className="xl:col-span-8 space-y-3">
                                    <div className="flex items-center gap-2.5">
                                        <span className="h-1.5 w-8 rounded-full bg-[#D9161E]" />
                                        <h2 className="font-sans text-[22px] sm:text-[27px] lg:text-[30px] font-extrabold leading-tight tracking-[-0.02em] text-[#0B5A18]">
                                            Date Grades &amp;{" "}
                                            <span className="text-[#D9161E]">Classification</span>
                                        </h2>
                                    </div>

                                    <div className="inline-block rounded-full bg-gradient-to-r from-[#0B5A18] to-[#178A29] px-4 py-1.5 shadow-2xs">
                                        <p className="text-[12.5px] sm:text-[14px] font-extrabold text-white leading-tight">
                                            Multiple Grades to Meet{" "}
                                            <span className="text-[#FFD000]">
                                                International Buyer Requirements.
                                            </span>
                                        </p>
                                    </div>

                                    <div className="border-l-[3px] border-[#0B5A18] pl-3.5">
                                        <p className="text-[12.5px] sm:text-[13.5px] leading-[1.48] text-[#1A241D]">
                                            Indus Dates offers different Aseel Dates grades to accommodate
                                            varying product requirements and international market preferences.
                                        </p>
                                    </div>

                                    <div className="pt-1">
                                        <div className="flex items-center gap-3 mb-2.5">
                                            <span className="h-[1.5px] flex-1 bg-[#0B5A18]/25" />
                                            <span className="inline-block rounded-full bg-[#0B5A18] px-4 py-1 text-[11px] font-extrabold uppercase tracking-wide text-white">
                                                Available Date Grades
                                            </span>
                                            <span className="h-[1.5px] flex-1 bg-[#0B5A18]/25" />
                                        </div>

                                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                                            {dateGrades.map((grade) => (
                                                <div
                                                    key={grade.name}
                                                    className={`group flex flex-col items-center rounded-xl border border-[#DCE8D4] bg-white p-2.5 text-center shadow-[0_2px_6px_rgba(11,90,24,0.04)] ${cardAnim}`}
                                                >
                                                    <div className="relative h-14 w-24 overflow-hidden rounded-md">
                                                        <Image
                                                            src={grade.image}
                                                            alt={grade.name}
                                                            fill
                                                            sizes="96px"
                                                            className="object-cover transition-transform duration-300 group-hover:scale-110"
                                                        />
                                                    </div>
                                                    <p className="mt-1.5 text-[12px] font-extrabold text-[#0B5A18]">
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
                                    className={`xl:col-span-4 space-y-3 rounded-2xl border border-[#DCE8D4] bg-gradient-to-b from-[#F9FCF7] to-[#EAF5E4] p-4 ${cardAnim}`}
                                >
                                    <div className="mx-auto w-fit rounded-full bg-[#0B5A18] px-4 py-1 text-[11px] font-extrabold uppercase tracking-wide text-white">
                                        Available Product Options
                                    </div>

                                    <div className="grid grid-cols-2 gap-2.5">
                                        <div className="flex flex-col items-center rounded-xl border border-[#D4E4CC] bg-white px-2 py-3 text-center transition-transform duration-200 hover:-translate-y-0.5">
                                            <CheckCircle2 className="h-5 w-5 text-[#118A24]" />
                                            <span className="mt-1.5 text-xs font-extrabold text-[#0B5A18]">
                                                Pitted Dates
                                            </span>
                                        </div>
                                        <div className="flex flex-col items-center rounded-xl border border-[#D4E4CC] bg-white px-2 py-3 text-center transition-transform duration-200 hover:-translate-y-0.5">
                                            <CheckCircle2 className="h-5 w-5 text-[#118A24]" />
                                            <span className="mt-1.5 text-xs font-extrabold text-[#0B5A18]">
                                                Unpitted Dates
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-2 rounded-xl bg-white/80 p-2.5 border border-[#D4E4CC]">
                                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#118A24]" />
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
            <section className="relative w-full border-b border-[#E4E7E0] bg-white overflow-hidden">
                <ScrollReveal className="mx-auto max-w-[1440px]">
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

                        <div className="lg:col-span-9 px-4 py-6 sm:px-7 lg:py-7">
                            <div className="flex flex-col xl:flex-row xl:items-center gap-5">
                                <div className="xl:w-[42%] space-y-2.5">
                                    <div className="flex items-center gap-2.5">
                                        <span className="h-1.5 w-8 rounded-full bg-[#D9161E]" />
                                        <h2 className="font-sans text-[22px] sm:text-[27px] lg:text-[30px] font-extrabold leading-tight tracking-[-0.02em] text-[#0B5A18]">
                                            Food Safety &amp;{" "}
                                            <span className="text-[#D9161E]">Hygiene Standards</span>
                                        </h2>
                                    </div>

                                    <div className="inline-block rounded-full bg-gradient-to-r from-[#0B5A18] to-[#178A29] px-4 py-1.5 shadow-2xs">
                                        <p className="text-[13px] sm:text-[15px] font-extrabold text-white leading-tight">
                                            Maintaining Clean and{" "}
                                            <span className="text-[#FFD000]">
                                                Hygienic Product Handling.
                                            </span>
                                        </p>
                                    </div>

                                    <div className="border-l-[3px] border-[#0B5A18] pl-3.5">
                                        <p className="text-[12.5px] sm:text-[13.5px] leading-[1.48] text-[#1A241D]">
                                            Maintaining proper hygiene and product handling practices is
                                            essential throughout the dates processing and packaging stages.
                                        </p>
                                    </div>
                                </div>

                                <div className="xl:w-[58%] grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                                    {hygienePillars.map((item) => {
                                        const Icon = item.icon;
                                        const isPest = item.title.toLowerCase().includes("pest");
                                        return (
                                            <div
                                                key={item.title}
                                                className={`group flex flex-col items-center justify-center rounded-xl border border-[#DCE8D4] bg-gradient-to-b from-[#F9FCF7] to-[#EAF5E4] px-3 py-3.5 text-center shadow-[0_2px_6px_rgba(11,90,24,0.05)] ${cardAnim}`}
                                            >
                                                <Icon
                                                    strokeWidth={2.2}
                                                    className={`h-8 w-8 transition-transform duration-300 group-hover:scale-110 ${
                                                        isPest ? "text-[#D9161E]" : "text-[#118A24]"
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
            <section className="relative w-full border-b border-[#E4E7E0] bg-[#FCFBF7] overflow-hidden">
                <ScrollReveal className="mx-auto max-w-[1440px]">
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
                                className="pointer-events-none absolute inset-y-0 right-0 w-14 bg-gradient-to-r from-transparent to-[#FCFBF7]"
                            />
                        </div>

                        <div className="lg:col-span-9 px-4 py-6 sm:px-7 lg:py-7 space-y-4">
                            <div className="space-y-2.5">
                                <div className="flex items-center gap-2.5">
                                    <span className="h-1.5 w-8 rounded-full bg-[#D9161E]" />
                                    <h2 className="font-sans text-[22px] sm:text-[27px] lg:text-[30px] font-extrabold leading-tight tracking-[-0.02em] text-[#0B5A18]">
                                        Export-Ready Packaging &amp;{" "}
                                        <span className="text-[#D9161E]">Storage</span>
                                    </h2>
                                </div>

                                <div className="inline-block rounded-full bg-gradient-to-r from-[#0B5A18] to-[#178A29] px-4 py-1.5 shadow-2xs">
                                    <p className="text-[13px] sm:text-[15px] font-extrabold text-white leading-tight">
                                        Protecting Product Quality from{" "}
                                        <span className="text-[#FFD000]">Packing to Delivery.</span>
                                    </p>
                                </div>

                                <div className="border-l-[3px] border-[#0B5A18] pl-3.5 max-w-2xl">
                                    <p className="text-[12.5px] sm:text-[13.5px] leading-[1.48] text-[#1A241D]">
                                        We focus on suitable packaging and storage solutions to protect
                                        dates during handling, transportation and international shipment.
                                    </p>
                                </div>
                            </div>

                            <div className="grid sm:grid-cols-3 gap-3.5">
                                <div
                                    className={`rounded-xl border border-[#DCE8D4] bg-white p-4 shadow-[0_2px_6px_rgba(11,90,24,0.04)] ${cardAnim}`}
                                >
                                    <div className="inline-block rounded-full bg-[#0B5A18] px-4 py-1 text-[11px] font-extrabold uppercase tracking-wide text-white">
                                        Packaging Features
                                    </div>
                                    <ul className="mt-3 space-y-1.5 text-xs font-bold text-[#141D17]">
                                        {packagingFeatures.map((item) => (
                                            <li key={item} className="flex items-start gap-2">
                                                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#118A24]" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div
                                    className={`rounded-xl border border-[#DCE8D4] bg-white p-4 shadow-[0_2px_6px_rgba(11,90,24,0.04)] ${cardAnim}`}
                                >
                                    <div className="inline-block rounded-full bg-[#0B5A18] px-4 py-1 text-[11px] font-extrabold uppercase tracking-wide text-white">
                                        Packaging Formats
                                    </div>
                                    <ul className="mt-3 space-y-1.5 text-xs font-bold text-[#141D17]">
                                        {packagingFormats.map((item) => (
                                            <li key={item} className="flex items-start gap-2">
                                                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#118A24]" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div
                                    className={`rounded-xl border border-[#DCE8D4] bg-white p-4 shadow-[0_2px_6px_rgba(11,90,24,0.04)] ${cardAnim}`}
                                >
                                    <div className="inline-block rounded-full bg-[#0B5A18] px-4 py-1 text-[11px] font-extrabold uppercase tracking-wide text-white">
                                        Our Storage Standards
                                    </div>
                                    <ul className="mt-3 space-y-1.5 text-xs font-bold text-[#141D17]">
                                        {storageStandards.map((item) => (
                                            <li key={item} className="flex items-start gap-2">
                                                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#118A24]" />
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
            <section className="relative w-full border-b border-[#E4E7E0] bg-white overflow-hidden">
                <ScrollReveal className="mx-auto max-w-[1440px]">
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

                        <div className="lg:col-span-9 px-4 py-6 sm:px-7 lg:py-7">
                            <div className="grid xl:grid-cols-12 gap-5 items-center">
                                <div className="xl:col-span-5 space-y-2.5">
                                    <div className="flex items-center gap-2.5">
                                        <span className="h-1.5 w-8 rounded-full bg-[#D9161E]" />
                                        <h2 className="font-sans text-[22px] sm:text-[27px] lg:text-[30px] font-extrabold leading-tight tracking-[-0.02em] text-[#0B5A18]">
                                            OEM &amp; Private Label{" "}
                                            <span className="text-[#D9161E]">Solutions</span>
                                        </h2>
                                    </div>

                                    <div className="inline-block rounded-full bg-gradient-to-r from-[#0B5A18] to-[#178A29] px-4 py-1.5 shadow-2xs">
                                        <p className="text-[13px] sm:text-[15px] font-extrabold text-white leading-tight">
                                            Your Brand,{" "}
                                            <span className="text-[#FFD000]">
                                                Our Premium Pakistani Dates.
                                            </span>
                                        </p>
                                    </div>

                                    <div className="border-l-[3px] border-[#0B5A18] pl-3.5">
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
                                        className={`rounded-2xl border border-[#DCE8D4] bg-gradient-to-b from-[#F9FCF7] to-[#EEF6EA] p-4 ${cardAnim}`}
                                    >
                                        <div className="mx-auto w-fit rounded-full bg-[#0B5A18] px-5 py-1 text-xs font-extrabold uppercase tracking-wide text-white">
                                            Our Private Label Services
                                        </div>

                                        <div className="mt-3 grid sm:grid-cols-2 gap-x-5 gap-y-2 sm:divide-x sm:divide-[#CFE0C8]">
                                            <ul className="space-y-2 text-xs sm:text-[13px] font-bold text-[#141D17]">
                                                {privateLabelServices.slice(0, 3).map((srv) => (
                                                    <li key={srv} className="flex items-center gap-2">
                                                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#118A24]" />
                                                        <span>{srv}</span>
                                                    </li>
                                                ))}
                                            </ul>

                                            <ul className="space-y-2 text-xs sm:text-[13px] font-bold text-[#141D17] sm:pl-5">
                                                {privateLabelServices.slice(3).map((srv) => (
                                                    <li key={srv} className="flex items-center gap-2">
                                                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#118A24]" />
                                                        <span>{srv}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>

                                    <Link
                                        href="/contact-us?subject=private-label#quote-form"
                                        className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#FFD000] bg-gradient-to-r from-[#E11D24] to-[#B01016] px-6 py-3 text-sm sm:text-base font-extrabold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-md"
                                    >
                                        <span>Discuss Your Private Label Requirements</span>
                                        <ArrowRight className="h-4 w-4" />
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
                className="relative w-full border-b border-[#E4E7E0] bg-[#FCFBF7] overflow-hidden"
            >
                <ScrollReveal className="mx-auto max-w-[1440px]">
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
                                className="pointer-events-none absolute inset-y-0 right-0 w-14 bg-gradient-to-r from-transparent to-[#FCFBF7]"
                            />
                        </div>

                        <div className="lg:col-span-10 px-4 py-6 sm:px-7 lg:py-7">
                            <div className="text-center">
                                <div className="inline-flex items-center justify-center gap-2.5">
                                    <span className="h-1.5 w-8 rounded-full bg-[#D9161E]" />
                                    <h2 className="font-sans text-[24px] sm:text-[30px] lg:text-[36px] font-extrabold leading-tight tracking-[-0.02em] text-[#0B5A18]">
                                        Certifications &amp;{" "}
                                        <span className="text-[#D9161E]">Lab Reports</span>
                                    </h2>
                                </div>

                                <div className="mt-2 flex items-center justify-center gap-3">
                                    <span className="hidden sm:block h-[2px] flex-1 max-w-[140px] bg-[#0B5A18]/40" />
                                    <span className="inline-block rounded-full bg-gradient-to-r from-[#0B5A18] to-[#178A29] px-5 py-1.5 text-[11px] sm:text-[13px] font-extrabold tracking-wide text-white uppercase shadow-2xs">
                                        OFFICIAL CERTIFICATES &amp; LAB REPORTS
                                    </span>
                                    <span className="hidden sm:block h-[2px] flex-1 max-w-[140px] bg-[#0B5A18]/40" />
                                </div>
                            </div>

                            <div className="mt-5 grid xl:grid-cols-12 gap-5 items-center">
                                <div className="xl:col-span-3 space-y-2.5">
                                    <h3 className="font-sans text-[19px] sm:text-[21px] font-extrabold leading-tight text-[#0B5A18]">
                                        Verified Certificates &amp;{" "}
                                        <span className="block text-[#D9161E]">Lab Documents</span>
                                    </h3>
                                    <div className="border-l-[3px] border-[#0B5A18] pl-3">
                                        <p className="text-[12.5px] sm:text-[13px] leading-[1.48] text-[#1A241D]">
                                            Click any certificate to open the full original document. Each
                                            card displays the issued certificate or laboratory test report
                                            for verification.
                                        </p>
                                    </div>
                                </div>

                                <div className="xl:col-span-9 grid sm:grid-cols-3 gap-3.5">
                                    {certificates.map((cert) => (
                                        <button
                                            key={cert.id}
                                            type="button"
                                            onClick={() => setSelectedCert(cert)}
                                            className={`group flex items-center gap-3 rounded-2xl border border-[#DCE8D4] bg-gradient-to-b from-white via-[#F9FCF7] to-[#E6F4DE] p-2.5 text-left shadow-[0_2px_8px_rgba(11,90,24,0.06)] cursor-pointer ${cardAnim}`}
                                        >
                                            <div className="relative h-32 w-24 shrink-0 overflow-hidden rounded-lg border border-[#D4DCD2] bg-white shadow-2xs">
                                                <Image
                                                    src={cert.previewImage}
                                                    alt={cert.title}
                                                    fill
                                                    sizes="96px"
                                                    className="object-contain p-0.5 transition-transform duration-300 group-hover:scale-105"
                                                />
                                            </div>

                                            <div className="min-w-0 flex flex-col items-center text-center flex-1">
                                                <span className="inline-block rounded-full bg-[#0B5A18] px-2.5 py-0.5 text-[10px] font-extrabold tracking-wide text-white uppercase">
                                                    {cert.docLabel}
                                                </span>
                                                <p className="mt-2 text-[13px] font-extrabold leading-tight text-[#0B5A18]">
                                                    {cert.title}
                                                </p>
                                                <p className="mt-1 text-[10.5px] leading-snug text-[#39453D]">
                                                    {cert.subtitle}
                                                </p>
                                                <CheckCircle2 className="mt-2 h-5 w-5 text-[#118A24] transition-transform duration-300 group-hover:scale-110" />
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-5 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
                                <div className="flex flex-1 items-center gap-3 rounded-full border border-[#DCE8D4] bg-gradient-to-r from-[#F2F9EE] to-[#E6F4DE] px-4 py-2.5">
                                    <ShieldCheck className="h-6 w-6 shrink-0 text-[#0B5A18]" />
                                    <span className="h-5 w-[1.5px] bg-[#0B5A18]/30 shrink-0" />
                                    <p className="text-xs sm:text-[13.5px] font-bold text-[#141D17]">
                                        Only valid, current and verifiable documents will be displayed.
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => certificates[0] && setSelectedCert(certificates[0])}
                                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border-2 border-[#FFD000] bg-gradient-to-r from-[#E11D24] to-[#B01016] px-6 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105 cursor-pointer"
                                >
                                    <span>View All Certificates &amp; Lab Reports</span>
                                    <ArrowRight className="h-4 w-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                </ScrollReveal>
            </section>

            {/* 11. FINAL CTA */}
            <section className="relative w-full overflow-hidden border-t border-[#1D6D31] bg-[#063612] text-white">
                <Image
                    src="/cta-banner.jpg"
                    alt="International cargo ship and port cranes for Pakistani dates export"
                    fill
                    sizes="100vw"
                    className="object-cover object-[72%_center]"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                        background:
                            "linear-gradient(90deg, #043111 0%, #053D15 36%, rgba(5, 61, 21, 0.88) 49%, rgba(8, 72, 26, 0.34) 64%, rgba(8, 72, 26, 0.06) 82%)",
                    }}
                />

                <ScrollReveal className="relative z-10 mx-auto max-w-[1440px] px-4 py-7 sm:px-8 lg:px-12 lg:py-8">
                    <div className="max-w-xl">
                        <h2 className="font-sans text-[28px] sm:text-[36px] lg:text-[42px] font-extrabold leading-[1.06] tracking-[-0.025em] text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.25)]">
                            Ready to Source{" "}
                            <span className="block text-[#FFD000]">
                                Premium Pakistani Dates?
                            </span>
                        </h2>

                        <div className="mt-3 border-l-[3px] border-[#FFD000] pl-3.5">
                            <p className="max-w-lg text-[13px] sm:text-[15px] font-medium leading-[1.4] text-[#F1F7F2]">
                                Partner with Indus Dates for carefully selected dates, consistent
                                quality grades and reliable export supply solutions.
                            </p>
                        </div>
                    </div>

                    <div className="mt-6 flex flex-col lg:flex-row items-stretch lg:items-center gap-3.5">
                        <div className="grid flex-1 grid-cols-2 sm:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#D3DBD2] rounded-[18px] bg-white px-2 py-2 text-[#111814] shadow-[0_8px_20px_rgba(0,0,0,0.18)]">
                            {[
                                { label: "Bulk Export Supply\n(FCL Only)", icon: Container },
                                { label: "Export-Grade\nQuality", icon: Award },
                                { label: "Competitive\nWholesale Pricing", icon: Coins },
                                { label: "Worldwide\nExport Solutions", icon: Globe },
                                { label: "Reliable\nLong-Term Supply", icon: Handshake },
                            ].map((item) => {
                                const Icon = item.icon;
                                return (
                                    <div
                                        key={item.label}
                                        className="group flex flex-col items-center justify-center px-3 py-1 text-center transition-transform duration-200 hover:-translate-y-0.5"
                                    >
                                        <Icon
                                            strokeWidth={2.2}
                                            className="h-6 w-6 text-[#118A24] transition-transform duration-300 group-hover:scale-110"
                                        />
                                        <span className="mt-1 text-[10.5px] sm:text-[11.5px] font-extrabold leading-[1.15] whitespace-pre-line">
                                            {item.label}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>

                        <Link
                            href="/contact-us#quote-form"
                            className="inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full border-2 border-[#FFD000] bg-gradient-to-b from-[#E31E26] to-[#A50C12] px-7 py-3.5 text-base sm:text-[19px] font-extrabold uppercase tracking-wide text-white shadow-[0_8px_20px_rgba(0,0,0,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105"
                        >
                            <span>Request a Quote</span>
                            <ArrowRight className="h-5 w-5 stroke-[2.6]" />
                        </Link>
                    </div>
                </ScrollReveal>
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
                        className="w-full max-w-2xl rounded-xl bg-white p-6 shadow-xl transition-all duration-300"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-start justify-between gap-4 border-b border-[#ECE7DC] pb-4">
                            <div>
                                <span className="text-[11px] font-extrabold uppercase tracking-wide text-[#118A24]">
                                    {selectedCert.docLabel}
                                </span>
                                <h3 className="font-sans text-xl font-extrabold text-[#0B5A18]">
                                    {selectedCert.title}
                                </h3>
                                <p className="text-xs text-[#4A584E]">{selectedCert.issuer}</p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setSelectedCert(null)}
                                aria-label="Close document preview"
                                className="rounded-full border border-[#E5DEC9] p-2 text-[#111814] hover:bg-[#F4F1EA] cursor-pointer"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>

                        <div className="relative mt-4 h-72 w-full overflow-hidden rounded-lg border border-[#E5DEC9] bg-[#FBF9F5]">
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
                                className="inline-flex items-center gap-2 rounded-md bg-[#0B5A18] px-4 py-2 text-sm font-bold text-white hover:bg-[#093814]"
                            >
                                <FileText className="h-4 w-4" />
                                <span>Open Original Document</span>
                            </a>
                            <button
                                type="button"
                                onClick={() => setSelectedCert(null)}
                                className="rounded-md border border-[#D4CFC3] px-4 py-2 text-sm font-bold text-[#111814] hover:bg-[#F4F1EA] cursor-pointer"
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