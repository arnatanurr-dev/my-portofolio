import { BilingualText } from "./profile";

export type ProjectCategory =
  | "commercial"
  | "film-series"
  | "product-motion"
  | "explainer"
  | "automation"
  | "photo";

export type VideoTrack = "generative" | "code" | "automation" | "photo";

export interface PortfolioProject {
  id: string;
  discNumber: string;
  slug: string;
  title: string;
  subtitle: BilingualText;
  category: ProjectCategory;
  categoryLabel: BilingualText;
  videoTrack: VideoTrack;
  trackLabel: BilingualText;
  year: string;
  duration: string;
  aspectRatio: string;
  orientation: "16:9" | "9:16";
  productionMethod: BilingualText;
  ndaNote?: BilingualText;
  featuredInCinema: boolean;
  rackSide?: "left" | "right";
  rackIndex?: number;
  accentHex: string;
  /** Local fast-loading MP4 optimized for 3D Cinema VideoTexture & instant preview */
  localVideo?: string;
  /** Authentic poster frame extracted via FFmpeg from the project's own video */
  thumbnail: string;
  /** Additional gallery images (used for AI Automation architecture documentation) */
  galleryImages?: string[];
  /** Real Google Drive File ID (for Full HD iframe preview / direct open) */
  driveFileId?: string;
  /** Real Google Drive Folder ID (for multi-episode series or client folders) */
  driveFolderId?: string;
  synopsis: BilingualText;
  breakdown: {
    toolsAndPipeline: string;
    consistencyApproach: BilingualText;
    visualQA: BilingualText;
    deliverable: string;
  };
}

export function getDriveEmbedUrl(project: PortfolioProject): string | null {
  if (project.driveFileId) {
    return `https://drive.google.com/file/d/${project.driveFileId}/preview`;
  }
  return null;
}

export function getDriveOpenUrl(project: PortfolioProject): string {
  if (project.driveFileId) {
    return `https://drive.google.com/file/d/${project.driveFileId}/view`;
  }
  if (project.driveFolderId) {
    return `https://drive.google.com/drive/folders/${project.driveFolderId}`;
  }
  return "https://drive.google.com/drive/folders/19yhGXnTHH8mN7nYX97GrW-FJWR-NO6nd";
}

export const TRACK_FILTERS: {
  id: "all" | VideoTrack;
  label: BilingualText;
  engines: string;
}[] = [
  {
    id: "all",
    label: { en: "All Tracks", id: "Semua Jalur" },
    engines: "ALL ARCHIVES",
  },
  {
    id: "generative",
    label: { en: "AI Video Generation", id: "AI Video Generation" },
    engines: "Cinema · TVC · Drama · Product",
  },
  {
    id: "code",
    label: { en: "Code-Driven Video", id: "Video Berbasis Kode" },
    engines: "Motion · Series · Explainers",
  },
  {
    id: "automation",
    label: { en: "AI Automation", id: "Otomatisasi AI" },
    engines: "Autonomous Pipeline · NDA Docs",
  },
  {
    id: "photo",
    label: { en: "AI Commercial Photo", id: "Foto Komersial AI" },
    engines: "9 Clients · Before / After",
  },
];

export const CATEGORY_FILTERS: {
  id: "all" | ProjectCategory;
  label: BilingualText;
}[] = [
  { id: "all", label: { en: "All Discs", id: "Semua Piringan" } },
  {
    id: "commercial",
    label: { en: "Commercial & TVC", id: "Iklan & TVC" },
  },
  {
    id: "film-series",
    label: { en: "Film, Drama & Series", id: "Film, Drama & Serial" },
  },
  {
    id: "product-motion",
    label: { en: "Product & Motion", id: "Produk & Motion" },
  },
  {
    id: "explainer",
    label: { en: "Code Explainer", id: "Video Explainer" },
  },
  {
    id: "automation",
    label: { en: "AI Automation", id: "Otomatisasi AI" },
  },
  {
    id: "photo",
    label: { en: "AI Commercial Photo", id: "Foto Komersial AI" },
  },
];

