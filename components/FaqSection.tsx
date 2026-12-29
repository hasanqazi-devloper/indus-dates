"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  ArrowRight,
  HelpCircle,
  Mail,
  Sprout,
  MapPin,
  Award,
  Layers,
  Package,
  Boxes,
  Ship,
  Clock,
  Tag,
  FlaskConical,
  ShieldCheck,
  Headphones,
  type LucideIcon,
} from "lucide-react";

interface FaqItem {
  num: string;
  icon: LucideIcon;
  q: string;
  a: string;
  extra: string;
}

const leftFaqs: FaqItem[] = [
  {
    num: "01",
    icon: Sprout,
    q: "What varieties of dates does Indus Dates offer?",
    a: "We offer Pakistani Aseel Dates in multiple commercial grades, along with selected Saudi and Iranian date varieties and a range of date-based products.",
    extra:
      "Available across bulk wholesale cartons, retail packs, and industrial date ingredients.",
  },
  {
    num: "02",
    icon: MapPin,
    q: "Where are your dates sourced from?",
    a: "Our specialty is Pakistani Aseel Dates sourced from Khairpur, Sindh, Pakistan. We also supply selected dates from Saudi Arabia and Iran.",
    extra:
      "Direct farm sourcing and export coordination through Pakistan trade channels.",
  },
  {
    num: "03",
    icon: Award,
    q: "What grades of Aseel Dates are available?",
    a: "We offer four commercial grades: Select, GAQ, FAQ and Industrial, subject to product availability and buyer requirements.",
    extra:
      "Sorted according to caliber, moisture level, appearance, and end-use application.",
  },
  {
    num: "04",
    icon: Layers,
    q: "Do you offer pitted and un-pitted dates?",
    a: "Yes. Pitted and un-pitted options are available for selected date varieties, depending on grade, processing requirements and order specifications.",
    extra:
      "Specify pitted or un-pitted requirements when requesting your export quotation.",
  },
  {
    num: "05",
    icon: Package,
    q: "What packaging options do you offer?",
    a: "We offer retail packs, bulk packaging, customized cartons, food-grade packaging and private-label packaging solutions according to buyer requirements.",
    extra:
      "Supports standard export cartons as well as custom buyer-branded retail and bulk packs.",
  },
  {
    num: "06",
    icon: Boxes,
    q: "What is your minimum order quantity (MOQ)?",
    a: "MOQ depends on the date variety, grade, packaging format and destination market. Please contact our sales team for order-specific details.",
    extra:
      "Share your target product and destination port for an exact container or order MOQ.",
  },
];

const rightFaqs: FaqItem[] = [
  {
    num: "07",
    icon: Ship,
    q: "Do you offer international shipping?",
    a: "Yes. We support international export shipments and coordinate shipping arrangements according to the agreed trade terms and destination.",
    extra:
      "Export documentation and shipment planning tailored to agreed Incoterms.",
  },
  {
    num: "08",
    icon: Clock,
    q: "How long does it take to receive an international order?",
    a: "Delivery time depends on order confirmation, product preparation, packaging, shipping arrangements and destination. Our team can provide an estimated timeline for your shipment.",
    extra:
      "Timelines vary by harvest season, customization needs, and sea or air transit route.",
  },
  {
    num: "09",
    icon: Tag,
    q: "Do you offer private-label and OEM services?",
    a: "Yes. We provide private-label solutions, including custom branding, logo placement, packaging design, retail packs and customized cartons.",
    extra:
      "Tailored for importers, distributors, and retail brands seeking custom packaging.",
  },
  {
    num: "10",
    icon: FlaskConical,
    q: "Can I request product samples before placing a bulk order?",
    a: "Sample availability can be discussed with our sales team. Sample arrangements depend on the product, destination and shipping requirements.",
    extra:
      "Contact our export team with your company details and requested varieties.",
  },
  {
    num: "11",
    icon: ShieldCheck,
    q: "What is your return, replacement or quality-claim policy?",
    a: "Quality claims and shipment-related concerns are handled according to the agreed product specifications, inspection terms and sales contract. Please contact our team with supporting details.",
    extra:
      "Prompt review based on agreed pre-shipment and contract specifications.",
  },
  {
    num: "12",
    icon: Headphones,
    q: "How can I contact Indus Dates or stay updated?",
    a: "You can contact our sales team through email, WhatsApp or the website inquiry form. Follow our social media channels for product updates, export news and industry insights.",
    extra:
      "Use the quotation form or contact page for direct B2B and export inquiries.",
  },
];

