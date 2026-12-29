"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Container,
  FileCheck2,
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
  { icon: Package, label: "Food Safety\nStandards" },
  { icon: Award, label: "Quality\nAssurance" },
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
    badge: "Select",
    desc: "Handpicked premium dates, uniform size & highest natural quality.",
    image: "/q&c/select.jpeg",
  },
  {
    name: "GAQ Grade",
    badge: "GAQ",
    desc: "Good Average Quality, ideal for retail & wholesale packaging.",
    image: "/q&c/gaq.jpeg",
  },
  {
    name: "FAQ Grade",
    badge: "FAQ",
    desc: "Fair Average Quality, widely used in bulk trade & reprocessing.",
    image: "/q&c/faq.jpeg",
  },
  {
    name: "Industrial Grade",
    badge: "Industrial",
    desc: "Ideal for date paste, syrup, baking & manufacturing raw material.",
    image: "/q&c/industrial.jpeg",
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

const cardAnim =
  "transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#D9A136] hover:shadow-[0_12px_24px_rgba(14,77,27,0.12)]";

function PictureCard({
  src,
  alt,
  caption,
  tag,
  frameClass = "h-[220px] sm:h-[245px]",
  priority = false,
}: {
  src: string;
  alt: string;
  caption?: string;
  tag?: string;
  frameClass?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-[#EAE4D7] bg-white p-2 shadow-[0_6px_18px_rgba(16,42,23,0.06)] ${cardAnim}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[2.5px] origin-left scale-x-0 bg-gradient-to-r from-[#0E4D1B] via-[#D9A136] to-[#8F3D19] transition-transform duration-300 group-hover:scale-x-100"
      />
      <div
        className={`relative w-full overflow-hidden rounded-xl bg-[#FAF6EE] ${frameClass}`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          unoptimized
          sizes="(max-width: 1024px) 100vw, 360px"
          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
        />
        {tag && (
          <span className="absolute left-2.5 top-2.5 rounded-full border border-[#F4B41A]/40 bg-[#072E11]/90 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#F4B41A]">
            {tag}
          </span>
        )}
      </div>
      {caption && (
        <p className="mt-2 px-1 pb-0.5 text-center text-[11px] font-bold text-[#2B352E]">
          {caption}
        </p>
      )}
    </div>
  );
}

export default function QualityAndCertificationsPage() {
  const [selectedCert, setSelectedCert] = useState<CertificateDoc | null>(null);

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedCert(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedCert]);

  return (
    <main className="min-h-screen overflow-x-clip bg-[#FBF9F5] text-[#141D17] font-sans">
      <style>{`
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

      {/* 01. HERO BANNER + HOME-STYLE TRUST BAR */}
      <header className="relative w-full overflow-x-clip bg-[#FBF9F5] pb-6 lg:pb-7 font-sans">
        {/* Mobile Layout (< lg) */}
        <div className="block lg:hidden w-full">
          <div className="relative h-[215px] sm:h-[250px] w-full overflow-hidden bg-[#072E11]">
            <Image
              src="/hero1.jpeg"
              alt="Quality inspection of Pakistani Aseel dates"
              fill
              priority
              unoptimized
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
                QUALITY &amp; CERTIFICATION
              </span>
              <span className="h-[2px] w-4 bg-[#E6A03C]" />
            </div>

            <p className="mt-1.5 font-serif text-[27px] sm:text-[31px] font-bold tracking-[-0.025em] leading-[1.08]">
              <span className="text-[#114E1D]">Quality &amp; </span>
              <span className="text-[#8F3D19]">Standards</span>
            </p>

            <div className="mt-2 inline-block rounded-full bg-[#7A3B12] px-3.5 py-1 text-[10.5px] sm:text-[11px] font-bold tracking-[0.01em] text-[#F4B41A] shadow-2xs">
              Certified Export-Grade Inspection &amp; Processing
            </div>

            <p className="mt-2 text-[12.5px] sm:text-[13px] leading-[1.48] text-[#1C2620]">
              From careful sourcing in Khairpur, Sindh, to grading, inspection and
              export-ready packaging, Indus Dates focuses on delivering premium
              Pakistani dates to international buyers.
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
                href="/export-markets"
                className="group/btn inline-flex items-center gap-1.5 rounded-md border border-[#7A3B12]/60 bg-white/95 px-3.5 py-2 text-xs font-bold text-[#7A3B12] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7A3B12] hover:bg-white hover:shadow-sm active:scale-[0.98]"
              >
                <span>Export Markets</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#7A3B12] transition-transform duration-200 group-hover/btn:translate-x-1" />
              </Link>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-xl border border-[#EAE4D7] bg-white p-3 text-left shadow-2xs">
              {trustBarItems.slice(0, 4).map((item) => {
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

        {/* Desktop Layout (>= lg) */}
        <div className="hidden lg:block overflow-x-clip">
          <div className="relative min-h-[320px] xl:min-h-[340px] w-full overflow-hidden border-b border-[#1E4725] bg-[#072E11]">
            <Image
              src="/hero1.jpeg"
              alt="Quality inspection of Pakistani Aseel dates"
              fill
              priority
              unoptimized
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
                    QUALITY &amp; CERTIFICATION
                  </span>
                </div>

                <h1 className="font-serif text-[42px] xl:text-[46px] font-bold tracking-[-0.025em] leading-[1.08]">
                  <span className="text-white">Quality &amp; </span>
                  <span className="text-[#F4B41A]">Standards</span>
                </h1>

                <div className="inline-block rounded-full border border-[#F4B41A]/35 bg-[#7A3B12] px-3.5 py-1 text-[11px] font-bold tracking-[0.01em] text-[#F4B41A] shadow-2xs">
                  Certified Export-Grade Inspection &amp; Processing
                </div>

                <p className="text-[13px] leading-[1.48] text-[#E5EFE7]">
                  From careful sourcing in Khairpur, Sindh, to grading, inspection and
                  export-ready packaging, Indus Dates focuses on delivering premium
                  Pakistani dates to international buyers.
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
                    href="/export-markets"
                    className="group/btn inline-flex items-center gap-1.5 rounded-md border border-white/50 bg-white/95 px-3.5 py-2 text-xs font-bold text-[#7A3B12] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F4B41A] hover:bg-white hover:shadow-sm active:scale-[0.98]"
                  >
                    <span>Export Markets</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#7A3B12] transition-transform duration-200 group-hover/btn:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-20 mx-auto -mt-7 max-w-7xl px-8">
            <div className="grid grid-cols-6 divide-x divide-[#EAE4D7] rounded-xl border border-[#EAE4D7] bg-white px-2 py-3 shadow-[0_4px_16px_rgba(10,41,18,0.05)] transition-shadow duration-300 hover:shadow-[0_10px_24px_rgba(10,41,18,0.08)]">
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
      </header>

      {/* 02. OUR QUALITY COMMITMENT */}
      <section className="w-full overflow-x-clip border-b border-[#EAE4D7] bg-[#FBF9F5] py-10 lg:py-12">
        <ScrollReveal direction="left" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="h-[3px] w-9 rounded-full bg-[#D9A136]" />
                <h2 className="font-sans text-[28px] sm:text-[34px] lg:text-[36px] font-extrabold leading-tight tracking-[-0.025em] text-[#0E4D1B]">
                  Our Quality <span className="text-[#8F3D19]">Commitment</span>
                </h2>
              </div>

              <div className="mt-3.5 inline-block rounded-full bg-gradient-to-r from-[#072E11] via-[#0E4D1B] to-[#175C23] px-5 py-2 shadow-sm">
                <p className="text-[15px] sm:text-[19px] font-extrabold tracking-[-0.01em] text-white">
                  Quality is at the Heart of{" "}
                  <span className="text-[#F4B41A]">Everything We Do.</span>
                </p>
              </div>

              <div className="mt-4 border-l-[3px] border-[#0E4D1B] pl-4">
                <p className="max-w-2xl text-[14px] sm:text-[15px] leading-[1.58] text-[#2B352E]">
                  At Indus Dates, we focus on careful product selection, consistent
                  grading, proper handling and buyer-specific quality requirements to
                  deliver premium Pakistani dates for international markets.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {commitmentItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className={`group flex flex-col items-center justify-center rounded-2xl border border-[#EAE4D7] bg-white px-3 py-4 text-center shadow-[0_6px_18px_rgba(16,42,23,0.05)] ${cardAnim}`}
                    >
                      <Icon
                        strokeWidth={2}
                        className="h-9 w-9 text-[#0E4D1B] transition-transform duration-300 group-hover:scale-110"
                      />
                      <span className="mt-2.5 text-[12.5px] font-extrabold leading-[1.2] text-[#111814]">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5">
              <PictureCard
                src="/q&c/Our Quality  Commitment.jpeg"
                alt="Quality specialist inspecting Pakistani Aseel dates"
                tag="Quality Lab"
                caption="Batch inspection & grading verification"
                frameClass="h-[260px] sm:h-[310px]"
              />
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 03. DATES SOURCING & ORIGIN */}
      <section className="w-full overflow-x-clip border-b border-[#EAE4D7] bg-white py-10 lg:py-12">
        <ScrollReveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <PictureCard
                src="/q&c/Dates Sourcing  Origin 1.jpeg"
                alt="Dates palm trees orchard in Khairpur, Sindh, Pakistan"
                tag="Khairpur Groves"
                caption="Sindh heritage date orchards"
                frameClass="h-[220px] sm:h-[245px]"
                priority
              />
            </div>

            <div className="lg:col-span-6 space-y-3.5">
              <div className="flex items-center gap-3">
                <span className="h-[3px] w-9 rounded-full bg-[#D9A136]" />
                <h2 className="font-sans text-[26px] sm:text-[32px] font-extrabold leading-tight tracking-[-0.025em] text-[#0E4D1B]">
                  Dates Sourcing &amp;{" "}
                  <span className="text-[#8F3D19]">Origin</span>
                </h2>
              </div>

              <div className="inline-block rounded-full border border-[#D9A136] bg-[#0E4D1B] px-5 py-2 shadow-xs">
                <p className="text-[14px] sm:text-[15px] font-extrabold text-white leading-tight">
                  From the Fertile Lands of{" "}
                  <span className="text-[#F4B41A]">
                    Khairpur, Sindh, Pakistan.
                  </span>
                </p>
              </div>

              <div className="border-l-[3px] border-[#0E4D1B] pl-4 space-y-2">
                <p className="text-[13.5px] sm:text-[14.5px] font-bold leading-[1.48] text-[#111814]">
                  Our dates are sourced from the renowned date-growing regions of
                  Khairpur, Sindh, known for producing premium Pakistani Aseel
                  Dates.
                </p>
                <p className="text-[12.5px] sm:text-[13.5px] leading-[1.48] text-[#2B352E]">
                  We focus on selecting suitable dates based on variety, maturity,
                  appearance, texture and intended market requirements.
                </p>
              </div>

              <div className="inline-flex items-stretch overflow-hidden rounded-full border-2 border-[#D9A136] bg-[#0E4D1B] shadow-xs">
                <div className="flex shrink-0 items-center justify-center self-stretch bg-[#8F3D19] px-4">
                  <MapPin className="h-4 w-4 text-white" />
                </div>
                <div className="flex items-center px-4 py-2">
                  <span className="text-[12px] sm:text-[13px] font-extrabold uppercase tracking-wide leading-none text-[#F4B41A]">
                    ORIGIN:{" "}
                    <span className="font-bold normal-case text-white">
                      Khairpur, Sindh – Pakistan.
                    </span>
                  </span>
                </div>
              </div>
              {/* <div className="flex lg:hidden items-center gap-3 pt-2">
                <div className="w-1/2">
                  <PictureCard
                    src="/q&c/map.jpeg"
                    alt="Pakistan map highlighting Sindh and Khairpur origin"
                    frameClass="h-24"
                  />
                </div>
                <div className="w-1/2">
                  <PictureCard
                    src="/q&c/Faiz Mahal Dates Sourcing  Origin  2.jpeg"
                    alt="Faiz Mahal historic palace, Khairpur, Sindh"
                    frameClass="h-24"
                  />
                </div>
              </div> */}
            </div>

            <div className="lg:col-span-3">
              <PictureCard
                src="/q&c/Faiz Mahal Dates Sourcing  Origin  2.jpeg"
                alt="Faiz Mahal historic palace, Khairpur, Sindh"
                tag="Heritage"
                caption="Faiz Mahal, Khairpur, Sindh"
                frameClass="h-[220px] sm:h-[245px]"
              />
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 04. HARVESTING & POST-HARVEST HANDLING */}
      <section className="w-full overflow-x-clip border-b border-[#EAE4D7] bg-[#FBF9F5] py-10 lg:py-12">
        <ScrollReveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-5 sm:gap-6 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <PictureCard
                src="/q&c/Harvesting  Post Harvest 2.jpeg"
                alt="Harvesting dates carefully in Pakistan"
                tag="Harvest"
                caption="Careful orchard picking"
                frameClass="aspect-[16/10] sm:aspect-[4/3] lg:aspect-auto lg:h-[195px]"
              />
            </div>

            <div className="min-w-0 space-y-4 lg:col-span-9">
              <div className="flex flex-col gap-4 xl:flex-row xl:items-center">
                <div className="space-y-2 xl:w-[40%]">
                  <div className="flex items-center gap-2.5">
                    <span className="h-[3px] w-8 shrink-0 rounded-full bg-[#D9A136]" />
                    <h2 className="font-sans text-[22px] font-extrabold leading-tight tracking-[-0.025em] text-[#0E4D1B] sm:text-[26px]">
                      Harvesting &amp;{" "}
                      <span className="text-[#8F3D19]">Post-Harvest Handling</span>
                    </h2>
                  </div>

                  <div className="inline-block rounded-full bg-gradient-to-r from-[#072E11] via-[#0E4D1B] to-[#175C23] px-4 py-1.5 shadow-2xs">
                    <p className="text-[12.5px] font-extrabold leading-tight text-white sm:text-[13.5px]">
                      Preserving Natural Quality from{" "}
                      <span className="text-[#F4B41A]">Harvest to Processing.</span>
                    </p>
                  </div>

                  <div className="border-l-[3px] border-[#0E4D1B] pl-3.5">
                    <p className="text-[12.5px] leading-[1.48] text-[#2B352E] sm:text-[13.5px]">
                      Careful harvesting and appropriate post-harvest handling play an
                      important role in preserving the natural quality, taste and
                      appearance of dates.
                    </p>
                  </div>
                </div>

                <div className="flex items-stretch justify-between gap-1.5 overflow-x-auto py-1 xl:w-[60%]">
                  {harvestingSteps.map((step, idx) => {
                    const Icon = step.icon;
                    return (
                      <div
                        key={step.label}
                        className="flex shrink-0 items-center gap-1.5 xl:flex-1 xl:shrink"
                      >
                        <div
                          className={`group flex h-full w-[112px] flex-col items-center justify-center rounded-2xl border border-[#EAE4D7] bg-white px-2 py-3 text-center shadow-[0_2px_6px_rgba(14,77,27,0.05)] xl:w-full ${cardAnim}`}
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
      <section className="w-full overflow-x-clip border-b border-[#EAE4D7] bg-white py-8 sm:py-10 lg:py-12">
        <ScrollReveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-5 sm:gap-6 lg:grid-cols-12">
            <div className="w-full min-w-0 lg:col-span-3">
              <PictureCard
                src="/q&c/Quality Control Inspection 2.jpeg"
                alt="Quality control inspection of dates"
                tag="QC Line"
                caption="Stage-wise sorting checks"
                frameClass="aspect-[16/10] sm:aspect-[4/3] lg:aspect-auto lg:h-[205px]"
              />
            </div>

            <div className="min-w-0 space-y-4 lg:col-span-9">
              <div className="flex flex-col gap-3 sm:gap-3.5 lg:flex-row lg:items-center lg:justify-between lg:gap-4">
                <div className="min-w-0 space-y-2">
                  <div className="flex items-center gap-2 sm:gap-2.5">
                    <span className="h-[3px] w-6 shrink-0 rounded-full bg-[#D9A136] sm:w-8" />
                    <h2 className="font-sans text-[20px] font-extrabold leading-tight tracking-[-0.025em] text-[#0E4D1B] sm:text-[28px]">
                      Quality Control &amp;{" "}
                      <span className="text-[#8F3D19]">Inspection</span>
                    </h2>
                  </div>

                  <div className="inline-flex max-w-full rounded-full bg-gradient-to-r from-[#072E11] via-[#0E4D1B] to-[#175C23] px-3.5 py-1.5 shadow-2xs sm:px-4">
                    <p className="text-[12px] font-extrabold leading-snug text-white sm:text-[14.5px]">
                      Careful Inspection at{" "}
                      <span className="text-[#F4B41A]">Every Stage.</span>
                    </p>
                  </div>
                </div>

                <div className="max-w-full border-l-[3px] border-[#0E4D1B] pl-3 sm:max-w-md sm:pl-3.5">
                  <p className="text-[12.5px] leading-[1.52] text-[#2B352E] sm:text-[13.5px] sm:leading-[1.48]">
                    Our quality control approach focuses on product selection, grading,
                    cleaning, inspection and final packaging checks to support
                    consistent product quality.
                  </p>
                </div>
              </div>

              {/* Mobile: 2-col wrapped flow with step connectors; Tablet/Desktop: horizontal stepper */}
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:flex lg:items-stretch lg:justify-between lg:gap-1.5 lg:overflow-x-auto lg:pb-1 lg:pt-0.5">
                {qcStages.map((stage, idx) => (
                  <div
                    key={stage.step}
                    className="flex min-w-0 flex-col items-center gap-2 lg:flex-1 lg:flex-row lg:gap-1.5"
                  >
                    <div
                      className={`group flex h-full w-full flex-col justify-between rounded-2xl border border-[#EAE4D7] bg-[#FAF6EE] p-3.5 shadow-[0_2px_6px_rgba(14,77,27,0.05)] sm:p-3 ${cardAnim}`}
                    >
                      <div className="flex items-start gap-2.5 lg:gap-2">
                        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0E4D1B] text-[11px] font-extrabold text-[#F4B41A] transition-transform duration-300 group-hover:scale-110">
                          {stage.step}
                        </span>
                        <h3 className="text-[12.5px] font-extrabold leading-snug text-[#111814] lg:text-[12px] lg:leading-tight">
                          {stage.title}
                        </h3>
                      </div>
                      <p className="mt-2 text-[11.5px] leading-[1.45] text-[#2B352E] lg:text-[11px] lg:leading-[1.35]">
                        {stage.desc}
                      </p>
                    </div>
                    {idx < qcStages.length - 1 && (
                      <ArrowRight className="h-4 w-4 shrink-0 rotate-90 text-[#8F3D19] sm:hidden lg:rotate-0" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 06. DATE GRADES & CLASSIFICATION */}
      <section className="w-full overflow-x-clip border-b border-[#EAE4D7] bg-[#FBF9F5] py-10 lg:py-12 font-sans">
        <ScrollReveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-stretch lg:gap-8">
            {/* Left Column: Heading + 4 Grade Cards */}
            <div className="flex flex-1 flex-col justify-between space-y-4">
              <div className="space-y-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="h-[3px] w-8 rounded-full bg-[#D9A136]" />
                  <h2 className="font-sans text-[24px] sm:text-[30px] font-extrabold leading-tight tracking-[-0.025em] text-[#0E4D1B]">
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
                  <p className="text-[12.5px] sm:text-[13.5px] leading-[1.5] text-[#2B352E]">
                    Indus Dates offers different Aseel Dates grades to accommodate
                    varying product requirements, moisture levels, sizing, and
                    international market preferences.
                  </p>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-end pt-1">
                <div className="mb-4 flex items-center gap-3">
                  <span className="h-[1.5px] flex-1 bg-[#EAE4D7]" />
                  <span className="inline-block rounded-full bg-[#0E4D1B] px-4 py-1 text-[11px] font-extrabold uppercase tracking-wide text-white">
                    Available Date Grades
                  </span>
                  <span className="h-[1.5px] flex-1 bg-[#EAE4D7]" />
                </div>

                <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
                  {dateGrades.map((grade) => (
                    <div
                      key={grade.badge}
                      className={`group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#EAE4D7] bg-white p-2 shadow-[0_4px_12px_rgba(10,41,18,0.04)] ${cardAnim}`}
                    >
                      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#FAF6EE]">
                        <Image
                          src={grade.image}
                          alt={`Aseel Dates - ${grade.name}`}
                          fill
                          unoptimized
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 18vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="px-1.5 py-2.5 text-center">
                        <h3 className="text-[13px] font-extrabold text-[#0E4D1B]">
                          {grade.name}
                        </h3>
                        <p className="mt-1 min-h-[32px] text-[11px] leading-tight text-[#2B352E]">
                          {grade.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Compact Product Options + Custom Sizing CTA */}
            <div className="flex w-full shrink-0 flex-col justify-between gap-3.5 lg:w-[280px]">
              <div
                className={`flex flex-1 flex-col justify-between rounded-2xl border border-[#EAE4D7] bg-white p-3.5 shadow-sm ${cardAnim}`}
              >
                <div>
                  <div className="mx-auto w-fit rounded-full bg-[#0E4D1B] px-4 py-1 text-[10.5px] font-extrabold uppercase tracking-wide text-white">
                    Available Product Options
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2.5 lg:grid-cols-1">
                    <div className="group flex flex-col items-center justify-center rounded-xl border border-[#EAE4D7] bg-[#FAF6EE] p-2 text-center transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#D9A136]">
                      <div className="relative h-20 w-full overflow-hidden rounded-lg border border-[#EAE4D7] bg-white">
                        <Image
                          src="/q&c/pitted.jpeg"
                          alt="Pitted Dates with seeds removed"
                          fill
                          sizes="(max-width: 1024px) 45vw, 260px"
                          className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <span className="mt-1.5 text-[12px] font-extrabold text-[#0E4D1B]">
                        Pitted Dates
                      </span>
                      <span className="text-[10px] text-[#2B352E]">
                        Seeds Removed
                      </span>
                    </div>

                    <div className="group flex flex-col items-center justify-center rounded-xl border border-[#EAE4D7] bg-[#FAF6EE] p-2 text-center transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#D9A136]">
                      <div className="relative h-20 w-full overflow-hidden rounded-lg border border-[#EAE4D7] bg-white">
                        <Image
                          src="/q&c/un-pitted.jpeg"
                          alt="Unpitted Dates with natural seeds"
                          fill
                          sizes="(max-width: 1024px) 45vw, 260px"
                          className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <span className="mt-1.5 text-[12px] font-extrabold text-[#0E4D1B]">
                        Unpitted Dates
                      </span>
                      <span className="text-[10px] text-[#2B352E]">
                        With Natural Seeds
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex items-start gap-2 rounded-xl border border-[#EAE4D7] bg-[#FAF6EE] p-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8F3D19]" />
                  <p className="text-[10.5px] font-semibold leading-[1.35] text-[#2B352E]">
                    Final grading and acceptance criteria are strictly subject to
                    agreed product specifications and buyer requirements.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-[#D9A136]/40 bg-gradient-to-b from-[#072E11] to-[#0E4D1B] p-3.5 text-white shadow-xs">
                <h4 className="font-sans text-[14px] font-extrabold text-[#F4B41A]">
                  Need Custom Sizing?
                </h4>
                <p className="mt-1 text-[11px] leading-normal text-[#E5EFE7]">
                  Contact our export desk for custom sorting, grading, and private
                  label bulk container packing.
                </p>
                <Link
                  href="/contact-us#quote-form"
                  className="mt-2.5 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#F4B41A] py-1.5 text-[11px] font-extrabold text-[#072E11] transition hover:brightness-105"
                >
                  <span>Request Grade Specs</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 07. FOOD SAFETY & HYGIENE STANDARDS */}
      <section className="w-full overflow-x-clip border-b border-[#EAE4D7] bg-white py-10 lg:py-12">
        <ScrollReveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <PictureCard
                src="/q&c/Food Safety  Hygiene Standards.jpeg"
                alt="Hygienic dates processing facility"
                tag="Food Safety"
                caption="Sanitized processing line"
                frameClass="h-[195px]"
              />
            </div>

            <div className="lg:col-span-9 flex flex-col xl:flex-row xl:items-center gap-5">
              <div className="xl:w-[42%] space-y-2">
                <div className="flex items-center gap-2.5">
                  <span className="h-[3px] w-8 rounded-full bg-[#D9A136]" />
                  <h2 className="font-sans text-[22px] sm:text-[28px] font-extrabold leading-tight tracking-[-0.025em] text-[#0E4D1B]">
                    Food Safety &amp;{" "}
                    <span className="text-[#8F3D19]">Hygiene Standards</span>
                  </h2>
                </div>

                <div className="inline-block rounded-full bg-gradient-to-r from-[#072E11] via-[#0E4D1B] to-[#175C23] px-4 py-1.5 shadow-2xs">
                  <p className="text-[13px] sm:text-[14.5px] font-extrabold text-white leading-tight">
                    Maintaining Clean and{" "}
                    <span className="text-[#F4B41A]">
                      Hygienic Product Handling.
                    </span>
                  </p>
                </div>

                <div className="border-l-[3px] border-[#0E4D1B] pl-3.5">
                  <p className="text-[12.5px] sm:text-[13.5px] leading-[1.48] text-[#2B352E]">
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
                      <p className="mt-1 text-[11px] leading-[1.35] text-[#2B352E]">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 08. EXPORT-READY PACKAGING & STORAGE */}
      <section className="w-full overflow-x-clip border-b border-[#EAE4D7] bg-[#FBF9F5] py-10 lg:py-12">
        <ScrollReveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Left Column: Picture Card + Balanced CTA Button */}
            <div className="flex flex-col justify-between gap-3.5 lg:col-span-3">
              <PictureCard
                src="/q&c/Export Ready Packaging  Storage.jpeg"
                alt="Indus Dates export cartons and pouches"
                tag="Export Packs"
                caption="FCL cartons & moisture liners"
                frameClass="h-[235px]"
              />

              <Link
                href="/contact-us#quote-form"
                className="group/btn inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#F4B41A]/35 bg-[#0E4D1B] px-4 py-3 text-[11.5px] font-extrabold uppercase tracking-[0.05em] text-white shadow-[0_6px_16px_rgba(14,77,27,0.16)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0A3A14] hover:shadow-[0_10px_22px_rgba(14,77,27,0.24)] active:scale-[0.98]"
              >
                <span>Request Packaging Quote</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#F4B41A] transition-transform duration-200 group-hover/btn:translate-x-1" />
              </Link>
            </div>

            {/* Right Column: Heading + 3 Equal Feature Cards */}
            <div className="flex flex-col justify-between space-y-4 lg:col-span-9">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <span className="h-[3px] w-8 rounded-full bg-[#D9A136]" />
                  <h2 className="font-sans text-[22px] sm:text-[28px] font-extrabold leading-tight tracking-[-0.025em] text-[#0E4D1B]">
                    Export-Ready Packaging &amp;{" "}
                    <span className="text-[#8F3D19]">Storage</span>
                  </h2>
                </div>

                <div className="inline-block rounded-full bg-gradient-to-r from-[#072E11] via-[#0E4D1B] to-[#175C23] px-4 py-1.5 shadow-2xs">
                  <p className="text-[13px] sm:text-[14.5px] font-extrabold leading-tight text-white">
                    Protecting Product Quality from{" "}
                    <span className="text-[#F4B41A]">Packing to Delivery.</span>
                  </p>
                </div>

                <div className="max-w-2xl border-l-[3px] border-[#0E4D1B] pl-3.5">
                  <p className="text-[12.5px] sm:text-[13.5px] leading-[1.48] text-[#2B352E]">
                    We focus on suitable packaging and storage solutions to protect
                    dates during handling, transportation and international shipment.
                  </p>
                </div>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-3">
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
      <section className="w-full overflow-x-clip border-b border-[#EAE4D7] bg-white py-10 lg:py-12">
        <ScrollReveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <PictureCard
                src="/q&c/OEM 1.jpeg"
                alt="Your brand private label dates packaging"
                tag="OEM / ODM"
                caption="Custom retail & bulk packs"
                frameClass="h-[215px]"
              />
            </div>

            <div className="lg:col-span-9 grid xl:grid-cols-12 gap-5 items-center">
              <div className="xl:col-span-5 space-y-2">
                <div className="flex items-center gap-2.5">
                  <span className="h-[3px] w-8 rounded-full bg-[#D9A136]" />
                  <h2 className="font-sans text-[22px] sm:text-[28px] font-extrabold leading-tight tracking-[-0.025em] text-[#0E4D1B]">
                    OEM &amp; Private Label{" "}
                    <span className="text-[#8F3D19]">Solutions</span>
                  </h2>
                </div>

                <div className="inline-block rounded-full bg-gradient-to-r from-[#072E11] via-[#0E4D1B] to-[#175C23] px-4 py-1.5 shadow-2xs">
                  <p className="text-[13px] sm:text-[14.5px] font-extrabold text-white leading-tight">
                    Your Brand,{" "}
                    <span className="text-[#F4B41A]">
                      Our Premium Pakistani Dates.
                    </span>
                  </p>
                </div>

                <div className="border-l-[3px] border-[#0E4D1B] pl-3.5">
                  <p className="text-[12.5px] sm:text-[13.5px] leading-[1.48] text-[#2B352E]">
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

                  <div className="mt-3 grid sm:grid-cols-2 gap-x-5 gap-y-2 sm:divide-x sm:divide-[#EAE4D7]">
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
        </ScrollReveal>
      </section>

      {/* 10. CERTIFICATIONS & LAB REPORTS */}
      <section
        id="certifications"
        className="w-full overflow-x-clip border-b border-[#EAE4D7] bg-[#FBF9F5] py-10 lg:py-12"
      >
        <ScrollReveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-6 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <PictureCard
                src="/q&c/Our Quality  Commitment.jpeg"
                alt="Laboratory microscope inspection for quality verification"
                tag="Lab Verified"
                caption="Independent quality testing"
                frameClass="h-[225px]"
              />
            </div>

            <div className="lg:col-span-9">
              <div className="text-center lg:text-left">
                <div className="inline-flex items-center justify-center lg:justify-start gap-2.5">
                  <span className="h-[3px] w-8 rounded-full bg-[#D9A136]" />
                  <h2 className="font-sans text-[24px] sm:text-[32px] font-extrabold leading-tight tracking-[-0.025em] text-[#0E4D1B]">
                    Certifications &amp;{" "}
                    <span className="text-[#8F3D19]">Lab Reports</span>
                  </h2>
                </div>

                <div className="mt-2 flex items-center justify-center lg:justify-start gap-3">
                  <span className="inline-block rounded-full bg-gradient-to-r from-[#072E11] via-[#0E4D1B] to-[#175C23] px-5 py-1.5 text-[11px] sm:text-[12.5px] font-extrabold tracking-wide text-white uppercase shadow-2xs">
                    OFFICIAL CERTIFICATES &amp; LAB REPORTS
                  </span>
                </div>
              </div>

              <div className="mt-5 grid xl:grid-cols-12 gap-5 items-center">
                <div className="xl:col-span-3 space-y-2">
                  <h3 className="font-sans text-[19px] font-extrabold leading-tight text-[#0E4D1B]">
                    Verified Certificates &amp;{" "}
                    <span className="block text-[#8F3D19]">Lab Documents</span>
                  </h3>
                  <div className="border-l-[3px] border-[#0E4D1B] pl-3">
                    <p className="text-[12.5px] sm:text-[13px] leading-[1.48] text-[#2B352E]">
                      Click any certificate to open the full original document.
                      Each card displays the issued certificate or laboratory test
                      report for verification.
                    </p>
                  </div>
                </div>

                <div className="xl:col-span-9 grid sm:grid-cols-3 gap-3.5">
                  {certificates.map((cert) => (
                    <button
                      key={cert.id}
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className={`group flex items-center gap-3 rounded-2xl border border-[#EAE4D7] bg-white p-2.5 text-left shadow-[0_6px_18px_rgba(16,42,23,0.06)] cursor-pointer ${cardAnim}`}
                    >
                      <div className="relative h-32 w-24 shrink-0 overflow-hidden rounded-lg border border-[#EAE4D7] bg-[#FAF6EE] shadow-2xs">
                        <Image
                          src={cert.previewImage}
                          alt={cert.title}
                          fill
                          unoptimized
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
                        <p className="mt-1 text-[10.5px] leading-snug text-[#2B352E]">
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
                  <span className="h-5 w-[1.5px] bg-[#EAE4D7] shrink-0" />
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
        className="w-full border-b-[8px] border-[#0E4D1B] overflow-x-clip bg-[#FBF9F5] py-8 lg:py-10 font-sans"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="group/banner relative overflow-hidden rounded-2xl border border-[#1E4725] bg-[#072E11] text-white shadow-[0_12px_28px_rgba(7,46,17,0.18)] transition-shadow duration-300 hover:shadow-[0_18px_36px_rgba(7,46,17,0.25)] sm:rounded-3xl">
              <div className="pointer-events-none hidden h-full w-[58%] select-none lg:block lg:w-[60%] xl:w-[62%] lg:absolute lg:top-0 lg:right-0">
                <Image
                  src="/cta-banner.jpg"
                  alt="International cargo ship and port cranes for Pakistani dates export"
                  fill
                  unoptimized
                  sizes="(max-width: 1279px) 60vw, 62vw"
                  className="object-cover object-[85%_center] transition-transform duration-700 ease-out group-hover/banner:scale-[1.03]"
                />
              </div>

              <div className="pointer-events-none absolute inset-0 block h-full w-full scale-105 select-none opacity-25 lg:hidden">
                <Image
                  src="/cta-mobile.jpg"
                  alt="International cargo ship and port cranes for Pakistani dates export"
                  fill
                  unoptimized
                  sizes="100vw"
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

                    <div className="hidden h-24 w-[1px] shrink-0 bg-white/25 lg:block" />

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

                  <div className="mt-3 w-fit max-w-full rounded-lg border border-white/20 bg-[#06280E]/85 px-2.5 py-1.5 backdrop-blur-[2px] transition-colors duration-200 group-hover/banner:border-white/30">
                    <div className="grid grid-cols-2 gap-x-3 gap-y-2 sm:flex sm:flex-wrap sm:items-center sm:gap-0 sm:divide-x sm:divide-white/20">
                      {[
                        { label: "Food Safety", icon: ShieldCheck },
                        { label: "Hygiene Standards", icon: Sparkles },
                        { label: "Regulatory Compliance", icon: FileCheck2 },
                        { label: "Quality Control", icon: ClipboardCheck },
                      ].map((item, idx) => {
                        const Icon = item.icon;
                        return (
                          <div
                            key={item.label}
                            className={`group/item flex items-center gap-1.5 text-left ${idx === 0
                                ? "sm:pr-2.5"
                                : idx === 3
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
                <p className="text-xs text-[#2B352E]">{selectedCert.issuer}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close document preview"
                className="rounded-full border border-[#EAE4D7] p-2 text-[#111814] hover:bg-[#FAF6EE] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative mt-4 h-72 w-full overflow-hidden rounded-xl border border-[#EAE4D7] bg-[#FAF6EE]">
              <Image
                src={selectedCert.previewImage}
                alt={selectedCert.title}
                fill
                unoptimized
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
                className="rounded-xl border border-[#EAE4D7] px-4 py-2 text-sm font-bold text-[#111814] hover:bg-[#FAF6EE] cursor-pointer"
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