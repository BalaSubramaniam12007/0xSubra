/**
 * Root Layout — wraps every page in the application.
 *
 * Responsibilities:
 * - Load Geist (display/UI), Inter (body), JetBrains Mono (code/labels)
 *   via next/font for zero layout-shift and self-hosted delivery.
 * - Provide site-wide metadata for SEO.
 * - Mount ThemeProvider (dark-first, Obsidian Blueprint default).
 * - Render Header and Footer around page content.
 *
 * Server Component by default — ThemeProvider is the only
 * client boundary, pushed as deep as possible.
 */
import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import { ThemeProvider } from "@/components/shared/theme-provider";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { siteConfig } from "@/config/site";
import "./globals.css";

/* ── Geist — display headings and UI chrome ─────────────────────────────────── */
const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

/* ── Geist Mono — terminal / code monospace ─────────────────────────────────── */
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono", // reused as mono slot; true JetBrains via CSS fallback
  display: "swap",
});

/* ── Inter — long-form body reading ─────────────────────────────────────────── */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  authors: [{ name: siteConfig.author.name }],
  creator: siteConfig.author.name,
  metadataBase: new URL(siteConfig.url),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    creator: siteConfig.author.twitter,
  },
  robots: {
    index: true,
    follow: true,
  },
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      // `suppressHydrationWarning` is required by next-themes.
      // next-themes sets the `class` attribute on <html> on the client
      // to apply the correct theme. Without this, React would warn about
      // a mismatch between server-rendered HTML and client DOM.
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${inter.variable}`}
    >
      <body className="min-h-screen bg-background antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          forcedTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1 pt-14">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
