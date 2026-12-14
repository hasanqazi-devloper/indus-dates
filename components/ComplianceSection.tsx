"use client";

import Image from "next/image";

const registeredBodies = [
  {
    id: "secp",
    name: "SECP",
    src: "/secp.png",
    alt: "SECP - Securities and Exchange Commission of Pakistan",
    sizeClass: "h-20 sm:h-24 md:h-[98px] w-auto max-w-[165px]",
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
    sizeClass: "h-18 sm:h-22 md:h-[90px] w-auto max-w-[235px]",
  },
  {
    id: "kcci",
    name: "KCCI",
    src: "/kcci.png",
    alt: "KCCI - Karachi Chamber of Commerce and Industry",
    sizeClass: "h-20 sm:h-24 md:h-[98px] w-auto max-w-[165px]",
  },
  {
    id: "psw",
    name: "PSW PAKISTAN SINGLE WINDOW",
    src: "/psw.png",
    alt: "PSW - Pakistan Single Window",
    sizeClass: "h-18 sm:h-22 md:h-[90px] w-auto max-w-[240px]",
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
      className="w-full overflow-x-hidden bg-[#FBF9F5] border-y border-[#EAE4D7] py-8 sm:py-11 font-sans"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Row: Left Brand Lockup | Vertical Divider | Right Registered & Compliant */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-7 border-b border-[#EAE4D7]">
          {/* Left: Brand Lockup & Parent Company Pill */}
          <div className="flex flex-col items-center md:items-start shrink-0 md:pr-8 md:border-r md:border-[#DDD5C4]">
            <div className="flex items-center gap-2.5">
              <Image
                src="/logo.png"
                alt="Indus Dates Logo"
                width={54}
                height={54}
                className="h-12 w-auto object-contain"
              />
            </div>

            <div className="mt-2.5 inline-flex items-center justify-center rounded-full bg-[#0E4D1B] px-4 py-1 text-[10.5px] sm:text-[11px] font-bold text-white shadow-2xs">
              A Brand of JAK Gateway (Pvt.) Ltd.
            </div>
          </div>

          {/* Right: Heading & Compliance Description */}
          <div className="flex-1 text-center md:text-left md:pl-2">
            <div className="flex items-center justify-center md:justify-start gap-2.5">
              <span className="h-[3px] w-6 rounded-full bg-[#D9A136]" />
              <h2 className="font-sans text-[24px] sm:text-[32px] font-extrabold tracking-[-0.025em] leading-[1.15]">
                <span className="text-[#0E4D1B]">Registered &amp; </span>
                <span className="text-[#8F3D19]">Compliant</span>
              </h2>
            </div>

            <p className="mt-2 max-w-3xl text-[13px] sm:text-[15px] font-medium leading-[1.55] text-[#1F2923]">
              Indus Dates is a brand owned and operated by{" "}
              <strong className="font-extrabold text-[#111814]">
                JAK Gateway (Pvt.) Ltd.
              </strong>
              A duly registered Pakistani company committed to maintaining regulatory compliance and meeting the requirements of international trade.
            </p>
          </div>
        </div>

        {/* Bottom Row: 6 Regulatory & Trade Logos with Vertical Dividers */}
        <div className="mt-6 grid grid-cols-2 gap-y-6 sm:grid-cols-3 lg:grid-cols-6 items-center lg:divide-x lg:divide-[#DDD5C4]">
          {registeredBodies.map((item) => (
            <div
              key={item.id}
              className="flex h-24 sm:h-28 items-center justify-center px-3 sm:px-4 bg-transparent"
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={240}
                height={105}
                className={`${item.sizeClass} object-contain bg-transparent`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}