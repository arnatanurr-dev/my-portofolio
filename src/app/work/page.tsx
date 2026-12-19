import React, { Suspense } from "react";
import { DiscVaultClient } from "@/components/work/DiscVaultClient";
import { Footer } from "@/components/layout/Footer";

export const metadata = {
  title: "Arsip Karya Video AI, Motion Kode & Otomatisasi",
  description:
    "Lihat 19 koleksi karya nyata Arnata Nur Rasyid: iklan TVC AI (Megan Water, Jakqua, BlokMeong), motion graphic berbasis kode (Maubayar, Mauco, TokoUSD), serial Lantai 7 & Pulau X, sistem otomatisasi konten video, dan foto prewedding/studio AI.",
  alternates: {
    canonical: "/work",
  },
};

export default function WorkPage() {
  return (
    <main id="main-content" className="min-h-dvh bg-[#0b0b0e]">
      <Suspense
        fallback={
          <div className="flex min-h-dvh items-center justify-center bg-[#0b0b0e] font-mono text-xs tracking-[0.12em] uppercase text-[#9a9892]">
            Opening Disc Vault…
          </div>
        }
      >
        <DiscVaultClient />
      </Suspense>
      <Footer />
    </main>
  );
}
