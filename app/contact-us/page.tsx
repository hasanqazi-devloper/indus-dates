"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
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
    <main className="w-full overflow-x-hidden bg-[#FAF7F0] font-sans text-[#141C17]">
      {/* ========================================================= */}
      {/* 1. Hero Banner – Contact US (No Button)                   */}
      {/* ========================================================= */}
      <section className="relative w-full overflow-hidden bg-[#02300C] font-sans text-white">
        {/* Background Image */}
        <Image
          src="/hero.jpg"
          alt="Indus Dates container export and fresh Pakistani dates"
          fill
          priority
          sizes="100vw"
          decoding="async"
          className="object-cover object-right md:object-center"
        />

        {/* Strong Left Emerald Gradient fading to Clear Right */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#01290A] via-[#033A10]/92 md:via-[#033A10]/65 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#01290A]/65 via-transparent to-transparent md:hidden"
        />

        {/* Top Concave White Arch (Matches Header Curve) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-6 overflow-hidden leading-none sm:h-9 md:h-11"
        >
          <svg
            viewBox="0 0 1440 70"
            preserveAspectRatio="none"
            className="h-full w-full fill-white"
          >
            <path d="M0,0 L1440,0 L1440,12 Q720,74 0,12 Z" />
          </svg>
        </div>

        {/* Content */}
        <div className="relative z-20 mx-auto flex min-h-[380px] max-w-7xl items-center px-5 pt-16 pb-12 sm:min-h-[430px] sm:px-6 sm:pt-20 sm:pb-16 lg:min-h-[470px] lg:px-8">
          <div className="max-w-[580px] text-left">
            <div className="flex items-center gap-3">
              <span className="text-[12.5px] font-extrabold uppercase tracking-[0.14em] text-white sm:text-[14px]">
                CONTACT US
              </span>
              <span className="h-[3.5px] w-12 rounded-full bg-[#F7CE18]" />
            </div>

            <h1 className="mt-2 font-serif text-[36px] font-bold uppercase leading-[1.03] tracking-[-0.02em] drop-shadow-[0_3px_12px_rgba(0,0,0,0.45)] sm:text-[52px] lg:text-[60px]">
              <span className="block whitespace-nowrap text-white">
                YOUR NEXT SHIPMENT
              </span>
              <span className="block text-[#F7CE18]">STARTS HERE</span>
            </h1>

            <p className="mt-3 text-[17px] font-bold italic leading-snug text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)] sm:text-[22px]">
              Ready to Make Indus Dates Your Next Trusted Supplier?
            </p>

            <div className="mt-2.5 h-[3.5px] w-28 rounded-full bg-[#E12D26]" />

            <p className="mt-3.5 max-w-[500px] text-[14px] font-medium leading-[1.62] text-white/95 drop-shadow-[0_1px_5px_rgba(0,0,0,0.4)] sm:text-[16px]">
              From premium Pakistani Aseel Dates to full-container export orders,
              let&apos;s discuss your requirements and turn your next sourcing
              opportunity into a successful business partnership.
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 2. Get in Touch + 4 Contact Cards                         */}
      {/* ========================================================= */}
      <section className="relative w-full overflow-hidden bg-[#033A10] font-sans">
        {/* Top Cream Area with Right-Side Dates Photo */}
        <div className="relative bg-[#FAF7EE] pt-8 pb-16 sm:pt-11 sm:pb-20">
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
            <div className="absolute inset-0 bg-gradient-to-t from-[#FAF7EE]/65 via-transparent to-transparent" />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl text-left">
              <div className="flex items-center gap-3">
                <span className="h-[1.5px] w-12 bg-[#064A16]/75" />
                <span className="text-[12.5px] font-extrabold tracking-[0.04em] text-[#064A16] sm:text-[14px]">
                  Get in Touch
                </span>
                <span className="h-[1.5px] w-12 bg-[#064A16]/75" />
              </div>

              <h2 className="mt-2 font-serif text-[34px] font-bold leading-[1.06] tracking-[-0.02em] sm:text-[48px]">
                <span className="text-[#044714]">Get in Touch. </span>
                <span className="text-[#8E110B]">Let&apos;s Make It Happen.</span>
              </h2>

              <div className="mt-3 flex items-start gap-3 border-l-[4px] border-[#F7CE18] pl-3.5">
                <p className="max-w-xl text-[14px] font-semibold leading-[1.6] text-[#141C17] sm:text-[16px]">
                  From product selection to container orders, connect with our
                  team to discuss your requirements, receive a quotation and
                  secure your next supply of premium Pakistani dates.
                </p>
              </div>
            </div>
          </div>

          {/* Curved Gold Wave Divider */}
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
                fill="#F7CE18"
              />
              <path
                d="M0,45 Q720,12 1440,43 L1440,56 L0,56 Z"
                fill="#033A10"
              />
            </svg>
          </div>
        </div>

        {/* Emerald Strip + 4 Contact Cards */}
        <div className="relative z-10 bg-gradient-to-b from-[#033A10] to-[#022B0C] px-4 pt-3 pb-10 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {/* Card 1: Email Our Team */}
              <div className="flex flex-col justify-between rounded-[22px] border border-[#E5DEC9] bg-[#FAF8F2] p-4 shadow-[0_12px_28px_rgba(0,0,0,0.25)]">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-r-[3px] border-[#F7CE18] bg-gradient-to-br from-[#0A5E1D] to-[#03300D] text-white shadow-sm">
                    <Mail className="h-5 w-5" />
                  </div>
                  <span className="h-9 w-[2px] bg-[#E5A923]" />
                  <h3 className="font-serif text-[19px] font-bold text-[#044714]">
                    Email Our Team
                  </h3>
                </div>
                <a
                  href="mailto:inquiry@indusdates.com"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-[#EAE8DC] px-3 py-2.5 text-[13px] font-extrabold text-[#111814] underline decoration-[#044714]/50 transition hover:bg-[#DFDCCF]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#044714]" />
                  <span>inquiry@indusdates.com</span>
                </a>
              </div>

              {/* Card 2: Speak With Us */}
              <div className="flex flex-col justify-between rounded-[22px] border border-[#E5DEC9] bg-[#FAF8F2] p-4 shadow-[0_12px_28px_rgba(0,0,0,0.25)]">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-r-[3px] border-[#F7CE18] bg-gradient-to-br from-[#0A5E1D] to-[#03300D] text-white shadow-sm">
                    <Phone className="h-5 w-5" />
                  </div>
                  <span className="h-9 w-[2px] bg-[#E5A923]" />
                  <h3 className="font-serif text-[19px] font-bold text-[#044714]">
                    Speak With Us
                  </h3>
                </div>
                <div className="mt-3 space-y-1.5 text-[12px] font-bold text-[#141C17]">
                  <div className="flex items-center justify-between rounded-lg bg-[#EAE8DC] px-2.5 py-1.5">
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
                  <div className="flex items-center justify-between rounded-lg bg-[#EAE8DC] px-2.5 py-1.5">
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
                  <div className="flex items-center justify-between rounded-lg bg-[#EAE8DC] px-2.5 py-1.5">
                    <span className="inline-flex items-center gap-1.5">
                      <Printer className="h-3.5 w-3.5 text-[#044714]" />
                      <span>Fax:</span>
                    </span>
                    <span className="font-extrabold">+1 737 727 4774</span>
                  </div>
                </div>
              </div>

              {/* Card 3: Chat on WhatsApp */}
              <div className="flex flex-col justify-between rounded-[22px] border border-[#E5DEC9] bg-[#FAF8F2] p-4 shadow-[0_12px_28px_rgba(0,0,0,0.25)]">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-r-[3px] border-[#F7CE18] bg-gradient-to-br from-[#0A5E1D] to-[#03300D] text-white shadow-sm">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <span className="h-9 w-[2px] bg-[#E5A923]" />
                  <h3 className="font-serif text-[19px] font-bold text-[#044714]">
                    Chat on WhatsApp
                  </h3>
                </div>
                <a
                  href="https://wa.me/923001276620"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-[#EAE8DC] px-3 py-2.5 text-[13.5px] font-extrabold text-[#111814] transition hover:bg-[#DFDCCF]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#0B7A0C]" />
                  <span>+92 300 1276620</span>
                </a>
              </div>

              {/* Card 4: Global Business Partnerships */}
              <div className="flex flex-col justify-between rounded-[22px] border border-[#E5DEC9] bg-[#FAF8F2] p-4 shadow-[0_12px_28px_rgba(0,0,0,0.25)]">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-r-[3px] border-[#F7CE18] bg-gradient-to-br from-[#0A5E1D] to-[#03300D] text-white shadow-sm">
                    <Handshake className="h-5 w-5" />
                  </div>
                  <span className="h-9 w-[2px] bg-[#E5A923]" />
                  <h3 className="font-serif text-[17.5px] font-bold leading-tight text-[#044714]">
                    Global Business Partnerships
                  </h3>
                </div>
                <p className="mt-3 rounded-xl bg-[#EAE8DC] px-3 py-2.5 text-[12.5px] font-semibold leading-snug text-[#141C17]">
                  Importers, wholesalers, distributors and private-label buyers
                  worldwide.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 3. Request a Quote Form                                   */}
      {/* ========================================================= */}
      <section
        id="quote-form"
        className="relative w-full overflow-hidden bg-[#FAF7EE] font-sans"
      >
        {/* Top Decorative Palm Leaves */}
        <div className="pointer-events-none absolute -top-2 -left-4 z-10 hidden h-32 w-48 sm:block">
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

        {/* Left Port + Wooden Bowl Dates Backdrop */}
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
            src="/hero.jpg"
            alt="Container vessel and Pakistani dates bowl"
            fill
            sizes="32vw"
            decoding="async"
            className="object-cover object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FAF7EE]/80 via-transparent to-[#FAF7EE]/30" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-9 pb-7 sm:px-6 lg:px-8">
          {/* Heading */}
          <div className="text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="h-[1.5px] w-16 bg-[#044714]/55 sm:w-24" />
              <div className="inline-flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border-b-2 border-[#F7CE18] bg-gradient-to-br from-[#0A5E1D] to-[#03300D] text-white shadow-sm">
                  <FileText className="h-5 w-5" />
                </span>
                <h2 className="font-serif text-[32px] font-bold sm:text-[44px]">
                  <span className="text-[#044714]">Request a </span>
                  <span className="text-[#9A1B12]">Quote</span>
                </h2>
              </div>
              <span className="h-[1.5px] w-16 bg-[#044714]/55 sm:w-24" />
            </div>

            <div className="mx-auto mt-2.5 flex max-w-2xl items-center justify-center gap-2.5 border-l-[4px] border-[#F7CE18] pl-3 text-left sm:text-center">
              <p className="text-[13px] font-semibold italic text-[#141C17] sm:text-[15px]">
                &ldquo;Submit your inquiry, and our export team will get back to
                you with a competitive, tailored quotation based on your product
                specifications and business requirements.&rdquo;
              </p>
            </div>
          </div>

          {/* Form Container */}
          <div className="mt-6 lg:grid lg:grid-cols-12">
            <div className="hidden lg:col-span-3 lg:block" />

            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[#DFD5C0] bg-[#FAF8F2]/95 p-4 shadow-[0_12px_32px_rgba(4,71,20,0.09)] backdrop-blur-[2px] sm:p-6 lg:col-span-9"
            >
              <div className="grid grid-cols-1 gap-x-6 gap-y-3 md:grid-cols-2">
                {/* Full Name */}
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2.5">
                  <label
                    htmlFor="rfq-fullName"
                    className="flex shrink-0 items-center gap-1.5 text-[12px] font-extrabold text-[#141C17] sm:w-36"
                  >
                    <User className="h-4 w-4 text-[#0B7A0C]" />
                    <span>
                      Full Name <span className="text-[#C8231A]">*</span>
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
                    className="w-full rounded-md border border-[#CFC6B4] bg-white px-3 py-2 text-[12.5px] font-medium text-[#141C17] outline-none transition focus:border-[#044714]"
                  />
                </div>

                {/* Company Name */}
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2.5">
                  <label
                    htmlFor="rfq-companyName"
                    className="flex shrink-0 items-center gap-1.5 text-[12px] font-extrabold text-[#141C17] sm:w-38"
                  >
                    <Building2 className="h-4 w-4 text-[#0B7A0C]" />
                    <span>
                      Company Name <span className="text-[#C8231A]">*</span>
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
                    className="w-full rounded-md border border-[#CFC6B4] bg-white px-3 py-2 text-[12.5px] font-medium text-[#141C17] outline-none transition focus:border-[#044714]"
                  />
                </div>

                {/* Business Type */}
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2.5">
                  <label
                    htmlFor="rfq-businessType"
                    className="flex shrink-0 items-center gap-1.5 text-[12px] font-extrabold text-[#141C17] sm:w-36"
                  >
                    <Briefcase className="h-4 w-4 text-[#0B7A0C]" />
                    <span>
                      Business Type <span className="text-[#C8231A]">*</span>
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
                      className="w-full appearance-none rounded-md border border-[#CFC6B4] bg-white px-3 py-2 pr-8 text-[12.5px] font-medium text-[#141C17] outline-none transition focus:border-[#044714]"
                    >
                      <option value="">Select business type</option>
                      {BUSINESS_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 h-4 w-4 -translate-y-1/2 text-[#044714]" />
                  </div>
                </div>

                {/* Business Address */}
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2.5">
                  <label
                    htmlFor="rfq-businessAddress"
                    className="flex shrink-0 items-center gap-1.5 text-[12px] font-extrabold text-[#141C17] sm:w-38"
                  >
                    <MapPin className="h-4 w-4 text-[#0B7A0C]" />
                    <span>
                      Business Address <span className="text-[#C8231A]">*</span>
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
                    className="w-full rounded-md border border-[#CFC6B4] bg-white px-3 py-2 text-[12.5px] font-medium text-[#141C17] outline-none transition focus:border-[#044714]"
                  />
                </div>

                {/* City */}
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2.5">
                  <label
                    htmlFor="rfq-city"
                    className="flex shrink-0 items-center gap-1.5 text-[12px] font-extrabold text-[#141C17] sm:w-36"
                  >
                    <Building2 className="h-4 w-4 text-[#0B7A0C]" />
                    <span>
                      City <span className="text-[#C8231A]">*</span>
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
                    className="w-full rounded-md border border-[#CFC6B4] bg-white px-3 py-2 text-[12.5px] font-medium text-[#141C17] outline-none transition focus:border-[#044714]"
                  />
                </div>

                {/* ZIP / Postal Code */}
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2.5">
                  <label
                    htmlFor="rfq-zipCode"
                    className="flex shrink-0 items-center gap-1.5 text-[12px] font-extrabold text-[#141C17] sm:w-38"
                  >
                    <AtSign className="h-4 w-4 text-[#0B7A0C]" />
                    <span>
                      ZIP / Postal Code <span className="text-[#C8231A]">*</span>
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
                    className="w-full rounded-md border border-[#CFC6B4] bg-white px-3 py-2 text-[12.5px] font-medium text-[#141C17] outline-none transition focus:border-[#044714]"
                  />
                </div>

                {/* Country */}
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2.5">
                  <label
                    htmlFor="rfq-country"
                    className="flex shrink-0 items-center gap-1.5 text-[12px] font-extrabold text-[#141C17] sm:w-36"
                  >
                    <Globe className="h-4 w-4 text-[#0B7A0C]" />
                    <span>
                      Country <span className="text-[#C8231A]">*</span>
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
                      className="w-full appearance-none rounded-md border border-[#CFC6B4] bg-white px-3 py-2 pr-8 text-[12.5px] font-medium text-[#141C17] outline-none transition focus:border-[#044714]"
                    >
                      <option value="">Select your country</option>
                      {COUNTRIES.map((country) => (
                        <option key={country} value={country}>
                          {country}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 h-4 w-4 -translate-y-1/2 text-[#044714]" />
                  </div>
                </div>

                {/* Email Address */}
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2.5">
                  <label
                    htmlFor="rfq-email"
                    className="flex shrink-0 items-center gap-1.5 text-[12px] font-extrabold text-[#141C17] sm:w-38"
                  >
                    <Mail className="h-4 w-4 text-[#0B7A0C]" />
                    <span>
                      Email Address <span className="text-[#C8231A]">*</span>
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
                    className="w-full rounded-md border border-[#CFC6B4] bg-white px-3 py-2 text-[12.5px] font-medium text-[#141C17] outline-none transition focus:border-[#044714]"
                  />
                </div>

                {/* Phone / WhatsApp */}
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2.5">
                  <label
                    htmlFor="rfq-phone"
                    className="flex shrink-0 items-center gap-1.5 text-[12px] font-extrabold text-[#141C17] sm:w-36"
                  >
                    <Phone className="h-4 w-4 text-[#0B7A0C]" />
                    <span>
                      Phone / WhatsApp <span className="text-[#C8231A]">*</span>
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
                    className="w-full rounded-md border border-[#CFC6B4] bg-white px-3 py-2 text-[12.5px] font-medium text-[#141C17] outline-none transition focus:border-[#044714]"
                  />
                </div>

                {/* Product of Interest */}
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2.5">
                  <label
                    htmlFor="rfq-product"
                    className="flex shrink-0 items-center gap-1.5 text-[12px] font-extrabold text-[#141C17] sm:w-38"
                  >
                    <Package className="h-4 w-4 text-[#0B7A0C]" />
                    <span>
                      Product of Interest <span className="text-[#C8231A]">*</span>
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
                      className="w-full appearance-none rounded-md border border-[#CFC6B4] bg-white px-3 py-2 pr-8 text-[12.5px] font-medium text-[#141C17] outline-none transition focus:border-[#044714]"
                    >
                      <option value="">Select product of interest</option>
                      {PRODUCT_OPTIONS.map((product) => (
                        <option key={product} value={product}>
                          {product}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 h-4 w-4 -translate-y-1/2 text-[#044714]" />
                  </div>
                </div>

                {/* Date Grade */}
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2.5">
                  <label
                    htmlFor="rfq-grade"
                    className="flex shrink-0 items-center gap-1.5 text-[12px] font-extrabold text-[#141C17] sm:w-36"
                  >
                    <Award className="h-4 w-4 text-[#0B7A0C]" />
                    <span>
                      Date Grade <span className="text-[#C8231A]">*</span>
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
                      className="w-full appearance-none rounded-md border border-[#CFC6B4] bg-white px-3 py-2 pr-8 text-[12.5px] font-medium text-[#141C17] outline-none transition focus:border-[#044714]"
                    >
                      <option value="">Select date grade</option>
                      {DATE_GRADES.map((grade) => (
                        <option key={grade} value={grade}>
                          {grade}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 h-4 w-4 -translate-y-1/2 text-[#044714]" />
                  </div>
                </div>

                {/* Estimated Quantity */}
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2.5">
                  <label
                    htmlFor="rfq-quantity"
                    className="flex shrink-0 items-center gap-1.5 text-[12px] font-extrabold text-[#141C17] sm:w-38"
                  >
                    <Ship className="h-4 w-4 text-[#0B7A0C]" />
                    <span>
                      Estimated Quantity <span className="text-[#C8231A]">*</span>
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
                      className="w-full appearance-none rounded-md border border-[#CFC6B4] bg-white px-3 py-2 pr-8 text-[12.5px] font-medium text-[#141C17] outline-none transition focus:border-[#044714]"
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
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 h-4 w-4 -translate-y-1/2 text-[#044714]" />
                  </div>
                </div>

                {/* Packing Required */}
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2.5">
                  <label
                    htmlFor="rfq-packing"
                    className="flex shrink-0 items-center gap-1.5 text-[12px] font-extrabold text-[#141C17] sm:w-36"
                  >
                    <Package className="h-4 w-4 text-[#0B7A0C]" />
                    <span>
                      Packing Required <span className="text-[#C8231A]">*</span>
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
                      className="w-full appearance-none rounded-md border border-[#CFC6B4] bg-white px-3 py-2 pr-8 text-[12.5px] font-medium text-[#141C17] outline-none transition focus:border-[#044714]"
                    >
                      <option value="">Select packing</option>
                      {PACKING_OPTIONS.map((pack) => (
                        <option key={pack} value={pack}>
                          {pack}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 h-4 w-4 -translate-y-1/2 text-[#044714]" />
                  </div>
                </div>

                {/* Preferred Port / Destination */}
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2.5">
                  <label
                    htmlFor="rfq-port"
                    className="flex shrink-0 items-center gap-1.5 text-[12px] font-extrabold text-[#141C17] sm:w-38"
                  >
                    <Ship className="h-4 w-4 text-[#0B7A0C]" />
                    <span>
                      Preferred Port <span className="text-[#C8231A]">*</span>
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
                    className="w-full rounded-md border border-[#CFC6B4] bg-white px-3 py-2 text-[12.5px] font-medium text-[#141C17] outline-none transition focus:border-[#044714]"
                  />
                </div>

                {/* Preferred Incoterm */}
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2.5">
                  <label
                    htmlFor="rfq-incoterm"
                    className="flex shrink-0 items-center gap-1.5 text-[12px] font-extrabold text-[#141C17] sm:w-36"
                  >
                    <FileText className="h-4 w-4 text-[#0B7A0C]" />
                    <span>
                      Preferred Incoterm <span className="text-[#C8231A]">*</span>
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
                      className="w-full appearance-none rounded-md border border-[#CFC6B4] bg-white px-3 py-2 pr-8 text-[12.5px] font-medium text-[#141C17] outline-none transition focus:border-[#044714]"
                    >
                      <option value="">Select incoterm (EXW, FOB, etc.)</option>
                      {INCOTERMS.map((term) => (
                        <option key={term} value={term}>
                          {term}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 h-4 w-4 -translate-y-1/2 text-[#044714]" />
                  </div>
                </div>

                {/* Payment Terms */}
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2.5">
                  <label
                    htmlFor="rfq-payment"
                    className="flex shrink-0 items-center gap-1.5 text-[12px] font-extrabold text-[#141C17] sm:w-38"
                  >
                    <CreditCard className="h-4 w-4 text-[#0B7A0C]" />
                    <span>
                      Payment Terms <span className="text-[#C8231A]">*</span>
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
                      className="w-full appearance-none rounded-md border border-[#CFC6B4] bg-white px-3 py-2 pr-8 text-[12.5px] font-medium text-[#141C17] outline-none transition focus:border-[#044714]"
                    >
                      <option value="">Select payment terms</option>
                      {PAYMENT_TERMS.map((term) => (
                        <option key={term} value={term}>
                          {term}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 h-4 w-4 -translate-y-1/2 text-[#044714]" />
                  </div>
                </div>
              </div>

              {/* Message / Require More Info */}
              <div className="mt-3 flex flex-col gap-1 sm:flex-row sm:items-start sm:gap-2.5">
                <label
                  htmlFor="rfq-message"
                  className="flex shrink-0 items-center gap-1.5 pt-2 text-[12px] font-extrabold text-[#141C17] sm:w-36"
                >
                  <MessageCircle className="h-4 w-4 text-[#0B7A0C]" />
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
                  className="w-full rounded-md border border-[#CFC6B4] bg-white px-3 py-2 text-[12.5px] font-medium text-[#141C17] outline-none transition focus:border-[#044714]"
                />
              </div>

              {/* Captcha Code */}
              <div className="mt-3 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:gap-2.5">
                  <label
                    htmlFor="rfq-captcha"
                    className="flex shrink-0 items-center gap-1.5 text-[12px] font-extrabold text-[#141C17] sm:w-36"
                  >
                    <ShieldCheck className="h-4 w-4 text-[#0B7A0C]" />
                    <span>
                      Captcha Code <span className="text-[#C8231A]">*</span>
                    </span>
                  </label>
                  <input
                    id="rfq-captcha"
                    type="text"
                    required
                    value={captchaInput}
                    onChange={(e) => setCaptchaInput(e.target.value)}
                    placeholder="Enter the code"
                    className="w-full rounded-md border border-[#CFC6B4] bg-white px-3 py-2 text-[12.5px] font-medium text-[#141C17] outline-none transition focus:border-[#044714]"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <div className="select-none rounded-md border border-[#C6D8C0] bg-[#E8F3E5] px-4 py-1.5 font-mono text-[17px] font-black tracking-[0.26em] text-[#033A10]">
                    {captchaCode}
                  </div>
                  <button
                    type="button"
                    onClick={handleRefreshCaptcha}
                    aria-label="Refresh captcha code"
                    className="flex h-10 w-10 items-center justify-center rounded-md border border-[#CFC6B4] bg-white text-[#044714] transition hover:bg-[#EFE9DA]"
                  >
                    <RefreshCw className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Confidentiality Bar */}
              <div className="mt-4 flex items-center justify-center gap-2 rounded-md bg-[#E8F2E5] px-4 py-2 text-center text-[11.5px] font-semibold italic text-[#044714]">
                <Lock className="h-4 w-4 shrink-0" />
                <span>
                  Your information is kept confidential &amp; secure and will only
                  be used for business communication.
                </span>
              </div>

              {status === "error" && (
                <p className="mt-3 rounded-md border border-red-200 bg-red-50 px-4 py-2 text-[12px] font-bold text-red-700">
                  {errorMsg}
                </p>
              )}

              {status === "submitted" && (
                <p className="mt-3 flex items-center gap-2 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-2 text-[12px] font-bold text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>
                    Thank you! Your inquiry has been received. Our export team
                    will respond within one business day.
                  </span>
                </p>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className="mt-3.5 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#0A5E1D] to-[#022E0C] px-6 py-3 text-[15px] font-extrabold text-white shadow-md transition-all duration-200 hover:brightness-110"
              >
                <Send className="h-4 w-4" />
                <span>Submit Inquiry</span>
              </button>

              <div className="mt-2.5 flex items-center justify-center gap-2 text-center text-[11.5px] font-semibold italic text-[#1A241E]">
                <span className="hidden h-[1px] w-16 bg-[#C9C1AF] sm:block" />
                <Clock className="h-3.5 w-3.5 text-[#044714]" />
                <span>
                  Our team aims to respond to all business inquiries within one
                  business day.
                </span>
                <span className="hidden h-[1px] w-16 bg-[#C9C1AF] sm:block" />
              </div>
            </form>
          </div>
        </div>

        {/* Gold Wave + 5-Item Trust Bar */}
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
              <path d="M0,18 Q720,0 1440,16 L1440,28 L0,28 Z" fill="#F7CE18" />
            </svg>
          </div>
          <div className="bg-gradient-to-r from-[#01290A] via-[#044714] to-[#01290A] py-3.5 text-white">
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-4 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-[#E5A923]/60">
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
                    <Icon className="h-6 w-6 shrink-0 text-[#F7CE18]" />
                    <span className="whitespace-pre-line">{item.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 4. Our Head Office                                        */}
      {/* ========================================================= */}
      <section className="relative w-full overflow-hidden bg-[#FAF7EE] pt-10 font-sans">
        {/* Top Decorative Palm Leaves */}
        <div className="pointer-events-none absolute -top-2 -left-4 z-10 hidden h-32 w-48 sm:block">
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

        {/* Left Wooden Bowl Dates Backdrop */}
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
          <div className="absolute inset-0 bg-gradient-to-t from-[#FAF7EE] via-transparent to-[#FAF7EE]/30" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Heading */}
          <div className="flex items-center justify-center gap-3">
            <span className="h-[1.5px] w-16 bg-[#044714]/55 sm:w-24" />
            <div className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border-b-2 border-[#F7CE18] bg-gradient-to-br from-[#0A5E1D] to-[#03300D] text-white shadow-sm">
                <MapPin className="h-5 w-5" />
              </span>
              <h2 className="font-serif text-[32px] font-bold sm:text-[44px]">
                <span className="text-[#044714]">Our Head </span>
                <span className="text-[#9A1B12]">Office</span>
              </h2>
            </div>
            <span className="h-[1.5px] w-16 bg-[#044714]/55 sm:w-24" />
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
            {/* Company & Address Card */}
            <div className="flex flex-col overflow-hidden rounded-[20px] border border-[#E2D8C3] bg-[#FAF8F2] shadow-[0_10px_28px_rgba(4,71,20,0.08)] lg:col-span-4">
              <div className="flex items-center gap-3 rounded-br-[24px] bg-gradient-to-r from-[#022E0C] via-[#054A15] to-[#0A5E1D] px-5 py-3.5 text-white shadow-xs">
                <Building2 className="h-7 w-7 shrink-0 text-[#F7CE18]" />
                <h3 className="font-serif text-[19px] font-bold tracking-[0.01em]">
                  JAK Gateway (Pvt.) Ltd.
                </h3>
              </div>
              <div className="m-5 flex flex-1 items-start gap-3 border-l-[3.5px] border-[#F7CE18] pl-4 text-[14px] font-bold leading-[1.6] text-[#141C17]">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#0B7A0C]" />
                <p>
                  Flat 15, 2nd Floor, Ilaco House, State Life Building No.5,
                  <br />
                  Abdullah Haroon Road,
                  <br />
                  Saddar, Karachi – 74400, Sindh, Pakistan.
                </p>
              </div>
            </div>

            {/* Google Map Card */}
            <div className="overflow-hidden rounded-[20px] border border-[#E2D8C3] bg-white shadow-[0_10px_28px_rgba(4,71,20,0.08)] lg:col-span-4">
              <iframe
                title="JAK Gateway (Pvt.) Ltd. — Saddar, Karachi Google Map"
                src="https://www.google.com/maps?q=Abdullah+Haroon+Road,+Saddar,+Karachi,+Pakistan&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-64 w-full border-0 lg:h-full lg:min-h-[235px]"
              />
            </div>

            {/* Location, Hours & Google Maps Button Card */}
            <div className="flex flex-col justify-between gap-4 rounded-[20px] border border-[#E2D8C3] bg-[#FAF8F2] p-5 shadow-[0_10px_28px_rgba(4,71,20,0.08)] lg:col-span-4">
              <div className="space-y-3.5">
                <div className="flex items-start gap-3 border-b border-[#E3DAC8] pb-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E8F3E5] text-[#0B7A0C]">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div className="text-left">
                    <p className="font-serif text-[17px] font-bold leading-tight text-[#044714]">
                      Location:
                    </p>
                    <p className="mt-0.5 text-[13.5px] font-semibold text-[#141C17]">
                      Karachi, Pakistan
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E8F3E5] text-[#0B7A0C]">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div className="text-left">
                    <p className="font-serif text-[17px] font-bold leading-tight text-[#044714]">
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
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#F7CE18]/40 bg-gradient-to-b from-[#0A5E1D] to-[#022E0C] px-5 py-3 text-[13.5px] font-extrabold text-white shadow-sm transition hover:brightness-110"
              >
                <MapPin className="h-4 w-4 text-[#F7CE18]" />
                <span>View on Google Maps</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Gold Wave + Emerald Edge */}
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
                fill="#F7CE18"
              />
              <path
                d="M0,41 Q720,13 1440,39 L1440,48 L0,48 Z"
                fill="#02290C"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 5. Final CTA (Business Partnership)                       */}
      {/* ========================================================= */}
      <section className="relative w-full overflow-hidden bg-[#02290C] font-sans text-white">
        {/* Right-Side Container Port Image with Seamless Emerald Fade */}
        <div
          aria-hidden="true"
          style={{
            WebkitMaskImage:
              "linear-gradient(to left, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 55%, rgba(0,0,0,0) 100%)",
            maskImage:
              "linear-gradient(to left, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 55%, rgba(0,0,0,0) 100%)",
          }}
          className="pointer-events-none absolute inset-y-0 right-0 w-full sm:w-[68%] lg:w-[58%]"
        >
          <Image
            src="/hero.jpg"
            alt="Container vessel at port for bulk export partnership"
            fill
            sizes="(max-width: 1024px) 100vw, 58vw"
            decoding="async"
            className="object-cover object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#012209]/70 via-transparent to-[#012209]/30" />
        </div>

        {/* Deep Emerald Left Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#012209] via-[#033A10]/92 to-transparent"
        />

        {/* Content */}
        <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 pt-9 pb-11 sm:px-8 lg:flex-row lg:items-center lg:py-12">
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <div className="flex h-[74px] w-[74px] shrink-0 items-center justify-center rounded-2xl border-2 border-white/90 bg-[#02290C]/75 text-white shadow-sm">
              <Handshake className="h-10 w-10 stroke-[2]" />
            </div>

            <span
              aria-hidden="true"
              className="hidden h-20 w-[1.5px] bg-white/55 sm:block"
            />

            <div className="max-w-2xl text-left">
              <h2 className="font-serif text-[28px] font-bold uppercase leading-[1.08] tracking-[-0.01em] drop-shadow-[0_3px_10px_rgba(0,0,0,0.45)] sm:text-[38px] lg:text-[42px]">
                <span className="block text-white">
                  LET&apos;S BUILD A SUCCESSFUL
                </span>
                <span className="block text-[#F7CE18]">BUSINESS PARTNERSHIP</span>
              </h2>
              <p className="mt-2.5 max-w-xl text-[14px] font-medium leading-[1.58] text-white/95 drop-shadow-[0_2px_6px_rgba(0,0,0,0.4)] sm:text-[16.5px]">
                Partner with Indus Dates for premium Pakistani dates, dependable
                bulk export supply and long-term business opportunities in global
                markets.
              </p>
            </div>
          </div>

          {/* Right Pill CTA Button */}
          <div className="shrink-0 self-start sm:self-center lg:self-end lg:pb-1">
            <a
              href="#quote-form"
              className="group inline-flex items-center gap-3.5 rounded-full border border-[#FFE57F]/70 bg-gradient-to-b from-[#FFE24A] via-[#F7CE18] to-[#DFAA00] py-1.5 pr-1.5 pl-6 text-[15px] font-extrabold text-[#043610] shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 active:scale-[0.98] sm:text-[17px]"
            >
              <span>Contact Our Export Team</span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#044714] text-white shadow-inner transition-transform duration-200 group-hover:translate-x-0.5">
                <ArrowRight className="h-5 w-5 stroke-[2.6]" />
              </span>
            </a>
          </div>
        </div>

        {/* Bottom Curved Gold Ribbon */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-5 overflow-hidden leading-none"
        >
          <svg
            viewBox="0 0 1440 36"
            preserveAspectRatio="none"
            className="h-full w-full"
          >
            <path
              d="M0,26 Q760,4 1440,22 L1440,36 L0,36 Z"
              fill="#F7CE18"
            />
            <path
              d="M0,32 Q760,12 1440,29 L1440,36 L0,36 Z"
              fill="#012209"
            />
          </svg>
        </div>
      </section>
    </main>
  );
}