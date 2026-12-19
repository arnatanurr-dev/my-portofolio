import type { Metadata, Viewport } from "next";
import { Geist, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { Navbar } from "@/components/layout/Navbar";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://arnata.web.id";

const instrumentSerif = Instrument_Serif({
  weight: ["400"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b0b0e",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Arnata Nur Rasyid | Jasa Video AI, Motion Kode & Otomatisasi Konten — Jakarta",
    template: "%s | Arnata Nur Rasyid",
  },
  description:
    "Portfolio Arnata Nur Rasyid di Jakarta: jasa pembuatan video AI komersial (TVC, iklan produk, reels), video berbasis kode (motion graphic, serial, explainer), sistem otomatisasi video harian, dan foto prewedding/studio AI mulai Rp 100rb.",
  keywords: [
    "Arnata Nur Rasyid",
    "jasa video AI Indonesia",
    "jasa pembuatan video AI Jakarta",
    "jasa iklan video AI",
    "AI video producer Indonesia",
    "AI commercial video Jakarta",
    "AI Video Generation",
    "Code-Driven Video",
    "jasa motion graphic berbasis kode",
    "sistem otomatisasi konten video",
    "jasa foto prewedding AI",
    "AI commercial photography Indonesia",
  ],
  authors: [{ name: "Arnata Nur Rasyid", url: SITE_URL }],
  creator: "Arnata Nur Rasyid",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title:
      "Arnata Nur Rasyid | Jasa Video AI, Motion Kode & Otomatisasi Konten",
    description:
      "40+ karya video komersial AI, motion graphic berbasis kode, sistem produksi video harian otomatis (9 video/hari), dan foto studio AI dari Jakarta, Indonesia. Paket mulai Rp 100rb.",
    url: SITE_URL,
    siteName: "Arnata Nur Rasyid",
    locale: "id_ID",
    alternateLocale: ["en_US"],
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Arnata Nur Rasyid — AI Video Production & Creative Technology Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arnata Nur Rasyid | AI Video Producer & Creative Technologist",
    description:
      "Commercial AI video production, code-driven motion graphics, automated daily video pipelines, and AI studio photography based in Jakarta, Indonesia.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },
};

const structuredDataGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Arnata Nur Rasyid",
      description:
        "Portfolio and service directory for AI Video Generation, Code-Driven Video, AI Automation Systems, and AI Commercial Photography by Arnata Nur Rasyid in Jakarta, Indonesia.",
      inLanguage: ["id-ID", "en-US"],
      dateModified: "2026-12-20",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Arnata Nur Rasyid",
      jobTitle: "AI Video Producer & Creative Technologist",
      url: SITE_URL,
      email: "mailto:arnatanurr@gmail.com",
      telephone: "+62-813-2207-8506",
      image: `${SITE_URL}/images/portrait.jpg`,
      sameAs: [
        "https://github.com/arnatanurr-dev",
        "https://drive.google.com/drive/folders/19yhGXnTHH8mN7nYX97GrW-FJWR-NO6nd",
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Jakarta",
        addressCountry: "ID",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Universitas Bina Sarana Informatika",
      },
      knowsLanguage: ["id", "en"],
      knowsAbout: [
        "AI Video Generation",
        "Commercial TVC Video Production",
        "Code-Driven Video and Motion Graphics",
        "Automated Daily Video Production Pipelines",
        "AI Commercial and Prewedding Photography",
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#service`,
      name: "Arnata Nur Rasyid — AI Video & Creative Technology Studio",
      url: SITE_URL,
      image: `${SITE_URL}/og-image.jpg`,
      telephone: "+62-813-2207-8506",
      email: "arnatanurr@gmail.com",
      priceRange: "Rp 100.000 - Rp 5.000.000+",
      areaServed: ["Indonesia", "Worldwide"],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Jakarta",
        addressCountry: "ID",
      },
      founder: { "@id": `${SITE_URL}/#person` },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "AI Video & Automation Production Packages",
        itemListElement: [
          {
            "@type": "Offer",
            name: "Starter Package (1 Vertical Video 15-30s)",
            price: "100000",
            priceCurrency: "IDR",
            description:
              "1 vertical TikTok or Reels video (15-30s) via AI Video Generation or Code-Driven Motion with voiceover, subtitles, BGM, 1x revision, 1-2 day delivery, and production handoff folder.",
          },
          {
            "@type": "Offer",
            name: "Creator Package (3 Vertical Videos or 1 Horizontal Video)",
            price: "350000",
            priceCurrency: "IDR",
            description:
              "3 vertical videos (15-30s) or 1 horizontal video (up to 1 minute) with scriptwriting, AI voiceover, dynamic captions, 2x revisions, 3-day delivery, and complete production folder.",
          },
          {
            "@type": "Offer",
            name: "Business Package (5 Vertical Videos or 2 Horizontal Videos)",
            price: "850000",
            priceCurrency: "IDR",
            description:
              "5 vertical videos (15-30s) or 2 horizontal videos (up to 2 minutes) with AI avatar presenter support, commercial ad copywriting, 3x revisions, 5-7 day delivery, and full source folder.",
          },
          {
            "@type": "Offer",
            name: "Custom Commercial TVC, Code-Driven Motion & Automated Video Pipeline",
            price: "1500000",
            priceCurrency: "IDR",
            description:
              "Custom commercial TVCs, episodic series, code-driven motion suites, or automated multi-brand daily video rendering and posting systems under NDA.",
          },
        ],
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${geistSans.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="cinema-grain min-h-dvh bg-[#0b0b0e] text-[#f4f2ed] antialiased selection:bg-[#c8a46b] selection:text-[#0b0b0e]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded focus:bg-[#c8a46b] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[#0b0b0e] focus:shadow-lg"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredDataGraph),
          }}
        />
        <LanguageProvider>
          <Navbar />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
