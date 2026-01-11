import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ConvexClientProvider } from "@/providers/convex-clerk-provider";
import { ThemeProvider } from "next-themes";
import { I18nProvider } from "@/providers/i18n-provider";
import { SidebarProvider } from "@/providers/sidebar-provider";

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
      <head>
        {/* Flaticon uicons */}
        <link rel="stylesheet" href="https://cdn-uicons.flaticon.com/2.6.0/uicons-regular-rounded/css/uicons-regular-rounded.css" />
        <link rel="stylesheet" href="https://cdn-uicons.flaticon.com/2.6.0/uicons-solid-rounded/css/uicons-solid-rounded.css" />
        <link rel="stylesheet" href="https://cdn-uicons.flaticon.com/2.6.0/uicons-bold-rounded/css/uicons-bold-rounded.css" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          forcedTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <ConvexClientProvider>
            <SidebarProvider>
              <I18nProvider>
                {children}
              </I18nProvider>
            </SidebarProvider>
          </ConvexClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
