import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { ConvexClientProvider } from "@/providers/convex-clerk-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Small Giants - Master English & IT Skills",
  description:
    "Web-based language learning platform focused on English and IT skills with AI-powered exercises and horizontal level progression.",
  keywords:
    "english learning, IT skills, programming, language learning, interactive lessons",
  authors: [{ name: "Small Giants Team" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ConvexClientProvider>
          <DashboardLayout>{children}</DashboardLayout>
        </ConvexClientProvider>
      </body>
    </html>
  );
}
