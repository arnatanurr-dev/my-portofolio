"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { PortfolioProject } from "@/data/projects";

export type CameraMode = "booth" | "vip" | "desk";
export type LoadPhase = "standby" | "ejecting" | "inserting" | "closing" | "screening";

export interface CinemaSceneProps {
  discs: PortfolioProject[];
  activeDiscId: string | null;
  pendingDiscId: string | null;
  phase: LoadPhase;
  cameraMode: CameraMode;
  isPlaying: boolean;
  isMuted: boolean;
  paused?: boolean;
  videoEl: HTMLVideoElement | null;
  locale: "en" | "id";
  onSelectDisc: (disc: PortfolioProject) => void;
  onHoverDisc: (disc: PortfolioProject | null) => void;
  onContextLost?: () => void;
}

// Compute exact world position & rotation of each disc in its curved booth rack
function getRackSlotTransform(disc: PortfolioProject) {
  const isLeft = disc.rackSide !== "right";
  const idx = disc.rackIndex ?? 0; // 0..3
  const baseX = isLeft ? -1.72 : 1.72;
  const dir = isLeft ? 1 : -1;
  // Arrange 4 discs cleanly inside each rack slot
  const localX = (idx - 1.5) * 0.25;
  const x = baseX + localX;
  const z = 3.46 + Math.abs(idx - 1.5) * 0.045;
  const y = 2.86;
  const rotY = isLeft ? 0.36 - idx * 0.04 : -0.36 + idx * 0.04;
  return {
    position: new THREE.Vector3(x, y, z),
    rotation: new THREE.Euler(0, rotY + dir * 0.08, Math.PI / 2),
  };
}

// Projector tray world resting position (when tray is extended)
const TRAY_EXTENDED_POS = new THREE.Vector3(0, 2.755, 3.74);
const TRAY_RETRACTED_POS = new THREE.Vector3(0, 2.755, 3.24);

// Create crisp procedural CanvasTexture for each 3D DVD Disc face
function createDiscLabelTexture(disc: PortfolioProject): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Deep metallic obsidian base
    const grad = ctx.createRadialGradient(256, 256, 52, 256, 256, 256);
    grad.addColorStop(0, "#0b0b0e");
    grad.addColorStop(0.24, "#1e1e24");
    grad.addColorStop(0.26, "#c8a46b");
    grad.addColorStop(0.28, "#16161b");
    grad.addColorStop(0.75, "#101014");
    grad.addColorStop(0.95, "#22201c");
    grad.addColorStop(1, "#c8a46b");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // Subtle concentric optical micro-grooves
    ctx.strokeStyle = "rgba(255,255,255,0.06)";
    ctx.lineWidth = 1;
    for (let r = 95; r < 245; r += 10) {
      ctx.beginPath();
      ctx.arc(256, 256, r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Accent arc band
    ctx.strokeStyle = disc.accentHex || "#c8a46b";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(256, 256, 232, -Math.PI * 0.72, -Math.PI * 0.28);
    ctx.stroke();

    // Disc number at top
    ctx.fillStyle = "#c8a46b";
    ctx.font = "600 22px monospace";
    ctx.textAlign = "center";
    ctx.fillText(disc.discNumber, 256, 120);

    // Title at bottom arc area
    ctx.fillStyle = "#f4f2ed";
    ctx.font = "600 26px Georgia, serif";
    const shortTitle =
      disc.title.length > 20 ? disc.title.slice(0, 19) + "…" : disc.title;
    ctx.fillText(shortTitle, 256, 396);

    ctx.fillStyle = "#9a9892";
    ctx.font = "500 15px monospace";
    ctx.fillText(`${disc.year} · ${disc.aspectRatio}`, 256, 426);

    // Clear center spindle hole ring
    ctx.fillStyle = "#060608";
    ctx.beginPath();
    ctx.arc(256, 256, 54, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;

  // Overlay real project thumbnail softly on top hemisphere once loaded
  if (disc.thumbnail) {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (!ctx) return;
      ctx.save();
      ctx.beginPath();
      ctx.arc(256, 256, 238, 0, Math.PI * 2);
      ctx.arc(256, 256, 72, 0, Math.PI * 2, true);
      ctx.clip("evenodd");
      ctx.globalAlpha = 0.42;
      ctx.drawImage(img, 0, 0, size, size);
      ctx.restore();

      // Re-draw crisp typography over image
      ctx.fillStyle = "rgba(11, 11, 14, 0.58)";
      ctx.beginPath();
      ctx.arc(256, 256, 238, 0.25, Math.PI - 0.25);
      ctx.fill();

      ctx.fillStyle = "#c8a46b";
      ctx.font = "700 22px monospace";
      ctx.textAlign = "center";
      ctx.fillText(disc.discNumber, 256, 118);

      ctx.fillStyle = "#f4f2ed";
      ctx.font = "600 27px Georgia, serif";
      const shortTitle =
        disc.title.length > 20 ? disc.title.slice(0, 19) + "…" : disc.title;
      ctx.fillText(shortTitle, 256, 395);

      ctx.fillStyle = "#d1c5b5";
      ctx.font = "500 15px monospace";
      ctx.fillText(`${disc.year} · ${disc.aspectRatio}`, 256, 425);
      tex.needsUpdate = true;
    };
    img.src = disc.thumbnail;
  }

  return tex;
}

// Create Cinema Standby Screen CanvasTexture
function createStandbyScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1280;
  canvas.height = 720;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(640, 360, 40, 640, 360, 740);
    grad.addColorStop(0, "#1d1b18");
    grad.addColorStop(0.55, "#101013");
    grad.addColorStop(1, "#08080a");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1280, 720);

    // Subtle cinema crosshair frame
    ctx.strokeStyle = "rgba(200, 164, 107, 0.22)";
    ctx.lineWidth = 2;
    ctx.strokeRect(56, 48, 1168, 624);

    ctx.fillStyle = "#c8a46b";
    ctx.font = "500 20px monospace";
    ctx.textAlign = "center";
    ctx.fillText("ARNATA NUR RASYID  ·  PRIVATE SCREENING ROOM", 640, 290);

    ctx.fillStyle = "#f4f2ed";
    ctx.font = "400 68px Georgia, serif";
    ctx.fillText("Select a Film Disc to Project", 640, 378);

    ctx.fillStyle = "#9a9892";
    ctx.font = "400 18px monospace";
    ctx.fillText("OPTICAL DECK MODEL AR-01  ·  24 FPS  ·  16:9 MASTER", 640, 444);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// =========================================================================
