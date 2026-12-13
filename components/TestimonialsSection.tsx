"use client";

import { useState } from "react";
import {
    ChevronLeft,
    ChevronRight,
    Star,
    Handshake,
    Award,
    Truck,
    ShieldCheck,
    Users,
    
    type LucideIcon,
} from "lucide-react";
import { US, AE, JP, SA, GB, DE } from "country-flag-icons/react/3x2";
import { Globe } from "lucide-react";
type FlagCode = "US" | "AE" | "JP" | "EU" | "SA" | "GB";

interface TestimonialItem {
    id: string;
    name: string;
    company: string;
    country: string;
    flagCode: FlagCode;
    photo?: string;
    quote: string;
}

const testimonials: TestimonialItem[] = [
    {
        id: "jose",
        name: "Jose Martinez",
        company: "American Food Solutions LLC",
        country: "USA",
        flagCode: "US",
        quote:
            "Excellent quality Aseel dates with consistent size and taste. The team is professional and delivers on time.",
    },
    {
        id: "khalid",
        name: "Khalid Al Mansoori",
        company: "Al Noor Trading LLC",
        country: "UAE",
        flagCode: "AE",
        quote:
            "We have been importing Pakistani dates for our retail chain in the UAE. The quality, packaging and service are outstanding.",
    },
    {
        id: "hiroshi",
        name: "Hiroshi Tanaka",
        company: "Tanaka Foods Co., Ltd.",
        country: "Japan",
        flagCode: "JP",
        quote:
            "High quality dates with great shelf life and packaging. Indus Dates is a reliable and long-term supplier for our company.",
    },
    {
        id: "thomas",
        name: "Thomas Becker",
        company: "Euro Food Import GmbH",
        country: "Europe",
        flagCode: "EU",
        quote:
            "The dates quality is exceptional and meets our European food safety standards. A very dependable export partner from Pakistan.",
    },
    {
        id: "tariq",
        name: "Tariq Al Harbi",
        company: "Gulf Harvest Provisions",
        country: "Saudi Arabia",
        flagCode: "SA",
        quote:
            "Smooth export documentation, clean grading, and dependable container schedules across every seasonal order.",
    },
    {
        id: "liam",
        name: "Liam O'Connor",
        company: "Atlantic Pantry Imports",
        country: "United Kingdom",
        flagCode: "GB",
        quote:
            "Private-label and bulk carton standards match retail expectations cleanly, with responsive communication from quote to delivery.",
    },
];

const trustStrip: { icon: LucideIcon; line1: string; line2: string }[] = [
    { icon: Handshake, line1: "Trusted by", line2: "Global Buyers" },
    { icon: Award, line1: "Consistent", line2: "Quality" },
    { icon: Truck, line1: "On-Time", line2: "Shipments" },
    { icon: ShieldCheck, line1: "Reliable", line2: "Export Partner" },
    { icon: Users, line1: "Long-Term", line2: "Business Relationships" },
];

function CountryFlagBadge({ code, country }: { code: FlagCode; country: string }) {
    const renderFlag = () => {
        switch (code) {
            case "US":
                return <US title="USA" className="h-3.5 w-5 rounded-[2px] object-cover shadow-2xs" />;
            case "AE":
                return <AE title="UAE" className="h-3.5 w-5 rounded-[2px] object-cover shadow-2xs" />;
            case "JP":
                return <JP title="Japan" className="h-3.5 w-5 rounded-[2px] object-cover shadow-2xs" />;
            case "SA":
                return <SA title="Saudi Arabia" className="h-3.5 w-5 rounded-[2px] object-cover shadow-2xs" />;
            case "GB":
                return <GB title="United Kingdom" className="h-3.5 w-5 rounded-[2px] object-cover shadow-2xs" />;
            case "EU":
            default:
                return (
                    <span className="inline-flex h-3.5 w-5 items-center justify-center rounded-[2px] bg-[#003399] text-[#FFCC00] shadow-2xs">
                        <Globe className="h-2.5 w-2.5" />
                    </span>
                );
        }
    };

    return (
        <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#EFE9DA] px-3 py-0.5">
            {renderFlag()}
            <span className="text-[10.5px] font-extrabold text-[#111814]">
                {country}
            </span>
        </div>
    );
}

