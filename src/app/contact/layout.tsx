import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kontak & Pemesanan Jasa Video AI",
  description:
    "Pesan jasa pembuatan video AI, iklan produk, motion graphic berbasis kode, foto studio AI, atau sistem otomatisasi konten harian dengan Arnata Nur Rasyid (mulai Rp 100rb). Kirim brief langsung via WhatsApp atau Email.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
