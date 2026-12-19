import type { Metadata } from "next";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://arnata.web.id";

export const metadata: Metadata = {
  title: "Profil & CV Produser Video AI Jakarta",
  description:
    "Profil, pengalaman kerja, latar belakang Informatika, dan kapabilitas produksi video AI, motion graphic berbasis kode, serta otomatisasi konten Arnata Nur Rasyid di Jakarta, Indonesia.",
  alternates: {
    canonical: "/about",
  },
};

const profilePageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${SITE_URL}/about`,
  dateModified: "2026-12-20",
  mainEntity: {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: "Arnata Nur Rasyid",
    jobTitle: "AI Video Producer & Creative Technologist",
    image: `${SITE_URL}/images/portrait.jpg`,
    email: "mailto:arnatanurr@gmail.com",
    telephone: "+62-813-2207-8506",
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Universitas Bina Sarana Informatika",
    },
    worksFor: {
      "@type": "Organization",
      name: "Arnata Nur Rasyid Studio",
    },
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageJsonLd) }}
      />
      {children}
    </>
  );
}
