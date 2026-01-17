"use client"

import CanvasWaves from "./CanvasWaves"

const DARK_PALETTE = {
  a: [0, 8, 18],
  b: [0, 24, 58],
  c: [6, 52, 130],
  d: [10, 90, 180]
} as const

const LIGHT_PALETTE = {
  a: [252, 214, 240], // pastel pink
  b: [204, 229, 255], // pastel blue
  c: [220, 206, 255], // pastel purple
  d: [255, 224, 245]  // blush
} as const

export default function Background({ mode }: { mode: "dark" | "light" }) {
  const palette = mode === "dark" ? DARK_PALETTE : LIGHT_PALETTE
  const isLight = mode === "light"

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      {/* Base gradients (stable; waves draw on top) */}
      <div
        className={[
          "absolute inset-0",
          isLight
            ? "bg-[radial-gradient(1200px_800px_at_20%_0%,rgba(255,140,210,0.30),transparent_55%),radial-gradient(900px_700px_at_80%_10%,rgba(140,210,255,0.26),transparent_55%),radial-gradient(900px_700px_at_60%_80%,rgba(190,160,255,0.24),transparent_60%),linear-gradient(180deg,rgba(255,248,252,0.95),rgba(235,246,255,0.92))]"
            : "bg-[radial-gradient(1200px_800px_at_20%_0%,rgba(20,70,160,0.30),transparent_55%),radial-gradient(900px_700px_at_80%_10%,rgba(0,180,255,0.18),transparent_55%),linear-gradient(180deg,#05070b,rgba(0,0,0,0.94))]"
        ].join(" ")}
      />

      {/* Waves (kept visible and continuous) */}
      <div
        className={[
          "absolute inset-0 pointer-events-none",
          isLight ? "opacity-100 mix-blend-screen" : "opacity-80 mix-blend-screen"
        ].join(" ")}
      >
        <CanvasWaves mode={mode} palette={palette} />
      </div>

      {/* Subtle vignette */}
      <div
        className={[
          "absolute inset-0 pointer-events-none",
          isLight ? "bg-black/10" : "bg-black/25"
        ].join(" ")}
      />
    </div>
  )
}
