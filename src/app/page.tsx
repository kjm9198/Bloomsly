import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-8 bg-linear-to-br from-blue-50 via-background to-purple-50 px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col items-center gap-4 text-center max-w-2xl">
        {/* Logo/Icon */}
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-linear-to-br from-blue-500 to-purple-600 shadow-lg">
          <span className="text-4xl font-bold text-white">SG</span>
        </div>

        {/* Heading */}
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
          Small Giants
        </h1>

        <p className="text-xl text-muted-foreground max-w-lg">
          Join Small Giants and master English and IT skills with AI-powered exercises, horizontal level
          progression, and engaging gamified learning.
        </p>

        {/* Features */}
        <div className="grid grid-cols-1 gap-3 text-sm text-card-foreground md:grid-cols-2 my-4">
          <div className="flex items-center gap-2">
            <span className="text-xl">🎯</span>
            <span>Horizontal level progression with visual map</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xl">🤖</span>
            <span>AI-powered dynamic exercises</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xl">📚</span>
            <span>English & IT skills combined</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xl">⭐</span>
            <span>Gamified learning experience</span>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col gap-3 mt-8 w-full sm:flex-row sm:justify-center">
          <Button asChild variant="primary" size="lg">
            <Link href="/learn">
              Start Learning
              <span className="ml-2">→</span>
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/profile">
              View Profile
            </Link>
          </Button>
        </div>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 gap-4 mt-12 w-full max-w-4xl md:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="text-3xl mb-2">🌍</div>
          <h3 className="font-semibold text-foreground mb-1">Web-Only Platform</h3>
          <p className="text-sm text-muted-foreground">
            Responsive design that works on any device, anywhere
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="text-3xl mb-2">⚡</div>
          <h3 className="font-semibold text-foreground mb-1">Modern Tech Stack</h3>
          <p className="text-sm text-muted-foreground">
            Built with Next.js 15, React 19, TypeScript, and Tailwind CSS
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="text-3xl mb-2">🎮</div>
          <h3 className="font-semibold text-foreground mb-1">Gamified Learning</h3>
          <p className="text-sm text-muted-foreground">
            Earn XP, unlock badges, and maintain streaks as you progress
          </p>
        </div>
      </div>
    </div>
  );
}