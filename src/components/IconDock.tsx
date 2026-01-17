"use client"

import { useEffect, useState } from "react"
import type { ThemeMode } from "@/lib/theme"
import ThemeToggle from "./ThemeToggle"

function Modal({
  open,
  onClose,
  title,
  children
}: {
  open: boolean
  onClose: () => void
  title: string
  children: React.ReactNode
}) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 grid place-items-center">
      <button className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative w-[min(92vw,520px)] rounded-2xl border border-black/10 bg-white/85 p-5 text-gray-700 shadow-xl backdrop-blur">
        <div className="flex items-center justify-between gap-3">
          <div className="text-lg font-semibold">{title}</div>
          <button
            onClick={onClose}
            className="grid h-9 w-9 place-items-center rounded-full border border-black/15 bg-black/5 hover:bg-black/10 text-gray-600"
          >
            ✕
          </button>
        </div>
        <div className="mt-3 text-sm leading-relaxed text-gray-600">
          {children}
        </div>
      </div>
    </div>
  )
}

export default function IconDock({
  mode,
  onToggleTheme
}: {
  mode: ThemeMode
  onToggleTheme: () => void
}) {
  const [infoOpen, setInfoOpen] = useState(false)
  const [vibe, setVibe] = useState<"calm" | "chaos">("calm")

  const isLight = mode === "light"

  const fg = isLight ? "text-gray-600" : "text-white"
  const bg = isLight
    ? "bg-white/75 border-black/10"
    : "bg-white/10 border-white/12"

  const btn = isLight
    ? "border-black/15 bg-black/5 hover:bg-black/10"
    : "border-white/15 bg-white/10 hover:bg-white/15"

  return (
    <>
      <div className="fixed bottom-5 left-1/2 z-40 -translate-x-1/2">
        <div className={`w-[320px] rounded-full border p-2 shadow-lg backdrop-blur ${bg}`}>
          <div className="flex items-center justify-between gap-2">
            <ThemeToggle mode={mode} onToggle={onToggleTheme} />

            <button
              onClick={() => setInfoOpen(true)}
              className={`grid h-11 w-11 place-items-center rounded-full border transition active:scale-[0.98] ${btn} ${fg}`}
            >
              i
            </button>

            <button
              onClick={() => setVibe(vibe === "calm" ? "chaos" : "calm")}
              className={`grid h-11 w-11 place-items-center rounded-full border transition active:scale-[0.98] ${btn} ${fg}`}
            >
              ✦
            </button>

            <div
              className={[
                "min-w-[90px] select-none text-center text-xs font-semibold tracking-wide",
                isLight ? "text-gray-500" : "text-white/80",
                vibe === "chaos" ? "animate-pulse" : ""
              ].join(" ")}
            >
              {vibe === "calm" ? "CALM" : "CHAOS"}
            </div>
          </div>
        </div>
      </div>

      <Modal open={infoOpen} onClose={() => setInfoOpen(false)} title="Gen Z Eight Ball">
        Tap <strong>ASK THE MAGIC EIGHT BALL</strong> to receive one triangle of
        questionable wisdom.
      </Modal>
    </>
  )
}