function FaqCard({
  item,
  isOpen,
  onToggle,
  delayMs,
  mounted,
}: {
  item: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
  delayMs: number;
  mounted: boolean;
}) {
  const Icon = item.icon;

  return (
    <div
      style={{
        animationDelay: mounted ? `${delayMs}ms` : "0ms",
      }}
      className={`faq-card-anim group relative overflow-hidden rounded-lg border transition-all duration-300 ease-out ${
        isOpen
          ? "border-[#0E4D1B]/60 bg-[#FBF8F1] shadow-[0_8px_20px_rgba(14,77,27,0.08)]"
          : "border-[#E6DEC9] bg-[#F7F3EA] hover:-translate-y-0.5 hover:border-[#0E4D1B]/40 hover:bg-[#FCF9F3] hover:shadow-[0_6px_16px_rgba(14,77,27,0.06)]"
      }`}
    >
      {/* Subtle Top Gold Accent Bar */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] origin-left bg-gradient-to-r from-[#0E4D1B] via-[#D9A136] to-[#8F3D19] transition-transform duration-300 ${
          isOpen ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
        }`}
      />

      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-stretch justify-between text-left cursor-pointer"
      >
        <div className="flex shrink-0 items-center">
          <div
            style={{
              clipPath: "polygon(0% 0%, 100% 0%, 84% 100%, 0% 100%)",
            }}
            className="flex h-full min-h-[44px] w-[44px] sm:w-[50px] items-center justify-center rounded-l-lg bg-gradient-to-b from-[#0E561E] to-[#083B13] pr-1.5 text-[12.5px] sm:text-[13.5px] font-medium tracking-tight text-white transition-colors duration-200 group-hover:from-[#126825] group-hover:to-[#0A4617]"
          >
            {item.num}
          </div>

          <div className="flex w-8 sm:w-10 items-center justify-center px-1">
            <Icon
              strokeWidth={1.45}
              className="h-4 w-4 sm:h-[18px] sm:w-[18px] text-[#0D4A1A] transition-transform duration-200 group-hover:scale-110"
            />
          </div>

          <div className="my-2 h-[calc(100%-16px)] w-[1px] bg-[#DFC884]" />
        </div>

        <div className="flex flex-1 items-center justify-between gap-2 px-2.5 py-2 min-w-0">
          <div className="min-w-0 flex-1">
            <h3 className="text-[12px] sm:text-[12.5px] font-medium leading-[1.35] text-[#111814] transition-colors duration-200 group-hover:text-[#0E4D1B]">
              {item.q}
            </h3>

            {/* Smooth Grid Accordion Reveal */}
            <div
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                isOpen
                  ? "mt-1.5 grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="space-y-1 border-t border-[#E6DEC9]/80 pt-1.5">
                  <p className="text-[11px] sm:text-[11.5px] font-normal leading-[1.48] text-[#2A342D]">
                    {item.a}
                  </p>
                  <p className="text-[10.5px] font-medium leading-[1.4] text-[#0E4D1B]">
                    {item.extra}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <span
            className={`shrink-0 rounded-full p-0.5 text-[#2A342D] transition-all duration-300 ${
              isOpen
                ? "rotate-180 bg-[#0E4D1B]/10 text-[#0E4D1B]"
                : "group-hover:text-[#0E4D1B]"
            }`}
          >
            <ChevronDown strokeWidth={1.6} className="h-3.5 w-3.5" />
          </span>
        </div>
      </button>
    </div>
  );
}

export default function FaqSection() {
  const [openKey, setOpenKey] = useState<string | null>(null);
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

  const toggleItem = (key: string) => {
    setOpenKey((prev) => (prev === key ? null : key));
  };

  return (
    <section
      id="faq"
      className="w-full overflow-x-clip bg-[#FBF9F5] border-y border-[#EAE4D7] py-8 sm:py-11 font-sans"
    >
      <style jsx>{`
        @keyframes faqCardEnter {
          0% {
            opacity: 0;
            transform: translate3d(0, 12px, 0);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }
        @keyframes faqCtaEnter {
          0% {
            opacity: 0;
            transform: translate3d(0, 14px, 0);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }
        .faq-card-anim {
          animation: faqCardEnter 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
          will-change: transform, opacity;
        }
        .faq-cta-anim {
          animation: faqCtaEnter 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @media (prefers-reduced-motion: reduce) {
          .faq-card-anim,
          .faq-cta-anim {
            opacity: 1 !important;
            transform: none !important;
            animation: none !important;
            will-change: auto;
          }
        }
      `}</style>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-[2px] w-10 sm:w-14 rounded-full bg-[#D9A136]" />
            <span className="text-[11px] sm:text-[12px] font-extrabold tracking-[0.18em] text-[#111814] uppercase">
              FAQ
            </span>
            <span className="h-[2px] w-10 sm:w-14 rounded-full bg-[#D9A136]" />
          </div>

          <h2 className="mt-1 font-sans text-[28px] sm:text-[40px] font-extrabold tracking-[-0.025em] leading-[1.12]">
            <span className="text-[#0E4D1B]">Frequently Asked </span>
            <span className="text-[#8F3D19]">Questions</span>
          </h2>

          <p className="mx-auto mt-1.5 max-w-2xl text-[12.5px] sm:text-[14px] font-medium text-[#2B352E]">
            Find quick answers to common questions about our dates, grades,
            packaging, orders, shipping and export services.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-2 lg:grid-cols-2 lg:gap-x-3.5 lg:gap-y-2">
          <div className="space-y-2">
            {leftFaqs.map((item, idx) => {
              const key = `left-${item.num}`;
              return (
                <FaqCard
                  key={item.num}
                  item={item}
                  isOpen={openKey === key}
                  onToggle={() => toggleItem(key)}
                  delayMs={idx * 45}
                  mounted={mounted}
                />
              );
            })}
          </div>

          <div className="space-y-2">
            {rightFaqs.map((item, idx) => {
              const key = `right-${item.num}`;
              return (
                <FaqCard
                  key={item.num}
                  item={item}
                  isOpen={openKey === key}
                  onToggle={() => toggleItem(key)}
                  delayMs={idx * 45 + 90}
                  mounted={mounted}
                />
              );
            })}
          </div>
        </div>

        <div
          style={{ animationDelay: mounted ? "260ms" : "0ms" }}
          className="faq-cta-anim group/bar relative mt-6 flex flex-col gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-[#0C4618] via-[#125820] to-[#0C4618] px-4 py-3.5 sm:px-5 text-white shadow-sm transition-all duration-300 hover:shadow-[0_10px_24px_rgba(12,70,24,0.2)] sm:flex-row sm:items-center sm:justify-between"
        >
          {/* Subtle Gloss Sweep on Hover */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 ease-out group-hover/bar:translate-x-full"
          />

          <div className="relative z-10 flex flex-wrap items-center gap-2.5 sm:gap-3 text-left">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 transition-transform duration-200 group-hover/bar:scale-105">
              <HelpCircle
                strokeWidth={1.75}
                className="h-4 w-4 text-[#F5D227]"
              />
            </span>

            <span className="text-[14px] sm:text-[15.5px] font-bold tracking-[-0.01em]">
              Still Have a Question?
            </span>

            <span className="hidden sm:inline-block h-5 w-[1px] bg-white/30" />

            <span className="text-[11.5px] sm:text-[12.5px] font-normal text-white/90">
              Our team is here to assist you with product specifications,
              pricing, orders, and international export inquiries.
            </span>
          </div>

          <Link
            href="/contact-us"
            className="group/btn relative z-10 inline-flex w-full sm:w-fit shrink-0 items-center justify-center gap-2 rounded-lg bg-[#FAF6EE] px-4 py-2 text-[11.5px] font-bold text-[#111814] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-md active:scale-[0.98]"
          >
            <Mail strokeWidth={1.75} className="h-3.5 w-3.5 text-[#0E4D1B]" />
            <span>Contact Our Team</span>
            <ArrowRight
              strokeWidth={1.75}
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}