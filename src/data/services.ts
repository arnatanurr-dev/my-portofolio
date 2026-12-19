import { BilingualText } from "./profile";

export interface ImpactMetric {
  value: string;
  label: BilingualText;
  sublabel: BilingualText;
}

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    value: "40+",
    label: { en: "AI & Code Video Productions", id: "Produksi Video AI & Kode" },
    sublabel: {
      en: "AI Video Generation & Code-Driven Video",
      id: "AI Video Generation & Video Berbasis Kode",
    },
  },
  {
    value: "9 / Day",
    label: {
      en: "Autonomous Code-Video Pipeline",
      id: "Kapasitas Pipeline Video Kode Otomatis",
    },
    sublabel: {
      en: "18 Accounts · 6 Platforms · Up to 108 Posts/Day",
      id: "18 Akun · 6 Platform · Hingga 108 Posting/Hari",
    },
  },
  {
    value: "18+ Eps",
    label: { en: "Serialized AI Narratives", id: "Serial Naratif AI" },
    sublabel: {
      en: "Lantai 7 (10 Eps) & Pulau X (8 Eps)",
      id: "Lantai 7 (10 Eps) & Pulau X (8 Eps)",
    },
  },
  {
    value: "9 Clients",
    label: {
      en: "Commercial AI Photography",
      id: "Fotografi Komersial AI",
    },
    sublabel: {
      en: "Identity-Preserved Studio Stills",
      id: "Potret Studio & Preservasi Identitas",
    },
  },
];

export interface ServicePillar {
  number: string;
  trackBadge: BilingualText;
  title: BilingualText;
  description: BilingualText;
  deliverables: string[];
  ndaNote?: BilingualText;
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    number: "01",
    trackBadge: {
      en: "TRACK A · AI VIDEO GENERATION",
      id: "JALUR A · AI VIDEO GENERATION",
    },
    title: {
      en: "AI Generative Cinema, TVC & Reels",
      id: "Sinema Generatif AI, TVC & Reels",
    },
    description: {
      en: "Cinematic video production powered by AI Video Generation and Image-to-Video (I2V) orchestration—engineered for commercial TVCs, product ads, short films, and episodic series with strict character & style consistency.",
      id: "Produksi video sinematik menggunakan AI Video Generation dan orkestrasi Image-to-Video (I2V)—dirancang untuk iklan TVC, iklan produk, film pendek, dan serial bersambung dengan konsistensi karakter & gaya yang ketat.",
    },
    deliverables: [
      "Final Video Master (16:9 / 9:16)",
      "Production Folder: Storyboard & Scene Breakdown",
      "Audio VO / SFX & Visual Assets",
    ],
  },
  {
    number: "02",
    trackBadge: {
      en: "TRACK B · CODE-DRIVEN VIDEO",
      id: "JALUR B · VIDEO BERBASIS KODE",
    },
    title: {
      en: "Programmatic Motion Graphics & 3D Video",
      id: "Motion Graphic Terprogram & Video 3D",
    },
    description: {
      en: "Frame-accurate, code-engineered motion graphics and 3D visual explainers built with tailored programmatic video tooling—delivering razor-sharp typography, exact brand colors, and repeatable commercial templates.",
      id: "Motion graphic presisi frame dan video explainer 3D berbasis kode dengan stack pemrograman video yang disesuaikan tiap kebutuhan—menghadirkan tipografi tajam, warna brand akurat, dan template komersial yang konsisten.",
    },
    deliverables: [
      "Final Video Master + Source Code Structure",
      "Scene Breakdown & Storyboard",
      "Audio VO, SFX & Brand Assets Folder",
    ],
  },
  {
    number: "03",
    trackBadge: {
      en: "TRACK B+ · AUTONOMOUS PIPELINE",
      id: "JALUR B+ · PIPELINE OTOMATIS",
    },
    title: {
      en: "Automated Daily Video & Auto-Posting Systems",
      id: "Sistem Produksi Video Harian & Posting Otomatis",
    },
    description: {
      en: "End-to-end autonomous content engine combining scheduled AI agents, storyboard approval gates, AI voice synthesis, cloud GPU code-rendering, automated cloud archiving, and multi-platform scheduling.",
      id: "Mesin konten otomatis end-to-end memadukan AI agent terjadwal, gerbang persetujuan storyboard, sintesis voice-over AI, render video berbasis kode di cloud GPU, arsip cloud otomatis, hingga penjadwalan multi-platform.",
    },
    deliverables: [
      "Daily Rendered Videos + Organized Brand & Date Folders",
      "Code Templates, Scripts, Storyboards, Audio VO & SFX",
      "NDA Proof: 3 Brands · 9 Videos/Day · Up to 108 Posts/Day",
    ],
    ndaNote: {
      en: "Brand identities in the automation showcase are obscured under NDA — full system walkthrough available upon request.",
      id: "Identitas brand pada sistem otomatisasi disamarkan demi NDA — demo sistem lengkap tersedia saat diminta.",
    },
  },
];

