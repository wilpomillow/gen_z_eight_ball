"use client"

import { useEffect, useMemo, useState } from "react"

type Props = {
  mode: "dark" | "light"
  hidden?: boolean
}

type Tri = {
  id: string
  x: number // px
  y: number // px
  size: number // px
  rot: number
  drift: number
  spin: number
  label: string
}

const LABELS = [
  "no cap",
  "bet",
  "lowkey",
  "highkey",
  "it’s giving",
  "periodt",
  "slay hard",
  "touch grass",
  "main character",
  "stay delulu",
  "good vibes",
  "ok bestie",
  "trust the process",
  "don’t overthink it",
  "real ones know"
]

function splitUpTo3Lines(text: string): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean)
  if (words.length <= 1) return [words.join(" ")]
  if (words.length === 2) return [words[0], words[1]]

  const n = words.length
  const a = Math.ceil(n / 3)
  const b = Math.ceil((n - a) / 2)
  const l1 = words.slice(0, a).join(" ")
  const l2 = words.slice(a, a + b).join(" ")
  const l3 = words.slice(a + b).join(" ")
  return [l1, l2, l3].filter(Boolean)
}

function tspansFor(lines: string[], lineGap = 9.5) {
  const L = lines.length
  if (L === 1) return [{ text: lines[0], dy: 0 }]
  if (L === 2)
    return [
      { text: lines[0], dy: -lineGap / 2 },
      { text: lines[1], dy: lineGap }
    ]
  return [
    { text: lines[0], dy: -lineGap },
    { text: lines[1], dy: lineGap },
    { text: lines[2], dy: lineGap }
  ]
}

export default function FloatingTriangles({ mode, hidden }: Props) {
  const [tris, setTris] = useState<Tri[]>([])

  const fill =
    mode === "dark" ? "rgba(8, 36, 92, 0.72)" : "rgba(255, 214, 226, 0.92)"
  const stroke =
    mode === "dark"
      ? "rgba(120, 180, 255, 0.22)"
      : "rgba(255, 255, 255, 0.20)"
  const textColor =
    mode === "dark"
      ? "rgba(215, 235, 255, 0.60)"
      : "rgba(90, 90, 90, 0.75)"

  const seed = useMemo(() => Math.random().toString(36).slice(2), [])

  useEffect(() => {
    const rand = (a: number, b: number) => a + Math.random() * (b - a)
    const pick = () => LABELS[Math.floor(Math.random() * LABELS.length)]

    // Fewer triangles + no overlap
    const COUNT = 10
    const MARGIN = 14 // min spacing between shapes (px)
    const PAD = 18 // keep away from viewport edges (px)
    const MAX_ATTEMPTS_PER_TRI = 250

    const w = window.innerWidth
    const h = window.innerHeight

    // Circle-approx radius (triangle fits inside its box)
    const radius = (size: number) => size * 0.52

    const placed: Tri[] = []

    for (let i = 0; i < COUNT; i++) {
      const size = rand(74, 132)
      const r = radius(size)
      let ok = false
      let x = 0
      let y = 0

      for (let attempt = 0; attempt < MAX_ATTEMPTS_PER_TRI; attempt++) {
        x = rand(PAD + r, w - PAD - r)
        y = rand(PAD + r, h - PAD - r)

        ok = true
        for (const p of placed) {
          const dx = x - p.x
          const dy = y - p.y
          const minDist = r + radius(p.size) + MARGIN
          if (dx * dx + dy * dy < minDist * minDist) {
            ok = false
            break
          }
        }
        if (ok) break
      }

      // If packing gets tight, still place but make it smaller as fallback.
      const finalSize = ok ? size : rand(58, 86)
      placed.push({
        id: `tri-${seed}-${i}`,
        x,
        y,
        size: finalSize,
        rot: rand(-25, 25),
        drift: rand(12, 24),
        spin: rand(22, 46),
        label: pick()
      })
    }

    setTris(placed)
    // Re-pack on resize to preserve non-overlap on different viewport sizes.
    const onResize = () => setTris([])
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [seed])

  // If we cleared on resize, re-pack next tick
  useEffect(() => {
    if (tris.length !== 0) return
    const id = window.setTimeout(() => {
      // Trigger the first effect by changing seed-like behavior is messy;
      // simplest is to re-run placement logic inline:
      const rand = (a: number, b: number) => a + Math.random() * (b - a)
      const pick = () => LABELS[Math.floor(Math.random() * LABELS.length)]

      const COUNT = 10
      const MARGIN = 14
      const PAD = 18
      const MAX_ATTEMPTS_PER_TRI = 250

      const w = window.innerWidth
      const h = window.innerHeight

      const radius = (size: number) => size * 0.52
      const placed: Tri[] = []

      for (let i = 0; i < COUNT; i++) {
        const size = rand(74, 132)
        const r = radius(size)
        let ok = false
        let x = 0
        let y = 0

        for (let attempt = 0; attempt < MAX_ATTEMPTS_PER_TRI; attempt++) {
          x = rand(PAD + r, w - PAD - r)
          y = rand(PAD + r, h - PAD - r)

          ok = true
          for (const p of placed) {
            const dx = x - p.x
            const dy = y - p.y
            const minDist = r + radius(p.size) + MARGIN
            if (dx * dx + dy * dy < minDist * minDist) {
              ok = false
              break
            }
          }
          if (ok) break
        }

        const finalSize = ok ? size : rand(58, 86)
        placed.push({
          id: `tri-${seed}-r${i}`,
          x,
          y,
          size: finalSize,
          rot: rand(-25, 25),
          drift: rand(12, 24),
          spin: rand(22, 46),
          label: pick()
        })
      }

      setTris(placed)
    }, 0)
    return () => window.clearTimeout(id)
  }, [tris.length, seed])

  return (
    <div
      aria-hidden
      className={[
        "pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-700",
        hidden ? "opacity-0" : "opacity-100"
      ].join(" ")}
    >
      {tris.map((t, i) => {
        const lines = splitUpTo3Lines(t.label)
        const spans = tspansFor(lines, 9.5)

        return (
          <div
            key={t.id}
            className="absolute will-change-transform"
            style={{
              left: t.x,
              top: t.y,
              width: t.size,
              height: t.size,
              transform: `translate(-50%, -50%) rotate(${t.rot}deg)`,
              animation: `tri-float ${t.drift}s ease-in-out ${i * 0.12}s infinite alternate, tri-spin ${t.spin}s linear ${i * 0.05}s infinite`
            }}
          >
            <svg viewBox="0 0 100 100" className="h-full w-full">
              <polygon points="50,92 6,18 94,18" fill={fill} stroke={stroke} strokeWidth="1.5" />

              {/* Always slightly above center */}
              <text
                x="50"
                y="42"
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="9"
                fill={textColor}
                style={{ filter: "blur(1.6px)", letterSpacing: "0.35px" }}
              >
                {spans.map((s, idx) => (
                  <tspan key={idx} x="50" dy={idx === 0 ? s.dy : s.dy}>
                    {s.text}
                  </tspan>
                ))}
              </text>
            </svg>
          </div>
        )
      })}

      <style jsx>{`
        @keyframes tri-float {
          from {
            transform: translate(-50%, -50%) translateY(0);
          }
          to {
            transform: translate(-50%, -50%) translateY(-14px);
          }
        }
        @keyframes tri-spin {
          from {
            rotate: 0deg;
          }
          to {
            rotate: 360deg;
          }
        }
      `}</style>
    </div>
  )
}
