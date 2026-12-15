"use client";

import Image from "next/image";

const DEPARTMENT_FOLDER = "/deparmental";

interface RegisteredBodyItem {
  id: string;
  name: string;
  fileName: string;
  alt: string;
  imgClass: string;
}

const registeredBodies: RegisteredBodyItem[] = [
  {
    id: "secp",
    name: "SECP",
    fileName: "1.SECP.png",
    alt: "SECP - Securities and Exchange Commission of Pakistan",
    imgClass: "h-[118px] w-auto max-w-[92%] scale-105",
  },
  {
    id: "fbr",
    name: "FBR PAKISTAN",
    fileName: "2.FBR.png",
    alt: "FBR - Federal Board of Revenue Pakistan",
    imgClass: "h-[116px] w-auto max-w-[96%] scale-135",
  },
  {
    id: "kcci",
    name: "KCCI",
    fileName: "3.KCCI.png",
    alt: "KCCI - Karachi Chamber of Commerce and Industry",
    imgClass: "h-[118px] w-auto max-w-[92%] scale-105",
  },
  {
    id: "psw",
    name: "PSW PAKISTAN SINGLE WINDOW",
    fileName: "4.PSW.png",
    alt: "PSW - Pakistan Single Window",
    imgClass: "h-[118px] w-auto max-w-[94%] scale-115",
  },
  {
    id: "ipo",
    name: "IPO PAKISTAN",
    fileName: "5.IPO.png",
    alt: "IPO Pakistan - Intellectual Property Organization",
    imgClass: "h-[118px] w-auto max-w-[92%] scale-105",
  },
  {
    id: "pakistan-customs",
    name: "PAKISTAN CUSTOMS",
    fileName: "6.PAKISTAN CUSTOMS.png",
    alt: "Pakistan Customs",
    imgClass: "h-[118px] w-auto max-w-[92%] scale-105",
  },
  {
    id: "weboc",
    name: "WeBOC",
    fileName: "7.WeBOC.png",
    alt: "WeBOC - Web Based One Customs",
    imgClass: "h-[116px] w-auto max-w-[96%] scale-135",
  },
  {
    id: "smeda",
    name: "SMEDA",
    fileName: "8.SMEDA.png",
    alt: "SMEDA - Small and Medium Enterprises Development Authority",
    imgClass: "h-[118px] w-auto max-w-[94%] scale-125",
  },
  {
    id: "tdap",
    name: "TDAP",
    fileName: "9.TDAP.png",
    alt: "TDAP - Trade Development Authority of Pakistan",
    imgClass: "h-[118px] w-auto max-w-[92%] scale-105",
  },
  {
    id: "fpcci",
    name: "FPCCI",
    fileName: "10.FPCCI.png",
    alt: "FPCCI - Federation of Pakistan Chambers of Commerce and Industry",
    imgClass: "h-[118px] w-auto max-w-[92%] scale-105",
  },
];

function getDepartmentImageSrc(fileName: string): string {
  return `${DEPARTMENT_FOLDER}/${encodeURIComponent(fileName)}`;
}

export default function RegisteredCompliant() {
  return (
    <section
      id="registered-compliant"
      className="w-full overflow-x-hidden border-y border-[#EAE4D7] bg-[#FBF9F5] py-8 sm:py-11 font-sans"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Row: Left Brand Lockup | Vertical Divider | Right Registered & Compliant */}
        <div className="flex flex-col items-center justify-between gap-6 border-b border-[#EAE4D7] pb-7 md:flex-row">
          <div className="flex w-fit shrink-0 flex-col items-center gap-1.5 md:items-start md:border-r md:border-[#DDD5C4] md:pr-8">
            <Image
              src="/logo.png"
              alt="Indus Dates Logo"
              width={180}
              height={54}
              className="h-12 w-auto object-contain"
            />

            <div className="w-full rounded-full border border-[#E5C158] bg-[#4A1C12] px-3 py-0.5 text-center text-[10px] font-bold tracking-wide text-[#FFD800] shadow-xs">
              A Brand of JAK Gateway (Pvt) Ltd.
            </div>
          </div>

          <div className="flex-1 text-center md:pl-2 md:text-left">
            <div className="flex items-center justify-center gap-2.5 md:justify-start">
              <span className="h-[3px] w-6 rounded-full bg-[#D9A136]" />
              <h2 className="font-sans text-[24px] font-extrabold leading-[1.15] tracking-[-0.025em] sm:text-[32px]">
                <span className="text-[#0E4D1B]">Registered &amp; </span>
                <span className="text-[#8F3D19]">Compliant</span>
              </h2>
            </div>

            <p className="mt-2 max-w-3xl text-[13px] font-medium leading-[1.6] text-[#1F2923] sm:text-[15px]">
              Indus Dates is a brand owned and operated by{" "}
              <strong className="font-extrabold text-[#0E4D1B]">
                JAK Gateway (Pvt) Ltd.
              </strong>
              , a duly registered Pakistani company committed to maintaining
              regulatory compliance and meeting the requirements of international
              trade.
            </p>
          </div>
        </div>

        {/* Bottom Grid: Full-Height Logos Filling Cards (5x2 on Desktop) */}
        <div className="mt-7 grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {registeredBodies.map((item) => (
            <div
              key={item.id}
              className="group flex flex-col items-center justify-between overflow-hidden rounded-xl border border-[#E5DEC9] bg-white px-2 pt-2 pb-2.5 shadow-[0_2px_10px_rgba(14,77,27,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0E4D1B]/35 hover:shadow-[0_8px_20px_rgba(14,77,27,0.08)]"
            >
              <div className="flex h-[122px] w-full items-center justify-center overflow-hidden">
                <img
                  src={getDepartmentImageSrc(item.fileName)}
                  alt={item.alt}
                  className={`${item.imgClass} object-contain transition-transform duration-200 group-hover:scale-110`}
                />
              </div>

              <span className="mt-1.5 w-full border-t border-[#F0ECE1] pt-1.5 text-center text-[10.5px] font-extrabold leading-tight tracking-wide text-[#1F2923]">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}