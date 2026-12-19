"use client";

import React from "react";
import { ArrowUpRight, Download } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useLanguage } from "@/context/LanguageContext";
import { Footer } from "@/components/layout/Footer";

export default function AboutPage() {
  const { locale, t } = useLanguage();

  return (
    <main id="main-content" className="min-h-dvh bg-[#0b0b0e]">
      <div className="mx-auto max-w-[1440px] px-5 pt-28 pb-24 sm:px-8">
        {/* Asymmetric 7:5 Editorial Profile Header */}
        <section className="grid grid-cols-1 items-start gap-12 border-b border-white/[0.08] pb-16 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#c8a46b]">
              {t("ABOUT & CURRICULUM VITAE", "PROFIL & CURRICULUM VITAE")}
            </div>

            <h1 className="mt-4 font-serif text-4xl leading-[1.06] text-[#f4f2ed] sm:text-6xl lg:text-7xl">
              {t(
                "Bridging Generative AI With Cinematic Storytelling",
                "Menjembatani AI Generatif Dengan Sinematografi"
              )}
            </h1>

            <p className="mt-6 max-w-2xl text-[16px] leading-relaxed text-[#d1c5b5]">
              {PROFILE.summary[locale]}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={PROFILE.cvPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded bg-[#c8a46b] px-5 py-2.5 font-mono text-[11.5px] font-medium tracking-[0.08em] uppercase text-[#0b0b0e] transition-transform active:translate-y-[1px]"
              >
                <Download size={14} />
                <span>{t("Download / Print CV (PDF)", "Unduh / Cetak CV (PDF)")}</span>
              </a>

              <a
                href={PROFILE.driveMasterUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded border border-white/[0.14] bg-[#141418] px-5 py-2.5 font-mono text-[11.5px] tracking-[0.08em] uppercase text-[#f4f2ed] transition-colors hover:border-[#c8a46b] hover:text-[#c8a46b]"
              >
                <span>{t("Google Drive Archive", "Arsip Google Drive")}</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          {/* Right Column: 3:4 Dark Cinema Editorial Director Portrait (well-proportioned on mobile/tablet) */}
          <div className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
            <div className="overflow-hidden rounded border border-white/[0.1] bg-[#141418]">
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#0b0b0e]">
                <img
                  src="/images/portrait.jpg?v=5"
                  alt={`${PROFILE.name} — ${PROFILE.role[locale]}`}
                  width={864}
                  height={1152}
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0b0e]/65 via-transparent to-transparent" />
              </div>
              <div className="flex items-center justify-between border-t border-white/[0.08] px-5 py-3.5 font-mono text-[10px] tracking-[0.12em] uppercase text-[#9a9892]">
                <span>ARNATA NUR RASYID · JAKARTA, ID</span>
                <span className="text-[#c8a46b]">01 / PROFILE</span>
              </div>
            </div>
          </div>
        </section>

        {/* Curated Experience Timeline (Filmography Index Style) */}
        <section className="border-b border-white/[0.08] py-16">
          <div className="flex items-end justify-between pb-6">
            <h2 className="font-serif text-4xl text-[#f4f2ed]">
              {t("Experience", "Pengalaman")}
            </h2>
            <span className="font-mono text-[10.5px] tracking-[0.12em] uppercase text-[#9a9892]">
              {t("SELECTED ROLES", "PERAN TERKURASI")}
            </span>
          </div>

          <div className="divide-y divide-white/[0.08] border-t border-white/[0.08]">
            {PROFILE.experiences.map((exp) => (
              <div
                key={exp.company}
                className="grid grid-cols-1 gap-4 py-8 lg:grid-cols-12 lg:gap-8"
              >
                <div className="font-mono text-xs tracking-[0.08em] text-[#9a9892] lg:col-span-3">
                  {exp.period[locale]}
                </div>

                <div className="lg:col-span-9">
                  {exp.featured ? (
                    <>
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="font-serif text-3xl text-[#f4f2ed]">
                          {exp.company}
                        </h3>
                        <span className="rounded border border-[#c8a46b]/45 bg-[#141418] px-2.5 py-0.5 font-mono text-[10.5px] tracking-[0.08em] text-[#c8a46b]">
                          {exp.role[locale]}
                        </span>
                      </div>

                      <ul className="mt-5 space-y-3 text-[14.5px] leading-relaxed text-[#d1c5b5]">
                        {exp.highlights[locale].map((point) => (
                          <li key={point} className="flex items-start gap-3">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#c8a46b]" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    /* Understated compact technical foundation row per CV curation decision */
                    <div>
                      <div className="flex flex-wrap items-baseline gap-2">
                        <h3 className="font-medium text-[#f4f2ed]">
                          {exp.company}
                        </h3>
                        <span className="text-sm text-[#9a9892]">
                          — {exp.role[locale]}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-[#9a9892]">
                        {exp.compactSummary?.[locale]}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Capabilities (Asymmetric 5:7 Split) */}
        <section className="grid grid-cols-1 gap-14 pt-16 lg:grid-cols-12 lg:gap-16">
          {/* Left 5 Cols: Education */}
          <div className="lg:col-span-5">
            <h2 className="font-serif text-4xl text-[#f4f2ed]">
              {t("Education", "Pendidikan")}
            </h2>
            <div className="mt-6 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {PROFILE.education.map((edu) => (
                <div key={edu.institution} className="py-6">
                  <div className="font-mono text-[10.5px] tracking-[0.1em] uppercase text-[#c8a46b]">
                    {edu.period[locale]}
                  </div>
                  <h3
                    className={`mt-1.5 ${
                      edu.featured
                        ? "font-serif text-2xl text-[#f4f2ed]"
                        : "text-base font-medium text-[#d1c5b5]"
                    }`}
                  >
                    {edu.institution}
                  </h3>
                  <div className="mt-1 text-[13.5px] text-[#f4f2ed]/90">
                    {edu.degree[locale]}
                  </div>
                  {edu.featured && (
                    <p className="mt-2 text-[13.5px] leading-relaxed text-[#9a9892]">
                      {edu.details[locale]}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right 7 Cols: Capabilities & Stack */}
          <div className="lg:col-span-7">
            <h2 className="font-serif text-4xl text-[#f4f2ed]">
              {t("Capabilities & Stack", "Kapabilitas & Teknologi")}
            </h2>
            <div className="mt-6 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {PROFILE.capabilities.map((cap) => (
                <div
                  key={cap.label.en}
                  className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="font-mono text-[10.5px] tracking-[0.1em] uppercase text-[#c8a46b] sm:col-span-4">
                    {cap.label[locale]}
                  </div>
                  <p className="text-[14px] leading-relaxed text-[#d1c5b5] sm:col-span-8">
                    {cap.items[locale]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
