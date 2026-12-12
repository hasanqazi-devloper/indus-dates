"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Minus, ArrowRight, MessagesSquare } from "lucide-react";

const leftFaqs = [
  {
    q: "1. What varieties of dates does Indus Dates offer?",
    a: "We supply premium Pakistani Aseel dates along with select Saudi, Iranian, Certified Organic, and Dried Chuhara (Dry Dates) varieties for wholesale, retail, and industrial buyers.",
  },
  {
    q: "2. Where are your dates sourced from?",
    a: "Our dates are sourced directly from our partner farms and orchards in Khairpur, Sindh—Pakistan's premier date-producing region—and processed in our HACCP and ISO-certified facilities.",
  },
  {
    q: "3. What grades of Aseel Dates are available?",
    a: "We offer GAQ (Good Average Quality), FAQ (Fair Average Quality), Select / Table Grade, and Industrial Grade Aseel dates sorted by size, moisture level, and color.",
  },
  {
    q: "4. Do you offer pitted and un-pitted dates?",
    a: "Yes, we supply whole un-pitted dates, machine- and hand-pitted dates, chopped/diced dates, sliced dates, center-cut dates, date paste, date powder, and date syrup.",
  },
  {
    q: "5. What packaging options do you offer?",
    a: "We offer bulk export cartons (5 kg, 10 kg, 12.5 kg food-grade lined boxes), retail pouches, window boxes, clear tubs, and fully customized private-label packaging.",
  },
  {
    q: "6. What is your minimum order quantity (MOQ)?",
    a: "Our standard export MOQ starts from 1 FCL (20ft or 40ft container) or consolidated LCL pallet shipments depending on destination port and packaging requirements.",
  },
];

const rightFaqs = [
  {
    q: "7. Do you offer international shipping?",
    a: "Yes, we export worldwide across the Middle East, Europe, North America, UK, Australia, and Asia under FOB, CFR, CIF, and DDP Incoterms.",
  },
  {
    q: "8. How long does it take to receive an international order?",
    a: "Standard order processing and container loading take 7–14 working days after order confirmation, followed by sea or air transit time to your destination port.",
  },
  {
    q: "9. Do you offer private-label and OEM services?",
    a: "Yes, we provide complete OEM and private-label solutions including custom carton/pouch printing, barcode/nutritional labeling, and custom date ingredient formulations.",
  },
  {
    q: "10. Can I request product samples before placing a bulk order?",
    a: "Yes, pre-shipment evaluation samples can be dispatched via international air courier (DHL/FedEx) so your QA team can verify taste, moisture, and grading.",
  },
  {
    q: "11. What is your return, replacement or quality-claim policy?",
    a: "Every shipment undergoes pre-loading inspection with COA and phytosanitary certification. Any documented transit or specification discrepancy is resolved promptly under our export trade agreement.",
  },
  {
    q: "12. How can I contact Indus Dates or stay updated?",
    a: "You can reach our export desk directly via our Contact Us form, email at export@indusdates.com, or WhatsApp (+92 300 1276820) for live quotes and harvest updates.",
  },
];

export default function FaqSection() {
  const [openKey, setOpenKey] = useState<string | null>(null);

  const toggleItem = (key: string) => {
    setOpenKey((prev) => (prev === key ? null : key));
  };

  return (
    <section
      id="faq"
      className="w-full overflow-x-hidden bg-[#FBF9F5] py-10 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading with Side Lines */}
        <div className="flex items-center justify-center gap-3">
          <span className="h-[1px] w-8 sm:w-12 bg-[#8A9A8E]" />
          <h2 className="font-serif text-[23px] sm:text-[30px] font-bold tracking-[-0.02em] text-[#111814] text-center">
            Frequently Asked Questions
          </h2>
          <span className="h-[1px] w-8 sm:w-12 bg-[#8A9A8E]" />
        </div>

        {/* 2-Column Accordion Grid (1-6 Left, 7-12 Right) */}
        <div className="mt-7 grid grid-cols-1 gap-2.5 lg:grid-cols-2 lg:gap-x-5">
          {/* Left Column (1-6) */}
          <div className="space-y-2.5">
            {leftFaqs.map((item, idx) => {
              const key = `left-${idx}`;
              const isOpen = openKey === key;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-[6px] border border-[#E5DEC9] bg-white transition-colors hover:border-[#175C23]/50"
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(key)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left"
                  >
                    <span className="text-[11.5px] sm:text-[12.5px] font-bold text-[#1A241E]">
                      {item.q}
                    </span>
                    <span className="shrink-0 text-[#2E3C33]">
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5 text-[#175C23]" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#F0EAD9] bg-[#FCFAF6] px-3.5 py-2.5 text-[11.5px] leading-relaxed text-[#4C5950]">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Column (7-12) */}
          <div className="space-y-2.5">
            {rightFaqs.map((item, idx) => {
              const key = `right-${idx}`;
              const isOpen = openKey === key;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-[6px] border border-[#E5DEC9] bg-white transition-colors hover:border-[#175C23]/50"
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(key)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left"
                  >
                    <span className="text-[11.5px] sm:text-[12.5px] font-semibold text-[#3B473F]">
                      {item.q}
                    </span>
                    <span className="shrink-0 text-[#4C5950]">
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5 text-[#175C23]" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#F0EAD9] bg-[#FCFAF6] px-3.5 py-2.5 text-[11.5px] leading-relaxed text-[#4C5950]">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Support Bar */}
        <div className="mt-5 flex flex-col gap-3 rounded-lg border border-[#E5DEC9] bg-[#F4EFE4] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start sm:items-center gap-2.5 text-left">
            <MessagesSquare
              strokeWidth={2}
              className="h-4 w-4 shrink-0 text-[#175C23] mt-0.5 sm:mt-0"
            />
            <p className="text-[11px] sm:text-[12px] text-[#26322A]">
              <strong className="font-extrabold text-[#111814]">
                Still Have a Question?
              </strong>{" "}
              Our team is here to help with product details, pricing, and export
              inquiries.
            </p>
          </div>

          <Link
            href="/contact"
            className="group inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full bg-gradient-to-b from-[#A86B28] to-[#875219] px-4 py-1.5 text-[11px] font-bold text-white transition hover:brightness-105"
          >
            <span>Contact Our Team</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}