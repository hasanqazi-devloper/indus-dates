"use client";

import { useState } from "react";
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
}: {
  item: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const Icon = item.icon;

  return (
    <div
      className={`overflow-hidden rounded-xl border transition-colors ${
        isOpen
          ? "border-[#0E4D1B]/60 bg-[#FBF8F1]"
          : "border-[#E6DEC9] bg-[#F7F3EA] hover:border-[#0E4D1B]/40"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-stretch justify-between text-left cursor-pointer"
      >
        {/* Left Slanted Green Number + Clean Icon + Vertical Divider */}
        <div className="flex shrink-0 items-center">
          <div
            style={{
              clipPath: "polygon(0% 0%, 100% 0%, 84% 100%, 0% 100%)",
            }}
            className="flex h-full min-h-[68px] w-[62px] sm:w-[68px] items-center justify-center rounded-l-xl bg-gradient-to-b from-[#0E561E] to-[#083B13] pr-1.5 text-[16px] sm:text-[18px] font-extrabold tracking-tight text-white"
          >
            {item.num}
          </div>

          <div className="flex w-11 sm:w-12 items-center justify-center px-1">
            <Icon
              strokeWidth={1.9}
              className="h-6 w-6 sm:h-7 sm:w-7 text-[#0D4A1A]"
            />
          </div>

          {/* Gold/Warm Vertical Divider */}
          <div className="my-2.5 h-[calc(100%-20px)] w-[1.5px] bg-[#DFC884]" />
        </div>

        {/* Right Question (Always Visible) + Answer (Only When Clicked) + Chevron */}
        <div className="flex flex-1 items-center justify-between gap-2.5 px-3 py-2.5 min-w-0">
          <div className="min-w-0">
            <h3 className="text-[12.5px] sm:text-[13.5px] font-extrabold leading-[1.32] text-[#111814]">
              {item.q}
            </h3>

            {isOpen && (
              <div className="mt-1.5 space-y-1">
                <p className="text-[11px] sm:text-[11.5px] font-medium leading-[1.45] text-[#2A342D]">
                  {item.a}
                </p>
                <p className="text-[10.5px] font-semibold leading-[1.38] text-[#0E4D1B]">
                  {item.extra}
                </p>
              </div>
            )}
          </div>

          <span
            className={`shrink-0 text-[#2A342D] transition-transform duration-200 ${
              isOpen ? "rotate-180 text-[#0E4D1B]" : ""
            }`}
          >
            <ChevronDown className="h-4 w-4" />
          </span>
        </div>
      </button>
    </div>
  );
}

export default function FaqSection() {
  const [openKey, setOpenKey] = useState<string | null>(null);

  const toggleItem = (key: string) => {
    setOpenKey((prev) => (prev === key ? null : key));
  };

  return (
    <section
      id="faq"
      className="w-full overflow-x-hidden bg-[#FBF9F5] border-y border-[#EAE4D7] py-8 sm:py-11 font-sans"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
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

        {/* 2-Column Grid (01-06 Left, 07-12 Right) */}
        <div className="mt-6 grid grid-cols-1 gap-2.5 lg:grid-cols-2 lg:gap-3.5">
          <div className="space-y-2.5">
            {leftFaqs.map((item) => {
              const key = `left-${item.num}`;
              return (
                <FaqCard
                  key={item.num}
                  item={item}
                  isOpen={openKey === key}
                  onToggle={() => toggleItem(key)}
                />
              );
            })}
          </div>

          <div className="space-y-2.5">
            {rightFaqs.map((item) => {
              const key = `right-${item.num}`;
              return (
                <FaqCard
                  key={item.num}
                  item={item}
                  isOpen={openKey === key}
                  onToggle={() => toggleItem(key)}
                />
              );
            })}
          </div>
        </div>

        {/* Bottom Green Callout Strip */}
        <div className="mt-6 flex flex-col gap-3 rounded-2xl bg-gradient-to-r from-[#0C4618] via-[#125820] to-[#0C4618] px-5 py-3.5 text-white shadow-md sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3 text-left">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10">
              <HelpCircle className="h-4 w-4 text-white" />
            </span>

            <span className="text-[14px] sm:text-[16px] font-extrabold tracking-[-0.01em]">
              Still Have a Question?
            </span>

            <span className="hidden sm:inline-block h-5 w-[1px] bg-white/30" />

            <span className="text-[11.5px] sm:text-[12.5px] text-white/90">
              Our team is here to help with product details, pricing, orders and
              export inquiries.
            </span>
          </div>

          <Link
            href="/contact"
            className="group inline-flex w-fit shrink-0 items-center gap-2 rounded-lg bg-[#FAF6EE] px-4 py-2 text-[11.5px] font-extrabold text-[#111814] shadow-xs transition hover:bg-white"
          >
            <Mail className="h-3.5 w-3.5 text-[#0E4D1B]" />
            <span>Contact Our Team</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}