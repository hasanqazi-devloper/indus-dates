"use client";

import Image from "next/image";

const registeredBodies = [
  {
    id: "secp",
    name: "SECP",
    src: "/SECP.png",
    alt: "SECP - Securities and Exchange Commission of Pakistan",
    sizeClass: "h-14 sm:h-16 md:h-[72px] w-auto max-w-[115px]",
  },
  {
    id: "fbr",
    name: "FBR PAKISTAN",
    src: "/FBR.png",
    alt: "FBR - Federal Board of Revenue Pakistan",
    sizeClass: "h-11 sm:h-12 md:h-[54px] w-auto max-w-[150px]",
  },
  {
    id: "ipo",
    name: "IPO PAKISTAN",
    src: "/IPO.png",
    alt: "IPO Pakistan - Intellectual Property Organization",
    sizeClass: "h-10 sm:h-11 md:h-[48px] w-auto max-w-[140px]",
  },
  {
    id: "kcci",
    name: "KCCI",
    src: "/KCCI.png",
    alt: "KCCI - Karachi Chamber of Commerce and Industry",
    sizeClass: "h-14 sm:h-16 md:h-[72px] w-auto max-w-[115px]",
  },
  {
    id: "psw",
    name: "PSW PAKISTAN SINGLE WINDOW",
    src: "/Pakistan Single Window.png",
    alt: "PSW - Pakistan Single Window",
    sizeClass: "h-10 sm:h-11 md:h-[48px] w-auto max-w-[160px]",
  },
  {
    id: "weboc",
    name: "WeBOC",
    src: "/weBOC.png",
    alt: "WeBOC - Web Based One Customs",
    sizeClass: "h-9 sm:h-10 md:h-[44px] w-auto max-w-[160px]",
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
              {/* <div className="text-left leading-none">
                <div className="flex items-start font-sans text-[22px] sm:text-[25px] font-black tracking-[-0.03em] text-[#0E4D1B]">
                  <span>INDUS</span>
                  <span className="ml-1 text-[#8F3D19]">DATES</span>
                  <span className="ml-0.5 text-[10px] font-bold text-[#0E4D1B]">
                    ®
                  </span>
                </div>
                <div className="mt-1 flex items-center gap-1.5 text-[8.5px] font-extrabold tracking-[0.14em] text-[#1A241E] uppercase">
                  <span className="h-[1px] w-3.5 bg-[#1A241E]/50" />
                  <span>PREMIUM BY NATURE</span>
                  <span className="h-[1px] w-3.5 bg-[#1A241E]/50" />
                </div>
              </div> */}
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
              , a registered Pakistani company committed to business compliance
              and regulatory requirements for international trade.
            </p>
          </div>
        </div>

        {/* Bottom Row: 6 Regulatory & Trade Logos with Vertical Dividers */}
        <div className="mt-6 grid grid-cols-2 gap-y-5 sm:grid-cols-3 lg:grid-cols-6 items-center lg:divide-x lg:divide-[#DDD5C4]">
          {registeredBodies.map((item) => (
            <div
              key={item.id}
              className="flex h-16 sm:h-20 items-center justify-center px-3 sm:px-4 bg-transparent"
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={160}
                height={76}
                className={`${item.sizeClass} object-contain bg-transparent`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}