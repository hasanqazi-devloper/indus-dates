"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Mail,
  Phone,
  MessageCircle,
  Handshake,
  PackageCheck,
  Building2,
  MapPin,
  Clock,
  ExternalLink,
  ArrowRight,
  ShieldCheck,
  RefreshCw,
  Send,
  FileText,
  Globe,
  Package,
  Ship,
  Container,
  CreditCard,
  User,
  Award,
  CheckCircle2,
  Coins,
  CalendarCheck,
  Lock,
  Printer,
  Briefcase,
  ChevronDown,
  Hash,
} from "lucide-react";

const HERO_TRUST_BAR = [
  { icon: Clock, title: "Fast Quotation", sub: "Within 1 Business Day" },
  { icon: Ship, title: "Bulk Export Supply", sub: "Container & FCL Orders" },
  { icon: Coins, title: "Wholesale Pricing", sub: "Direct Origin Rates" },
  { icon: Award, title: "Export-Grade Quality", sub: "4 Commercial Grades" },
  { icon: PackageCheck, title: "Private Label", sub: "Custom OEM Packaging" },
  { icon: Globe, title: "Global Distribution", sub: "Top 50+ Countries" },
];

const BUSINESS_TYPES = [
  "Importer",
  "Wholesaler",
  "Distributor",
  "Retailer",
  "Manufacturer",
  "Food Processor",
  "Other",
];

const COUNTRIES = [
  "Afghanistan",
  "Australia",
  "Austria",
  "Bangladesh",
  "Belgium",
  "Bulgaria",
  "Canada",
  "Chile",
  "China",
  "Colombia",
  "Czech Republic",
  "Denmark",
  "Fiji",
  "Finland",
  "France",
  "Germany",
  "Greece",
  "Hong Kong",
  "Indonesia",
  "Italy",
  "Japan",
  "Kazakhstan",
  "Kenya",
  "Kuwait",
  "Kyrgyzstan",
  "Latvia",
  "Lithuania",
  "Malaysia",
  "Maldives",
  "Malta",
  "Mozambique",
  "Nepal",
  "Netherlands",
  "New Zealand",
  "Norway",
  "Oman",
  "Peru",
  "Philippines",
  "Poland",
  "Portugal",
  "Qatar",
  "Saudi Arabia",
  "Singapore",
  "Slovenia",
  "South Africa",
  "South Korea",
  "Spain",
  "Sri Lanka",
  "Sweden",
  "Tajikistan",
  "Tanzania",
  "Thailand",
  "Turkey",
  "Ukraine",
  "United Arab Emirates",
  "United Kingdom",
  "United States",
  "Uzbekistan",
  "Others",
];

const PRODUCT_OPTIONS = [
  "Fresh Dates",
  "Pakistani Aseel Dates",
  "Begum Jungi Dates",
  "Turbat Mix Dates",
  "Organic Dates",
  "Saudi Dates",
  "Iranian Dates",
  "Brown Dried Chuhara",
  "Yellow Dried Chuhara",
  "Date Paste",
  "Chopped / Diced Dates",
  "Date Sliced",
  "Date Powder",
  "Date Syrup",
  "Center Cut Dates",
  "Other / Multiple Products",
];

const DATE_GRADES = [
  "Premium Grade",
  "Aseel Select Grade – Pitted / Un-Pitted",
  "Aseel GAQ Grade – Pitted / Un-Pitted",
  "Aseel FAQ Grade – Pitted / Un-Pitted",
  "Aseel Industrial Grade",
  "Other / Not Sure",
];

const ESTIMATED_QUANTITIES = [
  "MT (Metric Tons)",
  "20ft Container",
  "40ft Container",
  "40ft High Cube Container",
];

const PACKING_OPTIONS = [
  "500g Box",
  "1kg Stand-up Pouch",
  "5kg Carton",
  "10kg Carton",
  "12.5kg Carton",
  "20kg Carton",
  "25kg PP Bag",
  "50kg PP Bag",
  "Custom Packaging",
];

const INCOTERMS = ["EXW", "FOB", "CFR", "CIF", "DDP", "Others"];

const PAYMENT_TERMS = [
  "50% Advance T/T + 50% CAD / D/P",
  "100% Advance T/T",
  "100% L/C at Sight",
  "CAD (Cash Against Documents)",
  "D/P (Documents Against Payment)",
  "Open Account",
  "Other / To Be Discussed",
];

function generateCaptcha() {
  return String(Math.floor(10000 + Math.random() * 90000));
}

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

