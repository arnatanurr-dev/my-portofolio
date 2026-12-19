import type { Metadata, Viewport } from "next";
import { Geist, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { Navbar } from "@/components/layout/Navbar";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://arnatanurrasyid.vercel.app";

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
      "Arnata Nur Rasyid — AI Creative Technologist & Generative Video Producer",
    template: "%s | Arnata Nur Rasyid",
  },
  description:
    "Interactive 3D Cinema Screening Room & AI Video Portfolio of Arnata Nur Rasyid. Commercial TVCs, AI Video Generation, Code-Driven Video, AI Commercial Photography, and Autonomous Video Pipelines.",
  keywords: [
    "Arnata Nur Rasyid",
    "AI Video Generation",
    "Code-Driven Video",
    "AI Creative Technologist",
    "Generative Video Producer",
    "Commercial AI TVC",
    "AI Photography Indonesia",
    "Portfolio 3D Cinema",
  ],
  authors: [{ name: "Arnata Nur Rasyid", url: SITE_URL }],
  creator: "Arnata Nur Rasyid",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title:
      "Arnata Nur Rasyid — AI Creative Technologist & Generative Video Producer",
    description:
      "Step inside the 3D Projection Booth, load an optical disc, and screen AI commercial films, episodic series, code-driven motion, and automated pipelines.",
    url: SITE_URL,
    siteName: "Arnata Nur Rasyid Portfolio",
    locale: "en_US",
    alternateLocale: ["id_ID"],
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Arnata Nur Rasyid — Interactive 3D Cinema & AI Video Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arnata Nur Rasyid — AI Creative Technologist & Video Producer",
    description:
      "Interactive 3D Cinema Screening Room showcasing AI Video Generation, Code-Driven Video, and Autonomous Pipelines.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Arnata Nur Rasyid",
  jobTitle: "AI Creative Technologist & Generative Video Producer",
  url: SITE_URL,
  email: "mailto:arnatanurr@gmail.com",
  image: `${SITE_URL}/images/portrait.jpg`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jakarta",
    addressCountry: "ID",
  },
  knowsAbout: [
    "AI Video Generation",
    "Code-Driven Video",
    "Commercial TVC Production",
    "AI Commercial Photography",
    "Autonomous Video Pipelines",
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <LanguageProvider>
          <Navbar />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
