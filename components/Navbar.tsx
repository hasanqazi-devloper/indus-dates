"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Phone,
  Printer,
  Mail,
  ChevronDown,
  Search,
  ArrowRight,
  Menu,
  X,
  Globe,
} from "lucide-react";
import {
  FaLinkedinIn,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaTiktok,
} from "react-icons/fa6";

const BROWN = "#7A3B12";

const ourDatesItems = [
  {
    label: "Pakistani Dates (Aseel, Begum Jungi, Turbat, Organic)",
    href: "/our-dates#pakistani-dates",
  },
  {
    label: "Saudi Dates (Sukri, Medjool, Amber, Ajwa)",
    href: "/our-dates#saudi-dates",
  },
  {
    label: "Irani Dates (Mazafati, Zahedi, Rabbi)",
    href: "/our-dates#irani-dates",
  },
  {
    label: "Dried Chuhara (Yellow & Brown)",
    href: "/our-dates#dried-chuhara",
  },
];

const datesProductsItems = [
  { label: "Date Paste", href: "/dates-products#date-paste" },
  { label: "Chopped / Diced Dates", href: "/dates-products#diced-dates" },
  { label: "Sliced & Center Cut Dates", href: "/dates-products#sliced-dates" },
  { label: "Date Powder & Date Syrup", href: "/dates-products#powder-syrup" },
];

