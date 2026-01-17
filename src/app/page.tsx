"use client"

import { useEffect, useRef, useState } from "react"
import Background from "@/components/Background"
import FloatingTriangles from "@/components/FloatingTriangles"
import EightBallStage from "@/components/EightBallStage"
import IconDock from "@/components/IconDock"
import { applyTheme, getStoredTheme, setStoredTheme, type ThemeMode } from "@/lib/theme"
import { GEN_Z_WISDOM } from "@/lib/wisdom"

export default function Page() {
  const [mode, setMode] = useState<ThemeMode>("dark")
  const [asked, setAsked] = useState(false)
  const [result, setResult] = useState<string | null>(null)

  // controls background triangles visibility
  const [triVisible, setTriVisible] = useState(true)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    const initial = getStoredTheme()
    setMode(initial)
    applyTheme(initial)
  }, [])

  useEffect(() => {
    const onTheme = (e: Event) => {
      const m = (e as CustomEvent).detail as ThemeMode
      setMode(m)
      applyTheme(m)
    }
    const onStorage = () => {
      const m = getStoredTheme()
      setMode(m)
      applyTheme(m)
    }
    window.addEventListener("genz8ball-theme", onTheme as EventListener)
    window.addEventListener("storage", onStorage)
    return () => {
      window.removeEventListener("genz8ball-theme", onTheme as EventListener)
      window.removeEventListener("storage", onStorage)
    }
  }, [])

  const onToggleTheme = () => {
    const next: ThemeMode = mode === "dark" ? "light" : "dark"
    setMode(next)
    applyTheme(next)
    setStoredTheme(next)
  }

  const onAsk = () => {
    // hide triangles immediately
    setTriVisible(false)

    // clear any previous timer
    if (timerRef.current) window.clearTimeout(timerRef.current)

    // pick result + reveal center triangle
    const pick = GEN_Z_WISDOM[Math.floor(Math.random() * GEN_Z_WISDOM.length)]
    setResult(pick)
    setAsked(true)

    // bring background triangles back after 3s
    timerRef.current = window.setTimeout(() => {
      setTriVisible(true)
      timerRef.current = null
    }, 3000)
  }

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [])

  return (
    <main className="relative min-h-screen overflow-hidden">
      <Background mode={mode} />

      {/* text color for non-triangle UI handled inside components */}
      <FloatingTriangles mode={mode} hidden={!triVisible} />

      <EightBallStage mode={mode} asked={asked} onAsk={onAsk} result={result} />

      <IconDock mode={mode} onToggleTheme={onToggleTheme} />
      <div className="fixed bottom-0 left-1/2 z-30 -translate-x-1/2 pb-1">
        <p
          className={`text-xs ${
            mode === "light" ? "text-gray-500" : "text-white/60"
          }`}
        >
          Copyright © 2026 Wilpo Millow. All rights reserved.
        </p>
      </div>

    </main>
  )
}
