import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact & Smart Brief Builder",
  description:
    "Start an AI Video Generation, Code-Driven Video, Commercial TVC, or AI Photography project brief with Arnata Nur Rasyid. Direct WhatsApp and Email channels with < 24h response.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
