"use client"

import { useEffect, useMemo, useState } from "react"

type Props = {
  mode: "dark" | "light"
  asked: boolean
  onAsk: () => void
  result: string | null
}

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

function tspansFor(lines: string[], lineGap = 10) {
  const L = lines.length
  if (L === 1) return [{ text: lines[0], dy: 0 }]
  if (L === 2) return [
    { text: lines[0], dy: -lineGap / 2 },
    { text: lines[1], dy: lineGap }
  ]
  return [
    { text: lines[0], dy: -lineGap },
    { text: lines[1], dy: lineGap },
    { text: lines[2], dy: lineGap }
  ]
}

export default function EightBallStage({ mode, asked, onAsk, result }: Props) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  // Trigger the blur->sharp animation whenever result changes
  const [revealKey, setRevealKey] = useState(0)
  useEffect(() => {
    if (!result) return
    setRevealKey((k) => k + 1)
  }, [result])

  const isLight = mode === "light"
  const textMain = isLight ? "text-gray-600" : "text-white"
  const textSub = isLight ? "text-gray-500" : "text-white/80"
  const buttonStyle = isLight
    ? "border-black/15 bg-black/5 text-gray-600 hover:bg-black/10"
    : "border-white/15 bg-white/10 text-white hover:bg-white/15"

  const ballSrc =
    mode === "dark" ? "/8ball-dark-placeholder.png" : "/8ball-light-placeholder.png"

  const triangleFill =
    mode === "dark" ? "rgba(10, 40, 110, 0.95)" : "hsla(342, 100%, 92%, 0.95)"
  const triangleStroke =
    mode === "dark" ? "rgba(150, 210, 255, 0.3)" : "rgba(255, 255, 255, 0.25)"

  // Triangle text remains bright (per your earlier requirement)
  const triangleText =
    mode === "dark" ? "rgba(230, 248, 255, 0.98)" : "rgba(90, 90, 90, 0.95)"

  const lines = useMemo(() => splitUpTo3Lines(result ?? ""), [result])
  const spans = useMemo(() => tspansFor(lines, 10), [lines])

  return (
    <section className="relative mx-auto flex max-w-3xl flex-col items-center px-4 pt-12">
      <h1 className={`font-genos text-4xl md:text-6xl ${textMain}`}>GEN Z EIGHT BALL</h1>
      <p className={`mt-2 text-sm md:text-base ${textSub}`}>
        Vibes only. No refunds.
      </p>

      <div className="relative mt-10 w-[min(92vw,420px)]">
        <img src={ballSrc} alt="Magic 8 Ball" className="w-full select-none" draggable={false} />

        <div
          className={`absolute left-1/2 top-1/2 w-[clamp(155,20vw,215px)]
  -translate-x-1/2 -translate-y-1/2
  transition-all duration-500
  ${asked ? "opacity-100 scale-100" : "opacity-0 scale-90"}
`}
        >
          <svg viewBox="0 0 100 100" className="h-full w-full">
            <polygon points="50,92 10,22 90,22" fill={triangleFill} stroke={triangleStroke} strokeWidth="2" />

            {/* Blur -> sharp reveal (fast) */}
            <g key={revealKey} style={{ transformOrigin: "50% 50%" }}>
              <text
                x="50"
                y="42"
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="9"
                fill={triangleText}
                className="tri-reveal"
              >
                {spans.map((s, idx) => (
                  <tspan key={idx} x="50" dy={idx === 0 ? s.dy : s.dy}>
                    {s.text}
                  </tspan>
                ))}
              </text>
            </g>
          </svg>
        </div>
      </div>

      <button
        onClick={onAsk}
        className={`mt-10 rounded-2xl border px-6 py-4 backdrop-blur transition active:scale-[0.98] ${buttonStyle}`}
      >
        ASK THE MAGIC EIGHT BALL
      </button>

      <style jsx>{`
        .tri-reveal {
          opacity: 0;
          filter: blur(10px);
          transform: scale(0.98);
          animation: triReveal 280ms ease-out forwards;
        }
        @keyframes triReveal {
          to {
            opacity: 1;
            filter: blur(0px);
            transform: scale(1);
          }
        }
      `}</style>
    </section>
  )
}
