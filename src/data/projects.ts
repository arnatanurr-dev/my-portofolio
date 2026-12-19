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
    engines: "Auto Pipeline · NDA Docs",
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
      en: "AI Short Film",
      id: "Film Pendek AI",
    },
    category: "film-series",
    categoryLabel: { en: "AI Short Film", id: "Film Pendek AI" },
    videoTrack: "generative",
    trackLabel: { en: "AI Video Generation", id: "AI Video Generation" },
    year: "2026",
    duration: "00:54",
    aspectRatio: "16:9",
    orientation: "16:9",
    productionMethod: { en: "AI Cinema", id: "Film AI" },
    featuredInCinema: true,
    rackSide: "left",
    rackIndex: 0,
    accentHex: "#c8a46b",
    localVideo: "/videos/the-last-archivist.mp4",
    thumbnail: "/thumbnails/the-last-archivist.jpg",
    driveFileId: "1rTg1GiHM5mu-btdX5eOmFONxqAI7S6Dk",
    synopsis: {
      en: "Short film set in a dark archive room, built around locked character references and slow Image-to-Video camera moves so the lighting and face hold steady across every cut.",
      id: "Film pendek berlatar ruang arsip gelap dengan referensi karakter terkunci dan pergerakan kamera Image-to-Video perlahan agar pencahayaan dan wajah tetap konsisten di tiap potongan adegan.",
    },
    breakdown: {
      toolsAndPipeline:
        "AI Video Generation · Image-to-Video (I2V) · Keyframe Locking · Color Grade",
      consistencyApproach: {
        en: "Fixed character descriptors paired with master location keyframes across consecutive shots.",
        id: "Deskripsi karakter tetap yang dipasangkan dengan keyframe lokasi master di seluruh adegan berurutan.",
      },
      visualQA: {
        en: "Checked frame by frame to remove facial drift, hand errors, and jerky camera motion before export.",
        id: "Diperiksa per frame untuk membuang perubahan wajah, kesalahan tangan, dan gerak kamera yang patah sebelum ekspor.",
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
      en: "Commercial Beverage Spot · 1080P",
      id: "Iklan Minuman Komersial · 1080P",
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
      en: "Commercial beverage spot featuring water splash motion, readable bottle labels, and commercial ad pacing ready for campaign use.",
      id: "Iklan komersial minuman dengan gerak percikan air, label botol yang tetap terbaca jelas, dan ritme editing siap pakai untuk kampanye brand.",
    },
    breakdown: {
      toolsAndPipeline:
        "AI Video Generation · Commercial I2V Workflow · Sound & Post-Production",
      consistencyApproach: {
        en: "Bottle shape and brand label anchored through reference keyframes and steady studio lighting.",
        id: "Bentuk botol dan label brand dijaga lewat keyframe referensi serta arah cahaya studio yang konsisten.",
      },
      visualQA: {
        en: "Multiple render passes to clean up water flicker and keep the label sharp on screen.",
        id: "Beberapa tahap render ulang untuk merapikan percikan air dan menjaga tulisan label tetap tajam.",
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
      en: "Full Commercial Campaign Master",
      id: "Master Penuh Iklan Komersial",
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
      en: "Full-length commercial spot mixing human lifestyle scenes, product shots, and voiceover storytelling across outdoor and studio settings.",
      id: "Iklan komersial berdurasi penuh yang memuat adegan aktivitas sehari-hari, tampilan produk, dan narasi brand di lokasi luar ruang maupun studio.",
    },
    breakdown: {
      toolsAndPipeline:
        "AI Video Generation · Talent I2V Direction · Commercial Sound & Edit",
      consistencyApproach: {
        en: "Consistent lighting reference and character appearance across outdoor and indoor cuts.",
        id: "Referensi pencahayaan dan tampilan karakter dijaga seragam di adegan outdoor maupun indoor.",
      },
      visualQA: {
        en: "Checked talent faces, posture, and hand movement across every scene before final assembly.",
        id: "Pemeriksaan wajah talenta, postur tubuh, dan gerak tangan di tiap adegan sebelum disusun menjadi master akhir.",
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
      en: "Luxury Watch Product Film",
      id: "Film Produk Jam Tangan Mewah",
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
      en: "30-second product film focused on brushed metal textures, dark reflections, and slow orbital close-ups around the watch dial.",
      id: "Film produk 30 detik yang menonjolkan tekstur logam brushed, pantulan gelap, dan gerak kamera melingkar lambat pada dial jam tangan.",
    },
    breakdown: {
      toolsAndPipeline:
        "AI Video Generation · Macro Keyframe Setup · Orbital Camera Motion · Color Grade",
      consistencyApproach: {
        en: "Dial markings and bezel angles locked across reference shots so metal surfaces stay straight while rotating.",
        id: "Detail dial dan sudut bezel dikunci lewat referensi agar permukaan logam tidak melengkung saat kamera berputar.",
      },
      visualQA: {
        en: "Checked metallic reflections, watch-hand alignment, and smooth camera speed.",
        id: "Cek kilau logam, posisi jarum jam, dan kecepatan gerak kamera agar tetap halus.",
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
      en: "40-second widescreen SaaS ad turning product features into fast visual scenes built for paid digital campaigns.",
      id: "Iklan produk SaaS 40 detik berformat layar lebar yang menjelaskan manfaat produk lewat adegan visual cepat untuk kampanye digital.",
    },
    breakdown: {
      toolsAndPipeline:
        "AI Video Generation · SaaS Ad Storyboarding · Motion Edit",
      consistencyApproach: {
        en: "Brand colors and visual tone kept uniform across every scene and transition.",
        id: "Warna brand dan gaya visual dijaga sama di setiap adegan dan transisi.",
      },
      visualQA: {
        en: "Verified visual clarity, pacing against voiceover, and clean scene cuts.",
        id: "Memastikan kejelasan visual, kesesuaian tempo dengan voiceover, dan potongan adegan yang rapi.",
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
      en: "10-Episode Mystery Series + Long-Form Master",
      id: "Serial Misteri 10 Episode + Master Panjang",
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
      en: "10-episode mystery series built with code-driven video templates, covering Lapis 01 to 10, a bonus episode, vertical reels, and a full compilation master.",
      id: "Serial misteri 10 episode yang dibangun dengan template video berbasis kode, mencakup Lapis 01 sampai 10, episode bonus, reel vertikal, dan kompilasi video panjang.",
    },
    breakdown: {
      toolsAndPipeline:
        "Code-Driven Video · Programmatic Scene Composition · Multi-Episode Render",
      consistencyApproach: {
        en: "Reusable code layout, typography, and pacing rules shared across all 10+ episodes.",
        id: "Layout kode, tipografi, dan ritme adegan yang sama dipakai konsisten di lebih dari 10 episode.",
      },
      visualQA: {
        en: "Checked timing between narration, captions, sound cues, and chapter transitions.",
        id: "Pemeriksaan ketepatan waktu antara narasi, takarir, efek suara, dan perpindahan bab.",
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
      en: "8-Day Survival Series (Code-Driven)",
      id: "Serial Bertahan Hidup 8 Episode (Berbasis Kode)",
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
      en: "8-episode survival story following Day 1 through Day 8 on an uncharted island, assembled in code for consistent visual timing and readable vertical captions.",
      id: "Serial bertahan hidup 8 episode dari Hari 1 hingga Hari 8 di pulau misterius, disusun lewat kode agar tempo visual dan takarir vertikalnya selalu konsisten.",
    },
    breakdown: {
      toolsAndPipeline:
        "Code-Driven Video · Modular Scene Composition · Serialized Render",
      consistencyApproach: {
        en: "Shared episode templates, color tone, and subtitle placement from Day 1 to Day 8.",
        id: "Template episode, palet warna, dan posisi subtitle yang seragam dari Hari 1 sampai Hari 8.",
      },
      visualQA: {
        en: "Checked narration sync, scene cuts, and mobile safe-area framing in every episode.",
        id: "Verifikasi sinkronisasi narasi, perpindahan adegan, dan batas aman layar HP di tiap episode.",
      },
      deliverable:
        "8 Complete Episodes (Hari 01 - Hari 08) + Production Folder (Source Code Structure, Scene Breakdown, Audio VO/SFX, Storyboard)",
    },
  },
  {
    id: "maubayar-motion",
    discNumber: "DISC 08",
    slug: "maubayar-motion",
    title: "Maubayar Motion",
    subtitle: {
      en: "Fintech Brand Motion Spot · 9:16",
      id: "Motion Graphic Brand Fintech · 9:16",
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
      en: "Vertical motion graphic ad built for Maubayar with clean UI callouts, readable typography, and beat-matched sound design.",
      id: "Video motion graphic vertikal khusus untuk Maubayar dengan tampilan UI yang bersih, tipografi mudah dibaca, dan audio mengikuti ketukan animasi.",
    },
    breakdown: {
      toolsAndPipeline:
        "Code-Driven Video · Programmatic Motion Graphics · Commercial Audio Mix",
      consistencyApproach: {
        en: "Built directly to Maubayar's brand palette, font scale, and UI spacing.",
        id: "Mengikuti warna resmi Maubayar, skala huruf, dan jarak elemen antarmuka secara konsisten.",
      },
      visualQA: {
        en: "Checked mobile readability, smooth 60fps transitions, and sound alignment.",
        id: "Memastikan teks terbaca jelas di HP, transisi mulus, dan audio sinkron.",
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
      en: "Multi-Brand Auto-Render & Posting System (NDA Demo)",
      id: "Sistem Render Video & Posting Otomatis Multi-Brand (Demo NDA)",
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
      en: "Client brand names and internal scripts are blurred under NDA. This demo shows the overall system flow only.",
      id: "Nama brand klien dan skrip internal disensor sesuai NDA. Demo ini hanya memperlihatkan alur kerja sistem secara umum.",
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
      en: "Automated short-video production and posting system built for a company running 3 brands across 18 accounts on 6 platforms. It handles daily scheduling, client approval checks, voice generation, cloud GPU code rendering, Drive archiving by brand and date, and daily posting logs.",
      id: "Sistem produksi dan posting video short otomatis untuk perusahaan dengan 3 brand di 18 akun pada 6 platform. Sistem menangani jadwal harian, persetujuan klien, pembuatan suara, render video berbasis kode di cloud GPU, penyimpanan rapi per brand dan tanggal di Drive, serta catatan posting harian.",
    },
    breakdown: {
      toolsAndPipeline:
        "Scheduled AI Agents · Code-Driven Video Pipeline · Cloud GPU Render · AI Voice · Cloud Drive · Auto-Scheduler",
      consistencyApproach: {
        en: "Separate folder trees per brand, fixed voice profiles, and automatic history logs so no topic repeats.",
        id: "Struktur folder terpisah tiap brand, profil suara tetap, serta log riwayat otomatis agar topik tidak terulang.",
      },
      visualQA: {
        en: "Manual approval step before GPU rendering plus automated daily checks confirming every scheduled post went live.",
        id: "Tahap persetujuan klien sebelum render GPU ditambah pemeriksaan otomatis harian untuk memastikan jadwal tayang berjalan.",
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
      en: "27-Photo Slideshow Documentation · 9 Client Projects",
      id: "Slideshow Dokumentasi 27 Hasil Foto · 9 Klien",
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
      en: "Complete documentation reel showing all 27 finished AI studio photos from 9 client orders. Regular reference photos are converted into studio portraits while keeping each client's real facial structure and skin texture.",
      id: "Video dokumentasi yang menampilkan 27 hasil foto studio AI dari 9 klien berbeda. Foto referensi biasa diolah menjadi potret studio dengan bentuk wajah asli dan tekstur kulit klien tetap terjaga.",
    },
    breakdown: {
      toolsAndPipeline:
        "Identity Preservation Workflows · Multi-Reference Conditioning · Revision Passes",
      consistencyApproach: {
        en: "Facial features matched across multiple reference photos, lighting setups, and client revision requests.",
        id: "Struktur wajah dicocokkan dari beberapa foto referensi di berbagai pencahayaan hingga revisi ekspresi klien.",
      },
      visualQA: {
        en: "Removed overly smooth AI skin, eye mismatches, and uneven background lighting.",
        id: "Membersihkan tekstur kulit yang terlihat plastik, mata tidak simetris, serta pencahayaan latar yang janggal.",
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
      en: "Brand Motion Graphic Reel · 9:16",
      id: "Motion Graphic Brand Mauco · 9:16",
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
      en: "Standalone vertical motion graphic video built in code for Mauco, focusing on clear UI animations and clean typography for social promotion.",
      id: "Video motion graphic vertikal berbasis kode khusus untuk Mauco, dengan fokus pada animasi UI yang jelas dan tipografi rapi untuk promosi media sosial.",
    },
    breakdown: {
      toolsAndPipeline:
        "Code-Driven Video · Brand UI Motion · Typography Animation · Audio Mix",
      consistencyApproach: {
        en: "Matched directly to Mauco's visual identity, layout grid, and pacing.",
        id: "Disusun sesuai identitas visual, grid tata letak, dan ritme gerak khusus brand Mauco.",
      },
      visualQA: {
        en: "Checked frame smoothness, crisp text edges, and clean element spacing.",
        id: "Memastikan kelancaran gerak, ketajaman teks, dan jarak antar elemen tidak bertumpuk.",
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
      en: "Digital Exchange Motion Spot · 9:16",
      id: "Motion Graphic Platform TokoUSD · 9:16",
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
      en: "Standalone code-driven promo reel for TokoUSD explaining digital balance exchange steps in a clear vertical format.",
      id: "Video promosi vertikal berbasis kode untuk TokoUSD yang menjelaskan langkah tukar saldo digital secara singkat dan mudah diikuti.",
    },
    breakdown: {
      toolsAndPipeline:
        "Code-Driven Video · Programmatic UI Animation · Kinetic Subtitles · Audio Mix",
      consistencyApproach: {
        en: "Dedicated TokoUSD color system and step-by-step screen layout.",
        id: "Sistem warna khusus TokoUSD dengan susunan layar langkah demi langkah.",
      },
      visualQA: {
        en: "Verified mobile safe-zones, rate number legibility, and smooth easing.",
        id: "Cek zona aman layar HP, keterbacaan angka kurs, dan kehalusan transisi.",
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
      en: "16-Video Code-Driven Explainer Library · 9:16",
      id: "Koleksi 16 Video Explainer Berbasis Kode · 9:16",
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
      en: "16 code-driven explainer videos covering world history and everyday tech topics, including Momen Terakhir Titanic, Napoleon vs Kelinci, Perang Babi, Lahirnya Sepak Bola, LCD HP, Mouse Optik, and Proyektor LCD.",
      id: "Koleksi 16 video explainer berbasis kode bertema sejarah dunia dan cara kerja teknologi, termasuk Momen Terakhir Titanic, Napoleon vs Kelinci, Perang Babi, Lahirnya Sepak Bola, LCD HP, Mouse Optik, dan Proyektor LCD.",
    },
    breakdown: {
      toolsAndPipeline:
        "Code-Driven Video · Programmatic Visual Diagrams · Vertical Narrative Edit",
      consistencyApproach: {
        en: "Reusable animation scenes, synced captions, and timed visual diagrams across every topic.",
        id: "Adegan animasi terstruktur, takarir sinkron, serta diagram visual tepat waktu di tiap topik.",
      },
      visualQA: {
        en: "Checked visual accuracy against narration, vertical framing, and smooth scene transitions.",
        id: "Pemeriksaan kecocokan visual dengan narasi, framing vertikal rapi, serta transisi adegan mulus.",
      },
      deliverable:
        "16 Complete Explainer Videos + Production Folder (Source Code Structure, Scene Breakdown, Audio VO/SFX, Storyboard)",
    },
  },

  // ========================
  // SEPARATED AI DRAMAS & CODE LOCAL SERIES
  // ========================
  {
    id: "herman-kuadrat-drama",
    discNumber: "DISC 14",
    slug: "herman-kuadrat-drama",
    title: "Herman Kuadrat — Eps 01",
    subtitle: {
      en: "AI Character Drama Pilot · 9:16",
      id: "Episode Pilot Drama Karakter AI · 9:16",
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
      en: "Two-minute AI drama pilot centered on dialogue delivery, comedic timing, and consistent character appearances across scene cuts.",
      id: "Episode pilot drama AI berdurasi hampir dua menit yang berfokus pada dialog karakter, ritme cerita, dan konsistensi wajah lintas adegan.",
    },
    breakdown: {
      toolsAndPipeline:
        "AI Video Generation · Character Acting I2V · Dialogue Staging",
      consistencyApproach: {
        en: "Locked character faces and clothing throughout back-and-forth dialogue scenes.",
        id: "Wajah dan pakaian karakter dikunci agar tetap sama sepanjang adegan percakapan.",
      },
      visualQA: {
        en: "Checked eyeline direction, lip-sync timing, and natural facial expressions.",
        id: "Memastikan arah pandang wajar, gerak bibir pas dengan dialog, dan ekspresi tidak kaku.",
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
      en: "Three-minute emotional AI drama episode built around close-up facial acting, warm lighting, and steady story pacing.",
      id: "Episode drama emosional AI berdurasi tiga menit yang menonjolkan akting ekspresi wajah jarak dekat, pencahayaan hangat, dan alur cerita penuh.",
    },
    breakdown: {
      toolsAndPipeline:
        "AI Video Generation · Character I2V · Dramatic Sound & Edit",
      consistencyApproach: {
        en: "Consistent multi-character appearances and warm color grade across the whole episode.",
        id: "Konsistensi wajah beberapa karakter serta warna hangat yang seragam dari awal sampai akhir.",
      },
      visualQA: {
        en: "Reviewed subtle facial emotion, shot continuity, and dialogue timing across the full 3 minutes.",
        id: "Pemeriksaan ekspresi emosional, kesinambungan adegan, dan tempo dialog sepanjang 3 menit penuh.",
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
      id: "Serial Cerita Lokal Berbasis Kode (2 Episode)",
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
      en: "Two-part Indonesian urban satire series (Kota Hujan Utang and Kota Muka Tembok) built with code-driven video composition, synchronized voiceover, and vertical captions.",
      id: "Serial satir urban Indonesia 2 episode (Kota Hujan Utang dan Kota Muka Tembok) yang dibangun dengan komposisi video berbasis kode, voiceover sinkron, dan takarir vertikal.",
    },
    breakdown: {
      toolsAndPipeline:
        "Code-Driven Video · Modular Scene Composition · Vertical Series Render",
      consistencyApproach: {
        en: "Shared code templates, moody color grading, and consistent subtitle layout across both stories.",
        id: "Template kode terpadu, nuansa warna urban, dan tata letak subtitle konsisten di kedua cerita.",
      },
      visualQA: {
        en: "Checked frame timing, subtitle readability, and smooth scene transitions.",
        id: "Cek ketepatan frame, keterbacaan takarir, dan transisi antar adegan.",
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
      en: "Apparel Commercial Reel · 9:16",
      id: "Video Produk Pakaian AI · 9:16",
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
      en: "20-second apparel ad for Baju Tidur YAO keeping the exact print pattern, fabric drape, and home-studio lighting matched to the real product photo.",
      id: "Video iklan pakaian 20 detik untuk Baju Tidur YAO dengan motif kain, jatuhnya bahan, dan suasana studio yang sesuai dengan foto produk asli.",
    },
    breakdown: {
      toolsAndPipeline:
        "AI Video Generation · Apparel Reference Locking · E-Commerce Vertical Edit",
      consistencyApproach: {
        en: "Garment cut, pattern, and color pulled directly from product reference shots.",
        id: "Potongan baju, motif, dan warna dikunci langsung dari foto referensi produk.",
      },
      visualQA: {
        en: "Checked fabric pattern stability and natural movement without garment warping.",
        id: "Memastikan motif kain tidak bergeser dan gerak model tetap wajar.",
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
      en: "Automotive Accessories Ad Batch · 9:16",
      id: "Batch Video Aksesori Otomotif · 9:16",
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
      en: "Six short vertical ads for Emblem Scoopy (01-03) and Emblem Vario (01-03), keeping metallic badge lettering sharp for marketplace and social ads.",
      id: "Enam variasi iklan vertikal pendek untuk Emblem Scoopy (01-03) dan Emblem Vario (01-03), menjaga huruf logam tetap tajam untuk iklan marketplace dan media sosial.",
    },
    breakdown: {
      toolsAndPipeline:
        "AI Video Generation · Metallic Product Locking · Multi-Variation Ad Batch",
      consistencyApproach: {
        en: "Badge typography and chrome/gold finish matched across all 6 SKU videos.",
        id: "Bentuk huruf emblem dan kilau chrome/emas dijaga sama di 6 variasi video SKU.",
      },
      visualQA: {
        en: "Checked close-up shots so zero letters warp or blur.",
        id: "Pemeriksaan shot close-up agar huruf emblem tidak melengkung atau buram.",
      },
      deliverable:
        "6 Automotive Ad Reels (Scoopy 01-03 & Vario 01-03) + Production Folder (Scene Breakdown, Audio SFX, Visual Assets)",
    },
  },
  {
    id: "layangan-elang",
    discNumber: "DISC 19",
    slug: "layangan-elang",
    title: "Layangan Elang (4 Reels)",
    subtitle: {
      en: "Outdoor Product Ad Variations · 9:16",
      id: "Variasi Iklan Produk Outdoor · 9:16",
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
      en: "Four short outdoor product ads for Layangan Elang (01-03 and the 1.2M edition) showing wing motion and sky action for e-commerce feeds.",
      id: "Empat variasi video iklan produk outdoor untuk Layangan Elang (01-03 dan edisi 1.2M) yang memperlihatkan gerak sayap di udara untuk iklan e-commerce.",
    },
    breakdown: {
      toolsAndPipeline:
        "AI Video Generation · Outdoor Motion I2V · E-Commerce Ad Variations",
      consistencyApproach: {
        en: "Wing print, size proportion, and outdoor daylight kept consistent across all 4 clips.",
        id: "Corak sayap, proporsi ukuran, dan pencahayaan luar ruang dijaga seragam di 4 klip.",
      },
      visualQA: {
        en: "Checked natural wind motion and clean product shape against the sky.",
        id: "Memastikan gerak angin terlihat natural dan bentuk produk jelas terlihat di langit.",
      },
      deliverable:
        "4 Product Ad Variations (01-03 + 1.2M) + Production Folder (Scene Breakdown, Audio SFX, Visual Assets)",
    },
  },
];

export const CINEMA_DISCS = PROJECTS.filter((p) => p.featuredInCinema);
