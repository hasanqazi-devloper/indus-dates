"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Printer,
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
  Building2,
  Factory,
} from "lucide-react";
import {
  FaLinkedinIn,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaTiktok,
} from "react-icons/fa6";

const companyLinks = [
  { label: "About Us", href: "/about-us" },
  { label: "Our Story", href: "/about-us#story" },
  { label: "Why Indus Dates?", href: "/about-us#why-us" },
  { label: "JAK Gateway (Pvt) Ltd.", href: "/about-us#company" },
  { label: "Contact Us", href: "/contact-us" },
];

const ourDatesLinks = [
  { label: "Pakistani Aseel Dates", href: "/fresh-table-dates" },
  { label: "Saudi Dates", href: "/ajwa" },
  { label: "Iranian Dates", href: "/mazafati" },
  { label: "Organic Dates", href: "/organic-dates" },
  { label: "Dried Chuhara", href: "/dry-dates-brown-chuhara" },
];

const productsLinks = [
  { label: "Chopped / Diced Dates", href: "/diced-dates" },
  { label: "Date Paste", href: "/date-paste" },
  { label: "Date Sliced", href: "/sliced-dates" },
  { label: "Date Powder", href: "/date-powder" },
  { label: "Date Syrup", href: "/date-syrup" },
  { label: "Center Cut Date", href: "/center-cut-dates" },
];

const resourceLinks = [
  { label: "Packaging", href: "/packaging" },
  { label: "Blog & News", href: "/blog" },
  { label: "Product Catalogue", href: "/product-catalogue" },
  { label: "Export Process", href: "/export-process" },
  { label: "Payment Terms", href: "/payment-terms" },
  { label: "FAQ", href: "/#faq" },
];

