"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Container,
  FileCheck2,
  FileSpreadsheet,
  Globe,
  Handshake,
  Layers,
  Leaf,
  MessageCircle,
  Package,
  ShieldCheck,
  Ship,
  Sparkles,
  Wallet,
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
  onMouseEnter,
  onMouseLeave,
  onFocusCapture,
  onBlurCapture,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left";
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  onFocusCapture?: () => void;
  onBlurCapture?: () => void;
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
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onFocusCapture={onFocusCapture}
      onBlurCapture={onBlurCapture}
      className={`h-full ${visible ? visibleClass : hiddenClass} ${className}`}
    >
      {children}
    </div>
  );
}

function SectionHeading({
  title,
  accent,
  eyebrow,
  as = "h2",
  className = "",
}: {
  title: string;
  accent?: string;
  eyebrow?: string;
  as?: "h1" | "h2";
  className?: string;
}) {
  const Tag = as;

  return (
    <div className={className}>
      {eyebrow ? (
        <p className="mb-1 text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#7A3B12]">
          {eyebrow}
        </p>
      ) : null}
      <div className="flex items-center gap-2.5">
        <span className="h-[3px] w-7 shrink-0 rounded-full bg-[#D9A136]" />
        <Tag className="font-sans text-[24px] font-extrabold tracking-tight text-[#0E4D1B] sm:text-[30px] lg:text-[32px]">
          {title}
          {accent ? (
            <>
              {" "}
              <span className="text-[#8F3D19]">{accent}</span>
            </>
          ) : null}
        </Tag>
      </div>
    </div>
  );
}

const WHATSAPP_NUMBER = "923001276620";

