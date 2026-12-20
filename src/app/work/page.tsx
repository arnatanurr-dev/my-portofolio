import React from "react";
import { DiscVaultClient } from "@/components/work/DiscVaultClient";
import { Footer } from "@/components/layout/Footer";
import { PROJECTS, getDriveOpenUrl } from "@/data/projects";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://arnata.web.id";

export const metadata = {
  title: "Arsip Karya Video AI, Motion Kode & Aplikasi Web/Mobile",
  description:
    `Lihat ${PROJECTS.length} karya video AI, iklan TVC, motion graphic berbasis kode, serial Lantai 7 & Pulau X, otomatisasi konten, foto studio AI, serta demo aplikasi Web & Mobile (Next.js, React, Flutter) Arnata.`,
  alternates: {
    canonical: "/work",
  },
};

const workArchiveJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${SITE_URL}/work#collection`,
  url: `${SITE_URL}/work`,
  name: "Works Archive — Arnata Nur Rasyid",
  description:
    `${PROJECTS.length} archived AI Video Generation, Code-Driven Video, AI Automation, AI Commercial Photography, and Web & Mobile App Demo productions by Arnata Nur Rasyid.`,
  dateModified: "2026-12-20",
  author: {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: "Arnata Nur Rasyid",
  },
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: PROJECTS.length,
    itemListElement: PROJECTS.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "VideoObject",
        name: project.title,
        description: project.synopsis.en,
        thumbnailUrl: `${SITE_URL}${project.thumbnail}`,
        contentUrl: project.localVideo
          ? `${SITE_URL}${project.localVideo}`
          : getDriveOpenUrl(project),
        uploadDate: "2026-12-19",
        genre: project.trackLabel.en,
        creator: {
          "@type": "Person",
          name: "Arnata Nur Rasyid",
        },
      },
    })),
  },
};

export default function WorkPage() {
  return (
    <main id="main-content" className="min-h-dvh bg-[#0b0b0e]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(workArchiveJsonLd) }}
      />
      <DiscVaultClient />
      <Footer />
    </main>
  );
}