export default function ContactUsPage() {
  const touch = useScrollReveal();
  const quote = useScrollReveal();
  const office = useScrollReveal();
  const cta = useScrollReveal();

  const [captchaCode, setCaptchaCode] = useState("84732");
  const [captchaInput, setCaptchaInput] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "submitted">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    businessType: "",
    businessAddress: "",
    city: "",
    zipCode: "",
    country: "",
    email: "",
    phoneWhatsapp: "",
    productOfInterest: "",
    dateGrade: "",
    estimatedQuantity: "",
    packingRequired: "",
    preferredPort: "",
    preferredIncoterm: "",
    paymentTerms: "",
    message: "",
  });

  const handleRefreshCaptcha = () => {
    setCaptchaCode(generateCaptcha());
    setCaptchaInput("");
    if (status === "error") setStatus("idle");
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (captchaInput.trim() !== captchaCode) {
      setStatus("error");
      setErrorMsg(
        "Captcha code does not match. Please enter the 5-digit verification code."
      );
      return;
    }

    setStatus("submitted");
    setErrorMsg("");
  };

  const inputClass =
    "w-full rounded-full border border-[#EAE4D7] bg-[#FAFBF9] px-4 py-2 text-[12.5px] text-[#141C17] outline-none transition focus:border-[#0E4D1B] focus:bg-white";
  const selectClass =
    "w-full appearance-none rounded-full border border-[#EAE4D7] bg-[#FAFBF9] px-4 py-2 pr-9 text-[12.5px] text-[#141C17] outline-none transition focus:border-[#0E4D1B] focus:bg-white";

  return (
    <main className="w-full overflow-x-clip bg-[#FBF9F5] font-sans text-[#141C17]">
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

      {/* 1. Hero Banner */}
      <section className="relative w-full overflow-x-clip bg-[#FBF9F5] pb-6 lg:pb-7 font-sans">
        {/* Mobile Layout (< lg) */}
        <div className="block w-full lg:hidden">
          <div className="relative h-[215px] w-full overflow-hidden bg-[#072E11] sm:h-[250px]">
            <Image
              src="/hero1.jpeg"
              alt="Indus Dates container export and fresh Pakistani dates"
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

          <div className="relative z-20 mx-auto w-full max-w-xl px-4 pt-2 text-center">
            <div className="inline-flex items-center justify-center gap-2">
              <span className="h-[2px] w-4 bg-[#E6A03C]" />
              <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#111814]">
                CONTACT US
              </span>
              <span className="h-[2px] w-4 bg-[#E6A03C]" />
            </div>

            <p className="mt-1.5 font-serif text-[27px] font-bold leading-[1.1] tracking-[-0.025em] sm:text-[31px]">
              <span className="block text-[#114E1D]">Your Next Shipment</span>
              <span className="block text-[#8F3D19]">Starts Here</span>
            </p>

            <div className="mt-2 inline-block rounded-full bg-[#7A3B12] px-3.5 py-1 text-[10.5px] font-bold tracking-[0.01em] text-[#F4B41A] shadow-2xs sm:text-[11px]">
              Ready to Make Indus Dates Your Next Trusted Supplier?
            </div>

            <p className="mt-2 text-[12.5px] leading-[1.48] text-[#1C2620] sm:text-[13px]">
              From premium Pakistani Aseel Dates to full-container export orders,
              let&apos;s discuss your requirements and turn your next sourcing
              opportunity into a successful business partnership.
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
              <a
                href="#quote-form"
                className="group/btn inline-flex items-center gap-1.5 rounded-md bg-gradient-to-b from-[#176124] to-[#0E4619] px-4 py-2 text-xs font-bold text-white shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-md active:scale-[0.98]"
              >
                <span>Request a Quote</span>
                <ArrowRight className="h-3.5 w-3.5 text-white transition-transform duration-200 group-hover/btn:translate-x-1" />
              </a>
              <a
                href="https://wa.me/923001276620"
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex items-center gap-1.5 rounded-md border border-[#7A3B12]/60 bg-white/95 px-3.5 py-2 text-xs font-bold text-[#7A3B12] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7A3B12] hover:bg-white hover:shadow-sm active:scale-[0.98]"
              >
                <span>WhatsApp Export Desk</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#7A3B12] transition-transform duration-200 group-hover/btn:translate-x-1" />
              </a>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-xl border border-[#EAE4D7] bg-white p-3 text-left shadow-2xs">
              {HERO_TRUST_BAR.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="group/mob flex items-center gap-2.5 rounded-lg border border-[#F1ECE2] bg-[#FCFBF8] px-2.5 py-2 transition-colors duration-200 hover:border-[#D9A136]/60"
                  >
                    <Icon
                      strokeWidth={1.9}
                      className="h-5 w-5 shrink-0 text-[#175C23] transition-transform duration-200 group-hover/mob:scale-110"
                    />
                    <div className="min-w-0 leading-tight">
                      <p className="text-[11.5px] font-extrabold text-[#111814]">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-[10.5px] font-medium text-[#637067]">
                        {item.sub}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Desktop Layout (>= lg) */}
        <div className="hidden overflow-x-clip lg:block">
          <div className="relative min-h-[320px] w-full overflow-hidden border-b border-[#1E4725] bg-[#072E11] xl:min-h-[340px]">
            <Image
              src="/hero1.jpeg"
              alt="Indus Dates container export and fresh Pakistani dates"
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
              <div className="about-visible max-w-[490px] space-y-2">
                <div className="flex items-center gap-2">
                  <span className="h-[2px] w-5 bg-[#E6A03C]" />
                  <span className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#F4B41A]">
                    CONTACT US
                  </span>
                </div>

                <h1 className="font-serif text-[42px] font-bold leading-[1.08] tracking-[-0.025em] xl:text-[46px]">
                  <span className="block text-white">Your Next Shipment</span>
                  <span className="block text-[#F4B41A]">Starts Here</span>
                </h1>

                <div className="inline-block rounded-full border border-[#F4B41A]/35 bg-[#7A3B12] px-3.5 py-1 text-[11px] font-bold tracking-[0.01em] text-[#F4B41A] shadow-2xs">
                  Ready to Make Indus Dates Your Next Trusted Supplier?
                </div>

                <p className="text-[13px] leading-[1.48] text-[#E5EFE7]">
                  From premium Pakistani Aseel Dates to full-container export orders,
                  let&apos;s discuss your requirements and turn your next sourcing
                  opportunity into a successful business partnership.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="#quote-form"
                    className="group/btn inline-flex items-center gap-1.5 rounded-md border border-[#F4B41A]/40 bg-gradient-to-b from-[#1E7A2F] to-[#114E1D] px-4 py-2 text-xs font-bold text-white shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-md active:scale-[0.98]"
                  >
                    <span>Request a Quote</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#F4B41A] transition-transform duration-200 group-hover/btn:translate-x-1" />
                  </a>
                  <a
                    href="https://wa.me/923001276620"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/btn inline-flex items-center gap-1.5 rounded-md border border-white/50 bg-white/95 px-3.5 py-2 text-xs font-bold text-[#7A3B12] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F4B41A] hover:bg-white hover:shadow-sm active:scale-[0.98]"
                  >
                    <span>WhatsApp Export Desk</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#7A3B12] transition-transform duration-200 group-hover/btn:translate-x-1" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-20 mx-auto -mt-7 max-w-7xl px-8">
            <div className="grid grid-cols-3 xl:grid-cols-6 divide-y xl:divide-y-0 xl:divide-x divide-[#EAE4D7] rounded-xl border border-[#EAE4D7] bg-white px-2 py-3 shadow-[0_4px_16px_rgba(10,41,18,0.05)] transition-shadow duration-300 hover:shadow-[0_10px_24px_rgba(10,41,18,0.08)]">
              {HERO_TRUST_BAR.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="group/desk flex items-center gap-2 px-2.5 py-1 transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <Icon
                      strokeWidth={1.9}
                      className="h-6 w-6 shrink-0 text-[#175C23] transition-transform duration-200 group-hover/desk:scale-110 group-hover/desk:text-[#8F3D19] xl:h-7 xl:w-7"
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

      {/* 2. GET IN TOUCH */}
      <section
        ref={touch.ref}
        className="w-full border-b border-[#EAE4D7] bg-[#FAF6EE] py-6 sm:py-8"
      >
        <div
          className={`${touch.visible ? "about-visible" : "about-hidden"} mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`}
        >
          <div className="flex items-center justify-center gap-4">
            <span className="h-[3px] w-14 rounded-l-full bg-[#0E4D1B]" />
            <h2 className="font-sans text-[26px] font-extrabold tracking-[-0.025em] sm:text-[34px] lg:text-[38px]">
              <span className="text-[#0E4D1B]">Get in </span>
              <span className="text-[#8F3D19]">Touch</span>
            </h2>
            <span className="h-[3px] w-14 rounded-r-full bg-[#D9A136]" />
          </div>
          <p className="mt-1.5 text-center text-[13px] font-medium text-[#2B352E] sm:text-[14.5px]">
            We&apos;re here to help with your wholesale and export inquiries.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
            <a
              href="mailto:inquiry@indusdates.com"
              style={{ animationDelay: touch.visible ? "70ms" : "0ms" }}
              className={`${touch.visible ? "about-visible" : "about-hidden"} group relative flex items-center gap-3 overflow-hidden rounded-2xl border border-[#EAE4D7] bg-white p-3.5 shadow-[0_6px_18px_rgba(16,42,23,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D9A136] hover:shadow-[0_14px_26px_rgba(14,77,27,0.11)]`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] origin-left scale-x-0 bg-gradient-to-r from-[#0E4D1B] via-[#D9A136] to-[#8F3D19] transition-transform duration-300 group-hover:scale-x-100"
              />
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0E4D1B] text-white">
                <Mail className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <h3 className="text-[14.5px] font-extrabold text-[#111814]">
                  Email Us
                </h3>
                <p className="truncate text-[11.5px] font-medium text-[#4A554E]">
                  inquiry@indusdates.com
                </p>
              </div>
            </a>

            <a
              href="tel:+923001276620"
              style={{ animationDelay: touch.visible ? "140ms" : "0ms" }}
              className={`${touch.visible ? "about-visible" : "about-hidden"} group relative flex items-center gap-3 overflow-hidden rounded-2xl border border-[#EAE4D7] bg-white p-3.5 shadow-[0_6px_18px_rgba(16,42,23,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D9A136] hover:shadow-[0_14px_26px_rgba(14,77,27,0.11)]`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] origin-left scale-x-0 bg-gradient-to-r from-[#0E4D1B] via-[#D9A136] to-[#8F3D19] transition-transform duration-300 group-hover:scale-x-100"
              />
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0E4D1B] text-white">
                <Phone className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <h3 className="text-[14.5px] font-extrabold text-[#111814]">
                  Call Us
                </h3>
                <p className="text-[11.5px] font-medium text-[#4A554E]">
                  +92 300 1276620
                </p>
              </div>
            </a>

            <a
              href="https://wa.me/923001276620"
              target="_blank"
              rel="noopener noreferrer"
              style={{ animationDelay: touch.visible ? "210ms" : "0ms" }}
              className={`${touch.visible ? "about-visible" : "about-hidden"} group relative flex items-center gap-3 overflow-hidden rounded-2xl border border-[#EAE4D7] bg-white p-3.5 shadow-[0_6px_18px_rgba(16,42,23,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D9A136] hover:shadow-[0_14px_26px_rgba(14,77,27,0.11)]`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] origin-left scale-x-0 bg-gradient-to-r from-[#0E4D1B] via-[#D9A136] to-[#8F3D19] transition-transform duration-300 group-hover:scale-x-100"
              />
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1DA851] text-white">
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="h-5 w-5 fill-current"
                >
                  <path d="M20.52 3.48A11.82 11.82 0 0 0 12.07 0C5.5 0 .16 5.34.16 11.91c0 2.1.55 4.15 1.6 5.96L0 24l6.3-1.65a11.88 11.88 0 0 0 5.77 1.47h.01c6.57 0 11.91-5.34 11.91-11.91 0-3.18-1.24-6.17-3.47-8.43ZM12.08 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.64-.24-.37a9.84 9.84 0 0 1-1.51-5.25c0-5.44 4.43-9.87 9.88-9.87 2.64 0 5.12 1.03 6.98 2.9a9.81 9.81 0 0 1 2.89 6.98c0 5.44-4.43 9.86-9.87 9.86Zm5.41-7.39c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.5s1.07 2.9 1.22 3.1c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.89.12.58-.09 1.76-.72 2.01-1.41.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
                </svg>
              </span>
              <div className="min-w-0">
                <h3 className="text-[14.5px] font-extrabold text-[#111814]">
                  WhatsApp
                </h3>
                <p className="text-[11.5px] font-medium text-[#4A554E]">
                  +92 300 1276620
                </p>
              </div>
            </a>

            <div
              style={{ animationDelay: touch.visible ? "280ms" : "0ms" }}
              className={`${touch.visible ? "about-visible" : "about-hidden"} group relative flex items-center gap-3 overflow-hidden rounded-2xl border border-[#EAE4D7] bg-white p-3.5 shadow-[0_6px_18px_rgba(16,42,23,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D9A136] hover:shadow-[0_14px_26px_rgba(14,77,27,0.11)]`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] origin-left scale-x-0 bg-gradient-to-r from-[#0E4D1B] via-[#D9A136] to-[#8F3D19] transition-transform duration-300 group-hover:scale-x-100"
              />
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0E4D1B] text-white">
                <Handshake className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <h3 className="text-[14.5px] font-extrabold text-[#111814]">
                  Business Inquiries
                </h3>
                <p className="text-[11.5px] font-medium leading-snug text-[#4A554E]">
                  We welcome importers, wholesalers and distributors worldwide.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#EAE4D7] bg-white px-4 py-2.5 text-[12px] font-medium text-[#243028]">
            <div className="flex flex-wrap items-center gap-4">
              <span>
                PK:{" "}
                <a
                  href="tel:+923001276620"
                  className="font-semibold text-[#0E4D1B] hover:underline"
                >
                  +92 300 1276620
                </a>
              </span>
              <span>
                USA:{" "}
                <a
                  href="tel:+15126786123"
                  className="font-semibold text-[#0E4D1B] hover:underline"
                >
                  +1 512 678 6123
                </a>
              </span>
              <span className="inline-flex items-center gap-1">
                <Printer className="h-3.5 w-3.5 text-[#0E4D1B]" /> Fax: +1 737
                727 4774
              </span>
            </div>
            <span className="text-[11.5px] text-[#536057]">
              Mon – Sat, 9:00 AM – 6:00 PM (PKT)
            </span>
          </div>
        </div>
      </section>

      {/* 3. REQUEST A QUOTE */}
      <section
        id="quote-form"
        ref={quote.ref}
        className="w-full border-b border-[#EAE4D7] bg-[#FBF9F5] py-9 sm:py-12"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Left Framed Photo Card */}
            <div
              className={`${quote.visible ? "about-visible-left" : "about-hidden-left"} lg:col-span-5`}
            >
              <div className="group relative h-full min-h-[300px] overflow-hidden rounded-3xl border border-[#EAE4D7] bg-white shadow-[0_12px_28px_rgba(14,77,27,0.1)]">
                <Image
                  src="/contact-form.jpeg"
                  alt="Fresh Pakistani Aseel dates in woven basket with palm trees"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  loading="lazy"
                  decoding="async"
                  className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#072E11]/90 via-[#072E11]/55 to-transparent p-5 text-white">
                  <span className="inline-block rounded-full border border-[#F4B41A]/40 bg-[#7A3B12]/90 px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#F4B41A]">
                    Direct Origin Supply
                  </span>
                  <p className="mt-1.5 font-serif text-lg font-bold leading-snug">
                    Khairpur Aseel Dates for FCL &amp; Private Label Buyers
                  </p>
                </div>
              </div>
            </div>

            {/* Right Form Card */}
            <form
              onSubmit={handleSubmit}
              noValidate
              style={{ animationDelay: quote.visible ? "90ms" : "0ms" }}
              className={`${quote.visible ? "about-visible" : "about-hidden"} rounded-3xl border border-[#EAE4D7] bg-white p-5 shadow-[0_12px_28px_rgba(14,77,27,0.1)] sm:p-7 lg:col-span-7`}
            >
              <div className="flex items-start gap-3.5 border-b border-[#EAE4D7] pb-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#177A2C] to-[#0B4A18] text-white shadow-xs">
                  <FileText className="h-6 w-6" />
                </span>
                <div>
                  <h2 className="font-sans text-[26px] font-extrabold leading-tight tracking-[-0.025em] text-[#0E4D1B] sm:text-[32px]">
                    Request a <span className="text-[#8F3D19]">Quote</span>
                  </h2>
                  <p className="mt-0.5 text-[12.5px] font-medium text-[#2B352E]">
                    Submit your inquiry, and our export team will get back to you
                    with a competitive, tailored quotation based on your product
                    specifications and business requirements.
                  </p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="rfq-fullName"
                    className="mb-1 flex items-center gap-1.5 text-[12px] font-bold text-[#1B241E]"
                  >
                    <User className="h-3.5 w-3.5 text-[#0E4D1B]" />
                    <span>
                      Full Name <span className="text-[#C82333]">*</span>
                    </span>
                  </label>
                  <input
                    id="rfq-fullName"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) =>
                      setFormData({ ...formData, fullName: e.target.value })
                    }
                    placeholder="Enter full name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="rfq-companyName"
                    className="mb-1 flex items-center gap-1.5 text-[12px] font-bold text-[#1B241E]"
                  >
                    <Building2 className="h-3.5 w-3.5 text-[#0E4D1B]" />
                    <span>
                      Company Name <span className="text-[#C82333]">*</span>
                    </span>
                  </label>
                  <input
                    id="rfq-companyName"
                    type="text"
                    required
                    value={formData.companyName}
                    onChange={(e) =>
                      setFormData({ ...formData, companyName: e.target.value })
                    }
                    placeholder="Enter company name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="rfq-businessType"
                    className="mb-1 flex items-center gap-1.5 text-[12px] font-bold text-[#1B241E]"
                  >
                    <Briefcase className="h-3.5 w-3.5 text-[#0E4D1B]" />
                    <span>Business Type</span>
                  </label>
                  <div className="relative">
                    <select
                      id="rfq-businessType"
                      value={formData.businessType}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          businessType: e.target.value,
                        })
                      }
                      className={selectClass}
                    >
                      <option value="">Select business type</option>
                      {BUSINESS_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#0E4D1B]" />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="rfq-businessAddress"
                    className="mb-1 flex items-center gap-1.5 text-[12px] font-bold text-[#1B241E]"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#0E4D1B]" />
                    <span>Business Address</span>
                  </label>
                  <input
                    id="rfq-businessAddress"
                    type="text"
                    value={formData.businessAddress}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        businessAddress: e.target.value,
                      })
                    }
                    placeholder="Enter business address"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="rfq-city"
                    className="mb-1 flex items-center gap-1.5 text-[12px] font-bold text-[#1B241E]"
                  >
                    <Building2 className="h-3.5 w-3.5 text-[#0E4D1B]" />
                    <span>City</span>
                  </label>
                  <input
                    id="rfq-city"
                    type="text"
                    value={formData.city}
                    onChange={(e) =>
                      setFormData({ ...formData, city: e.target.value })
                    }
                    placeholder="Enter city"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="rfq-zipCode"
                    className="mb-1 flex items-center gap-1.5 text-[12px] font-bold text-[#1B241E]"
                  >
                    <Hash className="h-3.5 w-3.5 text-[#0E4D1B]" />
                    <span>ZIP / Postal Code</span>
                  </label>
                  <input
                    id="rfq-zipCode"
                    type="text"
                    value={formData.zipCode}
                    onChange={(e) =>
                      setFormData({ ...formData, zipCode: e.target.value })
                    }
                    placeholder="Enter ZIP / postal code"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="rfq-country"
                    className="mb-1 flex items-center gap-1.5 text-[12px] font-bold text-[#1B241E]"
                  >
                    <Globe className="h-3.5 w-3.5 text-[#0E4D1B]" />
                    <span>
                      Country <span className="text-[#C82333]">*</span>
                    </span>
                  </label>
                  <div className="relative">
                    <select
                      id="rfq-country"
                      required
                      value={formData.country}
                      onChange={(e) =>
                        setFormData({ ...formData, country: e.target.value })
                      }
                      className={selectClass}
                    >
                      <option value="">Select country</option>
                      {COUNTRIES.map((country) => (
                        <option key={country} value={country}>
                          {country}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#0E4D1B]" />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="rfq-email"
                    className="mb-1 flex items-center gap-1.5 text-[12px] font-bold text-[#1B241E]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#0E4D1B]" />
                    <span>
                      Email Address <span className="text-[#C82333]">*</span>
                    </span>
                  </label>
                  <input
                    id="rfq-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="Enter email address"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="rfq-phone"
                    className="mb-1 flex items-center gap-1.5 text-[12px] font-bold text-[#1B241E]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#0E4D1B]" />
                    <span>
                      Phone / WhatsApp <span className="text-[#C82333]">*</span>
                    </span>
                  </label>
                  <input
                    id="rfq-phone"
                    type="text"
                    required
                    value={formData.phoneWhatsapp}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        phoneWhatsapp: e.target.value,
                      })
                    }
                    placeholder="Enter phone / WhatsApp"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="rfq-product"
                    className="mb-1 flex items-center gap-1.5 text-[12px] font-bold text-[#1B241E]"
                  >
                    <Package className="h-3.5 w-3.5 text-[#C82333]" />
                    <span>
                      Product of Interest{" "}
                      <span className="text-[#C82333]">*</span>
                    </span>
                  </label>
                  <div className="relative">
                    <select
                      id="rfq-product"
                      required
                      value={formData.productOfInterest}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          productOfInterest: e.target.value,
                        })
                      }
                      className={selectClass}
                    >
                      <option value="">Select product of interest</option>
                      {PRODUCT_OPTIONS.map((product) => (
                        <option key={product} value={product}>
                          {product}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#0E4D1B]" />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="rfq-grade"
                    className="mb-1 flex items-center gap-1.5 text-[12px] font-bold text-[#1B241E]"
                  >
                    <Award className="h-3.5 w-3.5 text-[#0E4D1B]" />
                    <span>Date Grade</span>
                  </label>
                  <div className="relative">
                    <select
                      id="rfq-grade"
                      value={formData.dateGrade}
                      onChange={(e) =>
                        setFormData({ ...formData, dateGrade: e.target.value })
                      }
                      className={selectClass}
                    >
                      <option value="">Select date grade</option>
                      {DATE_GRADES.map((grade) => (
                        <option key={grade} value={grade}>
                          {grade}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#0E4D1B]" />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="rfq-quantity"
                    className="mb-1 flex items-center gap-1.5 text-[12px] font-bold text-[#1B241E]"
                  >
                    <Container className="h-3.5 w-3.5 text-[#0E4D1B]" />
                    <span>Estimated Quantity</span>
                  </label>
                  <div className="relative">
                    <select
                      id="rfq-quantity"
                      value={formData.estimatedQuantity}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          estimatedQuantity: e.target.value,
                        })
                      }
                      className={selectClass}
                    >
                      <option value="">Select estimated quantity</option>
                      {ESTIMATED_QUANTITIES.map((qty) => (
                        <option key={qty} value={qty}>
                          {qty}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#0E4D1B]" />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="rfq-packing"
                    className="mb-1 flex items-center gap-1.5 text-[12px] font-bold text-[#1B241E]"
                  >
                    <Package className="h-3.5 w-3.5 text-[#0E4D1B]" />
                    <span>Packing Required</span>
                  </label>
                  <div className="relative">
                    <select
                      id="rfq-packing"
                      value={formData.packingRequired}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          packingRequired: e.target.value,
                        })
                      }
                      className={selectClass}
                    >
                      <option value="">Select packing required</option>
                      {PACKING_OPTIONS.map((pack) => (
                        <option key={pack} value={pack}>
                          {pack}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#0E4D1B]" />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="rfq-port"
                    className="mb-1 flex items-center gap-1.5 text-[12px] font-bold text-[#1B241E]"
                  >
                    <Ship className="h-3.5 w-3.5 text-[#0E4D1B]" />
                    <span>Preferred Port / Destination</span>
                  </label>
                  <input
                    id="rfq-port"
                    type="text"
                    value={formData.preferredPort}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        preferredPort: e.target.value,
                      })
                    }
                    placeholder="Enter port / destination"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="rfq-incoterm"
                    className="mb-1 flex items-center gap-1.5 text-[12px] font-bold text-[#1B241E]"
                  >
                    <FileText className="h-3.5 w-3.5 text-[#0E4D1B]" />
                    <span>Preferred Incoterm</span>
                  </label>
                  <div className="relative">
                    <select
                      id="rfq-incoterm"
                      value={formData.preferredIncoterm}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          preferredIncoterm: e.target.value,
                        })
                      }
                      className={selectClass}
                    >
                      <option value="">Select preferred incoterm</option>
                      {INCOTERMS.map((term) => (
                        <option key={term} value={term}>
                          {term}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#0E4D1B]" />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="rfq-payment"
                    className="mb-1 flex items-center gap-1.5 text-[12px] font-bold text-[#1B241E]"
                  >
                    <CreditCard className="h-3.5 w-3.5 text-[#0E4D1B]" />
                    <span>Payment Terms</span>
                  </label>
                  <div className="relative">
                    <select
                      id="rfq-payment"
                      value={formData.paymentTerms}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          paymentTerms: e.target.value,
                        })
                      }
                      className={selectClass}
                    >
                      <option value="">Select payment terms</option>
                      {PAYMENT_TERMS.map((term) => (
                        <option key={term} value={term}>
                          {term}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#0E4D1B]" />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="rfq-message"
                    className="mb-1 flex items-center gap-1.5 text-[12px] font-bold text-[#1B241E]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#0E4D1B]" />
                    <span>Message / Require More Info</span>
                  </label>
                  <textarea
                    id="rfq-message"
                    rows={2}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Tell us more about your product, quantity, packaging or export requirements..."
                    className="w-full rounded-2xl border border-[#EAE4D7] bg-[#FAFBF9] px-4 py-2 text-[12.5px] text-[#141C17] outline-none transition focus:border-[#0E4D1B] focus:bg-white"
                  />
                </div>
              </div>

              <div className="mt-3.5 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-1 items-center gap-2">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#0E4D1B]" />
                  <input
                    id="rfq-captcha"
                    type="text"
                    required
                    value={captchaInput}
                    onChange={(e) => setCaptchaInput(e.target.value)}
                    placeholder="Enter 5-digit captcha code"
                    className="w-full rounded-full border border-[#EAE4D7] bg-[#FAFBF9] px-4 py-1.5 text-[12px] outline-none focus:border-[#0E4D1B] focus:bg-white"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <div className="select-none rounded-lg border border-[#EAE4D7] bg-[#FAF6EE] px-3.5 py-1 font-mono text-[15px] font-black tracking-[0.22em] text-[#0E4D1B]">
                    {captchaCode}
                  </div>
                  <button
                    type="button"
                    onClick={handleRefreshCaptcha}
                    aria-label="Refresh captcha code"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#EAE4D7] bg-white text-[#0E4D1B] hover:bg-[#FAF6EE]"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {status === "error" && (
                <p
                  role="alert"
                  className="mt-3 rounded-xl border border-[#8F3D19]/30 bg-[#8F3D19]/10 px-4 py-2 text-[12px] font-bold text-[#8F3D19]"
                >
                  {errorMsg}
                </p>
              )}

              {status === "submitted" && (
                <p
                  aria-live="polite"
                  className="mt-3 flex items-center gap-2 rounded-xl border border-[#0E4D1B]/25 bg-[#FAF6EE] px-4 py-2 text-[12px] font-bold text-[#0E4D1B]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>
                    Thank you! Your inquiry has been received. Our team aims to
                    respond to all business inquiries within one business day.
                  </span>
                </p>
              )}

              <p className="mt-3.5 flex items-center justify-center gap-1.5 text-center text-[11px] font-medium text-[#525E56]">
                <Lock className="h-3.5 w-3.5 shrink-0 text-[#0E4D1B]" />
                <span>
                  Your information is kept confidential &amp; secure and will only
                  be used for business communication.
                </span>
              </p>

              <button
                type="submit"
                className="mt-2.5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0B4A18] via-[#136B24] to-[#0B4A18] px-6 py-3 text-[14.5px] font-extrabold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
              >
                <Send className="h-4 w-4 text-[#F4B41A]" />
                <span>Submit Inquiry</span>
              </button>

              <p className="mt-2 text-center text-[11px] font-semibold text-[#37433B]">
                Our team aims to respond to all business inquiries within one
                business day.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* 4. OUR HEAD OFFICE */}
      <section
        ref={office.ref}
        className="w-full border-b-[8px] border-[#0E4D1B] bg-[#FAF6EE] py-9 sm:py-12"
      >
        <div
          className={`${office.visible ? "about-visible" : "about-hidden"} mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`}
        >
          <div className="grid grid-cols-1 gap-4 rounded-3xl border border-[#EAE4D7] bg-white p-5 shadow-[0_10px_24px_rgba(14,77,27,0.08)] lg:grid-cols-12 lg:items-center lg:p-6">
            <div className="space-y-2.5 lg:col-span-4">
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0E4D1B] text-[#F4B41A]">
                  <MapPin className="h-5 w-5" />
                </span>
                <div className="space-y-0.5">
                  <h2 className="font-sans text-[24px] font-extrabold leading-snug tracking-[-0.02em] text-[#0E4D1B] sm:text-[28px]">
                    Our Head <span className="text-[#8F3D19]">Office</span>
                  </h2>
                  <p className="font-sans text-[15px] font-bold leading-snug text-[#111814] sm:text-[16px]">
                    JAK Gateway (Pvt) Ltd.
                  </p>
                </div>
              </div>
              <p className="border-l-[3px] border-[#D9A136] pl-3 text-[12.5px] font-medium leading-relaxed text-[#2C372F]">
                Flat 15, 2nd Floor, Ilaco House, State Life Building No.5,
                Abdullah Haroon Road, Saddar, Karachi – 74400, Sindh, Pakistan.
              </p>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#EAE4D7] lg:col-span-5">
              <iframe
                title="JAK Gateway (Pvt.) Ltd. — Saddar, Karachi Google Map"
                src="https://www.google.com/maps?q=Abdullah+Haroon+Road,+Saddar,+Karachi,+Pakistan&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-44 w-full border-0 sm:h-48"
              />
            </div>

            <div className="flex flex-col justify-between gap-3 lg:col-span-3">
              <div className="space-y-2 rounded-2xl border border-[#EAE4D7] bg-[#FAF6EE] p-3.5 text-[12px]">
                <div className="flex items-center gap-2 font-bold text-[#141C17]">
                  <MapPin className="h-4 w-4 shrink-0 text-[#0E4D1B]" />
                  <span>Karachi, Pakistan</span>
                </div>
                <div className="flex items-start gap-2 font-semibold text-[#3C4840]">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#0E4D1B]" />
                  <span>Mon – Sat: 9:00 AM – 6:00 PM (PKT)</span>
                </div>
                <div className="flex items-center gap-2 font-semibold text-[#3C4840]">
                  <CalendarCheck className="h-4 w-4 shrink-0 text-[#0E4D1B]" />
                  <span>FCL &amp; Long-Term Supply</span>
                </div>
              </div>

              <a
                href="https://maps.google.com/?q=Flat+15,+2nd+Floor,+Ilaco+House,+Abdullah+Haroon+Road,+Saddar,+Karachi,+Pakistan"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#072E11] via-[#0E4D1B] to-[#175C23] px-4 py-2.5 text-[12.5px] font-extrabold text-white shadow-xs transition hover:brightness-105"
              >
                <span>View on Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#F4B41A]" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Final CTA (Business Partnership) */}
      <section
        id="partnership-cta"
        ref={cta.ref}
        className="w-full overflow-x-clip bg-[#FBF9F5] py-5 font-sans sm:py-8 lg:py-9"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={`${cta.visible ? "about-visible" : "about-hidden"} group/banner relative overflow-hidden rounded-2xl border border-[#1E4725] bg-[#072E11] text-white shadow-[0_12px_28px_rgba(7,46,17,0.18)] transition-shadow duration-300 hover:shadow-[0_18px_36px_rgba(7,46,17,0.25)] sm:rounded-3xl`}
          >
            <div className="pointer-events-none hidden h-full w-[58%] select-none lg:absolute lg:top-0 lg:right-0 lg:block lg:w-[60%] xl:w-[62%]">
              <Image
                src="/cta-banner.jpg"
                alt="Container vessel at port for bulk export partnership"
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
                alt="Container vessel at port for bulk export partnership"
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
                        GLOBAL EXPORT PARTNERSHIP
                      </span>
                    </div>

                    <h2 className="mt-1.5 text-[23px] font-extrabold leading-[1.12] tracking-[-0.025em] text-white sm:text-[29px] xl:text-[32px]">
                      Let&apos;s Build a Successful
                      <br />
                      <span className="text-[#F5D227]">
                        Business Partnership
                      </span>
                    </h2>

                    <p className="mt-1.5 text-[11.5px] font-medium leading-[1.45] text-[#E5EFE7] sm:text-[12.5px]">
                      Partner with Indus Dates for premium Pakistani dates,
                      dependable bulk export supply and long-term business
                      opportunities in global markets.
                    </p>
                  </div>

                  <div className="hidden h-24 w-[1px] shrink-0 bg-white/25 lg:block" />

                  <div className="flex shrink-0 flex-col items-stretch gap-2.5 sm:flex-row sm:items-center lg:flex-col lg:items-stretch">
                    <a
                      href="#quote-form"
                      className="group/btn inline-flex min-w-[205px] items-center justify-between gap-3 rounded-lg border border-[#FF6B74]/70 bg-gradient-to-r from-[#E11D2A] to-[#B9121D] px-4 py-2.5 text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-lg active:scale-[0.98]"
                    >
                      <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.04em] sm:text-[11.5px]">
                        <Handshake className="h-3.5 w-3.5 shrink-0 text-white transition-transform duration-200 group-hover/btn:-translate-y-0.5" />
                        <span>CONTACT OUR EXPORT TEAM</span>
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-white transition-transform duration-200 group-hover/btn:translate-x-1" />
                    </a>

                    <Link
                      href="/contact-us#quote-form"
                      className="group/btn inline-flex min-w-[205px] items-center justify-between gap-3 rounded-lg border border-white/40 bg-[#083814]/90 px-4 py-2.5 text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F5D227]/70 hover:bg-[#0B471A] active:scale-[0.98]"
                    >
                      <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.04em] sm:text-[11.5px]">
                        <Container className="h-3.5 w-3.5 shrink-0 text-[#86EFAC] transition-transform duration-200 group-hover/btn:scale-110" />
                        <span>REQUEST A QUOTE</span>
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-white transition-transform duration-200 group-hover/btn:translate-x-1" />
                    </Link>
                  </div>
                </div>

                <div className="mt-3 w-full max-w-full rounded-lg border border-white/20 bg-[#06280E]/85 px-2.5 py-2 backdrop-blur-[2px] transition-colors duration-200 group-hover/banner:border-white/30 sm:w-fit sm:py-1.5">
                  <div className="grid grid-cols-1 gap-1.5 divide-y divide-white/15 sm:flex sm:items-center sm:gap-0 sm:divide-x sm:divide-y-0 sm:divide-white/20">
                    {[
                      { icon: Handshake, label: "Long-Term Partnerships" },
                      { icon: Container, label: "Bulk & FCL Supply" },
                      { icon: Ship, label: "Worldwide Shipping" },
                      { icon: Award, label: "Export-Grade Quality" },
                    ].map((item, idx) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.label}
                          className={`group/item flex min-w-0 items-center gap-2 text-left ${idx > 0 ? "pt-1.5 sm:pt-0" : ""
                            } ${idx === 0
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