"use client";

import { useState, type FormEvent } from "react";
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
} from "lucide-react";

const LEFT_DATES_IMAGE = "/mobile-hero.jpeg";

const leftBadges = [
  { icon: Award, line1: "Premium", line2: "Quality" },
  { icon: Box, line1: "Custom", line2: "Packaging" },
  { icon: Ship, line1: "Global", line2: "Shipping" },
  { icon: ShieldCheck, line1: "Reliable", line2: "Export Partner" },
];

export default function ExportQuotationSection() {
  const [fileName, setFileName] = useState<string>("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="quotation"
      className="relative w-full overflow-x-hidden bg-[#FBF9F5] border-y border-[#EAE4D7] py-8 sm:py-11 font-sans"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-7">
          {/* LEFT COLUMN (~38% / 5 cols): Brand Header + Heading + 4 Icons + Bottom Dates Image */}
          <div className="lg:col-span-5 flex flex-col justify-between overflow-hidden rounded-2xl border border-[#EAE4D7] bg-gradient-to-b from-[#FAF8F3] to-[#F3EFE6]">
            <div className="p-5 sm:p-6 space-y-4 text-left">
              {/* Top Brand + EXPORT INQUIRY Lockup */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <Image
                    src="/logo.png"
                    alt="Indus Dates Logo"
                    width={38}
                    height={38}
                    className="h-9 w-auto object-contain"
                  />
                  {/* <div className="leading-tight">
                    <p className="text-[14px] sm:text-[15px] font-black tracking-[-0.02em] text-[#0E4D1B]">
                      INDUS DATES
                    </p>
                    <p className="text-[9.5px] font-bold text-[#8F3D19]">
                      Premium by Nature
                    </p>
                  </div> */}
                </div>

                <span className="h-8 w-[1.5px] bg-[#D8D0BE]" />

                <div className="flex items-center gap-2 text-[#111814]">
                  <Globe strokeWidth={1.8} className="h-6 w-6 text-[#0E4D1B]" />
                  <div className="text-[11px] font-extrabold leading-[1.15] tracking-[0.04em] uppercase">
                    <span className="block">EXPORT</span>
                    <span className="block">INQUIRY</span>
                  </div>
                </div>
              </div>

              {/* Eyebrow + Two-Tone Main Heading */}
              <div className="pt-1">
                <div className="flex items-center gap-2">
                  <span className="h-[2.5px] w-6 rounded-full bg-[#B91C1C]" />
                  <span className="text-[11px] font-extrabold tracking-[0.14em] text-[#991B1B] uppercase">
                    REQUEST A QUOTE
                  </span>
                </div>

                <h2 className="mt-1.5 font-sans text-[28px] sm:text-[34px] font-extrabold tracking-[-0.025em] leading-[1.1]">
                  <span className="block text-[#0E4D1B]">Request Your</span>
                  <span className="block text-[#8F1E1C]">Export Quotation</span>
                </h2>

                <p className="mt-2.5 text-[12.5px] sm:text-[13.5px] font-medium leading-[1.55] text-[#1F2923]">
                  Fill in the form and our export team will get back to you
                  with the best offer, product details and shipping options for
                  your requirement.
                </p>
              </div>

              {/* 4 Trust Icons Row */}
              <div className="grid grid-cols-4 gap-2 pt-1">
                {leftBadges.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.line1 + item.line2}
                      className="flex flex-col items-center text-center"
                    >
                      <Icon
                        strokeWidth={1.9}
                        className="h-6 w-6 text-[#0E4D1B]"
                      />
                      <span className="mt-1.5 text-[10px] sm:text-[10.5px] font-extrabold leading-[1.2] text-[#111814]">
                        {item.line1}
                        <br />
                        {item.line2}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Dates Bowl & Palm Grove Visual */}
            <div className="relative h-48 sm:h-56 lg:h-60 w-full mt-auto overflow-hidden">
              <Image
                src={LEFT_DATES_IMAGE}
                alt="Premium Pakistani Aseel Dates in wooden bowl"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[#F3EFE6] to-transparent"
              />
            </div>
          </div>

          {/* RIGHT COLUMN (~62% / 7 cols): Labeled Export Quotation Form Card */}
          <div className="lg:col-span-7 rounded-2xl border border-[#E5DEC9] bg-white p-5 sm:p-6 shadow-[0_8px_24px_rgba(16,42,23,0.05)] flex flex-col justify-between text-left">
            <form onSubmit={handleSubmit} className="space-y-3.5">
              {/* Row 1: Full Name & Company Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="mb-1 block text-[11.5px] font-extrabold text-[#111814]">
                    Full Name <span className="text-[#B91C1C]">*</span>
                  </label>
                  <div className="relative">
                    <User className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4B5850]" />
                    <input
                      type="text"
                      required
                      placeholder="Enter your full name"
                      className="w-full rounded-lg border border-[#DCD4C3] bg-[#FCFBF8] pl-9 pr-3 py-2 text-[12px] text-[#111814] placeholder:text-[#6B776F] focus:border-[#0E4D1B] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-[11.5px] font-extrabold text-[#111814]">
                    Company Name <span className="text-[#B91C1C]">*</span>
                  </label>
                  <div className="relative">
                    <Building2 className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4B5850]" />
                    <input
                      type="text"
                      required
                      placeholder="Enter your company name"
                      className="w-full rounded-lg border border-[#DCD4C3] bg-[#FCFBF8] pl-9 pr-3 py-2 text-[12px] text-[#111814] placeholder:text-[#6B776F] focus:border-[#0E4D1B] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Row 2: Country & Email Address */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="mb-1 block text-[11.5px] font-extrabold text-[#111814]">
                    Country <span className="text-[#B91C1C]">*</span>
                  </label>
                  <div className="relative">
                    <Globe className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4B5850]" />
                    <select
                      required
                      defaultValue=""
                      className="w-full rounded-lg border border-[#DCD4C3] bg-[#FCFBF8] pl-9 pr-8 py-2 text-[12px] text-[#111814] focus:border-[#0E4D1B] focus:bg-white focus:outline-none"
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
                    <Mail className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4B5850]" />
                    <input
                      type="email"
                      required
                      placeholder="Enter your email address"
                      className="w-full rounded-lg border border-[#DCD4C3] bg-[#FCFBF8] pl-9 pr-3 py-2 text-[12px] text-[#111814] placeholder:text-[#6B776F] focus:border-[#0E4D1B] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Row 3: Product of Interest & Estimated Quantity */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="mb-1 block text-[11.5px] font-extrabold text-[#111814]">
                    Product of Interest <span className="text-[#B91C1C]">*</span>
                  </label>
                  <div className="relative">
                    <Package className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4B5850]" />
                    <select
                      required
                      defaultValue=""
                      className="w-full rounded-lg border border-[#DCD4C3] bg-[#FCFBF8] pl-9 pr-8 py-2 text-[12px] text-[#111814] focus:border-[#0E4D1B] focus:bg-white focus:outline-none"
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
                    <Scale className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4B5850]" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. 1 MT, 5 MT, 20 MT, 1 Container"
                      className="w-full rounded-lg border border-[#DCD4C3] bg-[#FCFBF8] pl-9 pr-3 py-2 text-[12px] text-[#111814] placeholder:text-[#6B776F] focus:border-[#0E4D1B] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Row 4: Preferred Port / Destination & Preferred Incoterm */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="mb-1 block text-[11.5px] font-extrabold text-[#111814]">
                    Preferred Port / Destination
                  </label>
                  <div className="relative">
                    <Anchor className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4B5850]" />
                    <input
                      type="text"
                      placeholder="e.g. Karachi, Jeddah, Dubai, Hamburg"
                      className="w-full rounded-lg border border-[#DCD4C3] bg-[#FCFBF8] pl-9 pr-3 py-2 text-[12px] text-[#111814] placeholder:text-[#6B776F] focus:border-[#0E4D1B] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-[11.5px] font-extrabold text-[#111814]">
                    Preferred Incoterm <span className="text-[#B91C1C]">*</span>
                  </label>
                  <div className="relative">
                    <FileText className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4B5850]" />
                    <select
                      required
                      defaultValue=""
                      className="w-full rounded-lg border border-[#DCD4C3] bg-[#FCFBF8] pl-9 pr-8 py-2 text-[12px] text-[#111814] focus:border-[#0E4D1B] focus:bg-white focus:outline-none"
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

              {/* Row 5: Packaging Requirements & Payment Terms */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="mb-1 block text-[11.5px] font-extrabold text-[#111814]">
                    Packaging Requirements
                  </label>
                  <div className="relative">
                    <Box className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4B5850]" />
                    <select
                      defaultValue=""
                      className="w-full rounded-lg border border-[#DCD4C3] bg-[#FCFBF8] pl-9 pr-8 py-2 text-[12px] text-[#111814] focus:border-[#0E4D1B] focus:bg-white focus:outline-none"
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
                    <CreditCard className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4B5850]" />
                    <select
                      defaultValue=""
                      className="w-full rounded-lg border border-[#DCD4C3] bg-[#FCFBF8] pl-9 pr-8 py-2 text-[12px] text-[#111814] focus:border-[#0E4D1B] focus:bg-white focus:outline-none"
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

              {/* Message / Special Requirements */}
              <div>
                <label className="mb-1 block text-[11.5px] font-extrabold text-[#111814]">
                  Message / Special Requirements
                </label>
                <div className="relative">
                  <MessageSquare className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#4B5850]" />
                  <textarea
                    rows={2}
                    placeholder="Type your message or any specific requirements (e.g. grade, pitted/un-pitted, private label, etc.)"
                    className="w-full rounded-lg border border-[#DCD4C3] bg-[#FCFBF8] pl-9 pr-3 py-2 text-[12px] text-[#111814] placeholder:text-[#6B776F] focus:border-[#0E4D1B] focus:bg-white focus:outline-none resize-none"
                  />
                </div>
              </div>

              {/* Upload File (Optional) */}
              <div>
                <label className="mb-1 block text-[11.5px] font-extrabold text-[#111814]">
                  Upload File (Optional)
                </label>
                <label className="flex cursor-pointer items-center justify-between rounded-lg border border-[#DCD4C3] bg-[#FCFBF8] px-3 py-2 text-[12px] text-[#4B5850] transition hover:border-[#0E4D1B] hover:bg-white">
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

              {/* Bottom Submit Button + Security Note Row */}
              <div className="pt-1.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <button
                  type="submit"
                  className="group inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-[#C81D1A] to-[#991513] px-6 py-2.5 text-[12px] font-extrabold tracking-[0.04em] text-white uppercase shadow-xs transition hover:brightness-105 cursor-pointer sm:min-w-[235px]"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>SUBMIT INQUIRY</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>

                {submitted ? (
                  <p className="text-[11px] font-bold text-[#0E4D1B]">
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
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}