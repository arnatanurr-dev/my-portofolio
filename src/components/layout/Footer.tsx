"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { PROFILE } from "@/data/profile";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-white/[0.08] bg-[#0b0b0e]">
      <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-5 py-8 sm:px-8 md:flex-row md:items-center">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] tracking-[0.06em] text-[#9a9892]">
          <span>
            © 2026 {PROFILE.name} — {PROFILE.location}
          </span>
          <span aria-hidden="true" className="text-white/20">
            ·
          </span>
          <time dateTime="2026-12-20" className="text-[#9a9892]/80">
            {t("Updated Dec 2026", "Diperbarui Des 2026")}
          </time>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] tracking-[0.06em] text-[#9a9892]">
          <Link href="/" className="transition-colors hover:text-[#f4f2ed]">
            {t("Home", "Beranda")}
          </Link>
          <Link href="/work" className="transition-colors hover:text-[#f4f2ed]">
            {t("Work", "Karya")}
          </Link>
          <Link href="/about" className="transition-colors hover:text-[#f4f2ed]">
            {t("About", "Profil")}
          </Link>
          <Link href="/contact" className="transition-colors hover:text-[#f4f2ed]">
            {t("Contact", "Kontak")}
          </Link>
          <a
            href={PROFILE.driveMasterUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#c8a46b] transition-opacity hover:opacity-80"
          >
            <span>Google Drive</span>
            <ArrowUpRight size={12} />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="transition-colors hover:text-[#f4f2ed]"
          >
            Email
          </a>
          <a
            href={`https://wa.me/${PROFILE.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#f4f2ed]"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </footer>
  );
}
