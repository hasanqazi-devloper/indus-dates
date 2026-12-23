"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    Anchor,
    ArrowRight,
    Award,
    Building2,
    CheckCircle2,
    ClipboardList,
    Coins,
    Container,
    CreditCard,
    FileCheck2,
    Globe,
    Handshake,
    Layers,
    MapPin,
    Package,
    Plane,
    Scale,
    ShieldCheck,
    Ship,
    Tag,
    Truck,
} from "lucide-react";

function ScrollReveal({
    children,
    className = "",
    delay = 0,
}: {
    children: ReactNode;
    className?: string;
    delay?: number;
}) {
    const ref = useRef<HTMLDivElement | null>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const prefersReduced =
            typeof window !== "undefined" &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (prefersReduced) {
            setVisible(true);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.unobserve(entry.target);
                }
            },
            { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            style={{ transitionDelay: `${delay}ms` }}
            className={`transform transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:transform-none ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                } ${className}`}
        >
            {children}
        </div>
    );
}

function AnimatedCounter({
    target,
    suffix = "+",
    duration = 1600,
}: {
    target: number;
    suffix?: string;
    duration?: number;
}) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let startTime: number | null = null;
        let frameId: number;

        const tick = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * target));

            if (progress < 1) {
                frameId = requestAnimationFrame(tick);
            } else {
                setCount(target);
            }
        };

        frameId = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frameId);
    }, [target, duration]);

    return (
        <span className="tabular-nums">
            {count}
            {suffix}
        </span>
    );
}

type ExportRoute = {
    name: string;
    iso2: string;
    x: number;
    y: number;
    align: "left" | "right";
    showLabel?: boolean;
};
const INCOTERM_IMAGES: Record<string, string> = {
  EXW: "/export/1.EXW.png",
  FCA: "/export/2.FCA.png",
  FAS: "/export/3.FAS.png",
  FOB: "/export/4.FOB.png",
  CPT: "/export/5.CPT.png",
  CIP: "/export/6.CIP.png",
  CFR: "/export/7.CFR.png",
  CIF: "/export/8.CIF.png",
  DAP: "/export/9.DAP.png",
  DPU: "/export/10.DPU.png",
  DDP: "/export/11.DDP.png",
};
const PAKISTAN_ORIGIN = { x: 676, y: 152 };

const mapRoutes: ExportRoute[] = [
    { name: "Canada", iso2: "ca", x: 248, y: 68, align: "right", showLabel: true },
    { name: "USA", iso2: "us", x: 256, y: 132, align: "right", showLabel: true },
    { name: "Netherlands", iso2: "nl", x: 518, y: 42, align: "left", showLabel: true },
    { name: "United Kingdom (UK)", iso2: "gb", x: 492, y: 80, align: "left", showLabel: true },
    { name: "Germany", iso2: "de", x: 518, y: 112, align: "left", showLabel: true },
    { name: "Denmark", iso2: "dk", x: 518, y: 146, align: "left", showLabel: true },
    { name: "Belgium", iso2: "be", x: 504, y: 96, align: "left" },
    { name: "France", iso2: "fr", x: 486, y: 124, align: "left" },
    { name: "Spain", iso2: "es", x: 472, y: 148, align: "left" },
    { name: "Portugal", iso2: "pt", x: 458, y: 142, align: "left" },
    { name: "Italy", iso2: "it", x: 534, y: 134, align: "left" },
    { name: "Greece", iso2: "gr", x: 556, y: 144, align: "left" },
    { name: "Poland", iso2: "pl", x: 544, y: 88, align: "left" },
    { name: "Finland", iso2: "fi", x: 558, y: 54, align: "left" },
    { name: "Lithuania", iso2: "lt", x: 550, y: 72, align: "left" },
    { name: "UAE", iso2: "ae", x: 604, y: 178, align: "left", showLabel: true },
    { name: "Turkey", iso2: "tr", x: 742, y: 154, align: "left", showLabel: true },
    { name: "South Africa", iso2: "za", x: 536, y: 288, align: "left", showLabel: true },
    { name: "Malaysia", iso2: "my", x: 794, y: 206, align: "left", showLabel: true },
    { name: "Indonesia", iso2: "id", x: 794, y: 238, align: "left", showLabel: true },
    { name: "Bangladesh", iso2: "bd", x: 728, y: 178, align: "left" },
    { name: "Sri Lanka", iso2: "lk", x: 706, y: 218, align: "left" },
    { name: "Australia", iso2: "au", x: 856, y: 274, align: "left", showLabel: true },
    { name: "New Zealand", iso2: "nz", x: 924, y: 302, align: "left" },
];

const featuredMarkets = [
    { name: "Australia", iso2: "au" },
    { name: "Bangladesh", iso2: "bd" },
    { name: "Belgium", iso2: "be" },
    { name: "Canada", iso2: "ca" },
    { name: "Denmark", iso2: "dk" },
    { name: "Finland", iso2: "fi" },
    { name: "France", iso2: "fr" },
    { name: "Germany", iso2: "de" },
    { name: "Greece", iso2: "gr" },
    { name: "Indonesia", iso2: "id" },
    { name: "Italy", iso2: "it" },
    { name: "Lithuania", iso2: "lt" },
    { name: "Malaysia", iso2: "my" },
    { name: "Netherlands", iso2: "nl" },
    { name: "New Zealand", iso2: "nz" },
    { name: "Poland", iso2: "pl" },
    { name: "Portugal", iso2: "pt" },
    { name: "South Africa", iso2: "za" },
    { name: "Spain", iso2: "es" },
    { name: "Sri Lanka", iso2: "lk" },
    { name: "Turkey", iso2: "tr" },
    { name: "UAE", iso2: "ae" },
    { name: "United Kingdom (UK)", iso2: "gb" },
    { name: "USA", iso2: "us" },
];

function getCurveGeometry(route: ExportRoute) {
    const cx = (PAKISTAN_ORIGIN.x + route.x) / 2;
    const cy = Math.min(PAKISTAN_ORIGIN.y, route.y) - 36;
    return {
        cx,
        cy,
        pathD: `M ${PAKISTAN_ORIGIN.x} ${PAKISTAN_ORIGIN.y} Q ${cx} ${cy} ${route.x} ${route.y}`,
    };
}

function sampleQuadBezier(
    t: number,
    x0: number,
    y0: number,
    cx: number,
    cy: number,
    x1: number,
    y1: number
) {
    const inv = 1 - t;
    const x = inv * inv * x0 + 2 * inv * t * cx + t * t * x1;
    const y = inv * inv * y0 + 2 * inv * t * cy + t * t * y1;
    const dx = 2 * inv * (cx - x0) + 2 * t * (x1 - cx);
    const dy = 2 * inv * (cy - y0) + 2 * t * (y1 - cy);
    const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
    return { x, y, angle };
}

function CountryFlag({ iso2, name }: { iso2: string; name: string }) {
    const [failed, setFailed] = useState(false);

    if (failed) {
        return (
            <span className="inline-flex h-5 w-8 shrink-0 items-center justify-center rounded-[3px] border border-[#E5DEC9] bg-[#0E4D1B] text-[10px] font-black uppercase text-[#F4B41A]">
                {iso2}
            </span>
        );
    }

    return (
        <img
            src={`https://flagcdn.com/w40/${iso2}.png`}
            srcSet={`https://flagcdn.com/w80/${iso2}.png 2x`}
            alt={`${name} flag`}
            width={32}
            height={20}
            loading="lazy"
            onError={() => setFailed(true)}
            className="h-5 w-8 shrink-0 rounded-[3px] border border-[#E5DEC9] object-cover shadow-2xs"
        />
    );
}

