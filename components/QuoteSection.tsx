"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  Gem,
  Package,
  Ship,
  Handshake,
  Lock,
  Upload,
} from "lucide-react";

const BANNER_IMAGE = "/request.png";

const bannerFeatures = [
  { icon: Gem, label: "Premium Quality" },
  { icon: Package, label: "Custom Packaging" },
  { icon: Ship, label: "Global Shipping" },
  { icon: Handshake, label: "Reliable Export Partner" },
];

export default function ExportQuotationSection() {
  const [fileName, setFileName] = useState<string>("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="quotation"
      className="w-full overflow-x-hidden bg-[#FBF9F5] border-y border-[#EAE4D7] py-8 sm:py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ~58% Image Banner (7/12) + ~42% Quotation Form (5/12) on Desktop */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch lg:gap-5">
          {/* LEFT (~58% / 7 cols): Export Inquiry Image Banner */}
        {/* LEFT (~58% / 7 cols): Pure Image Box (No Text Overlay) */}
          <div className="lg:col-span-7 relative h-56 sm:h-64 lg:h-auto lg:min-h-[365px] overflow-hidden rounded-xl border border-[#E5DEC9] bg-[#F4F6F5]">
            <img
              src={BANNER_IMAGE}
              alt="Indus Dates export inquiry with container ship and dates bowl"
              className="h-full w-full object-cover object-center"
            />
          </div>

          {/* RIGHT (~42% / 5 cols): Export Quotation Form Card */}
          <div className="lg:col-span-5 rounded-xl border border-[#E5DEC9] bg-white p-3.5 sm:p-4 flex flex-col justify-between">
            <form onSubmit={handleSubmit} className="space-y-2">
              {/* Row 1 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  required
                  placeholder="Full Name*"
                  className="w-full rounded-[5px] border border-[#DFD8C8] bg-[#FCFAF6] px-2.5 py-1.5 text-[11px] text-[#111814] placeholder:text-[#66726A] focus:border-[#175C23] focus:bg-white focus:outline-none"
                />
                <input
                  type="text"
                  required
                  placeholder="Company Name*"
                  className="w-full rounded-[5px] border border-[#DFD8C8] bg-[#FCFAF6] px-2.5 py-1.5 text-[11px] text-[#111814] placeholder:text-[#66726A] focus:border-[#175C23] focus:bg-white focus:outline-none"
                />
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  required
                  placeholder="Country*"
                  className="w-full rounded-[5px] border border-[#DFD8C8] bg-[#FCFAF6] px-2.5 py-1.5 text-[11px] text-[#111814] placeholder:text-[#66726A] focus:border-[#175C23] focus:bg-white focus:outline-none"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address*"
                  className="w-full rounded-[5px] border border-[#DFD8C8] bg-[#FCFAF6] px-2.5 py-1.5 text-[11px] text-[#111814] placeholder:text-[#66726A] focus:border-[#175C23] focus:bg-white focus:outline-none"
                />
              </div>

              {/* Row 3 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  required
                  placeholder="Product of interest*"
                  className="w-full rounded-[5px] border border-[#DFD8C8] bg-[#FCFAF6] px-2.5 py-1.5 text-[11px] text-[#111814] placeholder:text-[#66726A] focus:border-[#175C23] focus:bg-white focus:outline-none"
                />
                <input
                  type="text"
                  required
                  placeholder="Estimated Quantity*"
                  className="w-full rounded-[5px] border border-[#DFD8C8] bg-[#FCFAF6] px-2.5 py-1.5 text-[11px] text-[#111814] placeholder:text-[#66726A] focus:border-[#175C23] focus:bg-white focus:outline-none"
                />
              </div>

              {/* Row 4 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="Preferred Port / Destination"
                  className="w-full rounded-[5px] border border-[#DFD8C8] bg-[#FCFAF6] px-2.5 py-1.5 text-[11px] text-[#111814] placeholder:text-[#66726A] focus:border-[#175C23] focus:bg-white focus:outline-none"
                />
                <input
                  type="text"
                  required
                  placeholder="Preferred Incoterm*"
                  className="w-full rounded-[5px] border border-[#DFD8C8] bg-[#FCFAF6] px-2.5 py-1.5 text-[11px] text-[#111814] placeholder:text-[#66726A] focus:border-[#175C23] focus:bg-white focus:outline-none"
                />
              </div>

              {/* Row 5 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="Packaging Requirements"
                  className="w-full rounded-[5px] border border-[#DFD8C8] bg-[#FCFAF6] px-2.5 py-1.5 text-[11px] text-[#111814] placeholder:text-[#66726A] focus:border-[#175C23] focus:bg-white focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Payment Terms"
                  className="w-full rounded-[5px] border border-[#DFD8C8] bg-[#FCFAF6] px-2.5 py-1.5 text-[11px] text-[#111814] placeholder:text-[#66726A] focus:border-[#175C23] focus:bg-white focus:outline-none"
                />
              </div>

              {/* Message Field */}
              <textarea
                rows={2}
                placeholder="Message / Special Requirements"
                className="w-full rounded-[5px] border border-[#DFD8C8] bg-[#FCFAF6] px-2.5 py-1.5 text-[11px] text-[#111814] placeholder:text-[#66726A] focus:border-[#175C23] focus:bg-white focus:outline-none resize-none"
              />

              {/* Optional File Upload */}
              <label className="flex cursor-pointer items-center justify-between rounded-[5px] border border-dashed border-[#D8CBB4] bg-[#FCFAF6] px-2.5 py-1.5 text-[11px] text-[#5B685F] hover:border-[#175C23]">
                <span className="truncate">
                  {fileName || "Upload File (Optional)"}
                </span>
                <Upload className="h-3.5 w-3.5 shrink-0 text-[#66726A]" />
                <input
                  type="file"
                  className="hidden"
                  onChange={(e) =>
                    setFileName(e.target.files?.[0]?.name || "")
                  }
                />
              </label>

              {/* Submit Button */}
              <button
                type="submit"
                className="group mt-1 flex w-full items-center justify-center gap-1.5 rounded-[5px] bg-gradient-to-b from-[#8F1E1C] to-[#6B1211] py-2 text-[11px] font-extrabold tracking-[0.06em] text-white uppercase transition hover:brightness-105"
              >
                <span>SUBMIT INQUIRY</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>

              {/* Security Note / Confirmation */}
              {submitted ? (
                <p className="text-center text-[10.5px] font-bold text-[#175C23] pt-0.5">
                  Inquiry received! Our export team will respond shortly.
                </p>
              ) : (
                <p className="flex items-center justify-center gap-1 text-[10px] text-[#4C5950] pt-0.5">
                  <Lock className="h-3 w-3 text-[#C28A2E]" />
                  <span>Your information is 100% secure</span>
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}