export interface ProductionPackage {
  id: string;
  number: string;
  name: BilingualText;
  price: string;
  startingLabel: BilingualText;
  popular?: boolean;
  turnaround: BilingualText;
  revisions: BilingualText;
  trackSupport: BilingualText;
  features: { en: string[]; id: string[] };
  cta: BilingualText;
}

export const PRODUCTION_PACKAGES: ProductionPackage[] = [
  {
    id: "starter",
    number: "01",
    name: { en: "Starter", id: "Paket Basic (Starter)" },
    price: "Rp 100rb",
    startingLabel: { en: "STARTING FROM", id: "MULAI DARI" },
    turnaround: { en: "1–2 Days", id: "1–2 Hari" },
    revisions: { en: "1x Revision", id: "1x Revisi" },
    trackSupport: {
      en: "AI Video Gen or Code Video",
      id: "AI Video Gen / Video Kode",
    },
    features: {
      en: [
        "1 Vertical Video (TikTok / Reels, 15–30s)",
        "AI Video Generation or Code-Driven Motion",
        "Standard Voiceover, Dynamic Subtitles & Royalty-Free BGM",
        "Handoff Folder: Final Video + Storyboard, Scene Breakdown & Audio VO/SFX",
      ],
      id: [
        "1 Video Vertikal (TikTok / Reels, 15–30 detik)",
        "AI Video Generation atau Motion Berbasis Kode",
        "Voiceover Standar, Subtitle Dinamis & BGM Bebas Hak Cipta",
        "Folder Handoff: Video Final + Storyboard, Scene Breakdown & Audio VO/SFX",
      ],
    },
    cta: { en: "Select Starter", id: "Pilih Paket Starter" },
  },
  {
    id: "creator",
    number: "02",
    name: { en: "Creator", id: "Paket Standar (Creator)" },
    price: "Rp 350rb",
    startingLabel: { en: "STARTING FROM", id: "MULAI DARI" },
    popular: true,
    turnaround: { en: "3 Days", id: "3 Hari" },
    revisions: { en: "2x Revisions", id: "2x Revisi" },
    trackSupport: {
      en: "AI Video Gen or Code Video",
      id: "AI Video Gen / Video Kode",
    },
    features: {
      en: [
        "3 Vertical Videos (15–30s) OR 1 Horizontal Video (up to 1 min)",
        "Full Scriptwriting, Premium AI VO, Dynamic Captions & BGM",
        "AI Video Generation or Code-Driven Motion Graphics",
        "Full Production Folder: Final Video + Storyboard, Scene Breakdown, Audio VO/SFX & Code Structure (if Code Track)",
      ],
      id: [
        "3 Video Vertikal (15–30 detik) ATAU 1 Video Horizontal (s.d. 1 menit)",
        "Naskah Lengkap, AI Voiceover Premium, Dynamic Caption & BGM",
        "AI Video Generation atau Motion Graphic Berbasis Kode",
        "Folder Produksi Lengkap: Video Final + Storyboard, Scene Breakdown, Audio VO/SFX & Susunan Kode (jika Jalur Kode)",
      ],
    },
    cta: { en: "Select Creator", id: "Pilih Paket Creator" },
  },
  {
    id: "business",
    number: "03",
    name: { en: "Business", id: "Paket Premium (Business)" },
    price: "Rp 850rb",
    startingLabel: { en: "STARTING FROM", id: "MULAI DARI" },
    turnaround: { en: "5–7 Days", id: "5–7 Hari" },
    revisions: { en: "3x Revisions", id: "3x Revisi" },
    trackSupport: {
      en: "AI Video Gen + Code Hybrid",
      id: "Hybrid AI Video Gen + Kode",
    },
    features: {
      en: [
        "5 Vertical Videos (15–30s) OR 2 Horizontal Videos (up to 2 min)",
        "AI Avatar Presenter Support & Commercial Ad Copywriting",
        "Premium Editing, Visual QA & Premium VO/SFX",
        "Complete Production Package Folder: Final Videos, Storyboard, Scene Breakdown, Audio VO/SFX & Source Code",
      ],
      id: [
        "5 Video Vertikal (15–30 detik) ATAU 2 Video Horizontal (s.d. 2 menit)",
        "Fitur AI Avatar Presenter & Copywriting Iklan Komersial",
        "Editing Premium, Visual QA & Audio VO/SFX Premium",
        "Folder Paket Produksi Lengkap: Video Final, Storyboard, Scene Breakdown, Audio VO/SFX & Susunan Kode",
      ],
    },
    cta: { en: "Select Business", id: "Pilih Paket Business" },
  },
];