function RegionLandmarkIcon({ region }: { region: string }) {
    switch (region) {
        case "MIDDLE EAST":
            return (
                <svg viewBox="0 0 24 24" className="h-6 w-6 fill-[#0E4D1B]" aria-hidden="true">
                    <path d="M12 2l1.2 11.5L15 22H9l1.8-8.5L12 2z" />
                </svg>
            );
        case "EUROPE":
            return (
                <svg viewBox="0 0 24 24" className="h-6 w-6 fill-[#0E4D1B]" aria-hidden="true">
                    <circle cx="12" cy="4" r="1.5" />
                    <circle cx="17.6" cy="6.4" r="1.5" />
                    <circle cx="20" cy="12" r="1.5" />
                    <circle cx="17.6" cy="17.6" r="1.5" />
                    <circle cx="12" cy="20" r="1.5" />
                    <circle cx="6.4" cy="17.6" r="1.5" />
                    <circle cx="4" cy="12" r="1.5" />
                    <circle cx="6.4" cy="6.4" r="1.5" />
                </svg>
            );
        case "NORTH AMERICA":
            return (
                <svg viewBox="0 0 24 24" className="h-6 w-6 fill-[#8F3D19]" aria-hidden="true">
                    <path d="M11 2h2v3h3v2h-1.5l1 5H18v10H6V12h2.5l1-5H8V5h3V2z" />
                </svg>
            );
        case "ASIA":
            return (
                <svg viewBox="0 0 24 24" className="h-6 w-6 fill-[#0E4D1B]" aria-hidden="true">
                    <path d="M3 6c3 1.2 6 1.5 9 1.5S18 7.2 21 6v2h-2v13h-2.5v-8h-5v8H7V8H3V6zm6 2v3h6V8H9z" />
                </svg>
            );
        case "AFRICA":
            return (
                <svg viewBox="0 0 24 24" className="h-6 w-6 fill-[#8F3D19]" aria-hidden="true">
                    <path d="M2 19L9.5 6 17 19H2zm11.5 0L17.5 12 22 19h-8.5z" />
                </svg>
            );
        default:
            return (
                <svg viewBox="0 0 24 24" className="h-6 w-6 fill-[#0E4D1B]" aria-hidden="true">
                    <path d="M2 18c2.2-5 5.4-8.5 9.2-10.2-1.5 3-2 6.4-1.4 10.2H2zm8.5 0c.8-4.4 2.8-8 6-10.6-1 3.6-1 7.2.2 10.6h-6.2zm7.2 0c.6-2.5 1.8-4.8 3.6-6.7.3 2.3.2 4.5-.2 6.7h-3.4z" />
                </svg>
            );
    }
}

function ShipToken({
    x,
    y,
    angle,
    scale = 1,
}: {
    x: number;
    y: number;
    angle: number;
    scale?: number;
}) {
    return (
        <g
            transform={`translate(${x}, ${y}) rotate(${angle}) scale(${scale})`}
            className="pointer-events-none"
        >
            <rect
                x="-9.5"
                y="-4"
                width="19"
                height="8"
                rx="2"
                fill="#0E4D1B"
                stroke="#F4B41A"
                strokeWidth="1.25"
            />
            <polygon points="9.5,-3 14,0 9.5,3" fill="#B9121D" />
            <rect x="-5.5" y="-1.9" width="4.5" height="3.8" rx="0.7" fill="#F4B41A" />
            <rect x="0.5" y="-1.9" width="4.5" height="3.8" rx="0.7" fill="#FFFFFF" />
        </g>
    );
}

