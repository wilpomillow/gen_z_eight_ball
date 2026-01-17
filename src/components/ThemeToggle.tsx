"use client"

import type { ThemeMode } from "@/lib/theme"

export default function ThemeToggle({
  mode,
  onToggle
}: {
  mode: ThemeMode
  onToggle: () => void
}) {
  const isLight = mode === "light"

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label="Toggle theme"
      title={isLight ? "Switch to dark mode" : "Switch to light mode"}
      className={[
        "grid h-11 w-11 place-items-center rounded-full border backdrop-blur transition active:scale-[0.98]",
        isLight
          ? "border-black/15 bg-black/5 text-gray-600 hover:bg-black/10"
          : "border-white/15 bg-white/10 text-white hover:bg-white/15"
      ].join(" ")}
    >
      <span className="text-lg leading-none">
        {mode === "dark" ? "☾" : "☀"}
      </span>
    </button>
  )
}