export interface ProcessStep {
  number: string;
  duration: BilingualText;
  title: BilingualText;
  description: BilingualText;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    duration: { en: "24h", id: "24 Jam" },
    title: { en: "Brief & Track Selection", id: "Brief & Pilih Jalur" },
    description: {
      en: "Creative alignment, script lock, and selecting the right track: AI Video Generation or Code-Driven Video tailored to your creative brief.",
      id: "Penyelarasan kreatif, penguncian naskah, dan penentuan jalur terbaik: AI Video Generation atau Code-Driven Video sesuai kebutuhan brief.",
    },
  },
  {
    number: "02",
    duration: { en: "Day 1–2", id: "Hari 1–2" },
    title: { en: "Storyboard / Code Template Lock", id: "Kunci Storyboard / Template" },
    description: {
      en: "Master keyframes & character anchors for Video Gen—or brand layout, typography, and 3D motion template setup for Code Video.",
      id: "Keyframe master & kunci karakter untuk Video Gen—atau setup layout brand, tipografi, dan template 3D untuk Video Kode.",
    },
  },
  {
    number: "03",
    duration: { en: "Day 2–5", id: "Hari 2–5" },
    title: {
      en: "Synthesis / Render & Visual QA",
      id: "Sintesis / Render & Audit QA",
    },
    description: {
      en: "AI motion generation or programmatic code-driven rendering, followed by frame-accurate Visual QA, VO/SFX sync, and subtitle polish.",
      id: "Generasi gerak AI atau render video berbasis kode, diikuti audit Visual QA presisi frame, sinkronisasi VO/SFX, dan polesan takarir.",
    },
  },
  {
    number: "04",
    duration: { en: "Day 2–7", id: "Hari 2–7" },
    title: { en: "Revisions & Master Handoff", id: "Revisi & Serah Terima" },
    description: {
      en: "Starter in 1–2 days, Creator in 3 days, Business & Commercial in 5–7 days—delivered with the final video plus an organized Google Drive folder containing storyboard, scene breakdown, audio VO/SFX, and source code structure.",
      id: "Starter 1–2 hari, Creator 3 hari, Business & Komersial 5–7 hari—diserahkan berupa video final beserta folder Google Drive terstruktur berisi storyboard, scene breakdown, audio VO/SFX, dan susunan kode.",
    },
  },
];

