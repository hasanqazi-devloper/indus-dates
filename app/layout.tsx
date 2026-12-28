import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SiteLoader from "@/components/loading";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.indusdates.com"),
  title: {
    default:
      "INDUS DATES | Premium Pakistani Aseel Dates & Export Ingredients",
    template: "%s | INDUS DATES — JAK Gateway (Pvt.) Ltd.",
  },
  description:
    "Indus Dates, a brand of JAK Gateway (Pvt.) Ltd., exports premium Pakistani Aseel dates from Khairpur alongside Saudi, Irani, dried Chuhara, and industrial date paste, diced, powder & syrup worldwide.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/fav.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "INDUS DATES | Premium By Nature — Global B2B Date Exporter",
    description:
      "Bulk export supply, OEM & private label packaging, and HACCP/ISO/Halal/FDA certified dates from Khairpur & Karachi, Pakistan.",
    url: "https://www.indusdates.com",
    siteName: "INDUS DATES",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "INDUS DATES | Bulk Wholesale & Private Label Dates Export",
    description:
      "Farm-direct Khairpur Aseel dates, Saudi & Irani cultivars, Dried Chuhara, and industrial date ingredients for global importers.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Indus Dates — A Brand of JAK Gateway (Pvt.) Ltd.",
    url: "https://www.indusdates.com",
    email: "enquiry@indusdates.com",
    telephone: "+92-300-1276620",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Khairpur / Karachi",
      addressCountry: "PK",
    },
  };

  return (
    <html lang="en" className={`${plusJakarta.variable} scroll-smooth`}>
      <body
        className={`${plusJakarta.className} font-sans bg-[#FBF9F5] text-[#1A241E] antialiased min-h-screen flex flex-col justify-between overflow-x-hidden selection:bg-[#114E1D] selection:text-white`}
        suppressHydrationWarning={true}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <SiteLoader />
        <Navbar />
        <main className="flex-grow w-full relative z-10 flex flex-col items-center justify-start">
          <div className="w-full mx-auto flex flex-col items-stretch justify-start">
            {children}
          </div>
        </main>
        <Footer />
      </body>
    </html>
  );
}