import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About & Curriculum Vitae",
  description:
    "Profile, experience timeline, education, and dual-track AI video production capabilities of Arnata Nur Rasyid — AI Creative Technologist in Jakarta, Indonesia.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
