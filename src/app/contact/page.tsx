"use client";

import React, { Suspense, useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  MessageSquare,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useLanguage } from "@/context/LanguageContext";
import { Footer } from "@/components/layout/Footer";

const PROJECT_TYPES = [
  {
    id: "gen-tvc",
    en: "AI Video Generation — Commercial TVC / Film",
    idText: "AI Video Generation — TVC / Film",
  },
  {
    id: "gen-reels",
    en: "AI Video Generation — 9:16 Reels / Product Ads / Series",
    idText: "AI Video Generation — Reels 9:16 / Iklan Produk / Serial",
  },
  {
    id: "code-motion",
    en: "Code-Driven Video — Motion Graphics & 3D",
    idText: "Video Berbasis Kode — Motion Graphic & 3D",
  },
  {
    id: "code-auto",
    en: "Code Automation — Daily Video & Auto-Posting System",
    idText: "Otomatisasi Kode — Sistem Video Harian & Auto-Posting",
  },
  {
    id: "photo",
    en: "AI Commercial Photography",
    idText: "Fotografi Komersial AI",
  },
  {
    id: "web-app",
    en: "Web & Mobile App Development — Next.js / React / Flutter",
    idText: "Pembuatan Aplikasi Web & Mobile — Next.js / React / Flutter",
  },
];

const BUDGET_RANGES = [
  {
    id: "starter",
    en: "Starter · 1 Short Video (Rp 100rb)",
    idText: "Starter · 1 Video Pendek (Rp 100rb)",
  },
  {
    id: "creator",
    en: "Creator · 3 Shorts / 1 Horizontal (Rp 350rb)",
    idText: "Creator · 3 Pendek / 1 Horizontal (Rp 350rb)",
  },
  {
    id: "business",
    en: "Business · 5 Shorts / 2 Horizontal (Rp 850rb)",
    idText: "Business · 5 Pendek / 2 Horizontal (Rp 850rb)",
  },
  {
    id: "commercial-pro",
    en: "Commercial TVC / Code Motion Pro (Rp 1,5jt+ / Custom)",
    idText: "TVC Komersial / Motion Kode Pro (Rp 1,5jt+ / Custom)",
  },
  {
    id: "automation-custom",
    en: "Automated Video System (Custom Architecture)",
    idText: "Sistem Video Otomatis (Arsitektur Kustom)",
  },
  {
    id: "webapp-custom",
    en: "Web / Mobile App Development (Custom Milestone)",
    idText: "Pembuatan Web / Mobile App (Milestone Kustom)",
  },
  {
    id: "discuss",
    en: "Let's Discuss",
    idText: "Diskusikan Dulu",
  },
];

const FORMAT_OPTIONS = [
  {
    value: "9:16 (Vertical Reels / TikTok)",
    label: {
      en: "9:16 (Vertical Reels / TikTok)",
      id: "9:16 (Vertikal Reels / TikTok)",
    },
  },
  {
    value: "16:9 (Cinema / Widescreen / YouTube)",
    label: {
      en: "16:9 (Cinema / Widescreen / YouTube)",
      id: "16:9 (Sinema / Layar Lebar / YouTube)",
    },
  },
  {
    value: "Both 16:9 & 9:16 Cutdowns",
    label: {
      en: "Both 16:9 & 9:16 Cutdowns",
      id: "Keduanya (16:9 & 9:16)",
    },
  },
  {
    value: "Still Photography / Automated Pipeline",
    label: {
      en: "Still Photography / Automated Pipeline",
      id: "Foto Studio / Pipeline Otomatis",
    },
  },
  {
    value: "Web App / Mobile App (Next.js · React · Flutter)",
    label: {
      en: "Web App / Mobile App (Next.js · React · Flutter)",
      id: "Aplikasi Web / Mobile (Next.js · React · Flutter)",
    },
  },
];

function ContactQuerySync({
  onSync,
}: {
  onSync: (pkg: string | null, storyboard: boolean) => void;
}) {
  const searchParams = useSearchParams();
  const pkg = searchParams.get("package");
  const storyboard = searchParams.get("storyboard") === "1";

  useEffect(() => {
    if (pkg || storyboard) {
      onSync(pkg, storyboard);
    }
  }, [pkg, storyboard, onSync]);

  return null;
}