export interface FaqItem {
  number: string;
  question: BilingualText;
  answer: BilingualText;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    number: "01",
    question: {
      en: "What is the difference between Video Generation and Code-Driven Video?",
      id: "Apa bedanya jalur Video Generation dan Code-Driven Video?",
    },
    answer: {
      en: "AI Video Generation excels at photorealistic cinema, human actors, commercial TVCs, product macro shots, and episodic narratives. Code-Driven Video excels at razor-sharp brand motion graphics, SaaS UI animations, 3D data explainers, and scalable daily auto-rendered video pipelines—with tooling adapted specifically to each video's visual needs. Both tracks are delivered with the final video plus a structured production folder (storyboard, scene breakdown, audio VO/SFX, and source code where applicable).",
      id: "Jalur AI Video Generation unggul untuk sinema fotorealistis, talenta manusia, iklan TVC, makro produk, dan serial cerita. Jalur Code-Driven Video unggul untuk motion graphic brand tajam, animasi UI/SaaS, explainer 3D, serta pipeline render harian otomatis—dengan pemilihan teknologi yang disesuaikan karakter tiap video. Kedua jalur diserahkan lengkap berupa video final beserta folder produksi terstruktur (storyboard, scene breakdown, audio VO/SFX, dan susunan kode bila jalur kode).",
    },
  },
  {
    number: "02",
    question: {
      en: "How fast is turnaround across packages?",
      id: "Berapa lama estimasi pengerjaan di tiap paket?",
    },
    answer: {
      en: "Starter (1 vertical reel) is delivered in 1–2 days; Creator (3 reels or 1 horizontal video) in 3 days; Business & Commercial TVCs in 5–7 days. Custom automated multi-brand video pipelines are delivered on an agreed technical milestone.",
      id: "Paket Starter (1 reel vertikal) selesai dalam 1–2 hari; Creator (3 reel atau 1 video horizontal) dalam 3 hari; Business & TVC Komersial dalam 5–7 hari. Sistem otomatisasi konten kustom dikerjakan sesuai milestone teknis yang disepakati.",
    },
  },
  {
    number: "03",
    question: {
      en: "How do revisions and Visual QA work?",
      id: "Bagaimana proses revisi dan Audit Visual QA berjalan?",
    },
    answer: {
      en: "Every package includes structured revisions (1x Starter, 2x Creator, 3x Business) plus script/storyboard confirmation before final rendering. Every generative shot is audited for facial stability, anatomy, and camera smoothness.",
      id: "Setiap paket mencakup revisi terstruktur (1x Starter, 2x Creator, 3x Business) serta konfirmasi naskah/storyboard sebelum render akhir. Setiap shot generatif diaudit untuk stabilitas wajah, anatomi, dan kehalusan kamera.",
    },
  },
  {
    number: "04",
    question: {
      en: "Do you guarantee viral views or social algorithm performance?",
      id: "Apakah ada jaminan video pasti viral atau jumlah views tertentu?",
    },
    answer: {
      en: "No—we are upfront about this. No studio controls social media algorithms. What we guarantee is studio-grade visual craft, brand consistency, clean audio-visual pacing, and reliable delivery timelines.",
      id: "Tidak—kami jujur sejak awal bahwa tidak ada studio yang mengontrol algoritma platform. Yang kami jamin adalah kualitas produksi visual yang rapi, konsistensi brand, ritme audio-visual kuat, dan ketepatan waktu pengiriman.",
    },
  },
  {
    number: "05",
    question: {
      en: "How do you handle NDA privacy and confidential client work?",
      id: "Bagaimana kebijakan NDA dan kerahasiaan proyek klien?",
    },
    answer: {
      en: "Client confidentiality is respected by default. Sensitive commercial campaigns and multi-brand automation deployments can be anonymized or kept off public showcase—additional NDA case studies are shared privately upon request.",
      id: "Kerahasiaan klien selalu dijaga. Kampanye komersial sensitif maupun sistem otomatisasi multi-brand dapat disamarkan atau tidak dipublikasikan—studi kasus NDA tambahan dibagikan secara privat saat diminta.",
    },
  },
];

export interface BeforeAfterCase {
  id: string;
  label: BilingualText;
  clientTag: string;
  summary: BilingualText;
  beforeImage: string;
  afterImage: string;
}

export const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    id: "client-01",
    label: { en: "Client 01", id: "Klien 01" },
    clientTag: "IDENTITY LOCK · STUDIO LIGHTING",
    summary: {
      en: "Everyday reference capture transformed into studio-grade editorial lighting while preserving natural facial structure and expression.",
      id: "Foto referensi sehari-hari ditransformasi menjadi potret editorial berstandar studio dengan mempertahankan struktur wajah dan ekspresi alami.",
    },
    beforeImage: "/images/before-after/client1-before.jpg",
    afterImage: "/images/before-after/client1-after.jpg",
  },
  {
    id: "client-02",
    label: { en: "Client 02", id: "Klien 02" },
    clientTag: "COMMERCIAL RETOUCH · RELIGHTING",
    summary: {
      en: "Multi-reference identity conditioning with realistic skin pore retention and controlled studio depth of field.",
      id: "Pengondisian identitas multi-referensi dengan tekstur kulit realistis dan kedalaman ruang studio terkontrol.",
    },
    beforeImage: "/images/before-after/client2-before.jpg",
    afterImage: "/images/before-after/client2-after.jpg",
  },
  {
    id: "client-03",
    label: { en: "Client 03", id: "Klien 03" },
    clientTag: "EDITORIAL PORTRAIT · COLOR GRADE",
    summary: {
      en: "Clean wardrobe, studio backdrop reconstruction, and cohesive color grading ready for commercial brand usage.",
      id: "Rekonstruksi latar studio, busana rapi, dan color grading seragam siap pakai untuk kebutuhan komersial.",
    },
    beforeImage: "/images/before-after/client3-before.jpg",
    afterImage: "/images/before-after/client3-after.jpg",
  },
];
