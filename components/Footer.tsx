"use client";

import { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  MessageCircle,
  ChevronRight,
  Layers,
  Sprout,
  Package,
  FileText,
  Headphones,
  Share2,
} from "lucide-react";

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Our Story", href: "/about#story" },
  { label: "Why Indus Dates?", href: "/about#why-us" },
  { label: "JAK Gateway (Pvt.) Ltd.", href: "/about#company" },
  { label: "Contact Us", href: "/contact" },
];

const ourDatesLinks = [
  { label: "Pakistani Aseel Dates", href: "/our-dates#aseel" },
  { label: "Saudi Dates", href: "/our-dates#saudi" },
  { label: "Iranian Dates", href: "/our-dates#iranian" },
  { label: "Organic Dates", href: "/our-dates#organic" },
  { label: "Dried Chuhara", href: "/our-dates#chuhara" },
];

const productsLinks = [
  { label: "Chopped / Diced Dates", href: "/products#chopped" },
  { label: "Date Paste", href: "/products#paste" },
  { label: "Date Sliced", href: "/products#sliced" },
  { label: "Date Powder", href: "/products#powder" },
  { label: "Date Syrup", href: "/products#syrup" },
  { label: "Center Cut Date", href: "/products#center-cut" },
];

const resourceLinks = [
  { label: "Packaging", href: "/packaging" },
  { label: "Blog & News", href: "/blog" },
  { label: "Product Catalogue", href: "/catalogue" },
  { label: "Export Process", href: "/export-process" },
  { label: "Payment Terms", href: "/payment-terms" },
  { label: "FAQ", href: "/#faq" },
];

