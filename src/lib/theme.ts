export type ThemeMode = "dark" | "light"

const KEY = "genz8ball-theme"

export function getStoredTheme(): ThemeMode {
  if (typeof window === "undefined") return "dark"
  const v = window.localStorage.getItem(KEY)
  return v === "light" ? "light" : "dark"
}

export function applyTheme(mode: ThemeMode) {
  if (typeof document === "undefined") return
  // optional: useful for CSS selectors if you want them later
  document.documentElement.dataset.theme = mode
  // optional: tailwind "dark:" support if you ever use it
  document.documentElement.classList.toggle("dark", mode === "dark")
}

export function setStoredTheme(mode: ThemeMode) {
  if (typeof window === "undefined") return
  window.localStorage.setItem(KEY, mode)
  // update same-tab listeners
  window.dispatchEvent(new CustomEvent("genz8ball-theme", { detail: mode }))
}