export default function Footer() {
  const [logoError, setLogoError] = useState(false);
  const [leafError, setLeafError] = useState(false);
  const [mapError, setMapError] = useState(false);
  const [datesError, setDatesError] = useState(false);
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

  return (
    <footer
      style={{
        background:
          "radial-gradient(ellipse at 50% 18%, #1F7A2F 0%, #0E5C1E 45%, #073B12 100%)",
      }}
      className="relative w-full overflow-x-clip font-sans text-white"
    >
      <style jsx>{`
        @keyframes footerBlockEnter {
          0% {
            opacity: 0;
            transform: translate3d(0, 14px, 0);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }
        .footer-block-anim {
          animation: footerBlockEnter 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
          will-change: transform, opacity;
        }
        @media (prefers-reduced-motion: reduce) {
          .footer-block-anim {
            opacity: 1 !important;
            transform: none !important;
            animation: none !important;
            will-change: auto;
          }
        }
      `}</style>

      {/* Top-Left Subtle Golden Corner Frame Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -left-10 h-32 w-48 rounded-full border border-[#E5C158]/35 bg-[#248236]/25"
      />

      {/* Top-Right Palm Leaf */}
      {!leafError && (
        <div className="pointer-events-none absolute -top-2 -right-2 z-0 h-16 w-24 select-none opacity-90 sm:h-24 sm:w-32 lg:h-28 lg:w-36">
          <Image
            src="/footer-leaf.png"
            alt=""
            aria-hidden="true"
            fill
            sizes="144px"
            loading="lazy"
            decoding="async"
            onError={() => setLeafError(true)}
            className="object-contain object-right-top"
          />
        </div>
      )}

      {/* Bottom-Left World Map */}
      {!mapError && (
        <div className="pointer-events-none absolute bottom-12 left-3 z-0 h-20 w-36 select-none opacity-45 sm:bottom-11 sm:left-6 sm:h-24 sm:w-44 lg:h-28 lg:w-52 lg:opacity-60">
          <Image
            src="/footer-map.png"
            alt=""
            aria-hidden="true"
            fill
            sizes="208px"
            loading="lazy"
            decoding="async"
            onError={() => setMapError(true)}
            className="object-contain object-left-bottom"
          />
        </div>
      )}

      {/* Bottom-Right Dates Bowl */}
      {!datesError && (
        <div className="pointer-events-none absolute right-3 bottom-12 z-0 hidden h-20 w-28 select-none opacity-95 drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)] md:block lg:right-5 lg:h-24 lg:w-32">
          <Image
            src="/footer-dates.png"
            alt=""
            aria-hidden="true"
            fill
            sizes="128px"
            loading="lazy"
            decoding="async"
            onError={() => setDatesError(true)}
            className="object-contain object-right-bottom"
          />
        </div>
      )}

      {/* Main Content Grid */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-4 pt-7 pb-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:gap-0">
          {/* Left Compact Brand & Logo Column (2 cols, tight height & equal badge) */}
          <div
            style={{ animationDelay: mounted ? "0ms" : "0ms" }}
            className="footer-block-anim space-y-3 text-left lg:col-span-2 lg:pr-3"
          >
            <div className="inline-flex w-[195px] max-w-full flex-col items-center">
              <Link
                href="/"
                className="group/brand relative flex w-full items-center justify-center overflow-hidden rounded-2xl border border-[#E5C158]/70 bg-[#FAF6EE] px-3 py-2 shadow-[0_8px_22px_rgba(0,0,0,0.32)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FFD800] hover:bg-white hover:shadow-[0_12px_26px_rgba(0,0,0,0.42)]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 ease-out group-hover/brand:translate-x-full"
                />
                {!logoError ? (
                  <Image
                    src="/footer-logo.png"
                    alt="Indus Dates – Premium by Nature"
                    width={165}
                    height={128}
                    sizes="170px"
                    loading="lazy"
                    decoding="async"
                    onError={() => setLogoError(true)}
                    className="relative z-10 h-28 sm:h-32 w-auto object-contain transition-transform duration-300 group-hover/brand:scale-[1.03]"
                  />
                ) : (
                  <Sprout className="relative z-10 h-12 w-12 text-[#0E5A1E]" />
                )}
              </Link>

              <span className="relative z-10 -mt-2.5 inline-flex w-full items-center justify-center rounded-full border border-[#E5C158] bg-[#4A1C12] px-2.5 py-0.5 text-center text-[9.5px] font-bold tracking-wide text-white shadow-sm">
                A Brand of JAK Gateway (Pvt) Ltd.
              </span>
            </div>

            <p className="max-w-[205px] text-[10.5px] leading-[1.5] text-[#E6F0E8]/95">
              Indus Dates is a brand owned and operated by JAK Gateway (Pvt)
              Ltd., supplying premium Pakistani dates to global markets with
              trust, quality and consistency.
            </p>
          </div>

          {/* Right 6 Columns + Clean Address Row (10 cols) */}
          <div className="space-y-5 lg:col-span-10 lg:pl-2">
            <div className="grid grid-cols-2 gap-6 text-left sm:grid-cols-3 lg:grid-cols-6 lg:gap-0 lg:divide-x lg:divide-white/20">
              {/* 1. Company */}
              <div
                style={{ animationDelay: mounted ? "55ms" : "0ms" }}
                className="footer-block-anim group/col space-y-2 lg:px-4"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[#E5C158]/80 bg-[#0E4D1B]/70 text-[#F2D16B] transition-transform duration-200 group-hover/col:scale-105">
                  <Layers className="h-4 w-4" />
                </span>
                <h3 className="text-[13px] font-bold text-white">Company</h3>
                <span className="block h-[2px] w-7 rounded-full bg-[#E5C158] transition-all duration-300 group-hover/col:w-10" />
                <ul className="space-y-1.5 pt-0.5 text-[11px] text-[#E6F0E8]">
                  {companyLinks.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="group inline-flex items-start gap-1.5 transition hover:text-[#F2D16B]"
                      >
                        <ChevronRight className="mt-0.5 h-3 w-3 shrink-0 text-[#F2D16B] transition-transform duration-200 group-hover:translate-x-0.5" />
                        <span>{link.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 2. Our Dates */}
              <div
                style={{ animationDelay: mounted ? "110ms" : "0ms" }}
                className="footer-block-anim group/col space-y-2 lg:px-4"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[#E5C158]/80 bg-[#0E4D1B]/70 text-[#F2D16B] transition-transform duration-200 group-hover/col:scale-105">
                  <Sprout className="h-4 w-4" />
                </span>
                <h3 className="text-[13px] font-bold text-white">Our Dates</h3>
                <span className="block h-[2px] w-7 rounded-full bg-[#E5C158] transition-all duration-300 group-hover/col:w-10" />
                <ul className="space-y-1.5 pt-0.5 text-[11px] text-[#E6F0E8]">
                  {ourDatesLinks.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="group inline-flex items-start gap-1.5 transition hover:text-[#F2D16B]"
                      >
                        <ChevronRight className="mt-0.5 h-3 w-3 shrink-0 text-[#F2D16B] transition-transform duration-200 group-hover:translate-x-0.5" />
                        <span>{link.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 3. Dates Products */}
              <div
                style={{ animationDelay: mounted ? "165ms" : "0ms" }}
                className="footer-block-anim group/col space-y-2 lg:px-4"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[#E5C158]/80 bg-[#0E4D1B]/70 text-[#F2D16B] transition-transform duration-200 group-hover/col:scale-105">
                  <Package className="h-4 w-4" />
                </span>
                <h3 className="text-[13px] font-bold text-white">
                  Dates Products
                </h3>
                <span className="block h-[2px] w-7 rounded-full bg-[#E5C158] transition-all duration-300 group-hover/col:w-10" />
                <ul className="space-y-1.5 pt-0.5 text-[11px] text-[#E6F0E8]">
                  {productsLinks.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="group inline-flex items-start gap-1.5 transition hover:text-[#F2D16B]"
                      >
                        <ChevronRight className="mt-0.5 h-3 w-3 shrink-0 text-[#F2D16B] transition-transform duration-200 group-hover:translate-x-0.5" />
                        <span>{link.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 4. Resources */}
              <div
                style={{ animationDelay: mounted ? "220ms" : "0ms" }}
                className="footer-block-anim group/col space-y-2 lg:px-4"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[#E5C158]/80 bg-[#0E4D1B]/70 text-[#F2D16B] transition-transform duration-200 group-hover/col:scale-105">
                  <FileText className="h-4 w-4" />
                </span>
                <h3 className="text-[13px] font-bold text-white">Resources</h3>
                <span className="block h-[2px] w-7 rounded-full bg-[#E5C158] transition-all duration-300 group-hover/col:w-10" />
                <ul className="space-y-1.5 pt-0.5 text-[11px] text-[#E6F0E8]">
                  {resourceLinks.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="group inline-flex items-start gap-1.5 transition hover:text-[#F2D16B]"
                      >
                        <ChevronRight className="mt-0.5 h-3 w-3 shrink-0 text-[#F2D16B] transition-transform duration-200 group-hover:translate-x-0.5" />
                        <span>{link.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 5. Contact Us */}
              <div
                style={{ animationDelay: mounted ? "275ms" : "0ms" }}
                className="footer-block-anim group/col min-w-0 space-y-2 lg:px-4"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[#E5C158]/80 bg-[#0E4D1B]/70 text-[#F2D16B] transition-transform duration-200 group-hover/col:scale-105">
                  <Headphones className="h-4 w-4" />
                </span>
                <h3 className="text-[13px] font-bold text-white">Contact Us</h3>
                <span className="block h-[2px] w-7 rounded-full bg-[#E5C158] transition-all duration-300 group-hover/col:w-10" />
                <ul className="space-y-1.5 pt-0.5 text-[10.5px] text-[#E6F0E8]">
                  <li className="flex items-start gap-1.5">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F2D16B]" />
                    <span>Karachi, Sindh, Pakistan</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5 shrink-0 text-[#F2D16B]" />
                    <a
                      href="tel:+923001276620"
                      className="whitespace-nowrap transition hover:text-[#F2D16B]"
                    >
                      +92 300 1276620
                    </a>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5 shrink-0 text-[#F2D16B]" />
                    <a
                      href="tel:+15126786123"
                      className="whitespace-nowrap transition hover:text-[#F2D16B]"
                    >
                      +1 512 678 6123
                    </a>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Printer className="h-3.5 w-3.5 shrink-0 text-[#F2D16B]" />
                    <span className="whitespace-nowrap">
                      Fax: +1 737 727 4774
                    </span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5 shrink-0 text-[#F2D16B]" />
                    <a
                      href="mailto:inquiry@indusdates.com"
                      className="whitespace-nowrap transition hover:text-[#F2D16B]"
                    >
                      inquiry@indusdates.com
                    </a>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Globe className="h-3.5 w-3.5 shrink-0 text-[#F2D16B]" />
                    <a
                      href="https://www.indusdates.com"
                      target="_blank"
                      rel="noreferrer"
                      className="whitespace-nowrap transition hover:text-[#F2D16B]"
                    >
                      www.indusdates.com
                    </a>
                  </li>
                </ul>
              </div>

              {/* 6. Follow Us + WhatsApp Pill */}
              <div
                style={{ animationDelay: mounted ? "330ms" : "0ms" }}
                className="footer-block-anim group/col space-y-2.5 lg:pl-4"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[#E5C158]/80 bg-[#0E4D1B]/70 text-[#F2D16B] transition-transform duration-200 group-hover/col:scale-105">
                  <Share2 className="h-4 w-4" />
                </span>
                <h3 className="text-[13px] font-bold text-white">Follow Us</h3>
                <span className="block h-[2px] w-7 rounded-full bg-[#E5C158] transition-all duration-300 group-hover/col:w-10" />

                <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="flex h-6 w-6 items-center justify-center rounded-[5px] bg-[#0A66C2] text-white shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:scale-105"
                  >
                    <FaLinkedinIn className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Facebook"
                    className="flex h-6 w-6 items-center justify-center rounded-[5px] bg-[#1877F2] text-white shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:scale-105"
                  >
                    <FaFacebookF className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="flex h-6 w-6 items-center justify-center rounded-[5px] bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:scale-105"
                  >
                    <FaInstagram className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="YouTube"
                    className="flex h-6 w-6 items-center justify-center rounded-[5px] bg-[#FF0000] text-white shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:scale-105"
                  >
                    <FaYoutube className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href="https://tiktok.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="TikTok"
                    className="flex h-6 w-6 items-center justify-center rounded-[5px] border border-white/25 bg-[#0B0B0B] text-white shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:scale-105"
                  >
                    <FaTiktok className="h-3 w-3" />
                  </a>
                </div>

                <a
                  href="https://wa.me/923001276620"
                  target="_blank"
                  rel="noreferrer"
                  className="group/wa mt-1.5 inline-flex items-center justify-between gap-2 rounded-full border border-[#86EFAC]/70 bg-gradient-to-r from-[#22C55E] to-[#15803D] py-1.5 pr-1.5 pl-2.5 text-left text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-lg active:scale-[0.98]"
                >
                  <MessageCircle className="h-5 w-5 shrink-0 fill-white text-[#15803D] transition-transform duration-200 group-hover/wa:scale-110" />
                  <div className="whitespace-nowrap leading-tight">
                    <span className="block text-[10px] font-bold">
                      Chat on WhatsApp
                    </span>
                    <span className="block text-[8px] text-white/95">
                      We are online 24/7
                    </span>
                  </div>
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#F2D16B] text-[#0A3A15] transition-transform duration-200 group-hover/wa:translate-x-0.5">
                    <ChevronRight className="h-3 w-3 stroke-[2.8]" />
                  </span>
                </a>
              </div>
            </div>

            {/* Clean Address Row Without Card Box */}
            <div
              style={{ animationDelay: mounted ? "380ms" : "0ms" }}
              className="footer-block-anim grid grid-cols-1 gap-3 pt-1 text-[10.5px] leading-[1.45] text-[#E6F0E8] md:grid-cols-2 lg:mx-4"
            >
              <div className="flex items-start md:pr-4">
                <div className="flex w-fit max-w-full items-start gap-2 border-t border-white/20 pt-2.5 transition-colors duration-200 hover:border-[#F2D16B]/50">
                  <Building2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F2D16B]" />
                  <div>
                    <span className="font-bold text-[#F2D16B]">
                      Head Office:{" "}
                    </span>
                    <span className="font-semibold text-white">
                      JAK Gateway (Pvt) Ltd —{" "}
                    </span>
                    <span className="text-[#DCE8DE]">
                      Flat # 15, 2nd Floor, Ilaco House, State Life Building
                      No.5, Abdullah Haroon Road, Saddar, Karachi-74400, Sindh,
                      Pakistan.
                    </span>
                  </div>
                </div>
              </div>

            <div className="flex items-start md:pl-4">
                <div className="flex w-fit max-w-full items-start gap-2 border-t border-white/20 pt-2.5 transition-colors duration-200 hover:border-[#F2D16B]/50">
                  <Factory className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F2D16B]" />
                  <div>
                    <span className="font-bold text-[#F2D16B]">
                      Dates Processing Plant:{" "}
                    </span>
                    <span className="text-[#DCE8DE]">
                      Near Asia’s Largest Dates &amp; Chuhara Market,
                      <span className="hidden md:inline">
                        <br />
                      </span>{" "}
                      N-5 National Highway, Rohri - 65170, District Sukkur,
                      Sindh, Pakistan.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Copyright Strip */}
      <div className="relative z-10 border-t border-[#E5C158]/70 bg-[#05290D]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-2 px-4 py-3 text-center text-[10.5px] text-[#E6F0E8] sm:flex-row sm:px-6 lg:px-8 lg:pr-36">
          <p className="text-left">
            © 2026 Indus Dates – A Brand of JAK Gateway (Pvt) Ltd. All Rights
            Reserved.
          </p>

          <div className="flex items-center gap-4">
            <span className="hidden h-6 w-[1px] bg-white/25 sm:inline-block" />
            <div className="text-center">
              <span className="block font-serif text-[14px] font-bold italic text-[#F2D16B]">
                Premium By Nature.
              </span>
              <span className="mx-auto mt-0.5 block h-[2px] w-20 rounded-full bg-gradient-to-r from-transparent via-[#F2D16B] to-transparent" />
            </div>
            <span className="hidden h-6 w-[1px] bg-white/25 sm:inline-block" />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
            <Link
              href="/privacy-policy"
              className="transition hover:text-[#F2D16B]"
            >
              Privacy Policy
            </Link>
            <span className="text-white/35">|</span>
            <Link href="/terms" className="transition hover:text-[#F2D16B]">
              Terms &amp; Conditions
            </Link>
            <span className="text-white/35">|</span>
            <Link
              href="/cookie-policy"
              className="transition hover:text-[#F2D16B]"
            >
              Cookie Policy
            </Link>
            <span className="text-white/35">|</span>
            <Link href="/sitemap" className="transition hover:text-[#F2D16B]">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}