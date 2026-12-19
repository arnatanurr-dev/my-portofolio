"use client";

import React, { useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Columns2, GripVertical, SlidersHorizontal } from "lucide-react";
import { BEFORE_AFTER_CASES } from "@/data/services";
import { PROFILE } from "@/data/profile";
import { useLanguage } from "@/context/LanguageContext";

export function BeforeAfterSlider() {
  const { locale, t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<"side-by-side" | "slider">("side-by-side");
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const activeCase = BEFORE_AFTER_CASES[activeIndex];

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, pct)));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      setIsDragging(false);
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <section className="mt-20 border-t border-white/[0.08] pt-14">
      {/* Section Header */}
      <div className="flex flex-col items-start justify-between gap-2 pb-8 sm:flex-row sm:items-end">
        <div className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#c8a46b]">
          03 ·{" "}
          {t(
            "BEFORE / AFTER — AI COMMERCIAL PHOTOGRAPHY (9 CLIENTS)",
            "SEBELUM / SESUDAH — FOTOGRAFI KOMERSIAL AI (9 KLIEN)"
          )}
        </div>
        <span className="font-mono text-[10.5px] tracking-[0.12em] uppercase text-[#9a9892]">
          {activeCase.clientTag}
        </span>
      </div>

      {/* Asymmetric 5:7 Split */}
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left 5 Columns: Description, Client Archive Selector & View Mode Toggle */}
        <div className="rounded border border-white/[0.08] bg-[#141418] p-6 sm:p-7 lg:col-span-5">
          <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#c8a46b]">
            {t("IDENTITY-PRESERVED STUDIO AI", "FOTOGRAFI AI PRESERVASI IDENTITAS")}
          </div>

          <h2 className="mt-2.5 font-serif text-3xl text-[#f4f2ed] sm:text-4xl">
            {t("Studio-Grade AI Photography", "Fotografi AI Berstandar Studio")}
          </h2>

          <p className="mt-3 text-[14px] leading-relaxed text-[#9a9892]">
            {t(
              "Inspect raw client reference captures alongside full uncropped identity-preserved AI prewedding & studio results.",
              "Bandingkan foto referensi mentah klien dengan hasil penuh fotografi prewedding & studio AI tanpa terpotong."
            )}
          </p>

          <p className="mt-3 border-l border-[#c8a46b]/50 pl-3 text-[13.5px] leading-relaxed text-[#d1c5b5]">
            {activeCase.summary[locale]}
          </p>

          {/* Client Selector Chips */}
          <div className="mt-6">
            <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#9a9892]">
              {t("SELECT CLIENT ARCHIVE", "PILIH ARSIP KLIEN")}
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {BEFORE_AFTER_CASES.map((item, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveIndex(idx);
                      setPosition(50);
                    }}
                    className={`cursor-pointer rounded border px-3.5 py-2 font-mono text-[11px] tracking-[0.06em] uppercase transition-colors ${
                      selected
                        ? "border-[#c8a46b] bg-[#c8a46b] font-semibold text-[#0b0b0e]"
                        : "border-white/[0.12] bg-[#0b0b0e] text-[#d1c5b5] hover:border-[#c8a46b]/60"
                    }`}
                  >
                    {item.label[locale]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Comparison View Mode Switcher */}
          <div className="mt-5">
            <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#9a9892]">
              {t("COMPARISON VIEW", "MODE PERBANDINGAN")}
            </div>
            <div className="mt-2 inline-flex rounded border border-white/[0.1] bg-[#0b0b0e] p-1">
              <button
                type="button"
                onClick={() => setViewMode("side-by-side")}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded px-3 py-1.5 font-mono text-[10.5px] tracking-[0.06em] uppercase transition-colors ${
                  viewMode === "side-by-side"
                    ? "bg-[#c8a46b] font-semibold text-[#0b0b0e]"
                    : "text-[#9a9892] hover:text-[#f4f2ed]"
                }`}
              >
                <Columns2 size={12} />
                <span>{t("Side by Side", "Berdampingan")}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("slider")}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded px-3 py-1.5 font-mono text-[10.5px] tracking-[0.06em] uppercase transition-colors ${
                  viewMode === "slider"
                    ? "bg-[#c8a46b] font-semibold text-[#0b0b0e]"
                    : "text-[#9a9892] hover:text-[#f4f2ed]"
                }`}
              >
                <SlidersHorizontal size={12} />
                <span>{t("Split Slider", "Slider Geser")}</span>
              </button>
            </div>
          </div>

          {/* Transparent Footer Note & Drive Link */}
          <div className="mt-6 flex flex-col gap-3 border-t border-white/[0.08] pt-4">
            <p className="font-mono text-[10.5px] leading-relaxed text-[#9a9892]">
              {t(
                "Displayed in original uncropped portrait ratio · Full 9-client archive stored in Google Drive.",
                "Ditampilkan sesuai rasio potret asli tanpa terpotong · Arsip lengkap 9 klien tersimpan di Google Drive."
              )}
            </p>
            <a
              href={PROFILE.drivePhotoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-1.5 font-mono text-[11px] tracking-[0.08em] uppercase text-[#c8a46b] hover:opacity-80"
            >
              <span>
                {t("Open 9-Client Photo Folder", "Buka Folder 9 Klien di Drive")}
              </span>
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>

        {/* Right 7 Columns: True Portrait Aspect-Ratio Comparison Stage */}
        <div className="lg:col-span-7">
          {viewMode === "side-by-side" ? (
            <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2">
              {/* LEFT CARD: RAW INPUT (Uncropped) */}
              <div className="flex flex-col overflow-hidden rounded border border-white/[0.1] bg-[#141418]">
                <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-2.5 font-mono text-[10px] tracking-[0.12em] uppercase text-[#9a9892]">
                  <span>{t("01 · RAW REFERENCE", "01 · FOTO REFERENSI")}</span>
                  <span>BEFORE</span>
                </div>
                <div className="relative flex aspect-[3/4] w-full items-center justify-center bg-[#0b0b0e] p-2">
                  <img
                    src={`${activeCase.beforeImage}?v=2`}
                    alt={`${activeCase.label[locale]} — Raw Input`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full rounded-sm object-contain"
                  />
                </div>
              </div>

              {/* RIGHT CARD: AI STUDIO RESULT (Uncropped Portrait) */}
              <div className="flex flex-col overflow-hidden rounded border border-[#c8a46b]/45 bg-[#141418]">
                <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-2.5 font-mono text-[10px] tracking-[0.12em] uppercase text-[#c8a46b]">
                  <span className="inline-flex items-center gap-1.5">
                    <ArrowRight size={11} />
                    <span>{t("02 · AI STUDIO RESULT", "02 · HASIL STUDIO AI")}</span>
                  </span>
                  <span>AFTER</span>
                </div>
                <div className="relative flex aspect-[3/4] w-full items-center justify-center bg-[#0b0b0e] p-2">
                  <img
                    src={`${activeCase.afterImage}?v=2`}
                    alt={`${activeCase.label[locale]} — AI Studio Result`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full rounded-sm object-contain"
                  />
                </div>
              </div>
            </div>
          ) : (
            /* SPLIT SLIDER MODE: True 3:4 Portrait Container with object-contain so zero body/head is clipped */
            <div className="mx-auto max-w-md">
              <div
                ref={containerRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className="relative aspect-[3/4] w-full cursor-ew-resize select-none overflow-hidden rounded border border-white/[0.12] bg-[#0b0b0e] touch-none"
                role="slider"
                aria-label={t(
                  "Before and after photo comparison",
                  "Perbandingan foto sebelum dan sesudah"
                )}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(position)}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "ArrowLeft")
                    setPosition((p) => Math.max(4, p - 5));
                  if (e.key === "ArrowRight")
                    setPosition((p) => Math.min(96, p + 5));
                }}
              >
                {/* BASE LAYER: AI STUDIO RESULT */}
                <img
                  src={`${activeCase.afterImage}?v=2`}
                  alt={`${activeCase.label[locale]} — AI Studio Result`}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="h-full w-full bg-[#0b0b0e] object-contain"
                />

                {/* CLIPPED LAYER: RAW INPUT */}
                <div
                  className="absolute inset-0 overflow-hidden bg-[#0b0b0e]"
                  style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
                >
                  <img
                    src={`${activeCase.beforeImage}?v=2`}
                    alt={`${activeCase.label[locale]} — Raw Input`}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="h-full w-full bg-[#0b0b0e] object-contain"
                  />
                </div>

                {/* Corner Labels */}
                <div className="pointer-events-none absolute top-3.5 left-3.5 rounded border border-white/[0.14] bg-[#0b0b0e]/85 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] uppercase text-[#d1c5b5] backdrop-blur-md">
                  {t("RAW INPUT", "FOTO MENTAH")}
                </div>
                <div className="pointer-events-none absolute top-3.5 right-3.5 rounded border border-[#c8a46b]/55 bg-[#0b0b0e]/85 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] uppercase text-[#c8a46b] backdrop-blur-md">
                  {t("AI STUDIO RESULT", "HASIL STUDIO AI")}
                </div>

                {/* Champagne Gold Divider */}
                <div
                  className="pointer-events-none absolute top-0 bottom-0 z-20 w-[2px] bg-[#c8a46b]"
                  style={{ left: `${position}%`, transform: "translateX(-50%)" }}
                >
                  <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#c8a46b] bg-[#0b0b0e]/95 text-[#c8a46b] shadow-lg">
                    <GripVertical size={16} />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