export default function TestimonialsSection() {
    const [page, setPage] = useState(0);
    const perPage = 4;
    const totalPages = Math.ceil(testimonials.length / perPage);

    const visibleCards = Array.from({ length: perPage }, (_, idx) => {
        const dataIndex = (page * perPage + idx) % testimonials.length;
        return testimonials[dataIndex];
    });

    const handlePrev = () => {
        setPage((prev) => (prev - 1 + totalPages) % totalPages);
    };

    const handleNext = () => {
        setPage((prev) => (prev + 1) % totalPages);
    };

    return (
        <section
            id="testimonials"
            className="w-full overflow-x-hidden bg-[#FBF9F5] border-y border-[#EAE4D7] py-8 sm:py-11 font-sans"
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Centered Header */}
                <div className="text-center">
                    <div className="flex items-center justify-center gap-3">
                        <span className="h-[2px] w-10 sm:w-14 rounded-full bg-[#D9A136]" />
                        <span className="text-[11px] sm:text-[12px] font-extrabold tracking-[0.18em] text-[#111814] uppercase">
                            BUYER TESTIMONIALS
                        </span>
                        <span className="h-[2px] w-10 sm:w-14 rounded-full bg-[#D9A136]" />
                    </div>

                    <h2 className="mt-1 font-sans text-[28px] sm:text-[40px] font-extrabold tracking-[-0.025em] leading-[1.12]">
                        <span className="text-[#0E4D1B]">What Our Buyers </span>
                        <span className="text-[#8F3D19]">Say</span>
                    </h2>

                    <p className="mx-auto mt-1.5 max-w-2xl text-[12px] sm:text-[13.5px] font-medium text-[#2B352E]">
                        Trusted by importers, distributors and retail brands across the world
                        for our premium quality Pakistani dates, reliable supply and
                        professional service.
                    </p>
                </div>

                {/* Cards Row + Left/Right Green Circular Arrows */}
                <div className="relative mt-7">
                    <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Previous testimonials"
                        className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-[#0E4D1B] text-white shadow-md transition hover:bg-[#093813] cursor-pointer absolute -left-1.5 sm:-left-4 top-1/2 -translate-y-1/2 z-20"
                    >
                        <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
                    </button>

                    <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Next testimonials"
                        className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-[#0E4D1B] text-white shadow-md transition hover:bg-[#093813] cursor-pointer absolute -right-1.5 sm:-right-4 top-1/2 -translate-y-1/2 z-20"
                    >
                        <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
                    </button>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 px-5 sm:px-2">
                        {visibleCards.map((item) => (
                            <article
                                key={item.id}
                                className="flex flex-col justify-between rounded-2xl border border-[#EAE2D0] bg-[#FAF6EE] p-3.5 shadow-[0_4px_14px_rgba(16,42,23,0.04)] text-left"
                            >
                                <div className="flex items-start gap-3">
                                    {/* Photo Slot Ready for Your Image */}
                                    <div className="flex h-28 sm:h-32 w-20 sm:w-22 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#E2D8C3] bg-[#EFE9DA] text-[10px] font-bold text-[#5A675E]">
                                        {item.photo ? (
                                            <img
                                                src={item.photo}
                                                alt={item.name}
                                                className="h-full w-full object-cover object-top"
                                            />
                                        ) : (
                                            <span>Photo</span>
                                        )}
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <div className="flex items-center gap-0.5 text-[#E5A923]">
                                            {Array.from({ length: 5 }).map((_, i) => (
                                                <Star
                                                    key={i}
                                                    className="h-3.5 w-3.5 fill-[#E5A923] text-[#E5A923]"
                                                />
                                            ))}
                                        </div>

                                        <p className="mt-1.5 text-[11px] sm:text-[11.5px] font-medium leading-[1.38] text-[#1D2620]">
                                            <span className="mr-1 font-serif text-[14px] font-black text-[#111814]">
                                                “
                                            </span>
                                            {item.quote}
                                            <span className="ml-1 inline-block font-serif text-[14px] font-black text-[#111814]">
                                                ”
                                            </span>
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-3 pt-2 border-t border-[#EFE8D8]">
                                    <h3 className="text-[13px] sm:text-[13.5px] font-extrabold leading-tight text-[#111814]">
                                        {item.name}
                                    </h3>
                                    <p className="mt-0.5 text-[10.5px] font-medium text-[#46534A] truncate">
                                        {item.company}
                                    </p>

                                    <CountryFlagBadge code={item.flagCode} country={item.country} />
                                </div>
                            </article>
                        ))}
                    </div>
                </div>

                {/* Pagination Dots */}
                <div className="mt-4 flex items-center justify-center gap-1.5">
                    {Array.from({ length: totalPages }).map((_, idx) => (
                        <button
                            key={idx}
                            type="button"
                            onClick={() => setPage(idx)}
                            aria-label={`Testimonials slide ${idx + 1}`}
                            className={`h-2.5 w-2.5 rounded-full transition cursor-pointer ${page === idx
                                    ? "bg-[#0E4D1B]"
                                    : "bg-[#B8CEBA] hover:bg-[#0E4D1B]/50"
                                }`}
                        />
                    ))}
                </div>

                {/* Bottom 5-Item Trust Bar */}
                <div className="mt-5 rounded-xl border border-[#EAE2D0] bg-[#F2EDE1] px-4 py-3">
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-[#DDD5C4]">
                        {trustStrip.map((trust) => {
                            const Icon = trust.icon;
                            return (
                                <div
                                    key={trust.line1 + trust.line2}
                                    className="flex items-center justify-center gap-2.5 px-2 text-left"
                                >
                                    <Icon
                                        strokeWidth={1.9}
                                        className="h-6 w-6 shrink-0 text-[#0E4D1B]"
                                    />
                                    <span className="text-[11px] font-extrabold leading-[1.18] text-[#111814]">
                                        {trust.line1}
                                        <br />
                                        {trust.line2}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}