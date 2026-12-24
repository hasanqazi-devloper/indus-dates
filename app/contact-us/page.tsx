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
  const [showExtraFields, setShowExtraFields] = useState(false);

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
      {/* 1. Hero Banner – Contact US + 2 Home-Style Buttons + Trust Bar (UNCHANGED) */}
      <section className="relative w-full overflow-x-clip bg-[#FBF9F5] pb-6 lg:pb-7 font-sans">
        {/* ================= MOBILE LAYOUT (< lg) ================= */}
        <div className="block lg:hidden w-full">
          <div className="relative h-[215px] sm:h-[250px] w-full overflow-hidden bg-[#072E11]">
            <Image
              src="/hero1.jpeg"
              alt="Indus Dates container export and fresh Pakistani dates"
              fill
              priority
              unoptimized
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
                CONTACT US
              </span>
              <span className="h-[2px] w-4 bg-[#E6A03C]" />
            </div>

            <h1 className="mt-1.5 font-serif text-[26px] sm:text-[31px] font-bold tracking-[-0.025em] leading-[1.1]">
              <span className="block text-[#114E1D]">Your Next Shipment</span>
              <span className="block text-[#8F3D19]">Starts Here</span>
            </h1>

            <div className="mt-2 inline-block rounded-full bg-[#7A3B12] px-3.5 py-1 text-[10.5px] sm:text-[11px] font-bold tracking-[0.01em] text-[#F4B41A] shadow-2xs">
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
          <div className="relative min-h-[320px] xl:min-h-[340px] w-full overflow-hidden border-b border-[#1E4725] bg-[#072E11]">
            <Image
              src="/hero1.jpeg"
              alt="Indus Dates container export and fresh Pakistani dates"
              fill
              priority
              unoptimized
              decoding="async"
              sizes="100vw"
              className="object-cover object-[76%_58%]"
            />

            {/* Forest Green Left-to-Right Gradient Shadow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[5]"
              style={{
                background:
                  "linear-gradient(90deg, rgba(6,44,15,0.97) 0%, rgba(10,64,22,0.92) 36%, rgba(10,64,22,0.48) 54%, rgba(10,64,22,0) 68%)",
              }}
            />

            {/* Foreground Left Content */}
            <div className="relative z-10 mx-auto flex min-h-[320px] xl:min-h-[340px] max-w-7xl items-center px-14 pt-6 pb-12">
              <div className="max-w-[490px] space-y-2">
                <div className="flex items-center gap-2">
                  <span className="h-[2px] w-5 bg-[#E6A03C]" />
                  <span className="text-[10.5px] font-extrabold tracking-[0.14em] text-[#F4B41A] uppercase">
                    CONTACT US
                  </span>
                </div>

                <h1 className="font-serif text-[38px] xl:text-[42px] font-bold tracking-[-0.025em] leading-[1.08]">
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

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href="#quote-form"
                    className="group/btn inline-flex items-center gap-1.5 rounded-md bg-gradient-to-b from-[#1E7A2F] to-[#114E1D] border border-[#F4B41A]/40 px-4 py-2 text-xs font-bold text-white shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-md active:scale-[0.98]"
                  >
                    <span>Request a Quote</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#F4B41A] transition-transform duration-200 group-hover/btn:translate-x-1" />
                  </a>
                  <a
                    href="https://wa.me/923001276620"
                    target="_blank"
                    rel="noreferrer"
                    className="group/btn inline-flex items-center gap-1.5 rounded-md border border-white/50 bg-white/95 px-3.5 py-2 text-xs font-bold text-[#7A3B12] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F4B41A] hover:bg-white hover:shadow-sm active:scale-[0.98]"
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

      {/* 2. GET IN TOUCH (Reference Layout) */}
      <section className="w-full border-b border-[#E5DEC9] bg-[#FAF6EE] py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-4">
            <span className="h-[1.5px] w-16 bg-[#0E4D1B]/45 sm:w-28" />
            <h2 className="font-serif text-[28px] font-bold tracking-[-0.02em] text-[#0E4D1B] sm:text-[34px]">
              Get in Touch
            </h2>
            <span className="h-[1.5px] w-16 bg-[#0E4D1B]/45 sm:w-28" />
          </div>
          <p className="mt-1.5 text-center text-[13.5px] font-medium text-[#37433B]">
            We&apos;re here to help with your wholesale and export inquiries.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
            <a
              href="mailto:inquiry@indusdates.com"
              className="group flex items-center gap-3.5 rounded-2xl border border-[#DCE5DD] bg-white p-4 shadow-[0_6px_18px_rgba(14,77,27,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0E4D1B]"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#177A2C] to-[#0B4A18] text-white shadow-xs">
                <Mail className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <h3 className="text-[14px] font-extrabold text-[#111814]">
                  Email Us
                </h3>
                <p className="truncate text-[12.5px] font-semibold text-[#3C4840]">
                  inquiry@indusdates.com
                </p>
              </div>
            </a>

            <a
              href="tel:+923001276620"
              className="group flex items-center gap-3.5 rounded-2xl border border-[#DCE5DD] bg-white p-4 shadow-[0_6px_18px_rgba(14,77,27,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0E4D1B]"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#177A2C] to-[#0B4A18] text-white shadow-xs">
                <Phone className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <h3 className="text-[14px] font-extrabold text-[#111814]">
                  Call Us
                </h3>
                <p className="text-[12.5px] font-semibold text-[#3C4840]">
                  +92 300 1276620
                </p>
              </div>
            </a>

            <a
              href="https://wa.me/923001276620"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3.5 rounded-2xl border border-[#DCE5DD] bg-white p-4 shadow-[0_6px_18px_rgba(14,77,27,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0E4D1B]"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#177A2C] to-[#0B4A18] text-white shadow-xs">
                <MessageCircle className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <h3 className="text-[14px] font-extrabold text-[#111814]">
                  WhatsApp
                </h3>
                <p className="text-[12.5px] font-semibold text-[#3C4840]">
                  +92 300 1276620
                </p>
              </div>
            </a>

            <div className="flex items-center gap-3.5 rounded-2xl border border-[#DCE5DD] bg-white p-4 shadow-[0_6px_18px_rgba(14,77,27,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0E4D1B]">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#177A2C] to-[#0B4A18] text-white shadow-xs">
                <Handshake className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <h3 className="text-[14px] font-extrabold text-[#111814]">
                  Business Inquiries
                </h3>
                <p className="text-[11.5px] font-medium leading-snug text-[#3C4840]">
                  We welcome importers, wholesalers and distributors worldwide.
                </p>
              </div>
            </div>
          </div>

          {/* Secondary Direct Lines Strip */}
          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E5DEC9] bg-white px-4 py-2.5 text-[12px] font-semibold text-[#243028]">
            <div className="flex flex-wrap items-center gap-4">
              <span>
                🇵🇰 PK:{" "}
                <a href="tel:+923001276620" className="font-bold text-[#0E4D1B] hover:underline">
                  +92 300 1276620
                </a>
              </span>
              <span>
                🇺🇸 USA:{" "}
                <a href="tel:+15126786123" className="font-bold text-[#0E4D1B] hover:underline">
                  +1 512 678 6123
                </a>
              </span>
              <span className="inline-flex items-center gap-1">
                <Printer className="h-3.5 w-3.5 text-[#0E4D1B]" /> Fax: +1 737 727 4774
              </span>
            </div>
            <span className="text-[11.5px] text-[#536057]">
              Mon – Sat, 9:00 AM – 6:00 PM (PKT)
            </span>
          </div>
        </div>
      </section>

      {/* 3. REQUEST A QUOTE (Reference Split Photo + Form Card) */}
      <section id="quote-form" className="w-full bg-[#FBF9F5] py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Left Framed Photo Card */}
            <div className="lg:col-span-5">
              <div className="relative h-full min-h-[300px] overflow-hidden rounded-3xl border border-[#D8E2D9] bg-white shadow-[0_12px_28px_rgba(14,77,27,0.1)]">
                <Image
                  src="/mobile-hero.jpg"
                  alt="Fresh Pakistani Aseel dates in woven basket with palm trees"
                  fill
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center"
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
              className="rounded-3xl border border-[#D8E2D9] bg-white p-5 shadow-[0_12px_28px_rgba(14,77,27,0.1)] sm:p-7 lg:col-span-7"
            >
              <div className="flex items-start gap-3.5 border-b border-[#EAE4D7] pb-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#177A2C] to-[#0B4A18] text-white shadow-xs">
                  <FileText className="h-6 w-6" />
                </span>
                <div>
                  <h2 className="font-serif text-[26px] font-bold leading-tight text-[#111814] sm:text-[30px]">
                    Request a Quote
                  </h2>
                  <p className="mt-0.5 text-[13px] font-medium text-[#47534B]">
                    Share your requirements and our export team will get back to
                    you with a competitive quotation.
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
                    placeholder="Enter your name"
                    className="w-full rounded-full border border-[#CBD5CD] bg-[#FAFBF9] px-4 py-2 text-[12.5px] text-[#141C17] outline-none transition focus:border-[#0E4D1B] focus:bg-white"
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
                    className="w-full rounded-full border border-[#CBD5CD] bg-[#FAFBF9] px-4 py-2 text-[12.5px] text-[#141C17] outline-none transition focus:border-[#0E4D1B] focus:bg-white"
                  />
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
                    placeholder="Enter your email"
                    className="w-full rounded-full border border-[#CBD5CD] bg-[#FAFBF9] px-4 py-2 text-[12.5px] text-[#141C17] outline-none transition focus:border-[#0E4D1B] focus:bg-white"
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
                      setFormData({ ...formData, phoneWhatsapp: e.target.value })
                    }
                    placeholder="Enter phone number"
                    className="w-full rounded-full border border-[#CBD5CD] bg-[#FAFBF9] px-4 py-2 text-[12.5px] text-[#141C17] outline-none transition focus:border-[#0E4D1B] focus:bg-white"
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
                      className="w-full appearance-none rounded-full border border-[#CBD5CD] bg-[#FAFBF9] px-4 py-2 pr-9 text-[12.5px] text-[#141C17] outline-none transition focus:border-[#0E4D1B] focus:bg-white"
                    >
                      <option value="">Select your country</option>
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
                    htmlFor="rfq-product"
                    className="mb-1 flex items-center gap-1.5 text-[12px] font-bold text-[#1B241E]"
                  >
                    <Package className="h-3.5 w-3.5 text-[#C82333]" />
                    <span>
                      Product <span className="text-[#C82333]">*</span>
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
                      className="w-full appearance-none rounded-full border border-[#CBD5CD] bg-[#FAFBF9] px-4 py-2 pr-9 text-[12.5px] text-[#141C17] outline-none transition focus:border-[#0E4D1B] focus:bg-white"
                    >
                      <option value="">Select product</option>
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
                    <span>
                      Date Grade <span className="text-[#C82333]">*</span>
                    </span>
                  </label>
                  <div className="relative">
                    <select
                      id="rfq-grade"
                      required
                      value={formData.dateGrade}
                      onChange={(e) =>
                        setFormData({ ...formData, dateGrade: e.target.value })
                      }
                      className="w-full appearance-none rounded-full border border-[#CBD5CD] bg-[#FAFBF9] px-4 py-2 pr-9 text-[12.5px] text-[#141C17] outline-none transition focus:border-[#0E4D1B] focus:bg-white"
                    >
                      <option value="">Select grade</option>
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
                    <span>
                      Required Quantity <span className="text-[#C82333]">*</span>
                    </span>
                  </label>
                  <div className="relative">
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
                      className="w-full appearance-none rounded-full border border-[#CBD5CD] bg-[#FAFBF9] px-4 py-2 pr-9 text-[12.5px] text-[#141C17] outline-none transition focus:border-[#0E4D1B] focus:bg-white"
                    >
                      <option value="">Enter quantity (e.g. 1 × 40ft)</option>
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
                    <span>
                      Packaging Requirements{" "}
                      <span className="text-[#C82333]">*</span>
                    </span>
                  </label>
                  <div className="relative">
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
                      className="w-full appearance-none rounded-full border border-[#CBD5CD] bg-[#FAFBF9] px-4 py-2 pr-9 text-[12.5px] text-[#141C17] outline-none transition focus:border-[#0E4D1B] focus:bg-white"
                    >
                      <option value="">Select packaging</option>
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
                    <span>
                      Destination Port <span className="text-[#C82333]">*</span>
                    </span>
                  </label>
                  <input
                    id="rfq-port"
                    type="text"
                    required
                    value={formData.preferredPort}
                    onChange={(e) =>
                      setFormData({ ...formData, preferredPort: e.target.value })
                    }
                    placeholder="Enter destination port"
                    className="w-full rounded-full border border-[#CBD5CD] bg-[#FAFBF9] px-4 py-2 text-[12.5px] text-[#141C17] outline-none transition focus:border-[#0E4D1B] focus:bg-white"
                  />
                </div>
              </div>

              {/* Optional Extended Trade Fields Toggle */}
              <div className="mt-3">
                <button
                  type="button"
                  onClick={() => setShowExtraFields((prev) => !prev)}
                  className="text-[11.5px] font-extrabold text-[#0E4D1B] underline underline-offset-4 hover:text-[#8F3D19] cursor-pointer"
                >
                  {showExtraFields
                    ? "Hide Business Address, Incoterms & Payment Terms"
                    : "+ Add Business Address, Incoterms & Payment Terms"}
                </button>

                {showExtraFields && (
                  <div className="mt-3 grid grid-cols-1 gap-3 rounded-2xl border border-[#EAE4D7] bg-[#FAF6EE] p-3.5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="rfq-businessType"
                        className="mb-1 flex items-center gap-1.5 text-[11.5px] font-bold text-[#1B241E]"
                      >
                        <Briefcase className="h-3.5 w-3.5 text-[#0E4D1B]" />
                        <span>Business Type</span>
                      </label>
                      <select
                        id="rfq-businessType"
                        value={formData.businessType}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            businessType: e.target.value,
                          })
                        }
                        className="w-full rounded-lg border border-[#CBD5CD] bg-white px-3 py-1.5 text-[12px]"
                      >
                        <option value="">Select business type</option>
                        {BUSINESS_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="rfq-incoterm"
                        className="mb-1 flex items-center gap-1.5 text-[11.5px] font-bold text-[#1B241E]"
                      >
                        <FileText className="h-3.5 w-3.5 text-[#0E4D1B]" />
                        <span>Preferred Incoterm</span>
                      </label>
                      <select
                        id="rfq-incoterm"
                        value={formData.preferredIncoterm}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            preferredIncoterm: e.target.value,
                          })
                        }
                        className="w-full rounded-lg border border-[#CBD5CD] bg-white px-3 py-1.5 text-[12px]"
                      >
                        <option value="">Select incoterm</option>
                        {INCOTERMS.map((term) => (
                          <option key={term} value={term}>
                            {term}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="rfq-payment"
                        className="mb-1 flex items-center gap-1.5 text-[11.5px] font-bold text-[#1B241E]"
                      >
                        <CreditCard className="h-3.5 w-3.5 text-[#0E4D1B]" />
                        <span>Payment Terms</span>
                      </label>
                      <select
                        id="rfq-payment"
                        value={formData.paymentTerms}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            paymentTerms: e.target.value,
                          })
                        }
                        className="w-full rounded-lg border border-[#CBD5CD] bg-white px-3 py-1.5 text-[12px]"
                      >
                        <option value="">Select payment terms</option>
                        {PAYMENT_TERMS.map((term) => (
                          <option key={term} value={term}>
                            {term}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="rfq-city"
                        className="mb-1 flex items-center gap-1.5 text-[11.5px] font-bold text-[#1B241E]"
                      >
                        <AtSign className="h-3.5 w-3.5 text-[#0E4D1B]" />
                        <span>City &amp; Postal Code</span>
                      </label>
                      <input
                        id="rfq-city"
                        type="text"
                        value={`${formData.city}${formData.zipCode ? ` ${formData.zipCode}` : ""}`}
                        onChange={(e) =>
                          setFormData({ ...formData, city: e.target.value })
                        }
                        placeholder="City / Postal code"
                        className="w-full rounded-lg border border-[#CBD5CD] bg-white px-3 py-1.5 text-[12px]"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-3.5">
                <label
                  htmlFor="rfq-message"
                  className="mb-1 flex items-center gap-1.5 text-[12px] font-bold text-[#1B241E]"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#0E4D1B]" />
                  <span>Additional Message (Optional)</span>
                </label>
                <textarea
                  id="rfq-message"
                  rows={2}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Tell us more about your requirements..."
                  className="w-full rounded-2xl border border-[#CBD5CD] bg-[#FAFBF9] px-4 py-2 text-[12.5px] text-[#141C17] outline-none transition focus:border-[#0E4D1B] focus:bg-white"
                />
              </div>

              {/* Compact Captcha Row */}
              <div className="mt-3.5 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-1 items-center gap-2">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#0E4D1B]" />
                  <input
                    id="rfq-captcha"
                    type="text"
                    required
                    value={captchaInput}
                    onChange={(e) => setCaptchaInput(e.target.value)}
                    placeholder="Enter 5-digit code"
                    className="w-full rounded-full border border-[#CBD5CD] bg-[#FAFBF9] px-4 py-1.5 text-[12px] outline-none focus:border-[#0E4D1B] focus:bg-white"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <div className="select-none rounded-lg border border-[#D8E2D9] bg-[#FAF6EE] px-3.5 py-1 font-mono text-[15px] font-black tracking-[0.22em] text-[#0E4D1B]">
                    {captchaCode}
                  </div>
                  <button
                    type="button"
                    onClick={handleRefreshCaptcha}
                    aria-label="Refresh captcha code"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#CBD5CD] bg-white text-[#0E4D1B] hover:bg-[#FAF6EE] cursor-pointer"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {status === "error" && (
                <p className="mt-3 rounded-xl border border-[#8F3D19]/30 bg-[#8F3D19]/10 px-4 py-2 text-[12px] font-bold text-[#8F3D19]">
                  {errorMsg}
                </p>
              )}

              {status === "submitted" && (
                <p className="mt-3 flex items-center gap-2 rounded-xl border border-[#0E4D1B]/25 bg-[#FAF6EE] px-4 py-2 text-[12px] font-bold text-[#0E4D1B]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>
                    Thank you! Your inquiry has been received. Our export team
                    will respond within one business day.
                  </span>
                </p>
              )}

              <button
                type="submit"
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0B4A18] via-[#136B24] to-[#0B4A18] px-6 py-3 text-[14.5px] font-extrabold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 cursor-pointer"
              >
                <Send className="h-4 w-4 text-[#F4B41A]" />
                <span>Submit Inquiry</span>
              </button>

              <p className="mt-2.5 flex items-center justify-center gap-1.5 text-[11px] font-medium text-[#525E56]">
                <Lock className="h-3.5 w-3.5 text-[#0E4D1B]" />
                <span>
                  Confidential export inquiry · Response within 1 business day.
                </span>
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* 4. OUR HEAD OFFICE (Reference Horizontal 3-Column Card) */}
      <section className="w-full border-t border-[#E5DEC9] bg-[#FAF6EE] py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 rounded-3xl border border-[#D8E2D9] bg-white p-5 shadow-[0_10px_24px_rgba(14,77,27,0.08)] lg:grid-cols-12 lg:items-center lg:p-6">
            {/* Left Address */}
            <div className="space-y-2 lg:col-span-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0E4D1B] text-[#F4B41A]">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-serif text-2xl font-bold leading-tight text-[#111814]">
                    Our Head Office
                  </h2>
                  <p className="text-[12.5px] font-extrabold text-[#0E4D1B]">
                    JAK Gateway (Pvt.) Ltd.
                  </p>
                </div>
              </div>
              <p className="border-l-[3px] border-[#D9A136] pl-3 text-[12.5px] font-semibold leading-relaxed text-[#2C372F]">
                Flat 15, 2nd Floor, Ilaco House, State Life Building No.5,
                Abdullah Haroon Road, Saddar, Karachi – 74400, Sindh, Pakistan.
              </p>
            </div>

            {/* Middle Map */}
            <div className="overflow-hidden rounded-2xl border border-[#E5DEC9] lg:col-span-5">
              <iframe
                title="JAK Gateway (Pvt.) Ltd. — Saddar, Karachi Google Map"
                src="https://www.google.com/maps?q=Abdullah+Haroon+Road,+Saddar,+Karachi,+Pakistan&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-44 w-full border-0 sm:h-48"
              />
            </div>

            {/* Right Metadata + CTA */}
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
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#072E11] via-[#0E4D1B] to-[#175C23] px-4 py-2.5 text-[12.5px] font-extrabold text-white shadow-xs transition hover:brightness-105"
              >
                <span>View on Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#F4B41A]" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Final CTA (Business Partnership — UNCHANGED) */}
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
                unoptimized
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
                unoptimized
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