export default function Footer() {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="relative w-full overflow-x-hidden bg-gradient-to-b from-[#0C4217] via-[#0B3A14] to-[#06240C] text-white font-sans">
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/3 h-52 w-80 rounded-full bg-[#4AA329]/15 blur-3xl"
      />

      {/* Main Footer Grid */}
      <div className="relative z-10 mx-auto max-w-[1400px] px-4 pt-8 pb-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-12 lg:gap-0 lg:divide-x lg:divide-white/15">
          {/* Brand Column (3 cols) */}
          <div className="lg:col-span-3 lg:pr-5 space-y-3 text-left">
            <div className="inline-flex flex-col items-start">
              <Link
                href="/"
                className="inline-flex items-center gap-2.5 rounded-xl bg-white px-3 py-2 shadow-sm"
              >
                {!logoError ? (
                  <img
                    src="/logo.png"
                    alt="Indus Dates"
                    onError={() => setLogoError(true)}
                    className="h-10 w-auto object-contain"
                  />
                ) : (
                  <Sprout className="h-8 w-8 text-[#0E4D1B]" />
                )}
                <div className="leading-none">
                  {/* <div className="flex items-start text-[19px] font-black tracking-[-0.03em]">
                    <span className="text-[#0E4D1B]">INDUS</span>
                    <span className="ml-1 text-[#111814]">DATES</span>
                    <span className="ml-0.5 text-[9px] font-bold text-[#0E4D1B]">
                      ®
                    </span>
                  </div> */}
                  <div className="mt-1 flex items-center gap-1 text-[7.5px] font-extrabold tracking-[0.14em] text-[#1F2A23] uppercase">
                    {/* <span>—</span>
                    <span>PREMIUM BY NATURE</span>
                    <span>—</span> */}
                  </div>
                </div>
              </Link>

              <span className="mt-2 inline-block rounded-full border border-[#C8963E]/60 bg-[#3A220D] px-3.5 py-1 text-[10px] font-extrabold text-white">
                A Brand of JAK Gateway (Pvt.) Ltd.
              </span>
            </div>

            <p className="max-w-xs text-[11.5px] leading-[1.5] text-[#DCE8DF]">
              Indus Dates is a brand owned and operated by JAK Gateway (Pvt.)
              Ltd., supplying premium Pakistani dates to global markets with
              trust, quality and consistency.
            </p>
          </div>

          {/* Company (1.5 -> using custom 6-col inner split for exact balance) */}
          <div className="lg:col-span-9 lg:pl-2 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 lg:gap-0 lg:divide-x lg:divide-white/15 text-left">
            {/* Company */}
            <div className="lg:px-3.5 space-y-2">
              <div className="flex flex-col items-start gap-1.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[#D9A136]/70 bg-[#145421] text-[#E5C158]">
                  <Layers className="h-4 w-4" />
                </span>
                <h3 className="text-[12.5px] font-extrabold text-white">
                  Company
                </h3>
              </div>
              <span className="block h-[2px] w-6 rounded-full bg-[#D9A136]" />
              <ul className="space-y-1.5 pt-0.5 text-[11px] text-[#DCE8DF]">
                {companyLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-start gap-1 transition hover:text-white"
                    >
                      <ChevronRight className="mt-0.5 h-3 w-3 shrink-0 text-[#D9A136] transition-transform group-hover:translate-x-0.5" />
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Our Dates */}
            <div className="lg:px-3.5 space-y-2">
              <div className="flex flex-col items-start gap-1.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[#D9A136]/70 bg-[#145421] text-[#E5C158]">
                  <Sprout className="h-4 w-4" />
                </span>
                <h3 className="text-[12.5px] font-extrabold text-white">
                  Our Dates
                </h3>
              </div>
              <span className="block h-[2px] w-6 rounded-full bg-[#D9A136]" />
              <ul className="space-y-1.5 pt-0.5 text-[11px] text-[#DCE8DF]">
                {ourDatesLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-start gap-1 transition hover:text-white"
                    >
                      <ChevronRight className="mt-0.5 h-3 w-3 shrink-0 text-[#D9A136] transition-transform group-hover:translate-x-0.5" />
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Dates Products */}
            <div className="lg:px-3.5 space-y-2">
              <div className="flex flex-col items-start gap-1.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[#D9A136]/70 bg-[#145421] text-[#E5C158]">
                  <Package className="h-4 w-4" />
                </span>
                <h3 className="text-[12.5px] font-extrabold text-white">
                  Dates Products
                </h3>
              </div>
              <span className="block h-[2px] w-6 rounded-full bg-[#D9A136]" />
              <ul className="space-y-1.5 pt-0.5 text-[11px] text-[#DCE8DF]">
                {productsLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-start gap-1 transition hover:text-white"
                    >
                      <ChevronRight className="mt-0.5 h-3 w-3 shrink-0 text-[#D9A136] transition-transform group-hover:translate-x-0.5" />
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div className="lg:px-3.5 space-y-2">
              <div className="flex flex-col items-start gap-1.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[#D9A136]/70 bg-[#145421] text-[#E5C158]">
                  <FileText className="h-4 w-4" />
                </span>
                <h3 className="text-[12.5px] font-extrabold text-white">
                  Resources
                </h3>
              </div>
              <span className="block h-[2px] w-6 rounded-full bg-[#D9A136]" />
              <ul className="space-y-1.5 pt-0.5 text-[11px] text-[#DCE8DF]">
                {resourceLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-start gap-1 transition hover:text-white"
                    >
                      <ChevronRight className="mt-0.5 h-3 w-3 shrink-0 text-[#D9A136] transition-transform group-hover:translate-x-0.5" />
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Us (Full email & URL visible, no cut) */}
            <div className="lg:px-3.5 space-y-2 min-w-0">
              <div className="flex flex-col items-start gap-1.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[#D9A136]/70 bg-[#145421] text-[#E5C158]">
                  <Headphones className="h-4 w-4" />
                </span>
                <h3 className="text-[12.5px] font-extrabold text-white">
                  Contact Us
                </h3>
              </div>
              <span className="block h-[2px] w-6 rounded-full bg-[#D9A136]" />
              <ul className="space-y-2 pt-0.5 text-[10.5px] text-[#DCE8DF]">
                <li className="flex items-start gap-1.5">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#8CC63F] mt-0.5" />
                  <span>Khairpur / Karachi, Pakistan</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#8CC63F] mt-0.5" />
                  <div className="space-y-0.5 whitespace-nowrap">
                    <a
                      href="tel:+923001276820"
                      className="block hover:text-white"
                    >
                      +92 300 1276820
                    </a>
                    <a
                      href="tel:+15125430558"
                      className="block hover:text-white"
                    >
                      +1 512 543 0558
                    </a>
                  </div>
                </li>
                <li className="flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[#8CC63F]" />
                  <a
                    href="mailto:export@indusdates.com"
                    className="whitespace-nowrap hover:text-white"
                  >
                    export@indusdates.com
                  </a>
                </li>
                <li className="flex items-center gap-1.5">
                  <Globe className="h-3.5 w-3.5 shrink-0 text-[#8CC63F]" />
                  <a
                    href="https://www.indusdates.com"
                    target="_blank"
                    rel="noreferrer"
                    className="whitespace-nowrap hover:text-white"
                  >
                    www.indusdates.com
                  </a>
                </li>
              </ul>
            </div>

            {/* Follow Us & WhatsApp CTA */}
            <div className="lg:pl-3.5 space-y-2.5">
              <div className="flex flex-col items-start gap-1.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[#D9A136]/70 bg-[#145421] text-[#E5C158]">
                  <Share2 className="h-4 w-4" />
                </span>
                <h3 className="text-[12.5px] font-extrabold text-white">
                  Follow Us
                </h3>
              </div>
              <span className="block h-[2px] w-6 rounded-full bg-[#D9A136]" />

              <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-6 w-6 items-center justify-center rounded-md bg-[#0A66C2] text-[10px] font-extrabold text-white transition hover:scale-105"
                >
                  in
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="flex h-6 w-6 items-center justify-center rounded-md bg-[#1877F2] text-[11px] font-extrabold text-white transition hover:scale-105"
                >
                  f
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-[9px] font-extrabold text-white transition hover:scale-105"
                >
                  IG
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="YouTube"
                  className="flex h-6 w-6 items-center justify-center rounded-md bg-[#FF0000] text-[9px] font-extrabold text-white transition hover:scale-105"
                >
                  ▶
                </a>
                <a
                  href="https://tiktok.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="TikTok"
                  className="flex h-6 w-6 items-center justify-center rounded-md bg-[#111111] text-[9px] font-extrabold text-white transition hover:scale-105"
                >
                  ♪
                </a>
              </div>

              <a
                href="https://wa.me/923001276820"
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-flex items-center justify-between gap-2 rounded-full border border-[#86EFAC]/50 bg-gradient-to-r from-[#22C55E] to-[#15803D] px-3 py-1.5 text-left text-white shadow-sm transition hover:brightness-105"
              >
                <MessageCircle className="h-5 w-5 shrink-0 fill-white text-[#15803D]" />
                <div className="leading-tight whitespace-nowrap">
                  <span className="block text-[10.5px] font-extrabold">
                    Chat on WhatsApp
                  </span>
                  <span className="block text-[8.5px] text-white/95">
                    We are online 24/7
                  </span>
                </div>
                <ChevronRight className="h-3.5 w-3.5 text-white/90" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Copyright Strip */}
      <div className="border-t border-white/15 bg-[#051E0A]">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-2 px-4 py-3 text-center text-[10.5px] text-[#DCE8DF] sm:flex-row sm:px-6 lg:px-8">
          <p>
            © 2026 Indus Dates – A Brand of JAK Gateway (Pvt.) Ltd. All Rights
            Reserved.
          </p>

          <span className="font-serif italic text-[13px] font-bold text-[#E5C158]">
            Premium By Nature.
          </span>

          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <span className="text-white/35">|</span>
            <Link href="/terms" className="hover:text-white">
              Terms &amp; Conditions
            </Link>
            <span className="text-white/35">|</span>
            <Link href="/cookie-policy" className="hover:text-white">
              Cookie Policy
            </Link>
            <span className="text-white/35">|</span>
            <Link href="/sitemap" className="hover:text-white">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}