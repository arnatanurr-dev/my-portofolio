"use client";

import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Disc3,
  Film,
  Globe,
  HardDrive,
  KeyRound,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import {
  CATEGORY_FILTERS,
  PROJECTS,
  PortfolioProject,
  ProjectCategory,
  TRACK_FILTERS,
  VideoTrack,
  getDriveEmbedUrl,
  getDriveOpenUrl,
} from "@/data/projects";
import { PROFILE } from "@/data/profile";
import { useLanguage } from "@/context/LanguageContext";
import { BeforeAfterSlider } from "./BeforeAfterSlider";

function UrlFilterSync({
  onSync,
}: {
  onSync: (track: VideoTrack | null, cat: ProjectCategory | null) => void;
}) {
  const searchParams = useSearchParams();
  const trackParam = searchParams.get("track") as VideoTrack | null;
  const catParam = searchParams.get("category") as ProjectCategory | null;

  useEffect(() => {
    const validTrack =
      trackParam && TRACK_FILTERS.some((tr) => tr.id === trackParam)
        ? trackParam
        : null;
    const validCat =
      catParam && CATEGORY_FILTERS.some((c) => c.id === catParam)
        ? catParam
        : null;
    if (validTrack || validCat) {
      onSync(validTrack, validCat);
    }
  }, [trackParam, catParam, onSync]);

  return null;
}