function SocialIconsBar() {
  return (
    <div className="flex items-center gap-1">
      <a
        href="https://www.linkedin.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
        className="flex h-4 w-4 items-center justify-center rounded-[3px] bg-[#0A66C2] text-white transition-transform duration-150 hover:-translate-y-0.5 hover:scale-110"
      >
        <FaLinkedinIn className="h-2.5 w-2.5" />
      </a>

      <a
        href="https://www.facebook.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook"
        className="flex h-4 w-4 items-center justify-center rounded-[3px] bg-[#1877F2] text-white transition-transform duration-150 hover:-translate-y-0.5 hover:scale-110"
      >
        <FaFacebookF className="h-2.5 w-2.5" />
      </a>

      <a
        href="https://www.instagram.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
        className="flex h-4 w-4 items-center justify-center rounded-[3px] bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white transition-transform duration-150 hover:-translate-y-0.5 hover:scale-110"
      >
        <FaInstagram className="h-2.5 w-2.5" />
      </a>

      <a
        href="https://www.youtube.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="YouTube"
        className="flex h-4 w-4 items-center justify-center rounded-[3px] bg-[#FF0000] text-white transition-transform duration-150 hover:-translate-y-0.5 hover:scale-110"
      >
        <FaYoutube className="h-2.5 w-2.5" />
      </a>

      <a
        href="https://www.tiktok.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="TikTok"
        className="flex h-4 w-4 items-center justify-center rounded-[3px] bg-[#111111] text-white ring-1 ring-white/25 transition-transform duration-150 hover:-translate-y-0.5 hover:scale-110"
      >
        <FaTiktok className="h-2.5 w-2.5" />
      </a>
    </div>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [language, setLanguage] = useState("English");
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname?.startsWith(`${href}/`);
  };

  const navLinkClass = (href: string) =>
    `group relative inline-flex items-center gap-1 whitespace-nowrap py-1.5 transition-colors duration-150 ${
      isActive(href)
        ? "text-[#7A3B12] font-bold"
        : "text-[#1A241E] hover:text-[#7A3B12]"
    }`;

  const underlineClass = (href: string) =>
    `absolute bottom-0 left-0 h-[2px] rounded-full bg-gradient-to-r from-[#7A3B12] via-[#D9A136] to-[#0E4D1B] transition-all duration-200 ${
      isActive(href) ? "w-full" : "w-0 group-hover:w-full"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E5DEC9] bg-white shadow-xs">
      <style jsx>{`
        @keyframes navDropdownEnter {
          0% {
            opacity: 0;
            transform: translate3d(0, 6px, 0);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }
        @keyframes navBarSlideDown {
          0% {
            opacity: 0;
            transform: translate3d(0, -6px, 0);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }
        .nav-dropdown-anim {
          animation: navDropdownEnter 0.16s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .nav-panel-anim {
          animation: navBarSlideDown 0.18s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>

      {/* Top Bar — Clean Mobile & Desktop Layout */}
      <div className="bg-[#0B3D16] border-b border-[#E5C158]/35 text-white text-[10px] sm:text-[11px]">
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-3 py-1 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-2 sm:px-6 sm:py-1.5 lg:px-8">
          {/* Mobile Row 1 / Desktop Left: Numbers, Fax, Email */}
          <div className="flex items-center justify-between gap-x-2 sm:justify-start sm:flex-wrap sm:gap-x-2.5 sm:gap-y-1 font-medium overflow-x-auto no-scrollbar">
            <a
              href="tel:+923001276620"
              className="inline-flex items-center gap-1 whitespace-nowrap text-white transition-colors duration-150 hover:text-[#F4B41A]"
            >
              <Phone className="h-2.5 w-2.5 sm:h-3 sm:w-3 shrink-0 text-[#F4B41A]" />
              <span>+92 300 1276620</span>
            </a>

            <span className="text-white/35">|</span>

            <a
              href="tel:+15126786123"
              className="hidden xs:inline-flex sm:inline-flex items-center gap-1 whitespace-nowrap text-white transition-colors duration-150 hover:text-[#F4B41A]"
            >
              <Phone className="h-2.5 w-2.5 sm:h-3 sm:w-3 shrink-0 text-[#F4B41A]" />
              <span>+1 512 678 6123</span>
            </a>

            <span className="hidden md:inline text-white/35">|</span>

            <a
              href="tel:+17377274774"
              title="US Fax"
              className="hidden md:inline-flex items-center gap-1 whitespace-nowrap text-white transition-colors duration-150 hover:text-[#F4B41A]"
            >
              <Printer className="h-3 w-3 shrink-0 text-[#F4B41A]" />
              <span>Fax: +1 737 727 4774</span>
            </a>

            <span className="hidden sm:inline text-white/35">|</span>

            <a
              href="mailto:inquiry@indusdates.com"
              className="inline-flex items-center gap-1 whitespace-nowrap text-white transition-colors duration-150 hover:text-[#F4B41A]"
            >
              <Mail className="h-2.5 w-2.5 sm:h-3 sm:w-3 shrink-0 text-[#F4B41A]" />
              <span>inquiry@indusdates.com</span>
            </a>
          </div>

          {/* Mobile Row 2 / Desktop Right: Social Icons + Language */}
          <div className="flex items-center justify-between sm:justify-end gap-2 sm:gap-2.5 whitespace-nowrap border-t border-white/15 pt-1 sm:border-t-0 sm:pt-0">
            <div className="flex items-center gap-1.5">
              <span className="hidden lg:inline text-[10.5px] font-medium text-white/90">
                Follow Us:
              </span>
              <SocialIconsBar />
            </div>

            <span className="hidden sm:inline text-white/35">|</span>

            <div className="relative inline-flex items-center">
              <Globe className="mr-1 h-2.5 w-2.5 sm:h-3 sm:w-3 text-[#F4B41A]" />
              <select
                aria-label="Select Language"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="appearance-none bg-transparent pr-3.5 text-[10px] sm:text-[11px] font-medium text-white transition-colors hover:text-[#F4B41A] focus:outline-none cursor-pointer"
              >
                <option value="English" className="bg-[#0B3D16] text-white">
                  English
                </option>
                <option value="Arabic" className="bg-[#0B3D16] text-white">
                  العربية
                </option>
              </select>
              <ChevronDown className="pointer-events-none -ml-3 h-2.5 w-2.5 sm:h-3 sm:w-3 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center shrink-0 transition-transform duration-150 hover:scale-[1.02]"
        >
          <Image
            src="/logo.png"
            alt="Indus Dates — Premium By Nature"
            width={160}
            height={44}
            sizes="160px"
            priority
            loading="eager"
            decoding="sync"
            className="h-9 sm:h-10 w-auto object-contain"
          />
        </Link>

        {/* Desktop Page Links with Gradient Underline */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-6 text-[13px] font-semibold whitespace-nowrap">
          <Link href="/" className={navLinkClass("/")}>
            <span>Home</span>
            <span className={underlineClass("/")} />
          </Link>

          <Link href="/about" className={navLinkClass("/about")}>
            <span>About Us</span>
            <span className={underlineClass("/about")} />
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("dates")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <Link href="/our-dates" className={navLinkClass("/our-dates")}>
              <span>Our Dates</span>
              <ChevronDown
                className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 ${
                  openDropdown === "dates" ? "rotate-180 text-[#7A3B12]" : ""
                }`}
              />
              <span className={underlineClass("/our-dates")} />
            </Link>
            {openDropdown === "dates" && (
              <div className="nav-dropdown-anim absolute left-0 top-full w-72 rounded-xl border border-[#E5DEC9] bg-white p-2 shadow-[0_12px_28px_rgba(16,42,23,0.12)] z-50">
                {ourDatesItems.map((sub) => (
                  <Link
                    key={sub.label}
                    href={sub.href}
                    onClick={() => setOpenDropdown(null)}
                    className="group/item flex items-center justify-between whitespace-normal rounded-lg px-3 py-2 text-xs text-[#1A241E] transition-all duration-150 hover:translate-x-0.5 hover:bg-[#FBF9F5] hover:text-[#7A3B12]"
                  >
                    <span>{sub.label}</span>
                    <ArrowRight className="h-3 w-3 shrink-0 opacity-0 text-[#D9A136] transition-opacity duration-150 group-hover/item:opacity-100" />
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("products")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <Link
              href="/dates-products"
              className={navLinkClass("/dates-products")}
            >
              <span>Dates Products</span>
              <ChevronDown
                className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 ${
                  openDropdown === "products"
                    ? "rotate-180 text-[#7A3B12]"
                    : ""
                }`}
              />
              <span className={underlineClass("/dates-products")} />
            </Link>
            {openDropdown === "products" && (
              <div className="nav-dropdown-anim absolute left-0 top-full w-64 rounded-xl border border-[#E5DEC9] bg-white p-2 shadow-[0_12px_28px_rgba(16,42,23,0.12)] z-50">
                {datesProductsItems.map((sub) => (
                  <Link
                    key={sub.label}
                    href={sub.href}
                    onClick={() => setOpenDropdown(null)}
                    className="group/item flex items-center justify-between whitespace-normal rounded-lg px-3 py-2 text-xs text-[#1A241E] transition-all duration-150 hover:translate-x-0.5 hover:bg-[#FBF9F5] hover:text-[#7A3B12]"
                  >
                    <span>{sub.label}</span>
                    <ArrowRight className="h-3 w-3 shrink-0 opacity-0 text-[#D9A136] transition-opacity duration-150 group-hover/item:opacity-100" />
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/quality-certification"
            className={navLinkClass("/quality-certification")}
          >
            <span>Quality &amp; Certification</span>
            <span className={underlineClass("/quality-certification")} />
          </Link>

          <Link
            href="/export-markets"
            className={navLinkClass("/export-markets")}
          >
            <span>Export Markets</span>
            <span className={underlineClass("/export-markets")} />
          </Link>

          <Link href="/contact-us" className={navLinkClass("/contact-us")}>
            <span>Contact Us</span>
            <span className={underlineClass("/contact-us")} />
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen(!searchOpen)}
            aria-label="Search Products"
            className="hidden lg:inline-flex rounded-lg p-2 text-[#1A241E] transition-colors duration-150 hover:bg-[#FBF9F5] hover:text-[#7A3B12] active:scale-95 cursor-pointer"
          >
            <Search className="h-4 w-4" />
          </button>

          <Link
            href="/contact-us#quote-form"
            className="group/mcta inline-flex lg:hidden items-center gap-1 whitespace-nowrap rounded-full bg-gradient-to-r from-[#114E1D] to-[#1D7A2E] px-3.5 py-1.5 text-xs font-bold text-white shadow-xs transition-opacity duration-150 hover:opacity-95 active:scale-[0.98]"
          >
            <span>Get Quote</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#F4B41A] transition-transform duration-150 group-hover/mcta:translate-x-0.5" />
          </Link>

          <Link
            href="/contact-us#quote-form"
            style={{ backgroundColor: BROWN }}
            className="group/dcta hidden lg:inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-4 py-2 text-xs font-bold text-white shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-md active:scale-[0.98]"
          >
            <span>Request a Quote</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#F4B41A] transition-transform duration-150 group-hover/dcta:translate-x-1" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Mobile Menu"
            className="lg:hidden rounded-md p-1.5 text-[#0A2912] transition-colors hover:bg-[#FBF9F5] active:scale-95 cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="nav-panel-anim border-t border-[#E5DEC9] bg-[#FBF9F5] px-4 py-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSearchOpen(false);
              router.push("/our-dates");
            }}
            className="mx-auto flex max-w-2xl items-center gap-2"
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Aseel, Medjool, Mazafati, Date Paste, Chuhara..."
              className="w-full rounded-lg border border-[#E5DEC9] bg-white px-3.5 py-2 text-xs sm:text-sm text-[#1A241E] transition-colors focus:border-[#7A3B12] focus:outline-none"
            />
            <button
              type="submit"
              style={{ backgroundColor: BROWN }}
              className="whitespace-nowrap rounded-lg px-4 py-2 text-xs font-bold text-white transition-all duration-150 hover:brightness-105 active:scale-[0.98] cursor-pointer"
            >
              Search
            </button>
          </form>
        </div>
      )}

      {mobileMenuOpen && (
        <div className="nav-panel-anim lg:hidden border-t border-[#E5DEC9] bg-white px-4 py-4 space-y-2">
          {[
            { label: "Home", href: "/" },
            { label: "About Us", href: "/about" },
            { label: "Our Dates", href: "/our-dates" },
            { label: "Dates Products", href: "/dates-products" },
            { label: "Quality & Certification", href: "/quality-certification" },
            { label: "Export Markets", href: "/export-markets" },
            { label: "Contact Us", href: "/contact-us" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`block rounded-lg px-3 py-2 text-sm font-semibold transition-all duration-150 ${
                isActive(item.href)
                  ? "bg-[#FBF5F0] text-[#7A3B12] border-l-2 border-[#7A3B12]"
                  : "text-[#1A241E] hover:translate-x-0.5 hover:bg-[#FBF9F5] hover:text-[#7A3B12]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}