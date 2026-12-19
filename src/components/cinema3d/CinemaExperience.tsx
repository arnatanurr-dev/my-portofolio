"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  ArrowUpRight,
  Camera,
  Disc3,
  FileText,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { CINEMA_DISCS, PortfolioProject, getDriveOpenUrl } from "@/data/projects";
import { PROFILE } from "@/data/profile";
import { useLanguage } from "@/context/LanguageContext";
import type { CameraMode, LoadPhase } from "./CinemaScene";
import { ProductionBreakdownModal } from "./ProductionBreakdownModal";
import { WebGLErrorBoundary } from "./WebGLErrorBoundary";

function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: false });
    if (!gl) return false;
    return true;
  } catch {
    return false;
  }
}

const CinemaScene = dynamic(
  () => import("./CinemaScene").then((m) => m.CinemaScene),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full flex-col items-center justify-center bg-[#0b0b0e] text-center">
        <div className="h-10 w-10 animate-spin rounded-full border border-white/10 border-t-[#c8a46b]" />
        <p className="mt-4 font-mono text-[11px] tracking-[0.14em] uppercase text-[#9a9892]">
          Initializing 3D Screening Room…
        </p>
      </div>
    ),
  }
);

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "00:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function CinemaExperience() {
  const { locale, t } = useLanguage();

  const [activeDisc, setActiveDisc] = useState<PortfolioProject | null>(null);
  const [pendingDisc, setPendingDisc] = useState<PortfolioProject | null>(null);
  const [hoveredDisc, setHoveredDisc] = useState<PortfolioProject | null>(null);
  const [phase, setPhase] = useState<LoadPhase>("standby");
  const [cameraMode, setCameraMode] = useState<CameraMode>("booth");
  const [liteMode, setLiteMode] = useState(false);
  const [webglSupported, setWebglSupported] = useState(true);
  const [isSceneVisible, setIsSceneVisible] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [breakdownProject, setBreakdownProject] =
    useState<PortfolioProject | null>(null);

  const heroSectionRef = useRef<HTMLElement | null>(null);
  const liteModeRef = useRef(false);
  const wasPlayingBeforeBreakdownRef = useRef(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const liteVideoRef = useRef<HTMLVideoElement | null>(null);
  const [videoEl, setVideoEl] = useState<HTMLVideoElement | null>(null);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  // Universal device detection & saved 3D/Lite preference (graceful fallback on non-WebGL, reduced-motion, Save-Data, or low-RAM devices)
  useEffect(() => {
    const hasWebGL = detectWebGLSupport();
    setWebglSupported(hasWebGL);
    if (!hasWebGL) {
      setLiteMode(true);
      return;
    }

    try {
      const saved = window.localStorage.getItem("arnata-cinema-lite");
      if (saved === "1") {
        setLiteMode(true);
        return;
      }
      if (saved === "0") {
        setLiteMode(false);
        return;
      }
    } catch {
      // ignore storage errors
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const nav = navigator as Navigator & {
      deviceMemory?: number;
      connection?: { saveData?: boolean };
    };
    const saveData = Boolean(nav.connection?.saveData);
    const veryLowMemory =
      typeof nav.deviceMemory === "number" && nav.deviceMemory <= 2;

    if (prefersReducedMotion || saveData || veryLowMemory) {
      setLiteMode(true);
    }
  }, []);

  // Pause 3D WebGL render loop when hero scrolls out of viewport or browser tab is hidden (saves battery & GPU on mobile)
  useEffect(() => {
    const el = heroSectionRef.current;
    let observer: IntersectionObserver | null = null;
    if (el && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        ([entry]) => setIsSceneVisible(entry.isIntersecting),
        { threshold: 0.05 }
      );
      observer.observe(el);
    }

    const onVisibility = () => {
      setIsTabVisible(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const handleWebGLFallback = useCallback(() => {
    // Ignore intentional WebGL context disposal triggered when user manually switches to Lite Mode
    if (liteModeRef.current) return;
    setWebglSupported(false);
    setLiteMode(true);
    if (videoRef.current) {
      videoRef.current.pause();
    }
  }, []);

  const toggleLiteMode = () => {
    if (!webglSupported) return;
    setLiteMode((prev) => {
      const next = !prev;
      liteModeRef.current = next;
      try {
        window.localStorage.setItem("arnata-cinema-lite", next ? "1" : "0");
      } catch {
        // ignore
      }
      if (next && videoRef.current) {
        videoRef.current.pause();
      }
      return next;
    });
  };

  // Initialize hidden managed HTMLVideoElement for THREE.VideoTexture (preload="none" until a disc is loaded)
  useEffect(() => {
    const v = document.createElement("video");
    v.crossOrigin = "anonymous";
    v.playsInline = true;
    v.loop = true;
    v.preload = "none";
    v.muted = true;

    const onTime = () => {
      setCurrentTime(v.currentTime || 0);
      setDuration(v.duration || 0);
    };
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("loadedmetadata", onTime);

    videoRef.current = v;
    setVideoEl(v);

    return () => {
      clearTimers();
      v.pause();
      v.removeEventListener("timeupdate", onTime);
      v.removeEventListener("loadedmetadata", onTime);
      v.src = "";
    };
  }, []);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
    if (liteVideoRef.current) {
      liteVideoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const handleSelectDisc = useCallback(
    (disc: PortfolioProject) => {
      if (phase === "ejecting" || phase === "inserting" || phase === "closing") {
        return;
      }

      // Instant smooth switch in Lite Mode (zero WebGL overhead)
      if (liteMode) {
        clearTimers();
        setActiveDisc(disc);
        setPendingDisc(null);
        setPhase("screening");
        setIsPlaying(true);
        return;
      }

      if (activeDisc?.id === disc.id && phase === "screening") {
        setCameraMode("vip");
        return;
      }

      clearTimers();
      setPendingDisc(disc);
      setCameraMode("booth");

      const hadActive = activeDisc !== null && phase === "screening";
      const ejectDelay = hadActive ? 650 : 120;

      if (hadActive) {
        setPhase("ejecting");
        if (videoRef.current) {
          videoRef.current.pause();
        }
        setIsPlaying(false);
      }

      const t1 = window.setTimeout(() => {
        setActiveDisc(null);
        setPhase("inserting");

        if (videoRef.current && disc.localVideo) {
          videoRef.current.preload = "auto";
          videoRef.current.src = disc.localVideo;
          videoRef.current.currentTime = 0;
          videoRef.current.load();
        }
      }, ejectDelay);

      const t2 = window.setTimeout(() => {
        setActiveDisc(disc);
        setPendingDisc(null);
        setPhase("closing");
      }, ejectDelay + 900);

      const t3 = window.setTimeout(() => {
        setPhase("screening");
        setCameraMode("vip");

        if (videoRef.current && disc.localVideo) {
          videoRef.current.muted = isMuted;
          videoRef.current
            .play()
            .then(() => {
              setIsPlaying(true);
            })
            .catch(() => {
              if (videoRef.current) {
                videoRef.current.muted = true;
                setIsMuted(true);
                videoRef.current
                  .play()
                  .then(() => setIsPlaying(true))
                  .catch(() => {});
              }
            });
        }
      }, ejectDelay + 1500);

      timersRef.current.push(t1, t2, t3);
    },
    [activeDisc, phase, isMuted, liteMode]
  );

  const handleEject = useCallback(() => {
    if (!activeDisc) {
      setCameraMode("booth");
      return;
    }
    clearTimers();
    if (liteMode) {
      setActiveDisc(null);
      setPendingDisc(null);
      setPhase("standby");
      setIsPlaying(false);
      return;
    }
    setCameraMode("booth");
    setPhase("ejecting");
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setIsPlaying(false);

    const t1 = window.setTimeout(() => {
      setActiveDisc(null);
      setPendingDisc(null);
      setPhase("standby");
    }, 700);
    timersRef.current.push(t1);
  }, [activeDisc, liteMode]);

  const handleTogglePlay = useCallback(() => {
    const targetVideo = liteMode ? liteVideoRef.current : videoRef.current;
    if (!targetVideo || !activeDisc) return;
    if (targetVideo.paused) {
      targetVideo
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      targetVideo.pause();
      setIsPlaying(false);
    }
  }, [activeDisc, liteMode]);

  const handleOpenBreakdown = useCallback((project: PortfolioProject) => {
    const targetVideo = liteModeRef.current
      ? liteVideoRef.current
      : videoRef.current;
    wasPlayingBeforeBreakdownRef.current = Boolean(
      targetVideo && !targetVideo.paused
    );
    if (videoRef.current && !videoRef.current.paused) {
      videoRef.current.pause();
    }
    if (liteVideoRef.current && !liteVideoRef.current.paused) {
      liteVideoRef.current.pause();
    }
    setIsPlaying(false);
    setBreakdownProject(project);
  }, []);

  const handleCloseBreakdown = useCallback(() => {
    setBreakdownProject(null);
    if (wasPlayingBeforeBreakdownRef.current) {
      wasPlayingBeforeBreakdownRef.current = false;
      const targetVideo = liteModeRef.current
        ? liteVideoRef.current
        : videoRef.current;
      if (targetVideo) {
        targetVideo
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {});
      }
    }
  }, []);

  const cycleCamera = useCallback(() => {
    setCameraMode((prev) =>
      prev === "booth" ? "vip" : prev === "vip" ? "desk" : "booth"
    );
  }, []);

  const phaseLabel = {
    standby: t(
      "PROJECTION BOOTH READY — SELECT A 3D DISC",
      "RUANG PROYEKTOR SIAP — PILIH PIRINGAN DVD 3D"
    ),
    ejecting: t("EJECTING OPTICAL DISC…", "MENGELUARKAN PIRINGAN…"),
    inserting: t(
      "LOADING DISC INTO OPTICAL TRAY…",
      "MEMASUKKAN PIRINGAN KE PROYEKTOR…"
    ),
    closing: t(
      "CALIBRATING LENS & DIMMING THEATER…",
      "MENYALAKAN LENSA & MEREDUPKAN BIOSKOP…"
    ),
    screening: t("NOW SCREENING · 24 FPS · 16:9", "SEDANG TAYANG · 24 FPS · 16:9"),
  }[phase];

  const cameraLabel = {
    booth: t("Booth View", "Ruang Proyektor"),
    vip: t("VIP Seat", "Kursi VIP"),
    desk: t("Disc Desk", "Meja DVD"),
  }[cameraMode];

  const activeDiscIndex = activeDisc
    ? CINEMA_DISCS.findIndex((d) => d.id === activeDisc.id) + 1
    : 0;

  const liteStage = (
    <div className="absolute inset-0 top-16 flex items-center justify-center bg-[#0b0b0e] px-5 pb-36 pt-24 sm:px-10">
      <div className="relative aspect-video w-full max-w-4xl overflow-hidden rounded border border-white/[0.12] bg-[#141418] shadow-2xl">
        {activeDisc && activeDisc.localVideo ? (
          <video
            ref={liteVideoRef}
            key={activeDisc.localVideo}
            src={activeDisc.localVideo}
            poster={activeDisc.thumbnail}
            preload="metadata"
            autoPlay
            loop
            playsInline
            muted={isMuted}
            onTimeUpdate={(e) => {
              setCurrentTime(e.currentTarget.currentTime || 0);
              setDuration(e.currentTarget.duration || 0);
            }}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            className="h-full w-full bg-[#0b0b0e] object-contain"
          />
        ) : (
          <div className="relative flex h-full w-full flex-col items-center justify-center bg-[#0b0b0e] p-6 text-center">
            <img
              src="/thumbnails/the-last-archivist.jpg"
              alt="The Last Archivist Cinema Poster"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover opacity-35"
            />
            <div className="relative z-10">
              <div className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-[#c8a46b]">
                {t(
                  "LITE SCREENING MODE · ZERO-GPU PLAYBACK",
                  "MODE RINGAN · PEMUTARAN HEMAT PERFORMA"
                )}
              </div>
              <h2 className="mt-2 font-serif text-3xl text-[#f4f2ed] sm:text-5xl">
                {t(
                  "Select a Disc Below to Screen",
                  "Pilih Piringan di Bawah untuk Diputar"
                )}
              </h2>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      <section
        ref={heroSectionRef}
        aria-label={t("Interactive 3D Cinema Screening Room", "Ruang Bioskop 3D Interaktif")}
        className="relative h-dvh min-h-[600px] w-full overflow-hidden bg-[#08080b] pt-16 sm:min-h-[680px]"
      >
        {/* REAL-TIME 3D CINEMA AUDITORIUM OR ZERO-GPU LITE MODE STAGE */}
        {!liteMode && webglSupported ? (
          <WebGLErrorBoundary
            onFallback={handleWebGLFallback}
            fallback={liteStage}
          >
            <div className="absolute inset-0 top-16">
              <CinemaScene
                discs={CINEMA_DISCS}
                activeDiscId={activeDisc?.id ?? null}
                pendingDiscId={pendingDisc?.id ?? null}
                phase={phase}
                cameraMode={cameraMode}
                isPlaying={isPlaying}
                isMuted={isMuted}
                paused={!isSceneVisible || !isTabVisible || Boolean(breakdownProject)}
                videoEl={videoEl}
                locale={locale}
                onSelectDisc={handleSelectDisc}
                onHoverDisc={setHoveredDisc}
                onContextLost={handleWebGLFallback}
              />
            </div>
          </WebGLErrorBoundary>
        ) : (
          liteStage
        )}

        {/* Subtle Vignette Framing */}
        <div
          className="pointer-events-none absolute inset-0 top-16"
          style={{
            background:
              "radial-gradient(circle at 50% 45%, transparent 48%, rgba(8, 8, 11, 0.72) 100%)",
          }}
        />

        {/* TOP RESPONSIVE OVERLAY BAR (Zero horizontal overlap on 375px mobile & tablets!) */}
        <div className="pointer-events-none absolute top-20 right-4 left-4 z-20 flex flex-col gap-3 sm:top-24 sm:right-8 sm:left-8 md:flex-row md:items-start md:justify-between">
          {/* Left Editorial Identity */}
          <div
            className={`max-w-md transition-opacity duration-700 ${
              !liteMode && cameraMode === "vip" && phase === "screening"
                ? "opacity-0"
                : "opacity-100"
            }`}
          >
            <div className="font-mono text-[9.5px] tracking-[0.12em] uppercase text-[#c8a46b] sm:text-[10px] sm:tracking-[0.14em]">
              {PROFILE.role[locale]}
            </div>
            <h1 className="mt-1 font-serif text-3xl leading-none tracking-[-0.015em] text-[#f4f2ed] sm:mt-1.5 sm:text-5xl">
              {PROFILE.name}
            </h1>
            <p className="mt-1.5 hidden max-w-sm text-[13px] leading-relaxed text-[#9a9892] md:block">
              {liteMode
                ? t(
                    "Lite Mode active for smooth playback on any device. Switch back to 3D Cinema anytime.",
                    "Mode Ringan aktif untuk pemutaran mulus di segala perangkat. Kembali ke 3D Bioskop kapan saja."
                  )
                : t(
                    "Click any 3D DVD disc on the booth racks to load the optical projector and fly into the screening room.",
                    "Klik piringan DVD 3D di rak kiri/kanan proyektor untuk memuat film dan terbang masuk ke kursi VIP bioskop."
                  )}
            </p>
          </div>

          {/* Right Telemetry + 3D / Lite Mode Switch */}
          <div className="pointer-events-auto flex flex-col items-start gap-2 md:items-end">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 md:justify-end">
              <button
                type="button"
                onClick={toggleLiteMode}
                disabled={!webglSupported}
                aria-pressed={liteMode}
                className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded border border-white/[0.12] bg-[#0b0b0e]/85 px-2.5 py-1.5 font-mono text-[9.5px] tracking-[0.08em] uppercase text-[#d1c5b5] backdrop-blur-md transition-colors hover:border-[#c8a46b] hover:text-[#f4f2ed] disabled:cursor-default disabled:opacity-75 sm:text-[10px]"
                title={t(
                  "Toggle between Full 3D Cinema and lightweight playback",
                  "Ganti antara 3D Bioskop Penuh dan Mode Ringan"
                )}
              >
                <Sparkles size={11} aria-hidden="true" className="text-[#c8a46b]" />
                <span>
                  {!webglSupported
                    ? t("Lite Mode (Auto)", "Mode Ringan (Otomatis)")
                    : liteMode
                    ? t("3D: Lite", "3D: Ringan")
                    : t("3D Cinema: ON", "3D Bioskop: AKTIF")}
                </span>
              </button>

              <div
                aria-live="polite"
                className="inline-flex min-h-[34px] items-center gap-2 rounded border border-white/[0.1] bg-[#0b0b0e]/85 px-2.5 py-1.5 font-mono text-[9.5px] tracking-[0.08em] uppercase text-[#f4f2ed] backdrop-blur-md sm:px-3 sm:text-[10px]"
              >
                <span
                  className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                    phase === "screening"
                      ? "animate-pulse bg-[#c8a46b]"
                      : "bg-[#c8a46b]/60"
                  }`}
                />
                <span className="max-w-[210px] truncate sm:max-w-none">
                  {activeDiscIndex > 0
                    ? `${String(activeDiscIndex).padStart(2, "0")} / 0${CINEMA_DISCS.length} · `
                    : ""}
                  {phaseLabel}
                </span>
              </div>
            </div>

            {hoveredDisc && !liteMode && (
              <div className="hidden rounded border border-[#c8a46b]/35 bg-[#0b0b0e]/85 px-3 py-1 font-mono text-[10px] tracking-[0.08em] text-[#d1c5b5] backdrop-blur-md md:block">
                {hoveredDisc.discNumber} · {hoveredDisc.title} ·{" "}
                {hoveredDisc.productionMethod[locale]}
              </div>
            )}
          </div>
        </div>

        {/* BOTTOM FLOATING CINEMA CONSOLE HUD & QUICK DISC BAR */}
        <div className="absolute right-0 bottom-3 left-0 z-20 mx-auto max-w-[1380px] px-3 sm:bottom-6 sm:px-8">
          {/* Quick Disc Selector Strip: Single-row swipeable rail on mobile/tablet so 3D view stays tall & clear; crisp 8-col grid on desktop */}
          {(liteMode || !(cameraMode === "vip" && phase === "screening")) && (
            <div className="mb-2 flex snap-x items-center gap-1.5 overflow-x-auto pb-1 lg:grid lg:grid-cols-8 lg:overflow-visible lg:pb-0">
              {CINEMA_DISCS.map((disc) => {
                const isActive = activeDisc?.id === disc.id;
                const isLoading = pendingDisc?.id === disc.id;
                return (
                  <button
                    key={disc.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleSelectDisc(disc)}
                    className={`group flex min-h-[36px] shrink-0 snap-start cursor-pointer items-center gap-1.5 rounded border px-3 py-1.5 font-mono text-[10px] tracking-[0.04em] transition-all backdrop-blur-md lg:min-w-0 lg:px-2.5 ${
                      isActive
                        ? "border-[#c8a46b] bg-[#c8a46b] font-semibold text-[#0b0b0e]"
                        : isLoading
                        ? "border-[#c8a46b]/70 bg-[#141418]/90 text-[#c8a46b]"
                        : "border-white/[0.1] bg-[#0b0b0e]/80 text-[#d1c5b5] hover:border-[#c8a46b]/60 hover:text-[#f4f2ed]"
                    }`}
                  >
                    <Disc3
                      size={12}
                      className={`shrink-0 ${
                        isActive && isPlaying ? "animate-spin" : ""
                      }`}
                    />
                    <span className="max-w-[140px] truncate lg:max-w-none">{disc.title}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Main Optical Projector Deck Control Console */}
          <div className="flex flex-col justify-between gap-2.5 rounded border border-white/[0.1] bg-[#0b0b0e]/90 px-3.5 py-2.5 backdrop-blur-md sm:flex-row sm:flex-wrap sm:items-center sm:gap-3 sm:px-5 sm:py-3">
            <div className="flex min-w-0 items-center gap-3">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#c8a46b]" />
              <div className="min-w-0">
                <div className="truncate font-serif text-lg leading-tight text-[#f4f2ed] sm:text-xl">
                  {activeDisc
                    ? `${activeDisc.discNumber} — ${activeDisc.title}`
                    : t(
                        "No Disc Loaded — Select Any 3D Film Disc",
                        "Belum Ada Film — Pilih Piringan DVD 3D"
                      )}
                </div>
                <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#9a9892]">
                  {activeDisc
                    ? `${activeDisc.productionMethod[locale]} · ${formatTime(
                        currentTime
                      )} / ${formatTime(duration)}`
                    : t(
                        "OPTICAL DECK MODEL AR-01 · READY",
                        "PROYEKTOR OPTIK MODEL AR-01 · SIAP"
                      )}
                </div>
              </div>
            </div>

            {/* Hardware Transport Buttons + Dual CTA in Standby */}
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {activeDisc ? (
                <>
                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded bg-[#c8a46b] px-3 py-1.5 font-mono text-[11px] font-medium tracking-[0.06em] uppercase text-[#0b0b0e] transition-transform active:translate-y-[1px]"
                  >
                    {isPlaying ? <Pause size={13} /> : <Play size={13} />}
                    <span>{isPlaying ? t("Pause", "Jeda") : t("Play", "Putar")}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsMuted((m) => !m)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-white/[0.12] bg-[#141418] px-2.5 py-1.5 font-mono text-[11px] tracking-[0.06em] uppercase text-[#f4f2ed] transition-colors hover:border-[#c8a46b]"
                  >
                    {isMuted ? <VolumeX size={13} /> : <Volume2 size={13} />}
                    <span className="hidden sm:inline">
                      {isMuted ? t("Muted", "Bisu") : t("Sound", "Suara")}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={handleEject}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-white/[0.12] bg-[#141418] px-2.5 py-1.5 font-mono text-[11px] tracking-[0.06em] uppercase text-[#f4f2ed] transition-colors hover:border-[#c8a46b]"
                  >
                    <RotateCcw size={13} />
                    <span>{t("Eject", "Keluarkan")}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleOpenBreakdown(activeDisc)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-white/[0.12] bg-[#141418] px-2.5 py-1.5 font-mono text-[11px] tracking-[0.06em] uppercase text-[#f4f2ed] transition-colors hover:border-[#c8a46b]"
                  >
                    <FileText size={13} />
                    <span>{t("Breakdown", "Detail")}</span>
                  </button>

                  <a
                    href={getDriveOpenUrl(activeDisc)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded border border-[#c8a46b]/45 bg-[#141418] px-2.5 py-1.5 font-mono text-[11px] tracking-[0.06em] uppercase text-[#c8a46b] transition-colors hover:bg-[#c8a46b] hover:text-[#0b0b0e]"
                  >
                    <span>Drive HD</span>
                    <ArrowUpRight size={13} />
                  </a>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => handleSelectDisc(CINEMA_DISCS[0])}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded bg-[#c8a46b] px-4 py-1.5 font-mono text-[11px] font-medium tracking-[0.08em] uppercase text-[#0b0b0e] transition-transform active:translate-y-[1px]"
                  >
                    <Play size={13} />
                    <span>{t("Load Showreel Disc", "Putar Disc Showreel")}</span>
                  </button>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 rounded border border-white/[0.16] bg-[#141418] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.08em] uppercase text-[#f4f2ed] transition-colors hover:border-[#c8a46b] hover:text-[#c8a46b]"
                  >
                    <span>{t("Start a Brief", "Mulai Brief")}</span>
                  </Link>
                </>
              )}

              {!liteMode && (
                <button
                  type="button"
                  onClick={cycleCamera}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-white/[0.12] bg-[#141418] px-2.5 py-1.5 font-mono text-[11px] tracking-[0.06em] uppercase text-[#d1c5b5] transition-colors hover:border-[#c8a46b] hover:text-[#f4f2ed]"
                  title={t("Switch 3D Camera Angle", "Ganti Sudut Kamera 3D")}
                >
                  <Camera size={13} />
                  <span>{cameraLabel}</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Production Breakdown Drawer + Google Drive HD Player */}
        <ProductionBreakdownModal
          project={breakdownProject}
          onClose={handleCloseBreakdown}
        />
      </section>

      {/* STATUS & CONVERSION TRANSITION STRIP (One47 + Dual CTA Pattern) */}
      <div className="border-y border-white/[0.08] bg-[#0e0e12]">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <div className="inline-flex items-center gap-2.5 font-mono text-[10.5px] tracking-[0.12em] uppercase text-[#d1c5b5]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#c8a46b]" />
            <span>
              {t(
                "AVAILABLE FOR NEW PROJECTS · JAKARTA, ID · RESPONSE < 24H",
                "TERSEDIA UNTUK PROYEK BARU · JAKARTA, ID · BALAS < 24 JAM"
              )}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={toggleLiteMode}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-white/[0.1] bg-[#141418] px-3 py-1.5 font-mono text-[10px] tracking-[0.1em] uppercase text-[#9a9892] transition-colors hover:border-[#c8a46b] hover:text-[#f4f2ed]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#c8a46b]" />
              <span>
                {liteMode
                  ? t("3D CINEMA: LITE MODE", "3D BIOSKOP: MODE RINGAN")
                  : t("3D CINEMA: ON | LITE MODE", "3D BIOSKOP: AKTIF | RINGAN")}
              </span>
            </button>

            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 rounded bg-[#c8a46b] px-3.5 py-1.5 font-mono text-[10.5px] font-semibold tracking-[0.08em] uppercase text-[#0b0b0e] transition-transform active:translate-y-[1px]"
            >
              <span>{t("Explore Disc Vault", "Buka Disc Vault")}</span>
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded border border-white/[0.14] px-3.5 py-1.5 font-mono text-[10.5px] tracking-[0.08em] uppercase text-[#f4f2ed] transition-colors hover:border-[#c8a46b] hover:text-[#c8a46b]"
            >
              <span>{t("Start a Brief", "Mulai Brief")}</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
