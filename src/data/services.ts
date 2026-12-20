import { BilingualText } from "./profile";

export interface ImpactMetric {
  value: string;
  label: BilingualText;
  sublabel: BilingualText;
}

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    value: "40+",
    label: { en: "Completed Video Projects", id: "Proyek Video Selesai" },
    sublabel: {
      en: "AI Video Generation & Code-Driven Video",
      id: "AI Video Generation & Video Berbasis Kode",
    },
  },
  {
    value: "9 / Day",
    label: {
      en: "Automated Video Output",
      id: "Output Sistem Video Otomatis",
    },
    sublabel: {
      en: "3 Brands · 18 Accounts · 6 Platforms",
      id: "3 Brand · 18 Akun · 6 Platform",
    },
  },
  {
    value: "20+ Eps",
    label: { en: "Serialized Video Chapters", id: "Episode Serial Terbit" },
    sublabel: {
      en: "Lantai 7 (10 Eps), Pulau X (8 Eps), Story Local",
      id: "Lantai 7 (10 Eps), Pulau X (8 Eps), Story Local",
    },
  },
  {
    value: "9 Clients",
    label: {
      en: "AI Commercial Photography",
      id: "Foto Komersial AI",
    },
    sublabel: {
      en: "27 Studio Portraits with Face Consistency",
      id: "27 Potret Studio dengan Wajah Asli Terjaga",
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
      en: "Commercial TVCs, Product Ads & AI Short Films",
      id: "Iklan TVC, Video Produk & Film Pendek AI",
    },
    description: {
      en: "Realistic AI video production using Image-to-Video (I2V) workflows for commercial spots, product reels, short films, and character dramas. Faces, outfits, and product labels stay consistent from shot to shot.",
      id: "Jasa pembuatan video AI realistis dengan alur Image-to-Video (I2V) untuk iklan TVC, video produk e-commerce, film pendek, dan drama karakter. Wajah, kostum, dan detail label produk dijaga konsisten dari satu adegan ke adegan berikutnya.",
    },
    deliverables: [
      "Final Video Master (16:9 or 9:16)",
      "Production Folder: Storyboard & Scene Breakdown",
      "Audio VO, SFX & Reference Visuals",
    ],
  },
  {
    number: "02",
    trackBadge: {
      en: "TRACK B · CODE-DRIVEN VIDEO",
      id: "JALUR B · VIDEO BERBASIS KODE",
    },
    title: {
      en: "Code-Driven Motion Graphics, Series & Explainers",
      id: "Motion Graphic, Serial & Explainer Berbasis Kode",
    },
    description: {
      en: "Videos built directly in code when a project calls for sharp typography, exact brand colors, kinetic captions, or repeatable episode templates. Ideal for fintech motion spots, visual explainers, and serialized vertical content.",
      id: "Video yang dibangun langsung lewat kode untuk kebutuhan tipografi tajam, warna brand yang persis, takarir dinamis, dan template episode yang bisa dipakai ulang. Cocok untuk motion graphic fintech, video explainer, dan serial vertikal.",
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
      en: "TRACK C · AI AUTOMATION",
      id: "JALUR C · OTOMATISASI AI",
    },
    title: {
      en: "Automated Daily Video & Multi-Platform Posting",
      id: "Sistem Video Harian & Posting Otomatis",
    },
    description: {
      en: "Custom automation pipelines that take a content brief from daily scheduling and client approval to voiceover generation, cloud GPU video rendering, organized Drive storage, and scheduled posting across social platforms.",
      id: "Sistem otomatisasi kustom yang menjalankan alur produksi dari jadwal harian dan persetujuan klien, pembuatan voiceover, render video di cloud GPU, penyimpanan rapi di Google Drive, sampai penjadwalan posting otomatis ke berbagai media sosial.",
    },
    deliverables: [
      "Daily Rendered Videos Sorted by Brand & Date",
      "Code Templates, Scripts, Storyboards & Audio VO/SFX",
      "Proven Capacity: 3 Brands · 9 Videos/Day · Up to 108 Posts/Day",
    ],
    ndaNote: {
      en: "Client brand names and internal scripts in the demo are blurred under NDA. A private walkthrough is available on request.",
      id: "Nama brand klien dan skrip internal pada video demo disensor sesuai NDA. Penjelasan sistem lebih detail tersedia secara privat saat diminta.",
    },
  },
  {
    number: "04",
    trackBadge: {
      en: "TRACK D · WEB & MOBILE APPS",
      id: "JALUR D · APLIKASI WEB & MOBILE",
    },
    title: {
      en: "Custom Web Dashboards & Cross-Platform Mobile Apps",
      id: "Aplikasi Web Full-Stack & Mobile Lintas Platform",
    },
    description: {
      en: "Full-stack web applications (Next.js, React, TypeScript), admin dashboards, multi-portal business systems, and cross-platform Flutter mobile apps backed by Supabase / PostgreSQL — engineered from database schema and role-based auth through tested builds.",
      id: "Pengembangan aplikasi web full-stack (Next.js, React, TypeScript), dashboard admin, sistem bisnis multi-portal, serta aplikasi mobile lintas platform Flutter berbasis Supabase / PostgreSQL — mulai dari rancangan skema database, autentikasi berbasis peran, hingga build siap uji.",
    },
    deliverables: [
      "Next.js / React Web App or Flutter Android Build (APK)",
      "Supabase / PostgreSQL Schema & Role-Based Auth",
      "Clean Source Code & Technical Documentation",
    ],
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
    turnaround: { en: "1-2 Days", id: "1-2 Hari" },
    revisions: { en: "1x Revision", id: "1x Revisi" },
    trackSupport: {
      en: "AI Video Gen or Code Video",
      id: "AI Video Gen / Video Kode",
    },
    features: {
      en: [
        "1 Vertical Video (TikTok / Reels, 15-30s)",
        "AI Video Generation or Code-Driven Motion",
        "Standard Voiceover, Dynamic Subtitles & Royalty-Free BGM",
        "Handoff Folder: Final Video, Storyboard, Scene Breakdown & Audio VO/SFX",
      ],
      id: [
        "1 Video Vertikal (TikTok / Reels, 15-30 detik)",
        "AI Video Generation atau Motion Berbasis Kode",
        "Voiceover Standar, Subtitle Dinamis & BGM Bebas Hak Cipta",
        "Folder Handoff: Video Final, Storyboard, Scene Breakdown & Audio VO/SFX",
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
        "3 Vertical Videos (15-30s) OR 1 Horizontal Video (up to 1 min)",
        "Full Scriptwriting, Premium AI VO, Dynamic Captions & BGM",
        "AI Video Generation or Code-Driven Motion Graphics",
        "Complete Folder: Final Video, Storyboard, Scene Breakdown, Audio VO/SFX & Code Structure (for Code Track)",
      ],
      id: [
        "3 Video Vertikal (15-30 detik) ATAU 1 Video Horizontal (s.d. 1 menit)",
        "Naskah Lengkap, AI Voiceover Premium, Dynamic Caption & BGM",
        "AI Video Generation atau Motion Graphic Berbasis Kode",
        "Folder Lengkap: Video Final, Storyboard, Scene Breakdown, Audio VO/SFX & Susunan Kode (jika Jalur Kode)",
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
    turnaround: { en: "5-7 Days", id: "5-7 Hari" },
    revisions: { en: "3x Revisions", id: "3x Revisi" },
    trackSupport: {
      en: "AI Video Gen + Code Hybrid",
      id: "Hybrid AI Video Gen + Kode",
    },
    features: {
      en: [
        "5 Vertical Videos (15-30s) OR 2 Horizontal Videos (up to 2 min)",
        "AI Avatar Presenter & Commercial Ad Copywriting",
        "Full Editing, Visual QA & Premium VO/SFX",
        "Complete Folder: Final Videos, Storyboard, Scene Breakdown, Audio VO/SFX & Source Code",
      ],
      id: [
        "5 Video Vertikal (15-30 detik) ATAU 2 Video Horizontal (s.d. 2 menit)",
        "Fitur AI Avatar Presenter & Copywriting Iklan Komersial",
        "Editing Penuh, Visual QA & Audio VO/SFX Premium",
        "Folder Lengkap: Video Final, Storyboard, Scene Breakdown, Audio VO/SFX & Susunan Kode",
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
    title: {
      en: "Discovery & Track Alignment",
      id: "Brief & Penentuan Jalur",
    },
    description: {
      en: "We align on your goals, scope, and timeline — choosing the right track across AI Video Generation, Code-Driven Motion, AI Automation, or Web & Mobile App Development.",
      id: "Kita selaraskan tujuan, cakupan fitur, dan target waktu — lalu memilih jalur yang paling tepat antara AI Video Generation, Motion Kode, Otomatisasi AI, atau Aplikasi Web & Mobile.",
    },
  },
  {
    number: "02",
    duration: { en: "Blueprint", id: "Perancangan" },
    title: {
      en: "Concept, Architecture & Preview",
      id: "Konsep, Arsitektur & Preview",
    },
    description: {
      en: "I lock the blueprint before full execution: storyboards and visual references for video or photo, and UI flows, database schema, or pipeline architecture for web, mobile, and automation.",
      id: "Saya kunci cetak biru sebelum eksekusi penuh: storyboard dan referensi visual untuk video/foto, serta alur UI, skema database, atau arsitektur sistem untuk aplikasi web, mobile, dan otomatisasi.",
    },
  },
  {
    number: "03",
    duration: { en: "Execution", id: "Eksekusi" },
    title: {
      en: "Build, Production & QA",
      id: "Produksi, Pengembangan & QA",
    },
    description: {
      en: "Core production or development runs with structured quality checks — frame-by-frame visual QA and audio sync for media, or end-to-end feature testing for apps and automated pipelines.",
      id: "Produksi visual atau pengembangan aplikasi dijalankan dengan pemeriksaan kualitas terstruktur — audit visual per frame dan sinkronisasi audio untuk media, atau pengujian fitur menyeluruh untuk aplikasi dan sistem otomatis.",
    },
  },
  {
    number: "04",
    duration: { en: "Handoff", id: "Serah Terima" },
    title: {
      en: "Revisions & Clean Handoff",
      id: "Revisi & Serah Terima Rapi",
    },
    description: {
      en: "After review and agreed revision rounds, you receive the final deliverable neatly organized: video masters with production asset folders, or clean source code, database schema, and technical documentation.",
      id: "Setelah tahap peninjauan dan revisi, hasil akhir diserahkan secara terstruktur: master video lengkap beserta folder aset produksi, atau source code rapi, skema database, dan dokumentasi teknis.",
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
      en: "What is the difference between AI Video Generation and Code-Driven Video?",
      id: "Apa bedanya AI Video Generation dan Code-Driven Video?",
    },
    answer: {
      en: "AI Video Generation works best for realistic people, commercial TVCs, product macro shots, and live-action style short films. Code-Driven Video works best for brand motion graphics, UI animations, visual explainers, serialized vertical series, and daily auto-rendered pipelines, with tools chosen based on what each video needs. Both tracks come with the final video and an organized folder containing the storyboard, scene breakdown, audio VO/SFX, and source code if built in code.",
      id: "AI Video Generation cocok untuk visual realistis seperti aktor manusia, iklan TVC, shot makro produk, dan film pendek sinematik. Code-Driven Video cocok untuk motion graphic brand, animasi UI, explainer visual, serial vertikal, serta pipeline render harian otomatis, dengan pemilihan teknologi yang disesuaikan kebutuhan tiap video. Keduanya diserahkan bersama video final dan folder produksi berisi storyboard, scene breakdown, audio VO/SFX, serta susunan kode bila jalur kode.",
    },
  },
  {
    number: "02",
    question: {
      en: "How long does each video package take?",
      id: "Berapa lama waktu pengerjaan tiap paket?",
    },
    answer: {
      en: "Starter (1 vertical video, 15-30s) takes 1-2 days. Creator (3 vertical videos or 1 horizontal video up to 1 minute) takes 3 days. Business (5 vertical videos or 2 horizontal videos up to 2 minutes) and custom commercial TVCs take 5-7 days. Automated multi-brand pipelines follow an agreed project schedule.",
      id: "Paket Starter (1 video vertikal 15-30 detik) butuh 1-2 hari. Paket Creator (3 video vertikal atau 1 video horizontal hingga 1 menit) butuh 3 hari. Paket Business (5 video vertikal atau 2 video horizontal hingga 2 menit) serta TVC komersial butuh 5-7 hari. Sistem otomatisasi konten kustom dikerjakan sesuai jadwal milestone yang disepakati.",
    },
  },
  {
    number: "03",
    question: {
      en: "How do revisions and quality checks work?",
      id: "Bagaimana alur revisi dan pemeriksaan kualitas visualnya?",
    },
    answer: {
      en: "Every package includes revision rounds (1x for Starter, 2x for Creator, 3x for Business) and script or storyboard approval before final rendering. Every generative shot is checked for face consistency, anatomy, and smooth camera motion.",
      id: "Setiap paket sudah termasuk jatah revisi (1x Starter, 2x Creator, 3x Business) serta persetujuan naskah dan storyboard sebelum render akhir. Setiap adegan generatif diperiksa ulang agar wajah konsisten, anatomi wajar, dan gerak kamera stabil.",
    },
  },
  {
    number: "04",
    question: {
      en: "Do you guarantee viral views or specific reach?",
      id: "Apakah ada jaminan video pasti viral atau tembus jumlah views tertentu?",
    },
    answer: {
      en: "No. Nobody can promise social media algorithm outcomes. What I guarantee is clean production quality, visual consistency with your brand, synced audio and captions, and on-time delivery.",
      id: "Tidak. Tidak ada produser atau studio yang bisa menjamin algoritma media sosial. Yang saya jamin adalah kualitas visual yang rapi, konsistensi dengan identitas brand Anda, audio dan subtitle sinkron, serta pengiriman tepat waktu.",
    },
  },
  {
    number: "05",
    question: {
      en: "How do you handle NDA and confidential client projects?",
      id: "Bagaimana kebijakan NDA dan kerahasiaan proyek klien?",
    },
    answer: {
      en: "Confidentiality is standard. Client names, internal prompts, and private automation systems can be blurred or kept out of public portfolios, and private case studies are only shared with permission.",
      id: "Kerahasiaan proyek klien selalu dijaga. Nama brand, detail internal, maupun sistem otomatisasi privat bisa disensor atau tidak dipublikasikan sama sekali di portofolio publik.",
    },
  },
  {
    number: "06",
    question: {
      en: "Do you also build custom web and mobile applications?",
      id: "Apakah juga menerima jasa pembuatan aplikasi web dan mobile?",
    },
    answer: {
      en: "Yes. Beyond video and AI production, I build full-stack web apps (Next.js, React, TypeScript) and cross-platform mobile apps (Flutter + Supabase/PostgreSQL) such as admin dashboards, POS & inventory systems, HRIS portals, and consumer apps, scoped and priced by milestone.",
      id: "Ya. Selain produksi video dan AI, saya juga mengerjakan pembuatan aplikasi web full-stack (Next.js, React, TypeScript) serta aplikasi mobile Flutter + Supabase/PostgreSQL seperti dashboard admin, kasir POS & gudang, portal HRIS, dan aplikasi konsumen dengan sistem milestone sesuai cakupan fitur.",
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
      en: "Casual phone reference turned into a studio prewedding portrait while keeping the couple's real faces and natural expressions.",
      id: "Foto referensi kasual dari HP diolah menjadi potret prewedding studio dengan wajah asli dan ekspresi natural tetap terjaga.",
    },
    beforeImage: "/images/before-after/client1-before.jpg",
    afterImage: "/images/before-after/client1-after.jpg",
  },
  {
    id: "client-02",
    label: { en: "Client 02", id: "Klien 02" },
    clientTag: "COMMERCIAL RETOUCH · RELIGHTING",
    summary: {
      en: "Multi-photo face matching with realistic skin texture and balanced studio lighting.",
      id: "Pencocokan wajah dari beberapa foto referensi dengan tekstur kulit alami dan pencahayaan studio seimbang.",
    },
    beforeImage: "/images/before-after/client2-before.jpg",
    afterImage: "/images/before-after/client2-after.jpg",
  },
  {
    id: "client-03",
    label: { en: "Client 03", id: "Klien 03" },
    clientTag: "EDITORIAL PORTRAIT · COLOR GRADE",
    summary: {
      en: "Clean wardrobe styling, reconstructed studio background, and even color grading ready for commercial use.",
      id: "Penataan busana, latar studio baru yang rapi, dan warna foto merata siap dipakai untuk keperluan publikasi.",
    },
    beforeImage: "/images/before-after/client3-before.jpg",
    afterImage: "/images/before-after/client3-after.jpg",
  },
];