export function DiscVaultClient() {
  const { locale, t } = useLanguage();

  const [selectedTrack, setSelectedTrack] = useState<"all" | VideoTrack>("all");
  const [selectedCategory, setSelectedCategory] = useState<
    "all" | ProjectCategory
  >("all");
  const [activeProject, setActiveProject] = useState<PortfolioProject>(
    PROJECTS[0]
  );
  const [sourceMode, setSourceMode] = useState<"local" | "drive">("local");
  const [isLoadingDisc, setIsLoadingDisc] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [copiedValue, setCopiedValue] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const handleCopyText = (text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedValue(text);
    window.setTimeout(() => {
      setCopiedValue((prev) => (prev === text ? null : prev));
    }, 1800);
  };

  const handleUrlSync = useCallback(
    (track: VideoTrack | null, cat: ProjectCategory | null) => {
      if (track) {
        setSelectedTrack(track);
        setSelectedCategory(cat ?? "all");
      } else if (cat) {
        setSelectedCategory(cat);
      }
    },
    []
  );

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((p) => {
      const matchTrack =
        selectedTrack === "all" || p.videoTrack === selectedTrack;
      const matchCat =
        selectedCategory === "all" || p.category === selectedCategory;
      return matchTrack && matchCat;
    });
  }, [selectedTrack, selectedCategory]);

  // Split cleanly into 16:9 Horizontal Cinema/TVC vs 9:16 Vertical Reels/Series
  const horizontalProjects = useMemo(
    () => filteredProjects.filter((p) => p.orientation === "16:9"),
    [filteredProjects]
  );

  const verticalProjects = useMemo(
    () => filteredProjects.filter((p) => p.orientation === "9:16"),
    [filteredProjects]
  );

  // Automatically sync Optical Deck 01 top player whenever active filter excludes current disc
  useEffect(() => {
    if (
      filteredProjects.length > 0 &&
      !filteredProjects.some((p) => p.id === activeProject.id)
    ) {
      if (videoRef.current && !videoRef.current.paused) {
        videoRef.current.pause();
      }
      setIsPlaying(false);
      setIsLoadingDisc(false);
      setActiveProject(filteredProjects[0]);
    }
  }, [filteredProjects, activeProject.id]);

  const activeIndexInFilter = useMemo(() => {
    const idx = filteredProjects.findIndex((p) => p.id === activeProject.id);
    return idx >= 0 ? idx : 0;
  }, [filteredProjects, activeProject]);

  const verticalScreeningIndex = useMemo(() => {
    const idx = verticalProjects.findIndex((p) => p.id === activeProject.id);
    return idx >= 0 ? idx + 1 : 1;
  }, [verticalProjects, activeProject]);

  const showBeforeAfterSection =
    (selectedTrack === "all" || selectedTrack === "photo") &&
    (selectedCategory === "all" || selectedCategory === "photo");

  useEffect(() => {
    if (activeProject.localVideo) {
      setSourceMode("local");
    } else if (getDriveEmbedUrl(activeProject)) {
      setSourceMode("drive");
    } else {
      setSourceMode("local");
    }
  }, [activeProject]);

  const handleLoadDisc = (project: PortfolioProject, scrollToStage = true) => {
    setIsLoadingDisc(true);
    setIsPlaying(false);
    setActiveProject(project);

    if (scrollToStage) {
      stageRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    window.setTimeout(() => {
      setIsLoadingDisc(false);
      if (project.localVideo && videoRef.current) {
        videoRef.current
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    }, 450);
  };

  const handlePrevDisc = () => {
    if (filteredProjects.length <= 1) return;
    const prevIdx =
      (activeIndexInFilter - 1 + filteredProjects.length) %
      filteredProjects.length;
    handleLoadDisc(filteredProjects[prevIdx], false);
  };

  const handleNextDisc = () => {
    if (filteredProjects.length <= 1) return;
    const nextIdx = (activeIndexInFilter + 1) % filteredProjects.length;
    handleLoadDisc(filteredProjects[nextIdx], false);
  };

  const handleTogglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleFullscreen = () => {
    if (videoRef.current?.requestFullscreen) {
      videoRef.current.requestFullscreen();
    }
  };

  const driveEmbed = getDriveEmbedUrl(activeProject);
  const isVerticalActive = activeProject.orientation === "9:16";
  const activeAppStudy = activeProject.appCaseStudy;
  const isAppProject = Boolean(activeAppStudy);
  const isWebAppTrack = selectedTrack === "webapp";

  return (
    <div className="mx-auto max-w-[1440px] overflow-x-clip px-4 pt-24 pb-20 sm:px-8 sm:pt-28">
      <Suspense fallback={null}>
        <UrlFilterSync onSync={handleUrlSync} />
      </Suspense>
      {/* Header Band */}
      <div className="flex flex-col items-start justify-between gap-6 border-b border-white/[0.08] pb-8 md:flex-row md:items-end">
        <div>
          <div className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#c8a46b]">
            {t("THE DISC VAULT", "THE DISC VAULT")} ·{" "}
            {String(activeIndexInFilter + 1).padStart(2, "0")} /{" "}
            {String(filteredProjects.length).padStart(2, "0")}{" "}
            {t("ARCHIVED COLLECTIONS", "KOLEKSI ARSIP")}
          </div>
          <h1 className="mt-2 font-serif text-5xl text-[#f4f2ed] sm:text-6xl">
            {t("Works Archive", "Arsip Karya")}
          </h1>
        </div>

        <a
          href={PROFILE.driveMasterUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded border border-white/[0.12] bg-[#141418] px-4 py-2.5 font-mono text-[11px] tracking-[0.08em] uppercase text-[#f4f2ed] transition-colors hover:border-[#c8a46b] hover:text-[#c8a46b]"
        >
          <span>
            {t(
              "Open Full Google Drive Archive",
              "Buka Arsip Lengkap Google Drive"
            )}
          </span>
          <ArrowUpRight size={14} />
        </a>
      </div>

      {/* Primary Production Track Switcher: All · AI Video Gen · Code-Driven · AI Automation · AI Photo · Web & Mobile Apps */}
      <div
        role="group"
        aria-label={t("Filter by production track", "Filter berdasarkan jalur produksi")}
        className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6"
      >
        {TRACK_FILTERS.map((tr) => {
          const active = selectedTrack === tr.id;
          const count =
            tr.id === "all"
              ? PROJECTS.length
              : PROJECTS.filter((p) => p.videoTrack === tr.id).length;
          return (
            <button
              key={tr.id}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setSelectedTrack(tr.id);
                setSelectedCategory("all");
                const nextList =
                  tr.id === "all"
                    ? PROJECTS
                    : PROJECTS.filter((p) => p.videoTrack === tr.id);
                if (nextList.length > 0) {
                  if (videoRef.current && !videoRef.current.paused) {
                    videoRef.current.pause();
                  }
                  setIsPlaying(false);
                  setActiveProject(nextList[0]);
                }
              }}
              className={`flex cursor-pointer flex-col items-start rounded border px-4 py-3 text-left transition-colors ${
                active
                  ? "border-[#c8a46b] bg-[#c8a46b]/12"
                  : "border-white/[0.09] bg-[#141418] hover:border-[#c8a46b]/50"
              }`}
            >
              <div className="flex w-full items-center justify-between font-mono text-[10.5px] tracking-[0.08em] uppercase">
                <span className={active ? "font-semibold text-[#c8a46b]" : "text-[#f4f2ed]"}>
                  {tr.label[locale]}
                </span>
                <span className="text-[#9a9892]">({count})</span>
              </div>
              <span className="mt-1 font-mono text-[9.5px] tracking-[0.06em] text-[#9a9892]">
                {tr.engines}
              </span>
            </button>
          );
        })}
      </div>

      {/* Secondary Category Filter Tabs */}
      <div
        className="mt-4 flex items-center gap-2 overflow-x-auto pb-2"
        role="tablist"
        aria-label={t("Filter by project category", "Filter berdasarkan kategori proyek")}
      >
        {CATEGORY_FILTERS.map((cat) => {
          const active = selectedCategory === cat.id;
          const baseList =
            selectedTrack === "all"
              ? PROJECTS
              : PROJECTS.filter((p) => p.videoTrack === selectedTrack);
          const count =
            cat.id === "all"
              ? baseList.length
              : baseList.filter((p) => p.category === cat.id).length;
          if (cat.id !== "all" && count === 0) return null;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setSelectedCategory(cat.id);
                const nextList =
                  cat.id === "all"
                    ? baseList
                    : baseList.filter((p) => p.category === cat.id);
                if (nextList.length > 0) {
                  if (videoRef.current && !videoRef.current.paused) {
                    videoRef.current.pause();
                  }
                  setIsPlaying(false);
                  setActiveProject(nextList[0]);
                }
              }}
              className={`shrink-0 cursor-pointer rounded border px-3 py-1 font-mono text-[10.5px] tracking-[0.06em] transition-colors ${
                active
                  ? "border-[#c8a46b] bg-[#c8a46b] font-semibold text-[#0b0b0e]"
                  : "border-white/[0.1] bg-[#141418] text-[#9a9892] hover:border-[#c8a46b]/60 hover:text-[#f4f2ed]"
              }`}
            >
              {cat.label[locale]} ({count})
            </button>
          );
        })}
      </div>

      {/* ACTIVE CINEMA PROJECTION STAGE + PRODUCTION BREAKDOWN SPLIT (7:5) */}
      <div
        ref={stageRef}
        className="mt-8 grid scroll-mt-24 grid-cols-1 gap-6 lg:grid-cols-12"
      >
        {/* Left 7 Cols: Recessed Dark Cinema Screening Stage + Counter 01/14 & Prev/Next */}
        <div className="flex flex-col justify-between rounded border border-white/[0.08] bg-[#141418] p-4 sm:p-6 lg:col-span-7">
          <div>
            {/* Top Telemetry: App Demo / Screening Counter */}
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] tracking-[0.1em] uppercase">
              <div className="inline-flex items-center gap-2 text-[#c8a46b]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#c8a46b]" />
                <span>
                  {isAppProject
                    ? t("APP DEMO", "DEMO APLIKASI")
                    : t("SCREENING", "TAYANG")}{" "}
                  {String(activeIndexInFilter + 1).padStart(2, "0")} /{" "}
                  {String(filteredProjects.length).padStart(2, "0")}
                </span>
                <span className="text-white/25">·</span>
                <span className="text-[#d1c5b5]">
                  {activeAppStudy
                    ? activeAppStudy.buildCode
                    : activeProject.discNumber}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="rounded border border-[#c8a46b]/45 bg-[#0b0b0e] px-2 py-0.5 text-[9.5px] text-[#c8a46b]">
                  {isAppProject
                    ? activeProject.categoryLabel[locale]
                    : activeProject.trackLabel[locale]}
                </span>
                <span className="hidden rounded border border-white/[0.1] bg-[#0b0b0e] px-2 py-0.5 text-[9.5px] text-[#d1c5b5] sm:inline">
                  {activeProject.productionMethod[locale]}
                </span>
                <span className="text-[#9a9892]">
                  {activeProject.aspectRatio}
                </span>
              </div>
            </div>

            {/* Viewport Frame (Minimalist Window Chrome for Web Apps / Cinema Frame for Video) */}
            <div className="overflow-hidden rounded border border-white/[0.1] bg-[#0b0b0e]">
              {activeAppStudy?.chromeLabel && (
                <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#101014] px-3.5 py-2">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2 w-2 rounded-full bg-white/15" />
                    <span className="h-2 w-2 rounded-full bg-white/15" />
                    <span className="h-2 w-2 rounded-full bg-white/15" />
                  </div>
                  <span className="rounded border border-white/[0.08] bg-[#0b0b0e] px-3 py-0.5 font-mono text-[10px] tracking-[0.04em] text-[#9a9892]">
                    {activeAppStudy.chromeLabel}
                  </span>
                  <span className="w-9" aria-hidden="true" />
                </div>
              )}

              <div className="relative flex aspect-video w-full items-center justify-center overflow-hidden bg-[#0b0b0e]">
                <div
                  className="pointer-events-none absolute inset-x-0 -bottom-8 z-10 h-20 opacity-45"
                  style={{
                    background:
                      "radial-gradient(ellipse at 50% 100%, rgba(200,164,107,0.4), transparent 72%)",
                  }}
                />

                {isLoadingDisc ? (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[#0b0b0e]">
                    <Disc3 size={36} className="animate-spin text-[#c8a46b]" />
                    <span className="mt-3 font-mono text-[11px] tracking-[0.12em] uppercase text-[#d1c5b5]">
                      {isAppProject
                        ? t("Loading App Walkthrough…", "Memuat Demo Aplikasi…")
                        : t("Spinning Optical Deck…", "Memutar Proyektor Optik…")}
                    </span>
                  </div>
                ) : sourceMode === "drive" && driveEmbed ? (
                  <iframe
                    key={driveEmbed}
                    src={driveEmbed}
                    title={`${activeProject.title} Google Drive Player`}
                    className="h-full w-full border-0"
                    allow="autoplay; fullscreen"
                    allowFullScreen
                  />
                ) : activeProject.localVideo ? (
                  <video
                    ref={videoRef}
                    key={activeProject.localVideo}
                    src={activeProject.localVideo}
                    poster={activeProject.thumbnail}
                    preload="metadata"
                    controls
                    playsInline
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    className={`h-full w-full bg-[#0b0b0e] ${
                      isVerticalActive ? "object-contain" : "object-contain"
                    }`}
                  />
                ) : (
                  <img
                    src={activeProject.thumbnail}
                    alt={activeProject.title}
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
            </div>

            {/* Prev / Status / Next Row */}
            <div className="mt-4 flex items-center justify-between gap-2 sm:gap-3">
              <button
                type="button"
                onClick={handlePrevDisc}
                disabled={filteredProjects.length <= 1}
                className="inline-flex min-h-[38px] cursor-pointer items-center gap-1 rounded border border-white/[0.1] bg-[#0b0b0e] px-2.5 py-1.5 font-mono text-[10px] tracking-[0.06em] uppercase text-[#d1c5b5] transition-colors hover:border-[#c8a46b] hover:text-[#f4f2ed] disabled:cursor-not-allowed disabled:opacity-40 sm:px-3 sm:text-[10.5px]"
              >
                <ChevronLeft size={13} />
                <span>{t("Prev", "Prev")}</span>
                <span className="hidden sm:inline">
                  {isAppProject ? t("App", "App") : t("Disc", "")}
                </span>
              </button>

              <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-[#0b0b0e] px-3 py-1.5 font-mono text-[9.5px] tracking-[0.1em] uppercase text-[#d1c5b5] sm:px-4 sm:text-[10px]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#c8a46b]" />
                <span className="hidden sm:inline">
                  {isAppProject ? "APP WALKTHROUGH" : "SCREENING DECK"}
                </span>
                <span className="hidden text-white/20 sm:inline">·</span>
                <span className="text-[#c8a46b]">
                  {isLoadingDisc ? "LOADING" : "READY"}
                </span>
              </div>

              <button
                type="button"
                onClick={handleNextDisc}
                disabled={filteredProjects.length <= 1}
                className="inline-flex min-h-[38px] cursor-pointer items-center gap-1 rounded border border-white/[0.1] bg-[#0b0b0e] px-2.5 py-1.5 font-mono text-[10px] tracking-[0.06em] uppercase text-[#d1c5b5] transition-colors hover:border-[#c8a46b] hover:text-[#f4f2ed] disabled:cursor-not-allowed disabled:opacity-40 sm:px-3 sm:text-[10.5px]"
              >
                <span>{t("Next", "Next")}</span>
                <span className="hidden sm:inline">
                  {isAppProject ? t("App", "App") : t("Disc", "")}
                </span>
                <ChevronRight size={13} />
              </button>
            </div>
          </div>

          {/* Transport & Source Controls */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5 border-t border-white/[0.08] pt-4">
            <div className="flex flex-wrap items-center gap-2">
              {activeProject.localVideo && sourceMode === "local" && (
                <>
                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded bg-[#c8a46b] px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.06em] uppercase text-[#0b0b0e]"
                  >
                    {isPlaying ? <Pause size={13} /> : <Play size={13} />}
                    <span>{isPlaying ? t("Pause", "Jeda") : t("Play", "Putar")}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleFullscreen}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-white/[0.1] bg-[#0b0b0e] px-3 py-1.5 font-mono text-[11px] tracking-[0.06em] uppercase text-[#f4f2ed] hover:border-[#c8a46b]"
                  >
                    <Maximize2 size={12} />
                    <span>Fullscreen</span>
                  </button>
                </>
              )}

              {activeProject.localVideo && driveEmbed && (
                <button
                  type="button"
                  onClick={() =>
                    setSourceMode((m) => (m === "local" ? "drive" : "local"))
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-white/[0.1] bg-[#0b0b0e] px-3 py-1.5 font-mono text-[11px] tracking-[0.06em] uppercase text-[#d1c5b5] hover:border-[#c8a46b] hover:text-[#f4f2ed]"
                >
                  {sourceMode === "local" ? (
                    <>
                      <HardDrive size={12} />
                      <span>{t("Switch to Drive HD", "Ganti ke Drive HD")}</span>
                    </>
                  ) : (
                    <>
                      <Film size={12} />
                      <span>{t("Fast Preview", "Preview Cepat")}</span>
                    </>
                  )}
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {activeAppStudy?.liveUrl && (
                <a
                  href={activeAppStudy.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded bg-[#c8a46b] px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.06em] uppercase text-[#0b0b0e] transition-opacity hover:opacity-90"
                >
                  <Globe size={13} />
                  <span>{t("Open Live Web App", "Buka Aplikasi Live")}</span>
                  <ArrowUpRight size={13} />
                </a>
              )}

              {(activeProject.driveFileId || activeProject.driveFolderId) && (
                <a
                  href={getDriveOpenUrl(activeProject)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded border border-[#c8a46b]/45 px-3 py-1.5 font-mono text-[11px] tracking-[0.06em] uppercase text-[#c8a46b] transition-colors hover:bg-[#c8a46b] hover:text-[#0b0b0e]"
                >
                  <span>
                    {t("Watch Full HD on Google Drive", "Tonton Master HD di Drive")}
                  </span>
                  <ArrowUpRight size={13} />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Right 5 Cols: Engineering Case Study Panel (Web/Mobile Apps) OR Production Breakdown Panel (Video/Photo) */}
        <div className="flex flex-col justify-between rounded border border-white/[0.08] bg-[#141418] p-6 lg:col-span-5">
          {activeAppStudy ? (
            <>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex items-center gap-2 rounded border border-white/[0.08] bg-[#0b0b0e] px-2.5 py-1 font-mono text-[10px] tracking-[0.1em] uppercase text-[#c8a46b]">
                    <span>{activeAppStudy.buildCode}</span>
                    <span className="text-white/25">·</span>
                    <span>{activeProject.categoryLabel[locale]}</span>
                    <span className="text-white/25">·</span>
                    <span className="text-[#9a9892]">{activeProject.year}</span>
                  </div>
                  <span className="rounded border border-[#c8a46b]/35 bg-[#c8a46b]/8 px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] uppercase text-[#c8a46b]">
                    {activeAppStudy.role[locale]}
                  </span>
                </div>

                <h2 className="mt-4 font-serif text-3xl text-[#f4f2ed] sm:text-4xl">
                  {activeProject.title}
                </h2>
                <p className="mt-2.5 text-[14px] leading-relaxed text-[#9a9892]">
                  {activeProject.synopsis[locale]}
                </p>

                {/* Tech Stack Pills */}
                <div className="mt-5">
                  <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#9a9892]">
                    {t("TECH STACK", "TEKNOLOGI & STACK")}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {activeAppStudy.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-white/[0.11] bg-[#0b0b0e] px-2.5 py-1 font-mono text-[10.5px] tracking-[0.03em] text-[#d1c5b5]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Core Modules & Features — 2-Column Scannable Grid */}
                <div className="mt-5">
                  <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#9a9892]">
                    {t("CORE MODULES & FEATURES", "MODUL & FITUR UTAMA")}
                  </div>
                  <ul className="mt-2.5 grid grid-cols-1 gap-x-4 gap-y-2 sm:grid-cols-2">
                    {activeAppStudy.coreModules.map((mod) => (
                      <li
                        key={mod.en}
                        className="flex items-start gap-2 text-[12.5px] leading-snug text-[#f4f2ed]"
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

                {/* Architecture & Delivery — Hairline 2-Row Spec */}
                <div className="mt-5 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                  <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-12 sm:gap-3">
                    <span className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#9a9892] sm:col-span-4">
                      {t("Architecture", "Arsitektur")}
                    </span>
                    <span className="text-[12.5px] leading-relaxed text-[#f4f2ed] sm:col-span-8">
                      {activeAppStudy.architecture[locale]}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-12 sm:gap-3">
                    <span className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#9a9892] sm:col-span-4">
                      {t("Platform & Scope", "Platform & Cakupan")}
                    </span>
                    <span className="text-[12.5px] leading-relaxed text-[#d1c5b5] sm:col-span-8">
                      {activeAppStudy.platformScope[locale]}
                    </span>
                  </div>
                </div>

                {/* Live Public Demo & Ready-to-Use Production Credentials */}
                {(activeAppStudy.liveUrl || activeAppStudy.demoCredentials) && (
                  <div className="mt-5 rounded border border-[#c8a46b]/35 bg-[#0b0b0e] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] uppercase text-[#c8a46b]">
                        <KeyRound size={12} />
                        <span>
                          {t(
                            "LIVE PRODUCTION DEMO & CREDENTIALS",
                            "AKSES DEMO LIVE PRODUCTION"
                          )}
                        </span>
                      </div>
                      {activeAppStudy.liveUrl && (
                        <a
                          href={activeAppStudy.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[10.5px] text-[#c8a46b] underline-offset-4 hover:underline"
                        >
                          <span>{t("Open App", "Buka Web")}</span>
                          <ArrowUpRight size={12} />
                        </a>
                      )}
                    </div>

                    {activeAppStudy.demoCredentials && (
                      <div className="mt-3 space-y-2.5">
                        <div>
                          <div className="font-mono text-[9.5px] tracking-[0.08em] uppercase text-[#9a9892]">
                            {t(
                              "Demo Accounts (click to copy email)",
                              "Akun Demo Siap Pakai (klik untuk salin email)"
                            )}
                          </div>
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {activeAppStudy.demoCredentials.accounts.map((acc) => {
                              const isCopied = copiedValue === acc.email;
                              return (
                                <button
                                  key={acc.email}
                                  type="button"
                                  onClick={() => handleCopyText(acc.email)}
                                  title={t("Copy email", "Salin email")}
                                  className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-white/[0.11] bg-[#141418] px-2 py-1 font-mono text-[10px] text-[#f4f2ed] transition-colors hover:border-[#c8a46b] hover:text-[#c8a46b]"
                                >
                                  <span className="text-[#c8a46b]">
                                    {acc.role[locale]}:
                                  </span>
                                  <span>{acc.email}</span>
                                  {isCopied ? (
                                    <Check size={11} className="text-[#22c55e]" />
                                  ) : (
                                    <Copy size={10} className="text-[#9a9892]" />
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-2.5">
                          <span className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#9a9892]">
                            {t("Password (all accounts)", "Kata Sandi (semua akun)")}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              handleCopyText(
                                activeAppStudy.demoCredentials!.password
                              )
                            }
                            title={t("Copy password", "Salin kata sandi")}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-[#c8a46b]/45 bg-[#141418] px-2.5 py-1 font-mono text-[11px] font-medium text-[#f4f2ed] transition-colors hover:border-[#c8a46b] hover:text-[#c8a46b]"
                          >
                            <span>{activeAppStudy.demoCredentials.password}</span>
                            {copiedValue ===
                            activeAppStudy.demoCredentials.password ? (
                              <Check size={12} className="text-[#22c55e]" />
                            ) : (
                              <Copy size={11} className="text-[#c8a46b]" />
                            )}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="mt-5 flex items-center justify-between font-mono text-[10px] tracking-[0.1em] uppercase text-[#9a9892]">
                <span>{t("ENGINEERING CASE STUDY", "STUDI KASUS APLIKASI")}</span>
                <span className="text-[#c8a46b]">
                  {activeAppStudy.footerBadge[locale]}
                </span>
              </div>
            </>
          ) : (
            <>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex items-center gap-2 rounded border border-white/[0.08] bg-[#0b0b0e] px-2.5 py-1 font-mono text-[10px] tracking-[0.1em] uppercase text-[#c8a46b]">
                    <span>{activeProject.discNumber}</span>
                    <span className="text-white/25">·</span>
                    <span>{activeProject.categoryLabel[locale]}</span>
                    <span className="text-white/25">·</span>
                    <span className="text-[#9a9892]">{activeProject.year}</span>
                  </div>
                  <span className="rounded border border-white/[0.08] bg-[#0b0b0e] px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] uppercase text-[#d1c5b5]">
                    {activeProject.productionMethod[locale]}
                  </span>
                </div>

                <h2 className="mt-4 font-serif text-3xl text-[#f4f2ed] sm:text-4xl">
                  {activeProject.title}
                </h2>
                <p className="mt-2.5 text-[14px] leading-relaxed text-[#9a9892]">
                  {activeProject.synopsis[locale]}
                </p>

                {activeProject.ndaNote && (
                  <div className="mt-3 rounded border border-[#c8a46b]/30 bg-[#0b0b0e] px-3 py-2 font-mono text-[10.5px] leading-relaxed text-[#c8a46b]">
                    NDA NOTE: {activeProject.ndaNote[locale]}
                  </div>
                )}

                {/* Gallery Strip for Automation Case Study */}
                {activeProject.galleryImages &&
                  activeProject.galleryImages.length > 0 && (
                    <div className="mt-4 grid grid-cols-3 gap-2">
                      {activeProject.galleryImages.map((img, i) => (
                        <a
                          key={img}
                          href={img}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="overflow-hidden rounded border border-white/[0.1] bg-[#0b0b0e]"
                        >
                          <img
                            src={img}
                            alt={`${activeProject.title} ${i + 1}`}
                            loading="lazy"
                            decoding="async"
                            className="aspect-video w-full object-cover transition-transform duration-300 hover:scale-105"
                          />
                        </a>
                      ))}
                    </div>
                  )}

                {/* Structured Hairline Production Rows */}
                <div className="mt-6 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                  <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-3">
                    <span className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#9a9892] sm:col-span-4">
                      {t("Tools & Pipeline", "Alat & Pipeline")}
                    </span>
                    <span className="text-[13px] leading-relaxed text-[#f4f2ed] sm:col-span-8">
                      {activeProject.breakdown.toolsAndPipeline}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-3">
                    <span className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#9a9892] sm:col-span-4">
                      {t("Consistency", "Konsistensi")}
                    </span>
                    <span className="text-[13px] leading-relaxed text-[#f4f2ed] sm:col-span-8">
                      {activeProject.breakdown.consistencyApproach[locale]}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-3">
                    <span className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#9a9892] sm:col-span-4">
                      {t("Visual QA", "Audit Visual QA")}
                    </span>
                    <span className="text-[13px] leading-relaxed text-[#f4f2ed] sm:col-span-8">
                      {activeProject.breakdown.visualQA[locale]}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-3">
                    <span className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#9a9892] sm:col-span-4">
                      {t("Deliverable", "Output Master")}
                    </span>
                    <span className="text-[13px] leading-relaxed text-[#d1c5b5] sm:col-span-8">
                      {activeProject.breakdown.deliverable}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between font-mono text-[10px] tracking-[0.1em] uppercase text-[#9a9892]">
                <span>{t("PRODUCTION SUMMARY", "RINGKASAN PRODUKSI")}</span>
                <span className="text-[#c8a46b]">
                  {activeProject.driveFileId || activeProject.driveFolderId
                    ? "GOOGLE DRIVE MASTER"
                    : "VIDEO WALKTHROUGH"}
                </span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* SECTION 01 · 16:9 WIDESCREEN CINEMA / WEB APPLICATIONS */}
      {horizontalProjects.length > 0 && (
        <section className="mt-16">
          <div className="flex flex-col items-start justify-between gap-2 border-b border-white/[0.08] pb-4 sm:flex-row sm:items-end">
            <div className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#c8a46b]">
              01 ·{" "}
              {isWebAppTrack
                ? t("WEB APPLICATIONS (16:9)", "APLIKASI WEB (16:9)")
                : t(
                    "16:9 WIDESCREEN CINEMA, TVC & WEB DEMOS",
                    "16:9 LAYAR LEBAR SINEMA, TVC & DEMO WEB"
                  )}
            </div>
            <span className="font-mono text-[10.5px] tracking-[0.12em] uppercase text-[#9a9892]">
              {horizontalProjects.length}{" "}
              {isWebAppTrack
                ? t("BUILDS", "APLIKASI")
                : t("HORIZONTAL DISCS", "PIRINGAN HORIZONTAL")}
            </span>
          </div>

          <div
            className={`mt-8 grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-8 ${
              isWebAppTrack ? "lg:grid-cols-3" : "pr-3 sm:pr-5 lg:grid-cols-3"
            }`}
          >
            {horizontalProjects.map((project) => {
              const isInProjector = activeProject.id === project.id;
              const appStudy = project.appCaseStudy;

              if (appStudy) {
                return (
                  <motion.button
                    key={project.id}
                    type="button"
                    whileHover={{ y: -4 }}
                    transition={{ type: "spring", stiffness: 220, damping: 22 }}
                    onClick={() => handleLoadDisc(project)}
                    className={`group relative flex cursor-pointer flex-col overflow-hidden rounded border bg-[#141418] text-left transition-colors ${
                      isInProjector
                        ? "border-[#c8a46b]"
                        : "border-white/[0.09] hover:border-[#c8a46b]/55"
                    }`}
                  >
                    {/* Minimalist Software Browser Chrome Bar */}
                    <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#101014] px-3.5 py-2.5">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="h-2 w-2 rounded-full bg-white/15" />
                        <span className="h-2 w-2 rounded-full bg-white/15" />
                        <span className="h-2 w-2 rounded-full bg-white/15" />
                      </div>
                      <span className="truncate rounded border border-white/[0.08] bg-[#0b0b0e] px-3 py-0.5 font-mono text-[9.5px] tracking-[0.04em] text-[#9a9892]">
                        {appStudy.chromeLabel ?? project.slug}
                      </span>
                      {isInProjector ? (
                        <span className="shrink-0 rounded bg-[#c8a46b] px-1.5 py-0.5 font-mono text-[9px] font-semibold tracking-[0.06em] uppercase text-[#0b0b0e]">
                          {t("ACTIVE", "AKTIF")}
                        </span>
                      ) : (
                        <span className="shrink-0 font-mono text-[9.5px] text-[#9a9892]">
                          {appStudy.buildCode}
                        </span>
                      )}
                    </div>

                    {/* App Dashboard Preview */}
                    <div className="relative aspect-video w-full overflow-hidden bg-[#0b0b0e]">
                      <img
                        src={project.thumbnail}
                        alt={project.title}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0e]/60 via-transparent to-transparent" />
                      <div className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#0b0b0e]/85 text-[#f4f2ed] transition-colors group-hover:border-[#c8a46b] group-hover:bg-[#c8a46b] group-hover:text-[#0b0b0e]">
                        {isInProjector ? <RotateCcw size={13} /> : <Play size={13} />}
                      </div>
                    </div>

                    {/* Software Card Footer: Title + Tech Stack Tag */}
                    <div className="flex items-center justify-between gap-3 border-t border-white/[0.08] p-4">
                      <div className="min-w-0">
                        <h3
                          className={`truncate font-serif text-2xl transition-colors ${
                            isInProjector
                              ? "text-[#c8a46b]"
                              : "text-[#f4f2ed] group-hover:text-[#c8a46b]"
                          }`}
                        >
                          {project.title}
                        </h3>
                        <div className="mt-1 font-mono text-[10px] tracking-[0.08em] uppercase text-[#9a9892]">
                          {appStudy.domain[locale]} · {project.duration} · {project.year}
                        </div>
                      </div>
                      <span className="shrink-0 rounded border border-white/[0.12] bg-[#0b0b0e] px-2.5 py-1 font-mono text-[10px] text-[#d1c5b5]">
                        {appStudy.stackTag}
                      </span>
                    </div>
                  </motion.button>
                );
              }

              return (
                <motion.button
                  key={project.id}
                  type="button"
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 220, damping: 22 }}
                  onClick={() => handleLoadDisc(project)}
                  className="group relative cursor-pointer text-left"
                >
                  {/* Peeking 3D Iridescent Optical Disc (safe inset on mobile so zero horizontal scroll!) */}
                  <div
                    className={`disc-iridescent pointer-events-none absolute top-4 right-1 z-0 h-28 w-28 rounded-full border border-[#c8a46b]/45 shadow-xl transition-transform duration-500 ease-out sm:right-0 sm:h-32 sm:w-32 ${
                      isInProjector
                        ? "translate-x-3 rotate-45 opacity-95 sm:translate-x-5"
                        : "translate-x-0 opacity-65 group-hover:translate-x-3 group-hover:rotate-45 group-hover:opacity-100 sm:group-hover:translate-x-6"
                    }`}
                  />

                  <div
                    className={`relative z-10 overflow-hidden rounded border bg-[#141418] p-3.5 transition-colors ${
                      isInProjector
                        ? "border-[#c8a46b]"
                        : "border-white/[0.09] group-hover:border-[#c8a46b]/55"
                    }`}
                  >
                    <div className="mb-2.5 flex items-center justify-between gap-2 font-mono text-[9.5px] tracking-[0.06em] uppercase">
                      <span className="truncate rounded border border-[#c8a46b]/35 bg-[#0b0b0e] px-2 py-0.5 text-[#c8a46b]">
                        {project.trackLabel[locale]}
                      </span>
                      {isInProjector ? (
                        <span className="shrink-0 rounded bg-[#c8a46b] px-1.5 py-0.5 font-semibold text-[#0b0b0e]">
                          {t("IN PROJECTOR", "DIPUTAR")}
                        </span>
                      ) : (
                        <span className="shrink-0 text-[#9a9892]">{project.discNumber}</span>
                      )}
                    </div>

                    <div className="relative aspect-video w-full overflow-hidden rounded-sm border border-white/[0.06] bg-[#0b0b0e]">
                      <img
                        src={project.thumbnail}
                        alt={project.title}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0e]/70 via-transparent to-transparent" />
                      <div className="absolute right-2.5 bottom-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#0b0b0e]/85 text-[#f4f2ed] transition-colors group-hover:border-[#c8a46b] group-hover:bg-[#c8a46b] group-hover:text-[#0b0b0e]">
                        {isInProjector ? <RotateCcw size={13} /> : <Play size={13} />}
                      </div>
                    </div>

                    <div className="mt-3 flex items-baseline justify-between gap-2">
                      <h3
                        className={`truncate font-serif text-2xl transition-colors ${
                          isInProjector
                            ? "text-[#c8a46b]"
                            : "text-[#f4f2ed] group-hover:text-[#c8a46b]"
                        }`}
                      >
                        {project.title}
                      </h3>
                      <span className="shrink-0 font-mono text-[10px] text-[#9a9892]">
                        {project.duration}
                      </span>
                    </div>
                    <div className="mt-1 font-mono text-[10px] tracking-[0.08em] uppercase text-[#9a9892]">
                      {project.categoryLabel[locale]} · {project.year}
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </section>
      )}

      {/* SECTION 02 · 9:16 VERTICAL REELS / MOBILE APPLICATIONS DECK */}
      {verticalProjects.length > 0 && (
        <section className="mt-20 border-t border-white/[0.08] pt-14">
          <div className="flex flex-col items-start justify-between gap-2 pb-8 sm:flex-row sm:items-end">
            <div>
              <div className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#c8a46b]">
                02 ·{" "}
                {isWebAppTrack
                  ? t("MOBILE APPLICATIONS (9:16)", "APLIKASI MOBILE (9:16)")
                  : t(
                      "9:16 VERTICAL REELS, SERIES & MOBILE DEMOS",
                      "9:16 DEK REELS VERTIKAL, SERIAL & DEMO MOBILE"
                    )}
              </div>
              <p className="mt-1.5 text-[13.5px] text-[#9a9892]">
                {isWebAppTrack
                  ? t(
                      "Cross-platform Flutter mobile applications with Supabase backends, real-time state, and recorded end-to-end walkthrough videos.",
                      "Aplikasi mobile Flutter lintas platform dengan backend Supabase, state real-time, dan rekaman video demo alur menyeluruh."
                    )
                  : t(
                      "Dedicated portrait deck for vertical episodic series, social commerce ads, autonomous 9:16 pipelines, and Flutter mobile app walkthroughs.",
                      "Dek potret khusus untuk serial vertikal bersambung, iklan social commerce, pipeline short 9:16 otomatis, dan demo aplikasi mobile Flutter."
                    )}
              </p>
            </div>
            <span className="font-mono text-[10.5px] tracking-[0.12em] uppercase text-[#9a9892]">
              {isWebAppTrack ? (
                <>
                  {verticalProjects.length} {t("BUILDS", "APLIKASI")}
                </>
              ) : (
                <>
                  {t("NOW SCREENING", "TAYANG")}{" "}
                  {String(verticalScreeningIndex).padStart(2, "0")} /{" "}
                  {String(verticalProjects.length).padStart(2, "0")}
                </>
              )}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5 lg:gap-6">
            {verticalProjects.map((project, idx) => {
              const isInProjector = activeProject.id === project.id;
              const appStudy = project.appCaseStudy;

              if (appStudy) {
                return (
                  <motion.button
                    key={project.id}
                    type="button"
                    whileHover={{ y: -6 }}
                    transition={{ type: "spring", stiffness: 220, damping: 22 }}
                    onClick={() => handleLoadDisc(project)}
                    className={`group relative flex cursor-pointer flex-col overflow-hidden rounded border bg-[#141418] text-left transition-colors ${
                      isInProjector
                        ? "border-[#c8a46b]"
                        : "border-white/[0.09] hover:border-[#c8a46b]/60"
                    }`}
                  >
                    {/* Clean Portrait App Screen Preview (no text obscuring bright mobile UI) */}
                    <div className="relative aspect-[9/16] w-full overflow-hidden bg-[#0b0b0e]">
                      <img
                        src={project.thumbnail}
                        alt={project.title}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#0b0b0e]/75 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0b0b0e]/80 to-transparent" />

                      <div className="absolute top-2.5 right-2.5 left-2.5 flex items-center justify-between font-mono text-[9px] tracking-[0.08em] uppercase">
                        <span className="rounded bg-[#0b0b0e]/85 px-1.5 py-0.5 text-[#c8a46b] backdrop-blur-sm">
                          {isInProjector
                            ? t("ACTIVE", "AKTIF")
                            : String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="rounded border border-white/[0.14] bg-[#0b0b0e]/85 px-1.5 py-0.5 text-[#d1c5b5] backdrop-blur-sm">
                          {project.duration}
                        </span>
                      </div>

                      <div className="absolute right-2.5 bottom-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-[#0b0b0e]/85 text-[#f4f2ed] transition-colors group-hover:border-[#c8a46b] group-hover:bg-[#c8a46b] group-hover:text-[#0b0b0e]">
                        {isInProjector ? <RotateCcw size={12} /> : <Play size={12} />}
                      </div>
                    </div>

                    {/* Dedicated Mobile Software Metadata Footer */}
                    <div className="flex flex-1 flex-col justify-between border-t border-white/[0.08] p-3.5">
                      <div>
                        <div className="font-mono text-[9.5px] tracking-[0.08em] uppercase text-[#c8a46b]">
                          {appStudy.domain[locale]}
                        </div>
                        <h3
                          className={`mt-1 font-serif text-lg leading-snug transition-colors ${
                            isInProjector
                              ? "text-[#c8a46b]"
                              : "text-[#f4f2ed] group-hover:text-[#c8a46b]"
                          }`}
                        >
                          {project.title}
                        </h3>
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-2">
                        <span className="rounded border border-white/[0.11] bg-[#0b0b0e] px-2 py-0.5 font-mono text-[9.5px] text-[#d1c5b5]">
                          {appStudy.stackTag}
                        </span>
                        <span className="font-mono text-[9px] text-[#9a9892]">
                          {appStudy.buildCode}
                        </span>
                      </div>
                    </div>
                  </motion.button>
                );
              }

              return (
                <motion.button
                  key={project.id}
                  type="button"
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 220, damping: 22 }}
                  onClick={() => handleLoadDisc(project)}
                  className={`group relative flex cursor-pointer flex-col overflow-hidden rounded border bg-[#141418] text-left transition-colors ${
                    isInProjector
                      ? "border-[#c8a46b]"
                      : "border-white/[0.09] hover:border-[#c8a46b]/60"
                  }`}
                >
                  {/* True 9:16 Vertical Portrait Frame (No ugly fake phone bezels!) */}
                  <div className="relative aspect-[9/14] w-full overflow-hidden bg-[#0b0b0e]">
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0e] via-[#0b0b0e]/25 to-transparent" />

                    {/* Top Index & Method Pill */}
                    <div className="absolute top-3 right-3 left-3 flex items-center justify-between font-mono text-[9.5px] tracking-[0.08em] uppercase">
                      <span className="rounded bg-[#0b0b0e]/85 px-2 py-0.5 text-[#c8a46b] backdrop-blur-sm">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="rounded border border-white/[0.12] bg-[#0b0b0e]/85 px-2 py-0.5 text-[#d1c5b5] backdrop-blur-sm">
                        {project.duration}
                      </span>
                    </div>

                    {/* Play Trigger & Bottom Editorial Caption */}
                    <div className="absolute right-3.5 bottom-3.5 left-3.5">
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <span className="truncate font-mono text-[9px] tracking-[0.08em] uppercase text-[#c8a46b]">
                          {project.trackLabel[locale]}
                        </span>
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/25 bg-[#0b0b0e]/80 text-[#f4f2ed] transition-colors group-hover:border-[#c8a46b] group-hover:bg-[#c8a46b] group-hover:text-[#0b0b0e]">
                          <Play size={12} />
                        </span>
                      </div>
                      <h3 className="font-serif text-xl leading-snug text-[#f4f2ed] group-hover:text-[#c8a46b]">
                        {project.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-[11.5px] text-[#9a9892]">
                        {project.subtitle[locale]}
                      </p>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </section>
      )}

      {/* SECTION 03 · INTERACTIVE BEFORE / AFTER SLIDER — AI COMMERCIAL PHOTOGRAPHY (9 CLIENTS) */}
      {showBeforeAfterSection && <BeforeAfterSlider />}
    </div>
  );
}
