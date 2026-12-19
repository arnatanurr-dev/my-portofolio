import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Arnata Nur Rasyid — AI Creative Technologist & Video Producer",
    short_name: "Arnata Studio",
    description:
      "Interactive 3D Cinema Screening Room & AI Video Portfolio of Arnata Nur Rasyid — Commercial TVCs, AI Video Generation, Code-Driven Video, and Autonomous Pipelines.",
    start_url: "/",
    display: "standalone",
    background_color: "#0b0b0e",
    theme_color: "#0b0b0e",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
