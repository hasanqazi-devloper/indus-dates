"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Phone,
  Printer,
  Mail,
  ChevronDown,
  ChevronRight,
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

type GradeKey = "select" | "gaq" | "faq" | "industrial";

interface GradeItem {
  key: GradeKey;
  label: string;
  href: string;
  title: string;
  pittedImg: string;
  unpittedImg: string;
  ctaLabel: string;
}

const ASEEL_GRADES: GradeItem[] = [
  {
    key: "select",
    label: "Select",
    href: "/our-dates/pakistani-dates/aseel-dates/select",
    title: "Aseel Select",
    pittedImg: "/dates/aseel-pitted.png",
    unpittedImg: "/dates/aseel-unpitted.png",
    ctaLabel: "View Aseel Select Dates",
  },
  {
    key: "gaq",
    label: "GAQ",
    href: "/our-dates/pakistani-dates/aseel-dates/gaq",
    title: "Aseel GAQ",
    pittedImg: "/dates/aseel-pitted.png",
    unpittedImg: "/dates/aseel-unpitted.png",
    ctaLabel: "View Aseel GAQ Dates",
  },
  {
    key: "faq",
    label: "FAQ",
    href: "/our-dates/pakistani-dates/aseel-dates/faq",
    title: "Aseel FAQ",
    pittedImg: "/dates/aseel-pitted.png",
    unpittedImg: "/dates/aseel-unpitted.png",
    ctaLabel: "View Aseel FAQ Dates",
  },
  {
    key: "industrial",
    label: "Industrial",
    href: "/our-dates/pakistani-dates/aseel-dates/industrial",
    title: "Aseel Industrial",
    pittedImg: "/dates/aseel-pitted.png",
    unpittedImg: "/dates/aseel-unpitted.png",
    ctaLabel: "View Aseel Industrial Dates",
  },
];