function ExportMarketsMapAndGrid({
    activeCountry,
    setActiveCountry,
}: {
    activeCountry: string | null;
    setActiveCountry: (country: string | null) => void;
}) {
    const [loadProgress, setLoadProgress] = useState(0);
    const [focusedProgress, setFocusedProgress] = useState(0);
    const [focusNonce, setFocusNonce] = useState(0);
    const focusRafRef = useRef<number | null>(null);

    useEffect(() => {
        let rafId = 0;
        const start = performance.now();
        const duration = 2200;

        const step = (now: number) => {
            const p = Math.min((now - start) / duration, 1);
            setLoadProgress(p);
            if (p < 1) {
                rafId = requestAnimationFrame(step);
            }
        };

        rafId = requestAnimationFrame(step);
        return () => cancelAnimationFrame(rafId);
    }, []);

    useEffect(() => {
        if (focusRafRef.current) {
            cancelAnimationFrame(focusRafRef.current);
            focusRafRef.current = null;
        }

        if (!activeCountry) {
            setFocusedProgress(0);
            return;
        }

        const start = performance.now();
        const duration = 1150;

        const step = (now: number) => {
            const t = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - t, 3);
            setFocusedProgress(eased);
            if (t < 1) {
                focusRafRef.current = requestAnimationFrame(step);
            }
        };

        focusRafRef.current = requestAnimationFrame(step);
        return () => {
            if (focusRafRef.current) cancelAnimationFrame(focusRafRef.current);
        };
    }, [activeCountry, focusNonce]);

    const handleSelectCountry = (name: string | null) => {
        setActiveCountry(name);
        if (name) {
            setFocusNonce((n) => n + 1);
        }
    };

    const activeRoute = mapRoutes.find((r) => r.name === activeCountry) ?? null;

    return (
        <section className="w-full border-b border-[#EAE4D7] bg-[#FBF9F5] py-8 sm:py-10">
            <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
                {/* 02. GLOBAL EXPORT MAP */}
                <ScrollReveal>
                    <div className="group relative overflow-hidden rounded-[20px] border border-[#EAE4D7] bg-white px-4 py-4 sm:px-6 sm:py-5 shadow-[0_6px_18px_rgba(16,42,23,0.06)] transition-all duration-300 hover:border-[#D9A136] hover:shadow-[0_14px_30px_rgba(14,77,27,0.12)]">
                        <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#0E4D1B] via-[#D9A136] to-[#8F3D19] transition-transform duration-300 group-hover:scale-x-100"
                        />
                        <div className="grid items-center gap-5 lg:grid-cols-12">
                            <div className="lg:col-span-3 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-[#E5DEC9] pb-4 lg:pb-0 lg:pr-5">
                                <div className="flex items-center gap-2">
                                    <span className="h-[2.5px] w-7 rounded-full bg-[#D9A136]" />
                                    <span className="text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[#0E4D1B]">
                                        WORLDWIDE REACH
                                    </span>
                                </div>
                                <h2 className="mt-2 font-sans text-[28px] sm:text-[34px] font-extrabold leading-[1.04] tracking-[-0.025em] text-[#0E4D1B]">
                                    GLOBAL
                                    <span className="block text-[#8F3D19]">EXPORT MAP</span>
                                </h2>
                                <p className="mt-2.5 max-w-[260px] text-[13px] sm:text-[14px] font-medium leading-[1.45] text-[#2B352E]">
                                    Our premium Pakistani dates are exported to{" "}
                                    <strong className="font-extrabold text-[#B9121D]">50+ countries</strong>{" "}
                                    across North America, Europe, Middle East, Asia, Africa and Oceania.
                                </p>

                                <div className="mt-3.5 flex flex-wrap items-center gap-2 text-[11px] font-extrabold">
                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9F1E4] px-2.5 py-1 text-[#0E4D1B]">
                                        <span className="h-2 w-2 rounded-full bg-[#0E4D1B]" />
                                        Origin: Pakistan
                                    </span>
                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDECEC] px-2.5 py-1 text-[#B9121D]">
                                        <span className="h-2 w-2 rounded-full bg-[#E11D2A]" />
                                        {activeCountry ? `Ship route: ${activeCountry}` : "24 markets active"}
                                    </span>
                                </div>
                            </div>

                            <div className="lg:col-span-9">
                                <div className="relative overflow-hidden rounded-2xl border border-[#EAE2D0] bg-[#FAF6EE]">
                                    <Image
                                        src="/export/wordMap.jpeg"
                                        alt="World map export destinations from Pakistan"
                                        width={1000}
                                        height={330}
                                        sizes="(max-width: 1024px) 100vw, 75vw"
                                        className="h-auto w-full object-cover"
                                    />

                                    <svg
                                        viewBox="0 0 1000 330"
                                        className="absolute inset-0 h-full w-full select-none"
                                        role="img"
                                        aria-label="Export routes from Pakistan to 24 featured markets"
                                    >
                                        {mapRoutes.map((route, idx) => {
                                            const isActive = activeCountry === route.name;
                                            const { pathD } = getCurveGeometry(route);
                                            const delay = idx * 0.015;
                                            const localP = Math.max(
                                                0,
                                                Math.min(1, (loadProgress - delay) / (1 - delay))
                                            );

                                            return (
                                                <path
                                                    key={`line-${route.name}`}
                                                    d={pathD}
                                                    pathLength={1}
                                                    fill="none"
                                                    stroke={isActive ? "#8F3D19" : "#D9161E"}
                                                    strokeWidth={isActive ? 2.5 : 1.1}
                                                    strokeDasharray={isActive ? undefined : "4 4"}
                                                    strokeLinecap="round"
                                                    strokeDashoffset={activeCountry ? 0 : 1 - localP}
                                                    opacity={
                                                        activeCountry
                                                            ? isActive
                                                                ? 1
                                                                : 0.14
                                                            : Math.min(1, localP * 1.4) * 0.55
                                                    }
                                                />
                                            );
                                        })}

                                        {!activeRoute &&
                                            mapRoutes.map((route, idx) => {
                                                const delay = idx * 0.015;
                                                const localP = Math.max(
                                                    0,
                                                    Math.min(1, (loadProgress - delay) / (1 - delay))
                                                );
                                                if (localP <= 0 || localP >= 1) return null;

                                                const { cx, cy } = getCurveGeometry(route);
                                                const eased = 1 - Math.pow(1 - localP, 3);
                                                const pt = sampleQuadBezier(
                                                    eased,
                                                    PAKISTAN_ORIGIN.x,
                                                    PAKISTAN_ORIGIN.y,
                                                    cx,
                                                    cy,
                                                    route.x,
                                                    route.y
                                                );

                                                return (
                                                    <ShipToken
                                                        key={`launch-ship-${route.name}`}
                                                        x={pt.x}
                                                        y={pt.y}
                                                        angle={pt.angle}
                                                        scale={0.78}
                                                    />
                                                );
                                            })}

                                        {activeRoute &&
                                            (() => {
                                                const { cx, cy } = getCurveGeometry(activeRoute);
                                                const pt = sampleQuadBezier(
                                                    focusedProgress,
                                                    PAKISTAN_ORIGIN.x,
                                                    PAKISTAN_ORIGIN.y,
                                                    cx,
                                                    cy,
                                                    activeRoute.x,
                                                    activeRoute.y
                                                );
                                                return (
                                                    <ShipToken
                                                        key={`focus-ship-${activeRoute.name}-${focusNonce}`}
                                                        x={pt.x}
                                                        y={pt.y}
                                                        angle={pt.angle}
                                                        scale={1.08}
                                                    />
                                                );
                                            })()}

                                        {mapRoutes.map((route) => {
                                            const isActive = activeCountry === route.name;
                                            const shouldShowLabel = Boolean(route.showLabel || isActive);

                                            return (
                                                <g
                                                    key={`pin-${route.name}`}
                                                    className="cursor-pointer"
                                                    onMouseEnter={() => handleSelectCountry(route.name)}
                                                    onMouseLeave={() => handleSelectCountry(null)}
                                                    onClick={() =>
                                                        handleSelectCountry(
                                                            activeCountry === route.name ? null : route.name
                                                        )
                                                    }
                                                >
                                                    <circle
                                                        cx={route.x}
                                                        cy={route.y}
                                                        r={isActive ? 6.5 : 4.2}
                                                        fill={isActive ? "#0E4D1B" : "#D9161E"}
                                                        stroke="#FFFFFF"
                                                        strokeWidth="1.6"
                                                    />
                                                    {shouldShowLabel && (
                                                        <text
                                                            x={route.align === "right" ? route.x - 8 : route.x + 8}
                                                            y={route.y + 3.5}
                                                            textAnchor={route.align === "right" ? "end" : "start"}
                                                            className={`text-[10.5px] font-black ${isActive ? "fill-[#0E4D1B]" : "fill-[#111814]"
                                                                }`}
                                                            opacity={activeCountry && !isActive ? 0.42 : 1}
                                                            style={{
                                                                paintOrder: "stroke",
                                                                stroke: "#FFFFFF",
                                                                strokeWidth: 3.2,
                                                                strokeLinejoin: "round",
                                                            }}
                                                        >
                                                            {route.name === "United Kingdom (UK)"
                                                                ? "UK"
                                                                : route.name}
                                                        </text>
                                                    )}
                                                </g>
                                            );
                                        })}

                                        <g
                                            transform={`translate(${PAKISTAN_ORIGIN.x}, ${PAKISTAN_ORIGIN.y})`}
                                        >
                                            <circle
                                                r="15.5"
                                                fill="#0E4D1B"
                                                stroke="#FFFFFF"
                                                strokeWidth="2.4"
                                            />
                                            <path
                                                d="M 3.5 -6.5 A 7.5 7.5 0 1 0 3.5 6.5 A 5.8 5.8 0 1 1 3.5 -6.5 Z"
                                                fill="#FFFFFF"
                                            />
                                            <polygon
                                                points="7.5,-2 8.6,0.9 11.6,0.9 9.2,2.7 10.1,5.6 7.5,3.8 4.9,5.6 5.8,2.7 3.4,0.9 6.4,0.9"
                                                fill="#FFFFFF"
                                            />
                                            <text
                                                y="29"
                                                textAnchor="middle"
                                                className="fill-[#0E4D1B] text-[12.5px] font-black"
                                                style={{
                                                    paintOrder: "stroke",
                                                    stroke: "#FFFFFF",
                                                    strokeWidth: 3,
                                                }}
                                            >
                                                Pakistan
                                            </text>
                                        </g>
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>
                </ScrollReveal>

                {/* 03. FEATURED EXPORT MARKETS */}
                <ScrollReveal delay={100}>
                    <div className="relative">
                        <div className="relative z-10 inline-flex items-center gap-2.5 rounded-t-2xl rounded-br-2xl bg-gradient-to-r from-[#072E11] via-[#0E4D1B] to-[#175C23] px-6 py-2.5 text-white shadow-sm">
                            <Globe className="h-5 w-5 text-[#F4B41A]" />
                            <span className="text-sm sm:text-base font-extrabold uppercase tracking-wide">
                                24+ FEATURED EXPORT MARKETS
                            </span>
                        </div>

                        <div className="-mt-1 overflow-hidden rounded-b-[20px] rounded-tr-[20px] border border-[#EAE4D7] bg-white shadow-[0_6px_18px_rgba(16,42,23,0.06)]">
                            <div className="grid lg:grid-cols-12 items-stretch">
                                <div className="group relative min-h-[210px] lg:col-span-3 overflow-hidden bg-[#072E11]">
                                    <Image
                                        src="/export/feature.jpeg"
                                        alt="Pakistani Aseel dates in wooden bowl"
                                        fill
                                        sizes="(max-width: 1024px) 100vw, 25vw"
                                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                                    />
                                    <div
                                        aria-hidden="true"
                                        className="pointer-events-none absolute inset-y-0 right-0 hidden w-12 lg:block bg-gradient-to-r from-transparent to-white"
                                    />
                                </div>

                                <div className="lg:col-span-9 p-3 sm:p-4">
                                    <div className="overflow-hidden rounded-2xl border border-[#EAE2D0] bg-white">
                                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#EAE4D7]">
                                            {[0, 1, 2, 3].map((colIndex) => {
                                                const colMarkets = featuredMarkets.filter(
                                                    (_, i) => i % 4 === colIndex
                                                );
                                                return (
                                                    <ul
                                                        key={`market-col-${colIndex}`}
                                                        className="divide-y divide-[#F1ECE0]"
                                                    >
                                                        {colMarkets.map((market) => {
                                                            const isHighlighted = activeCountry === market.name;
                                                            return (
                                                                <li
                                                                    key={market.name}
                                                                    onMouseEnter={() => handleSelectCountry(market.name)}
                                                                    onMouseLeave={() => handleSelectCountry(null)}
                                                                    onClick={() =>
                                                                        handleSelectCountry(
                                                                            activeCountry === market.name ? null : market.name
                                                                        )
                                                                    }
                                                                    className={`group/item flex cursor-pointer items-center gap-3 px-4 py-2 text-[13px] sm:text-[13.5px] font-extrabold transition-all duration-200 ${isHighlighted
                                                                        ? "bg-[#E9F1E4] text-[#0E4D1B] translate-x-0.5"
                                                                        : "text-[#111814] hover:bg-[#FAF6EE] hover:translate-x-0.5"
                                                                        }`}
                                                                >
                                                                    <CountryFlag
                                                                        iso2={market.iso2}
                                                                        name={market.name}
                                                                    />
                                                                    <span className="truncate">{market.name}</span>
                                                                </li>
                                                            );
                                                        })}
                                                    </ul>
                                                );
                                            })}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
}