// 1. CINEMA AUDITORIUM INTERIOR (Seats, Risers, Aisle Lights, Walls, Curtains)
// =========================================================================
function AuditoriumInterior({ houseLightLevel }: { houseLightLevel: number }) {
  const sconceLightRefs = useRef<(THREE.PointLight | null)[]>([]);
  const sconceMatRef = useRef<THREE.MeshStandardMaterial>(null);

  // Smoothly animate cinema house lights dimming when screening starts!
  useFrame((_, delta) => {
    const targetIntensity = THREE.MathUtils.lerp(1.4, 14.0, houseLightLevel);
    const targetEmissive = THREE.MathUtils.lerp(0.35, 2.2, houseLightLevel);
    sconceLightRefs.current.forEach((light) => {
      if (light) {
        light.intensity = THREE.MathUtils.lerp(
          light.intensity,
          targetIntensity,
          Math.min(1, delta * 3.2)
        );
      }
    });
    if (sconceMatRef.current) {
      sconceMatRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        sconceMatRef.current.emissiveIntensity,
        targetEmissive,
        Math.min(1, delta * 3.2)
      );
    }
  });

  // 5 tiered rows x 8 velvet cinema seats (calibrated cinema stadium sightlines so seats never block screen)
  const seats = useMemo(() => {
    const list: { x: number; y: number; z: number }[] = [];
    for (let row = 0; row < 5; row++) {
      const z = -9.6 + row * 1.9;
      const y = -0.52 + row * 0.34;
      for (let col = 0; col < 8; col++) {
        // Leave narrow luxury center gap between 4 left & 4 right seats
        const xOffset = col < 4 ? -3.45 + col * 0.92 : 0.69 + (col - 4) * 0.92;
        list.push({ x: xOffset, y, z });
      }
    }
    return list;
  }, []);

  // Fluted wall ribs positions
  const wallRibs = useMemo(() => {
    const arr: number[] = [];
    for (let z = -12.6; z <= 1.6; z += 0.38) {
      arr.push(z);
    }
    return arr;
  }, []);

  // Curtain pleats
  const curtainPleats = useMemo(() => [-5.95, -5.6, -5.25, -4.9, 4.9, 5.25, 5.6, 5.95], []);

  return (
    <group>
      {/* Main Dark Auditorium Shell (Floor, Ceiling, Back/Front Walls) */}
      <mesh position={[0, -0.95, -5.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[16, 22]} />
        <meshStandardMaterial color="#0d0d11" roughness={0.92} metalness={0.05} />
      </mesh>
      <mesh position={[0, 6.2, -5.5]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[16, 22]} />
        <meshStandardMaterial color="#09090c" roughness={0.95} />
      </mesh>
      {/* Far front wall behind screen */}
      <mesh position={[0, 2.6, -14.7]}>
        <planeGeometry args={[16, 8.5]} />
        <meshStandardMaterial color="#0a0a0d" roughness={0.92} />
      </mesh>
      {/* Side acoustic walls */}
      <mesh position={[-6.8, 2.6, -5.5]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[20, 8.2]} />
        <meshStandardMaterial color="#111116" roughness={0.9} />
      </mesh>
      <mesh position={[6.8, 2.6, -5.5]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[20, 8.2]} />
        <meshStandardMaterial color="#111116" roughness={0.9} />
      </mesh>

      {/* Fluted Acoustic Slats on Left & Right Walls */}
      {wallRibs.map((z, i) => (
        <React.Fragment key={i}>
          <mesh position={[-6.72, 2.6, z]}>
            <boxGeometry args={[0.12, 6.6, 0.14]} />
            <meshStandardMaterial color="#17171d" roughness={0.85} metalness={0.08} />
          </mesh>
          <mesh position={[6.72, 2.6, z]}>
            <boxGeometry args={[0.12, 6.6, 0.14]} />
            <meshStandardMaterial color="#17171d" roughness={0.85} metalness={0.08} />
          </mesh>
        </React.Fragment>
      ))}

      {/* Subtle Horizontal Brass Trim Lines Along Side Walls */}
      {[-6.65, 6.65].map((x, idx) => (
        <group key={idx}>
          <mesh position={[x, 0.55, -5.5]}>
            <boxGeometry args={[0.04, 0.04, 16]} />
            <meshStandardMaterial color="#8f7245" metalness={0.8} roughness={0.35} />
          </mesh>
          <mesh position={[x, 5.15, -5.5]}>
            <boxGeometry args={[0.04, 0.04, 16]} />
            <meshStandardMaterial color="#8f7245" metalness={0.8} roughness={0.35} />
          </mesh>
        </group>
      ))}

      {/* 6 Warm Brass Wall Sconces (Dimmable!) */}
      {[-10.2, -6.2, -2.2].map((z, idx) => (
        <React.Fragment key={z}>
          {[-6.55, 6.55].map((x, sideIdx) => {
            const lightIndex = idx * 2 + sideIdx;
            return (
              <group key={`${z}-${x}`} position={[x, 3.0, z]}>
                <mesh>
                  <boxGeometry args={[0.14, 0.52, 0.2]} />
                  <meshStandardMaterial color="#23201c" metalness={0.75} roughness={0.35} />
                </mesh>
                <mesh position={[x < 0 ? 0.06 : -0.06, 0, 0]}>
                  <boxGeometry args={[0.05, 0.44, 0.14]} />
                  <meshStandardMaterial
                    ref={lightIndex === 0 ? sconceMatRef : undefined}
                    color="#e9cca0"
                    emissive="#c8a46b"
                    emissiveIntensity={1.2}
                    roughness={0.3}
                  />
                </mesh>
                <pointLight
                  ref={(el) => {
                    sconceLightRefs.current[lightIndex] = el;
                  }}
                  position={[x < 0 ? 0.55 : -0.55, 0.2, 0]}
                  color="#e8c384"
                  intensity={12}
                  distance={13}
                  decay={1.5}
                />
              </group>
            );
          })}
        </React.Fragment>
      ))}

      {/* 5 Tiered Floor Risers + Glowing Champagne Gold Aisle Step Strips */}
      {[0, 1, 2, 3, 4].map((row) => {
        const z = -9.6 + row * 1.9;
        const riserTopY = -0.52 + row * 0.34;
        const riserHeight = riserTopY + 0.95;
        return (
          <group key={row}>
            {/* Carpeted Riser Deck */}
            <mesh position={[0, -0.95 + riserHeight / 2, z]}>
              <boxGeometry args={[13.2, riserHeight, 1.88]} />
              <meshStandardMaterial color="#121217" roughness={0.94} />
            </mesh>
            {/* Left & Right Glowing Champagne Gold Step Lights */}
            {[-4.75, 4.75].map((aisleX) => (
              <mesh
                key={aisleX}
                position={[aisleX, riserTopY + 0.015, z - 0.92]}
              >
                <boxGeometry args={[1.15, 0.03, 0.05]} />
                <meshStandardMaterial
                  color="#f0d5a8"
                  emissive="#c8a46b"
                  emissiveIntensity={1.6}
                />
              </mesh>
            ))}
          </group>
        );
      })}

      {/* 40 Sculpted 3D Dark Velvet Cinema Seats */}
      {seats.map((s, idx) => (
        <group key={idx} position={[s.x, s.y, s.z]}>
          {/* Pedestal Base */}
          <mesh position={[0, 0.18, 0]}>
            <boxGeometry args={[0.56, 0.36, 0.42]} />
            <meshStandardMaterial color="#141419" roughness={0.8} metalness={0.15} />
          </mesh>
          {/* Plush Velvet Seat Cushion */}
          <mesh position={[0, 0.42, -0.04]}>
            <boxGeometry args={[0.72, 0.18, 0.56]} />
            <meshStandardMaterial color="#2a2730" roughness={0.85} />
          </mesh>
          {/* Reclined Plush Backrest */}
          <mesh position={[0, 0.88, 0.22]} rotation={[-0.14, 0, 0]}>
            <boxGeometry args={[0.72, 0.84, 0.18]} />
            <meshStandardMaterial color="#302c37" roughness={0.85} />
          </mesh>
          {/* Headrest Bolster */}
          <mesh position={[0, 1.24, 0.25]} rotation={[-0.14, 0, 0]}>
            <boxGeometry args={[0.66, 0.16, 0.21]} />
            <meshStandardMaterial color="#3b3642" roughness={0.8} />
          </mesh>
          {/* Left & Right Armrests + Tiny Brass Cupholder Ring */}
          {[-0.38, 0.38].map((armX) => (
            <group key={armX} position={[armX, 0.58, -0.02]}>
              <mesh>
                <boxGeometry args={[0.1, 0.12, 0.54]} />
                <meshStandardMaterial color="#16161c" roughness={0.7} />
              </mesh>
              <mesh position={[0, 0.065, -0.18]} rotation={[-Math.PI / 2, 0, 0]}>
                <ringGeometry args={[0.025, 0.038, 16]} />
                <meshStandardMaterial color="#b59056" metalness={0.85} roughness={0.25} />
              </mesh>
            </group>
          ))}
        </group>
      ))}

      {/* Elevated Theater Stage & Front Steps */}
      <mesh position={[0, -0.42, -13.1]}>
        <boxGeometry args={[12.8, 1.06, 3.0]} />
        <meshStandardMaterial color="#15151a" roughness={0.86} />
      </mesh>
      {/* Brass Stage Lip */}
      <mesh position={[0, 0.11, -11.6]}>
        <boxGeometry args={[12.8, 0.035, 0.05]} />
        <meshStandardMaterial
          color="#e5c58e"
          emissive="#c8a46b"
          emissiveIntensity={0.6}
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>

      {/* Draped Pleated Dark Velvet Stage Curtains */}
      {curtainPleats.map((x, idx) => (
        <mesh key={idx} position={[x, 3.05, -13.75]}>
          <cylinderGeometry args={[0.24, 0.28, 6.2, 16]} />
          <meshStandardMaterial color="#161419" roughness={0.95} />
        </mesh>
      ))}
      {/* Upper Stage Valance Curtain */}
      <mesh position={[0, 5.75, -13.6]}>
        <boxGeometry args={[13.0, 0.9, 0.45]} />
        <meshStandardMaterial color="#141218" roughness={0.95} />
      </mesh>
    </group>
  );
}

