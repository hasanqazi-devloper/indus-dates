"use client";

const registeredBodies = [
  {
    id: "secp",
    name: "SECP",
    src: "/SECP.png",
    alt: "SECP - Securities and Exchange Commission of Pakistan",
    sizeClass: "h-14 sm:h-16 md:h-[70px] w-auto max-w-[110px]",
  },
  {
    id: "fbr",
    name: "FBR",
    src: "/FBR.png",
    alt: "FBR - Federal Board of Revenue Pakistan",
    sizeClass: "h-11 sm:h-12 md:h-[52px] w-auto max-w-[145px]",
  },
  {
    id: "ipo",
    name: "IPO PAKISTAN",
    src: "/IPO.png",
    alt: "IPO Pakistan - Intellectual Property Organization",
    sizeClass: "h-10 sm:h-11 md:h-[46px] w-auto max-w-[135px]",
  },
  {
    id: "kcci",
    name: "KCCI",
    src: "/KCCI.png",
    alt: "KCCI - Karachi Chamber of Commerce and Industry",
    sizeClass: "h-14 sm:h-16 md:h-[70px] w-auto max-w-[110px]",
  },
  {
    id: "psw",
    name: "PSW",
    src: "/Pakistan Single Window.png",
    alt: "PSW - Pakistan Single Window",
    sizeClass: "h-10 sm:h-11 md:h-[46px] w-auto max-w-[155px]",
  },
  {
    id: "weboc",
    name: "WeBOC",
    src: "/weBOC.png",
    alt: "WeBOC - Web Based One Customs",
    sizeClass: "h-9 sm:h-10 md:h-[42px] w-auto max-w-[155px]",
  },
];

export default function RegisteredCompliant() {
  return (
    <section
      id="registered-compliant"
      className="w-full overflow-x-hidden bg-[#FBF9F5] border-y border-[#EAE4D7] py-8 sm:py-11"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Eyebrow Heading with Side Lines */}
        <div className="flex items-center justify-center gap-2.5">
          <span className="h-[1px] w-7 sm:w-9 bg-[#175C23]" />
          <h2 className="text-[11px] sm:text-[12.5px] font-extrabold tracking-[0.16em] text-[#114E1D] uppercase">
            REGISTERED &amp; COMPLIANT
          </h2>
          <span className="h-[1px] w-7 sm:w-9 bg-[#175C23]" />
        </div>

        {/* Subtitle */}
        <p className="mt-1 text-[11.5px] sm:text-[13px] font-bold text-[#1A241E]">
          A trusted and compliant exporter, meeting international standards.
        </p>

        {/* Logos Row with Individual Optical Scaling & Subtle Vertical Dividers */}
        <div className="mt-6 grid grid-cols-2 gap-y-5 sm:grid-cols-3 lg:grid-cols-6 items-center lg:divide-x lg:divide-[#E5DEC9]">
          {registeredBodies.map((item) => (
            <div
              key={item.id}
              className="flex h-16 sm:h-20 items-center justify-center px-3 sm:px-4 bg-transparent"
            >
              <img
                src={item.src}
                alt={item.alt}
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                  const parent = e.currentTarget.parentElement;
                  if (parent) {
                    parent.innerHTML = `<span class="text-[12px] font-extrabold tracking-wider text-[#175C23]">${item.name}</span>`;
                  }
                }}
                className={`${item.sizeClass} object-contain bg-transparent`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}