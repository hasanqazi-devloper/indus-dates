"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Mail,
  Phone,
  MessageCircle,
  Handshake,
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
  AtSign,
  Award,
  CheckCircle2,
  Coins,
  CalendarCheck,
  Lock,
  Printer,
  Briefcase,
  ChevronDown,
} from "lucide-react";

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

export default function ContactUsPage() {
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

  return (
    <main className="w-full overflow-x-hidden bg-[#FBF9F5] font-sans text-[#141C17]">
      {/* 1. Hero Banner – Contact US + 2 Home-Style Buttons + Trust Bar */}
      <section className="relative w-full overflow-x-clip bg-[#FBF9F5] pb-6 lg:pb-7 font-sans">
        {/* ================= MOBILE LAYOUT (< lg) ================= */}
        <div className="block lg:hidden w-full">
          <div className="relative h-[190px] sm:h-[220px] w-full overflow-hidden bg-[#F4F1EA]">
            <Image
              src="/hero1.jpeg"
              alt="Indus Dates container export and fresh Pakistani dates"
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
                CONTACT US
              </span>
              <span className="h-[2px] w-4 bg-[#E6A03C]" />
            </div>

            <h1 className="mt-1.5 font-serif text-[26px] sm:text-[31px] font-bold tracking-[-0.025em] leading-[1.1]">
              <span className="block text-[#114E1D]">Your Next Shipment</span>
              <span className="block text-[#8F3D19]">Starts Here</span>
            </h1>

            <div className="mt-2 inline-block rounded-full bg-[#7A3B12] px-3.5 py-1 text-[10.5px] sm:text-[11px] font-bold tracking-[0.01em] text-[#FFD800] shadow-2xs">
              Ready to Make Indus Dates Your Next Trusted Supplier?
            </div>

            <p className="mt-2 text-[12.5px] sm:text-[13px] leading-[1.48] text-[#1C2620]">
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
                rel="noreferrer"
                className="group/btn inline-flex items-center gap-1.5 rounded-md border border-[#7A3B12]/60 bg-white/95 px-3.5 py-2 text-xs font-bold text-[#7A3B12] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7A3B12] hover:bg-white hover:shadow-sm active:scale-[0.98]"
              >
                <span>WhatsApp Export Desk</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#7A3B12] transition-transform duration-200 group-hover/btn:translate-x-1" />
              </a>
            </div>

            {/* Mobile 2x2 Clean Highlights Grid (Home Style) */}
            <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-xl border border-[#EAE4D7] bg-white p-3 text-left shadow-2xs">
              {[
                { icon: Ship, line1: "FCL & Bulk", line2: "Supply" },
                { icon: Award, line1: "Export-Grade", line2: "Quality" },
                { icon: Globe, line1: "Global Trade", line2: "50+ Countries" },
                { icon: Clock, line1: "Fast RFQ", line2: "1-Day Reply" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.line1}
                    className="group/mob flex items-center gap-2.5 rounded-lg border border-[#F1ECE2] bg-[#FCFBF8] px-2.5 py-2 transition-colors duration-200 hover:border-[#D9A136]/60"
                  >
                    <Icon
                      strokeWidth={1.9}
                      className="h-5 w-5 shrink-0 text-[#175C23] transition-transform duration-200 group-hover/mob:scale-110"
                    />
                    <div className="leading-tight min-w-0">
                      <p className="text-[11.5px] font-extrabold text-[#111814]">
                        {item.line1}
                      </p>
                      <p className="text-[11px] font-bold text-[#111814]">
                        {item.line2}
                      </p>
                    </div>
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
              src="/hero1.jpeg"
              alt="Indus Dates container export and fresh Pakistani dates"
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
                    CONTACT US
                  </span>
                </div>

                <h1 className="font-serif text-[36px] xl:text-[40px] font-bold tracking-[-0.025em] leading-[1.06]">
                  <span className="block text-[#114E1D]">Your Next Shipment</span>
                  <span className="block text-[#8F3D19]">Starts Here</span>
                </h1>

                <div className="inline-block rounded-full bg-[#7A3B12] px-3.5 py-1 text-[11px] font-bold tracking-[0.01em] text-[#F4B41A] shadow-2xs">
                  Ready to Make Indus Dates Your Next Trusted Supplier?
                </div>

                <p className="text-[13px] leading-[1.48] text-[#1C2620]">
                  From premium Pakistani Aseel Dates to full-container export orders,
                  let&apos;s discuss your requirements and turn your next sourcing
                  opportunity into a successful business partnership.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3">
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
                    rel="noreferrer"
                    className="group/btn inline-flex items-center gap-1.5 rounded-md border border-[#7A3B12]/60 bg-white/95 px-3.5 py-2 text-xs font-bold text-[#7A3B12] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7A3B12] hover:bg-white hover:shadow-sm active:scale-[0.98]"
                  >
                    <span>WhatsApp Export Desk</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#7A3B12] transition-transform duration-200 group-hover/btn:translate-x-1" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Overlapping 6-Item Desktop Strip (Home Style) */}
          <div className="relative z-20 mx-auto -mt-7 max-w-7xl px-8">
            <div className="grid grid-cols-6 divide-x divide-[#ECE7DC] rounded-xl border border-[#E6DFD1] bg-white px-2 py-3 shadow-[0_4px_16px_rgba(10,41,18,0.05)] transition-shadow duration-300 hover:shadow-[0_10px_24px_rgba(10,41,18,0.08)]">
              {[
                {
                  icon: Ship,
                  title: "Bulk Export Supply",
                  sub: "Container & FCL Orders",
                },
                {
                  icon: Award,
                  title: "Export-Grade Quality",
                  sub: "4 Commercial Grades",
                },
                {
                  icon: Coins,
                  title: "Wholesale Pricing",
                  sub: "Direct Origin Rates",
                },
                {
                  icon: Package,
                  title: "Private Label",
                  sub: "Custom OEM Packaging",
                },
                {
                  icon: Globe,
                  title: "Global Distribution",
                  sub: "Top 50+ Countries",
                },
                {
                  icon: Clock,
                  title: "Fast Quotation",
                  sub: "Within 1 Business Day",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="group/desk flex items-center gap-2.5 px-3.5 py-1 transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <Icon
                      strokeWidth={1.9}
                      className="h-7 w-7 shrink-0 text-[#175C23] transition-transform duration-200 group-hover/desk:scale-110 group-hover/desk:text-[#8F3D19]"
                    />
                    <div className="leading-tight min-w-0">
                      <p className="text-[11.5px] font-extrabold tracking-[-0.01em] text-[#111814] whitespace-nowrap transition-colors duration-200 group-hover/desk:text-[#0E4D1B]">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-[9.5px] font-medium text-[#637067] whitespace-nowrap">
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

      {/* 2. Get in Touch + 4 Contact Cards */}
      <section className="relative w-full overflow-hidden bg-[#0E4D1B] font-sans">
        <div className="relative bg-[#FAF6EE] pt-8 pb-16 sm:pt-11 sm:pb-20">
          <div
            aria-hidden="true"
            style={{
              WebkitMaskImage:
                "linear-gradient(to left, rgba(0,0,0,1) 0%, rgba(0,0,0,0.9) 55%, rgba(0,0,0,0) 100%)",
              maskImage:
                "linear-gradient(to left, rgba(0,0,0,1) 0%, rgba(0,0,0,0.9) 55%, rgba(0,0,0,0) 100%)",
            }}
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-[48%] lg:block"
          >
            <Image
              src="/mobile-hero.jpg"
              alt="Fresh Pakistani dates in wooden bowl with palm trees"
              fill
              sizes="48vw"
              decoding="async"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#FAF6EE]/65 via-transparent to-transparent" />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl text-left">
              <div className="flex items-center gap-3">
                <span className="h-[1.5px] w-12 bg-[#0E4D1B]/75" />
                <span className="text-[12.5px] font-extrabold tracking-[0.04em] text-[#0E4D1B] sm:text-[14px]">
                  Get in Touch
                </span>
                <span className="h-[1.5px] w-12 bg-[#0E4D1B]/75" />
              </div>

              <h2 className="mt-2 font-serif text-[34px] font-bold leading-[1.06] tracking-[-0.02em] sm:text-[48px]">
                <span className="text-[#0E4D1B]">Get in Touch. </span>
                <span className="text-[#8F3D19]">Let&apos;s Make It Happen.</span>
              </h2>

              <div className="mt-3 flex items-start gap-3 border-l-[4px] border-[#D9A136] pl-3.5">
                <p className="max-w-xl text-[14px] font-semibold leading-[1.6] text-[#141C17] sm:text-[16px]">
                  From product selection to container orders, connect with our
                  team to discuss your requirements, receive a quotation and
                  secure your next supply of premium Pakistani dates.
                </p>
              </div>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-8 overflow-hidden leading-none sm:h-11"
          >
            <svg
              viewBox="0 0 1440 56"
              preserveAspectRatio="none"
              className="h-full w-full"
            >
              <path
                d="M0,38 Q720,4 1440,36 L1440,56 L0,56 Z"
                fill="#D9A136"
              />
              <path
                d="M0,45 Q720,12 1440,43 L1440,56 L0,56 Z"
                fill="#0E4D1B"
              />
            </svg>
          </div>
        </div>

        <div className="relative z-10 bg-gradient-to-b from-[#0E4D1B] to-[#072E11] px-4 pt-3 pb-10 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {/* Card 1: Email Our Team */}
              <div className="flex flex-col justify-between rounded-[20px] border border-[#EAE4D7] bg-white p-4 shadow-[0_12px_28px_rgba(0,0,0,0.22)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D9A136]">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-r-[3px] border-[#D9A136] bg-gradient-to-br from-[#175C23] to-[#072E11] text-white shadow-sm">
                    <Mail className="h-5 w-5" />
                  </div>
                  <span className="h-9 w-[2px] bg-[#D9A136]" />
                  <h3 className="font-serif text-[19px] font-bold text-[#0E4D1B]">
                    Email Our Team
                  </h3>
                </div>
                <a
                  href="mailto:inquiry@indusdates.com"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-[#FAF6EE] px-3 py-2.5 text-[13px] font-extrabold text-[#111814] underline decoration-[#0E4D1B]/50 transition hover:bg-[#F1ECE0]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#0E4D1B]" />
                  <span>inquiry@indusdates.com</span>
                </a>
              </div>

              {/* Card 2: Speak With Us */}
              <div className="flex flex-col justify-between rounded-[20px] border border-[#EAE4D7] bg-white p-4 shadow-[0_12px_28px_rgba(0,0,0,0.22)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D9A136]">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-r-[3px] border-[#D9A136] bg-gradient-to-br from-[#175C23] to-[#072E11] text-white shadow-sm">
                    <Phone className="h-5 w-5" />
                  </div>
                  <span className="h-9 w-[2px] bg-[#D9A136]" />
                  <h3 className="font-serif text-[19px] font-bold text-[#0E4D1B]">
                    Speak With Us
                  </h3>
                </div>
                <div className="mt-3 space-y-1.5 text-[12px] font-bold text-[#141C17]">
                  <div className="flex items-center justify-between rounded-lg bg-[#FAF6EE] px-2.5 py-1.5">
                    <span className="inline-flex items-center gap-1.5">
                      <span aria-hidden="true">🇵🇰</span>
                      <span>Pakistan:</span>
                    </span>
                    <a
                      href="tel:+923001276620"
                      className="font-extrabold hover:underline"
                    >
                      +92 300 1276620
                    </a>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-[#FAF6EE] px-2.5 py-1.5">
                    <span className="inline-flex items-center gap-1.5">
                      <span aria-hidden="true">🇺🇸</span>
                      <span>USA:</span>
                    </span>
                    <a
                      href="tel:+15126786123"
                      className="font-extrabold hover:underline"
                    >
                      +1 512 678 6123
                    </a>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-[#FAF6EE] px-2.5 py-1.5">
                    <span className="inline-flex items-center gap-1.5">
                      <Printer className="h-3.5 w-3.5 text-[#0E4D1B]" />
                      <span>Fax:</span>
                    </span>
                    <span className="font-extrabold">+1 737 727 4774</span>
                  </div>
                </div>
              </div>

              {/* Card 3: Chat on WhatsApp */}
              <div className="flex flex-col justify-between rounded-[20px] border border-[#EAE4D7] bg-white p-4 shadow-[0_12px_28px_rgba(0,0,0,0.22)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D9A136]">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-r-[3px] border-[#D9A136] bg-gradient-to-br from-[#175C23] to-[#072E11] text-white shadow-sm">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <span className="h-9 w-[2px] bg-[#D9A136]" />
                  <h3 className="font-serif text-[19px] font-bold text-[#0E4D1B]">
                    Chat on WhatsApp
                  </h3>
                </div>
                <a
                  href="https://wa.me/923001276620"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-[#FAF6EE] px-3 py-2.5 text-[13.5px] font-extrabold text-[#111814] transition hover:bg-[#F1ECE0]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#0E4D1B]" />
                  <span>+92 300 1276620</span>
                </a>
              </div>

              {/* Card 4: Global Business Partnerships */}
              <div className="flex flex-col justify-between rounded-[20px] border border-[#EAE4D7] bg-white p-4 shadow-[0_12px_28px_rgba(0,0,0,0.22)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D9A136]">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-r-[3px] border-[#D9A136] bg-gradient-to-br from-[#175C23] to-[#072E11] text-white shadow-sm">
                    <Handshake className="h-5 w-5" />
                  </div>
                  <span className="h-9 w-[2px] bg-[#D9A136]" />
                  <h3 className="font-serif text-[17.5px] font-bold leading-tight text-[#0E4D1B]">
                    Global Business Partnerships
                  </h3>
                </div>
                <p className="mt-3 rounded-xl bg-[#FAF6EE] px-3 py-2.5 text-[12.5px] font-semibold leading-snug text-[#141C17]">
                  Importers, wholesalers, distributors and private-label buyers
                  worldwide.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Request a Quote Form */}
      <section
        id="quote-form"
        className="relative w-full overflow-hidden bg-[#FAF6EE] font-sans"
      >
        {/* <div className="pointer-events-none absolute -top-2 -left-4 z-10 hidden h-32 w-48 sm:block">
          <Image
            src="/footer-leaf.png"
            alt="Decorative palm leaf"
            fill
            sizes="192px"
            decoding="async"
            className="object-contain object-left-top"
          />
        </div>
        <div className="pointer-events-none absolute -top-2 -right-4 z-10 hidden h-32 w-48 sm:block">
          <Image
            src="/footer-leaf.png"
            alt="Decorative palm leaf"
            fill
            sizes="192px"
            decoding="async"
            className="-scale-x-100 object-contain object-left-top"
          />
        </div>

        <div
          aria-hidden="true"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0.88) 58%, rgba(0,0,0,0) 100%)",
            maskImage:
              "linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0.88) 58%, rgba(0,0,0,0) 100%)",
          }}
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-[32%] lg:block"
        >
          <Image
            src="/hero1.jpeg"
            alt="Container vessel and Pakistani dates bowl"
            fill
            sizes="32vw"
            decoding="async"
            className="object-cover object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FAF6EE]/80 via-transparent to-[#FAF6EE]/30" />
        </div> */}

        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-9 pb-7 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="h-[1.5px] w-16 bg-[#0E4D1B]/55 sm:w-24" />
              <div className="inline-flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border-b-2 border-[#D9A136] bg-gradient-to-br from-[#175C23] to-[#072E11] text-white shadow-sm">
                  <FileText className="h-5 w-5" />
                </span>
                <h2 className="font-serif text-[32px] font-bold sm:text-[44px]">
                  <span className="text-[#0E4D1B]">Request a </span>
                  <span className="text-[#8F3D19]">Quote</span>
                </h2>
              </div>
              <span className="h-[1.5px] w-16 bg-[#0E4D1B]/55 sm:w-24" />
            </div>

            <div className="mx-auto mt-2.5 flex max-w-2xl items-center justify-center gap-2.5 border-l-[4px] border-[#D9A136] pl-3 text-left sm:text-center">
              <p className="text-[13px] font-semibold italic text-[#141C17] sm:text-[15px]">
                &ldquo;Submit your inquiry, and our export team will get back to
                you with a competitive, tailored quotation based on your product
                specifications and business requirements.&rdquo;
              </p>
            </div>
          </div>

          <div className="mt-6 lg:grid lg:grid-cols-12">
            <div className="hidden lg:col-span-3 lg:block" />

            <form
              onSubmit={handleSubmit}
              className="rounded-[20px] border border-[#EAE4D7] bg-white/95 p-4 shadow-[0_12px_32px_rgba(14,77,27,0.09)] backdrop-blur-[2px] sm:p-6 lg:col-span-9"
            >
              <div className="grid grid-cols-1 gap-x-6 gap-y-3 md:grid-cols-2">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2.5">
                  <label
                    htmlFor="rfq-fullName"
                    className="flex shrink-0 items-center gap-1.5 text-[12px] font-extrabold text-[#141C17] sm:w-36"
                  >
                    <User className="h-4 w-4 text-[#0E4D1B]" />
                    <span>
                      Full Name <span className="text-[#8F3D19]">*</span>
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
                    placeholder="Enter your full name"
                    className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF6EE] px-3 py-2 text-[12.5px] font-medium text-[#141C17] outline-none transition focus:border-[#0E4D1B] focus:bg-white"
                  />
                </div>

                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2.5">
                  <label
                    htmlFor="rfq-companyName"
                    className="flex shrink-0 items-center gap-1.5 text-[12px] font-extrabold text-[#141C17] sm:w-38"
                  >
                    <Building2 className="h-4 w-4 text-[#0E4D1B]" />
                    <span>
                      Company Name <span className="text-[#8F3D19]">*</span>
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
                    placeholder="Enter your company name"
                    className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF6EE] px-3 py-2 text-[12.5px] font-medium text-[#141C17] outline-none transition focus:border-[#0E4D1B] focus:bg-white"
                  />
                </div>

                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2.5">
                  <label
                    htmlFor="rfq-businessType"
                    className="flex shrink-0 items-center gap-1.5 text-[12px] font-extrabold text-[#141C17] sm:w-36"
                  >
                    <Briefcase className="h-4 w-4 text-[#0E4D1B]" />
                    <span>
                      Business Type <span className="text-[#8F3D19]">*</span>
                    </span>
                  </label>
                  <div className="relative w-full">
                    <select
                      id="rfq-businessType"
                      required
                      value={formData.businessType}
                      onChange={(e) =>
                        setFormData({ ...formData, businessType: e.target.value })
                      }
                      className="w-full appearance-none rounded-lg border border-[#E5DEC9] bg-[#FAF6EE] px-3 py-2 pr-8 text-[12.5px] font-medium text-[#141C17] outline-none transition focus:border-[#0E4D1B] focus:bg-white"
                    >
                      <option value="">Select business type</option>
                      {BUSINESS_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 h-4 w-4 -translate-y-1/2 text-[#0E4D1B]" />
                  </div>
                </div>

                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2.5">
                  <label
                    htmlFor="rfq-businessAddress"
                    className="flex shrink-0 items-center gap-1.5 text-[12px] font-extrabold text-[#141C17] sm:w-38"
                  >
                    <MapPin className="h-4 w-4 text-[#0E4D1B]" />
                    <span>
                      Business Address <span className="text-[#8F3D19]">*</span>
                    </span>
                  </label>
                  <input
                    id="rfq-businessAddress"
                    type="text"
                    required
                    value={formData.businessAddress}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        businessAddress: e.target.value,
                      })
                    }
                    placeholder="Enter your business address"
                    className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF6EE] px-3 py-2 text-[12.5px] font-medium text-[#141C17] outline-none transition focus:border-[#0E4D1B] focus:bg-white"
                  />
                </div>

                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2.5">
                  <label
                    htmlFor="rfq-city"
                    className="flex shrink-0 items-center gap-1.5 text-[12px] font-extrabold text-[#141C17] sm:w-36"
                  >
                    <Building2 className="h-4 w-4 text-[#0E4D1B]" />
                    <span>
                      City <span className="text-[#8F3D19]">*</span>
                    </span>
                  </label>
                  <input
                    id="rfq-city"
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) =>
                      setFormData({ ...formData, city: e.target.value })
                    }
                    placeholder="Enter your city"
                    className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF6EE] px-3 py-2 text-[12.5px] font-medium text-[#141C17] outline-none transition focus:border-[#0E4D1B] focus:bg-white"
                  />
                </div>

                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2.5">
                  <label
                    htmlFor="rfq-zipCode"
                    className="flex shrink-0 items-center gap-1.5 text-[12px] font-extrabold text-[#141C17] sm:w-38"
                  >
                    <AtSign className="h-4 w-4 text-[#0E4D1B]" />
                    <span>
                      ZIP / Postal Code <span className="text-[#8F3D19]">*</span>
                    </span>
                  </label>
                  <input
                    id="rfq-zipCode"
                    type="text"
                    required
                    value={formData.zipCode}
                    onChange={(e) =>
                      setFormData({ ...formData, zipCode: e.target.value })
                    }
                    placeholder="Enter ZIP / postal code"
                    className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF6EE] px-3 py-2 text-[12.5px] font-medium text-[#141C17] outline-none transition focus:border-[#0E4D1B] focus:bg-white"
                  />
                </div>

                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2.5">
                  <label
                    htmlFor="rfq-country"
                    className="flex shrink-0 items-center gap-1.5 text-[12px] font-extrabold text-[#141C17] sm:w-36"
                  >
                    <Globe className="h-4 w-4 text-[#0E4D1B]" />
                    <span>
                      Country <span className="text-[#8F3D19]">*</span>
                    </span>
                  </label>
                  <div className="relative w-full">
                    <select
                      id="rfq-country"
                      required
                      value={formData.country}
                      onChange={(e) =>
                        setFormData({ ...formData, country: e.target.value })
                      }
                      className="w-full appearance-none rounded-lg border border-[#E5DEC9] bg-[#FAF6EE] px-3 py-2 pr-8 text-[12.5px] font-medium text-[#141C17] outline-none transition focus:border-[#0E4D1B] focus:bg-white"
                    >
                      <option value="">Select your country</option>
                      {COUNTRIES.map((country) => (
                        <option key={country} value={country}>
                          {country}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 h-4 w-4 -translate-y-1/2 text-[#0E4D1B]" />
                  </div>
                </div>

                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2.5">
                  <label
                    htmlFor="rfq-email"
                    className="flex shrink-0 items-center gap-1.5 text-[12px] font-extrabold text-[#141C17] sm:w-38"
                  >
                    <Mail className="h-4 w-4 text-[#0E4D1B]" />
                    <span>
                      Email Address <span className="text-[#8F3D19]">*</span>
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
                    placeholder="Enter your email address"
                    className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF6EE] px-3 py-2 text-[12.5px] font-medium text-[#141C17] outline-none transition focus:border-[#0E4D1B] focus:bg-white"
                  />
                </div>

                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2.5">
                  <label
                    htmlFor="rfq-phone"
                    className="flex shrink-0 items-center gap-1.5 text-[12px] font-extrabold text-[#141C17] sm:w-36"
                  >
                    <Phone className="h-4 w-4 text-[#0E4D1B]" />
                    <span>
                      Phone / WhatsApp <span className="text-[#8F3D19]">*</span>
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
                    placeholder="Enter your phone / WhatsApp number"
                    className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF6EE] px-3 py-2 text-[12.5px] font-medium text-[#141C17] outline-none transition focus:border-[#0E4D1B] focus:bg-white"
                  />
                </div>

                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2.5">
                  <label
                    htmlFor="rfq-product"
                    className="flex shrink-0 items-center gap-1.5 text-[12px] font-extrabold text-[#141C17] sm:w-38"
                  >
                    <Package className="h-4 w-4 text-[#0E4D1B]" />
                    <span>
                      Product of Interest <span className="text-[#8F3D19]">*</span>
                    </span>
                  </label>
                  <div className="relative w-full">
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
                      className="w-full appearance-none rounded-lg border border-[#E5DEC9] bg-[#FAF6EE] px-3 py-2 pr-8 text-[12.5px] font-medium text-[#141C17] outline-none transition focus:border-[#0E4D1B] focus:bg-white"
                    >
                      <option value="">Select product of interest</option>
                      {PRODUCT_OPTIONS.map((product) => (
                        <option key={product} value={product}>
                          {product}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 h-4 w-4 -translate-y-1/2 text-[#0E4D1B]" />
                  </div>
                </div>

                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2.5">
                  <label
                    htmlFor="rfq-grade"
                    className="flex shrink-0 items-center gap-1.5 text-[12px] font-extrabold text-[#141C17] sm:w-36"
                  >
                    <Award className="h-4 w-4 text-[#0E4D1B]" />
                    <span>
                      Date Grade <span className="text-[#8F3D19]">*</span>
                    </span>
                  </label>
                  <div className="relative w-full">
                    <select
                      id="rfq-grade"
                      required
                      value={formData.dateGrade}
                      onChange={(e) =>
                        setFormData({ ...formData, dateGrade: e.target.value })
                      }
                      className="w-full appearance-none rounded-lg border border-[#E5DEC9] bg-[#FAF6EE] px-3 py-2 pr-8 text-[12.5px] font-medium text-[#141C17] outline-none transition focus:border-[#0E4D1B] focus:bg-white"
                    >
                      <option value="">Select date grade</option>
                      {DATE_GRADES.map((grade) => (
                        <option key={grade} value={grade}>
                          {grade}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 h-4 w-4 -translate-y-1/2 text-[#0E4D1B]" />
                  </div>
                </div>

                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2.5">
                  <label
                    htmlFor="rfq-quantity"
                    className="flex shrink-0 items-center gap-1.5 text-[12px] font-extrabold text-[#141C17] sm:w-38"
                  >
                    <Ship className="h-4 w-4 text-[#0E4D1B]" />
                    <span>
                      Estimated Quantity <span className="text-[#8F3D19]">*</span>
                    </span>
                  </label>
                  <div className="relative w-full">
                    <select
                      id="rfq-quantity"
                      required
                      value={formData.estimatedQuantity}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          estimatedQuantity: e.target.value,
                        })
                      }
                      className="w-full appearance-none rounded-lg border border-[#E5DEC9] bg-[#FAF6EE] px-3 py-2 pr-8 text-[12.5px] font-medium text-[#141C17] outline-none transition focus:border-[#0E4D1B] focus:bg-white"
                    >
                      <option value="">
                        Select quantity (MT / 20ft / 40ft Container)
                      </option>
                      {ESTIMATED_QUANTITIES.map((qty) => (
                        <option key={qty} value={qty}>
                          {qty}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 h-4 w-4 -translate-y-1/2 text-[#0E4D1B]" />
                  </div>
                </div>

                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2.5">
                  <label
                    htmlFor="rfq-packing"
                    className="flex shrink-0 items-center gap-1.5 text-[12px] font-extrabold text-[#141C17] sm:w-36"
                  >
                    <Package className="h-4 w-4 text-[#0E4D1B]" />
                    <span>
                      Packing Required <span className="text-[#8F3D19]">*</span>
                    </span>
                  </label>
                  <div className="relative w-full">
                    <select
                      id="rfq-packing"
                      required
                      value={formData.packingRequired}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          packingRequired: e.target.value,
                        })
                      }
                      className="w-full appearance-none rounded-lg border border-[#E5DEC9] bg-[#FAF6EE] px-3 py-2 pr-8 text-[12.5px] font-medium text-[#141C17] outline-none transition focus:border-[#0E4D1B] focus:bg-white"
                    >
                      <option value="">Select packing</option>
                      {PACKING_OPTIONS.map((pack) => (
                        <option key={pack} value={pack}>
                          {pack}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 h-4 w-4 -translate-y-1/2 text-[#0E4D1B]" />
                  </div>
                </div>

                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2.5">
                  <label
                    htmlFor="rfq-port"
                    className="flex shrink-0 items-center gap-1.5 text-[12px] font-extrabold text-[#141C17] sm:w-38"
                  >
                    <Ship className="h-4 w-4 text-[#0E4D1B]" />
                    <span>
                      Preferred Port <span className="text-[#8F3D19]">*</span>
                    </span>
                  </label>
                  <input
                    id="rfq-port"
                    type="text"
                    required
                    value={formData.preferredPort}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        preferredPort: e.target.value,
                      })
                    }
                    placeholder="Enter preferred port / destination"
                    className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF6EE] px-3 py-2 text-[12.5px] font-medium text-[#141C17] outline-none transition focus:border-[#0E4D1B] focus:bg-white"
                  />
                </div>

                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2.5">
                  <label
                    htmlFor="rfq-incoterm"
                    className="flex shrink-0 items-center gap-1.5 text-[12px] font-extrabold text-[#141C17] sm:w-36"
                  >
                    <FileText className="h-4 w-4 text-[#0E4D1B]" />
                    <span>
                      Preferred Incoterm <span className="text-[#8F3D19]">*</span>
                    </span>
                  </label>
                  <div className="relative w-full">
                    <select
                      id="rfq-incoterm"
                      required
                      value={formData.preferredIncoterm}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          preferredIncoterm: e.target.value,
                        })
                      }
                      className="w-full appearance-none rounded-lg border border-[#E5DEC9] bg-[#FAF6EE] px-3 py-2 pr-8 text-[12.5px] font-medium text-[#141C17] outline-none transition focus:border-[#0E4D1B] focus:bg-white"
                    >
                      <option value="">Select incoterm (EXW, FOB, etc.)</option>
                      {INCOTERMS.map((term) => (
                        <option key={term} value={term}>
                          {term}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 h-4 w-4 -translate-y-1/2 text-[#0E4D1B]" />
                  </div>
                </div>

                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2.5">
                  <label
                    htmlFor="rfq-payment"
                    className="flex shrink-0 items-center gap-1.5 text-[12px] font-extrabold text-[#141C17] sm:w-38"
                  >
                    <CreditCard className="h-4 w-4 text-[#0E4D1B]" />
                    <span>
                      Payment Terms <span className="text-[#8F3D19]">*</span>
                    </span>
                  </label>
                  <div className="relative w-full">
                    <select
                      id="rfq-payment"
                      required
                      value={formData.paymentTerms}
                      onChange={(e) =>
                        setFormData({ ...formData, paymentTerms: e.target.value })
                      }
                      className="w-full appearance-none rounded-lg border border-[#E5DEC9] bg-[#FAF6EE] px-3 py-2 pr-8 text-[12.5px] font-medium text-[#141C17] outline-none transition focus:border-[#0E4D1B] focus:bg-white"
                    >
                      <option value="">Select payment terms</option>
                      {PAYMENT_TERMS.map((term) => (
                        <option key={term} value={term}>
                          {term}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 h-4 w-4 -translate-y-1/2 text-[#0E4D1B]" />
                  </div>
                </div>
              </div>

              <div className="mt-3 flex flex-col gap-1 sm:flex-row sm:items-start sm:gap-2.5">
                <label
                  htmlFor="rfq-message"
                  className="flex shrink-0 items-center gap-1.5 pt-2 text-[12px] font-extrabold text-[#141C17] sm:w-36"
                >
                  <MessageCircle className="h-4 w-4 text-[#0E4D1B]" />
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
                  className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF6EE] px-3 py-2 text-[12.5px] font-medium text-[#141C17] outline-none transition focus:border-[#0E4D1B] focus:bg-white"
                />
              </div>

              <div className="mt-3 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:gap-2.5">
                  <label
                    htmlFor="rfq-captcha"
                    className="flex shrink-0 items-center gap-1.5 text-[12px] font-extrabold text-[#141C17] sm:w-36"
                  >
                    <ShieldCheck className="h-4 w-4 text-[#0E4D1B]" />
                    <span>
                      Captcha Code <span className="text-[#8F3D19]">*</span>
                    </span>
                  </label>
                  <input
                    id="rfq-captcha"
                    type="text"
                    required
                    value={captchaInput}
                    onChange={(e) => setCaptchaInput(e.target.value)}
                    placeholder="Enter the code"
                    className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF6EE] px-3 py-2 text-[12.5px] font-medium text-[#141C17] outline-none transition focus:border-[#0E4D1B] focus:bg-white"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <div className="select-none rounded-lg border border-[#E5DEC9] bg-[#FAF6EE] px-4 py-1.5 font-mono text-[17px] font-black tracking-[0.26em] text-[#0E4D1B]">
                    {captchaCode}
                  </div>
                  <button
                    type="button"
                    onClick={handleRefreshCaptcha}
                    aria-label="Refresh captcha code"
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5DEC9] bg-white text-[#0E4D1B] transition hover:bg-[#FAF6EE]"
                  >
                    <RefreshCw className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-[#FAF6EE] px-4 py-2 text-center text-[11.5px] font-semibold italic text-[#0E4D1B]">
                <Lock className="h-4 w-4 shrink-0" />
                <span>
                  Your information is kept confidential &amp; secure and will only
                  be used for business communication.
                </span>
              </div>

              {status === "error" && (
                <p className="mt-3 rounded-lg border border-[#8F3D19]/30 bg-[#8F3D19]/10 px-4 py-2 text-[12px] font-bold text-[#8F3D19]">
                  {errorMsg}
                </p>
              )}

              {status === "submitted" && (
                <p className="mt-3 flex items-center gap-2 rounded-lg border border-[#0E4D1B]/25 bg-[#FAF6EE] px-4 py-2 text-[12px] font-bold text-[#0E4D1B]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>
                    Thank you! Your inquiry has been received. Our export team
                    will respond within one business day.
                  </span>
                </p>
              )}

              <button
                type="submit"
                className="mt-3.5 flex w-full items-center justify-center gap-2 rounded-xl border border-[#D9A136] bg-gradient-to-r from-[#072E11] via-[#0E4D1B] to-[#175C23] px-6 py-3 text-[15px] font-extrabold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
              >
                <Send className="h-4 w-4 text-[#F4B41A]" />
                <span>Submit Inquiry</span>
              </button>

              <div className="mt-2.5 flex items-center justify-center gap-2 text-center text-[11.5px] font-semibold italic text-[#1A241E]">
                <span className="hidden h-[1px] w-16 bg-[#E5DEC9] sm:block" />
                <Clock className="h-3.5 w-3.5 text-[#0E4D1B]" />
                <span>
                  Our team aims to respond to all business inquiries within one
                  business day.
                </span>
                <span className="hidden h-[1px] w-16 bg-[#E5DEC9] sm:block" />
              </div>
            </form>
          </div>
        </div>

        <div className="relative mt-4">
          <div
            aria-hidden="true"
            className="pointer-events-none h-5 w-full overflow-hidden leading-none"
          >
            <svg
              viewBox="0 0 1440 28"
              preserveAspectRatio="none"
              className="h-full w-full"
            >
              <path d="M0,18 Q720,0 1440,16 L1440,28 L0,28 Z" fill="#D9A136" />
            </svg>
          </div>
          <div className="bg-gradient-to-r from-[#062C0F] via-[#0E4D1B] to-[#062C0F] py-3.5 text-white">
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-4 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-[#D9A136]/60">
              {[
                { icon: Ship, label: "Bulk Export Supply\n(FCL Only)" },
                { icon: Award, label: "Export-Grade\nQuality" },
                { icon: Coins, label: "Competitive\nWholesale Pricing" },
                { icon: Globe, label: "Worldwide\nExport Solutions" },
                { icon: CalendarCheck, label: "Reliable Long-Term\nSupply" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center justify-center gap-2.5 px-2 text-left text-[12px] font-bold leading-tight"
                  >
                    <Icon className="h-6 w-6 shrink-0 text-[#F4B41A]" />
                    <span className="whitespace-pre-line">{item.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Head Office */}
      <section className="relative w-full overflow-hidden bg-[#FAF6EE] pt-10 font-sans">
        {/* <div className="pointer-events-none absolute -top-2 -left-4 z-10 hidden h-32 w-48 sm:block">
          <Image
            src="/footer-leaf.png"
            alt="Decorative palm leaf"
            fill
            sizes="192px"
            decoding="async"
            className="object-contain object-left-top"
          />
        </div>
        <div className="pointer-events-none absolute -top-2 -right-4 z-10 hidden h-32 w-48 sm:block">
          <Image
            src="/footer-leaf.png"
            alt="Decorative palm leaf"
            fill
            sizes="192px"
            decoding="async"
            className="-scale-x-100 object-contain object-left-top"
          />
        </div>

        <div
          aria-hidden="true"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 55%, rgba(0,0,0,0) 100%)",
            maskImage:
              "linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 55%, rgba(0,0,0,0) 100%)",
          }}
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-[26%] lg:block"
        >
          <Image
            src="/mobile-hero.jpg"
            alt="Pakistani dates in wooden bowl"
            fill
            sizes="26vw"
            decoding="async"
            className="object-cover object-left"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FAF6EE] via-transparent to-[#FAF6EE]/30" />
        </div> */}

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-3">
            <span className="h-[1.5px] w-16 bg-[#0E4D1B]/55 sm:w-24" />
            <div className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border-b-2 border-[#D9A136] bg-gradient-to-br from-[#175C23] to-[#072E11] text-white shadow-sm">
                <MapPin className="h-5 w-5" />
              </span>
              <h2 className="font-serif text-[32px] font-bold sm:text-[44px]">
                <span className="text-[#0E4D1B]">Our Head </span>
                <span className="text-[#8F3D19]">Office</span>
              </h2>
            </div>
            <span className="h-[1.5px] w-16 bg-[#0E4D1B]/55 sm:w-24" />
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
            <div className="flex flex-col overflow-hidden rounded-[20px] border border-[#EAE4D7] bg-white shadow-[0_10px_28px_rgba(14,77,27,0.08)] lg:col-span-4">
              <div className="flex items-center gap-3 rounded-br-[24px] bg-gradient-to-r from-[#072E11] via-[#0E4D1B] to-[#175C23] px-5 py-3.5 text-white shadow-xs">
                <Building2 className="h-7 w-7 shrink-0 text-[#F4B41A]" />
                <h3 className="font-serif text-[19px] font-bold tracking-[0.01em]">
                  JAK Gateway (Pvt.) Ltd.
                </h3>
              </div>
              <div className="m-5 flex flex-1 items-start gap-3 border-l-[3.5px] border-[#D9A136] pl-4 text-[14px] font-bold leading-[1.6] text-[#141C17]">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#0E4D1B]" />
                <p>
                  Flat 15, 2nd Floor, Ilaco House, State Life Building No.5,
                  <br />
                  Abdullah Haroon Road,
                  <br />
                  Saddar, Karachi – 74400, Sindh, Pakistan.
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-[20px] border border-[#EAE4D7] bg-white shadow-[0_10px_28px_rgba(14,77,27,0.08)] lg:col-span-4">
              <iframe
                title="JAK Gateway (Pvt.) Ltd. — Saddar, Karachi Google Map"
                src="https://www.google.com/maps?q=Abdullah+Haroon+Road,+Saddar,+Karachi,+Pakistan&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-64 w-full border-0 lg:h-full lg:min-h-[235px]"
              />
            </div>

            <div className="flex flex-col justify-between gap-4 rounded-[20px] border border-[#EAE4D7] bg-white p-5 shadow-[0_10px_28px_rgba(14,77,27,0.08)] lg:col-span-4">
              <div className="space-y-3.5">
                <div className="flex items-start gap-3 border-b border-[#EAE4D7] pb-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FAF6EE] text-[#0E4D1B]">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div className="text-left">
                    <p className="font-serif text-[17px] font-bold leading-tight text-[#0E4D1B]">
                      Location:
                    </p>
                    <p className="mt-0.5 text-[13.5px] font-semibold text-[#141C17]">
                      Karachi, Pakistan
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FAF6EE] text-[#0E4D1B]">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div className="text-left">
                    <p className="font-serif text-[17px] font-bold leading-tight text-[#0E4D1B]">
                      Business Hours:
                    </p>
                    <p className="mt-0.5 text-[13px] font-semibold leading-snug text-[#141C17]">
                      Monday – Saturday, 9:00 AM – 6:00 PM (PKT)
                    </p>
                  </div>
                </div>
              </div>

              <a
                href="https://maps.google.com/?q=Flat+15,+2nd+Floor,+Ilaco+House,+Abdullah+Haroon+Road,+Saddar,+Karachi,+Pakistan"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-[#D9A136] bg-gradient-to-r from-[#072E11] via-[#0E4D1B] to-[#175C23] px-5 py-3 text-[13.5px] font-extrabold text-white shadow-sm transition hover:brightness-105"
              >
                <MapPin className="h-4 w-4 text-[#F4B41A]" />
                <span>View on Google Maps</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="relative mt-8">
          <div
            aria-hidden="true"
            className="pointer-events-none h-7 w-full overflow-hidden leading-none"
          >
            <svg
              viewBox="0 0 1440 48"
              preserveAspectRatio="none"
              className="h-full w-full"
            >
              <path
                d="M0,34 Q720,4 1440,32 L1440,48 L0,48 Z"
                fill="#D9A136"
              />
              <path
                d="M0,41 Q720,13 1440,39 L1440,48 L0,48 Z"
                fill="#072E11"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* 5. Final CTA (Business Partnership) */}
      <section
        id="partnership-cta"
        className="w-full overflow-x-hidden bg-[#FBF9F5] py-5 sm:py-8 lg:py-9 font-sans"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="group/banner relative overflow-hidden rounded-2xl border border-[#1E4725] bg-[#072E11] text-white shadow-[0_12px_28px_rgba(7,46,17,0.18)] transition-shadow duration-300 hover:shadow-[0_18px_36px_rgba(7,46,17,0.25)] sm:rounded-3xl">
            {/* Desktop Container Ship Image Shifted Right */}
            <div className="pointer-events-none hidden h-full w-[58%] select-none lg:block lg:w-[60%] xl:w-[62%] lg:absolute lg:top-0 lg:right-0">
              <Image
                src="/cta-banner.jpg"
                alt="Container vessel at port for bulk export partnership"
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
                alt="Container vessel at port for bulk export partnership"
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
                        GLOBAL EXPORT PARTNERSHIP
                      </span>
                    </div>

                    <h2 className="mt-1.5 text-[23px] font-extrabold leading-[1.12] tracking-[-0.025em] text-white sm:text-[29px] xl:text-[32px]">
                      LET&apos;S BUILD A SUCCESSFUL
                      <br />
                      <span className="text-[#F5D227]">BUSINESS PARTNERSHIP</span>
                    </h2>

                    <p className="mt-1.5 text-[11.5px] font-medium leading-[1.45] text-[#E5EFE7] sm:text-[12.5px]">
                      Partner with Indus Dates for premium Pakistani dates,
                      dependable bulk export supply and long-term business
                      opportunities in global markets.
                    </p>
                  </div>

                  {/* Vertical Divider Right Next to Heading */}
                  <div className="hidden h-24 w-[1px] shrink-0 bg-white/25 lg:block" />

                  {/* Action Buttons Directly Beside Heading */}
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

                {/* Bottom 4-Item Tight Trust Strip */}
                <div className="mt-3 w-fit max-w-full rounded-lg border border-white/20 bg-[#06280E]/85 px-2.5 py-1.5 backdrop-blur-[2px] transition-colors duration-200 group-hover/banner:border-white/30">
                  <div className="grid grid-cols-2 gap-x-3 gap-y-2 sm:flex sm:items-center sm:gap-0 sm:divide-x sm:divide-white/20">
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
                          className={`group/item flex items-center gap-1.5 text-left ${
                            idx === 0
                              ? "sm:pr-2.5"
                              : idx === 3
                                ? "sm:pl-2.5"
                                : "sm:px-2.5"
                          }`}
                        >
                          <Icon
                            strokeWidth={2}
                            className="h-5 w-5 shrink-0 text-[#F5D227] transition-transform duration-200 group-hover/item:scale-110"
                          />
                          <span className="whitespace-nowrap text-[12px] font-bold leading-none text-white">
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