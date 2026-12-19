# Arnata Nur Rasyid — 3D Cinema AI Portfolio

Interactive 3D Private Screening Room & AI Creative Technologist portfolio built with **Next.js (App Router)**, **Three.js / React Three Fiber**, **Tailwind CSS**, and **Framer Motion**.

## Features
- **Real-Time 3D Cinema Auditorium & Projection Booth (`/`)**:
  - 5 tiered rows of sculpted 3D velvet theater seats, illuminated Champagne Gold aisle steps, fluted acoustic side walls with dimmable brass wall sconces, pleated stage curtains, and a grand 16:9 3D cinema screen playing live HTML5 `THREE.VideoTexture`.
  - Foreground 3D Optical Cinema Projector (`MODEL AR-01`) with a motorized disc tray, glowing projection lens, custom GLSL volumetric light beam shader, and floating cinema dust particles.
  - Flanking 3D obsidian-and-brass disc racks holding 8 interactive iridescent 3D DVD/optical discs. Clicking any disc ejects the current disc, flies the chosen disc along a 3D arc into the projector tray, dims the cinema house lights, ignites the volumetric beam, and flies the 3D camera over the velvet rows into the VIP center seat.
- **The Disc Vault (`/work`)**: Filterable catalog of 40+ Google Drive AI projects (Commercial TVCs, AI Films & Series, Product & Motion, Explainers, AI Photography, and Automated Video Pipelines) with Hybrid playback (fast local cinema preview + Full HD Google Drive embed/open) and Production Breakdown specs.
- **About & Curated CV (`/about`)**: Bilingual (EN/ID) curated CV timeline, education, capabilities, and printable/downloadable CV.
- **Contact & Smart Brief Builder (`/contact`)**: Zero-API structured brief generator sending formatted briefs directly to WhatsApp (`+62 813-2207-8506`) or Email (`arnatanurr@gmail.com`).

## Running Locally
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000).

## Updating Portfolio Assets
- **Add / Edit Projects**: Edit [`src/data/projects.ts`](src/data/projects.ts). Set `featuredInCinema: true` with `rackSide` (`"left"` | `"right"`) and `rackIndex` (`0..3`) to place a project on the 3D Projection Booth disc racks.
- **Local Cinema Previews**: Place lightweight H.264 MP4 previews in `public/videos/` and poster frames in `public/thumbnails/`.
- **Editorial Portrait Photo**: Place a casual/studio portrait at `public/images/portrait.jpg` and wire it in `src/app/about/page.tsx`.
- **CV Document**: Update `public/cv/Arnata-Nur-Rasyid-CV.html` or replace with a static PDF and update `cvPath` in `src/data/profile.ts`.

## Deployment (Vercel)
Push this repository to GitHub and import into [Vercel](https://vercel.com) — zero environment variables required.
