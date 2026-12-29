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
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.indusdates.com"),
  title: {
    default: "INDUS DATES | Pakistani Aseel Dates Exporter",
    template: "%s | INDUS DATES",
  },
  description:
    "Indus Dates (JAK Gateway Pvt. Ltd.) exports Khairpur Aseel, Saudi & Irani dates, Chuhara, and bulk date paste, powder & syrup worldwide.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/fav.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "INDUS DATES | Pakistani Aseel Dates Exporter",
    description:
      "Bulk export Khairpur Aseel, Saudi & Irani dates, and OEM private label packaging from Pakistan.",
    url: "https://www.indusdates.com",
    siteName: "INDUS DATES",
    locale: "en_US",
    type: "website",
    images: [{ url: "/hero1.jpeg", alt: "Indus Dates export supply" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "INDUS DATES | Pakistani Aseel Dates Exporter",
    description:
      "Bulk export Khairpur Aseel, Saudi & Irani dates, and OEM private label packaging from Pakistan.",
    images: ["/hero1.jpeg"],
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
    logo: "https://www.indusdates.com/logo.png",
    email: "inquiry@indusdates.com",
    telephone: "+92-300-1276620",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Khairpur / Karachi",
      addressCountry: "PK",
    },
  };

  return (
    <html lang="en" className={`${plusJakarta.variable} scroll-smooth`}>
      <head>
        <link rel="preload" as="image" href="/hero1.jpeg" />
      </head>
      <body
        className="font-sans bg-[#FBF9F5] text-[#1A241E] antialiased min-h-screen flex flex-col justify-between overflow-x-clip selection:bg-[#114E1D] selection:text-white"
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
        <main className="flex-grow w-full relative z-10 flex flex-col items-stretch justify-start">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}