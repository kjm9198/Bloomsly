import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ConvexClientProvider } from "@/providers/convex-clerk-provider";
import { ThemeProvider } from "next-themes";
import { I18nProvider } from "@/providers/i18n-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sproutly - Master CS & IT Skills",
  description:
    "Web-based learning platform for Computer Science and IT skills with AI-powered exercises and progressive learning paths.",
  keywords:
    "coding, programming, computer science, IT skills, interactive lessons, learn to code",
  authors: [{ name: "Sproutly Team" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <ConvexClientProvider>
            <I18nProvider>
              {children}
            </I18nProvider>
          </ConvexClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
