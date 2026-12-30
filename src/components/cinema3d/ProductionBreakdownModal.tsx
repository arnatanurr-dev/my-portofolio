"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Film, Globe, HardDrive, X } from "lucide-react";
import {
  PortfolioProject,
  getDriveEmbedUrl,
  getDriveOpenUrl,
} from "@/data/projects";
import { useLanguage } from "@/context/LanguageContext";

interface ProductionBreakdownModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function ProductionBreakdownModal({
  project,
  onClose,
}: ProductionBreakdownModalProps) {
  const { locale, t } = useLanguage();
  const [playerMode, setPlayerMode] = useState<"local" | "drive">("local");
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;
    setPlayerMode(project.localVideo ? "local" : "drive");
  }, [project]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      window.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
      window.setTimeout(() => closeButtonRef.current?.focus(), 60);
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      if (project) {
        previousFocusRef.current?.focus?.();
      }
    };
  }, [project, onClose]);

  const driveEmbed = project ? getDriveEmbedUrl(project) : null;

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-[70] flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0b0b0e]/80 backdrop-blur-sm"
          />

          {/* Slide-over Dark Cinema Editorial Drawer */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="breakdown-modal-title"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 180, damping: 26 }}
            className="relative z-10 flex h-dvh w-full max-w-2xl flex-col overflow-y-auto border-l border-white/[0.1] bg-[#141418]"
          >
            {/* Sticky Top Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/[0.08] bg-[#141418]/95 px-6 py-4 backdrop-blur-md">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.08em] uppercase text-[#c8a46b]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#c8a46b]" />
                <span>{project.discNumber}</span>
                <span className="text-white/25">·</span>
                <span>{project.trackLabel[locale]}</span>
                <span className="text-white/25">·</span>
                <span className="text-[#9a9892]">{project.year}</span>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label={t("Close production breakdown", "Tutup detail produksi")}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-white/[0.12] px-3 py-1.5 font-mono text-[11px] tracking-[0.08em] text-[#f4f2ed] transition-colors hover:border-[#c8a46b] hover:text-[#c8a46b]"
              >
                <span>ESC</span>
                <X size={14} aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col gap-6 p-6 sm:p-8">
              {/* Video / Media Stage */}
              <div className="overflow-hidden rounded border border-white/[0.08] bg-[#0b0b0e]">
                <div className="relative aspect-video w-full bg-[#0b0b0e]">
                  {playerMode === "drive" && driveEmbed ? (
                    <iframe
                      src={driveEmbed}
                      title={`${project.title} — Google Drive Full HD`}
                      className="h-full w-full border-0"
                      allow="autoplay; fullscreen"
                      allowFullScreen
                    />
                  ) : project.localVideo ? (
                    <video
                      key={project.localVideo}
                      src={project.localVideo}
                      poster={project.thumbnail}
                      preload="metadata"
                      controls
                      playsInline
                      className="h-full w-full object-contain bg-[#0b0b0e]"
                    />
                  ) : (
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>

                {/* Source Switcher & Direct Drive Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] px-4 py-3">
                  <div className="flex items-center gap-2">
                    {project.localVideo && (
                      <button
                        type="button"
                        onClick={() => setPlayerMode("local")}
                        className={`inline-flex cursor-pointer items-center gap-1.5 rounded px-2.5 py-1 font-mono text-[11px] tracking-[0.06em] uppercase transition-colors ${
                          playerMode === "local"
                            ? "bg-[#c8a46b] text-[#0b0b0e] font-medium"
                            : "border border-white/[0.08] text-[#9a9892] hover:text-[#f4f2ed]"
                        }`}
                      >
                        <Film size={12} />
                        <span>{t("Cinema Preview", "Preview Cepat")}</span>
                      </button>
                    )}
                    {driveEmbed && (
                      <button
                        type="button"
                        onClick={() => setPlayerMode("drive")}
                        className={`inline-flex cursor-pointer items-center gap-1.5 rounded px-2.5 py-1 font-mono text-[11px] tracking-[0.06em] uppercase transition-colors ${
                          playerMode === "drive"
                            ? "bg-[#c8a46b] text-[#0b0b0e] font-medium"
                            : "border border-white/[0.08] text-[#9a9892] hover:text-[#f4f2ed]"
                        }`}
                      >
                        <HardDrive size={12} />
                        <span>{t("Google Drive HD", "Drive Full HD")}</span>
                      </button>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    {project.appCaseStudy?.liveUrl && (
                      <a
                        href={project.appCaseStudy.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded bg-[#c8a46b] px-2.5 py-1 font-mono text-[11px] font-medium tracking-[0.06em] uppercase text-[#0b0b0e] transition-opacity hover:opacity-90"
                      >
                        <Globe size={12} />
                        <span>{t("Open Live Web App", "Buka Aplikasi Live")}</span>
                        <ArrowUpRight size={12} />
                      </a>
                    )}

                    {(project.driveFileId || project.driveFolderId) && (
                      <a
                        href={getDriveOpenUrl(project)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] tracking-[0.06em] text-[#c8a46b] transition-opacity hover:opacity-80"
                      >
                        <span>
                          {t("Watch Full Master on Google Drive", "Buka Master Asli di Google Drive")}
                        </span>
                        <ArrowUpRight size={13} />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Gallery images for AI Automation / Photo */}
              {project.galleryImages && project.galleryImages.length > 0 && (
                <div className="grid grid-cols-3 gap-2">
                  {project.galleryImages.map((img, i) => (
                    <a
                      key={img}
                      href={img}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="overflow-hidden rounded border border-white/[0.08] bg-[#0b0b0e]"
                    >
                      <img
                        src={img}
                        alt={`${project.title} screenshot ${i + 1}`}
                        loading="lazy"
                        decoding="async"
                        className="aspect-video w-full object-cover transition-transform duration-300 hover:scale-105"
                      />
                    </a>
                  ))}
                </div>
              )}

              {/* Title & Director Synopsis */}
              <div>
                <h2
                  id="breakdown-modal-title"
                  className="font-serif text-3xl text-[#f4f2ed] sm:text-4xl"
                >
                  {project.title}
                </h2>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#9a9892]">
                  {project.synopsis[locale]}
                </p>
              </div>

              {/* Structured Metadata Grid (Engineering Case Study vs Video Production) */}
              {project.appCaseStudy ? (
                <div className="space-y-5 border-y border-white/[0.08] py-5">
                  <div>
                    <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#c8a46b]">
                      {t("Tech Stack", "Teknologi & Stack")}
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {project.appCaseStudy.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-white/[0.11] bg-[#0b0b0e] px-2.5 py-1 font-mono text-[10.5px] text-[#d1c5b5]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#c8a46b]">
                      {t("Core Modules & Features", "Modul & Fitur Utama")}
                    </div>
                    <ul className="mt-2.5 grid grid-cols-1 gap-x-4 gap-y-2 sm:grid-cols-2">
                      {project.appCaseStudy.coreModules.map((mod) => (
                        <li
                          key={mod.en}
                          className="flex items-start gap-2 text-[13px] leading-snug text-[#f4f2ed]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c8a46b]"
                          />
                          <span>{mod[locale]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid grid-cols-1 border-t border-white/[0.08] pt-4 sm:grid-cols-2">
                    <div className="border-b border-white/[0.08] pb-4 sm:border-r sm:border-b-0 sm:pr-5 sm:pb-0">
                      <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#c8a46b]">
                        {t("Architecture", "Arsitektur")}
                      </div>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-[#f4f2ed]">
                        {project.appCaseStudy.architecture[locale]}
                      </p>
                    </div>
                    <div className="pt-4 sm:pt-0 sm:pl-5">
                      <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#c8a46b]">
                        {t("Platform & Scope", "Platform & Cakupan")}
                      </div>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-[#f4f2ed]">
                        {project.appCaseStudy.platformScope[locale]}
                      </p>
                    </div>
                  </div>

                  {project.appCaseStudy.demoCredentials && (
                    <div className="rounded border border-[#c8a46b]/35 bg-[#0b0b0e] p-3.5">
                      <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#c8a46b]">
                        {t("Live Demo Credentials", "Kredensial Demo Live")}
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {project.appCaseStudy.demoCredentials.accounts.map((acc) => (
                          <span
                            key={acc.email}
                            className="rounded border border-white/[0.11] bg-[#141418] px-2 py-0.5 font-mono text-[10px] text-[#f4f2ed]"
                          >
                            <span className="text-[#c8a46b]">{acc.role[locale]}:</span>{" "}
                            {acc.email}
                          </span>
                        ))}
                      </div>
                      <div className="mt-2 font-mono text-[11px] text-[#d1c5b5]">
                        {t("Password:", "Kata sandi:")}{" "}
                        <span className="text-[#f4f2ed]">
                          {project.appCaseStudy.demoCredentials.password}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 border-y border-white/[0.08] sm:grid-cols-2">
                  <div className="border-b border-white/[0.08] py-4 sm:border-r sm:pr-5">
                    <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#c8a46b]">
                      {t("Tools & Pipeline", "Alat & Pipeline")}
                    </div>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#f4f2ed]">
                      {project.breakdown.toolsAndPipeline}
                    </p>
                  </div>

                  <div className="border-b border-white/[0.08] py-4 sm:pl-5">
                    <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#c8a46b]">
                      {t("Consistency Approach", "Pendekatan Konsistensi")}
                    </div>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#f4f2ed]">
                      {project.breakdown.consistencyApproach[locale]}
                    </p>
                  </div>

                  <div className="border-b border-white/[0.08] py-4 sm:border-r sm:border-b-0 sm:pr-5">
                    <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#c8a46b]">
                      {t("Visual QA", "Audit Visual QA")}
                    </div>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#f4f2ed]">
                      {project.breakdown.visualQA[locale]}
                    </p>
                  </div>

                  <div className="py-4 sm:pl-5">
                    <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#c8a46b]">
                      {t("Deliverable", "Output Master")}
                    </div>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#f4f2ed]">
                      {project.breakdown.deliverable}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