const datesProductsItems = [
  { label: "Chopped / Diced Dates", href: "/dates-products#diced-dates" },
  { label: "Date Paste", href: "/dates-products#date-paste" },
  { label: "Date Sliced", href: "/dates-products#sliced-dates" },
  { label: "Date Powder", href: "/dates-products#date-powder" },
  { label: "Date Syrup", href: "/dates-products#date-syrup" },
  { label: "Center Cut Date", href: "/dates-products#center-cut-date" },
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
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [language, setLanguage] = useState("English");

  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [hoveredOrigin, setHoveredOrigin] = useState<
    "pakistani" | "dried" | null
  >(null);
  const [hoveredPakistaniItem, setHoveredPakistaniItem] = useState<
    "aseel" | null
  >(null);
  const [hoveredGrade, setHoveredGrade] = useState<GradeKey | null>(null);
  const [hoveredDriedItem, setHoveredDriedItem] = useState<
    "yellow" | "brown" | null
  >(null);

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

  const openDatesMenu = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenDropdown("dates");
  };

  const closeDatesMenu = () => {
    closeTimer.current = setTimeout(() => {
      setOpenDropdown(null);
      setHoveredOrigin(null);
      setHoveredPakistaniItem(null);
      setHoveredGrade(null);
      setHoveredDriedItem(null);
    }, 140);
  };

  const resetMenus = () => {
    setOpenDropdown(null);
    setHoveredOrigin(null);
    setHoveredPakistaniItem(null);
    setHoveredGrade(null);
    setHoveredDriedItem(null);
    setMobileMenuOpen(false);
  };

  const activeGradeObj =
    ASEEL_GRADES.find((g) => g.key === hoveredGrade) || ASEEL_GRADES[0];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E5DEC9] bg-white shadow-xs">
      {/* Top Bar */}
      <div className="bg-[#0B3D16] border-b border-[#E5C158]/35 text-white text-[10px] sm:text-[11px]">
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-3 py-1 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-2 sm:px-6 sm:py-1.5 lg:px-8">
          <div className="flex items-center justify-between gap-x-2 sm:justify-start sm:flex-wrap sm:gap-x-2.5 sm:gap-y-1 font-medium overflow-x-auto no-scrollbar">
            <a
              href="tel:+923001276620"
              className="inline-flex items-center gap-1 whitespace-nowrap text-white hover:text-[#F4B41A]"
            >
              <Phone className="h-2.5 w-2.5 sm:h-3 sm:w-3 shrink-0 text-[#F4B41A]" />
              <span>+92 300 1276620</span>
            </a>
            <span className="text-white/35">|</span>
            <a
              href="tel:+15126786123"
              className="hidden sm:inline-flex items-center gap-1 whitespace-nowrap text-white hover:text-[#F4B41A]"
            >
              <Phone className="h-3 w-3 shrink-0 text-[#F4B41A]" />
              <span>+1 512 678 6123</span>
            </a>
            <span className="hidden md:inline text-white/35">|</span>
            <a
              href="tel:+17377274774"
              title="US Fax"
              className="hidden md:inline-flex items-center gap-1 whitespace-nowrap text-white hover:text-[#F4B41A]"
            >
              <Printer className="h-3 w-3 shrink-0 text-[#F4B41A]" />
              <span>Fax: +1 737 727 4774</span>
            </a>
            <span className="hidden sm:inline text-white/35">|</span>
            <a
              href="mailto:inquiry@indusdates.com"
              className="inline-flex items-center gap-1 whitespace-nowrap text-white hover:text-[#F4B41A]"
            >
              <Mail className="h-2.5 w-2.5 sm:h-3 sm:w-3 shrink-0 text-[#F4B41A]" />
              <span>inquiry@indusdates.com</span>
            </a>
          </div>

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
                className="appearance-none bg-transparent pr-3.5 text-[10px] sm:text-[11px] font-medium text-white focus:outline-none cursor-pointer"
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

      {/* Main Nav */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center shrink-0">
          <Image
            src="/logo.png"
            alt="Indus Dates — Premium By Nature"
            width={160}
            height={44}
            sizes="160px"
            priority
            className="h-9 sm:h-10 w-auto object-contain"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-5 xl:gap-6 text-[13px] font-semibold whitespace-nowrap">
          <Link href="/" className={navLinkClass("/")}>
            <span>Home</span>
            <span className={underlineClass("/")} />
          </Link>

          <Link href="/about" className={navLinkClass("/about")}>
            <span>About Us</span>
            <span className={underlineClass("/about")} />
          </Link>

          {/* STEP-BY-STEP CASCADING DROPDOWN: Our Dates */}
          <div
            className="relative"
            onMouseEnter={openDatesMenu}
            onMouseLeave={closeDatesMenu}
          >
            <Link href="/our-dates" className={navLinkClass("/our-dates")}>
              <span>Our Dates</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  openDropdown === "dates" ? "rotate-180 text-[#7A3B12]" : ""
                }`}
              />
              <span className={underlineClass("/our-dates")} />
            </Link>

            {openDropdown === "dates" && (
              <div className="absolute left-0 top-full z-50 w-56 rounded-xl border border-[#E5DEC9] bg-white p-1.5 shadow-xl">
                {/* Level 1 -> Pakistani Dates */}
                <div
                  className="relative"
                  onMouseEnter={() => {
                    setHoveredOrigin("pakistani");
                    setHoveredDriedItem(null);
                  }}
                >
                  <Link
                    href="/our-dates/pakistani-dates"
                    onClick={resetMenus}
                    className={`flex items-center justify-between rounded-lg px-3 py-2 text-xs font-semibold ${
                      hoveredOrigin === "pakistani"
                        ? "bg-[#FBF3EC] text-[#7A3B12]"
                        : "text-[#1A241E] hover:bg-[#FBF9F5]"
                    }`}
                  >
                    <span>Pakistani Dates</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </Link>

                  {/* Level 2 -> Pakistani Varieties */}
                  {hoveredOrigin === "pakistani" && (
                    <div className="absolute left-full top-0 ml-1.5 w-56 rounded-xl border border-[#E5DEC9] bg-white p-1.5 shadow-xl">
                      <div
                        className="relative"
                        onMouseEnter={() => setHoveredPakistaniItem("aseel")}
                      >
                        <Link
                          href="/our-dates/pakistani-dates/aseel-dates"
                          onClick={resetMenus}
                          className={`flex items-center justify-between rounded-lg px-3 py-2 text-xs font-semibold ${
                            hoveredPakistaniItem === "aseel"
                              ? "bg-[#FBF3EC] text-[#7A3B12]"
                              : "text-[#1A241E] hover:bg-[#FBF9F5]"
                          }`}
                        >
                          <span>Aseel Dates</span>
                          <ChevronRight className="h-3.5 w-3.5" />
                        </Link>

                        {/* Level 3 -> Aseel Grades */}
                        {hoveredPakistaniItem === "aseel" && (
                          <div className="absolute left-full top-0 ml-1.5 w-44 rounded-xl border border-[#E5DEC9] bg-white p-1.5 shadow-xl">
                            {ASEEL_GRADES.map((grade) => (
                              <div
                                key={grade.key}
                                className="relative"
                                onMouseEnter={() => setHoveredGrade(grade.key)}
                              >
                                <Link
                                  href={grade.href}
                                  onClick={resetMenus}
                                  className={`flex items-center justify-between rounded-lg px-3 py-2 text-xs font-semibold ${
                                    hoveredGrade === grade.key
                                      ? "bg-[#FBF3EC] text-[#7A3B12]"
                                      : "text-[#1A241E] hover:bg-[#FBF9F5]"
                                  }`}
                                >
                                  <span>{grade.label}</span>
                                  <ChevronRight className="h-3.5 w-3.5" />
                                </Link>

                                {/* Level 4 -> Pitted / Un-pitted Flyout */}
                                {hoveredGrade === grade.key && (
                                  <div className="absolute left-full top-0 ml-1.5 w-60 rounded-xl border border-[#E5DEC9] bg-white p-2.5 shadow-xl">
                                    <p className="text-xs font-extrabold text-[#141C17]">
                                      {activeGradeObj.title}
                                    </p>
                                    <div className="mt-2 grid grid-cols-2 gap-1.5">
                                      <Link
                                        href={`${activeGradeObj.href}?variant=pitted`}
                                        onClick={resetMenus}
                                        className="flex flex-col items-center rounded-lg border border-[#EFEAE0] p-1.5 hover:border-[#0E4D1B]"
                                      >
                                        <div className="relative h-12 w-full">
                                          <Image
                                            src={activeGradeObj.pittedImg}
                                            alt="Pitted"
                                            fill
                                            sizes="100px"
                                            className="object-contain"
                                          />
                                        </div>
                                        <span className="mt-1 text-[10px] font-bold text-[#0E4D1B]">
                                          Pitted
                                        </span>
                                      </Link>
                                      <Link
                                        href={`${activeGradeObj.href}?variant=unpitted`}
                                        onClick={resetMenus}
                                        className="flex flex-col items-center rounded-lg border border-[#EFEAE0] p-1.5 hover:border-[#7A3B12]"
                                      >
                                        <div className="relative h-12 w-full">
                                          <Image
                                            src={activeGradeObj.unpittedImg}
                                            alt="Un-pitted"
                                            fill
                                            sizes="100px"
                                            className="object-contain"
                                          />
                                        </div>
                                        <span className="mt-1 text-[10px] font-bold text-[#7A3B12]">
                                          Un-pitted
                                        </span>
                                      </Link>
                                    </div>
                                    <Link
                                      href={activeGradeObj.href}
                                      onClick={resetMenus}
                                      className="mt-2 flex items-center justify-center gap-1.5 rounded-lg bg-[#7A3B12] px-2.5 py-2 text-[11px] font-extrabold text-white hover:brightness-105"
                                    >
                                      <span>{activeGradeObj.ctaLabel}</span>
                                      <ArrowRight className="h-3 w-3" />
                                    </Link>
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      <Link
                        href="/our-dates/pakistani-dates/begum-jungi"
                        onMouseEnter={() => setHoveredPakistaniItem(null)}
                        onClick={resetMenus}
                        className="block rounded-lg px-3 py-2 text-xs font-semibold text-[#1A241E] hover:bg-[#FBF9F5] hover:text-[#7A3B12]"
                      >
                        Begum Jungi (BJ)
                      </Link>
                      <Link
                        href="/our-dates/pakistani-dates/turbat-mix"
                        onMouseEnter={() => setHoveredPakistaniItem(null)}
                        onClick={resetMenus}
                        className="block rounded-lg px-3 py-2 text-xs font-semibold text-[#1A241E] hover:bg-[#FBF9F5] hover:text-[#7A3B12]"
                      >
                        Turbat Mix (T-Mix)
                      </Link>
                      <Link
                        href="/our-dates/pakistani-dates/organic-dates"
                        onMouseEnter={() => setHoveredPakistaniItem(null)}
                        onClick={resetMenus}
                        className="block rounded-lg px-3 py-2 text-xs font-semibold text-[#1A241E] hover:bg-[#FBF9F5] hover:text-[#7A3B12]"
                      >
                        Organic Dates
                      </Link>
                    </div>
                  )}
                </div>

                {/* Level 1 -> Saudi Dates (Direct Page) */}
                <Link
                  href="/our-dates/saudi-dates"
                  onMouseEnter={() => {
                    setHoveredOrigin(null);
                    setHoveredPakistaniItem(null);
                  }}
                  onClick={resetMenus}
                  className="block rounded-lg px-3 py-2 text-xs font-semibold text-[#1A241E] hover:bg-[#FBF9F5] hover:text-[#7A3B12]"
                >
                  Saudi Dates
                </Link>

                {/* Level 1 -> Irani Dates (Direct Page) */}
                <Link
                  href="/our-dates/irani-dates"
                  onMouseEnter={() => {
                    setHoveredOrigin(null);
                    setHoveredPakistaniItem(null);
                  }}
                  onClick={resetMenus}
                  className="block rounded-lg px-3 py-2 text-xs font-semibold text-[#1A241E] hover:bg-[#FBF9F5] hover:text-[#7A3B12]"
                >
                  Irani Dates
                </Link>

                {/* Level 1 -> Dried Dates (Chuhara) */}
                <div
                  className="relative"
                  onMouseEnter={() => {
                    setHoveredOrigin("dried");
                    setHoveredPakistaniItem(null);
                  }}
                >
                  <Link
                    href="/our-dates/dried-dates"
                    onClick={resetMenus}
                    className={`flex items-center justify-between rounded-lg px-3 py-2 text-xs font-semibold ${
                      hoveredOrigin === "dried"
                        ? "bg-[#FBF3EC] text-[#7A3B12]"
                        : "text-[#1A241E] hover:bg-[#FBF9F5]"
                    }`}
                  >
                    <span>Dried Dates (Chuhara)</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </Link>

                  {/* Level 2 -> Yellow & Brown Chuhara */}
                  {hoveredOrigin === "dried" && (
                    <div className="absolute left-full top-0 ml-1.5 w-48 rounded-xl border border-[#E5DEC9] bg-white p-1.5 shadow-xl">
                      <Link
                        href="/our-dates/dried-dates/yellow"
                        onMouseEnter={() => setHoveredDriedItem("yellow")}
                        onClick={resetMenus}
                        className={`flex items-center justify-between rounded-lg px-3 py-2 text-xs font-semibold ${
                          hoveredDriedItem === "yellow"
                            ? "bg-[#FBF3EC] text-[#7A3B12]"
                            : "text-[#1A241E] hover:bg-[#FBF9F5]"
                        }`}
                      >
                        <span>Yellow Chuhara</span>
                        <ChevronRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        href="/our-dates/dried-dates/brown"
                        onMouseEnter={() => setHoveredDriedItem("brown")}
                        onClick={resetMenus}
                        className={`flex items-center justify-between rounded-lg px-3 py-2 text-xs font-semibold ${
                          hoveredDriedItem === "brown"
                            ? "bg-[#FBF3EC] text-[#7A3B12]"
                            : "text-[#1A241E] hover:bg-[#FBF9F5]"
                        }`}
                      >
                        <span>Brown Chuhara</span>
                        <ChevronRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Dates Products */}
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
              <ChevronDown className="h-3.5 w-3.5" />
              <span className={underlineClass("/dates-products")} />
            </Link>
            {openDropdown === "products" && (
              <div className="absolute left-0 top-full z-50 w-64 rounded-xl border border-[#E5DEC9] bg-white p-3 shadow-xl">
                <div className="mb-2 border-b-2 border-[#7A3B12] pb-1.5">
                  <span className="font-serif text-sm font-bold text-[#0B3D16]">
                    Date Products
                  </span>
                </div>
                <div className="space-y-0.5">
                  {datesProductsItems.map((sub) => (
                    <Link
                      key={sub.label}
                      href={sub.href}
                      onClick={() => setOpenDropdown(null)}
                      className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-semibold text-[#1A241E] transition-colors hover:bg-[#FBF9F5] hover:text-[#7A3B12]"
                    >
                      <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#7A3B12]" />
                      <span>{sub.label}</span>
                    </Link>
                  ))}
                </div>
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
            className="hidden lg:inline-flex rounded-lg p-2 text-[#1A241E] hover:bg-[#FBF9F5] hover:text-[#7A3B12] cursor-pointer"
          >
            <Search className="h-4 w-4" />
          </button>

          <Link
            href="/contact-us#quote-form"
            className="inline-flex lg:hidden items-center gap-1 whitespace-nowrap rounded-full bg-gradient-to-r from-[#114E1D] to-[#1D7A2E] px-3.5 py-1.5 text-xs font-bold text-white"
          >
            <span>Get Quote</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#F4B41A]" />
          </Link>

          <Link
            href="/contact-us#quote-form"
            style={{ backgroundColor: BROWN }}
            className="hidden lg:inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-4 py-2 text-xs font-bold text-white hover:brightness-105"
          >
            <span>Request a Quote</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#F4B41A]" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Mobile Menu"
            className="lg:hidden rounded-md p-1.5 text-[#0A2912] hover:bg-[#FBF9F5] cursor-pointer"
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
              className="whitespace-nowrap rounded-lg px-4 py-2 text-xs font-bold text-white cursor-pointer"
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
              onClick={resetMenus}
              className={`block rounded-lg px-3 py-2 text-sm font-semibold ${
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