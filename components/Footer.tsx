"use client";

import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  MessageCircle,
  Trees,
} from "lucide-react";

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Quality & Certification", href: "/our-dates#certifications" },
  { label: "Export Markets", href: "/export-markets" },
  { label: "Contact Us", href: "/contact" },
];

const ourDatesLinks = [
  { label: "Pakistani Aseel", href: "/our-dates#aseel" },
  { label: "Saudi", href: "/our-dates#saudi" },
  { label: "Iranian", href: "/our-dates#iranian" },
  { label: "Organic", href: "/our-dates#organic" },
  { label: "Dried Chuhara", href: "/our-dates#chuhara" },
];

const productsLinks = [
  { label: "Chopped/Diced", href: "/products#chopped" },
  { label: "Paste", href: "/products#paste" },
  { label: "Sliced", href: "/products#sliced" },
  { label: "Powder", href: "/products#powder" },
  { label: "Syrup", href: "/products#syrup" },
  { label: "Center Cut", href: "/products#center-cut" },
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
  return (
    <footer className="w-full overflow-x-hidden bg-[#124B1D] text-white">
      {/* Main Footer Columns */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-12 lg:gap-6">
          {/* Brand & Pakistan Map Column (3 cols on lg) */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-3 space-y-3.5">
            {/* Brand Logo */}
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#8CC63F]/40 bg-[#0D3A16] text-white">
                <Trees className="h-5 w-5 text-[#D8E8C8]" />
              </div>
              <div className="leading-tight">
                <span className="block font-serif text-[16px] font-extrabold tracking-wide text-white">
                  INDUS DATES<sup className="text-[9px] ml-0.5">®</sup>
                </span>
                <span className="block text-[8.5px] font-bold tracking-[0.18em] text-[#A8D96C] uppercase">
                  PREMIUM BY NATURE
                </span>
              </div>
            </Link>

            {/* Pakistan Map Outline + Tagline */}
            <div className="flex items-center gap-3 pt-1">
              <svg
                viewBox="0 0 100 100"
                aria-hidden="true"
                className="h-14 w-14 shrink-0 text-[#8CC63F]/80 fill-none stroke-current"
                strokeWidth="2.5"
              >
                <path d="M58 12 L72 18 L78 30 L70 42 L74 55 L60 66 L52 84 L38 86 L28 74 L14 72 L12 58 L24 46 L34 38 L44 24 Z" />
              </svg>
              <p className="text-[11px] leading-[1.5] text-[#DCE8DF]">
                Premium Pakistani dates for the world. Quality, trust and
                long-term partnerships.
              </p>
            </div>
          </div>

          {/* Company (1.5 cols -> 2 cols) */}
          <div className="lg:col-span-2 space-y-2.5">
            <h3 className="text-[12.5px] font-extrabold tracking-wide text-white">
              Company
            </h3>
            <ul className="space-y-1.5 text-[11px] text-[#D2E2D6]">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Dates (1.5 cols -> 1.5 -> use 1 or 2) */}
          <div className="lg:col-span-1 space-y-2.5">
            <h3 className="text-[12.5px] font-extrabold tracking-wide text-white">
              Our Dates
            </h3>
            <ul className="space-y-1.5 text-[11px] text-[#D2E2D6]">
              {ourDatesLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Dates Products */}
          <div className="lg:col-span-1 space-y-2.5">
            <h3 className="text-[12.5px] font-extrabold tracking-wide text-white">
              Dates Products
            </h3>
            <ul className="space-y-1.5 text-[11px] text-[#D2E2D6]">
              {productsLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="lg:col-span-1 space-y-2.5">
            <h3 className="text-[12.5px] font-extrabold tracking-wide text-white">
              Resources
            </h3>
            <ul className="space-y-1.5 text-[11px] text-[#D2E2D6]">
              {resourceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Us (2 cols) */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-2 space-y-2.5">
            <h3 className="text-[12.5px] font-extrabold tracking-wide text-white">
              Contact Us
            </h3>
            <ul className="space-y-2 text-[11px] text-[#D2E2D6]">
              <li className="flex items-start gap-2">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#A8D96C] mt-0.5" />
                <span>Khairpur / Karachi, Pakistan</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#A8D96C] mt-0.5" />
                <div className="space-y-0.5">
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
              <li className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#A8D96C]" />
                <a
                  href="mailto:export@indusdates.com"
                  className="truncate hover:text-white"
                >
                  export@indusdates.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Globe className="h-3.5 w-3.5 shrink-0 text-[#A8D96C]" />
                <a
                  href="https://www.indusdates.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white"
                >
                  www.indusdates.com
                </a>
              </li>
            </ul>
          </div>

          {/* Follow Us & WhatsApp CTA (2 cols) */}
          <div className="col-span-2 sm:col-span-2 lg:col-span-2 space-y-3">
            <h3 className="text-[12.5px] font-extrabold tracking-wide text-white">
              Follow Us
            </h3>

            {/* Social Icons Row */}
            <div className="flex flex-wrap items-center gap-2">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0A66C2] text-[11px] font-extrabold text-white transition hover:scale-105"
              >
                in
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1877F2] text-[12px] font-extrabold text-white transition hover:scale-105"
              >
                f
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-[10px] font-extrabold text-white transition hover:scale-105"
              >
                IG
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FF0000] text-[10px] font-extrabold text-white transition hover:scale-105"
              >
                ▶
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noreferrer"
                aria-label="TikTok"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-[#111111] text-[10px] font-extrabold text-white transition hover:scale-105"
              >
                TT
              </a>
            </div>

            {/* Chat on WhatsApp Button */}
            <a
              href="https://wa.me/923001276820"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 rounded-lg bg-[#25D366] px-3.5 py-2 text-left text-white shadow-xs transition hover:brightness-105"
            >
              <MessageCircle className="h-5 w-5 shrink-0 fill-white text-[#25D366]" />
              <div className="leading-tight">
                <span className="block text-[11px] font-extrabold">
                  Chat on WhatsApp
                </span>
                <span className="block text-[9px] font-medium text-white/95">
                  (We are online 24/7)
                </span>
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Copyright Strip */}
      <div className="border-t border-white/15 bg-[#0E3D17]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-3.5 text-center text-[10.5px] text-[#D2E2D6] sm:flex-row sm:px-6 lg:px-8">
          <p>
            © 2026 Indus Dates – A Brand of JAK Gateway (Pvt.) Ltd. All Rights
            Reserved. Premium By Nature.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <span className="text-white/40">|</span>
            <Link href="/terms" className="hover:text-white">
              Terms &amp; Conditions
            </Link>
            <span className="text-white/40">|</span>
            <Link href="/cookie-policy" className="hover:text-white">
              Cookie Policy
            </Link>
            <span className="text-white/40">|</span>
            <Link href="/sitemap" className="hover:text-white">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}