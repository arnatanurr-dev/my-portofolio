import React, { Suspense } from "react";
import { DiscVaultClient } from "@/components/work/DiscVaultClient";
import { Footer } from "@/components/layout/Footer";

export const metadata = {
  title: "Works Archive — The Disc Vault",
  description:
    "Explore 40+ AI video productions, commercial TVCs, episodic series, product films, AI photography, and automated video pipelines by Arnata Nur Rasyid.",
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
