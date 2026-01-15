// Global Application Layout
import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ConvexClientProvider } from "@/providers/convex-clerk-provider";
import { ThemeProvider } from "next-themes";
import { I18nProvider } from "@/providers/i18n-provider";
import { LocaleSwitcher } from "@/components/ui/LocaleSwitcher";
import { ProactiveSproutE } from "@/components/game/ProactiveSproutE";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext", "vietnamese"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin", "latin-ext", "vietnamese"],
});

export const metadata: Metadata = {
  title: "Sproutsly - Master CS & IT Skills",
  description:
    "Web-based learning platform for Computer Science and IT skills with AI-powered exercises and progressive learning paths.",
  keywords:
    "coding, programming, computer science, IT skills, interactive lessons, learn to code",
  authors: [{ name: "Koda Team" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Flaticon uicons */}
        <link rel="stylesheet" href="https://cdn-uicons.flaticon.com/2.6.0/uicons-regular-rounded/css/uicons-regular-rounded.css" />
        <link rel="stylesheet" href="https://cdn-uicons.flaticon.com/2.6.0/uicons-solid-rounded/css/uicons-solid-rounded.css" />
        <link rel="stylesheet" href="https://cdn-uicons.flaticon.com/2.6.0/uicons-bold-rounded/css/uicons-bold-rounded.css" />
      </head>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          forcedTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <ConvexClientProvider>
            <I18nProvider>
              {children}
              <ProactiveSproutE />
              <div className="fixed top-5 right-5 z-[120]">
                <LocaleSwitcher />
              </div>
            </I18nProvider>
          </ConvexClientProvider>
        </ThemeProvider>
        <div className="fixed bottom-0 left-0 right-0 h-8 bg-black/80 border-t border-white/10 backdrop-blur-md flex items-center px-4 overflow-hidden z-[100] pointer-events-none">
          <div className="flex items-center gap-2 whitespace-nowrap animate-marquee">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-mono text-emerald-500/70 uppercase">Sprout-E Neural Link: NOMINAL</span>
            <span className="mx-4 text-white/10">|</span>
            <span className="text-[10px] font-mono text-slate-500 uppercase">Global XP Distributed: 1,240,500</span>
            <span className="mx-4 text-white/10">|</span>
            <span className="text-[10px] font-mono text-indigo-400 uppercase tracking-widest">New Mission available in Sector 7</span>
          </div>
        </div>
      </body>
    </html>
  );
}

