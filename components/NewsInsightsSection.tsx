"use client";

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
  return (
    <section
      id="news-insights"
      className="w-full overflow-x-hidden bg-[#FBF9F5] border-y border-[#EAE4D7] py-8 sm:py-11 font-sans"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header Matching Reference */}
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
          {articles.map((article) => (
            <article
              key={article.slug}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#EAE2D0] bg-[#FAF6EE] shadow-[0_4px_14px_rgba(16,42,23,0.04)] transition hover:border-[#0E4D1B]/35 text-left"
            >
              <div>
                {/* Top Image with Dark Green Category Pill */}
                <div className="relative h-36 sm:h-40 w-full overflow-hidden bg-[#E7DFC8]">
                  <img
                    src={article.image}
                    alt={article.title}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />

                  <span className="absolute top-2.5 left-2.5 inline-flex items-center rounded-full bg-[#0E4D1B]/95 px-2.5 py-1 text-[10px] font-bold text-white shadow-xs">
                    {article.badge}
                  </span>
                </div>

                {/* Title & Excerpt */}
                <div className="p-3.5 pb-2">
                  <h3 className="text-[14px] sm:text-[15px] font-extrabold leading-[1.28] text-[#0E4D1B]">
                    <Link
                      href={`/blog/${article.slug}`}
                      className="hover:underline"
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
                    className="inline-flex items-center gap-1 font-extrabold text-[#111814] transition hover:text-[#0E4D1B]"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}

          {/* 4th Card: Dark Green View More Card Matching Reference */}
          <div
            style={{
              background:
                "linear-gradient(160deg, #176A27 0%, #0B4717 55%, #073110 100%)",
            }}
            className="flex flex-col items-center justify-center rounded-2xl border border-[#1E7A30] px-5 py-7 text-center text-white shadow-[0_6px_18px_rgba(11,71,23,0.22)]"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#F2C94C]/60 bg-white/10 text-[#F2C94C]">
              <Newspaper className="h-6 w-6" strokeWidth={1.85} />
            </div>

            <h3 className="mt-3.5 text-[18px] sm:text-[20px] font-extrabold leading-[1.2] text-white">
              View More
              <br />
              News &amp; Insights
            </h3>

            <p className="mt-2 max-w-[220px] text-[11px] sm:text-[11.5px] leading-[1.45] text-[#E3EFE6]">
              Explore more articles, market reports and export updates on the
              global dates industry.
            </p>

            <Link
              href="/blog"
              className="group mt-4 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#F4B41A] to-[#E09A10] px-4 py-2 text-[11.5px] font-extrabold text-[#111814] shadow-sm transition hover:brightness-105"
            >
              <span>View All Articles</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}