function buildWaLink(text: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

const CERTIFICATION_FOLDER = "/certification";

const EXPORT_DOCS_CHECKLIST = [
  "Proforma Invoice (PI)",
  "Sales Contract / Purchase Order",
  "Commercial Invoice",
  "Packing List",
  "Export Goods Declaration (GD)",
  "Certificate of Origin (COO)",
  "Phytosanitary Certificate",
  "Fumigation Certificate",
  "Certificate of Analysis (COA)",
  "Weight Certificate",
  "Quality Certificate",
  "Halal & Kosher Certificate",
  "Insurance Certificate (for CIF shipments)",
  "Bill of Lading (B/L) – Sea Freight",
  "Air Waybill (AWB) – Air Freight",
  "Other Destination-Specific Certificates",
];

const CERT_SLIDER_LOGOS = [
  { id: "halal", fileName: "1.HALAL.png", label: "HALAL" },
  { id: "kosher", fileName: "2.KOSHER.png", label: "KOSHER" },
  { id: "iso22000", fileName: "3.ISO 22000.png", label: "ISO 22000" },
  { id: "iso9001", fileName: "ISO.png", label: "ISO 9001:2015" },
  { id: "haccp", fileName: "4.HACCP.png", label: "HACCP" },
  { id: "brcgs", fileName: "5.BRCGS.png", label: "BRCGS" },
  { id: "usda-organic", fileName: "usda.jpeg", label: "USDA Organic" },
  { id: "fda", fileName: "6.FDA.png", label: "FDA" },
  { id: "ocs", fileName: "7.ORGANIC CONTENT STANDARD.png", label: "OCS" },
  {
    id: "phytosanitary",
    fileName: "8.PHYTOSANITARY CERTIFICATE.png",
    label: "PHYTOSANITARY",
  },
  { id: "nafsa", fileName: "9.NAFSA.png", label: "NAFSA" },
  { id: "coo", fileName: "origin.png", label: "COO" },
  { id: "gmp", fileName: "10.GOOD MANUFACTURING PRACTICE.png", label: "GMP" },
  { id: "fssc22000", fileName: "11.FSSC 22000.png", label: "FSSC 22000" },
  { id: "pcsir", fileName: "12.PCSIR.png", label: "PCSIR" },
  { id: "nmip", fileName: "13.NMIP.png", label: "NMIP" },
  { id: "sgs", fileName: "14.SGS.png", label: "SGS" },
];

const HERO_HIGHLIGHTS = [
  { label: "FAQ Commercial\nGrade", icon: Award },
  { label: "Value-Oriented\nSupply", icon: Sparkles },
  { label: "Bulk Supply\n(FCL Only)", icon: Ship },
  { label: "Worldwide\nExport", icon: Globe },
];

const GALLERY_IMAGES = [
  {
    src: "/dates/aseel-faq/00.   Aseel Dates FAQ Main Product Page Image.jpeg",
    alt: "Aseel Dates FAQ Grade – Main View",
    label: "FAQ Grade",
  },
  {
    src: "/dates/aseel-faq/03.   Aseel Dates FAQ.jpeg",
    alt: "Pitted Aseel Dates FAQ – Pit Removed",
    label: "Pitted",
  },
  {
    src: "/dates/aseel-faq/05.   Pitted Aseel Dates FAQ  2.jpeg",
    alt: "Un-Pitted Aseel Dates FAQ – Natural Pit Intact",
    label: "Un-Pitted",
  },
  {
    src: "/dates/aseel-faq/06.   Un-Pitted Aseel Dates FAQ 1.jpeg",
    alt: "Aseel Dates FAQ Grade Bulk Export",
    label: "Bulk Export",
  },
];

const KEY_FEATURES = [
  { icon: Sparkles, label: "Naturally\nSweet" },
  { icon: Award, label: "FAQ Commercial\nGrade" },
  { icon: ShieldCheck, label: "Value-Oriented\nQuality" },
  { icon: Package, label: "Multiple\nPackaging Options" },
  { icon: Layers, label: "Pitted & Un-Pitted\nOptions" },
  { icon: Ship, label: "Bulk Export\n(FCL Only)" },
];

const QUICK_SPECS = [
  {
    label: "Origin & Region",
    value: "Khairpur, Sindh Pakistan",
  },
  {
    label: "Count & Moisture",
    value: "75–85/lb · Pitted · Below 16%",
  },
  {
    label: "Standard MOQ",
    value: "1 × 40ft FCL · 1 × 20ft FCL",
  },
];

const BULK_PACKAGING = [
  "10 KG Export Carton",
  "12.5 KG Export Carton",
  "20 KG Export Carton",
  "Custom Packaging Upon Request",
];

const RETAIL_PACKAGING = [
  "500 g Pouch",
  "1 KG Box",
  "2 KG Box",
  "Custom Private Label Packaging",
];

const PRODUCT_SPECS = [
  { label: "Product Name", value: "Aseel Dates – FAQ Grade" },
  { label: "Origin", value: "Pakistan" },
  { label: "Growing Region", value: "Khairpur, Sindh" },
  { label: "Variety", value: "Aseel" },
  { label: "Grade", value: "FAQ (Fair Average Quality)" },
  { label: "Product Category", value: "Conventional Dates" },
  { label: "Product Form", value: "Pitted / Un-Pitted" },
  { label: "Product Type", value: "Semi-Dry" },
  { label: "Colour", value: "Brown to Dark Brown" },
  { label: "Taste", value: "Naturally Sweet" },
  { label: "Texture", value: "Soft to Semi-Dry" },
  { label: "Pitted Fruit Count", value: "90–100 Pieces per lb" },
  { label: "Un-Pitted Fruit Count", value: "75–85 Pieces per lb" },
  { label: "Moisture", value: "Below 16%" },
  { label: "Total Aflatoxin", value: "≤ 4 PPB" },
  { label: "pH", value: "5.0–6.5" },
  { label: "Water Activity (Aw)", value: "≤ 0.65" },
  { label: "Salmonella", value: "Absent in 25g" },
  { label: "E. coli", value: "≤ 10 CFU/g" },
  { label: "Yeast & Mold", value: "≤ 1,000 CFU/g" },
  { label: "Total Plate Count (TPC)", value: "≤ 10,000 CFU/g" },
  { label: "Listeria monocytogenes", value: "Absent in 25g" },
  { label: "Coliform", value: "≤ 10 CFU/g" },
  { label: "Shelf Life", value: "Pitted: 18 Months; Un-Pitted: 24 Months" },
  { label: "Storage", value: "Cool & Dry Place" },
  { label: "Packaging", value: "Bulk Cartons / Retail Pouches" },
  { label: "Private Label", value: "Available Upon Agreement" },
  {
    label: "Minimum Order Quantity (MOQ)",
    value:
      "1 × 40-Foot Container (Standard MOQ); 20-Foot Container (Available on Request)",
  },
];

const EXPORT_STEPS = [
  {
    step: "01",
    title: "Inquiry & Requirements",
    description: "Share your product, quantity and packaging requirements.",
    icon: ClipboardCheck,
  },
  {
    step: "02",
    title: "Quotation & Specifications",
    description: "Receive pricing and product specifications.",
    icon: FileSpreadsheet,
  },
  {
    step: "03",
    title: "Sample & Order Confirmation",
    description: "Approve samples and confirm your order.",
    icon: FileCheck2,
  },
  {
    step: "04",
    title: "Processing & Quality Inspection",
    description: "Product grading, quality checks and export packaging.",
    icon: ShieldCheck,
  },
  {
    step: "05",
    title: "Customs Clearance & Shipment",
    description: "Export documentation and FCL shipment arrangements.",
    icon: Container,
  },
  {
    step: "06",
    title: "Shipping Documents & Support",
    description: "Receive shipping documents and shipment updates.",
    icon: Ship,
  },
];

const KEY_BENEFITS = [
  "Naturally Brown Appearance",
  "Traditional Pakistani Origin",
  "Distinctive Natural Aroma",
  "Whole Fruit Presentation",
  "Simple Food Preparation",
  "Suitable for Food Processing",
];

const APPLICATIONS = [
  {
    title: "Direct Consumption",
    description:
      "Suitable for everyday consumption, retail distribution and whole-fruit applications.",
    img: "/dates/aseel-select/Direct Consumption Indus Dates.jpeg",
  },
  {
    title: "Food & Beverage Industry",
    description:
      "Suitable for selected food formulations and date-based products.",
    img: "/dates/aseel-select/Food Beverage Industry Indus Dates.jpeg",
  },
  {
    title: "Bakery & Confectionery",
    description:
      "Ideal for bakery fillings, confectionery, chocolate applications and sweet preparations.",
    img: "/dates/aseel-select/Bakery  Confectionery Indus Dates.jpeg",
  },
  {
    title: "Snacks & Food Manufacturing",
    description:
      "Suitable for snack bars, cereals, date paste and industrial food-processing applications.",
    img: "/dates/aseel-select/Snaks  Healthy Foods Indus Dates.jpeg",
  },
];

const RELATED_DATES = [
  {
    title: "Aseel Dates – Select Grade",
    href: "/our-dates/pakistani-dates/aseel-dates/select",
    img: "/dates/aseel-select/aseel-pitted.png",
  },
  {
    title: "Aseel Dates – Industrial",
    href: "/our-dates/pakistani-dates/aseel-dates/industrial",
    img: "/dates/aseel-select/aseel-unpitted.png",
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

export default function AseelDatesFaqClient() {
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [isGalleryPaused, setIsGalleryPaused] = useState(false);
  const [timerResetKey, setTimerResetKey] = useState(0);
  const [packagingOpen, setPackagingOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [failedCerts, setFailedCerts] = useState<Record<string, boolean>>({});

  const loopCertLogos = [...CERT_SLIDER_LOGOS, ...CERT_SLIDER_LOGOS];

  useEffect(() => {
    if (GALLERY_IMAGES.length <= 1 || isGalleryPaused) return;

    const timer = window.setInterval(() => {
      setActiveImgIndex((prev) => (prev + 1) % GALLERY_IMAGES.length);
    }, 3000);

    return () => window.clearInterval(timer);
  }, [isGalleryPaused, timerResetKey]);

  const handlePrev = () => {
    setActiveImgIndex((prev) =>
      prev === 0 ? GALLERY_IMAGES.length - 1 : prev - 1
    );
    setTimerResetKey((k) => k + 1);
  };

  const handleNext = () => {
    setActiveImgIndex((prev) =>
      prev === GALLERY_IMAGES.length - 1 ? 0 : prev + 1
    );
    setTimerResetKey((k) => k + 1);
  };

  const activeImage = GALLERY_IMAGES[activeImgIndex];

  return (
    <main className="min-h-screen w-full overflow-x-clip bg-[#FBF9F5] font-sans text-[#141C17]">
      <style>{`
        @keyframes specBtnBumpWiggle {
          0%, 76%, 100% {
            transform: translate3d(0, 0, 0) scale(1) rotate(0deg);
          }
          79% {
            transform: translate3d(0, -4px, 0) scale(1.035) rotate(-1.4deg);
          }
          83% {
            transform: translate3d(0, 1px, 0) scale(0.985) rotate(1.4deg);
          }
          87% {
            transform: translate3d(0, -3px, 0) scale(1.02) rotate(-1deg);
          }
          91% {
            transform: translate3d(0, 0, 0) scale(1) rotate(0.8deg);
          }
          95% {
            transform: translate3d(0, -1.5px, 0) scale(1.01) rotate(-0.4deg);
          }
        }

        @keyframes specBtnShine {
          0%, 72% {
            transform: translateX(-140%) skewX(-20deg);
          }
          100% {
            transform: translateX(260%) skewX(-20deg);
          }
        }

        @keyframes specBtnNudge {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(2px);
          }
        }

        @keyframes specBtnPulse {
          0%, 100% {
            box-shadow: 0 4px 12px rgba(122, 59, 18, 0.25), 0 0 0 0 rgba(244, 180, 26, 0.45);
          }
          50% {
            box-shadow: 0 6px 16px rgba(122, 59, 18, 0.35), 0 0 0 6px rgba(244, 180, 26, 0);
          }
        }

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

        @keyframes docsCertMarquee {
          0% {
            transform: translate3d(0%, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }

        .spec-btn-bump {
          animation: specBtnBumpWiggle 2.8s ease-in-out infinite;
          transform-origin: center center;
          will-change: transform;
        }

        .spec-btn-bump:hover {
          animation-play-state: paused;
        }

        .spec-btn-attract {
          animation: specBtnPulse 2.4s ease-in-out infinite;
        }

        .spec-btn-shine {
          animation: specBtnShine 3.2s ease-in-out infinite;
        }

        .spec-btn-nudge {
          animation: specBtnNudge 1.4s ease-in-out infinite;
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

        .docs-cert-track {
          display: flex;
          width: max-content;
          animation: docsCertMarquee 38s linear infinite;
          will-change: transform;
        }

        .docs-cert-wrap:hover .docs-cert-track {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .spec-btn-bump,
          .spec-btn-attract,
          .spec-btn-shine,
          .spec-btn-nudge,
          .about-hidden,
          .about-hidden-left,
          .about-visible,
          .about-visible-left,
          .docs-cert-track {
            opacity: 1 !important;
            transform: none !important;
            animation: none !important;
            will-change: auto;
          }
        }
      `}</style>

      {/* 1. Hero Banner */}
      <header className="relative w-full overflow-x-clip bg-[#FBF9F5] pb-6 lg:pb-7">
        {/* MOBILE LAYOUT (< lg) */}
        <div className="block w-full lg:hidden">
          <div className="relative h-[215px] w-full overflow-hidden bg-[#072E11] sm:h-[250px]">
            <Image
              src="/dates/aseel-faq/00.   Hero Banner Aseel Dates FAQ.jpeg"
              alt="Aseel Dates FAQ Grade Pakistani Export"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-10 bg-gradient-to-t from-[#072E11]/85 via-[#072E11]/35 to-transparent"
            />
          </div>

          <div className="relative z-20 mx-auto max-w-xl px-4 pt-3 text-center">
            <div className="inline-flex items-center justify-center gap-2">
              <span className="h-[2px] w-4 bg-[#E6A03C]" />
              <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#111814]">
                PAKISTANI DATES
              </span>
              <span className="h-[2px] w-4 bg-[#E6A03C]" />
            </div>

            <p className="mt-1.5 font-serif text-[28px] font-bold leading-[1.08] tracking-[-0.025em] sm:text-[32px]">
              <span className="text-[#114E1D]">Aseel Dates </span>
              <span className="text-[#8F3D19]">FAQ Grade</span>
            </p>

            <div className="mt-2 inline-block rounded-full bg-[#7A3B12] px-3.5 py-1 text-[10.5px] font-bold text-[#F4B41A] shadow-2xs sm:text-[11px]">
              Fair Average Quality Pakistani Aseel Dates
            </div>

            <p className="mt-1.5 text-[11.5px] font-bold text-[#0E4D1B]">
              Commercial Quality · Naturally Sweet · Soft to Semi-Dry Dates · Export Ready
            </p>

            <p className="mt-1.5 text-[12.5px] leading-[1.5] text-[#1C2620]">
              Sourced from Pakistan&apos;s renowned date-growing region of
              Khairpur, offering naturally sweet flavour, characteristic brown
              colour and practical value for international wholesalers,
              distributors and food businesses.
            </p>

            <div className="mt-4 flex flex-col items-stretch gap-2.5 sm:flex-row sm:justify-center">
              <Link
                href="/contact-us#quote-form"
                className="group/btn inline-flex items-center justify-center gap-1.5 rounded-md bg-gradient-to-b from-[#176124] to-[#0E4619] px-4 py-2.5 text-xs font-bold text-white shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-md active:scale-[0.98]"
              >
                <span>Request a Quote</span>
                <ArrowRight className="h-3.5 w-3.5 text-white transition-transform duration-200 group-hover/btn:translate-x-1" />
              </Link>
              <a
                href="#specs"
                className="group/btn inline-flex items-center justify-center gap-1.5 rounded-md border border-[#7A3B12]/60 bg-white/95 px-3.5 py-2.5 text-xs font-bold text-[#7A3B12] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7A3B12] hover:bg-white hover:shadow-sm active:scale-[0.98]"
              >
                <span>View Specifications</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#7A3B12] transition-transform duration-200 group-hover/btn:translate-x-1" />
              </a>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-xl border border-[#EAE4D7] bg-white p-3 text-left shadow-2xs">
              {HERO_HIGHLIGHTS.map((item) => {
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
                    <span className="whitespace-pre-line text-[11px] font-extrabold leading-tight text-[#111814]">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* DESKTOP LAYOUT (>= lg) */}
        <div className="hidden lg:block">
          <div className="relative min-h-[320px] w-full overflow-hidden border-b border-[#1E4725] bg-[#072E11] xl:min-h-[340px]">
            <Image
              src="/dates/aseel-faq/00.   Hero Banner Aseel Dates FAQ.jpeg"
              alt="Aseel Dates FAQ Grade palm grove and export selection"
              fill
              priority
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

            <div className="relative z-10 mx-auto flex min-h-[320px] max-w-7xl items-center px-14 pt-6 pb-12 xl:min-h-[340px]">
              <div className="about-visible max-w-[510px] space-y-2">
                <div className="flex items-center gap-2">
                  <span className="h-[2px] w-5 bg-[#E6A03C]" />
                  <span className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#F4B41A]">
                    PAKISTANI DATES
                  </span>
                </div>

                <h1 className="font-serif text-[40px] font-bold leading-[1.08] tracking-[-0.025em] xl:text-[44px]">
                  <span className="text-white">Aseel Dates </span>
                  <span className="text-[#F4B41A]">FAQ Grade</span>
                </h1>

                <div className="inline-block rounded-full border border-[#F4B41A]/35 bg-[#7A3B12] px-3.5 py-1 text-[11px] font-bold text-[#F4B41A] shadow-2xs">
                  Fair Average Quality Pakistani Aseel Dates
                </div>

                <p className="text-[11.5px] font-bold tracking-wide text-[#F5D227]">
                  Commercial Quality · Naturally Sweet · Soft to Semi-Dry Dates · Export Ready
                </p>

                <p className="text-[13px] leading-[1.48] text-[#E5EFE7]">
                  Sourced from Pakistan&apos;s renowned date-growing region of
                  Khairpur, offering naturally sweet flavour, characteristic brown
                  colour and practical value for international wholesalers,
                  distributors and food businesses.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href="/contact-us#quote-form"
                    className="group/btn inline-flex items-center gap-1.5 rounded-md border border-[#F4B41A]/40 bg-gradient-to-b from-[#1E7A2F] to-[#114E1D] px-4 py-2 text-xs font-bold text-white shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-md active:scale-[0.98]"
                  >
                    <span>Request a Quote</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#F4B41A] transition-transform duration-200 group-hover/btn:translate-x-1" />
                  </Link>
                  <a
                    href="#specs"
                    className="group/btn inline-flex items-center gap-1.5 rounded-md border border-white/50 bg-white/95 px-3.5 py-2 text-xs font-bold text-[#7A3B12] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F4B41A] hover:bg-white hover:shadow-sm active:scale-[0.98]"
                  >
                    <span>View Specifications</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#7A3B12] transition-transform duration-200 group-hover/btn:translate-x-1" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-20 mx-auto -mt-7 max-w-6xl px-8">
            <div className="grid grid-cols-4 divide-x divide-[#EAE4D7] rounded-xl border border-[#EAE4D7] bg-white px-2 py-3 shadow-[0_4px_16px_rgba(10,41,18,0.05)] transition-shadow duration-300 hover:shadow-[0_10px_24px_rgba(10,41,18,0.08)]">
              {HERO_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="group/desk flex items-center justify-center gap-2.5 px-3.5 py-1 transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <Icon
                      strokeWidth={1.9}
                      className="h-7 w-7 shrink-0 text-[#175C23] transition-transform duration-200 group-hover/desk:scale-110 group-hover/desk:text-[#8F3D19]"
                    />
                    <span className="whitespace-pre-line text-[11.5px] font-extrabold leading-[1.2] tracking-[-0.01em] text-[#111814] transition-colors duration-200 group-hover/desk:text-[#0E4D1B]">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      {/* 2. Product Overview & Gallery */}
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch lg:gap-7">
          {/* Gallery */}
          <ScrollReveal
            direction="left"
            onMouseEnter={() => setIsGalleryPaused(true)}
            onMouseLeave={() => setIsGalleryPaused(false)}
            onFocusCapture={() => setIsGalleryPaused(true)}
            onBlurCapture={() => setIsGalleryPaused(false)}
            className="flex h-full flex-col lg:col-span-6"
          >
            <div className="relative min-h-[260px] w-full flex-1 overflow-hidden rounded-2xl border border-[#EAE4D7] bg-[#FAF6EE] shadow-[0_6px_18px_rgba(16,42,23,0.05)] sm:min-h-[340px]">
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
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#0E4D1B] text-white shadow-sm transition hover:bg-[#093813]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="grid flex-1 grid-cols-4 gap-2.5">
                {GALLERY_IMAGES.map((img, idx) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => {
                      setActiveImgIndex(idx);
                      setTimerResetKey((k) => k + 1);
                    }}
                    className={`relative h-16 cursor-pointer overflow-hidden rounded-xl border-2 bg-[#FAF6EE] transition-all sm:h-20 lg:h-[88px] ${
                      activeImgIndex === idx
                        ? "border-[#D9A136] shadow-sm"
                        : "border-[#EAE4D7] opacity-80 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="140px"
                      className="object-cover object-center"
                    />
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next image"
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#0E4D1B] text-white shadow-sm transition hover:bg-[#093813]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </ScrollReveal>

          {/* Overview & Variant Cards */}
          <ScrollReveal className="flex h-full flex-col justify-between lg:col-span-6">
            <div>
              <SectionHeading title="Aseel Dates –" accent="FAQ Grade" />

              <p className="mt-2 text-[12.5px] leading-[1.55] text-[#2B352E]">
                Our Aseel Dates – FAQ Grade are sourced from Pakistan,
                particularly the renowned Khairpur region of Sindh. Recognized for
                their naturally sweet taste, characteristic brown to dark-brown
                appearance and soft to semi-dry texture, these dates are suitable
                for wholesale distribution, bulk supply and food manufacturing.
              </p>
              <p className="mt-1.5 text-[12.5px] leading-[1.55] text-[#2B352E]">
                Available in Pitted and Un-Pitted forms, they offer versatile
                applications for direct consumption, bakery, confectionery, snack
                bars, date paste and industrial food processing.
              </p>
            </div>

            <div className="mt-3.5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {/* Pitted Card */}
              <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#EAE4D7] bg-white p-3 shadow-[0_6px_18px_rgba(16,42,23,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D9A136] hover:shadow-[0_12px_24px_rgba(14,77,27,0.11)]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] origin-left scale-x-0 bg-gradient-to-r from-[#0E4D1B] via-[#D9A136] to-[#8F3D19] transition-transform duration-300 group-hover:scale-x-100"
                />
                <div className="relative h-28 w-full overflow-hidden rounded-xl border border-[#EAE4D7] bg-[#FAF6EE] sm:h-32">
                  <Image
                    src="/dates/aseel-faq/01.   Main Card Pitted Aseel Dates FAQ.jpeg"
                    alt="Pitted Aseel Dates"
                    fill
                    sizes="(max-width: 640px) 100vw, 280px"
                    className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-2 rounded-lg border border-[#EAE4D7] bg-[#FAF6EE] py-1 text-center text-[12px] font-extrabold text-[#0E4D1B]">
                  Pitted Aseel Dates
                </div>
                <ul className="mt-2 space-y-1 text-[11px] font-semibold text-[#1A241E]">
                  {[
                    "Pit Removed",
                    "Ready for Food Applications",
                    "Suitable for Industrial Processing",
                    "Ideal for Date Paste & Fillings",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#0E4D1B]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>

              {/* Un-Pitted Card */}
              <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#EAE4D7] bg-white p-3 shadow-[0_6px_18px_rgba(16,42,23,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D9A136] hover:shadow-[0_12px_24px_rgba(14,77,27,0.11)]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] origin-left scale-x-0 bg-gradient-to-r from-[#0E4D1B] via-[#D9A136] to-[#8F3D19] transition-transform duration-300 group-hover:scale-x-100"
                />
                <div className="relative h-28 w-full overflow-hidden rounded-xl border border-[#EAE4D7] bg-[#FAF6EE] sm:h-32">
                  <Image
                    src="/dates/aseel-faq/02.   Main Card Un-Pitted Aseel Dates FAQ.jpeg"
                    alt="Un-Pitted Aseel Dates"
                    fill
                    sizes="(max-width: 640px) 100vw, 280px"
                    className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-2 rounded-lg border border-[#E6A03C]/35 bg-[#FEF3C7] py-1 text-center text-[12px] font-extrabold text-[#7A3B12]">
                  Un-Pitted Aseel Dates
                </div>
                <ul className="mt-2 space-y-1 text-[11px] font-semibold text-[#1A241E]">
                  {[
                    "Natural Pit Intact",
                    "Whole-Fruit Form",
                    "Suitable for Wholesale & Repacking",
                    "Ideal for Direct Consumption",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#8F3D19]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. Key Features Bar */}
      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 rounded-2xl border border-[#EAE4D7] bg-white p-4 shadow-[0_6px_18px_rgba(16,42,23,0.05)] sm:grid-cols-3 lg:grid-cols-6 lg:divide-x lg:divide-[#EAE4D7]">
          {KEY_FEATURES.map((item) => {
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

      {/* 4. Product Specification Sheet & 5. Packaging & Supply Options */}
      <section
        id="specs"
        className="mx-auto max-w-7xl space-y-6 px-4 pb-10 sm:px-6 lg:px-8"
      >
        {/* Product Specification Sheet */}
        <ScrollReveal>
          <div className="overflow-hidden rounded-2xl border border-[#EAE4D7] bg-white shadow-[0_6px_18px_rgba(16,42,23,0.05)]">
            <div className="grid grid-cols-1 items-center gap-6 p-5 lg:grid-cols-12 lg:p-6">
              <div className="order-2 space-y-3.5 lg:order-1 lg:col-span-7">
                <SectionHeading
                  eyebrow="Aseel Dates – FAQ Grade"
                  title="Product Specification"
                  accent="Sheet"
                />

                <p className="text-[13.5px] leading-[1.6] text-[#2B352E]">
                  Explore the key commercial specifications of Aseel Dates – FAQ
                  Grade, including origin, size, moisture and export
                  requirements. View the product specifications below and contact
                  our team to request the complete product specification sheet
                  and further details.
                </p>

                <div className="grid gap-2.5 sm:grid-cols-3">
                  {QUICK_SPECS.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-[#EAE4D7] bg-[#FAF6EE] p-3"
                    >
                      <p className="text-[11px] font-bold text-[#7A3B12]">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-[12px] font-extrabold text-[#141C17]">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col items-stretch gap-2.5 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
                  <button
                    type="button"
                    aria-expanded={sheetOpen}
                    onClick={() => setSheetOpen((prev) => !prev)}
                    className={`group/spec inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#F4B41A]/50 bg-gradient-to-b from-[#964917] to-[#6B320E] px-5 py-2.5 text-xs font-extrabold text-white shadow-[0_6px_16px_rgba(122,59,18,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 active:scale-[0.97] ${
                      !sheetOpen ? "spec-btn-bump" : ""
                    }`}
                  >
                    <FileSpreadsheet className="h-4 w-4 text-[#F4B41A] transition-transform duration-200 group-hover/spec:scale-110" />
                    <span>
                      {sheetOpen ? "Close Spec Sheet" : "View Spec Sheet"}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-[#F4B41A] transition-transform duration-300 ${
                        sheetOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <a
                    href={buildWaLink(
                      "Assalam-o-Alaikum, please send the complete Product Specification Sheet & COA for Aseel Dates – FAQ Grade."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#0E4D1B] bg-[#FAF6EE] px-4 py-2.5 text-xs font-bold text-[#0E4D1B] transition hover:bg-[#EAE4D7]/50"
                  >
                    <MessageCircle className="h-4 w-4 text-[#0E4D1B]" />
                    <span>Get Complete Sheet on WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="order-1 lg:order-2 lg:col-span-5">
                <div className="mx-auto w-fit max-w-full overflow-hidden rounded-xl border border-[#EAE4D7] bg-[#FAF6EE]">
                  <img
                    src="/dates/aseel-select/Product Specification Sheet.jpeg"
                    alt="Product Specification Sheet for Aseel Dates FAQ Grade"
                    className="block max-h-[260px] w-auto max-w-full object-contain"
                  />
                </div>
              </div>
            </div>

            {sheetOpen && (
              <div className="border-t border-[#EAE4D7] bg-white">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-[12.5px]">
                    <thead>
                      <tr className="border-b border-[#EAE4D7] bg-[#FAF6EE] text-[#0E4D1B]">
                        <th className="px-4 py-2.5 font-extrabold">
                          Parameter
                        </th>
                        <th className="px-4 py-2.5 font-extrabold">
                          Specification
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EFEAE0]">
                      {PRODUCT_SPECS.map((row) => (
                        <tr key={row.label} className="hover:bg-[#FCFBF8]">
                          <td className="px-4 py-2 font-extrabold text-[#141C17]">
                            {row.label}
                          </td>
                          <td className="px-4 py-2 font-semibold text-[#2B352E]">
                            {row.value}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="border-t border-[#EAE4D7] bg-[#FAF6EE] px-5 py-3.5 text-[11.5px] leading-[1.6] text-[#2B352E]">
                  <p className="font-extrabold text-[#0E4D1B]">
                    Note: Quality &amp; Compliance
                  </p>
                  <p className="mt-0.5">
                    Product specifications are for reference only and are based
                    on supplier data. Final specifications are confirmed through
                    sample approval, independent SGS laboratory testing and
                    Certificate of Analysis (COA) verification, subject to buyer
                    requirements and destination-market regulations.
                  </p>
                </div>
              </div>
            )}
          </div>
        </ScrollReveal>

        {/* Packaging & Supply Options */}
        <ScrollReveal delay={80}>
          <div className="overflow-hidden rounded-2xl border border-[#EAE4D7] bg-white shadow-[0_6px_18px_rgba(16,42,23,0.05)]">
            <div className="grid grid-cols-1 items-center gap-6 p-5 lg:grid-cols-12 lg:p-6">
              <div className="lg:col-span-5">
                <div className="relative h-52 w-full overflow-hidden rounded-xl border border-[#EAE4D7] bg-[#FAF6EE] sm:h-60">
                  <Image
                    src="/indus-packing.jpeg"
                    alt="Indus Dates Bulk and Retail Packaging Options"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>

              <div className="space-y-3.5 lg:col-span-7">
                <SectionHeading
                  eyebrow="Flexible Packaging for Global Markets"
                  title="Packaging &"
                  accent="Supply Options"
                />

                <p className="text-[13.5px] leading-[1.6] text-[#2B352E]">
                  Explore flexible packaging options for Aseel Dates – FAQ Grade,
                  including export bulk cartons, retail formats and private-label
                  solutions. Contact us to discuss your packaging requirements and
                  explore customized solutions for your business.
                </p>

                <div className="grid gap-2.5 sm:grid-cols-3">
                  <div className="rounded-xl border border-[#EAE4D7] bg-[#FAF6EE] p-3">
                    <p className="text-[11px] font-bold text-[#7A3B12]">
                      Bulk Export Packaging
                    </p>
                    <p className="mt-0.5 text-[12px] font-extrabold text-[#141C17]">
                      10 KG, 12.5 KG &amp; 20 KG Cartons
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#EAE4D7] bg-[#FAF6EE] p-3">
                    <p className="text-[11px] font-bold text-[#7A3B12]">
                      Retail Packaging
                    </p>
                    <p className="mt-0.5 text-[12px] font-extrabold text-[#141C17]">
                      500 g Pouch · 1 KG &amp; 2 KG Box
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#EAE4D7] bg-[#FAF6EE] p-3">
                    <p className="text-[11px] font-bold text-[#7A3B12]">
                      Customization
                    </p>
                    <p className="mt-0.5 text-[12px] font-extrabold text-[#141C17]">
                      Custom &amp; Private Label
                    </p>
                  </div>
                </div>

                <div className="flex flex-col items-stretch gap-2.5 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
                  <button
                    type="button"
                    aria-expanded={packagingOpen}
                    onClick={() => setPackagingOpen((prev) => !prev)}
                    className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#0E4D1B] bg-white px-4 py-2.5 text-xs font-bold text-[#0E4D1B] transition hover:bg-[#FAF6EE]"
                  >
                    <span>
                      {packagingOpen
                        ? "Hide Packaging Formats"
                        : "View Packaging Sheet"}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        packagingOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <a
                    href={buildWaLink(
                      "Assalam-o-Alaikum, please share the complete Packaging Options sheet for Aseel Dates – FAQ Grade."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0E4D1B] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#093813]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#F4B41A]" />
                    <span>Get Complete Sheet on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            {packagingOpen && (
              <div className="grid gap-4 border-t border-[#EAE4D7] bg-[#FAF6EE] p-5 sm:grid-cols-2 lg:px-6">
                <div className="rounded-xl border border-[#EAE4D7] bg-white p-4">
                  <h3 className="text-[12.5px] font-extrabold uppercase tracking-wide text-[#0E4D1B]">
                    Bulk Export Packaging
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-[12.5px] font-semibold text-[#2B352E]">
                    {BULK_PACKAGING.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#0E4D1B]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-[#EAE4D7] bg-white p-4">
                  <h3 className="text-[12.5px] font-extrabold uppercase tracking-wide text-[#8F3D19]">
                    Retail Packaging
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-[12.5px] font-semibold text-[#2B352E]">
                    {RETAIL_PACKAGING.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#8F3D19]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="text-[11.5px] font-medium italic text-[#5C665F] sm:col-span-2">
                  Packaging availability is subject to confirmation for the
                  selected product form.
                </p>
              </div>
            )}
          </div>
        </ScrollReveal>
      </section>

      {/* 6. Why Choose Our Aseel Dates? (Key Benefits) + 7. Applications / Ideal Uses */}
      <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <ScrollReveal className="lg:col-span-4">
            <div className="h-full overflow-hidden rounded-2xl border border-[#EAE4D7] bg-white shadow-[0_6px_18px_rgba(16,42,23,0.05)]">
              <div className="border-b border-[#EAE4D7] bg-[#FAF6EE] px-5 py-4">
                <p className="mb-1 text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#7A3B12]">
                  KEY BENEFITS
                </p>
                <div className="flex items-start gap-2.5">
                  <span className="mt-[13px] h-[3px] w-7 shrink-0 rounded-full bg-[#D9A136]" />
                  <h2 className="font-sans text-[24px] font-extrabold leading-[1.15] tracking-tight text-[#0E4D1B] sm:text-[26px]">
                    Why Choose Our{" "}
                    <span className="text-[#8F3D19]">Aseel Dates?</span>
                  </h2>
                </div>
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
          </ScrollReveal>

          <ScrollReveal delay={80} className="lg:col-span-8">
            <div className="h-full overflow-hidden rounded-2xl border border-[#EAE4D7] bg-white shadow-[0_6px_18px_rgba(16,42,23,0.05)]">
              <div className="border-b border-[#EAE4D7] bg-[#FAF6EE] px-5 py-4">
                <SectionHeading title="Applications /" accent="Ideal Uses" />
              </div>
              <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 lg:grid-cols-4">
                {APPLICATIONS.map((app) => (
                  <article
                    key={app.title}
                    className="flex flex-col rounded-xl border border-[#EAE4D7] bg-[#FAF6EE] p-3 text-center transition-all hover:border-[#D9A136]"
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
                    <h3 className="mt-2.5 text-[12.5px] font-extrabold leading-tight text-[#0E4D1B]">
                      {app.title}
                    </h3>
                    <p className="mt-1 text-[11.5px] leading-[1.45] text-[#2B352E]">
                      {app.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 8. Export Order Process */}
      <section
        id="export-process"
        className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8"
      >
        <ScrollReveal>
          <div className="overflow-hidden rounded-2xl border border-[#EAE4D7] bg-white p-5 shadow-[0_6px_18px_rgba(16,42,23,0.05)] lg:p-6">
            {/* Heading */}
            <div>
              <SectionHeading
                eyebrow="EXPORT & SUPPLY PROCESS"
                title="Export Order"
                accent="Process"
              />
              <p className="mt-1.5 text-[13px] font-medium text-[#2B352E] sm:text-[14px]">
                A simple process from initial inquiry to international shipment.
              </p>
            </div>

            {/* Top Grid: Left Ship Image + Right 6 Steps (3x2) */}
            <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-stretch">
              <div className="lg:col-span-4">
                <div className="relative h-56 w-full overflow-hidden rounded-xl border border-[#EAE4D7] bg-[#FAF6EE] sm:h-64 lg:h-full lg:min-h-[252px]">
                  <Image
                    src="/cta-banner.jpg"
                    alt="Container vessel at port for bulk export"
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:col-span-8">
                {EXPORT_STEPS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.step}
                      className="flex flex-col justify-start rounded-xl border border-[#EAE4D7] bg-[#FAF6EE]/80 p-3.5 transition-colors hover:border-[#D9A136] hover:bg-white"
                    >
                      <div className="flex items-start gap-2.5">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#0E4D1B]/20 bg-[#0E4D1B]/10 text-[#0E4D1B]">
                          <Icon className="h-4 w-4 text-[#0E4D1B]" />
                        </div>
                        <h3 className="text-[12.5px] font-extrabold leading-[1.25] text-[#141C17]">
                          <span className="text-[#0E4D1B]">{item.step}.</span>{" "}
                          {item.title}
                        </h3>
                      </div>
                      <p className="mt-2 text-[11.5px] leading-[1.48] text-[#2B352E]">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Strip: 3 Terms + 2 CTA Buttons */}
            <div className="mt-4 flex flex-col gap-3 rounded-xl border border-[#EAE4D7] bg-[#FAF6EE]/55 p-3.5 xl:flex-row xl:items-center xl:justify-between xl:gap-5">
              <div className="grid grid-cols-1 gap-3 divide-y divide-[#EAE4D7] sm:grid-cols-3 sm:divide-x sm:divide-y-0 xl:flex-1 xl:grid-cols-[minmax(0,1.45fr)_minmax(0,1.05fr)_minmax(0,0.75fr)]">
                <div className="flex items-start gap-2.5 pt-0 sm:px-2 first:sm:pl-0">
                  <Container className="mt-0.5 h-5 w-5 shrink-0 text-[#8F3D19]" />
                  <div className="min-w-0">
                    <p className="text-[12px] font-extrabold text-[#141C17]">
                      Minimum Order Quantity (MOQ)
                    </p>
                    <p className="mt-0.5 text-[11px] leading-[1.45] text-[#2B352E]">
                      1 × 40-Foot Container (Standard MOQ)
                      <br />
                      1 × 20-Foot Container (On Request)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 pt-2.5 sm:px-3 sm:pt-0">
                  <CalendarClock className="mt-0.5 h-5 w-5 shrink-0 text-[#8F3D19]" />
                  <div className="min-w-0">
                    <p className="text-[12px] font-extrabold text-[#141C17]">
                      Shipping Timeline
                    </p>
                    <p className="mt-0.5 text-[11px] leading-[1.45] text-[#2B352E]">
                      Confirmed according to order and shipping arrangements.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 pt-2.5 sm:px-3 sm:pt-0">
                  <Wallet className="mt-0.5 h-5 w-5 shrink-0 text-[#8F3D19]" />
                  <div className="min-w-0">
                    <p className="text-[12px] font-extrabold text-[#141C17]">
                      Payment Terms
                    </p>
                    <p className="mt-0.5 text-[11px] leading-[1.45] text-[#2B352E]">
                      As mutually agreed.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center xl:shrink-0">
                <Link
                  href="/contact-us#quote-form"
                  className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#0E4D1B] px-3.5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#093813]"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#F4B41A]" />
                </Link>
                <Link
                  href="/contact-us"
                  className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[#0E4D1B]/30 bg-white px-3.5 py-2.5 text-xs font-bold text-[#0E4D1B] transition hover:border-[#0E4D1B] hover:bg-[#FAF6EE]"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#0E4D1B]" />
                  <span>Contact Export Team</span>
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 9. Export Documentation & 10. Quality Assurance & Certifications */}
      <section
        id="export-docs-certifications"
        aria-label="Export documentation and certifications for Aseel Dates – FAQ Grade"
        className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8"
      >
        <ScrollReveal>
          <div className="grid grid-cols-1 rounded-2xl border border-[#EAE4D7] bg-white shadow-[0_6px_18px_rgba(16,42,23,0.05)] lg:grid-cols-12 lg:items-stretch">
            {/* Left: Export Documentation Checklist */}
            <div className="flex flex-col border-b border-[#EAE4D7] p-5 sm:p-6 lg:col-span-6 lg:border-r lg:border-b-0">
              <SectionHeading
                eyebrow="Complete Export Documentation Support"
                title="Export"
                accent="Documentations"
              />

              <ul className="mt-4 grid grid-cols-1 gap-x-5 gap-y-2.5 sm:grid-cols-2">
                {EXPORT_DOCS_CHECKLIST.map((doc) => (
                  <li
                    key={doc}
                    className="flex items-start gap-2 text-[12px] font-semibold leading-snug text-[#1A241E]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0E4D1B]" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex min-h-[48px] items-center gap-2 border-t border-[#EFEAE0] pt-4 text-[11.5px] font-medium leading-snug text-[#5C665F]">
                <FileCheck2 className="h-4 w-4 shrink-0 text-[#0E4D1B]" />
                <span>
                  Export Documentation Tailored to Each Country&apos;s Customs
                  Regulations &amp; Import Requirements.
                </span>
              </div>
            </div>

            {/* Right: Quality Assurance & Certifications Slider */}
            <div className="flex flex-col overflow-hidden p-5 sm:p-6 lg:col-span-6">
              <div className="flex items-start gap-2.5">
                <span className="mt-2 h-[3px] w-7 shrink-0 rounded-full bg-[#D9A136]" />
                <div>
                  <p className="mb-1 text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#7A3B12]">
                    International Quality Standards for Global Markets
                  </p>
                  <h2 className="font-sans text-[24px] font-extrabold leading-[1.14] tracking-tight text-[#0E4D1B] sm:text-[30px] lg:text-[32px]">
                    Quality Assurance &amp;{" "}
                    <span className="text-[#8F3D19]">Certifications</span>
                  </h2>
                </div>
              </div>

              <div className="docs-cert-wrap relative mt-5 w-full overflow-hidden py-1">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-white to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-white to-transparent"
                />

                <div className="docs-cert-track items-stretch gap-3.5">
                  {loopCertLogos.map((logo, idx) => {
                    const key = `${logo.id}-${idx}`;
                    const isFirstSet = idx < CERT_SLIDER_LOGOS.length;
                    const src = `${CERTIFICATION_FOLDER}/${encodeURIComponent(
                      logo.fileName
                    )}`;

                    return (
                      <div
                        key={key}
                        aria-hidden={!isFirstSet}
                        className="flex h-[156px] w-[178px] shrink-0 flex-col items-center justify-between rounded-xl border border-[#EAE4D7] bg-[#FAF6EE] px-3.5 py-3.5 text-center transition-colors hover:border-[#0E4D1B] hover:bg-white sm:h-[172px] sm:w-[208px]"
                      >
                        <div className="flex h-[102px] w-full items-center justify-center sm:h-[114px]">
                          {!failedCerts[key] ? (
                            <img
                              src={src}
                              alt={isFirstSet ? logo.label : ""}
                              loading={idx < 6 ? "eager" : "lazy"}
                              decoding="async"
                              onError={() =>
                                setFailedCerts((prev) => ({
                                  ...prev,
                                  [key]: true,
                                }))
                              }
                              className="h-20 w-auto max-w-full object-contain sm:h-24"
                            />
                          ) : (
                            <span className="text-[11px] font-extrabold text-[#0E4D1B]">
                              {logo.label}
                            </span>
                          )}
                        </div>
                        <span className="line-clamp-1 rounded-full bg-[#0E4D1B]/10 px-2.5 py-0.5 text-[10.5px] font-extrabold uppercase tracking-wide text-[#0E4D1B]">
                          {logo.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-auto flex min-h-[48px] flex-col gap-3 border-t border-[#EFEAE0] pt-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[11.5px] font-medium leading-snug text-[#5C665F]">
                  Quality Assured, Certifications Aligned with Buyer
                  Specifications.
                </p>
                <Link
                  href="/quality-certification"
                  className="group/btn inline-flex shrink-0 items-center justify-center gap-2 rounded-md border border-[#F4B41A]/40 bg-gradient-to-b from-[#1E7A2F] to-[#114E1D] px-4 py-2 text-xs font-bold text-white shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-md active:scale-[0.98]"
                >
                  <span>All Certifications</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#F4B41A] transition-transform duration-200 group-hover/btn:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 11. Explore More Pakistani Dates */}
      <section className="mx-auto max-w-7xl px-4 pb-3 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 border-b-2 border-[#EAE4D7] pb-3.5">
          <div className="flex items-center gap-2">
            <Leaf className="h-5 w-5 shrink-0 text-[#0E4D1B]" />
            <div className="flex items-center gap-2.5">
              <span className="h-[3px] w-7 shrink-0 rounded-full bg-[#D9A136]" />
              <h2 className="font-sans text-[24px] font-extrabold tracking-tight text-[#0E4D1B] sm:text-[28px] lg:whitespace-nowrap lg:text-[32px]">
                Explore Our Premium{" "}
                <span className="text-[#8F3D19]">Pakistani Dates</span>
              </h2>
            </div>
          </div>
          <p className="text-[12.5px] font-medium text-[#5C665F]">
            Discover our diverse selection of premium Pakistani dates, carefully
            sourced and selected to meet the requirements of international export
            markets.
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {RELATED_DATES.map((item) => (
            <article
              key={item.title}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#EAE4D7] bg-white p-4 text-center shadow-[0_6px_18px_rgba(16,42,23,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D9A136] hover:shadow-[0_12px_24px_rgba(14,77,27,0.11)]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] origin-left scale-x-0 bg-gradient-to-r from-[#0E4D1B] via-[#D9A136] to-[#8F3D19] transition-transform duration-300 group-hover:scale-x-100"
              />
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
            </article>
          ))}
        </div>
      </section>

      {/* 12. Request a Quote CTA Banner */}
      <section
        id="export-cta"
        className="w-full overflow-x-clip bg-[#FBF9F5] pt-2 pb-5 font-sans sm:pt-3 sm:pb-7 lg:pt-4 lg:pb-8"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="group/banner relative overflow-hidden rounded-2xl border border-[#1E4725] bg-[#072E11] text-white shadow-[0_12px_28px_rgba(7,46,17,0.18)] transition-shadow duration-300 hover:shadow-[0_18px_36px_rgba(7,46,17,0.25)] sm:rounded-3xl">
            <div className="pointer-events-none hidden h-full w-[58%] select-none lg:absolute lg:top-0 lg:right-0 lg:block lg:w-[60%] xl:w-[62%]">
              <Image
                src="/cta-banner.jpg"
                alt="Container vessel at port for bulk export"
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
                alt="Container vessel at port for bulk export"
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
              <div className="w-full max-w-full space-y-4 lg:w-fit">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-5">
                  <div className="max-w-[420px] text-left">
                    <div className="flex items-center gap-2">
                      <span className="h-[2.5px] w-4 rounded-full bg-[#E11D2A] transition-all duration-300 group-hover/banner:w-6" />
                      <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-white/95 sm:text-[11px]">
                        BULK EXPORT &amp; FCL ORDERS
                      </span>
                    </div>

                    <h2 className="mt-1.5 font-serif text-[23px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[29px] xl:text-[32px]">
                      Request a Quote for Aseel Dates –{" "}
                      <span className="text-[#F4B41A]">FAQ Grade</span>
                    </h2>

                    <p className="mt-1.5 text-[11.5px] font-medium leading-[1.45] text-[#E5EFE7] sm:text-[12.5px]">
                      Looking to source value-oriented Pakistani Aseel Dates for
                      wholesale distribution or food manufacturing? Connect with
                      Indus Dates for competitive wholesale pricing, customized
                      packaging and reliable export supply.
                    </p>
                  </div>

                  <div className="hidden h-24 w-[1px] shrink-0 bg-white/25 lg:block" />

                  <div className="flex shrink-0 flex-col items-stretch gap-2.5 sm:flex-row sm:items-center lg:flex-col lg:items-stretch">
                    <Link
                      href="/contact-us#quote-form"
                      className="group/btn inline-flex min-w-[205px] items-center justify-between gap-3 rounded-lg border border-[#FF6B74]/70 bg-gradient-to-r from-[#E11D2A] to-[#B9121D] px-4 py-2.5 text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-lg active:scale-[0.98]"
                    >
                      <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.04em] sm:text-[11.5px]">
                        <Handshake className="h-3.5 w-3.5 shrink-0 text-white transition-transform duration-200 group-hover/btn:-translate-y-0.5" />
                        <span>Request a Quote</span>
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-white transition-transform duration-200 group-hover/btn:translate-x-1" />
                    </Link>

                    <Link
                      href="/contact-us"
                      className="group/btn inline-flex min-w-[205px] items-center justify-between gap-3 rounded-lg border border-white/40 bg-[#083814]/90 px-4 py-2.5 text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F5D227]/70 hover:bg-[#0B471A] active:scale-[0.98]"
                    >
                      <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.04em] sm:text-[11.5px]">
                        <Container className="h-3.5 w-3.5 shrink-0 text-[#86EFAC] transition-transform duration-200 group-hover/btn:scale-110" />
                        <span>Contact Export Team</span>
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-white transition-transform duration-200 group-hover/btn:translate-x-1" />
                    </Link>
                  </div>
                </div>

                <div className="mt-3 w-full max-w-full rounded-lg border border-white/20 bg-[#06280E]/85 px-2.5 py-2 backdrop-blur-[2px] transition-colors duration-200 group-hover/banner:border-white/30 sm:w-fit sm:py-1.5">
                  <div className="grid grid-cols-1 gap-1.5 divide-y divide-white/15 sm:flex sm:items-center sm:gap-0 sm:divide-x sm:divide-y-0 sm:divide-white/20">
                    {[
                      { icon: Award, label: "Export Quality" },
                      { icon: Package, label: "Private Label (OEM)" },
                      { icon: Ship, label: "Worldwide Shipping" },
                      { icon: ShieldCheck, label: "Dedicated Export Support" },
                    ].map((item, idx) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.label}
                          className={`group/item flex min-w-0 items-center gap-2 text-left ${
                            idx > 0 ? "pt-1.5 sm:pt-0" : ""
                          } ${
                            idx === 0
                              ? "sm:pr-2.5"
                              : idx === 3
                                ? "sm:pl-2.5"
                                : "sm:px-2.5"
                          }`}
                        >
                          <Icon
                            strokeWidth={2}
                            className="h-4 w-4 shrink-0 text-[#F5D227] transition-transform duration-200 group-hover/item:scale-110 sm:h-5 sm:w-5"
                          />
                          <span className="text-[11px] font-bold leading-snug text-white sm:whitespace-nowrap sm:text-[12px] sm:leading-none">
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
        </div>
      </section>
    </main>
  );
}