const heroCounters = [
    { target: 50, suffix: "+", label: "Countries", icon: Globe },
    { target: 100, suffix: "+", label: "Shipments", icon: Ship },
    { target: 100, suffix: "+", label: "Buyers", icon: Handshake },
];

const trustBarItems = [
    { label: "Premium Pakistani\nDates", icon: Award },
    { label: "Multiple\nDate Grades", icon: Layers },
    { label: "Quality\nAssured", icon: ShieldCheck },
    { label: "Export-Ready\nPackaging", icon: Package },
    { label: "Bulk & FCL\nSupply Only", icon: Container },
    { label: "Worldwide\nExport Solutions", icon: Globe },
];

const shippingSummary = [
    {
        title: "SEA FREIGHT (FCL)",
        subtitle: "Full Container Load",
        accent: "text-[#B9121D]",
        icon: Ship,
    },
    {
        title: "AIR FREIGHT",
        subtitle: "Samples & Urgent Shipments",
        accent: "text-[#0E4D1B]",
        icon: Plane,
    },
    {
        title: "COURIER EXPRESS",
        subtitle: "Small Samples & Documents",
        accent: "text-[#8F3D19]",
        icon: Truck,
    },
];

const seaFreightPoints = [
    "Full Container Load shipments",
    "Commercial bulk export orders",
    "Export-grade packaging (10 kg, 12.5 kg, 20 kg)",
    "Export documentation and customs coordination",
];

const airFreightPoints = [
    "Buyer samples",
    "Urgent sample dispatch",
    "Air cargo coordination",
    "Export documentation support",
];

const portsOfLoading = [
    {
        name: "Karachi Port",
        image: "/export/Karachi Port.jpeg",
    },
    {
        name: "Port Qasim",
        image: "/export/Port Qasim.jpeg",
    },
];

const podRegions = [
    {
        region: "MIDDLE EAST",
        tone: "from-[#FAF6EE] to-[#F4EFE4]",
        ports: [
            "Jebel Ali (UAE)",
            "Jeddah Islamic Port (Saudi Arabia)",
            "Dammam Port (Saudi Arabia)",
            "Hamad Port (Qatar)",
            "Sohar Port (Oman)",
            "Khalifa Bin Salman Port (Bahrain)",
        ],
    },
    {
        region: "EUROPE",
        tone: "from-[#E9F1E4] to-[#DCE8D6]",
        ports: [
            "Rotterdam (Netherlands)",
            "Hamburg (Germany)",
            "Antwerp (Belgium)",
        ],
    },
    {
        region: "NORTH AMERICA",
        tone: "from-[#FAF6EE] to-[#F4EFE4]",
        ports: [
            "New York Port (USA)",
            "Los Angeles Port (USA)",
            "Vancouver Port (Canada)",
        ],
    },
    {
        region: "ASIA",
        tone: "from-[#E9F1E4] to-[#DCE8D6]",
        ports: [
            "Singapore Port (Singapore)",
            "Port Klang (Malaysia)",
            "Colombo Port (Sri Lanka)",
            "Yokohama Port (Japan)",
            "Busan Port (South Korea)",
        ],
    },
    {
        region: "AFRICA",
        tone: "from-[#FAF6EE] to-[#F4EFE4]",
        ports: ["Port Said (Egypt)"],
    },
    {
        region: "OCEANIA",
        tone: "from-[#E9F1E4] to-[#DCE8D6]",
        ports: ["Port Botany (Australia)"],
    },
];

const incoterms = [
    { code: "EXW", name: "Ex Works", icon: Building2 },
    { code: "FCA", name: "Free Carrier", icon: Truck },
    { code: "FAS", name: "Free Alongside Ship", icon: Ship },
    { code: "FOB", name: "Free On Board", icon: Anchor },
    { code: "CPT", name: "Carriage Paid To", icon: Truck },
    { code: "CIP", name: "Carriage & Insurance Paid To", icon: ShieldCheck },
    { code: "CFR", name: "Cost & Freight", icon: Ship },
    { code: "CIF", name: "Cost, Insurance & Freight", icon: Container },
    { code: "DAP", name: "Delivered At Place", icon: MapPin },
    { code: "DPU", name: "Delivered At Place Unloaded", icon: Package },
    { code: "DDP", name: "Delivered Duty Paid", icon: Scale },
];

const paymentTerms = [
    { label: "Advance T/T", icon: Coins },
    { label: "Letter of Credit (L/C)\nat Sight", icon: FileCheck2 },
    { label: "T/T Bank\nTransfer", icon: Building2 },
    { label: "Other / Mutually\nAgreed Terms", icon: Handshake },
];

const exportDocumentsCol1 = [
    "Commercial Invoice",
    "Packing List",
    "Bill of Lading / Air Waybill",
    "Certificate of Origin",
];

const exportDocumentsCol2 = [
    "Phytosanitary Certificate (when required)",
    "Health Certificate (when required)",
    "Fumigation Certificate (when required)",
];

const whyChooseItems = [
    { label: "Premium\nPakistani Dates", icon: Award },
    { label: "Multiple\nDate Grades", icon: Layers },
    { label: "Competitive\nWholesale Pricing", icon: Tag },
    { label: "Export-Ready\nPackaging", icon: Package },
    { label: "Reliable\nFCL Supply", icon: Truck },
    { label: "Complete Export\nDocumentation", icon: ClipboardList },
];