export const PROJECTS: PortfolioProject[] = [
  // ========================
  // LEFT RACK (4 FEATURED CINEMA DISCS)
  // ========================
  {
    id: "the-last-archivist",
    discNumber: "DISC 01",
    slug: "the-last-archivist",
    title: "The Last Archivist",
    subtitle: {
      en: "Atmospheric AI Short Film",
      id: "Film Pendek Sinematik AI",
    },
    category: "film-series",
    categoryLabel: { en: "AI Short Film", id: "Film Pendek AI" },
    videoTrack: "generative",
    trackLabel: { en: "AI Video Generation", id: "AI Video Generation" },
    year: "2026",
    duration: "00:54",
    aspectRatio: "16:9",
    orientation: "16:9",
    productionMethod: { en: "Full AI Cinema", id: "Sinema AI Penuh" },
    featuredInCinema: true,
    rackSide: "left",
    rackIndex: 0,
    accentHex: "#c8a46b",
    localVideo: "/videos/the-last-archivist.mp4",
    thumbnail: "/thumbnails/the-last-archivist.jpg",
    driveFileId: "1rTg1GiHM5mu-btdX5eOmFONxqAI7S6Dk",
    synopsis: {
      en: "A cinematic AI short film built around disciplined character continuity, moody volumetric lighting, and multi-shot Image-to-Video camera choreography inside an atmospheric archival world.",
      id: "Film pendek sinematik AI yang dibangun dengan kontinuitas karakter ketat, pencahayaan volumetrik dramatis, serta koreografi kamera Image-to-Video lintas adegan di dunia arsip atmosferik.",
    },
    breakdown: {
      toolsAndPipeline:
        "AI Video Generation · Image-to-Video (I2V) · Locked Keyframe Pipeline · Cinema Color Grade",
      consistencyApproach: {
        en: "Strict character visual DNA paired with locked master location keyframes across consecutive scenes.",
        id: "Identitas visual karakter terkunci dipadukan dengan keyframe lokasi master di seluruh adegan berurutan.",
      },
      visualQA: {
        en: "Frame-by-frame audit eliminating facial morphing, hand artifacts, and erratic camera drift prior to master export.",
        id: "Audit frame-per-frame untuk menghilangkan distorsi wajah, artefak anatomi, dan guncangan kamera sebelum ekspor master.",
      },
      deliverable:
        "1080P Master + Production Folder (Storyboard, Scene Breakdown, Audio VO/SFX, Keyframes)",
    },
  },
  {
    id: "megan-water-tvc",
    discNumber: "DISC 02",
    slug: "megan-water-tvc",
    title: "MEGAN WATER TVC",
    subtitle: {
      en: "Commercial Beverage Spot · 1080P Master",
      id: "Iklan Komersial Minuman · Master 1080P",
    },
    category: "commercial",
    categoryLabel: { en: "Commercial TVC", id: "Iklan TVC" },
    videoTrack: "generative",
    trackLabel: { en: "AI Video Generation", id: "AI Video Generation" },
    year: "2026",
    duration: "01:17",
    aspectRatio: "16:9",
    orientation: "16:9",
    productionMethod: { en: "I2V Commercial", id: "Iklan I2V" },
    featuredInCinema: true,
    rackSide: "left",
    rackIndex: 1,
    accentHex: "#9ab6c9",
    localVideo: "/videos/megan-water-tvc.mp4",
    thumbnail: "/thumbnails/megan-water-tvc.jpg",
    driveFileId: "1WFDnida-fUcdvrNAoOmYOQCPxnBaVVIO",
    synopsis: {
      en: "High-impact commercial TVC crafted with synthetic fluid dynamics, crisp product label fidelity, and broadcast-ready pacing for commercial brand deployment.",
      id: "Iklan komersial TVC berdampak tinggi dengan simulasi dinamika air generatif, presisi label produk, dan ritme editing siap siar untuk kebutuhan brand.",
    },
    breakdown: {
      toolsAndPipeline:
        "AI Video Generation · Commercial I2V Pipeline · Broadcast Post-Production",
      consistencyApproach: {
        en: "Product geometry & label preservation anchored via reference keyframes and disciplined lighting direction.",
        id: "Preservasi bentuk botol & label produk dijaga melalui keyframe referensi dan arah pencahayaan terukur.",
      },
      visualQA: {
        en: "Systematic visual iterations minimizing liquid physics flicker and preserving brand readability.",
        id: "Iterasi visual sistematis untuk menstabilkan fisika percikan air dan menjaga keterbacaan label brand.",
      },
      deliverable:
        "1080P TVC Master + Production Folder (Storyboard, Scene Breakdown, Audio VO/SFX)",
    },
  },
  {
    id: "jakqua-commercial",
    discNumber: "DISC 03",
    slug: "jakqua-commercial",
    title: "JAKQUA Commercial",
    subtitle: {
      en: "Final Master Commercial Campaign",
      id: "Kampanye Iklan Komersial Master Final",
    },
    category: "commercial",
    categoryLabel: { en: "Commercial TVC", id: "Iklan TVC" },
    videoTrack: "generative",
    trackLabel: { en: "AI Video Generation", id: "AI Video Generation" },
    year: "2026",
    duration: "02:43",
    aspectRatio: "16:9",
    orientation: "16:9",
    productionMethod: { en: "I2V Commercial", id: "Iklan I2V" },
    featuredInCinema: true,
    rackSide: "left",
    rackIndex: 2,
    accentHex: "#b8c7d4",
    localVideo: "/videos/jakqua-commercial.mp4",
    thumbnail: "/thumbnails/jakqua-commercial.jpg",
    driveFileId: "1Zmnh44ig_AUML2rPk5PfY9liZXeRS6Fu",
    synopsis: {
      en: "Full commercial production combining lifestyle human talent sequences, brand storytelling beats, and polished post-production finishing engineered through AI video orchestration.",
      id: "Produksi iklan komersial penuh yang memadukan adegan talenta lifestyle, alur cerita brand, dan penyelesaian pascaproduksi rapi melalui orkestrasi video AI.",
    },
    breakdown: {
      toolsAndPipeline:
        "AI Video Generation · Talent Direction Pipeline · Commercial Sound & Edit",
      consistencyApproach: {
        en: "Unified style reference and multi-shot character lighting continuity across outdoor and studio shots.",
        id: "Referensi gaya seragam dan kontinuitas pencahayaan karakter di seluruh shot outdoor maupun studio.",
      },
      visualQA: {
        en: "Strict anatomical and micro-expression verification on every talent shot before final master assembly.",
        id: "Verifikasi ketat anatomi dan ekspresi mikro di setiap shot talenta sebelum penyusunan master akhir.",
      },
      deliverable:
        "Full HD Commercial Master + Production Folder (Storyboard, Scene Breakdown, Audio VO/SFX)",
    },
  },
  {
    id: "aethelgard-watch",
    discNumber: "DISC 04",
    slug: "aethelgard-watch",
    title: "Aethelgard Watch",
    subtitle: {
      en: "Luxury Horology AI Product Film",
      id: "Film Produk Jam Tangan Mewah AI",
    },
    category: "product-motion",
    categoryLabel: { en: "AI Product Film", id: "Film Produk AI" },
    videoTrack: "generative",
    trackLabel: { en: "AI Video Generation", id: "AI Video Generation" },
    year: "2026",
    duration: "00:30",
    aspectRatio: "16:9",
    orientation: "16:9",
    productionMethod: { en: "AI Product Macro", id: "Makro Produk AI" },
    featuredInCinema: true,
    rackSide: "left",
    rackIndex: 3,
    accentHex: "#d4b072",
    localVideo: "/videos/aethelgard-watch.mp4",
    thumbnail: "/thumbnails/aethelgard-watch.jpg",
    driveFileId: "1lt7erFUN-VuaDVMv4Iujo-aQ2E0qQTD7",
    synopsis: {
      en: "A tactile luxury timepiece showcase highlighting brushed metal micro-textures, dark obsidian reflections, and slow orbital macro camera choreography.",
      id: "Showcase jam tangan mewah yang menonjolkan tekstur mikro logam brushed, pantulan obsidian gelap, dan koreografi kamera makro melingkar lambat.",
    },
    breakdown: {
      toolsAndPipeline:
        "AI Video Generation · Macro Keyframe Design · Controlled Camera Orbit · Luxury Grade",
      consistencyApproach: {
        en: "Multi-angle dial & bezel reference locking to prevent metallic surface warping during camera rotation.",
        id: "Penguncian referensi dial & bezel multi-sudut guna mencegah distorsi permukaan logam saat kamera berputar.",
      },
      visualQA: {
        en: "Audited specular glints, watch-hand alignment, and smooth micro-dolly motion curves.",
        id: "Audit kilau spekular, presisi jarum jam, serta kelancaran kurva gerak kamera mikro-dolly.",
      },
      deliverable:
        "1080P Product Reel + Production Folder (Storyboard, Scene Breakdown, Audio SFX, Visual Assets)",
    },
  },

  // ========================
  // RIGHT RACK (4 FEATURED CINEMA DISCS)
  // ========================
  {
    id: "blokmeong-saas",
    discNumber: "DISC 05",
    slug: "blokmeong-saas",
    title: "BlokMeong SaaS TVC",
    subtitle: {
      en: "SaaS Product Launch Spot · 16:9",
      id: "Iklan Peluncuran Produk SaaS · 16:9",
    },
    category: "commercial",
    categoryLabel: { en: "SaaS TVC", id: "TVC SaaS" },
    videoTrack: "generative",
    trackLabel: { en: "AI Video Generation", id: "AI Video Generation" },
    year: "2026",
    duration: "00:40",
    aspectRatio: "16:9",
    orientation: "16:9",
    productionMethod: { en: "SaaS AI Commercial", id: "Iklan AI SaaS" },
    featuredInCinema: true,
    rackSide: "right",
    rackIndex: 0,
    accentHex: "#c8a46b",
    localVideo: "/videos/blokmeong-saas.mp4",
    thumbnail: "/thumbnails/blokmeong-saas.jpg",
    driveFileId: "17O0BckGuVKQGw2a-Z8q9ATx1vn18Gvwb",
    synopsis: {
      en: "A sharp SaaS commercial crafted to translate digital product value into memorable visual metaphors and dynamic motion transitions in 16:9 widescreen.",
      id: "Iklan komersial SaaS yang menerjemahkan nilai produk digital menjadi metafora visual berkesan dan transisi gerak dinamis dalam format 16:9.",
    },
    breakdown: {
      toolsAndPipeline:
        "AI Video Generation · SaaS Visual Storytelling · Dynamic Motion Edit",
      consistencyApproach: {
        en: "Brand color palette & typography rules enforced across every generated frame and transition.",
        id: "Palet warna brand dan kaidah visual ditegakkan konsisten di setiap frame dan transisi.",
      },
      visualQA: {
        en: "Verified visual clarity, tempo synchronization, and clean message pacing for digital ad conversion.",
        id: "Verifikasi kejelasan visual, sinkronisasi tempo, dan ritme pesan untuk efektivitas iklan digital.",
      },
      deliverable:
        "16:9 SaaS TVC Master + Production Folder (Storyboard, Scene Breakdown, Audio VO/SFX)",
    },
  },
  {
    id: "lantai-7-series",
    discNumber: "DISC 06",
    slug: "lantai-7-series",
    title: "Lantai 7 — Code Series",
    subtitle: {
      en: "10-Episode Mystery Series + Long-Form Master (Code-Driven)",
      id: "Serial Misteri 10 Episode + Master Panjang (Berbasis Kode)",
    },
    category: "film-series",
    categoryLabel: { en: "Code-Driven Series", id: "Serial Berbasis Kode" },
    videoTrack: "code",
    trackLabel: { en: "Code-Driven Video", id: "Video Berbasis Kode" },
    year: "2026",
    duration: "00:57 · 10 EPS",
    aspectRatio: "9:16 / 16:9",
    orientation: "9:16",
    productionMethod: { en: "Code-Driven Series", id: "Serial Berbasis Kode" },
    featuredInCinema: true,
    rackSide: "right",
    rackIndex: 1,
    accentHex: "#a88d68",
    localVideo: "/videos/lantai-7-series.mp4",
    thumbnail: "/thumbnails/lantai-7-series.jpg",
    driveFileId: "1asOcjAHt77Ml6V1O9Ap2LJ7P-tcahAIW",
    driveFolderId: "1Clrx0qNyorsKzDzIzKnFb70r80zpChv0",
    synopsis: {
      en: "A 10-episode suspense narrative series built programmatically through code-driven video architecture—spanning Lapis 01–10, bonus chapters, vertical reels, and a full long-form master with consistent pacing, typography, and atmospheric scene composition.",
      id: "Serial naratif misteri 10 episode yang dibangun secara terprogram lewat arsitektur video berbasis kode—mencakup Lapis 01–10, episode bonus, reel vertikal, serta kompilasi master panjang dengan ritme, tipografi, dan komposisi atmosferik yang seragam.",
    },
    breakdown: {
      toolsAndPipeline:
        "Code-Driven Video Engine · Programmatic Scene Composition · Multi-Episode Render Pipeline",
      consistencyApproach: {
        en: "Shared code templates, locked visual staging, and repeatable episode modules across all 10+ installments.",
        id: "Template kode terpadu, tata panggung visual terkunci, dan modul episode terstruktur di seluruh 10+ episode.",
      },
      visualQA: {
        en: "Frame-exact synchronization of narration, captions, sound design, and tension transitions per chapter.",
        id: "Sinkronisasi presisi per frame antara narasi, takarir, tata suara, dan transisi ketegangan tiap bab.",
      },
      deliverable:
        "10 Episodes + Bonus + Long-Form Master + Production Folder (Source Code Structure, Scene Breakdown, Audio VO/SFX, Storyboard)",
    },
  },
  {
    id: "pulau-x-series",
    discNumber: "DISC 07",
    slug: "pulau-x-series",
    title: "Pulau X — Code Series",
    subtitle: {
      en: "8-Day Survival Narrative Series (Code-Driven)",
      id: "Serial Naratif Bertahan Hidup 8 Episode (Berbasis Kode)",
    },
    category: "film-series",
    categoryLabel: { en: "Code-Driven Series", id: "Serial Berbasis Kode" },
    videoTrack: "code",
    trackLabel: { en: "Code-Driven Video", id: "Video Berbasis Kode" },
    year: "2026",
    duration: "00:47 · 8 EPS",
    aspectRatio: "9:16",
    orientation: "9:16",
    productionMethod: { en: "Code-Driven Series", id: "Serial Berbasis Kode" },
    featuredInCinema: true,
    rackSide: "right",
    rackIndex: 2,
    accentHex: "#8ba39b",
    localVideo: "/videos/pulau-x-series.mp4",
    thumbnail: "/thumbnails/pulau-x-series.jpg",
    driveFileId: "14oWEQ8nppfj4pRxqR2Cem7zKd92g_buk",
    driveFolderId: "1g8q1fiFG0-ZD2vUjjKM92jsmcryVOk3i",
    synopsis: {
      en: "An 8-part episodic adventure series chronicling Day 1 through Day 8 on a mysterious island—built programmatically through code-driven video composition for disciplined visual continuity, dynamic captions, and serialized pacing.",
      id: "Serial petualangan 8 bagian yang mengikuti Hari 1 hingga Hari 8 di pulau misterius—dibangun secara terprogram melalui komposisi video berbasis kode untuk menjaga kontinuitas visual, takarir dinamis, dan ritme cerita bersambung.",
    },
    breakdown: {
      toolsAndPipeline:
        "Code-Driven Video Engine · Programmatic Scene Composition · Serialized Render Pipeline",
      consistencyApproach: {
        en: "Shared modular code templates, locked island visual staging, and consistent typography across all 8 installments.",
        id: "Template kode modular terpadu, tata visual pulau terkunci, dan tipografi konsisten dari Hari 1 hingga Hari 8.",
      },
      visualQA: {
        en: "Verified frame-exact narration sync, visual transitions, and steady pacing across every episode.",
        id: "Verifikasi sinkronisasi narasi per frame, transisi visual, dan kestabilan ritme di tiap episode.",
      },
      deliverable:
        "8 Complete Episodes (Hari 01 – Hari 08) + Production Folder (Source Code Structure, Scene Breakdown, Audio VO/SFX, Storyboard)",
    },
  },
  {
    id: "maubayar-motion",
    discNumber: "DISC 08",
    slug: "maubayar-motion",
    title: "Maubayar Motion",
    subtitle: {
      en: "Fintech Brand Kinetic Motion Spot · 9:16",
      id: "Motion Graphic Kinetik Brand Fintech · 9:16",
    },
    category: "product-motion",
    categoryLabel: { en: "Code Motion Graphic", id: "Motion Graphic Kode" },
    videoTrack: "code",
    trackLabel: { en: "Code-Driven Video", id: "Video Berbasis Kode" },
    year: "2026",
    duration: "00:55",
    aspectRatio: "9:16",
    orientation: "9:16",
    productionMethod: { en: "Code-Driven Motion", id: "Motion Berbasis Kode" },
    featuredInCinema: true,
    rackSide: "right",
    rackIndex: 3,
    accentHex: "#c8a46b",
    localVideo: "/videos/maubayar-motion.mp4",
    thumbnail: "/thumbnails/maubayar-motion.jpg",
    driveFileId: "1uV10U_mh9uwpVjHXPr4vEuo8JfniKJeJ",
    driveFolderId: "1IoCqNF2s8Inouf60P9F43mEraAGne4yX",
    synopsis: {
      en: "Dedicated kinetic motion graphic spot built specifically for Maubayar—combining crisp typographic pacing, fintech UI motion transitions, and beat-synced commercial sound.",
      id: "Video motion graphic kinetik khusus untuk brand Maubayar—memadukan ritme tipografi tajam, animasi antarmuka fintech yang bersih, dan sinkronisasi audio komersial.",
    },
    breakdown: {
      toolsAndPipeline:
        "Code-Driven Video · Programmatic Kinetic Motion · Brand System Render",
      consistencyApproach: {
        en: "Strict adherence to Maubayar brand colors, typography hierarchy, and precision easing curves.",
        id: "Kepatuhan ketat pada warna identitas Maubayar, hierarki tipografi, serta kurva animasi kinetik presisi.",
      },
      visualQA: {
        en: "Verified 60fps text legibility on mobile screens and tight audio-visual beat alignment.",
        id: "Pemeriksaan keterbacaan teks di layar mobile serta keselarasan ketukan audio-visual.",
      },
      deliverable:
        "Full HD Vertical Master + Production Folder (Source Code Structure, Scene Breakdown, Audio VO/SFX, Storyboard)",
    },
  },

  // ========================
  // DEDICATED AI AUTOMATION TAB
  // ========================
  {
    id: "ai-automation-system",
    discNumber: "DISC 09",
    slug: "ai-automation-system",
    title: "Automated Video Content Pipeline",
    subtitle: {
      en: "Multi-Brand Autonomous Render & Auto-Posting System (NDA Demo)",
      id: "Sistem Otomatisasi Render Video & Posting Multi-Brand (Demo NDA)",
    },
    category: "automation",
    categoryLabel: { en: "AI Automation System", id: "Sistem Otomatisasi AI" },
    videoTrack: "automation",
    trackLabel: { en: "AI Automation", id: "Otomatisasi AI" },
    year: "2026",
    duration: "00:42 · 9 VID/DAY",
    aspectRatio: "16:9",
    orientation: "16:9",
    productionMethod: { en: "Autonomous Pipeline", id: "Pipeline Otomatis" },
    ndaNote: {
      en: "Confidential internal logic, client brand names, and proprietary scripts are redacted under NDA — high-level system architecture & workflow demo only.",
      id: "Detail rahasia internal, nama brand klien, dan skrip privat disensor demi NDA — hanya menampilkan demonstrasi alur kerja sistem secara menyeluruh.",
    },
    featuredInCinema: false,
    accentHex: "#c8a46b",
    localVideo: "/videos/ai-automation-reel.mp4",
    thumbnail: "/thumbnails/ai-automation-reel.jpg",
    galleryImages: [
      "/images/automation/contoh-1.jpg",
      "/images/automation/contoh-2.jpg",
      "/images/automation/contoh-3.jpg",
    ],
    driveFolderId: "1fI5ZfVKyJdB2KliJQukpI3DrytbXiR1Y",
    synopsis: {
      en: "End-to-end automated short-video production and multi-platform distribution system built for a 3-brand company (18 social accounts across 6 platforms). Automates daily scheduling, client approval gates, voice synthesis, code-driven GPU video rendering, structured cloud archiving, and daily posting audits—while keeping confidential internals protected under NDA.",
      id: "Sistem produksi dan distribusi video short otomatis end-to-end untuk perusahaan dengan 3 brand (18 akun di 6 platform). Mengotomatiskan penjadwalan harian, gerbang persetujuan klien, sintesis suara, render video GPU berbasis kode, pengarsipan cloud rapi, serta audit posting harian—dengan seluruh detail rahasia tetap dilindungi NDA.",
    },
    breakdown: {
      toolsAndPipeline:
        "Autonomous AI Agents · Code-Driven Video Pipeline · Cloud GPU Render · AI Voice · Cloud Drive · Auto-Scheduler",
      consistencyApproach: {
        en: "Dedicated per-brand folder structure, locked voice profiles, and automated zero-duplicate history tracking.",
        id: "Struktur folder khusus tiap brand, profil suara terkunci, serta pelacakan riwayat otomatis agar nol duplikasi.",
      },
      visualQA: {
        en: "Human-in-the-loop approval gate before GPU rendering plus automated daily posting verification logs.",
        id: "Gerbang persetujuan klien sebelum render GPU ditambah log verifikasi status tayang otomatis setiap hari.",
      },
      deliverable:
        "9 Short Videos/Day + Organized Cloud Folders (Source Code Structure, Templates, Storyboards, Audio VO/SFX)",
    },
  },

  // ========================
  // DEDICATED AI COMMERCIAL PHOTO TAB
  // ========================
  {
    id: "ai-commercial-photo",
    discNumber: "DISC 10",
    slug: "ai-commercial-photo",
    title: "AI Commercial Photography (9 Clients)",
    subtitle: {
      en: "Complete 27-Photo Documentary Slideshow · 9 Client Productions",
      id: "Video Slideshow Dokumentasi 27 Hasil Foto · 9 Klien",
    },
    category: "photo",
    categoryLabel: { en: "AI Commercial Photo", id: "Foto Komersial AI" },
    videoTrack: "photo",
    trackLabel: { en: "AI Commercial Photo", id: "Foto Komersial AI" },
    year: "2026",
    duration: "00:56 · 27 PHOTOS",
    aspectRatio: "16:9 / 3:4",
    orientation: "16:9",
    productionMethod: { en: "AI Studio Retouch", id: "Retouch Studio AI" },
    featuredInCinema: false,
    accentHex: "#c8a46b",
    localVideo: "/videos/ai-commercial-photo-reel.mp4",
    thumbnail: "/thumbnails/ai-commercial-photo-reel.jpg",
    driveFolderId: "1G8LGdV5oJjCK0Yo8UO1sjHwgZiq3lVFR",
    synopsis: {
      en: "Complete documentary reel covering all 27 curated commercial AI photography outputs across 9 distinct clients—transforming everyday reference captures into studio-lit editorial portraits while preserving authentic facial identity and natural skin texture.",
      id: "Video dokumentasi menyeluruh menampilkan seluruh 27 hasil foto komersial AI dari 9 klien berbeda—mentransformasi foto referensi menjadi potret editorial berstandar studio sembari menjaga keaslian wajah dan tekstur kulit alami.",
    },
    breakdown: {
      toolsAndPipeline:
        "Identity Preservation Workflows · Multi-Reference Conditioning · Precision Revision Passes",
      consistencyApproach: {
        en: "Strict facial geometry fidelity across multiple lighting setups, wardrobe shifts, and client revision rounds.",
        id: "Presisi geometri wajah di berbagai pencahayaan, perubahan busana, hingga revisi detail ekspresi permintaan klien.",
      },
      visualQA: {
        en: "Eliminated plastic skin artifacts, eye asymmetry, and lighting mismatches between subject and studio background.",
        id: "Menghilangkan artefak kulit plastik, asimetri mata, serta ketidaksesuaian cahaya subjek dan latar studio.",
      },
      deliverable:
        "9 Complete Client Folders (Source Inputs + Curated Final Studio Outputs)",
    },
  },

  // ========================
  // SEPARATED BRAND MOTION GRAPHICS (CODE-DRIVEN)
  // ========================
  {
    id: "mauco-motion",
    discNumber: "DISC 11",
    slug: "mauco-motion",
    title: "Mauco Brand Motion",
    subtitle: {
      en: "Dedicated Brand Motion Graphic Reel · 9:16",
      id: "Video Motion Graphic Khusus Brand Mauco · 9:16",
    },
    category: "product-motion",
    categoryLabel: { en: "Code Motion Graphic", id: "Motion Graphic Kode" },
    videoTrack: "code",
    trackLabel: { en: "Code-Driven Video", id: "Video Berbasis Kode" },
    year: "2026",
    duration: "00:43",
    aspectRatio: "9:16",
    orientation: "9:16",
    productionMethod: { en: "Code-Driven Motion", id: "Motion Berbasis Kode" },
    featuredInCinema: false,
    accentHex: "#c8a46b",
    localVideo: "/videos/mauco-motion.mp4",
    thumbnail: "/thumbnails/mauco-motion.jpg",
    driveFileId: "17j6UvGaXyvU5-fDfQEmmLdqbp0LalNDs",
    driveFolderId: "1IoCqNF2s8Inouf60P9F43mEraAGne4yX",
    synopsis: {
      en: "Standalone code-driven motion graphic commercial engineered specifically for Mauco—featuring crisp UI callouts, clean brand typography, and smooth modular scene transitions.",
      id: "Video motion graphic komersial berbasis kode yang dirancang khusus untuk brand Mauco—menampilkan animasi UI tajam, tipografi bersih, dan transisi adegan modular yang mulus.",
    },
    breakdown: {
      toolsAndPipeline:
        "Code-Driven Video · Brand UI Motion Design · Kinetic Typography · Commercial Audio Mix",
      consistencyApproach: {
        en: "Built exclusively around Mauco's visual identity, layout grid, and disciplined motion timing.",
        id: "Dibangun khusus mengikuti identitas visual, grid tata letak, dan ritme gerak brand Mauco.",
      },
      visualQA: {
        en: "Verified smooth frame pacing, crisp vector typography, and zero overlapping UI elements.",
        id: "Verifikasi kelancaran frame, ketajaman tipografi vektor, serta bebas elemen tumpang tindih.",
      },
      deliverable:
        "Full HD Vertical Master + Production Folder (Source Code Structure, Scene Breakdown, Audio VO/SFX, Storyboard)",
    },
  },
  {
    id: "tokousd-motion",
    discNumber: "DISC 12",
    slug: "tokousd-motion",
    title: "TokoUSD Brand Motion",
    subtitle: {
      en: "Digital Exchange Motion Graphic Spot · 9:16",
      id: "Video Motion Graphic Platform TokoUSD · 9:16",
    },
    category: "product-motion",
    categoryLabel: { en: "Code Motion Graphic", id: "Motion Graphic Kode" },
    videoTrack: "code",
    trackLabel: { en: "Code-Driven Video", id: "Video Berbasis Kode" },
    year: "2026",
    duration: "00:46",
    aspectRatio: "9:16",
    orientation: "9:16",
    productionMethod: { en: "Code-Driven Motion", id: "Motion Berbasis Kode" },
    featuredInCinema: false,
    accentHex: "#7db8a2",
    localVideo: "/videos/tokousd-motion.mp4",
    thumbnail: "/thumbnails/tokousd-motion.jpg",
    driveFileId: "1UnX4pwlZjhDJk7LPmMmG9LGc3acp4yYI",
    driveFolderId: "1IoCqNF2s8Inouf60P9F43mEraAGne4yX",
    synopsis: {
      en: "Standalone code-driven promotional motion graphic crafted for TokoUSD—translating digital currency exchange steps into clear, high-trust visual motion designed for social feeds.",
      id: "Video motion graphic promosi berbasis kode khusus untuk TokoUSD—menerjemahkan alur layanan tukar saldo digital menjadi animasi visual yang jernih dan meyakinkan untuk media sosial.",
    },
    breakdown: {
      toolsAndPipeline:
        "Code-Driven Video · Programmatic UI Animation · Kinetic Subtitles · Audio Mix",
      consistencyApproach: {
        en: "Dedicated TokoUSD color system, step-by-step visual hierarchy, and clean conversion framing.",
        id: "Sistem warna khusus TokoUSD, hierarki visual langkah demi langkah, dan framing konversi yang rapi.",
      },
      visualQA: {
        en: "Audited mobile safe-zones, number/rate legibility, and smooth kinetic easing curves.",
        id: "Audit zona aman layar mobile, keterbacaan angka/kurs, dan kehalusan kurva animasi.",
      },
      deliverable:
        "Full HD Vertical Master + Production Folder (Source Code Structure, Scene Breakdown, Audio VO/SFX, Storyboard)",
    },
  },

  // ========================
  // CODE-DRIVEN EXPLAINER COLLECTION (16 VIDEOS IN DRIVE)
  // ========================
  {
    id: "momen-titanic-explainer",
    discNumber: "DISC 13",
    slug: "momen-titanic-explainer",
    title: "Momen Terakhir Titanic & Visual Explainers",
    subtitle: {
      en: "16-Video Code-Driven Visual Explainer Collection · 9:16",
      id: "Koleksi 16 Video Explainer Visual Berbasis Kode · 9:16",
    },
    category: "explainer",
    categoryLabel: { en: "Code Explainer", id: "Video Explainer" },
    videoTrack: "code",
    trackLabel: { en: "Code-Driven Video", id: "Video Berbasis Kode" },
    year: "2026",
    duration: "01:10 · 16 VIDS",
    aspectRatio: "9:16",
    orientation: "9:16",
    productionMethod: { en: "Code-Driven Explainer", id: "Explainer Berbasis Kode" },
    featuredInCinema: false,
    accentHex: "#7c95a8",
    localVideo: "/videos/momen-titanic.mp4",
    thumbnail: "/thumbnails/momen-titanic.jpg",
    driveFileId: "1UimZv14J-e8EY8pBLizQ1cNr9AnWyHOp",
    driveFolderId: "1KkRLbPCX-ogogNZP7v-n5czTWJTF67B7",
    synopsis: {
      en: "Code-driven narrative explainers covering iconic history and engineering breakdowns—including Momen Terakhir Titanic, Napoleon vs Kelinci, Salah Belokan Penyebab Perang Dunia, Perang Babi, Lahirnya Sepak Bola, LCD HP, Mouse Optik, and Proyektor LCD.",
      id: "Video explainer berbasis kode bertema sejarah dunia dan bedah teknologi—meliputi Momen Terakhir Titanic, Napoleon vs Kelinci, Salah Belokan Penyebab Perang Dunia, Perang Babi, Lahirnya Sepak Bola, LCD HP, Mouse Optik, serta Proyektor LCD.",
    },
    breakdown: {
      toolsAndPipeline:
        "Code-Driven Video · Programmatic Visual Storytelling · High-Retention Vertical Edit",
      consistencyApproach: {
        en: "Reusable code-based animation scenes, kinetic captions, and tightly timed visual diagrams across all topics.",
        id: "Adegan animasi berbasis kode yang terstruktur, takarir kinetik, serta diagram visual tepat waktu di tiap topik.",
      },
      visualQA: {
        en: "Fact-aligned visual cues, sharp vertical framing, and smooth scene transitions during narration.",
        id: "Kesesuaian visual dengan narasi, framing vertikal presisi, serta transisi adegan yang mulus.",
      },
      deliverable:
        "16 Complete Explainer Videos + Production Folder (Source Code Structure, Scene Breakdown, Audio VO/SFX, Storyboard)",
    },
  },

  // ========================
  // SEPARATED AI DRAMAS & LOCAL SERIES (AI VIDEO GENERATION)
  // ========================
  {
    id: "herman-kuadrat-drama",
    discNumber: "DISC 14",
    slug: "herman-kuadrat-drama",
    title: "Herman Kuadrat — Eps 01",
    subtitle: {
      en: "Character-Driven AI Drama Pilot · 9:16",
      id: "Episode Pilot Drama AI Berbasis Karakter · 9:16",
    },
    category: "film-series",
    categoryLabel: { en: "AI Drama", id: "Drama AI" },
    videoTrack: "generative",
    trackLabel: { en: "AI Video Generation", id: "AI Video Generation" },
    year: "2026",
    duration: "01:58",
    aspectRatio: "9:16",
    orientation: "9:16",
    productionMethod: { en: "Character Acting I2V", id: "Akting Karakter I2V" },
    featuredInCinema: false,
    accentHex: "#b08c6a",
    localVideo: "/videos/herman-kuadrat.mp4",
    thumbnail: "/thumbnails/herman-kuadrat.jpg",
    driveFileId: "1pWaPMTzoY8ODMS58W_R8rnBTRdR_gLKf",
    driveFolderId: "1oFQwS6lofxoUiYPcbq-vtqQXBKgmuycc",
    synopsis: {
      en: "Standalone AI drama episode following Herman Kuadrat—focusing on expressive character dialogue, comedic-dramatic beat timing, and multi-shot visual continuity across scenes.",
      id: "Episode drama AI mandiri berjudul Herman Kuadrat—berfokus pada akting dialog ekspresif, ritme cerita, serta kontinuitas visual lintas adegan.",
    },
    breakdown: {
      toolsAndPipeline:
        "AI Video Generation · Character Acting I2V · Shot-Reverse-Shot Staging",
      consistencyApproach: {
        en: "Locked character appearance and wardrobe continuity across dialogue exchanges.",
        id: "Penguncian penampilan karakter dan kostum yang konsisten di sepanjang adegan dialog.",
      },
      visualQA: {
        en: "Audited 180-degree eyeline alignment, lip-sync timing, and natural facial expressions.",
        id: "Audit arah pandang, sinkronisasi dialog, dan ekspresi wajah yang natural.",
      },
      deliverable:
        "Full Episode Master + Production Folder (Storyboard, Scene Breakdown, Audio VO/SFX)",
    },
  },
  {
    id: "bunga-dari-surga-drama",
    discNumber: "DISC 15",
    slug: "bunga-dari-surga-drama",
    title: "Bunga Dari Surga — Eps 01",
    subtitle: {
      en: "Emotional AI Drama Pilot · 9:16",
      id: "Episode Pilot Drama Emosional AI · 9:16",
    },
    category: "film-series",
    categoryLabel: { en: "AI Drama", id: "Drama AI" },
    videoTrack: "generative",
    trackLabel: { en: "AI Video Generation", id: "AI Video Generation" },
    year: "2026",
    duration: "02:58",
    aspectRatio: "9:16",
    orientation: "9:16",
    productionMethod: { en: "Character Acting I2V", id: "Akting Karakter I2V" },
    featuredInCinema: false,
    accentHex: "#c9a58a",
    localVideo: "/videos/bunga-dari-surga.mp4",
    thumbnail: "/thumbnails/bunga-dari-surga.jpg",
    driveFileId: "1GSHuAPVmVzrrkT54ShAFbyqbSv4A7vrO",
    driveFolderId: "1oFQwS6lofxoUiYPcbq-vtqQXBKgmuycc",
    synopsis: {
      en: "Standalone emotional AI drama pilot (Bunga Dari Surga Episode 01) crafted around subtle facial acting, warm cinematic lighting, and sustained multi-minute narrative pacing.",
      id: "Episode pilot drama emosional AI mandiri (Bunga Dari Surga Episode 01) yang menitikberatkan ekspresi wajah halus, pencahayaan sinematik hangat, dan alur cerita berdurasi penuh.",
    },
    breakdown: {
      toolsAndPipeline:
        "AI Video Generation · Emotional Character I2V · Dramatic Sound & Edit",
      consistencyApproach: {
        en: "Multi-character visual locking and unified warm color grading across every dramatic beat.",
        id: "Penguncian visual multi-karakter dan color grade hangat seragam di tiap momen dramatis.",
      },
      visualQA: {
        en: "Checked emotional micro-expressions, shot continuity, and dialogue pacing across the full 3-minute pilot.",
        id: "Pemeriksaan ekspresi mikro emosional, kontinuitas shot, serta ritme dialog sepanjang durasi penuh.",
      },
      deliverable:
        "Full 3-Minute Drama Pilot + Production Folder (Storyboard, Scene Breakdown, Audio VO/SFX)",
    },
  },
  {
    id: "story-local-series",
    discNumber: "DISC 16",
    slug: "story-local-series",
    title: "Story Local — Kota Hujan Utang",
    subtitle: {
      en: "Indonesian Urban Folklore Code Series (2 Episodes)",
      id: "Serial Cerita Lokal Indonesia Berbasis Kode (2 Episode)",
    },
    category: "film-series",
    categoryLabel: { en: "Code-Driven Series", id: "Serial Berbasis Kode" },
    videoTrack: "code",
    trackLabel: { en: "Code-Driven Video", id: "Video Berbasis Kode" },
    year: "2026",
    duration: "01:22 · 2 EPS",
    aspectRatio: "9:16",
    orientation: "9:16",
    productionMethod: { en: "Code-Driven Series", id: "Serial Berbasis Kode" },
    featuredInCinema: false,
    accentHex: "#a08f78",
    localVideo: "/videos/story-local.mp4",
    thumbnail: "/thumbnails/story-local.jpg",
    driveFileId: "1HWwS8rNB_-IlsktMkrEsK46rZfNB9hsF",
    driveFolderId: "1cQK--QFBoG8SLzEEJAjckt0GS1c-BT_H",
    synopsis: {
      en: "Localized Indonesian urban-satire short series featuring Kota Hujan Utang and Kota Muka Tembok—engineered programmatically through code-driven video composition for crisp visual pacing, kinetic captions, and atmospheric vertical storytelling.",
      id: "Serial pendek satir urban Indonesia mencakup Kota Hujan Utang dan Kota Muka Tembok—dibangun secara terprogram melalui komposisi video berbasis kode untuk ritme visual presisi, takarir kinetik, dan penceritaan vertikal atmosferik.",
    },
    breakdown: {
      toolsAndPipeline:
        "Code-Driven Video Engine · Programmatic Scene Composition · Vertical Narrative Pipeline",
      consistencyApproach: {
        en: "Shared modular code templates, moody urban palette, and synchronized narration & captions across episodes.",
        id: "Template kode modular terpadu, palet warna urban konsisten, serta sinkronisasi narasi dan takarir di setiap episode.",
      },
      visualQA: {
        en: "Audited frame-exact visual cues, subtitle legibility, and smooth programmatic scene transitions.",
        id: "Audit ketepatan visual per frame, keterbacaan takarir, dan kehalusan transisi adegan terprogram.",
      },
      deliverable:
        "2 Full Episodes (Kota Hujan Utang & Kota Muka Tembok) + Production Folder (Source Code Structure, Scene Breakdown, Audio VO/SFX, Storyboard)",
    },
  },

  // ========================
  // SEPARATED E-COMMERCE AI PRODUCT VIDEOS (AI VIDEO GENERATION)
  // ========================
  {
    id: "baju-tidur-yao",
    discNumber: "DISC 17",
    slug: "baju-tidur-yao",
    title: "Baju Tidur YAO — AI Product",
    subtitle: {
      en: "Fashion & Apparel Commercial Reel · 9:16",
      id: "Video Produk Fesyen & Pakaian AI · 9:16",
    },
    category: "product-motion",
    categoryLabel: { en: "AI Product Commercial", id: "Video Produk AI" },
    videoTrack: "generative",
    trackLabel: { en: "AI Video Generation", id: "AI Video Generation" },
    year: "2026",
    duration: "00:20",
    aspectRatio: "9:16",
    orientation: "9:16",
    productionMethod: { en: "AI Fashion Product", id: "Produk Fesyen AI" },
    featuredInCinema: false,
    accentHex: "#c99bb0",
    localVideo: "/videos/baju-tidur-yao.mp4",
    thumbnail: "/thumbnails/baju-tidur-yao.jpg",
    driveFileId: "1a2h0erv0DMAteobbVOYvfqCHExjYBA-7",
    driveFolderId: "19AhRGGiivSAtIxGPCqXfSE1Il3yI_XZW",
    synopsis: {
      en: "Dedicated AI fashion product commercial for Baju Tidur YAO—preserving fabric pattern, garment drape, and warm lifestyle studio staging for social commerce ads.",
      id: "Video iklan produk fesyen AI khusus untuk Baju Tidur YAO—menjaga motif kain, jatuhnya bahan pakaian, serta suasana studio lifestyle hangat untuk iklan social commerce.",
    },
    breakdown: {
      toolsAndPipeline:
        "AI Video Generation · Apparel Reference Conditioning · E-Commerce Vertical Edit",
      consistencyApproach: {
        en: "Exact garment silhouette, print pattern, and colorway locked directly from product reference images.",
        id: "Siluet pakaian, motif cetak, dan warna produk dikunci langsung dari foto referensi produk asli.",
      },
      visualQA: {
        en: "Verified fabric texture stability and natural model motion without garment warping.",
        id: "Verifikasi kestabilan tekstur kain serta gerak model alami tanpa distorsi pakaian.",
      },
      deliverable:
        "9:16 Apparel Ad Master + Production Folder (Storyboard, Scene Breakdown, Audio VO/SFX, Visual Assets)",
    },
  },
  {
    id: "emblem-scoopy-vario",
    discNumber: "DISC 18",
    slug: "emblem-scoopy-vario",
    title: "Emblem Scoopy & Vario (6 Reels)",
    subtitle: {
      en: "Automotive Accessories Commercial Batch · 9:16",
      id: "Batch Video Produk Aksesori Otomotif · 9:16",
    },
    category: "product-motion",
    categoryLabel: { en: "AI Product Commercial", id: "Video Produk AI" },
    videoTrack: "generative",
    trackLabel: { en: "AI Video Generation", id: "AI Video Generation" },
    year: "2026",
    duration: "00:20 · 6 REELS",
    aspectRatio: "9:16",
    orientation: "9:16",
    productionMethod: { en: "I2V Product Batch", id: "Batch Produk I2V" },
    featuredInCinema: false,
    accentHex: "#d4b072",
    localVideo: "/videos/emblem-scoopy-vario.mp4",
    thumbnail: "/thumbnails/emblem-scoopy-vario.jpg",
    driveFileId: "16vWqvIuMM_Z21aps0zDjsLBlOxnmZmdQ",
    driveFolderId: "19AhRGGiivSAtIxGPCqXfSE1Il3yI_XZW",
    synopsis: {
      en: "A 6-variation automotive accessories ad batch produced for Emblem Scoopy (01–03) and Emblem Vario (01–03)—showcasing metallic surface sheen, 3D lettering fidelity, and rapid A/B ad hooks.",
      id: "Batch 6 variasi iklan aksesori otomotif untuk Emblem Scoopy (01–03) dan Emblem Vario (01–03)—menonjolkan kilau permukaan logam, ketajaman huruf 3D, serta variasi hook iklan A/B.",
    },
    breakdown: {
      toolsAndPipeline:
        "AI Video Generation · Metallic Product Conditioning · Multi-Variation Ad Batch",
      consistencyApproach: {
        en: "Exact badge typography and chrome/gold specular finish preserved across all 6 SKU variations.",
        id: "Tipografi emblem dan kilau chrome/emas dijaga akurat di seluruh 6 variasi video SKU.",
      },
      visualQA: {
        en: "Zero letter distortion on close-up macro shots with crisp focus for marketplace conversion.",
        id: "Bebas distorsi huruf pada shot makro close-up dengan fokus tajam untuk konversi marketplace.",
      },
      deliverable:
        "6 Automotive Ad Reels (Scoopy 01–03 & Vario 01–03) + Production Folder (Scene Breakdown, Audio SFX, Visual Assets)",
    },
  },
  {
    id: "layangan-elang",
    discNumber: "DISC 19",
    slug: "layangan-elang",
    title: "Layangan Elang (4 Reels)",
    subtitle: {
      en: "Outdoor & Hobby Product Ad Variations · 9:16",
      id: "Variasi Video Iklan Produk Outdoor & Hobi · 9:16",
    },
    category: "product-motion",
    categoryLabel: { en: "AI Product Commercial", id: "Video Produk AI" },
    videoTrack: "generative",
    trackLabel: { en: "AI Video Generation", id: "AI Video Generation" },
    year: "2026",
    duration: "00:20 · 4 REELS",
    aspectRatio: "9:16",
    orientation: "9:16",
    productionMethod: { en: "I2V Product Batch", id: "Batch Produk I2V" },
    featuredInCinema: false,
    accentHex: "#8ba39b",
    localVideo: "/videos/layangan-elang.mp4",
    thumbnail: "/thumbnails/layangan-elang.jpg",
    driveFileId: "1XkOT1gKmqgcJOmP7qnr85Xwc-s5VeaF9",
    driveFolderId: "19AhRGGiivSAtIxGPCqXfSE1Il3yI_XZW",
    synopsis: {
      en: "A 4-variation dynamic outdoor product video suite for Layangan Elang (01–03 plus 1.2M Edition)—bringing kite wing dynamics and open-sky action to life for e-commerce ads.",
      id: "Rangkaian 4 variasi video iklan produk outdoor untuk Layangan Elang (01–03 serta Edisi 1.2M)—menghidupkan dinamika bentangan sayap di langit terbuka untuk iklan e-commerce.",
    },
    breakdown: {
      toolsAndPipeline:
        "AI Video Generation · Outdoor Motion I2V · Multi-Hook E-Commerce Ad Suite",
      consistencyApproach: {
        en: "Wing graphic artwork, wingspan scale, and outdoor lighting anchored consistently across all 4 variations.",
        id: "Corak sayap, proporsi bentangan, dan pencahayaan luar ruangan dikunci konsisten di 4 variasi.",
      },
      visualQA: {
        en: "Verified natural wind motion and clear product silhouette optimized for quick scroll-stopping impact.",
        id: "Verifikasi gerak angin alami dan siluet produk jelas agar langsung menarik perhatian di feed sosial.",
      },
      deliverable:
        "4 Product Ad Variations (01–03 + 1.2M) + Production Folder (Scene Breakdown, Audio SFX, Visual Assets)",
    },
  },
];

export const CINEMA_DISCS = PROJECTS.filter((p) => p.featuredInCinema);
