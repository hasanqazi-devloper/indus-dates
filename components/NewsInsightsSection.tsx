"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Calendar, ArrowRight, Newspaper } from "lucide-react";

interface NewsArticle {
  slug: string;
  badge: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
}

const articles: NewsArticle[] = [
  {
    slug: "pakistan-dates-exports-strong-growth-global-markets",
    badge: "Export News",
    title: "Pakistan Dates Exports Show Strong Growth in Global Markets",
    excerpt:
      "Pakistan's date exports continue to rise, driven by higher demand for Aseel dates in the Middle East, Europe and North America.",
    date: "Dec 08, 2026",
    image: "/news-export-growth.jpg",
  },
  {
    slug: "aseel-dates-market-trends-demand-prices-opportunities-2027",
    badge: "Market Trends",
    title: "Aseel Dates Market Trends: Demand, Prices & Opportunities in 2027",
    excerpt:
      "A detailed look at Aseel dates market trends, global demand, pricing outlook and new opportunities for exporters in 2027.",
    date: "Dec 05, 2026",
    image: "/news-aseel-trends.jpg",
  },
  {
    slug: "global-dates-industry-update-trade-supply-growth-outlook",
    badge: "Trade Insights",
    title: "Global Dates Industry Update: Trade, Supply & Growth Outlook",
    excerpt:
      "Key developments in the global dates industry, including supply trends, import demand, and growth opportunities for Pakistan's dates exporters.",
    date: "Dec 01, 2026",
    image: "/news-global-trade.jpg",
  },
];

