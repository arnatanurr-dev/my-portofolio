"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus, X } from "lucide-react";
import { CinemaExperience } from "@/components/cinema3d/CinemaExperience";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/context/LanguageContext";
import {
  FAQ_ITEMS,
  IMPACT_METRICS,
  PROCESS_STEPS,
  PRODUCTION_PACKAGES,
  SERVICE_PILLARS,
} from "@/data/services";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.question.en,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer.en,
    },
  })),
};

export default function HomePage() {
  const { locale, t } = useLanguage();
  const [openFaq, setOpenFaq] = useState<string>("01");

  return (
    <main id="main-content" className="min-h-dvh bg-[#0b0b0e]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {/* 1. FULL-VIEWPORT REAL-TIME 3D PRIVATE CINEMA AUDITORIUM + STATUS STRIP */}
      <CinemaExperience />

      {/* 2. IMPACT METRICS STRIP (Clean 2x2 architectural grid on mobile/tablet -> 4 cols on desktop) */}
      <section className="border-b border-white/[0.08] bg-[#0b0b0e]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 px-5 sm:px-8 lg:grid-cols-4 lg:divide-x lg:divide-white/[0.08]">
          {IMPACT_METRICS.map((metric, idx) => (
            <div
              key={metric.value}
              className={`border-b border-white/[0.08] py-7 pr-4 sm:py-10 lg:border-b-0 lg:px-6 lg:first:pl-0 lg:last:pr-0 ${
                idx % 2 === 1 ? "border-l border-white/[0.08] pl-4 sm:pl-6 lg:border-l" : ""
              } ${idx >= 2 ? "border-b-0" : ""}`}
            >
              <div className="font-serif text-4xl tracking-[-0.02em] text-[#f4f2ed] sm:text-6xl">
                {metric.value}
              </div>
              <div className="mt-2.5 text-[13.5px] font-medium text-[#f4f2ed] sm:mt-3 sm:text-[14.5px]">
                {metric.label[locale]}
              </div>
              <div className="mt-1 text-[12px] leading-snug text-[#9a9892] sm:text-[13px]">
                {metric.sublabel[locale]}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. PRODUCTION CAPABILITIES — TWO DISTINCT VIDEO TRACKS (VIDEO GEN vs CODE-DRIVEN VIDEO) */}
      <section className="mx-auto max-w-[1440px] border-b border-white/[0.08] px-5 py-20 sm:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left 5 Cols */}
          <div className="lg:col-span-5">
            <div className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-[#c8a46b]">
              {t(
                "FOUR PRODUCTION TRACKS · SERVICES",
                "EMPAT JALUR PRODUKSI · LAYANAN"
              )}
            </div>
            <h2 className="mt-3 font-serif text-4xl leading-[1.06] text-[#f4f2ed] sm:text-5xl">
              {t("Production Services", "Layanan Produksi & Aplikasi")}
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#9a9892]">
              {t(
                "I handle four tracks: AI Video Generation for realistic commercials and short films, Code-Driven Video for crisp motion graphics and explainers, AI Automation for daily multi-brand publishing, and Web & Mobile App Development with Next.js, React, Flutter, and Supabase.",
                "Saya menangani empat jalur layanan: AI Video Generation untuk iklan realistis dan film pendek, Code-Driven Video untuk motion graphic dan explainer tajam, AI Automation untuk produksi video harian otomatis, serta Pengembangan Aplikasi Web & Mobile dengan Next.js, React, Flutter, dan Supabase."
              )}
            </p>
            <div className="mt-8 flex flex-col gap-3">
              <Link
                href="/work?track=generative"
                className="inline-flex w-fit items-center gap-2 font-mono text-[11px] tracking-[0.1em] uppercase text-[#c8a46b] transition-opacity hover:opacity-80"
              >
                <span>
                  {t(
                    "Browse Track A · AI Video Generation",
                    "Lihat Jalur A · AI Video Generation"
                  )}
                </span>
                <ArrowRight size={14} />
              </Link>
              <Link
                href="/work?track=code"
                className="inline-flex w-fit items-center gap-2 font-mono text-[11px] tracking-[0.1em] uppercase text-[#d1c5b5] transition-colors hover:text-[#c8a46b]"
              >
                <span>
                  {t(
                    "Browse Track B · Code-Driven Video",
                    "Lihat Jalur B · Video Berbasis Kode"
                  )}
                </span>
                <ArrowRight size={14} />
              </Link>
              <Link
                href="/work?track=automation"
                className="inline-flex w-fit items-center gap-2 font-mono text-[11px] tracking-[0.1em] uppercase text-[#d1c5b5] transition-colors hover:text-[#c8a46b]"
              >
                <span>
                  {t(
                    "Browse AI Automation Documentation",
                    "Lihat Dokumentasi Otomatisasi AI"
                  )}
                </span>
                <ArrowRight size={14} />
              </Link>
              <Link
                href="/work?track=webapp"
                className="inline-flex w-fit items-center gap-2 font-mono text-[11px] tracking-[0.1em] uppercase text-[#d1c5b5] transition-colors hover:text-[#c8a46b]"
              >
                <span>
                  {t(
                    "Browse Web & Mobile App Demos",
                    "Lihat Demo Aplikasi Web & Mobile"
                  )}
                </span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {/* Right 7 Cols */}
          <div className="divide-y divide-white/[0.08] border-b border-white/[0.08] lg:col-span-7">
            {SERVICE_PILLARS.map((svc) => (
              <div key={svc.number} className="py-8 first:pt-0">
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-[11px] tracking-[0.1em] text-[#c8a46b]">
                    {svc.number}
                  </span>
                  <div className="flex-1">
                    <div className="inline-block rounded border border-[#c8a46b]/40 bg-[#141418] px-2.5 py-0.5 font-mono text-[9.5px] tracking-[0.12em] uppercase text-[#c8a46b]">
                      {svc.trackBadge[locale]}
                    </div>
                    <h3 className="mt-2.5 font-serif text-3xl text-[#f4f2ed]">
                      {svc.title[locale]}
                    </h3>
                    <p className="mt-2.5 max-w-xl text-[14.5px] leading-relaxed text-[#9a9892]">
                      {svc.description[locale]}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[10.5px] text-[#9a9892]">
                        {t("Deliverables:", "Output:")}
                      </span>
                      {svc.deliverables.map((tag) => (
                        <span
                          key={tag}
                          className="rounded border border-white/[0.1] bg-[#141418] px-2.5 py-1 font-mono text-[10.5px] text-[#d1c5b5]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {svc.ndaNote && (
                      <p className="mt-3 font-mono text-[10.5px] text-[#c8a46b]/85">
                        {svc.ndaNote[locale]}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scannable Track Comparison Table (GEO / AI-Search Citability Structure) */}
        <div className="mt-14 overflow-x-auto border border-white/[0.08] bg-[#101014]">
          <table className="w-full min-w-[620px] border-collapse text-left text-[13px]">
            <caption className="sr-only">
              {t(
                "Comparison of AI Video Generation, Code-Driven Video, AI Automation, and AI Commercial Photography tracks by Arnata Nur Rasyid",
                "Perbandingan jalur AI Video Generation, Code-Driven Video, AI Automation, dan Foto Komersial AI oleh Arnata Nur Rasyid"
              )}
            </caption>
            <thead>
              <tr className="border-b border-white/[0.08] bg-[#141418] font-mono text-[10px] tracking-[0.12em] uppercase text-[#c8a46b]">
                <th scope="col" className="px-5 py-3.5 font-medium">
                  {t("Production Track", "Jalur Produksi")}
                </th>
                <th scope="col" className="px-5 py-3.5 font-medium">
                  {t("Best Use Cases", "Paling Cocok Untuk")}
                </th>
                <th scope="col" className="px-5 py-3.5 font-medium">
                  {t("Turnaround", "Estimasi Waktu")}
                </th>
                <th scope="col" className="px-5 py-3.5 font-medium">
                  {t("Starting Rate", "Mulai Dari")}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.08] text-[#d1c5b5]">
              <tr>
                <th scope="row" className="px-5 py-3.5 font-medium text-[#f4f2ed]">
                  AI Video Generation
                </th>
                <td className="px-5 py-3.5 text-[#9a9892]">
                  {t(
                    "Commercial TVCs, product macro ads, AI short films, character dramas",
                    "Iklan TVC komersial, iklan produk, film pendek AI, drama karakter"
                  )}
                </td>
                <td className="px-5 py-3.5 font-mono text-[11.5px]">
                  {t("1-7 Days", "1-7 Hari")}
                </td>
                <td className="px-5 py-3.5 font-mono text-[11.5px] text-[#c8a46b]">
                  Rp 100rb
                </td>
              </tr>
              <tr>
                <th scope="row" className="px-5 py-3.5 font-medium text-[#f4f2ed]">
                  Code-Driven Video
                </th>
                <td className="px-5 py-3.5 text-[#9a9892]">
                  {t(
                    "Brand motion graphics, UI animations, explainers, serialized vertical series",
                    "Motion graphic brand, animasi UI, video explainer, serial vertikal"
                  )}
                </td>
                <td className="px-5 py-3.5 font-mono text-[11.5px]">
                  {t("1-7 Days", "1-7 Hari")}
                </td>
                <td className="px-5 py-3.5 font-mono text-[11.5px] text-[#c8a46b]">
                  Rp 100rb
                </td>
              </tr>
              <tr>
                <th scope="row" className="px-5 py-3.5 font-medium text-[#f4f2ed]">
                  AI Automation
                </th>
                <td className="px-5 py-3.5 text-[#9a9892]">
                  {t(
                    "Daily multi-brand video rendering and scheduled multi-platform posting (up to 9 videos/day)",
                    "Render video harian multi-brand dan posting otomatis terjadwal (hingga 9 video/hari)"
                  )}
                </td>
                <td className="px-5 py-3.5 font-mono text-[11.5px]">
                  {t("Custom Milestone", "Milestone Kustom")}
                </td>
                <td className="px-5 py-3.5 font-mono text-[11.5px] text-[#c8a46b]">
                  {t("Custom Quote", "Harga Kustom")}
                </td>
              </tr>
              <tr>
                <th scope="row" className="px-5 py-3.5 font-medium text-[#f4f2ed]">
                  {t("AI Commercial Photo", "Foto Komersial AI")}
                </th>
                <td className="px-5 py-3.5 text-[#9a9892]">
                  {t(
                    "Prewedding portraits, editorial studio photos with face preservation (9 clients delivered)",
                    "Foto prewedding dan potret studio dengan wajah asli terjaga (9 klien selesai)"
                  )}
                </td>
                <td className="px-5 py-3.5 font-mono text-[11.5px]">
                  {t("1-3 Days", "1-3 Hari")}
                </td>
                <td className="px-5 py-3.5 font-mono text-[11.5px] text-[#c8a46b]">
                  {t("On Request", "Sesuai Paket")}
                </td>
              </tr>
              <tr>
                <th scope="row" className="px-5 py-3.5 font-medium text-[#f4f2ed]">
                  {t("Web & Mobile Apps", "Aplikasi Web & Mobile")}
                </th>
                <td className="px-5 py-3.5 text-[#9a9892]">
                  {t(
                    "Internal Ops & CRM (Studio OS), Next.js/React admin dashboards, 3-portal HRIS, and Flutter + Supabase mobile apps (7 projects · 8 builds)",
                    "OS Internal & CRM (Studio OS), dashboard admin Next.js/React, HRIS 3 portal, dan aplikasi mobile Flutter + Supabase (7 proyek · 8 aplikasi)"
                  )}
                </td>
                <td className="px-5 py-3.5 font-mono text-[11.5px]">
                  {t("Custom Milestone", "Milestone Kustom")}
                </td>
                <td className="px-5 py-3.5 font-mono text-[11.5px] text-[#c8a46b]">
                  {t("Custom Quote", "Harga Kustom")}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. PRODUCTION PACKAGES & RATE SHEET (Approved Stitch Dark Cinema Layout) */}
      <section className="mx-auto max-w-[1440px] border-b border-white/[0.08] px-5 py-20 sm:px-8 lg:py-24">
        <div className="flex flex-col items-start justify-between gap-4 pb-12 md:flex-row md:items-end">
          <div>
            <div className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-[#c8a46b]">
              {t(
                "STARTING PACKAGES · TRANSPARENT RATES",
                "PAKET PRODUKSI · HARGA TRANSPARAN"
              )}
            </div>
            <h2 className="mt-2 font-serif text-4xl text-[#f4f2ed] sm:text-5xl">
              {t("Production Packages", "Paket Produksi")}
            </h2>
          </div>
          <p className="max-w-md text-[14px] leading-relaxed text-[#9a9892]">
            {t(
              "Transparent rates from single 15-30s vertical reels (1-2 days) to multi-video creator batches, commercial TVCs, and custom daily video automation.",
              "Harga transparan mulai dari 1 reel vertikal 15-30 detik (1-2 hari) hingga paket kreator, iklan TVC komersial, dan sistem otomatisasi konten harian."
            )}
          </p>
        </div>

        {/* 3 Hairline-Divided Studio Rate Columns */}
        <div className="grid grid-cols-1 divide-y divide-white/[0.08] border border-white/[0.08] bg-[#101014] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {PRODUCTION_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`relative flex flex-col justify-between p-7 sm:p-8 ${
                pkg.popular
                  ? "border-t-2 border-t-[#c8a46b] bg-[#141418]"
                  : ""
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10.5px] tracking-[0.12em] uppercase text-[#9a9892]">
                    {pkg.number} {pkg.id}
                  </span>
                  {pkg.popular ? (
                    <span className="rounded border border-[#c8a46b]/50 px-2 py-0.5 font-mono text-[9.5px] tracking-[0.12em] uppercase text-[#c8a46b]">
                      {t("POPULAR", "POPULER")}
                    </span>
                  ) : (
                    <span className="font-mono text-[9.5px] tracking-[0.08em] uppercase text-[#9a9892]">
                      {pkg.trackSupport[locale]}
                    </span>
                  )}
                </div>

                <h3 className="mt-5 font-serif text-3xl text-[#f4f2ed]">
                  {pkg.name[locale]}
                </h3>

                <div className="mt-2 flex items-baseline gap-2.5">
                  <span
                    className={`font-serif text-5xl tracking-[-0.02em] ${
                      pkg.popular ? "text-[#c8a46b]" : "text-[#f4f2ed]"
                    }`}
                  >
                    {pkg.price}
                  </span>
                  <span className="font-mono text-[9.5px] tracking-[0.12em] uppercase text-[#9a9892]">
                    {pkg.startingLabel[locale]}
                  </span>
                </div>

                <div className="mt-4 inline-flex items-center gap-2 rounded border border-white/[0.1] bg-[#0b0b0e] px-3 py-1.5 font-mono text-[10px] tracking-[0.08em] uppercase text-[#d1c5b5]">
                  <span>{pkg.turnaround[locale]}</span>
                  <span className="text-white/25">·</span>
                  <span>{pkg.revisions[locale]}</span>
                </div>

                <ul className="mt-6 space-y-3 border-t border-white/[0.08] pt-6 text-[13.5px] leading-relaxed text-[#d1c5b5]">
                  {pkg.features[locale].map((feat) => (
                    <li key={feat} className="flex items-start gap-3">
                      <span className="mt-2 h-[1px] w-2.5 shrink-0 bg-[#c8a46b]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-2">
                <Link
                  href={`/contact?package=${pkg.id}`}
                  className={`inline-flex w-full items-center justify-center gap-2 rounded px-4 py-3 font-mono text-[11px] tracking-[0.08em] uppercase transition-all active:translate-y-[1px] ${
                    pkg.popular
                      ? "bg-[#c8a46b] font-semibold text-[#0b0b0e] hover:opacity-90"
                      : "border border-white/[0.14] bg-[#0b0b0e] text-[#f4f2ed] hover:border-[#c8a46b] hover:text-[#c8a46b]"
                  }`}
                >
                  <span>{pkg.cta[locale]}</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Full-Width Custom Systems Bottom Band: Video Gen, Automation, and Web & Mobile Apps */}
        <div className="mt-6 grid grid-cols-1 divide-y divide-white/[0.08] border border-white/[0.08] bg-[#141418] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {/* Track A Custom */}
          <div className="flex flex-col justify-between gap-6 p-7 sm:p-8">
            <div>
              <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#c8a46b]">
                04A ·{" "}
                {t(
                  "CUSTOM AI VIDEO GENERATION",
                  "CUSTOM AI VIDEO GENERATION"
                )}
              </div>
              <h3 className="mt-2.5 font-serif text-3xl text-[#f4f2ed]">
                {t(
                  "Commercial TVCs, Brand Films & Episodic Series",
                  "Iklan TVC Komersial, Film Brand & Serial AI"
                )}
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[#9a9892]">
                {t(
                  "Custom commercial TVCs, brand films, and episodic series delivered with final video masters and a structured folder containing the storyboard, scene breakdown, audio VO/SFX, and reference visuals.",
                  "Iklan TVC komersial, film brand, dan serial kustom yang diserahkan lengkap dengan video master serta folder terstruktur berisi storyboard, scene breakdown, audio VO/SFX, dan aset visual."
                )}
              </p>
            </div>
            <div className="flex flex-col items-start justify-between gap-3 border-t border-white/[0.08] pt-5 sm:flex-row sm:items-center sm:gap-4">
              <span className="font-mono text-[10.5px] tracking-[0.1em] uppercase text-[#d1c5b5]">
                {t("CUSTOM QUOTE · FROM RP 1,5JT+", "HARGA KUSTOM · MULAI RP 1,5JT+")}
              </span>
              <Link
                href="/contact?package=generative-pro"
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded border border-[#c8a46b]/55 px-4 py-2 font-mono text-[11px] tracking-[0.08em] uppercase text-[#c8a46b] transition-colors hover:bg-[#c8a46b] hover:text-[#0b0b0e] sm:w-auto"
              >
                <span>{t("Request Video Gen Brief", "Brief Video Gen")}</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          {/* Track B Custom */}
          <div className="flex flex-col justify-between gap-6 p-7 sm:p-8">
            <div>
              <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#c8a46b]">
                04B ·{" "}
                {t(
                  "CODE-DRIVEN VIDEO & AUTOMATION",
                  "VIDEO BERBASIS KODE & OTOMATISASI"
                )}
              </div>
              <h3 className="mt-2.5 font-serif text-3xl text-[#f4f2ed]">
                {t(
                  "Autonomous Multi-Brand Video & Auto-Posting Engines",
                  "Mesin Video Otomatis Multi-Brand & Auto-Posting"
                )}
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[#9a9892]">
                {t(
                  "Code-driven motion systems or daily automated rendering and posting pipelines. Delivered with the source code structure, scene breakdown, storyboards, and audio VO/SFX folders under NDA.",
                  "Sistem motion berbasis kode atau pipeline render dan posting harian otomatis. Diserahkan lengkap bersama susunan kode, scene breakdown, storyboard, dan folder audio VO/SFX dengan perlindungan NDA."
                )}
              </p>
            </div>
            <div className="flex flex-col items-start justify-between gap-3 border-t border-white/[0.08] pt-5 sm:flex-row sm:items-center sm:gap-4">
              <span className="font-mono text-[10.5px] tracking-[0.1em] uppercase text-[#d1c5b5]">
                {t("CUSTOM ARCHITECTURE · NDA", "ARSITEKTUR KUSTOM · NDA")}
              </span>
              <Link
                href="/contact?package=code-system"
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded border border-[#c8a46b]/55 px-4 py-2 font-mono text-[11px] tracking-[0.08em] uppercase text-[#c8a46b] transition-colors hover:bg-[#c8a46b] hover:text-[#0b0b0e] sm:w-auto"
              >
                <span>{t("Request System Brief", "Brief Sistem Kode")}</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          {/* Track D Custom: Web & Mobile App Development */}
          <div className="flex flex-col justify-between gap-6 p-7 sm:p-8">
            <div>
              <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#c8a46b]">
                04C ·{" "}
                {t(
                  "WEB & MOBILE APP DEVELOPMENT",
                  "PENGEMBANGAN APLIKASI WEB & MOBILE"
                )}
              </div>
              <h3 className="mt-2.5 font-serif text-3xl text-[#f4f2ed]">
                {t(
                  "Custom Web Dashboards, HRIS & Flutter Mobile Apps",
                  "Dashboard Web Kustom, HRIS & Aplikasi Mobile Flutter"
                )}
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[#9a9892]">
                {t(
                  "End-to-end web and mobile application builds (Next.js, React, TypeScript, Flutter, Supabase) for admin panels, POS & inventory suites, role-based portals, and consumer apps — delivered with clean source code and SQL schema.",
                  "Pembuatan aplikasi web dan mobile menyeluruh (Next.js, React, TypeScript, Flutter, Supabase) untuk panel admin, sistem kasir POS & gudang, portal multi-peran, hingga aplikasi konsumen — diserahkan bersama source code rapi dan skema database."
                )}
              </p>
            </div>
            <div className="flex flex-col items-start justify-between gap-3 border-t border-white/[0.08] pt-5 sm:flex-row sm:items-center sm:gap-4">
              <span className="font-mono text-[10.5px] tracking-[0.1em] uppercase text-[#d1c5b5]">
                {t("CUSTOM MILESTONE · SOURCE + DB", "MILESTONE KUSTOM · SOURCE + DB")}
              </span>
              <Link
                href="/contact?package=webapp-custom"
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded border border-[#c8a46b]/55 px-4 py-2 font-mono text-[11px] tracking-[0.08em] uppercase text-[#c8a46b] transition-colors hover:bg-[#c8a46b] hover:text-[#0b0b0e] sm:w-auto"
              >
                <span>{t("Request Web / App Brief", "Brief Web / App")}</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. HOW WE WORK — 4-STEP UNIVERSAL PROJECT WORKFLOW */}
      <section className="mx-auto max-w-[1440px] border-b border-white/[0.08] px-5 py-20 sm:px-8 lg:py-24">
        <div className="flex flex-col items-start justify-between gap-4 pb-10 md:flex-row md:items-end">
          <div>
            <div className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-[#c8a46b]">
              {t("PROJECT WORKFLOW", "ALUR KERJA PROYEK")}
            </div>
            <h2 className="mt-2 font-serif text-4xl text-[#f4f2ed] sm:text-5xl">
              {t("How We Work", "Cara Kerja Kami")}
            </h2>
          </div>
          <p className="text-[14px] text-[#9a9892]">
            {t(
              "1–7 days for video & photo · Milestone-based delivery for automation & web/mobile apps.",
              "1–7 hari untuk video & foto · Berbasis milestone untuk otomatisasi & aplikasi web/mobile."
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 divide-y divide-white/[0.08] border-y border-white/[0.08] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="py-8 sm:px-6 lg:first:pl-0 lg:last:pr-0"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-[0.1em] text-[#c8a46b]">
                  {step.number}
                </span>
                <span className="rounded border border-white/[0.1] bg-[#141418] px-2.5 py-0.5 font-mono text-[10px] tracking-[0.06em] text-[#d1c5b5]">
                  {step.duration[locale]}
                </span>
              </div>
              <h3 className="mt-5 font-serif text-2xl text-[#f4f2ed]">
                {step.title[locale]}
              </h3>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#9a9892]">
                {step.description[locale]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. HONEST FAQ & NDA TRANSPARENCY */}
      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-[#c8a46b]">
              {t("CLARITY & TRANSPARENCY", "KEJELASAN & TRANSPARANSI")}
            </div>
            <h2 className="mt-3 font-serif text-4xl leading-[1.06] text-[#f4f2ed] sm:text-5xl">
              {t("Frequently Asked Questions", "Pertanyaan Umum")}
            </h2>
            <p className="mt-4 max-w-md text-[14.5px] leading-relaxed text-[#9a9892]">
              {t(
                "Client brand names in selected commercial and automation demos are blurred under NDA. Private case studies are available on request.",
                "Nama brand klien pada sebagian karya komersial dan demo otomatisasi disamarkan sesuai NDA. Studi kasus penuh dapat dibagikan secara privat saat diminta."
              )}
            </p>

            <div className="mt-8">
              <Link
                href="/contact?storyboard=1"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded bg-[#c8a46b] px-5 py-3 text-center font-mono text-[11px] font-semibold tracking-[0.06em] uppercase text-[#0b0b0e] transition-transform active:translate-y-[1px] sm:w-auto"
              >
                <span>
                  {t(
                    "Request Free 3-Scene Storyboard Preview",
                    "Minta Preview Storyboard 3-Scene Gratis"
                  )}
                </span>
                <ArrowRight size={14} className="shrink-0" />
              </Link>
            </div>
          </div>

          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08] lg:col-span-7">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaq === item.number;
              return (
                <div key={item.number} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? "" : item.number)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.number}`}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-[11px] tracking-[0.1em] text-[#c8a46b]">
                        {item.number}
                      </span>
                      <span className="text-[15.5px] font-medium text-[#f4f2ed]">
                        {item.question[locale]}
                      </span>
                    </div>
                    <span className="shrink-0 text-[#9a9892]" aria-hidden="true">
                      {isOpen ? <X size={16} /> : <Plus size={16} />}
                    </span>
                  </button>

                  {isOpen && (
                    <p
                      id={`faq-panel-${item.number}`}
                      className="mt-3 pl-9 text-[14px] leading-relaxed text-[#9a9892]"
                    >
                      {item.answer[locale]}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
