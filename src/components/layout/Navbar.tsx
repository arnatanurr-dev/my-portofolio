"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { PROFILE } from "@/data/profile";

export function Navbar() {
  const pathname = usePathname();
  const { locale, setLocale, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const navItems = [
    { href: "/", label: t("Home", "Beranda") },
    { href: "/work", label: t("Work", "Karya") },
    { href: "/about", label: t("About", "Profil & CV") },
    { href: "/contact", label: t("Contact", "Kontak") },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.08] bg-[#0b0b0e]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8">
        {/* Wordmark */}
        <Link
          href="/"
          aria-label={`${PROFILE.name} — ${t("Home", "Beranda")}`}
          className="group flex items-center gap-1.5 font-serif text-xl tracking-[0.06em] text-[#f4f2ed] transition-colors hover:text-[#c8a46b]"
        >
          <span>{PROFILE.monogram}</span>
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 rounded-full bg-[#c8a46b] transition-transform duration-300 group-hover:scale-125"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative py-1 text-[13px] tracking-[0.04em] transition-colors ${
                  isActive
                    ? "text-[#f4f2ed]"
                    : "text-[#9a9892] hover:text-[#f4f2ed]"
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 -bottom-[2px] left-0 h-[1px] bg-[#c8a46b]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls: Bilingual Pill + Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <div
            className="inline-flex items-center rounded-full border border-white/[0.12] bg-[#141418]/90 p-0.5 font-mono text-[11px] tracking-[0.08em]"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              aria-label="Switch language to English"
              className={`cursor-pointer rounded-full px-2.5 py-1 transition-colors ${
                locale === "en"
                  ? "bg-[#c8a46b] text-[#0b0b0e] font-medium"
                  : "text-[#9a9892] hover:text-[#f4f2ed]"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLocale("id")}
              aria-pressed={locale === "id"}
              aria-label="Ganti bahasa ke Indonesia"
              className={`cursor-pointer rounded-full px-2.5 py-1 transition-colors ${
                locale === "id"
                  ? "bg-[#c8a46b] text-[#0b0b0e] font-medium"
                  : "text-[#9a9892] hover:text-[#f4f2ed]"
              }`}
            >
              ID
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded border border-white/[0.08] text-[#f4f2ed] md:hidden"
            aria-label={mobileOpen ? t("Close menu", "Tutup menu") : t("Open menu", "Buka menu")}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-white/[0.08] bg-[#0b0b0e]/98 px-6 py-5 md:hidden"
        >
          <nav className="flex flex-col gap-4" aria-label="Mobile navigation">
            {navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between border-b border-white/[0.06] pb-3 text-base ${
                    isActive ? "text-[#c8a46b]" : "text-[#f4f2ed]"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#c8a46b]" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
