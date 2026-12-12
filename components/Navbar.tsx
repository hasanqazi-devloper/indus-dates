"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Phone,
  Mail,
  ChevronDown,
  Search,
  ArrowRight,
  Menu,
  X,
  Globe,
} from "lucide-react";

const ourDatesItems = [
  { label: "Pakistani Dates (Aseel, Begum Jungi, Turbat, Organic)", href: "/our-dates#pakistani-dates" },
  { label: "Saudi Dates (Sukri, Medjool, Amber, Ajwa)", href: "/our-dates#saudi-dates" },
  { label: "Irani Dates (Mazafati, Zahedi, Rabbi)", href: "/our-dates#irani-dates" },
  { label: "Dried Chuhara (Yellow & Brown)", href: "/our-dates#dried-chuhara" },
];

const datesProductsItems = [
  { label: "Date Paste", href: "/dates-products#date-paste" },
  { label: "Chopped / Diced Dates", href: "/dates-products#diced-dates" },
  { label: "Sliced & Center Cut Dates", href: "/dates-products#sliced-dates" },
  { label: "Date Powder & Date Syrup", href: "/dates-products#powder-syrup" },
];

export default function Navbar() {
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [language, setLanguage] = useState("English");
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-xs border-b border-[#E5DEC9]">
      {/* Top Bar */}
      <div className="bg-[#235C23] text-white text-xs">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3 text-[11px] sm:text-xs font-medium whitespace-nowrap">
            <a
              href="tel:+923001276820"
              className="inline-flex items-center gap-1.5 hover:text-[#E6A03C] transition"
            >
              <Phone className="h-3.5 w-3.5 shrink-0" />
              <span>+92 300 1276820</span>
            </a>
            <span className="text-white/40">|</span>
            <a
              href="tel:+15125430658"
              className="hidden sm:inline-flex items-center gap-1 hover:text-[#E6A03C] transition"
            >
              <span>+1 512 543 0658</span>
            </a>
            <span className="hidden sm:inline text-white/40">|</span>
            <a
              href="mailto:export@indusdates.com"
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-[#E6A03C] transition"
            >
              <Mail className="h-3.5 w-3.5 shrink-0" />
              <span>export@indusdates.com</span>
            </a>
          </div>

          <div className="flex items-center gap-3 text-[11px] whitespace-nowrap">
            <div className="hidden md:flex items-center gap-1.5">
              <a
                href="https://wa.me/923001276820"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-[10px] font-bold"
              >
                W
              </a>
              <Link
                href="/contact-us"
                aria-label="Facebook"
                className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-[10px] font-bold"
              >
                f
              </Link>
              <Link
                href="/contact-us"
                aria-label="Instagram"
                className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-[10px] font-bold"
              >
                ig
              </Link>
              <Link
                href="/contact-us"
                aria-label="LinkedIn"
                className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-[10px] font-bold"
              >
                in
              </Link>
            </div>

            <span className="hidden md:inline text-white/30">|</span>

            <div className="relative inline-flex items-center">
              <Globe className="mr-1 h-3.5 w-3.5 text-[#E6A03C]" />
              <select
                aria-label="Select Language"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="appearance-none bg-transparent pr-4 text-xs font-medium text-white focus:outline-none cursor-pointer"
              >
                <option value="English" className="text-[#0A2912]">
                  English
                </option>
                <option value="Arabic" className="text-[#0A2912]">
                  العربية
                </option>
              </select>
              <ChevronDown className="pointer-events-none -ml-3 h-3 w-3 text-white/80" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Horizontal Logo Link */}
        <Link href="/" className="flex items-center shrink-0">
          <img
            src="/logo.png"
            alt="Indus Dates — Premium By Nature"
            className="h-9 sm:h-10 w-auto object-contain"
          />
        </Link>

        {/* Desktop Page Links */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-6 text-[13px] font-semibold text-[#1A241E] whitespace-nowrap">
          <Link href="/" className="whitespace-nowrap hover:text-[#7B3E16] transition">
            Home
          </Link>
          <Link href="/about" className="whitespace-nowrap hover:text-[#7B3E16] transition">
            About Us
          </Link>

          {/* Our Dates Page + Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("dates")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <Link
              href="/our-dates"
              className="inline-flex items-center gap-1 whitespace-nowrap hover:text-[#7B3E16] transition py-1.5"
            >
              <span>Our Dates</span>
              <ChevronDown className="h-3.5 w-3.5 shrink-0" />
            </Link>
            {openDropdown === "dates" && (
              <div className="absolute left-0 top-full w-72 rounded-xl border border-[#E5DEC9] bg-white p-2 shadow-lg z-50">
                {ourDatesItems.map((sub) => (
                  <Link
                    key={sub.label}
                    href={sub.href}
                    onClick={() => setOpenDropdown(null)}
                    className="block whitespace-normal rounded-lg px-3 py-2 text-xs text-[#1A241E] hover:bg-[#FBF9F5] hover:text-[#114E1D]"
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Dates Products Page + Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("products")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <Link
              href="/dates-products"
              className="inline-flex items-center gap-1 whitespace-nowrap hover:text-[#7B3E16] transition py-1.5"
            >
              <span>Dates Products</span>
              <ChevronDown className="h-3.5 w-3.5 shrink-0" />
            </Link>
            {openDropdown === "products" && (
              <div className="absolute left-0 top-full w-64 rounded-xl border border-[#E5DEC9] bg-white p-2 shadow-lg z-50">
                {datesProductsItems.map((sub) => (
                  <Link
                    key={sub.label}
                    href={sub.href}
                    onClick={() => setOpenDropdown(null)}
                    className="block whitespace-normal rounded-lg px-3 py-2 text-xs text-[#1A241E] hover:bg-[#FBF9F5] hover:text-[#114E1D]"
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/quality-certification"
            className="whitespace-nowrap hover:text-[#7B3E16] transition"
          >
            Quality &amp; Certification
          </Link>
          <Link
            href="/export-markets"
            className="whitespace-nowrap hover:text-[#7B3E16] transition"
          >
            Export Markets
          </Link>
          <Link
            href="/contact-us"
            className="whitespace-nowrap hover:text-[#7B3E16] transition"
          >
            Contact Us
          </Link>
        </nav>

        {/* Right Actions: Desktop Search + Quote CTA | Mobile Pill Get Quote + Hamburger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen(!searchOpen)}
            aria-label="Search Products"
            className="hidden lg:inline-flex rounded-lg p-2 text-[#1A241E] hover:bg-[#FBF9F5] hover:text-[#114E1D] transition"
          >
            <Search className="h-4 w-4" />
          </button>

          {/* Mobile Pill CTA ("Get Quote ->") */}
          <Link
            href="/contact-us#quote-form"
            className="inline-flex lg:hidden items-center gap-1 whitespace-nowrap rounded-full bg-gradient-to-r from-[#114E1D] to-[#1D7A2E] px-3.5 py-1.5 text-xs font-bold text-white shadow-xs hover:opacity-95 transition"
          >
            <span>Get Quote</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          {/* Desktop CTA ("Request a Quote ->") */}
          <Link
            href="/contact-us#quote-form"
            className="hidden lg:inline-flex items-center gap-1.5 whitespace-nowrap rounded-md bg-[#8C4A19] px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-[#6F3811] transition"
          >
            <span>Request a Quote</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" />
          </Link>

          {/* Mobile Hamburger Icon */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Mobile Menu"
            className="lg:hidden rounded-md p-1.5 text-[#0A2912] hover:bg-[#FBF9F5]"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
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
              className="w-full rounded-lg border border-[#E5DEC9] bg-white px-3.5 py-2 text-xs sm:text-sm text-[#1A241E] focus:border-[#114E1D] focus:outline-none"
            />
            <button
              type="submit"
              className="whitespace-nowrap rounded-lg bg-[#114E1D] px-4 py-2 text-xs font-bold text-white hover:bg-[#0A2912]"
            >
              Search
            </button>
          </form>
        </div>
      )}

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E5DEC9] bg-white px-4 py-4 space-y-2.5">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block rounded-lg px-3 py-2 text-sm font-semibold text-[#1A241E] hover:bg-[#FBF9F5]"
          >
            Home
          </Link>
          <Link
            href="/about"
            onClick={() => setMobileMenuOpen(false)}
            className="block rounded-lg px-3 py-2 text-sm font-semibold text-[#1A241E] hover:bg-[#FBF9F5]"
          >
            About Us
          </Link>
          <Link
            href="/our-dates"
            onClick={() => setMobileMenuOpen(false)}
            className="block rounded-lg px-3 py-2 text-sm font-semibold text-[#1A241E] hover:bg-[#FBF9F5]"
          >
            Our Dates
          </Link>
          <Link
            href="/dates-products"
            onClick={() => setMobileMenuOpen(false)}
            className="block rounded-lg px-3 py-2 text-sm font-semibold text-[#1A241E] hover:bg-[#FBF9F5]"
          >
            Dates Products
          </Link>
          <Link
            href="/quality-certification"
            onClick={() => setMobileMenuOpen(false)}
            className="block rounded-lg px-3 py-2 text-sm font-semibold text-[#1A241E] hover:bg-[#FBF9F5]"
          >
            Quality &amp; Certification
          </Link>
          <Link
            href="/export-markets"
            onClick={() => setMobileMenuOpen(false)}
            className="block rounded-lg px-3 py-2 text-sm font-semibold text-[#1A241E] hover:bg-[#FBF9F5]"
          >
            Export Markets
          </Link>
          <Link
            href="/contact-us"
            onClick={() => setMobileMenuOpen(false)}
            className="block rounded-lg px-3 py-2 text-sm font-semibold text-[#1A241E] hover:bg-[#FBF9F5]"
          >
            Contact Us
          </Link>
        </div>
      )}
    </header>
  );
}