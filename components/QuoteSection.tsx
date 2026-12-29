"use client";

import { useState, useCallback, useEffect, type FormEvent } from "react";
import Image from "next/image";
import {
  User,
  Building2,
  Globe,
  Mail,
  Package,
  Scale,
  Anchor,
  FileText,
  Box,
  CreditCard,
  MessageSquare,
  Paperclip,
  Send,
  ArrowRight,
  Lock,
  Award,
  Ship,
  ShieldCheck,
  RefreshCw,
} from "lucide-react";

const LEFT_DATES_IMAGE = "/mobile-hero.jpg";

const leftBadges = [
  { icon: Award, line1: "Premium", line2: "Quality" },
  { icon: Box, line1: "Custom", line2: "Packaging" },
  { icon: Ship, line1: "Global", line2: "Shipping" },
  { icon: ShieldCheck, line1: "Reliable", line2: "Export Partner" },
];

function generateCaptchaCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 5; i += 1) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

export default function ExportQuotationSection() {
  const [fileName, setFileName] = useState<string>("");
  const [captchaCode, setCaptchaCode] = useState<string>("A7K9M");
  const [captchaInput, setCaptchaInput] = useState<string>("");
  const [captchaError, setCaptchaError] = useState<string>("");
  const [submitted, setSubmitted] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setMounted(true);
      return;
    }
    const raf = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  const refreshCaptcha = useCallback(() => {
    setCaptchaCode(generateCaptchaCode());
    setCaptchaInput("");
    setCaptchaError("");
  }, []);

  useEffect(() => {
    setCaptchaCode(generateCaptchaCode());
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (captchaInput.trim().toUpperCase() !== captchaCode) {
      setCaptchaError("Captcha code does not match. Please try again.");
      return;
    }
    setCaptchaError("");
    setSubmitted(true);
  };

  return (
    <section
      id="quotation"
      className="relative w-full overflow-x-clip border-y border-[#EAE4D7] bg-[#FBF9F5] py-8 sm:py-11 font-sans"
    >
      <style jsx>{`
        @keyframes quotePanelEnter {
          0% {
            opacity: 0;
            transform: translate3d(0, 16px, 0) scale(0.99);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }
        @keyframes quoteBadgeEnter {
          0% {
            opacity: 0;
            transform: translate3d(0, 10px, 0);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }
        .quote-panel-anim {
          animation: quotePanelEnter 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
          will-change: transform, opacity;
        }
        .quote-badge-anim {
          animation: quoteBadgeEnter 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
          will-change: transform, opacity;
        }
        @media (prefers-reduced-motion: reduce) {
          .quote-panel-anim,
          .quote-badge-anim {
            opacity: 1 !important;
            transform: none !important;
            animation: none !important;
            will-change: auto;
          }
        }
      `}</style>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-7">
          {/* LEFT COLUMN (5 cols) */}
          <div
            style={{ animationDelay: "0ms" }}
            className="quote-panel-anim group/left flex flex-col justify-between overflow-hidden rounded-2xl border border-[#EAE4D7] bg-gradient-to-b from-[#FAF8F3] to-[#F3EFE6] transition-all duration-300 hover:border-[#D9A136] hover:shadow-[0_14px_30px_rgba(16,42,23,0.08)] lg:col-span-5"
          >
            <div className="space-y-5 p-6 text-left sm:p-7">
              <div className="flex items-center gap-3.5">
                <div className="flex items-center gap-2">
                  <Image
                    src="/logo.png"
                    alt="Indus Dates Logo"
                    width={38}
                    height={38}
                    sizes="40px"
                    loading="lazy"
                    decoding="async"
                    className="h-9 w-auto object-contain transition-transform duration-200 group-hover/left:scale-105 sm:h-10"
                  />
                </div>

                <span className="h-9 w-[1.5px] bg-[#D8D0BE]" />

                <div className="flex items-center gap-2 text-[#111814]">
                  <Globe
                    strokeWidth={1.9}
                    className="h-6 w-6 text-[#0E4D1B] transition-transform duration-300 group-hover/left:rotate-12"
                  />
                  <div className="text-[11.5px] font-extrabold uppercase leading-[1.2] tracking-[0.05em]">
                    <span className="block">EXPORT</span>
                    <span className="block">INQUIRY</span>
                  </div>
                </div>
              </div>

              <div className="pt-0.5">
                <div className="flex items-center gap-2">
                  <span className="h-[3px] w-7 rounded-full bg-[#B91C1C] transition-all duration-300 group-hover/left:w-11" />
                  <span className="text-[11.5px] font-extrabold uppercase tracking-[0.14em] text-[#991B1B]">
                    REQUEST A QUOTE
                  </span>
                </div>

                <h2 className="mt-2 font-sans text-[32px] font-extrabold leading-[1.08] tracking-[-0.025em] sm:text-[38px]">
                  <span className="block text-[#0E4D1B]">Request Your</span>
                  <span className="block text-[#8F1E1C]">Export Quotation</span>
                </h2>

                <p className="mt-3 text-[13.5px] font-medium leading-[1.62] text-[#1F2923] sm:text-[14.5px]">
                  Fill in the form and our export team will get back to you
                  with competitive pricing, grade specifications, packaging
                  options, and shipping schedules tailored to your market.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-1 sm:grid-cols-4">
                {leftBadges.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.line1 + item.line2}
                      style={{
                        animationDelay: mounted ? `${80 + idx * 55}ms` : "0ms",
                      }}
                      className="quote-badge-anim group/badge flex flex-col items-center justify-center rounded-xl border border-[#E5DEC9] bg-white/90 px-2 py-3.5 text-center shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0E4D1B]/45 hover:bg-white hover:shadow-sm"
                    >
                      <Icon
                        strokeWidth={1.95}
                        className="h-6 w-6 text-[#0E4D1B] transition-transform duration-200 group-hover/badge:scale-110 group-hover/badge:text-[#8F1E1C]"
                      />
                      <span className="mt-2 text-[11px] font-extrabold leading-[1.25] text-[#111814]">
                        {item.line1}
                        <br />
                        {item.line2}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="group/photo relative mt-auto h-48 w-full overflow-hidden bg-[#EFECE4] sm:h-52 lg:h-56">
              {!imageError ? (
                <Image
                  src={LEFT_DATES_IMAGE}
                  alt="Premium Pakistani Aseel Dates in wooden bowl"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  loading="lazy"
                  decoding="async"
                  onError={() => setImageError(true)}
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover/left:scale-105"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-[#0E4D1B]/45">
                  <Package className="h-10 w-10" strokeWidth={1.6} />
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover/left:translate-x-full"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[#F3EFE6] to-transparent"
              />
            </div>
          </div>

          {/* RIGHT COLUMN (7 cols) */}
          <div
            style={{ animationDelay: mounted ? "110ms" : "0ms" }}
            className="quote-panel-anim flex flex-col justify-between rounded-2xl border border-[#E5DEC9] bg-white p-5 text-left shadow-[0_8px_24px_rgba(16,42,23,0.05)] transition-all duration-300 hover:border-[#D9A136]/80 hover:shadow-[0_14px_30px_rgba(16,42,23,0.08)] sm:p-6 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11.5px] font-extrabold text-[#111814]">
                    Full Name <span className="text-[#B91C1C]">*</span>
                  </label>
                  <div className="relative">
                    <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4B5850]" />
                    <input
                      type="text"
                      required
                      placeholder="Enter your full name"
                      className="w-full rounded-lg border border-[#DCD4C3] bg-[#FCFBF8] py-2 pl-9 pr-3 text-[12px] text-[#111814] placeholder:text-[#6B776F] transition-colors duration-200 focus:border-[#0E4D1B] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-[11.5px] font-extrabold text-[#111814]">
                    Company Name <span className="text-[#B91C1C]">*</span>
                  </label>
                  <div className="relative">
                    <Building2 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4B5850]" />
                    <input
                      type="text"
                      required
                      placeholder="Enter your company name"
                      className="w-full rounded-lg border border-[#DCD4C3] bg-[#FCFBF8] py-2 pl-9 pr-3 text-[12px] text-[#111814] placeholder:text-[#6B776F] transition-colors duration-200 focus:border-[#0E4D1B] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11.5px] font-extrabold text-[#111814]">
                    Country <span className="text-[#B91C1C]">*</span>
                  </label>
                  <div className="relative">
                    <Globe className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4B5850]" />
                    <select
                      required
                      defaultValue=""
                      className="w-full rounded-lg border border-[#DCD4C3] bg-[#FCFBF8] py-2 pl-9 pr-8 text-[12px] text-[#111814] transition-colors duration-200 focus:border-[#0E4D1B] focus:bg-white focus:outline-none"
                    >
                      <option value="" disabled>
                        Select your country
                      </option>
                      <option value="UAE">United Arab Emirates</option>
                      <option value="Saudi Arabia">Saudi Arabia</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="United States">United States</option>
                      <option value="Germany">Germany</option>
                      <option value="Canada">Canada</option>
                      <option value="Other">Other Country</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-[11.5px] font-extrabold text-[#111814]">
                    Email Address <span className="text-[#B91C1C]">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4B5850]" />
                    <input
                      type="email"
                      required
                      placeholder="Enter your email address"
                      className="w-full rounded-lg border border-[#DCD4C3] bg-[#FCFBF8] py-2 pl-9 pr-3 text-[12px] text-[#111814] placeholder:text-[#6B776F] transition-colors duration-200 focus:border-[#0E4D1B] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11.5px] font-extrabold text-[#111814]">
                    Product of Interest <span className="text-[#B91C1C]">*</span>
                  </label>
                  <div className="relative">
                    <Package className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4B5850]" />
                    <select
                      required
                      defaultValue=""
                      className="w-full rounded-lg border border-[#DCD4C3] bg-[#FCFBF8] py-2 pl-9 pr-8 text-[12px] text-[#111814] transition-colors duration-200 focus:border-[#0E4D1B] focus:bg-white focus:outline-none"
                    >
                      <option value="" disabled>
                        Select product
                      </option>
                      <option value="Aseel Select">
                        Pakistani Aseel Dates – Select Grade
                      </option>
                      <option value="Aseel GAQ">
                        Pakistani Aseel Dates – GAQ Grade
                      </option>
                      <option value="Chuhara Yellow">
                        Dried Chuhara – Yellow
                      </option>
                      <option value="Chuhara Brown">
                        Dried Chuhara – Brown
                      </option>
                      <option value="Irani Dates">Irani Dates</option>
                      <option value="Saudi Dates">Saudi Dates</option>
                      <option value="Date Paste / Ingredients">
                        Date Paste / Diced / Powder / Syrup
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-[11.5px] font-extrabold text-[#111814]">
                    Estimated Quantity <span className="text-[#B91C1C]">*</span>
                  </label>
                  <div className="relative">
                    <Scale className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4B5850]" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. 1 MT, 5 MT, 20 MT, 1 Container"
                      className="w-full rounded-lg border border-[#DCD4C3] bg-[#FCFBF8] py-2 pl-9 pr-3 text-[12px] text-[#111814] placeholder:text-[#6B776F] transition-colors duration-200 focus:border-[#0E4D1B] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11.5px] font-extrabold text-[#111814]">
                    Preferred Port / Destination
                  </label>
                  <div className="relative">
                    <Anchor className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4B5850]" />
                    <input
                      type="text"
                      placeholder="e.g. Karachi, Jeddah, Dubai, Hamburg"
                      className="w-full rounded-lg border border-[#DCD4C3] bg-[#FCFBF8] py-2 pl-9 pr-3 text-[12px] text-[#111814] placeholder:text-[#6B776F] transition-colors duration-200 focus:border-[#0E4D1B] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-[11.5px] font-extrabold text-[#111814]">
                    Preferred Incoterm <span className="text-[#B91C1C]">*</span>
                  </label>
                  <div className="relative">
                    <FileText className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4B5850]" />
                    <select
                      required
                      defaultValue=""
                      className="w-full rounded-lg border border-[#DCD4C3] bg-[#FCFBF8] py-2 pl-9 pr-8 text-[12px] text-[#111814] transition-colors duration-200 focus:border-[#0E4D1B] focus:bg-white focus:outline-none"
                    >
                      <option value="" disabled>
                        Select Incoterm (e.g. FOB, CIF, CNF)
                      </option>
                      <option value="FOB">FOB (Free On Board)</option>
                      <option value="CIF">
                        CIF (Cost, Insurance &amp; Freight)
                      </option>
                      <option value="CNF">CNF / CFR (Cost &amp; Freight)</option>
                      <option value="EXW">EXW (Ex Works)</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11.5px] font-extrabold text-[#111814]">
                    Packaging Requirements
                  </label>
                  <div className="relative">
                    <Box className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4B5850]" />
                    <select
                      defaultValue=""
                      className="w-full rounded-lg border border-[#DCD4C3] bg-[#FCFBF8] py-2 pl-9 pr-8 text-[12px] text-[#111814] transition-colors duration-200 focus:border-[#0E4D1B] focus:bg-white focus:outline-none"
                    >
                      <option value="" disabled>
                        Select packaging
                      </option>
                      <option value="1kg Retail">
                        1 kg Retail Pouches / Boxes
                      </option>
                      <option value="5kg Carton">
                        5 kg Corrugated Export Carton
                      </option>
                      <option value="10kg Carton">
                        10 kg Master Export Carton
                      </option>
                      <option value="20kg Bulk">20 kg / 25 kg Bulk Pack</option>
                      <option value="Private Label">
                        OEM / Private Label Custom Packaging
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-[11.5px] font-extrabold text-[#111814]">
                    Payment Terms
                  </label>
                  <div className="relative">
                    <CreditCard className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4B5850]" />
                    <select
                      defaultValue=""
                      className="w-full rounded-lg border border-[#DCD4C3] bg-[#FCFBF8] py-2 pl-9 pr-8 text-[12px] text-[#111814] transition-colors duration-200 focus:border-[#0E4D1B] focus:bg-white focus:outline-none"
                    >
                      <option value="" disabled>
                        Select payment term
                      </option>
                      <option value="LC">Irrevocable L/C at Sight</option>
                      <option value="TT Advance">T/T Bank Transfer</option>
                      <option value="CAD">CAD (Cash Against Documents)</option>
                      <option value="Custom">To Be Discussed</option>
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-[11.5px] font-extrabold text-[#111814]">
                  Message / Special Requirements
                </label>
                <div className="relative">
                  <MessageSquare className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#4B5850]" />
                  <textarea
                    rows={2}
                    placeholder="Type your message or any specific requirements (e.g. grade, pitted/un-pitted, private label, etc.)"
                    className="w-full resize-none rounded-lg border border-[#DCD4C3] bg-[#FCFBF8] py-2 pl-9 pr-3 text-[12px] text-[#111814] placeholder:text-[#6B776F] transition-colors duration-200 focus:border-[#0E4D1B] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-[11.5px] font-extrabold text-[#111814]">
                  Upload File (Optional)
                </label>
                <label className="flex cursor-pointer items-center justify-between rounded-lg border border-[#DCD4C3] bg-[#FCFBF8] px-3 py-2 text-[12px] text-[#4B5850] transition-colors duration-200 hover:border-[#0E4D1B] hover:bg-white">
                  <span className="flex items-center gap-2 truncate">
                    <Paperclip className="h-4 w-4 shrink-0 text-[#4B5850]" />
                    <span className="truncate">
                      {fileName || "Choose file"}
                    </span>
                  </span>
                  <span className="ml-2 shrink-0 text-[10.5px] font-medium text-[#6B776F]">
                    PDF, DOC, XLS (Max 10 MB)
                  </span>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx,.xls,.xlsx"
                    className="hidden"
                    onChange={(e) =>
                      setFileName(e.target.files?.[0]?.name || "")
                    }
                  />
                </label>
              </div>

              <div className="space-y-2.5 pt-1">
                <div className="flex flex-col gap-2.5 rounded-xl border border-[#E5DEC9] bg-[#FAF7F0] p-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-2.5">
                    <div
                      aria-label="Captcha code"
                      className="select-none rounded-lg border border-[#0E4D1B]/25 bg-white px-3.5 py-1.5 font-mono text-[14px] font-extrabold tracking-[0.25em] text-[#0E4D1B] shadow-2xs"
                    >
                      {captchaCode}
                    </div>
                    <button
                      type="button"
                      onClick={refreshCaptcha}
                      aria-label="Refresh captcha"
                      title="Refresh Captcha"
                      className="group/ref inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#DCD4C3] bg-white text-[#111814] transition-all duration-200 hover:border-[#0E4D1B] hover:text-[#0E4D1B] active:scale-95 cursor-pointer"
                    >
                      <RefreshCw className="h-3.5 w-3.5 transition-transform duration-300 group-hover/ref:rotate-90" />
                    </button>
                  </div>

                  <div className="flex-1 sm:max-w-[240px]">
                    <input
                      type="text"
                      required
                      value={captchaInput}
                      onChange={(e) => {
                        setCaptchaInput(e.target.value);
                        if (captchaError) setCaptchaError("");
                      }}
                      placeholder="Enter captcha code *"
                      className="w-full rounded-lg border border-[#DCD4C3] bg-white px-3 py-1.5 text-[12px] font-semibold uppercase tracking-wider text-[#111814] placeholder:normal-case placeholder:tracking-normal placeholder:font-normal placeholder:text-[#6B776F] transition-colors duration-200 focus:border-[#0E4D1B] focus:outline-none"
                    />
                  </div>
                </div>

                {captchaError && (
                  <p
                    role="alert"
                    aria-live="polite"
                    className="text-[11px] font-bold text-[#B91C1C]"
                  >
                    {captchaError}
                  </p>
                )}

                <div className="flex flex-col gap-3 pt-0.5 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    className="group/sub relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg bg-gradient-to-b from-[#C81D1A] to-[#991513] px-6 py-2.5 text-[12px] font-extrabold uppercase tracking-[0.04em] text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-md active:scale-[0.98] cursor-pointer sm:min-w-[235px]"
                  >
                    <Send className="h-3.5 w-3.5 transition-transform duration-200 group-hover/sub:-translate-y-0.5 group-hover/sub:translate-x-0.5" />
                    <span>SUBMIT INQUIRY</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/sub:translate-x-1" />
                  </button>

                  {submitted ? (
                    <p
                      aria-live="polite"
                      className="text-[11px] font-bold text-[#0E4D1B]"
                    >
                      Thank you! Our export team will respond shortly.
                    </p>
                  ) : (
                    <div className="flex items-center gap-2 text-left text-[10.5px] leading-[1.35] text-[#2B352E]">
                      <Lock
                        strokeWidth={2}
                        className="h-4 w-4 shrink-0 text-[#111814]"
                      />
                      <span>
                        Your information is 100% secure
                        <br />
                        and will only be used for business communication.
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}