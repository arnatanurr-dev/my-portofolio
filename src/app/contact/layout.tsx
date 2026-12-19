import type { Metadata } from "next";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://arnata.web.id";

export const metadata: Metadata = {
  title: "Kontak & Pemesanan Jasa Video AI",
  description:
    "Pesan jasa pembuatan video AI, iklan produk, motion graphic berbasis kode, foto studio AI, atau sistem otomatisasi konten harian dengan Arnata Nur Rasyid (mulai Rp 100rb). Kirim brief langsung via WhatsApp atau Email.",
  alternates: {
    canonical: "/contact",
  },
};

const contactPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  url: `${SITE_URL}/contact`,
  dateModified: "2026-12-20",
  name: "Contact & Project Brief — Arnata Nur Rasyid",
  mainEntity: {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: "Arnata Nur Rasyid",
    email: "mailto:arnatanurr@gmail.com",
    telephone: "+62-813-2207-8506",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: "+62-813-2207-8506",
      email: "arnatanurr@gmail.com",
      availableLanguage: ["Indonesian", "English"],
      areaServed: ["ID", "Worldwide"],
    },
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageJsonLd) }}
      />
      {children}
    </>
  );
}
