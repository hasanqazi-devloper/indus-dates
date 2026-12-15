"use client";

import Image from "next/image";

const registeredBodies = [
  {
    id: "secp",
    name: "SECP",
    src: "/secp.png",
    alt: "SECP - Securities and Exchange Commission of Pakistan",
    sizeClass: "h-20 sm:h-24 md:h-[96px] w-auto max-w-[165px]",
  },
  {
    id: "fbr",
    name: "FBR PAKISTAN",
    src: "/fbr.png",
    alt: "FBR - Federal Board of Revenue Pakistan",
    sizeClass: "h-14 sm:h-16 md:h-[68px] w-auto max-w-[185px]",
  },
  {
    id: "ipo",
    name: "IPO PAKISTAN",
    src: "/ipo.png",
    alt: "IPO Pakistan - Intellectual Property Organization",
    sizeClass: "h-18 sm:h-22 md:h-[88px] w-auto max-w-[230px]",
  },
  {
    id: "kcci",
    name: "KCCI",
    src: "/kcci.png",
    alt: "KCCI - Karachi Chamber of Commerce and Industry",
    sizeClass: "h-20 sm:h-24 md:h-[96px] w-auto max-w-[165px]",
  },
  {
    id: "psw",
    name: "PSW PAKISTAN SINGLE WINDOW",
    src: "/psw.png",
    alt: "PSW - Pakistan Single Window",
    sizeClass: "h-18 sm:h-22 md:h-[88px] w-auto max-w-[235px]",
  },
  {
    id: "weboc",
    name: "WeBOC",
    src: "/weboc.png",
    alt: "WeBOC - Web Based One Customs",
    sizeClass: "h-13 sm:h-15 md:h-[64px] w-auto max-w-[195px]",
  },
];

export default function RegisteredCompliant() {
  return (
    <section
      id="registered-compliant"
      className="w-full overflow-x-hidden border-y border-[#EAE4D7] bg-[#FBF9F5] py-8 sm:py-11 font-sans"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Row: Left Brand Lockup | Vertical Divider | Right Registered & Compliant */}
        <div className="flex flex-col items-center justify-between gap-6 border-b border-[#EAE4D7] pb-7 md:flex-row">
          {/* Left: Original Clean Logo + Equal-Width Badge Directly Below */}
          <div className="flex w-fit shrink-0 flex-col items-center gap-1.5 md:items-start md:pr-8 md:border-r md:border-[#DDD5C4]">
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

          {/* Right: Heading & Compliance Description */}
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

        {/* Bottom Row: 6 Regulatory & Trade Logos with Vertical Dividers */}
        <div className="mt-6 grid grid-cols-2 items-center gap-y-5 sm:grid-cols-3 lg:grid-cols-6 lg:divide-x lg:divide-[#DDD5C4]">
          {registeredBodies.map((item) => (
            <div
              key={item.id}
              className="group flex h-24 items-center justify-center bg-transparent px-3 sm:h-28 sm:px-4"
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={240}
                height={105}
                className={`${item.sizeClass} bg-transparent object-contain transition-transform duration-200 group-hover:scale-105`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
