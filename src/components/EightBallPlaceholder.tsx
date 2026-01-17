"use client"

type Props = {
  mode: "dark" | "light"
}

export default function EightBallPlaceholder({ mode }: Props) {
  const isLight = mode === "light"

  const containerClass =
    "relative mx-auto mt-10 flex items-center justify-center rounded-full"

  const ballClass = isLight
    ? "bg-white/90 border border-black/10"
    : "bg-black/80 border border-white/20"

  const glowClass = isLight
    ? "shadow-[0_0_60px_rgba(255,197,211,0.6)]"
    : "shadow-[0_0_80px_rgba(80,160,255,0.45)]"

  return (
    <div className={`${containerClass} ${ballClass} ${glowClass}`}>
      <div
        className="h-[260px] w-[260px] rounded-full"
        aria-hidden
      />
    </div>
  )
}