// =========================================================================
// 2. GRAND 3D CINEMA SCREEN + DYNAMIC AMBIENT BOUNCE LIGHT
// =========================================================================
function CinemaScreen3D({
  videoEl,
  phase,
  isPlaying,
}: {
  videoEl: HTMLVideoElement | null;
  phase: LoadPhase;
  isPlaying: boolean;
}) {
  const screenMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const bounceLightRef = useRef<THREE.PointLight>(null);

  const standbyTex = useMemo(() => createStandbyScreenTexture(), []);
  const videoTex = useMemo(() => {
    if (!videoEl) return null;
    const vt = new THREE.VideoTexture(videoEl);
    vt.colorSpace = THREE.SRGBColorSpace;
    vt.minFilter = THREE.LinearFilter;
    vt.magFilter = THREE.LinearFilter;
    vt.generateMipmaps = false;
    return vt;
  }, [videoEl]);

  useEffect(() => {
    return () => {
      standbyTex.dispose();
      videoTex?.dispose();
    };
  }, [standbyTex, videoTex]);

  const showVideo = phase === "screening" && videoTex !== null;

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (screenMatRef.current) {
      if (phase === "closing") {
        // Brief projector shutter warmup flicker
        const flicker = 0.25 + Math.abs(Math.sin(t * 28)) * 0.45;
        screenMatRef.current.color.setRGB(flicker, flicker * 0.94, flicker * 0.85);
      } else if (showVideo) {
        const level = isPlaying ? 1.0 : 0.78;
        screenMatRef.current.color.setRGB(level, level, level);
      } else {
        screenMatRef.current.color.setRGB(0.68, 0.65, 0.6);
      }
    }
    if (bounceLightRef.current) {
      const target =
        phase === "screening"
          ? (isPlaying ? 26 + Math.sin(t * 3.1) * 2.5 : 16)
          : phase === "closing"
          ? 14 + Math.sin(t * 22) * 5.0
          : 7.5;
      bounceLightRef.current.intensity = THREE.MathUtils.lerp(
        bounceLightRef.current.intensity,
        target,
        0.08
      );
    }
  });

  return (
    <group position={[0, 3.05, -14.05]}>
      {/* Outer Matte Theater Proscenium Frame */}
      <mesh position={[0, 0, -0.09]}>
        <boxGeometry args={[9.25, 5.28, 0.16]} />
        <meshStandardMaterial color="#09090c" roughness={0.85} metalness={0.2} />
      </mesh>
      {/* Subtle Champagne Gold Hairline Trim */}
      <mesh position={[0, 0, -0.02]}>
        <boxGeometry args={[9.02, 5.08, 0.04]} />
        <meshStandardMaterial color="#463b2a" metalness={0.75} roughness={0.35} />
      </mesh>
      {/* Active 16:9 Cinema Projection Surface */}
      <mesh position={[0, 0, 0.02]}>
        <planeGeometry args={[8.86, 4.98]} />
        <meshBasicMaterial
          ref={screenMatRef}
          map={showVideo ? videoTex : standbyTex}
          toneMapped={false}
        />
      </mesh>
      {/* Dynamic Bounce Light illuminating seats, stage & curtains */}
      <pointLight
        ref={bounceLightRef}
        position={[0, 0.2, 4.2]}
        color="#f0dfc2"
        intensity={8}
        distance={22}
        decay={1.4}
      />
    </group>
  );
}

