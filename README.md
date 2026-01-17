# Gen Z Eight Ball

Single-page Next.js app for Gen‑Z style “magic 8 ball” guidance.

## Features

- **Dark mode default** + **light mode toggle** (persisted in `localStorage`).
- **Animated wavy background** (tries to use a React Bits Waves background if present; otherwise uses an in-project Canvas fallback).
- **Floating, rotating triangles** as background “options” (blurred text, triangle points down).
- On **ASK THE MAGIC EIGHT BALL**: background triangles fade out and one answer triangle appears inside the 8-ball.

## Tech

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Framer Motion (for triangle motion)
- Lucide icons

## Setup

```bash
npm install
npm run dev
```

Open: http://localhost:3000

## Deploy to Vercel

- Push the repo to GitHub.
- Import the repository in Vercel.
- Build command: `npm run build`
- Output: default (Next.js)

## React Bits integration

The background component dynamically attempts to load a Waves background from `@appletosolutions/reactbits`.
If you prefer to remove this, edit `src/components/Background.tsx` to use only the `CanvasWaves` fallback.