export default function NewsInsightsSection() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setMounted(true);
      return;
    }
    const raf = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section
      id="news-insights"
      className="w-full overflow-x-clip bg-[#FBF9F5] border-y border-[#EAE4D7] py-8 sm:py-11 font-sans"
    >
      <style jsx>{`
        @keyframes newsCardEnter {
          0% {
            opacity: 0;
            transform: translate3d(0, 16px, 0) scale(0.985);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }
        .news-card-anim {
          animation: newsCardEnter 0.52s cubic-bezier(0.22, 1, 0.36, 1) both;
          will-change: transform, opacity;
        }
        @media (prefers-reduced-motion: reduce) {
          .news-card-anim {
            opacity: 1 !important;
            transform: none !important;
            animation: none !important;
            will-change: auto;
          }
        }
      `}</style>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-[2px] w-10 sm:w-14 rounded-full bg-[#D9A136]" />
            <span className="text-[11px] sm:text-[12px] font-extrabold tracking-[0.18em] text-[#111814] uppercase">
              LATEST NEWS &amp; INSIGHTS
            </span>
            <span className="h-[2px] w-10 sm:w-14 rounded-full bg-[#D9A136]" />
          </div>

          <h2 className="mt-1 font-sans text-[28px] sm:text-[40px] font-extrabold tracking-[-0.025em] leading-[1.12]">
            <span className="text-[#0E4D1B]">
              Industry News, Market Trends &amp;{" "}
            </span>
            <span className="text-[#8F3D19]">Insights</span>
          </h2>

          <p className="mx-auto mt-1.5 max-w-2xl text-[12px] sm:text-[13.5px] font-medium text-[#2B352E]">
            Stay updated with the latest news, market trends, export insights and
            industry updates from the global dates sector.
          </p>
        </div>

        {/* 4-Card Grid: 3 Article Cards + 1 Dark Green CTA Card */}
        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {articles.map((article, idx) => {
            const hasImageError = !!failedImages[article.slug];

            return (
              <article
                key={article.slug}
                style={{
                  animationDelay: mounted ? `${idx * 75}ms` : "0ms",
                }}
                className="news-card-anim group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#EAE2D0] bg-[#FAF6EE] shadow-[0_4px_14px_rgba(16,42,23,0.04)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#D9A136] hover:bg-white hover:shadow-[0_14px_28px_rgba(16,42,23,0.11)] text-left"
              >
                {/* Top Gold Accent Line on Hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2.5px] origin-left scale-x-0 bg-gradient-to-r from-[#0E4D1B] via-[#D9A136] to-[#8F3D19] transition-transform duration-300 group-hover:scale-x-100"
                />

                <div>
                  {/* Top Image with Dark Green Category Pill */}
                  <div className="relative h-36 sm:h-40 w-full overflow-hidden bg-[#E7DFC8]">
                    {!hasImageError ? (
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                        loading="lazy"
                        decoding="async"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [article.slug]: true,
                          }))
                        }
                        className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[#EFE8D6] text-[#0E4D1B]/45">
                        <Newspaper className="h-9 w-9" strokeWidth={1.6} />
                      </div>
                    )}

                    {/* Subtle Gloss Sweep on Hover */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                    />

                    <span className="absolute top-2.5 left-2.5 z-10 inline-flex items-center rounded-full bg-[#0E4D1B]/95 px-2.5 py-1 text-[10px] font-bold text-white shadow-xs transition-colors duration-200 group-hover:bg-[#8F3D19]">
                      {article.badge}
                    </span>
                  </div>

                  {/* Title & Excerpt */}
                  <div className="p-3.5 pb-2">
                    <h3 className="text-[14px] sm:text-[15px] font-extrabold leading-[1.28] text-[#0E4D1B]">
                      <Link
                        href={`/blog/${article.slug}`}
                        className="transition-colors duration-200 hover:text-[#8F3D19] hover:underline"
                      >
                        {article.title}
                      </Link>
                    </h3>

                    <p className="mt-1.5 text-[11px] sm:text-[11.5px] font-medium leading-[1.42] text-[#2A342D]">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                {/* Bottom Date + Gold Divider + Read Article */}
                <div className="px-3.5 pb-3.5 pt-1">
                  <div className="flex items-center justify-between gap-2 border-t border-[#EFE8D8] pt-2.5 text-[11px]">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#1F2A23]">
                      <Calendar className="h-3.5 w-3.5 text-[#0E4D1B]" />
                      <span>{article.date}</span>
                    </span>

                    <span className="h-3.5 w-[1px] bg-[#DFC884]" />

                    <Link
                      href={`/blog/${article.slug}`}
                      className="group/link inline-flex items-center gap-1 font-extrabold text-[#111814] transition-colors duration-200 hover:text-[#0E4D1B]"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="h-3 w-3 text-[#8F3D19] transition-transform duration-200 group-hover/link:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}

          {/* 4th Card: Dark Green View More Card */}
          <div
            style={{
              background:
                "linear-gradient(160deg, #176A27 0%, #0B4717 55%, #073110 100%)",
              animationDelay: mounted ? "225ms" : "0ms",
            }}
            className="news-card-anim group/cta relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#1E7A30] px-5 py-7 text-center text-white shadow-[0_6px_18px_rgba(11,71,23,0.22)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#F2C94C]/70 hover:shadow-[0_14px_30px_rgba(11,71,23,0.32)]"
          >
            {/* Subtle Gloss Sweep on Hover */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 ease-out group-hover/cta:translate-x-full"
            />

            <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-xl border border-[#F2C94C]/60 bg-white/10 text-[#F2C94C] transition-transform duration-300 group-hover/cta:scale-110">
              <Newspaper className="h-6 w-6" strokeWidth={1.85} />
            </div>

            <h3 className="relative z-10 mt-3.5 text-[18px] sm:text-[20px] font-extrabold leading-[1.2] text-white">
              View More
              <br />
              News &amp; Insights
            </h3>

            <p className="relative z-10 mt-2 max-w-[220px] text-[11px] sm:text-[11.5px] leading-[1.45] text-[#E3EFE6]">
              Explore more articles, market reports and export updates on the
              global dates industry.
            </p>

            <Link
              href="/blog"
              className="group/btn relative z-10 mt-4 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#F4B41A] to-[#E09A10] px-4 py-2 text-[11.5px] font-extrabold text-[#111814] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-md active:scale-[0.98]"
            >
              <span>View All Articles</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}