// =========================================================================
// 3. CUSTOM GLSL VOLUMETRIC PROJECTOR LIGHT BEAM + FLOATING DUST MOTES
// =========================================================================
function VolumetricProjectorBeam({ active }: { active: boolean }) {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const dustRef = useRef<THREE.Points>(null);

  const shaderUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uOpacity: { value: 0 },
      uColor: { value: new THREE.Color("#e8cca0") },
    }),
    []
  );

  // Soft radial circular sprite texture so cinema dust motes look like genuine out-of-focus light bokeh (never hard squares!)
  const dustTex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 64;
    c.height = 64;
    const ctx = c.getContext("2d");
    if (ctx) {
      const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      g.addColorStop(0, "rgba(255, 240, 210, 1)");
      g.addColorStop(0.35, "rgba(232, 200, 148, 0.55)");
      g.addColorStop(1, "rgba(232, 200, 148, 0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 64, 64);
    }
    return new THREE.CanvasTexture(c);
  }, []);

  // 160 floating cinema dust particles drifting gently inside the upper volumetric cone (never right in front of the VIP camera lens!)
  const dustGeo = useMemo(() => {
    const count = 160;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const progress = Math.random(); // 0 near lens, 1 near screen
      const z = THREE.MathUtils.lerp(2.1, -13.2, progress);
      const spreadX = THREE.MathUtils.lerp(0.2, 3.8, progress);
      const spreadY = THREE.MathUtils.lerp(0.16, 1.8, progress);
      const x = (Math.random() - 0.5) * 2 * spreadX;
      // Keep dust particles gently above the VIP seat eye-line near z = -3.55
      const baseY = z > -5.5 && z < -2.2 ? 3.45 : 2.95;
      const y = baseY + (Math.random() - 0.5) * 2 * spreadY;
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return g;
  }, []);

  useEffect(() => {
    return () => {
      dustGeo.dispose();
      dustTex.dispose();
    };
  }, [dustGeo, dustTex]);

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = t;
      const targetOpacity = active ? 0.24 : 0.025;
      matRef.current.uniforms.uOpacity.value = THREE.MathUtils.lerp(
        matRef.current.uniforms.uOpacity.value,
        targetOpacity,
        Math.min(1, delta * 3.5)
      );
    }
    if (dustRef.current) {
      dustRef.current.rotation.z = Math.sin(t * 0.12) * 0.03;
      dustRef.current.position.y = Math.sin(t * 0.35) * 0.08;
    }
  });

  // Tapered beam cone from lens (z=2.6) to cinema screen (z=-13.8)
  return (
    <group>
      <mesh
        position={[0, 2.82, -5.6]}
        rotation={[Math.PI / 2, 0, 0]}
        scale={[1.25, 1, 0.72]}
      >
        <cylinderGeometry args={[3.5, 0.14, 16.4, 32, 1, true]} />
        <shaderMaterial
          ref={matRef}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          uniforms={shaderUniforms}
          vertexShader={`
            varying vec2 vUv;
            varying vec3 vNormal;
            varying vec3 vViewPosition;
            void main() {
              vUv = uv;
              vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
              vViewPosition = -mvPosition.xyz;
              vNormal = normalize(normalMatrix * normal);
              gl_Position = projectionMatrix * mvPosition;
            }
          `}
          fragmentShader={`
            uniform float uTime;
            uniform float uOpacity;
            uniform vec3 uColor;
            varying vec2 vUv;
            varying vec3 vNormal;
            varying vec3 vViewPosition;
            void main() {
              vec3 viewDir = normalize(vViewPosition);
              float edge = pow(abs(dot(vNormal, viewDir)), 1.75);
              // vUv.y = 0 at lens, 1 at screen -> stronger near projector lens, soft fade into screen
              float axial = smoothstep(0.0, 0.12, vUv.y) * pow(1.0 - vUv.y, 1.35);
              float shimmer = 0.88 + 0.12 * sin(vUv.x * 24.0 + uTime * 1.4) * cos(vUv.y * 10.0 - uTime * 0.8);
              float alpha = edge * axial * shimmer * uOpacity;
              gl_FragColor = vec4(uColor, alpha);
            }
          `}
        />
      </mesh>

      {/* Floating Cinema Dust Motes inside the beam */}
      <points ref={dustRef} geometry={dustGeo}>
        <pointsMaterial
          map={dustTex}
          color="#f0d7ac"
          size={0.075}
          sizeAttenuation
          transparent
          opacity={active ? 0.65 : 0.14}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
}

