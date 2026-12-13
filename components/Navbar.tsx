"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Phone,
  Printer,
  Mail,
  Clock,
  ChevronDown,
  Search,
  ArrowRight,
  Menu,
  X,
  Globe,
} from "lucide-react";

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
    <div className="hidden sm:flex items-center gap-1.5">
      <a
        href="https://www.linkedin.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
        className="flex h-4 w-4 items-center justify-center rounded-[3px] bg-[#0A66C2] text-white transition hover:scale-110"
      >
        <svg viewBox="0 0 24 24" className="h-2.5 w-2.5 fill-current">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
        </svg>
      </a>

      <a
        href="https://www.facebook.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook"
        className="flex h-4 w-4 items-center justify-center rounded-[3px] bg-[#1877F2] text-white transition hover:scale-110"
      >
        <svg viewBox="0 0 24 24" className="h-2.5 w-2.5 fill-current">
          <path d="M13.5 21V12.75H16.25L16.66 9.53H13.5V7.47C13.5 6.54 13.76 5.91 15.09 5.91H16.77V3.03C16.48 2.99 15.48 2.9 14.32 2.9C11.9 2.9 10.24 4.38 10.24 7.1V9.53H7.5V12.75H10.24V21H13.5Z" />
        </svg>
      </a>

      <a
        href="https://www.instagram.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
        className="flex h-4 w-4 items-center justify-center rounded-[3px] bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white transition hover:scale-110"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-2.5 w-2.5 fill-none stroke-current"
          strokeWidth="2.2"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle
            cx="17.5"
            cy="6.5"
            r="1.2"
            className="fill-current stroke-none"
          />
        </svg>
      </a>

      <a
        href="https://www.youtube.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="YouTube"
        className="flex h-4 w-4 items-center justify-center rounded-[3px] bg-[#FF0000] text-white transition hover:scale-110"
      >
        <svg viewBox="0 0 24 24" className="h-2.5 w-2.5 fill-current">
          <path d="M21.58 7.19C21.35 6.33 20.67 5.65 19.81 5.42C18.25 5 12 5 12 5C12 5 5.75 5 4.19 5.42C3.33 5.65 2.65 6.33 2.42 7.19C2 8.75 2 12 2 12C2 12 2 15.25 2.42 16.81C2.65 17.67 3.33 18.35 4.19 18.58C5.75 19 12 19 12 19C12 19 18.25 19 19.81 18.58C20.67 18.35 21.35 17.67 21.58 16.81C22 15.25 22 12 22 12C22 12 22 8.75 21.58 7.19ZM10 15V9L15.2 12L10 15Z" />
        </svg>
      </a>

      <a
        href="https://www.tiktok.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="TikTok"
        className="flex h-4 w-4 items-center justify-center rounded-[3px] bg-[#111111] text-white ring-1 ring-white/25 transition hover:scale-110"
      >
        <svg viewBox="0 0 24 24" className="h-2.5 w-2.5 fill-current">
          <path d="M16.6 5.82C15.92 5.04 15.54 4.04 15.54 3H12.54V15.56C12.54 16.92 11.43 18.03 10.07 18.03C8.71 18.03 7.6 16.92 7.6 15.56C7.6 14.24 8.63 13.16 9.93 13.09V10.08C6.97 10.16 4.6 12.57 4.6 15.56C4.6 18.58 7.05 21.03 10.07 21.03C13.09 21.03 15.54 18.58 15.54 15.56V8.92C16.67 9.73 18.06 10.21 19.56 10.21V7.21C18.41 7.21 17.36 6.67 16.6 5.82Z" />
        </svg>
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
    `group relative inline-flex items-center gap-1 whitespace-nowrap py-1.5 transition-colors ${
      isActive(href)
        ? "text-[#7A3B12] font-bold"
        : "text-[#1A241E] hover:text-[#7A3B12]"
    }`;

  const underlineClass = (href: string) =>
    `absolute bottom-0 left-0 h-[2px] bg-[#7A3B12] transition-all duration-200 ${
      isActive(href) ? "w-full" : "w-0 group-hover:w-full"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-xs border-b border-[#E5DEC9]">
      {/* Top Bar */}
      <div className="bg-[#175C23] text-white text-[11px]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 sm:px-6 lg:px-8">
          {/* Left: 3 Numbers (PK, US, US Fax) + Email + Hours */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-medium">
            <a
              href="tel:+923001276620"
              className="inline-flex items-center gap-1 whitespace-nowrap hover:text-[#F3C669] transition"
            >
              <Phone className="h-3 w-3 shrink-0 text-[#A8D96C]" />
              <span>+92 300 1276620</span>
            </a>

            <span className="text-white/35">|</span>

            <a
              href="tel:+15126786123"
              className="inline-flex items-center gap-1 whitespace-nowrap hover:text-[#F3C669] transition"
            >
              <Phone className="h-3 w-3 shrink-0 text-[#A8D96C]" />
              <span>+1 512 678 6123</span>
            </a>

            <span className="hidden md:inline text-white/35">|</span>

            <a
              href="tel:+17377274774"
              title="US Fax"
              className="hidden md:inline-flex items-center gap-1 whitespace-nowrap hover:text-[#F3C669] transition"
            >
              <Printer className="h-3 w-3 shrink-0 text-[#A8D96C]" />
              <span>Fax: +1 737 727 4774</span>
            </a>

            <span className="hidden sm:inline text-white/35">|</span>

            <a
              href="mailto:enquiry@indusdates.com"
              className="inline-flex items-center gap-1 whitespace-nowrap hover:text-[#F3C669] transition"
            >
              <Mail className="h-3 w-3 shrink-0 text-[#A8D96C]" />
              <span>enquiry@indusdates.com</span>
            </a>

            <span className="hidden xl:inline text-white/35">|</span>

            <span className="hidden xl:inline-flex items-center gap-1 whitespace-nowrap text-white/95">
              <Clock className="h-3 w-3 shrink-0 text-[#A8D96C]" />
              <span>Mon – Sat: 9:00 AM – 6:00 PM (PKT)</span>
            </span>
          </div>

          {/* Right: Follow Us + Crisp SVG Social Icons + Language */}
          <div className="flex items-center gap-2.5 whitespace-nowrap">
            <span className="hidden lg:inline text-[10.5px] text-white/90">
              Follow Us:
            </span>

            <SocialIconsBar />

            <span className="hidden sm:inline text-white/35">|</span>

            <div className="relative inline-flex items-center">
              <Globe className="mr-1 h-3 w-3 text-[#E6A03C]" />
              <select
                aria-label="Select Language"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="appearance-none bg-transparent pr-3.5 text-[11px] font-medium text-white focus:outline-none cursor-pointer"
              >
                <option value="English" className="text-[#0A2912]">
                  English
                </option>
                <option value="Arabic" className="text-[#0A2912]">
                  العربية
                </option>
              </select>
              <ChevronDown className="pointer-events-none -ml-3 h-3 w-3 text-white/85" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center shrink-0">
          <img
            src="/logo.png"
            alt="Indus Dates — Premium By Nature"
            className="h-9 sm:h-10 w-auto object-contain"
          />
        </Link>

        {/* Desktop Page Links with Brown Underline */}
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
              <ChevronDown className="h-3.5 w-3.5 shrink-0" />
              <span className={underlineClass("/our-dates")} />
            </Link>
            {openDropdown === "dates" && (
              <div className="absolute left-0 top-full w-72 rounded-xl border border-[#E5DEC9] bg-white p-2 shadow-lg z-50">
                {ourDatesItems.map((sub) => (
                  <Link
                    key={sub.label}
                    href={sub.href}
                    onClick={() => setOpenDropdown(null)}
                    className="block whitespace-normal rounded-lg px-3 py-2 text-xs text-[#1A241E] hover:bg-[#FBF9F5] hover:text-[#7A3B12]"
                  >
                    {sub.label}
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
              <ChevronDown className="h-3.5 w-3.5 shrink-0" />
              <span className={underlineClass("/dates-products")} />
            </Link>
            {openDropdown === "products" && (
              <div className="absolute left-0 top-full w-64 rounded-xl border border-[#E5DEC9] bg-white p-2 shadow-lg z-50">
                {datesProductsItems.map((sub) => (
                  <Link
                    key={sub.label}
                    href={sub.href}
                    onClick={() => setOpenDropdown(null)}
                    className="block whitespace-normal rounded-lg px-3 py-2 text-xs text-[#1A241E] hover:bg-[#FBF9F5] hover:text-[#7A3B12]"
                  >
                    {sub.label}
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
            className="hidden lg:inline-flex rounded-lg p-2 text-[#1A241E] hover:bg-[#FBF9F5] hover:text-[#7A3B12] transition"
          >
            <Search className="h-4 w-4" />
          </button>

          <Link
            href="/contact-us#quote-form"
            className="inline-flex lg:hidden items-center gap-1 whitespace-nowrap rounded-full bg-gradient-to-r from-[#114E1D] to-[#1D7A2E] px-3.5 py-1.5 text-xs font-bold text-white shadow-xs hover:opacity-95 transition"
          >
            <span>Get Quote</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <Link
            href="/contact-us#quote-form"
            style={{ backgroundColor: BROWN }}
            className="hidden lg:inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-4 py-2 text-xs font-bold text-white shadow-xs hover:brightness-90 transition"
          >
            <span>Request a Quote</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Mobile Menu"
            className="lg:hidden rounded-md p-1.5 text-[#0A2912] hover:bg-[#FBF9F5]"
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
        <div className="border-t border-[#E5DEC9] bg-[#FBF9F5] px-4 py-3">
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
              className="w-full rounded-lg border border-[#E5DEC9] bg-white px-3.5 py-2 text-xs sm:text-sm text-[#1A241E] focus:border-[#7A3B12] focus:outline-none"
            />
            <button
              type="submit"
              style={{ backgroundColor: BROWN }}
              className="whitespace-nowrap rounded-lg px-4 py-2 text-xs font-bold text-white hover:brightness-90"
            >
              Search
            </button>
          </form>
        </div>
      )}

      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E5DEC9] bg-white px-4 py-4 space-y-2">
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
              className={`block rounded-lg px-3 py-2 text-sm font-semibold transition ${
                isActive(item.href)
                  ? "bg-[#FBF5F0] text-[#7A3B12] border-l-2 border-[#7A3B12]"
                  : "text-[#1A241E] hover:bg-[#FBF9F5] hover:text-[#7A3B12]"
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