export default function ExportMarketsPage() {
    const [activeCountry, setActiveCountry] = useState<string | null>(null);

    return (
        <main className="min-h-screen bg-[#FBF9F5] text-[#141D17] font-sans">
            {/* 01. HERO BANNER + TRUST BAR */}
            <header className="relative w-full overflow-x-clip bg-[#FBF9F5] pb-6 lg:pb-7 font-sans">
                {/* ================= MOBILE LAYOUT (< lg) ================= */}
                <div className="block lg:hidden w-full">
                    <div className="relative h-[190px] sm:h-[220px] w-full overflow-hidden bg-[#F4F1EA]">
                        <Image
                            src="/export/Hero Banner 2.jpeg"
                            alt="Pakistani Aseel dates and international export container ship"
                            fill
                            priority
                            decoding="async"
                            sizes="100vw"
                            className="object-cover object-center"
                        />
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#FBF9F5] to-transparent z-10"
                        />
                    </div>

                    <div className="relative z-20 mx-auto w-full max-w-xl px-4 pt-2 text-center">
                        <div className="inline-flex items-center justify-center gap-2">
                            <span className="h-[2px] w-4 bg-[#E6A03C]" />
                            <span className="text-[10px] font-extrabold tracking-[0.14em] text-[#111814] uppercase">
                                EXPORT MARKETS
                            </span>
                            <span className="h-[2px] w-4 bg-[#E6A03C]" />
                        </div>

                        <h1 className="mt-1.5 font-serif text-[26px] sm:text-[31px] font-bold tracking-[-0.025em] leading-[1.1]">
                            <span className="text-[#114E1D]">Bringing Premium Pakistani Dates to </span>
                            <span className="text-[#8F3D19]">Global Markets</span>
                        </h1>

                        <div className="mt-2 inline-block rounded-full bg-[#7A3B12] px-3.5 py-1 text-[10.5px] sm:text-[11px] font-bold tracking-[0.01em] text-[#FFD800] shadow-2xs">
                            Reliable Bulk &amp; FCL Worldwide Export Supply
                        </div>

                        <p className="mt-2 text-[12.5px] sm:text-[13px] leading-[1.48] text-[#1C2620]">
                            Connecting international importers, distributors and wholesale buyers
                            with premium Pakistani dates and reliable bulk export supply.
                        </p>

                        {/* 2 Home-Style Buttons */}
                        <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                            <Link
                                href="/contact-us#quote-form"
                                className="group/btn inline-flex items-center gap-1.5 rounded-md bg-gradient-to-b from-[#176124] to-[#0E4619] px-4 py-2 text-xs font-bold text-white shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-md active:scale-[0.98]"
                            >
                                <span>Request a Quote</span>
                                <ArrowRight className="h-3.5 w-3.5 text-white transition-transform duration-200 group-hover/btn:translate-x-1" />
                            </Link>
                            <Link
                                href="/quality-certifications"
                                className="group/btn inline-flex items-center gap-1.5 rounded-md border border-[#7A3B12]/60 bg-white/95 px-3.5 py-2 text-xs font-bold text-[#7A3B12] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7A3B12] hover:bg-white hover:shadow-sm active:scale-[0.98]"
                            >
                                <span>Quality Standards</span>
                                <ArrowRight className="h-3.5 w-3.5 text-[#7A3B12] transition-transform duration-200 group-hover/btn:translate-x-1" />
                            </Link>
                        </div>

                        {/* Animated Counters (Same as Before) */}
                        <div className="mt-3.5 flex items-center justify-center gap-3 overflow-x-auto pb-1 no-scrollbar">
                            {heroCounters.map((item, idx) => {
                                const Icon = item.icon;
                                return (
                                    <div
                                        key={item.label}
                                        className="flex shrink-0 items-center gap-1.5 whitespace-nowrap"
                                    >
                                        {idx > 0 && <span className="mr-1 h-6 w-px bg-[#E5DEC9]" />}
                                        <Icon strokeWidth={2.2} className="h-5 w-5 text-[#0E4D1B]" />
                                        <div className="leading-none text-left">
                                            <span className="text-[16px] font-black text-[#8F3D19]">
                                                <AnimatedCounter
                                                    target={item.target}
                                                    suffix={item.suffix}
                                                    duration={1600}
                                                />
                                            </span>
                                            <span className="ml-1 text-[10.5px] font-extrabold text-[#111814]">
                                                {item.label}
                                            </span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Mobile 2x2 Clean Highlights Grid (Home Style) */}
                        <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-xl border border-[#EAE4D7] bg-white p-3 text-left shadow-2xs">
                            {trustBarItems.slice(0, 4).map((item) => {
                                const Icon = item.icon;
                                return (
                                    <div
                                        key={item.label}
                                        className="group/mob flex items-center gap-2.5 rounded-lg border border-[#F1ECE2] bg-[#FCFBF8] px-2.5 py-2 transition-colors duration-200 hover:border-[#D9A136]/60"
                                    >
                                        <Icon
                                            strokeWidth={1.9}
                                            className="h-5 w-5 shrink-0 text-[#175C23] transition-transform duration-200 group-hover/mob:scale-110"
                                        />
                                        <span className="text-[11px] font-extrabold leading-tight text-[#111814] whitespace-pre-line">
                                            {item.label}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* ================= DESKTOP LAYOUT (>= lg) ================= */}
                <div className="hidden lg:block overflow-x-hidden">
                    <div className="relative min-h-[300px] xl:min-h-[320px] w-full overflow-hidden border-b border-[#E5DEC9] bg-[#F4F1EA]">
                        <Image
                            src="/export/Hero Banner 2.jpeg"
                            alt="Pakistani Aseel dates and international export container ship"
                            fill
                            priority
                            decoding="async"
                            sizes="100vw"
                            className="object-cover object-center"
                        />

                        {/* Left White Shade Where Text Sits */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 z-[5]"
                            style={{
                                background:
                                    "linear-gradient(90deg, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.92) 38%, rgba(255,255,255,0.38) 52%, rgba(255,255,255,0) 63%)",
                            }}
                        />

                        {/* Foreground Left Content */}
                        <div className="relative z-10 mx-auto flex min-h-[300px] xl:min-h-[320px] max-w-7xl items-center px-14 pt-6 pb-12">
                            <div className="max-w-[520px] space-y-2">
                                <div className="flex items-center gap-2">
                                    <span className="h-[2px] w-5 bg-[#E6A03C]" />
                                    <span className="text-[10.5px] font-extrabold tracking-[0.14em] text-[#111814] uppercase">
                                        EXPORT MARKETS
                                    </span>
                                </div>

                                <h1 className="font-serif text-[34px] xl:text-[38px] font-bold tracking-[-0.025em] leading-[1.08]">
                                    <span className="text-[#114E1D]">Bringing Premium Pakistani Dates to </span>
                                    <span className="text-[#8F3D19]">Global Markets</span>
                                </h1>

                                <div className="inline-block rounded-full bg-[#7A3B12] px-3.5 py-1 text-[11px] font-bold tracking-[0.01em] text-[#F4B41A] shadow-2xs">
                                    Reliable Bulk &amp; FCL Worldwide Export Supply
                                </div>

                                <p className="text-[13px] leading-[1.48] text-[#1C2620]">
                                    Connecting international importers, distributors and wholesale buyers
                                    with premium Pakistani dates and reliable bulk export supply.
                                </p>

                                {/* 2 Home-Style Buttons */}
                                <div className="pt-1.5 flex flex-wrap items-center gap-3">
                                    <Link
                                        href="/contact-us#quote-form"
                                        className="group/btn inline-flex items-center gap-1.5 rounded-md bg-gradient-to-b from-[#176124] to-[#0E4619] px-4 py-2 text-xs font-bold text-white shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-md active:scale-[0.98]"
                                    >
                                        <span>Request a Quote</span>
                                        <ArrowRight className="h-3.5 w-3.5 text-white transition-transform duration-200 group-hover/btn:translate-x-1" />
                                    </Link>
                                    <Link
                                        href="/quality-certifications"
                                        className="group/btn inline-flex items-center gap-1.5 rounded-md border border-[#7A3B12]/60 bg-white/95 px-3.5 py-2 text-xs font-bold text-[#7A3B12] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7A3B12] hover:bg-white hover:shadow-sm active:scale-[0.98]"
                                    >
                                        <span>Quality Standards</span>
                                        <ArrowRight className="h-3.5 w-3.5 text-[#7A3B12] transition-transform duration-200 group-hover/btn:translate-x-1" />
                                    </Link>
                                </div>

                                {/* Animated Counters (Same as Before) */}
                                <div className="pt-1 flex items-center gap-3">
                                    {heroCounters.map((item, idx) => {
                                        const Icon = item.icon;
                                        return (
                                            <div
                                                key={item.label}
                                                className="flex shrink-0 items-center gap-1.5 whitespace-nowrap"
                                            >
                                                {idx > 0 && <span className="mr-1 h-6 w-px bg-[#D8D1C2]" />}
                                                <Icon strokeWidth={2.2} className="h-5 w-5 text-[#0E4D1B]" />
                                                <div className="leading-none">
                                                    <span className="text-[17px] font-black text-[#8F3D19]">
                                                        <AnimatedCounter
                                                            target={item.target}
                                                            suffix={item.suffix}
                                                            duration={1600}
                                                        />
                                                    </span>
                                                    <span className="ml-1 text-[10.5px] font-extrabold text-[#111814]">
                                                        {item.label}
                                                    </span>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Overlapping 6-Item Desktop Strip (Home Style) */}
                    <div className="relative z-20 mx-auto -mt-7 max-w-7xl px-8">
                        <div className="grid grid-cols-6 divide-x divide-[#ECE7DC] rounded-xl border border-[#E6DFD1] bg-white px-2 py-3 shadow-[0_4px_16px_rgba(10,41,18,0.05)] transition-shadow duration-300 hover:shadow-[0_10px_24px_rgba(10,41,18,0.08)]">
                            {trustBarItems.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <div
                                        key={item.label}
                                        className="group/desk flex items-center gap-2.5 px-3.5 py-1 transition-transform duration-200 hover:-translate-y-0.5"
                                    >
                                        <Icon
                                            strokeWidth={1.9}
                                            className="h-7 w-7 shrink-0 text-[#175C23] transition-transform duration-200 group-hover/desk:scale-110 group-hover/desk:text-[#8F3D19]"
                                        />
                                        <span className="text-[11px] font-extrabold leading-[1.18] tracking-[-0.01em] text-[#111814] whitespace-pre-line transition-colors duration-200 group-hover/desk:text-[#0E4D1B]">
                                            {item.label}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </header>

            {/* 02. GLOBAL EXPORT MAP & 03. FEATURED EXPORT MARKETS */}
            <ExportMarketsMapAndGrid
                activeCountry={activeCountry}
                setActiveCountry={setActiveCountry}
            />

            {/* 04. INTERNATIONAL SHIPPING METHODS + 05. SEA FREIGHT + 06. AIR FREIGHT */}
            <section className="w-full border-b border-[#EAE4D7] bg-[#FBF9F5] py-9 sm:py-11">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <ScrollReveal>
                        <div className="text-center">
                            <div className="inline-flex items-center gap-3">
                                <span className="h-[2.5px] w-10 sm:w-14 rounded-full bg-[#D9A136]" />
                                <h2 className="font-sans text-2xl sm:text-3xl lg:text-[36px] font-extrabold uppercase tracking-[-0.025em]">
                                    <span className="text-[#0E4D1B]">SHIPPING </span>
                                    <span className="text-[#8F3D19]">METHODS</span>
                                </h2>
                                <span className="h-[2.5px] w-10 sm:w-14 rounded-full bg-[#D9A136]" />
                            </div>
                            <p className="mt-1 text-sm sm:text-base font-extrabold text-[#1F2923]">
                                Reliable Global Shipping Solutions
                            </p>
                        </div>

                        <div className="mt-5 grid gap-3.5 sm:grid-cols-3">
                            {shippingSummary.map((method) => {
                                const Icon = method.icon;
                                return (
                                    <div
                                        key={method.title}
                                        className="group relative flex items-center gap-4 overflow-hidden rounded-[20px] border border-[#EAE4D7] bg-white px-5 py-3.5 shadow-[0_6px_18px_rgba(16,42,23,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D9A136] hover:shadow-[0_12px_24px_rgba(14,77,27,0.11)]"
                                    >
                                        <span
                                            aria-hidden="true"
                                            className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] origin-left scale-x-0 bg-gradient-to-r from-[#0E4D1B] via-[#D9A136] to-[#8F3D19] transition-transform duration-300 group-hover:scale-x-100"
                                        />
                                        <Icon
                                            strokeWidth={2.2}
                                            className="h-9 w-9 sm:h-10 sm:w-10 shrink-0 text-[#0E4D1B] transition-transform duration-300 group-hover:scale-110"
                                        />
                                        <div className="border-l border-[#E5DEC9] pl-3.5 leading-tight">
                                            <p className="text-sm sm:text-[16px] font-extrabold tracking-tight text-[#0E4D1B]">
                                                {method.title}
                                            </p>
                                            <p className={`mt-0.5 text-xs sm:text-[13.5px] font-extrabold ${method.accent}`}>
                                                {method.subtitle}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </ScrollReveal>

                    <div className="mt-6 grid gap-6 lg:grid-cols-2">
                        <ScrollReveal delay={80}>
                            <div className="group h-full overflow-hidden rounded-[20px] border border-[#EAE4D7] bg-white shadow-[0_6px_18px_rgba(16,42,23,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D9A136] hover:shadow-[0_14px_28px_rgba(14,77,27,0.13)]">
                                <div className="relative flex items-center justify-between bg-gradient-to-r from-[#072E11] via-[#0E4D1B] to-[#175C23] px-5 py-3 text-white">
                                    <div className="flex items-center gap-3.5">
                                        <Ship className="h-7 w-7 sm:h-8 sm:w-8 shrink-0 text-[#F4B41A]" />
                                        <div className="border-l border-white/35 pl-3.5 leading-tight">
                                            <h3 className="text-base sm:text-[18px] font-extrabold uppercase tracking-tight">
                                                BULK &amp; FCL SEA FREIGHT
                                            </h3>
                                            <p className="text-xs sm:text-[13px] font-semibold text-[#E5EFE7]">
                                                Reliable Ocean Freight for Bulk Exports
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-1.5 pr-1">
                                        <span className="h-10 w-2.5 -skew-x-[24deg] bg-[#D9A136]" />
                                        <span className="h-10 w-2 -skew-x-[24deg] bg-[#F4B41A]" />
                                    </div>
                                </div>

                                <div className="grid sm:grid-cols-12 items-stretch">
                                    <div className="relative h-52 sm:h-auto min-h-[225px] sm:col-span-6 overflow-hidden bg-[#072E11]">
                                        <Image
                                            src="/export/Bulk & FCl Sea Freight.jpeg"
                                            alt="Bulk FCL sea freight container ship"
                                            fill
                                            sizes="(max-width: 1024px) 100vw, 33vw"
                                            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                                        />
                                    </div>

                                    <div className="sm:col-span-6 flex items-center bg-[#FAF6EE] px-5 py-4">
                                        <ul className="relative w-full space-y-3.5 text-[13px] sm:text-[14px] font-extrabold leading-snug text-[#111814]">
                                            <span
                                                aria-hidden="true"
                                                className="pointer-events-none absolute left-[10px] top-3 bottom-3 w-[1.5px] bg-[#DDD5C4]"
                                            />
                                            {seaFreightPoints.map((point) => (
                                                <li key={point} className="relative flex items-start gap-3">
                                                    <span className="relative z-10 mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0E4D1B] text-white shadow-2xs">
                                                        <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2.8} />
                                                    </span>
                                                    <span>{point}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal delay={160}>
                            <div className="group h-full overflow-hidden rounded-[20px] border border-[#EAE4D7] bg-white shadow-[0_6px_18px_rgba(16,42,23,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D9A136] hover:shadow-[0_14px_28px_rgba(143,61,25,0.14)]">
                                <div className="relative flex items-center justify-between bg-gradient-to-r from-[#4A1C12] via-[#8F3D19] to-[#9A4E1A] px-5 py-3 text-white">
                                    <div className="flex items-center gap-3.5">
                                        <Plane className="h-7 w-7 sm:h-8 sm:w-8 shrink-0 text-[#F4B41A]" />
                                        <div className="border-l border-white/35 pl-3.5 leading-tight">
                                            <h3 className="text-base sm:text-[18px] font-extrabold uppercase tracking-tight">
                                                EXPRESS AIR FREIGHT
                                            </h3>
                                            <p className="text-xs sm:text-[13px] font-semibold text-[#F5EFE0]">
                                                Fast &amp; Time-Critical Air Cargo
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-1.5 pr-1">
                                        <span className="h-10 w-2.5 -skew-x-[24deg] bg-[#D9A136]" />
                                        <span className="h-10 w-2 -skew-x-[24deg] bg-[#F4B41A]" />
                                    </div>
                                </div>

                                <div className="grid sm:grid-cols-12 items-stretch">
                                    <div className="relative h-52 sm:h-auto min-h-[225px] sm:col-span-6 overflow-hidden bg-[#4A1C12]">
                                        <Image
                                            src="/export/Express Air Freight.png"
                                            alt="Express air freight cargo aircraft"
                                            fill
                                            sizes="(max-width: 1024px) 100vw, 33vw"
                                            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                                        />
                                    </div>

                                    <div className="sm:col-span-6 flex items-center bg-[#FAF6EE] px-5 py-4">
                                        <ul className="relative w-full space-y-3.5 text-[13px] sm:text-[14px] font-extrabold leading-snug text-[#111814]">
                                            <span
                                                aria-hidden="true"
                                                className="pointer-events-none absolute left-[10px] top-3 bottom-3 w-[1.5px] bg-[#E5DEC9]"
                                            />
                                            {airFreightPoints.map((point) => (
                                                <li key={point} className="relative flex items-start gap-3">
                                                    <span className="relative z-10 mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#8F3D19] text-white shadow-2xs">
                                                        <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2.8} />
                                                    </span>
                                                    <span>{point}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* 07. PORTS OF LOADING (POL) & 08. PORTS OF DISCHARGE (POD) */}
            <section className="w-full border-b border-[#EAE4D7] bg-[#FBF9F5] py-9 sm:py-11">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <ScrollReveal>
                        <div className="grid gap-6 lg:grid-cols-12 items-stretch">
                            {/* POL — Pakistan Ports */}
                            <div className="lg:col-span-4 flex flex-col overflow-hidden rounded-[20px] border border-[#EAE4D7] bg-white shadow-[0_6px_18px_rgba(16,42,23,0.06)] transition-all duration-300 hover:border-[#D9A136] hover:shadow-[0_12px_26px_rgba(14,77,27,0.12)]">
                                <div className="flex items-center justify-between bg-gradient-to-r from-[#072E11] via-[#0E4D1B] to-[#175C23] px-5 py-3 text-white">
                                    <div className="flex items-center gap-3.5">
                                        <Anchor className="h-7 w-7 sm:h-8 sm:w-8 shrink-0 text-[#F4B41A]" />
                                        <div className="border-l border-white/35 pl-3.5 leading-tight">
                                            <h2 className="text-base sm:text-[18px] font-extrabold uppercase tracking-tight">
                                                PORTS OF LOADING (POL)
                                            </h2>
                                            <p className="text-xs sm:text-[13px] font-semibold text-[#E5EFE7]">
                                                Pakistan Ports
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-1.5 pr-1">
                                        <span className="h-10 w-2.5 -skew-x-[24deg] bg-[#D9A136]" />
                                        <span className="h-10 w-2 -skew-x-[24deg] bg-[#F4B41A]" />
                                    </div>
                                </div>

                                <div className="flex-1 flex flex-col justify-between gap-4 p-4">
                                    {portsOfLoading.map((port) => (
                                        <div
                                            key={port.name}
                                            className="group relative flex-1 min-h-[168px] overflow-hidden rounded-2xl border border-[#EAE2D0] bg-[#072E11]"
                                        >
                                            <Image
                                                src={port.image}
                                                alt={port.name}
                                                fill
                                                sizes="(max-width: 1024px) 100vw, 33vw"
                                                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                                            />
                                            <div
                                                aria-hidden="true"
                                                className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/60 to-transparent"
                                            />
                                            <div className="absolute inset-x-0 bottom-2.5 flex justify-center px-3">
                                                <span className="inline-flex items-center gap-2 rounded-xl border border-[#F4B41A]/80 bg-gradient-to-r from-[#072E11] via-[#0E4D1B] to-[#175C23] px-6 py-1.5 text-sm sm:text-base font-extrabold text-white shadow-md transition-transform duration-200 group-hover:-translate-y-0.5">
                                                    <MapPin className="h-4 w-4 shrink-0 text-[#F4B41A]" />
                                                    <span>{port.name}</span>
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* POD — Major International Destination Ports */}
                            <div className="lg:col-span-8 flex flex-col overflow-hidden rounded-[20px] border border-[#EAE4D7] bg-white shadow-[0_6px_18px_rgba(16,42,23,0.06)] transition-all duration-300 hover:border-[#D9A136] hover:shadow-[0_12px_26px_rgba(143,61,25,0.12)]">
                                <div className="flex items-center justify-between bg-gradient-to-r from-[#4A1C12] via-[#8F3D19] to-[#9A4E1A] px-5 py-3 text-white">
                                    <div className="flex items-center gap-3.5">
                                        <Globe className="h-7 w-7 sm:h-8 sm:w-8 shrink-0 text-[#F4B41A]" />
                                        <div className="border-l border-white/35 pl-3.5 leading-tight">
                                            <h2 className="text-base sm:text-[18px] font-extrabold uppercase tracking-tight">
                                                PORTS OF DISCHARGE (POD)
                                            </h2>
                                            <p className="text-xs sm:text-[13px] font-semibold text-[#F5EFE0]">
                                                Major International Destination Ports
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-1.5 pr-1">
                                        <span className="h-10 w-2.5 -skew-x-[24deg] bg-[#D9A136]" />
                                        <span className="h-10 w-2 -skew-x-[24deg] bg-[#F4B41A]" />
                                    </div>
                                </div>

                                <div className="flex-1 overflow-x-auto p-3.5 sm:p-4">
                                    <div className="grid min-w-[780px] lg:min-w-0 grid-cols-6 gap-2.5 h-full">
                                        {podRegions.map((group) => (
                                            <div
                                                key={group.region}
                                                className="flex flex-col overflow-hidden rounded-2xl border border-[#EAE2D0] bg-white shadow-[0_2px_8px_rgba(17,24,20,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D9A136] hover:shadow-[0_8px_18px_rgba(14,77,27,0.1)]"
                                            >
                                                <div
                                                    className={`flex flex-col items-center justify-center bg-gradient-to-b ${group.tone} px-2 py-3 text-center border-b border-[#EAE2D0]`}
                                                >
                                                    <RegionLandmarkIcon region={group.region} />
                                                    <h3 className="mt-1.5 text-[11px] sm:text-[12px] font-extrabold uppercase leading-tight tracking-tight text-[#0E4D1B]">
                                                        {group.region}
                                                    </h3>
                                                </div>

                                                <ul className="flex-1 space-y-2.5 px-3 py-3.5 text-[11.5px] sm:text-[12px] font-extrabold leading-snug text-[#141D17]">
                                                    {group.ports.map((port) => (
                                                        <li key={port} className="flex items-start gap-2">
                                                            <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#8F3D19]" />
                                                            <span>{port}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* 09. EXPORT INCOTERMS + 10. PAYMENT TERMS + 11. EXPORT DOCUMENTATION */}
            <section className="w-full border-b border-[#EAE4D7] bg-[#FBF9F5] py-9 sm:py-11">
                <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
                    <ScrollReveal>
<div>
  <div className="flex items-center justify-center gap-3">
    <span className="h-[2.5px] w-12 sm:w-20 rounded-full bg-[#D9A136]" />
    <Layers className="h-6 w-6 sm:h-7 sm:w-7 shrink-0 text-[#0E4D1B]" />
    <h2 className="text-base sm:text-2xl lg:text-[26px] font-extrabold uppercase tracking-[-0.02em]">
      <span className="text-[#0E4D1B]">INCOTERMS </span>
      <span className="text-[#8F3D19]">– 2026</span>
    </h2>
    <span className="h-[2.5px] w-12 sm:w-20 rounded-full bg-[#D9A136]" />
  </div>

  {/* Larger 2-row grid so badges & text stay bold and never truncate */}
  <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
    {incoterms.map((term, idx) => {
      const imgSrc = term.image ?? INCOTERM_IMAGES[term.code] ?? "/export/1.EXW.png";

      return (
        <div
          key={term.code}
          className={`group relative flex flex-col overflow-hidden rounded-2xl border border-[#EAE4D7] bg-white p-3 text-center shadow-[0_6px_18px_rgba(16,42,23,0.06)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#D9A136] hover:shadow-[0_16px_30px_rgba(14,77,27,0.13)] ${
            idx === incoterms.length - 1 ? "col-span-2 sm:col-span-1 xl:col-span-2" : ""
          }`}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#0E4D1B] via-[#D9A136] to-[#8F3D19] transition-transform duration-300 group-hover:scale-x-100"
          />

          {/* Full-bleed white frame without inner inset shrinking the badge */}
          <div className="relative flex h-36 sm:h-40 w-full items-center justify-center overflow-hidden rounded-xl border border-[#EFECE4] bg-white">
            <img
              src={encodeURI(imgSrc)}
              alt={`${term.code} — ${term.name}`}
              loading="lazy"
              className="h-full w-full object-contain p-1 transition-transform duration-300 ease-out group-hover:scale-105"
            />
          </div>

          <div className="mt-3 flex flex-1 flex-col items-center justify-between">
            <span className="inline-flex items-center justify-center rounded-md bg-[#0E4D1B] px-3 py-1 text-xs font-extrabold tracking-wide text-white transition-colors duration-200 group-hover:bg-[#175C23]">
              {term.code}
            </span>
            <span className="mt-1.5 text-xs sm:text-[13px] font-bold leading-snug text-[#2B352E]">
              {term.name}
            </span>
          </div>
        </div>
      );
    })}
  </div>
</div>
                    </ScrollReveal>

                    <ScrollReveal delay={100}>
                        <div className="grid gap-6 lg:grid-cols-2">
                            {/* PAYMENT TERMS */}
                            <div className="overflow-hidden rounded-[20px] border border-[#EAE4D7] bg-white shadow-[0_6px_18px_rgba(16,42,23,0.06)] transition-all duration-300 hover:border-[#D9A136] hover:shadow-[0_12px_26px_rgba(14,77,27,0.12)]">
                                <div className="flex items-center justify-between bg-gradient-to-r from-[#072E11] via-[#0E4D1B] to-[#175C23] px-5 py-3 text-white">
                                    <div className="flex items-center gap-3.5">
                                        <CreditCard className="h-7 w-7 sm:h-8 sm:w-8 shrink-0 text-[#F4B41A]" />
                                        <div className="border-l border-white/35 pl-3.5 leading-tight">
                                            <h2 className="text-base sm:text-[18px] font-extrabold uppercase tracking-tight">
                                                PAYMENT TERMS
                                            </h2>
                                            <p className="text-xs sm:text-[13px] font-semibold text-[#E5EFE7]">
                                                Flexible &amp; Secure Payment Options
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-1.5 pr-1">
                                        <span className="h-10 w-2.5 -skew-x-[24deg] bg-[#D9A136]" />
                                        <span className="h-10 w-2 -skew-x-[24deg] bg-[#F4B41A]" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E5DEC9] bg-[#FAF6EE] px-2 py-4">
                                    {paymentTerms.map((term) => {
                                        const Icon = term.icon;
                                        return (
                                            <div
                                                key={term.label}
                                                className="group flex flex-col items-center justify-center px-3 py-3 text-center transition-colors duration-200 hover:bg-white"
                                            >
                                                <Icon
                                                    strokeWidth={2.2}
                                                    className="h-10 w-10 sm:h-11 sm:w-11 text-[#0E4D1B] transition-transform duration-200 group-hover:scale-110"
                                                />
                                                <p className="mt-2.5 text-xs sm:text-[13.5px] font-extrabold leading-[1.2] text-[#0E4D1B] whitespace-pre-line">
                                                    {term.label}
                                                </p>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* EXPORT DOCUMENTATION */}
                            <div className="overflow-hidden rounded-[20px] border border-[#EAE4D7] bg-white shadow-[0_6px_18px_rgba(16,42,23,0.06)] transition-all duration-300 hover:border-[#D9A136] hover:shadow-[0_12px_26px_rgba(143,61,25,0.12)]">
                                <div className="flex items-center justify-between bg-gradient-to-r from-[#4A1C12] via-[#8F3D19] to-[#9A4E1A] px-5 py-3 text-white">
                                    <div className="flex items-center gap-3.5">
                                        <ClipboardList className="h-7 w-7 sm:h-8 sm:w-8 shrink-0 text-[#F4B41A]" />
                                        <div className="border-l border-white/35 pl-3.5 leading-tight">
                                            <h2 className="text-base sm:text-[18px] font-extrabold uppercase tracking-tight">
                                                EXPORT DOCUMENTATION
                                            </h2>
                                            <p className="text-xs sm:text-[13px] font-semibold text-[#F5EFE0]">
                                                Complete Export Documentation Support
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-1.5 pr-1">
                                        <span className="h-10 w-2.5 -skew-x-[24deg] bg-[#D9A136]" />
                                        <span className="h-10 w-2 -skew-x-[24deg] bg-[#F4B41A]" />
                                    </div>
                                </div>

                                <div className="grid sm:grid-cols-2 gap-4 sm:gap-0 sm:divide-x sm:divide-[#E5DEC9] bg-[#FAF6EE] px-5 py-5 text-[13px] sm:text-[14.5px] font-extrabold leading-snug text-[#0E4D1B]">
                                    <ul className="space-y-3 sm:pr-5">
                                        {exportDocumentsCol1.map((doc) => (
                                            <li key={doc} className="flex items-start gap-3">
                                                <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[#0E4D1B]" />
                                                <span>{doc}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <ul className="space-y-3 sm:pl-6">
                                        {exportDocumentsCol2.map((doc) => (
                                            <li key={doc} className="flex items-start gap-3">
                                                <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[#8F3D19]" />
                                                <span>{doc}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* 12. WHY IMPORTERS CHOOSE INDUS DATES */}
            <section className="w-full bg-[#FBF9F5] py-8 sm:py-10">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <ScrollReveal>
                        <div className="rounded-[20px] border border-[#D9A136]/40 bg-gradient-to-r from-[#062C0F] via-[#0E4D1B] to-[#072E11] px-6 py-6 lg:px-9 lg:py-6 text-white shadow-[0_8px_20px_rgba(7,46,17,0.18)] transition-all duration-300 hover:shadow-[0_14px_30px_rgba(7,46,17,0.26)]">
                            <div className="grid items-center gap-6 lg:grid-cols-12">
                                <div className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-white/25 pb-4 lg:pb-0 lg:pr-6">
                                    <h2 className="text-xl sm:text-[22px] font-extrabold leading-[1.18] tracking-tight text-white">
                                        Why Importers Choose
                                        <span className="mt-1 block text-[26px] sm:text-[30px] font-black text-[#F5D227]">
                                            Indus Dates?
                                        </span>
                                    </h2>
                                </div>

                                <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-4 divide-y sm:divide-y-0 lg:divide-x divide-white/25">
                                    {whyChooseItems.map((item) => {
                                        const Icon = item.icon;
                                        return (
                                            <div
                                                key={item.label}
                                                className="group flex flex-col items-center justify-center px-3.5 py-3 text-center transition-transform duration-200 hover:-translate-y-1"
                                            >
                                                <Icon
                                                    strokeWidth={2.2}
                                                    className="h-8 w-8 sm:h-9 sm:w-9 text-[#F4B41A] transition-transform duration-200 group-hover:scale-110"
                                                />
                                                <span className="mt-2.5 text-[12px] sm:text-[13px] font-extrabold leading-[1.28] whitespace-pre-line text-white">
                                                    {item.label}
                                                </span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* 13. FINAL CTA – REQUEST A QUOTE */}
            <section className="w-full bg-[#FBF9F5] pb-12 pt-4 sm:pt-6">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <ScrollReveal delay={80}>
                        <div className="group relative overflow-hidden rounded-[20px] border border-[#EAE4D7] bg-[#4A1C12] text-white shadow-[0_8px_22px_rgba(45,20,13,0.18)]">
                            <Image
                                src="/cta-banner.jpg"
                                alt="Sunset cargo port cranes for Pakistani dates export"
                                fill
                                sizes="100vw"
                                className="object-cover object-right transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0"
                                style={{
                                    background:
                                        "linear-gradient(90deg, rgba(7,46,17,0.94) 0%, rgba(14,77,27,0.88) 38%, rgba(143,61,25,0.72) 66%, rgba(74,28,18,0.28) 100%)",
                                }}
                            />

                            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 px-6 py-7 sm:px-10 lg:py-8">
                                <div className="flex flex-col md:flex-row md:items-center gap-5 md:gap-7">
                                    <h2 className="shrink-0 text-xl sm:text-[24px] font-extrabold leading-[1.15] tracking-tight text-white">
                                        Looking to Import
                                        <span className="mt-1 block text-[25px] sm:text-[30px] font-black text-[#F5D227]">
                                            Premium Pakistani Dates?
                                        </span>
                                    </h2>
                                    <span className="hidden md:block h-16 w-px shrink-0 bg-white/35" />
                                    <p className="max-w-[420px] text-[13.5px] sm:text-[15px] font-semibold leading-[1.45] text-[#F5EFE0]">
                                        Partner with Indus Dates for export-grade quality, competitive
                                        wholesale pricing and dependable international supply solutions.
                                    </p>
                                </div>

                                <Link
                                    href="/contact-us#quote-form"
                                    className="group/btn inline-flex w-fit shrink-0 items-center gap-2.5 rounded-xl border border-[#FF6B74]/70 bg-gradient-to-r from-[#E11D2A] to-[#B9121D] px-7 py-3.5 text-base sm:text-[17px] font-extrabold text-white shadow-[0_4px_12px_rgba(0,0,0,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
                                >
                                    <span>Request a Quote</span>
                                    <ArrowRight
                                        className="h-5 w-5 transition-transform duration-200 group-hover/btn:translate-x-1"
                                        strokeWidth={2.5}
                                    />
                                </Link>
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </section>
        </main>
    );
}