// =========================================================================
// 4. FOREGROUND PROJECTION BOOTH DESK + SCULPTED 3D OPTICAL PROJECTOR + RACKS
// =========================================================================
function ProjectionBoothAndProjector({
  phase,
  isPlaying,
}: {
  phase: LoadPhase;
  isPlaying: boolean;
}) {
  const trayRef = useRef<THREE.Group>(null);
  const lensGlowRef = useRef<THREE.MeshStandardMaterial>(null);

  const trayTargetZ =
    phase === "ejecting" || phase === "inserting" ? 0.48 : 0.0;

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    if (trayRef.current) {
      trayRef.current.position.z = THREE.MathUtils.lerp(
        trayRef.current.position.z,
        trayTargetZ,
        Math.min(1, delta * 5.5)
      );
    }
    if (lensGlowRef.current) {
      const targetGlow =
        phase === "screening"
          ? isPlaying
            ? 2.8 + Math.sin(t * 6) * 0.2
            : 1.5
          : phase === "closing"
          ? 3.4
          : 0.45;
      lensGlowRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        lensGlowRef.current.emissiveIntensity,
        targetGlow,
        Math.min(1, delta * 4.0)
      );
    }
  });

  return (
    <group>
      {/* Booth Panoramic Window Surround Frame */}
      <mesh position={[0, 1.32, 2.38]}>
        <boxGeometry args={[12.5, 2.4, 0.35]} />
        <meshStandardMaterial color="#0b0b0e" roughness={0.85} />
      </mesh>
      <mesh position={[-5.9, 3.8, 2.38]}>
        <boxGeometry args={[1.6, 5.2, 0.35]} />
        <meshStandardMaterial color="#0b0b0e" roughness={0.85} />
      </mesh>
      <mesh position={[5.9, 3.8, 2.38]}>
        <boxGeometry args={[1.6, 5.2, 0.35]} />
        <meshStandardMaterial color="#0b0b0e" roughness={0.85} />
      </mesh>
      <mesh position={[0, 5.9, 2.38]}>
        <boxGeometry args={[13.5, 1.1, 0.35]} />
        <meshStandardMaterial color="#0b0b0e" roughness={0.85} />
      </mesh>

      {/* Main Projection Console Desk */}
      <mesh position={[0, 2.44, 3.45]} receiveShadow>
        <boxGeometry args={[10.5, 0.14, 2.15]} />
        <meshStandardMaterial color="#131317" roughness={0.55} metalness={0.25} />
      </mesh>
      {/* Subtle Warm Desk Under-Trim Light Strip */}
      <mesh position={[0, 2.515, 2.52]}>
        <boxGeometry args={[9.2, 0.015, 0.025]} />
        <meshStandardMaterial
          color="#f2d6a6"
          emissive="#c8a46b"
          emissiveIntensity={0.85}
        />
      </mesh>

      {/* Sculpted Warm Booth Desk Lighting so Projector & 3D Discs gleam unmistakably */}
      <pointLight
        position={[0, 4.35, 4.1]}
        color="#f6e0ba"
        intensity={18}
        distance={9}
        decay={1.4}
      />
      <pointLight
        position={[-2.05, 3.65, 4.35]}
        color="#ebd3aa"
        intensity={13}
        distance={6.5}
        decay={1.4}
      />
      <pointLight
        position={[2.05, 3.65, 4.35]}
        color="#ebd3aa"
        intensity={13}
        distance={6.5}
        decay={1.4}
      />
      {/* Warm Overhead Auditorium Fill Light illuminating the 5 tiered rows of velvet seats */}
      <pointLight
        position={[0, 4.8, -4.5]}
        color="#d9be94"
        intensity={phase === "screening" ? 2.5 : 14}
        distance={16}
        decay={1.5}
      />

      {/* ========== SCULPTED 3D OPTICAL CINEMA PROJECTOR (MODEL AR-01) ========== */}
      <group position={[0, 2.51, 3.22]}>
        {/* 4 Brass Isolation Feet */}
        {[
          [-0.58, -0.45],
          [0.58, -0.45],
          [-0.58, 0.45],
          [0.58, 0.45],
        ].map(([fx, fz], i) => (
          <mesh key={i} position={[fx, 0.03, fz]}>
            <cylinderGeometry args={[0.06, 0.07, 0.06, 16]} />
            <meshStandardMaterial color="#b48f54" metalness={0.85} roughness={0.28} />
          </mesh>
        ))}

        {/* Main Matte-Black Anodized Aluminum Chassis */}
        <mesh position={[0, 0.29, 0]}>
          <boxGeometry args={[1.38, 0.46, 1.12]} />
          <meshStandardMaterial color="#17171c" roughness={0.42} metalness={0.62} />
        </mesh>

        {/* Upper Chamfered Champagne Gold Accent Bezel */}
        <mesh position={[0, 0.525, 0]}>
          <boxGeometry args={[1.39, 0.028, 1.13]} />
          <meshStandardMaterial color="#c8a46b" metalness={0.85} roughness={0.28} />
        </mesh>
        {/* Lower Gold Accent Bezel */}
        <mesh position={[0, 0.075, 0]}>
          <boxGeometry args={[1.39, 0.022, 1.13]} />
          <meshStandardMaterial color="#9c7c48" metalness={0.82} roughness={0.32} />
        </mesh>

        {/* Top Optical Dome / Cooling Housing */}
        <mesh position={[0, 0.56, -0.18]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.21, 0.24, 0.58, 24]} />
          <meshStandardMaterial color="#1d1d24" metalness={0.7} roughness={0.32} />
        </mesh>

        {/* Precision Side Cooling Vents */}
        {[-0.4, -0.24, -0.08, 0.08, 0.24, 0.4].map((vz, idx) => (
          <React.Fragment key={idx}>
            <mesh position={[-0.7, 0.34, vz]}>
              <boxGeometry args={[0.02, 0.24, 0.05]} />
              <meshStandardMaterial color="#0b0b0e" roughness={0.9} />
            </mesh>
            <mesh position={[0.7, 0.34, vz]}>
              <boxGeometry args={[0.02, 0.24, 0.05]} />
              <meshStandardMaterial color="#0b0b0e" roughness={0.9} />
            </mesh>
          </React.Fragment>
        ))}

        {/* Front Recessed Disc Slot Cavity */}
        <mesh position={[0, 0.24, 0.562]}>
          <boxGeometry args={[0.76, 0.09, 0.02]} />
          <meshStandardMaterial color="#070709" roughness={0.95} />
        </mesh>

        {/* Front Status LED Indicator */}
        <mesh position={[-0.5, 0.38, 0.565]}>
          <sphereGeometry args={[0.022, 12, 12]} />
          <meshStandardMaterial
            color="#f5dca8"
            emissive="#c8a46b"
            emissiveIntensity={phase === "screening" ? 2.4 : 1.1}
          />
        </mesh>

        {/* MOTORIZED SLIDING OPTICAL DISC TRAY */}
        <group ref={trayRef} position={[0, 0.225, 0]}>
          {/* Tray Carrier Plate */}
          <mesh position={[0, 0, 0.36]}>
            <boxGeometry args={[0.72, 0.028, 0.7]} />
            <meshStandardMaterial color="#141418" roughness={0.4} metalness={0.65} />
          </mesh>
          {/* Tray Front Faceplate */}
          <mesh position={[0, 0.008, 0.71]}>
            <boxGeometry args={[0.74, 0.072, 0.032]} />
            <meshStandardMaterial color="#1b1b22" roughness={0.35} metalness={0.75} />
          </mesh>
          {/* Gold Hairline Accent on Tray Front */}
          <mesh position={[0, 0.036, 0.728]}>
            <boxGeometry args={[0.68, 0.01, 0.008]} />
            <meshStandardMaterial color="#c8a46b" metalness={0.88} roughness={0.25} />
          </mesh>
          {/* Recessed Circular Optical Disc Well & Center Spindle */}
          <mesh position={[0, 0.016, 0.42]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.055, 0.295, 32]} />
            <meshStandardMaterial color="#0c0c10" roughness={0.7} />
          </mesh>
          <mesh position={[0, 0.028, 0.42]}>
            <cylinderGeometry args={[0.042, 0.048, 0.026, 20]} />
            <meshStandardMaterial color="#c8a46b" metalness={0.9} roughness={0.2} />
          </mesh>
        </group>

        {/* Forward Optical Projection Lens Barrel (Aimed at Cinema Screen) */}
        <group position={[0, 0.34, -0.62]} rotation={[Math.PI / 2, 0, 0]}>
          <mesh>
            <cylinderGeometry args={[0.17, 0.21, 0.36, 28]} />
            <meshStandardMaterial color="#191920" metalness={0.8} roughness={0.25} />
          </mesh>
          {/* Gold Focus Ring */}
          <mesh position={[0, -0.06, 0]}>
            <cylinderGeometry args={[0.185, 0.185, 0.05, 28]} />
            <meshStandardMaterial color="#c8a46b" metalness={0.9} roughness={0.22} />
          </mesh>
          {/* Glowing Optical Lens Element */}
          <mesh position={[0, -0.17, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.135, 28]} />
            <meshStandardMaterial
              ref={lensGlowRef}
              color="#fff1d4"
              emissive="#e8c384"
              emissiveIntensity={2.0}
              roughness={0.1}
            />
          </mesh>
        </group>
      </group>

      {/* ========== LEFT & RIGHT CURVED OBSIDIAN-AND-BRASS DISC RACKS ========== */}
      {[-1.72, 1.72].map((rx, rackIdx) => (
        <group
          key={rx}
          position={[rx, 2.51, 3.48]}
          rotation={[0, rackIdx === 0 ? 0.18 : -0.18, 0]}
        >
          {/* Rack Base Block */}
          <mesh position={[0, 0.11, 0]}>
            <boxGeometry args={[1.18, 0.22, 0.48]} />
            <meshStandardMaterial color="#15151a" roughness={0.45} metalness={0.55} />
          </mesh>
          {/* Champagne Gold Rack Trim Rail */}
          <mesh position={[0, 0.16, 0.242]}>
            <boxGeometry args={[1.16, 0.018, 0.015]} />
            <meshStandardMaterial color="#c8a46b" metalness={0.85} roughness={0.25} />
          </mesh>
          {/* Dark Disc Slot Dividers */}
          {[-0.375, -0.125, 0.125, 0.375].map((sx, sIdx) => (
            <mesh key={sIdx} position={[sx, 0.225, 0]}>
              <boxGeometry args={[0.04, 0.02, 0.4]} />
              <meshStandardMaterial color="#09090b" roughness={0.95} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

// =========================================================================
// 5. INTERACTIVE 3D IRIDESCENT DVD / OPTICAL DISC (WITH FULL FLIGHT ANIMATION)
// =========================================================================
function OpticalDisc3D({
  disc,
  isLoaded,
  isPending,
  phase,
  locale,
  onSelect,
  onHover,
}: {
  disc: PortfolioProject;
  isLoaded: boolean;
  isPending: boolean;
  phase: LoadPhase;
  locale: "en" | "id";
  onSelect: (disc: PortfolioProject) => void;
  onHover: (disc: PortfolioProject | null) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const spinRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  const slot = useMemo(() => getRackSlotTransform(disc), [disc]);
  const labelTex = useMemo(() => createDiscLabelTexture(disc), [disc]);

  useEffect(() => {
    return () => labelTex.dispose();
  }, [labelTex]);

  useEffect(() => {
    if (hovered) {
      document.body.style.cursor = "pointer";
    }
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [hovered]);

  const animProgress = useRef(0);
  const prevPhaseRef = useRef<LoadPhase>(phase);

  useFrame((state, delta) => {
    if (!groupRef.current || !spinRef.current) return;
    const t = state.clock.getElapsedTime();

    if (prevPhaseRef.current !== phase) {
      animProgress.current = 0;
      prevPhaseRef.current = phase;
    }
    animProgress.current = Math.min(1, animProgress.current + delta * 1.45);
    const p = 1 - Math.pow(1 - animProgress.current, 3); // cubic ease-out

    const targetPos = slot.position.clone();
    const targetRot = slot.rotation.clone();

    if (isLoaded && phase === "screening") {
      // Seated spinning inside projector
      targetPos.copy(TRAY_RETRACTED_POS);
      targetRot.set(0, 0, 0);
      spinRef.current.rotation.y += delta * 6.5;
    } else if (isLoaded && phase === "closing") {
      // Sliding inside with motorized tray
      targetPos.lerpVectors(TRAY_EXTENDED_POS, TRAY_RETRACTED_POS, p);
      targetRot.set(0, 0, 0);
      spinRef.current.rotation.y += delta * 4.0;
    } else if (isLoaded && phase === "ejecting") {
      // Ejecting from projector tray back to rack in a smooth 3D arc!
      const mid = TRAY_EXTENDED_POS.clone().lerp(slot.position, 0.5);
      mid.y += 0.65;
      const a = TRAY_EXTENDED_POS.clone().lerp(mid, p);
      const b = mid.clone().lerp(slot.position, p);
      targetPos.lerpVectors(a, b, p);
      targetRot.set(
        0,
        THREE.MathUtils.lerp(0, slot.rotation.y, p),
        THREE.MathUtils.lerp(0, Math.PI / 2, p)
      );
      spinRef.current.rotation.y += delta * 2.2;
    } else if (isPending && phase === "inserting") {
      // Newly selected disc flying from rack in a 3D arc straight onto extended tray!
      const mid = slot.position.clone().lerp(TRAY_EXTENDED_POS, 0.5);
      mid.y += 0.68;
      const a = slot.position.clone().lerp(mid, p);
      const b = mid.clone().lerp(TRAY_EXTENDED_POS, p);
      targetPos.lerpVectors(a, b, p);
      targetRot.set(
        0,
        THREE.MathUtils.lerp(slot.rotation.y, 0, p),
        THREE.MathUtils.lerp(Math.PI / 2, 0, p)
      );
      spinRef.current.rotation.y += delta * 3.8;
    } else {
      // Resting in rack (with tactile hover lift & subtle metallic shimmer rotation)
      if (hovered) {
        targetPos.y += 0.22 + Math.sin(t * 3.2) * 0.025;
        targetPos.z += 0.12;
        spinRef.current.rotation.y += delta * 1.1;
      } else {
        spinRef.current.rotation.y = THREE.MathUtils.lerp(
          spinRef.current.rotation.y,
          0,
          Math.min(1, delta * 3)
        );
      }
    }

    groupRef.current.position.lerp(targetPos, Math.min(1, delta * 9));
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRot.x,
      Math.min(1, delta * 9)
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRot.y,
      Math.min(1, delta * 9)
    );
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      targetRot.z,
      Math.min(1, delta * 9)
    );
  });

  const isInsideClosedProjector = isLoaded && phase === "screening";

  return (
    <group
      ref={groupRef}
      position={slot.position}
      rotation={slot.rotation}
      visible={!isInsideClosedProjector}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        onHover(disc);
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        setHovered(false);
        onHover(null);
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(disc);
      }}
    >
      <group ref={spinRef}>
        {/* Main 3D Optical Disc Body (Physically-Based Iridescent Metallic Polycarbonate) */}
        <mesh>
          <cylinderGeometry args={[0.265, 0.265, 0.012, 48]} />
          <meshPhysicalMaterial
            color={hovered ? "#d8d4cc" : "#96949a"}
            metalness={0.88}
            roughness={0.16}
            clearcoat={1}
            clearcoatRoughness={0.12}
            iridescence={1.0}
            iridescenceIOR={1.4}
            iridescenceThicknessRange={[160, 520]}
          />
        </mesh>

        {/* Top Printed Artwork & Label Face */}
        <mesh position={[0, 0.0068, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.056, 0.258, 48]} />
          <meshStandardMaterial
            map={labelTex}
            roughness={0.32}
            metalness={0.45}
          />
        </mesh>

        {/* Bottom Iridescent Optical Data Face */}
        <mesh position={[0, -0.0068, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.056, 0.258, 48]} />
          <meshPhysicalMaterial
            color="#c7c4be"
            metalness={0.95}
            roughness={0.1}
            iridescence={1.0}
            iridescenceIOR={1.5}
            iridescenceThicknessRange={[200, 620]}
          />
        </mesh>

        {/* Subtle Champagne Gold Outer Rim Highlight on Hover */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.266, hovered ? 0.008 : 0.004, 12, 48]} />
          <meshStandardMaterial
            color="#c8a46b"
            emissive="#c8a46b"
            emissiveIntensity={hovered ? 1.4 : 0.25}
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>
      </group>

      {/* Clean Floating Tooltip Label on 3D Hover */}
      {hovered && phase !== "inserting" && phase !== "closing" && (
        <Html
          position={[0, 0.42, 0]}
          center
          distanceFactor={5}
          style={{ pointerEvents: "none" }}
        >
          <div className="whitespace-nowrap rounded border border-[#c8a46b]/55 bg-[#0b0b0e]/95 px-3 py-1.5 text-center shadow-lg backdrop-blur-md">
            <div className="font-mono text-[9px] tracking-[0.12em] uppercase text-[#c8a46b]">
              {disc.discNumber} · {disc.categoryLabel[locale]}
            </div>
            <div className="mt-0.5 font-serif text-sm text-[#f4f2ed]">
              {disc.title}
            </div>
            <div className="mt-0.5 font-mono text-[8px] tracking-[0.08em] text-[#9a9892]">
              {locale === "en" ? "CLICK TO LOAD IN PROJECTOR" : "KLIK UNTUK PUTAR DI PROYEKTOR"}
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}

// =========================================================================
// 6. DYNAMIC 3D CAMERA RIG (RESPONSIVE FOR MOBILE PORTRAIT, TABLET & DESKTOP!)
// =========================================================================
function CameraRig3D({ cameraMode }: { cameraMode: CameraMode }) {
  const { camera, size } = useThree();
  const targetPos = useRef(new THREE.Vector3(0, 4.18, 5.82));
  const targetLook = useRef(new THREE.Vector3(0, 2.32, -2.6));
  const currentLook = useRef(new THREE.Vector3(0, 2.32, -2.6));
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame((_, delta) => {
    const aspect = size.width / Math.max(1, size.height);
    const isPortrait = aspect < 0.95;
    const isTablet = aspect >= 0.95 && aspect < 1.35;

    // Adapt vertical FOV dynamically so 16:9 cinema screen & flanking 3D disc racks never clip on phones/tablets
    if (camera instanceof THREE.PerspectiveCamera) {
      const targetFov = isPortrait ? 62 : isTablet ? 52 : 46;
      if (Math.abs(camera.fov - targetFov) > 0.1) {
        camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, Math.min(1, delta * 5));
        camera.updateProjectionMatrix();
      }
    }

    const px = isPortrait ? pointer.current.x * 0.25 : pointer.current.x;
    const py = isPortrait ? pointer.current.y * 0.25 : pointer.current.y;

    if (cameraMode === "booth") {
      // Pull camera back on portrait phones so both 3D disc racks, projector & theater screen stay cleanly framed
      const zBooth = isPortrait ? 7.35 : isTablet ? 6.45 : 5.82;
      const yBooth = isPortrait ? 4.45 : 4.22;
      targetPos.current.set(px * 0.3, yBooth - py * 0.12, zBooth);
      targetLook.current.set(px * 0.22, isPortrait ? 2.58 : 2.48 - py * 0.1, -2.6);
    } else if (cameraMode === "vip") {
      // Clear, elevated VIP sightline above ALL seat headrests so 100% of the 3D Cinema Screen is completely unobstructed on Desktop, Tablet & Mobile!
      const zVip = isPortrait ? -1.4 : isTablet ? -3.4 : -5.1;
      const yVip = isPortrait ? 3.7 : isTablet ? 3.3 : 3.02;
      targetPos.current.set(px * 0.16, yVip - py * 0.08, zVip);
      targetLook.current.set(px * 0.12, isPortrait ? 2.95 : 2.88 - py * 0.06, -14.05);
    } else {
      // Close-up on Projection Console Desk & 3D DVD Racks
      const zDesk = isPortrait ? 5.65 : 4.72;
      targetPos.current.set(px * 0.34, isPortrait ? 3.95 : 3.65 - py * 0.08, zDesk);
      targetLook.current.set(px * 0.2, 2.76, 3.32);
    }

    const lerpSpeed = Math.min(1, delta * 2.1);
    camera.position.lerp(targetPos.current, lerpSpeed);
    currentLook.current.lerp(targetLook.current, lerpSpeed);
    camera.lookAt(currentLook.current);
  });

  return null;
}

function WebGLContextGuard({
  onContextLost,
}: {
  onContextLost?: () => void;
}) {
  const { gl } = useThree();

  useEffect(() => {
    let isMounted = true;
    const canvas = gl.domElement;
    const handleLost = (e: Event) => {
      if (!isMounted) return;
      e.preventDefault();
      onContextLost?.();
    };
    canvas.addEventListener("webglcontextlost", handleLost, false);
    return () => {
      isMounted = false;
      canvas.removeEventListener("webglcontextlost", handleLost, false);
    };
  }, [gl, onContextLost]);

  return null;
}

// =========================================================================
// MAIN EXPORTED 3D CANVAS SCENE
// =========================================================================
export function CinemaScene({
  discs,
  activeDiscId,
  pendingDiscId,
  phase,
  cameraMode,
  isPlaying,
  paused = false,
  videoEl,
  locale,
  onSelectDisc,
  onHoverDisc,
  onContextLost,
}: CinemaSceneProps) {
  const houseLightLevel = phase === "screening" || phase === "closing" ? 0 : 1;
  const beamActive = phase === "screening" || phase === "closing";
  const maxDpr =
    typeof window !== "undefined" && window.innerWidth < 768 ? 1.5 : 2;

  return (
    <Canvas
      dpr={[1, maxDpr]}
      frameloop={paused ? "never" : "always"}
      camera={{ position: [0, 3.82, 5.18], fov: 46, near: 0.1, far: 60 }}
      gl={{
        antialias: true,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.08,
      }}
      className="h-full w-full"
    >
      <WebGLContextGuard onContextLost={onContextLost} />
      <color attach="background" args={["#08080b"]} />
      <fog attach="fog" args={["#08080b", 14, 30]} />

      {/* Subtle Ambient & Hemisphere Auditorium Lighting */}
      <hemisphereLight
        args={["#e8d5b8", "#18161d", phase === "screening" ? 0.28 : 0.72]}
      />
      <ambientLight intensity={phase === "screening" ? 0.2 : 0.48} color="#dfd0ba" />
      <directionalLight
        position={[2.5, 6.5, 5.5]}
        intensity={phase === "screening" ? 0.5 : 1.45}
        color="#f5dfb9"
      />

      {/* Dynamic Camera Controller */}
      <CameraRig3D cameraMode={cameraMode} />

      {/* 1. Full 3D Cinema Auditorium (Seats, Risers, Gold Step Lights, Acoustic Walls, Sconces, Curtains) */}
      <AuditoriumInterior houseLightLevel={houseLightLevel} />

      {/* 2. Grand 3D Cinema Screen playing Live VideoTexture */}
      <CinemaScreen3D videoEl={videoEl} phase={phase} isPlaying={isPlaying} />

      {/* 3. Volumetric Champagne Gold Projector Beam + Floating Dust Motes */}
      <VolumetricProjectorBeam active={beamActive} />

      {/* 4. Foreground Director's Projection Booth Desk, Sculpted Optical Projector & Disc Racks */}
      <ProjectionBoothAndProjector phase={phase} isPlaying={isPlaying} />

      {/* 5. 8 Interactive 3D Iridescent Optical DVD Discs */}
      {discs.map((disc) => (
        <OpticalDisc3D
          key={disc.id}
          disc={disc}
          isLoaded={activeDiscId === disc.id}
          isPending={pendingDiscId === disc.id}
          phase={phase}
          locale={locale}
          onSelect={onSelectDisc}
          onHover={onHoverDisc}
        />
      ))}
    </Canvas>
  );
}
