import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Profil & CV Produser Video AI Jakarta",
  description:
    "Profil, pengalaman kerja, latar belakang Informatika, dan kapabilitas produksi video AI, motion graphic berbasis kode, serta otomatisasi konten Arnata Nur Rasyid di Jakarta, Indonesia.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
