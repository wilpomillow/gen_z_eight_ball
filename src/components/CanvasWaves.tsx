"use client"

import { useEffect, useRef } from "react"

type RGB = readonly [number, number, number]
type Palette = {
  a: RGB
  b: RGB
  c: RGB
  d: RGB
}

export default function CanvasWaves({
  mode,
  palette
}: {
  mode: "dark" | "light"
  palette: Palette
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  // Persist animation phase across renders
  const tRef = useRef(0)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1))

    const resize = () => {
      canvas.width = Math.floor(window.innerWidth * dpr)
      canvas.height = Math.floor(window.innerHeight * dpr)
      canvas.style.width = "100%"
      canvas.style.height = "100%"
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener("resize", resize)

    const rgb = (c: RGB, a = 1) =>
      `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${a})`

    const draw = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      const t = tRef.current

      ctx.clearRect(0, 0, w, h)

      const ribbons = mode === "dark" ? 4 : 5
      const baseAlpha = mode === "dark" ? 0.28 : 0.32

      for (let r = 0; r < ribbons; r++) {
        const color =
          r % 4 === 0
            ? palette.b
            : r % 4 === 1
            ? palette.c
            : r % 4 === 2
            ? palette.d
            : palette.a

        const yBase = h * (0.18 + r * 0.14)
        const amp = (mode === "dark" ? 22 : 26) + r * 5
        const freq = 0.004 + r * 0.0007

        ctx.beginPath()

        for (let x = -40; x <= w + 40; x += 14) {
          const y =
            yBase +
            Math.sin(x * freq + t * 0.018 + r) * amp +
            Math.sin(x * freq * 0.55 + t * 0.012 + r * 0.8) *
              (amp * 0.55)

          if (x === -40) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }

        const glowShift = (Math.sin(t * 0.01 + r) + 1) / 2

        ctx.lineWidth = (mode === "dark" ? 42 : 48) + r * 6
        ctx.lineCap = "round"
        ctx.lineJoin = "round"
        ctx.strokeStyle = rgb(color, baseAlpha + glowShift * 0.12)
        ctx.shadowColor = rgb(color, mode === "dark" ? 0.25 : 0.18)
        ctx.shadowBlur = mode === "dark" ? 18 : 14

        ctx.stroke()
      }

      // Subtle secondary texture pass
      ctx.globalAlpha = mode === "dark" ? 0.22 : 0.18
      ctx.globalCompositeOperation = "screen"

      for (let r = 0; r < (mode === "dark" ? 3 : 4); r++) {
        const color = r % 2 === 0 ? palette.c : palette.b
        const yBase = h * (0.26 + r * 0.18)
        const amp = 10 + r * 4
        const freq = 0.006 + r * 0.0008

        ctx.beginPath()
        for (let x = -40; x <= w + 40; x += 18) {
          const y = yBase + Math.sin(x * freq + t * 0.024 + r) * amp
          if (x === -40) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }

        ctx.lineWidth = 18 + r * 4
        ctx.strokeStyle = rgb(color, 0.35)
        ctx.shadowBlur = 0
        ctx.stroke()
      }

      ctx.globalAlpha = 1
      ctx.globalCompositeOperation = "source-over"
      ctx.shadowBlur = 0

      tRef.current += 1
      rafRef.current = requestAnimationFrame(draw)
    }

    rafRef.current = requestAnimationFrame(draw)

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      window.removeEventListener("resize", resize)
    }
  }, [mode]) // 👈 ONLY restart on mode change

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full pointer-events-none"
    />
  )
}