function ContactBuilderContent() {
  const { locale, t } = useLanguage();

  const [projectType, setProjectType] = useState(PROJECT_TYPES[0].en);
  const [budgetRange, setBudgetRange] = useState(BUDGET_RANGES[1].en);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [format, setFormat] = useState(FORMAT_OPTIONS[0].value);
  const [timeline, setTimeline] = useState("1-3 Days");
  const [brief, setBrief] = useState("");
  const [requestStoryboard, setRequestStoryboard] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleQuerySync = useCallback(
    (pkg: string | null, storyboard: boolean) => {
      if (storyboard) {
        setRequestStoryboard(true);
      }
      if (pkg === "starter") {
        setProjectType(PROJECT_TYPES[1].en);
        setBudgetRange(BUDGET_RANGES[0].en);
        setFormat(FORMAT_OPTIONS[0].value);
        setTimeline("1-2 Days");
      } else if (pkg === "creator") {
        setProjectType(PROJECT_TYPES[1].en);
        setBudgetRange(BUDGET_RANGES[1].en);
        setFormat(FORMAT_OPTIONS[2].value);
        setTimeline("3 Days");
      } else if (pkg === "business") {
        setProjectType(PROJECT_TYPES[1].en);
        setBudgetRange(BUDGET_RANGES[2].en);
        setFormat(FORMAT_OPTIONS[2].value);
        setTimeline("5-7 Days");
      } else if (pkg === "generative-pro") {
        setProjectType(PROJECT_TYPES[0].en);
        setBudgetRange(BUDGET_RANGES[3].en);
        setFormat(FORMAT_OPTIONS[1].value);
        setTimeline("5-7 Days");
      } else if (pkg === "code-system") {
        setProjectType(PROJECT_TYPES[3].en);
        setBudgetRange(BUDGET_RANGES[4].en);
        setFormat(FORMAT_OPTIONS[3].value);
        setTimeline("Custom Milestone");
      } else if (pkg === "webapp-custom") {
        setProjectType(PROJECT_TYPES[5].en);
        setBudgetRange(BUDGET_RANGES[5].en);
        setFormat(FORMAT_OPTIONS[4].value);
        setTimeline("Custom Milestone");
      }
    },
    []
  );

  const buildFormattedMessage = () => {
    const header =
      locale === "en"
        ? `Hello Arnata, I'd like to discuss a new video, AI, or web/app project:`
        : `Halo Arnata, saya ingin berdiskusi mengenai proyek video, AI, atau aplikasi web/mobile baru:`;

    return [
      header,
      "",
      `• Production Track & Type: ${projectType}`,
      `• Package / Budget Range: ${budgetRange}`,
      `• Name: ${name.trim() || "-"}`,
      `• Agency / Brand: ${company.trim() || "-"}`,
      `• Target Format: ${format}`,
      `• Estimated Timeline: ${timeline.trim() || "-"}`,
      `• Free 3-Scene Storyboard Preview: ${requestStoryboard ? "Yes, please include" : "No"}`,
      "",
      `Brief & Visual References:`,
      brief.trim() || "(To be discussed)",
    ].join("\n");
  };

  const handleSendWhatsApp = () => {
    const text = encodeURIComponent(buildFormattedMessage());
    window.open(
      `https://wa.me/${PROFILE.whatsappNumber}?text=${text}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleSendEmail = () => {
    const subject = encodeURIComponent(
      `[Project Inquiry] ${budgetRange} — ${company.trim() || name.trim() || "New Brief"}`
    );
    const body = encodeURIComponent(buildFormattedMessage());
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div className="mx-auto max-w-[1440px] px-5 pt-28 pb-24 sm:px-8">
      <Suspense fallback={null}>
        <ContactQuerySync onSync={handleQuerySync} />
      </Suspense>
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left 5 Cols: Direct Studio Channels + Free Storyboard Callout */}
        <div className="lg:col-span-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-[#141418] px-3.5 py-1.5 font-mono text-[10px] tracking-[0.12em] uppercase text-[#d1c5b5]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#c8a46b]" />
            <span>
              {t(
                "AVAILABLE FOR COMMISSIONS · RESPONSE < 24H",
                "TERSEDIA UNTUK PROYEK · BALAS < 24 JAM"
              )}
            </span>
          </div>

          <h1 className="mt-6 font-serif text-4xl leading-[1.06] text-[#f4f2ed] sm:text-6xl">
            {t(
              "Start Your Video, AI, or Web/App Project",
              "Mulai Proyek Video, AI, atau Web/App Anda"
            )}
          </h1>

          {/* Free Storyboard / Track Consultation Callout */}
          <div className="mt-6 rounded border border-[#c8a46b]/35 bg-[#141418] p-5">
            <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#c8a46b]">
              {t("UNSURE WHICH TRACK FITS?", "BINGUNG PILIH JALUR YANG COCOK?")}
            </div>
            <p className="mt-2 text-[14px] leading-relaxed text-[#d1c5b5]">
              {t(
                "Share your goal, visual style, or app feature list. I will recommend the best track across AI Video Generation, Code-Driven Video, AI Automation, or Web & Mobile App Development — including a free 3-scene storyboard preview for commercial video briefs.",
                "Ceritakan tujuan, referensi visual, atau daftar fitur aplikasi Anda. Saya bantu rekomendasikan jalur terbaik dari AI Video Generation, Code-Driven Video, Otomatisasi AI, atau Pembuatan Web & Mobile App — plus preview storyboard 3-scene gratis untuk brief video komersial."
              )}
            </p>
          </div>

          {/* Hairline Direct Contact Index */}
          <div className="mt-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            <div className="flex items-center justify-between py-4">
              <div>
                <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#9a9892]">
                  WHATSAPP DIRECT
                </div>
                <div className="mt-1 text-[15px] text-[#f4f2ed]">
                  {PROFILE.phoneDisplay}
                </div>
              </div>
              <a
                href={`https://wa.me/${PROFILE.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] tracking-[0.06em] text-[#c8a46b] hover:opacity-80"
              >
                <span>{t("Chat Now", "Chat Langsung")}</span>
                <ArrowUpRight size={13} />
              </a>
            </div>

            <div className="flex items-center justify-between py-4">
              <div>
                <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#9a9892]">
                  EMAIL
                </div>
                <div className="mt-1 text-[15px] text-[#f4f2ed]">
                  {PROFILE.email}
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={t("Copy email address", "Salin alamat email")}
                className="inline-flex cursor-pointer items-center gap-1 font-mono text-[11px] tracking-[0.06em] text-[#c8a46b] hover:opacity-80"
              >
                {copiedEmail ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
                <span aria-live="polite">
                  {copiedEmail ? t("Copied", "Tersalin") : t("Copy", "Salin")}
                </span>
              </button>
            </div>

            <div className="flex items-center justify-between py-4">
              <div>
                <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#9a9892]">
                  {t("PORTFOLIO ARCHIVE", "ARSIP PORTOFOLIO")}
                </div>
                <div className="mt-1 text-[15px] text-[#f4f2ed]">
                  Google Drive — AI PROJECT
                </div>
              </div>
              <a
                href={PROFILE.driveMasterUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] tracking-[0.06em] text-[#c8a46b] hover:opacity-80"
              >
                <span>{t("Open Drive", "Buka Drive")}</span>
                <ArrowUpRight size={13} />
              </a>
            </div>

            <div className="flex items-center justify-between py-4">
              <div>
                <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#9a9892]">
                  CURRICULUM VITAE
                </div>
                <div className="mt-1 text-[15px] text-[#f4f2ed]">
                  Arnata Nur Rasyid — CV 2026
                </div>
              </div>
              <a
                href={PROFILE.cvPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] tracking-[0.06em] text-[#c8a46b] hover:opacity-80"
              >
                <span>{t("Download PDF", "Unduh PDF")}</span>
                <Download size={13} />
              </a>
            </div>
          </div>
        </div>

        {/* Right 7 Cols: Project Brief Builder */}
        <div className="rounded border border-white/[0.1] bg-[#141418] p-6 sm:p-8 lg:col-span-7">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
            <div className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#c8a46b]">
              {t("PROJECT BRIEF", "BRIEF PROYEK")}
            </div>
            <span className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#9a9892]">
              {t("WHATSAPP / EMAIL", "WHATSAPP / EMAIL")}
            </span>
          </div>

          <div className="mt-6 space-y-6">
            {/* 01 — Production Track & Project Type */}
            <div>
              <div
                id="brief-track-label"
                className="block font-mono text-[10.5px] tracking-[0.1em] uppercase text-[#9a9892]"
              >
                01 — {t("Production Track & Project Type", "Jalur Produksi & Jenis Proyek")}
              </div>
              <div
                role="group"
                aria-labelledby="brief-track-label"
                className="mt-2.5 flex flex-wrap gap-2"
              >
                {PROJECT_TYPES.map((type) => {
                  const active = projectType === type.en;
                  return (
                    <button
                      key={type.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                      setProjectType(type.en);
                      if (type.id === "web-app") {
                        setFormat(FORMAT_OPTIONS[4].value);
                        setBudgetRange(BUDGET_RANGES[5].en);
                        setTimeline("Custom Milestone");
                      }
                    }}
                      className={`cursor-pointer rounded border px-3.5 py-2 text-left font-mono text-[11px] tracking-[0.03em] transition-colors ${
                        active
                          ? "border-[#c8a46b] bg-[#c8a46b] font-semibold text-[#0b0b0e]"
                          : "border-white/[0.1] bg-[#0b0b0e] text-[#d1c5b5] hover:border-[#c8a46b]/55"
                      }`}
                    >
                      {locale === "en" ? type.en : type.idText}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 02 — Package & Budget Range (Synced with Fastwork Rp 100rb/350rb/850rb + Pro Custom) */}
            <div>
              <div
                id="brief-budget-label"
                className="block font-mono text-[10.5px] tracking-[0.1em] uppercase text-[#9a9892]"
              >
                02 — {t("Package & Budget Range", "Paket & Kisaran Budget")}
              </div>
              <div
                role="group"
                aria-labelledby="brief-budget-label"
                className="mt-2.5 flex flex-wrap gap-2"
              >
                {BUDGET_RANGES.map((b) => {
                  const active = budgetRange === b.en;
                  return (
                    <button
                      key={b.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setBudgetRange(b.en)}
                      className={`cursor-pointer rounded border px-3.5 py-2 font-mono text-[11px] tracking-[0.03em] transition-colors ${
                        active
                          ? "border-[#c8a46b] bg-[#c8a46b]/15 text-[#c8a46b]"
                          : "border-white/[0.1] bg-[#0b0b0e] text-[#d1c5b5] hover:border-[#c8a46b]/55"
                      }`}
                    >
                      {locale === "en" ? b.en : b.idText}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 03 — Project Details */}
            <div>
              <div className="font-mono text-[10.5px] tracking-[0.1em] uppercase text-[#9a9892]">
                03 — {t("Project Details", "Detail Proyek")}
              </div>
              <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="brief-name"
                    className="block text-[12px] text-[#9a9892]"
                  >
                    {t("Name", "Nama Anda")}
                  </label>
                  <input
                    id="brief-name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t("e.g., Raka Pratama", "mis., Raka Pratama")}
                    className="mt-1.5 w-full rounded border border-white/[0.1] bg-[#0b0b0e] px-3.5 py-2.5 text-[14px] text-[#f4f2ed] placeholder:text-[#9a9892]/50 focus:border-[#c8a46b] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="brief-company"
                    className="block text-[12px] text-[#9a9892]"
                  >
                    {t("Agency / Brand", "Agensi / Brand")}
                  </label>
                  <input
                    id="brief-company"
                    type="text"
                    autoComplete="organization"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={t("e.g., Studio Nusantara", "mis., Studio Nusantara")}
                    className="mt-1.5 w-full rounded border border-white/[0.1] bg-[#0b0b0e] px-3.5 py-2.5 text-[14px] text-[#f4f2ed] placeholder:text-[#9a9892]/50 focus:border-[#c8a46b] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="brief-format"
                    className="block text-[12px] text-[#9a9892]"
                  >
                    {t("Format / Platform", "Format / Platform")}
                  </label>
                  <select
                    id="brief-format"
                    value={format}
                    onChange={(e) => setFormat(e.target.value)}
                    className="mt-1.5 w-full rounded border border-white/[0.1] bg-[#0b0b0e] px-3.5 py-2.5 text-[14px] text-[#f4f2ed] focus:border-[#c8a46b] focus:outline-none"
                  >
                    {FORMAT_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label[locale]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="brief-timeline"
                    className="block text-[12px] text-[#9a9892]"
                  >
                    {t("Timeline", "Estimasi Timeline")}
                  </label>
                  <input
                    id="brief-timeline"
                    type="text"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    placeholder={t("e.g., 1–3 Days", "mis., 1–3 Hari")}
                    className="mt-1.5 w-full rounded border border-white/[0.1] bg-[#0b0b0e] px-3.5 py-2.5 text-[14px] text-[#f4f2ed] placeholder:text-[#9a9892]/50 focus:border-[#c8a46b] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* 04 — Brief + Free Storyboard Checkbox */}
            <div>
              <label
                htmlFor="brief-notes"
                className="block font-mono text-[10.5px] tracking-[0.1em] uppercase text-[#9a9892]"
              >
                04 — {t("Brief & Visual References", "Brief & Referensi Visual")}
              </label>
              <textarea
                id="brief-notes"
                rows={4}
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                placeholder={t(
                  "Describe your concept, visual style, reference links, automation flow, or web/mobile app features...",
                  "Jelaskan konsep, gaya visual, tautan referensi, alur otomatisasi, atau daftar fitur aplikasi web/mobile Anda..."
                )}
                className="mt-2 w-full rounded border border-white/[0.1] bg-[#0b0b0e] px-3.5 py-2.5 text-[14px] text-[#f4f2ed] placeholder:text-[#9a9892]/50 focus:border-[#c8a46b] focus:outline-none"
              />

              <label className="mt-3.5 flex cursor-pointer items-center gap-3 text-[13.5px] text-[#d1c5b5]">
                <input
                  type="checkbox"
                  checked={requestStoryboard}
                  onChange={(e) => setRequestStoryboard(e.target.checked)}
                  className="h-4 w-4 accent-[#c8a46b]"
                />
                <span>
                  {t(
                    "Request a free 3-scene concept / storyboard preview before full production",
                    "Minta preview konsep / storyboard 3-scene gratis sebelum produksi penuh"
                  )}
                </span>
              </label>
            </div>

            {/* Action Buttons */}
            <div className="pt-1">
              <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  type="button"
                  onClick={handleSendWhatsApp}
                  className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded bg-[#c8a46b] px-5 py-3 font-mono text-[11.5px] font-semibold tracking-[0.06em] uppercase text-[#0b0b0e] transition-transform active:translate-y-[1px] sm:w-auto"
                >
                  <MessageSquare size={14} />
                  <span>
                    {t(
                      "Send Pre-Filled Brief via WhatsApp",
                      "Kirim Brief Terformat via WhatsApp"
                    )}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleSendEmail}
                  className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded border border-white/[0.14] bg-[#0b0b0e] px-5 py-3 font-mono text-[11.5px] tracking-[0.06em] uppercase text-[#f4f2ed] transition-colors hover:border-[#c8a46b] hover:text-[#c8a46b] sm:w-auto"
                >
                  <Mail size={14} />
                  <span>{t("Open in Email Client", "Buka di Aplikasi Email")}</span>
                </button>
              </div>

              <p className="mt-3 font-mono text-[10.5px] tracking-[0.06em] text-[#9a9892]">
                {t(
                  "Replies within 24 hours (WIB). No login required.",
                  "Dibalas dalam 24 jam (WIB). Tanpa perlu login."
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <main id="main-content" className="min-h-dvh bg-[#0b0b0e]">
      <ContactBuilderContent />
      <Footer />
    </main>
  );
}
