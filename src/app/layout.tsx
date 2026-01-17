import type { Metadata } from "next"
import { Genos } from "next/font/google"
import "./globals.css"

const genos = Genos({
  subsets: ["latin"],
  variable: "--font-genos",
  display: "swap"
})

export const metadata: Metadata = {
  title: "Gen Z Eight Ball",
  description: "Ask the Magic Eight Ball for Gen Z wisdom.",
  icons: {
    icon: "/favicon.png"
  }
}

const THEME_KEY = "gzeightball-theme"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${genos.variable} dark`}>
      <head>
        <meta name="theme-color" content="#050814" />
        <script
          // Prevent flash by applying the stored theme before React hydrates.
          dangerouslySetInnerHTML={{
            __html: `
(function(){
  try {
    var t = localStorage.getItem('${THEME_KEY}');
    var theme = (t === 'light' || t === 'dark') ? t : 'dark';
    document.documentElement.classList.remove('light','dark');
    document.documentElement.classList.add(theme);
  } catch (e) {
    document.documentElement.classList.remove('light','dark');
    document.documentElement.classList.add('dark');
  }
})();
            `.trim()
          }}
        />
      </head>
      <body className="font-genos antialiased">{children}</body>
    </html>
  )
}
