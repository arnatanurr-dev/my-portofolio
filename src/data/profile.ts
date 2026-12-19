export interface BilingualText {
  en: string;
  id: string;
}

export const PROFILE = {
  name: "Arnata Nur Rasyid",
  monogram: "ARNATA",
  role: {
    en: "AI Video Producer & Creative Technologist",
    id: "Produser Video AI & Creative Technologist",
  },
  location: "Jakarta, Indonesia",
  email: "arnatanurr@gmail.com",
  phoneDisplay: "(+62) 813-2207-8506",
  whatsappNumber: "6281322078506",
  driveMasterUrl:
    "https://drive.google.com/drive/folders/19yhGXnTHH8mN7nYX97GrW-FJWR-NO6nd",
  driveVideoUrl:
    "https://drive.google.com/drive/folders/1Zhl1x0c87cdw1Cscg2NKkMhTMrtr7xf_",
  drivePhotoUrl:
    "https://drive.google.com/drive/folders/1G8LGdV5oJjCK0Yo8UO1sjHwgZiq3lVFR",
  driveAutomationUrl:
    "https://drive.google.com/drive/folders/1fI5ZfVKyJdB2KliJQukpI3DrytbXiR1Y",
  cvPath: "/cv/Arnata-Nur-Rasyid-CV.html",
  summary: {
    en: "Informatics student at Universitas Bina Sarana Informatika working as an AI video producer and creative technologist in Jakarta. I produce commercial TVCs, product ads, short films, code-driven motion graphics, and automated daily video pipelines for brands and agencies across Indonesia.",
    id: "Mahasiswa S1 Informatika di Universitas Bina Sarana Informatika yang bekerja sebagai produser video AI dan creative technologist di Jakarta. Saya memproduksi iklan TVC, video produk, film pendek, motion graphic berbasis kode, serta sistem otomatisasi konten video harian untuk brand dan agensi di Indonesia.",
  },
  experiences: [
    {
      featured: true,
      company: "PT. Megan Intelegensi Teknologi",
      role: {
        en: "AI Prompting (Probationary Employee)",
        id: "AI Prompting (Masa Percobaan)",
      },
      period: {
        en: "Sep 2026 - Oct 2026",
        id: "Sep 2026 - Okt 2026",
      },
      highlights: {
        en: [
          "Wrote and tuned multimodal visual prompts (CFG, seed, negative prompts) to keep character faces, products, and lighting consistent across commercial assets.",
          "Built Image-to-Video (I2V) production workflows from concept keyframes through final commercial delivery.",
          "Ran structured A/B prompt tests across video generation models to reduce visual glitches and keep shots close to the brief.",
          "Reviewed every rendered clip frame by frame to catch facial distortion, hand errors, and unstable camera movement before final editing.",
        ],
        id: [
          "Menyusun dan menyetel prompt visual multimodal (CFG, seed, negative prompt) agar wajah karakter, bentuk produk, dan pencahayaan tetap konsisten di aset komersial.",
          "Menjalankan alur produksi Image-to-Video (I2V) mulai dari keyframe konsep sampai pengiriman video komersial akhir.",
          "Melakukan pengujian A/B prompt secara terukur di beberapa model video AI untuk menekan kesalahan visual dan menjaga hasil tetap sesuai brief.",
          "Memeriksa setiap klip render per frame untuk membereskan distorsi wajah, kesalahan jari atau anatomi, dan gerak kamera yang goyang sebelum masuk editing akhir.",
        ],
      },
    },
    {
      featured: false,
      company: "PT. Mega Artha Caraka",
      role: {
        en: "IT Support & Network Specialist (Internship)",
        id: "IT Support & Network Specialist (Magang)",
      },
      period: {
        en: "Feb 2022 - May 2022",
        id: "Feb 2022 - Mei 2022",
      },
      compactSummary: {
        en: "Handled server maintenance, LAN/WAN network stability, and CCTV camera installation at the Ministry of Defense (Pondok Labu).",
        id: "Menangani perawatan server, kestabilan jaringan LAN/WAN, dan pemasangan kamera pengawas CCTV di Kementerian Pertahanan (Pondok Labu).",
      },
      highlights: {
        en: [
          "Monitored LAN/WAN networks and resolved connection issues across office facilities.",
          "Installed and configured CCTV cameras and network video recorders.",
          "Maintained on-premise server hardware at the Ministry of Defense (Pondok Labu).",
        ],
        id: [
          "Memantau jaringan LAN/WAN dan menangani gangguan koneksi di area perkantoran.",
          "Memasang serta mengonfigurasi kamera CCTV dan perangkat perekam jaringan.",
          "Merawat perangkat keras server on-premise di Kementerian Pertahanan (Pondok Labu).",
        ],
      },
    },
  ],
  education: [
    {
      featured: true,
      institution: "Universitas Bina Sarana Informatika",
      degree: {
        en: "Bachelor of Computer Science (S.Kom), Informatics",
        id: "Sarjana Komputer (S.Kom), Ilmu Informatika",
      },
      period: {
        en: "Sep 2023 - Present",
        id: "Sep 2023 - Sekarang",
      },
      details: {
        en: "Coursework covers software engineering, machine learning, data mining, and computational problem solving.",
        id: "Fokus perkuliahan pada rekayasa perangkat lunak, machine learning, data mining, dan komputasi terapan.",
      },
    },
    {
      featured: false,
      institution: "SMK Kampung Jawa",
      degree: {
        en: "Vocational High School, Computer & Network Engineering",
        id: "SMK, Teknik Komputer & Jaringan (TKJ)",
      },
      period: {
        en: "Jul 2020 - Jul 2023",
        id: "Jul 2020 - Jul 2023",
      },
      details: {
        en: "Hands-on training in PC assembly, LAN/WAN networking, server administration, and hardware repair.",
        id: "Praktik perakitan komputer, instalasi jaringan LAN/WAN, administrasi server, dan perbaikan hardware.",
      },
    },
  ],
  capabilities: [
    {
      label: {
        en: "AI VIDEO PRODUCTION",
        id: "PRODUKSI VIDEO AI",
      },
      items: {
        en: "Commercial TVC Production, Image-to-Video (I2V), Character & Product Consistency, Visual Prompting, Frame-by-Frame Visual QA, Post-Production.",
        id: "Produksi Iklan TVC, Image-to-Video (I2V), Konsistensi Karakter & Produk, Visual Prompting, Audit Visual QA per Frame, Pascaproduksi.",
      },
    },
    {
      label: {
        en: "CODE VIDEO & AUTOMATION",
        id: "VIDEO KODE & OTOMATISASI",
      },
      items: {
        en: "Code-Driven Motion Graphics, Episodic & Explainer Video Systems, Multi-Brand Auto-Render Pipelines, Web & Mobile Development.",
        id: "Motion Graphic Berbasis Kode, Sistem Video Serial & Explainer, Pipeline Render Otomatis Multi-Brand, Pengembangan Web & Mobile.",
      },
    },
    {
      label: {
        en: "INFRASTRUCTURE & WORKFLOW",
        id: "INFRASTRUKTUR & ALUR KERJA",
      },
      items: {
        en: "LAN/WAN Networking, On-Premise Server Maintenance, Hardware Troubleshooting, Technical Documentation, Direct Client Communication.",
        id: "Jaringan LAN/WAN, Perawatan Server On-Premise, Troubleshooting Hardware, Dokumentasi Teknis, Komunikasi Langsung dengan Klien.",
      },
    },
  ],
};
