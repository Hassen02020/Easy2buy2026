import type { Metadata } from "next"
import { Inter, Sora } from "next/font/google"
import "./globals.css"
import { MarketingScripts } from "@/components/analytics/MarketingScripts"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" })
const sora = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap" })

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://easy2buy.tn"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Easy2Buy — Des produits utiles, des prix accessibles",
    template: "%s | Easy2Buy",
  },
  description:
    "Marketplace tunisien : des produits utiles et des packs pratiques pour tous les âges, jamais plus de 99 TND.",
  openGraph: {
    type: "website",
    siteName: "Easy2Buy",
    title: "Easy2Buy — Des produits utiles, des prix accessibles",
    description: "Des produits utiles et des packs pratiques, jamais plus de 99 TND.",
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: "Easy2Buy — Des produits utiles, des prix accessibles",
    description: "Des produits utiles et des packs pratiques, jamais plus de 99 TND.",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${inter.variable} ${sora.variable}`}>
      <body className="flex min-h-screen flex-col antialiased">
        {children}
        <MarketingScripts />
      </body>
    </html>
  )
}
