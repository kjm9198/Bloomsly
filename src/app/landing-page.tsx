"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Play, Globe2 } from "lucide-react";
import { useState } from "react";
import { GameDemo } from "@/components/landing/GameDemo";
import { KineticHeadline } from "@/components/landing/KineticHeadline";
import { LanguageSwitcher, type Language } from "@/components/landing/LanguageSwitcher";
import { translations } from "@/lib/translations";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  const [language, setLanguage] = useState<Language>("en");
  const t = translations[language];

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950">
      {/* Animated Mesh Gradient Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-950 animate-gradient-shift" />
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000" />
          <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000" />
        </div>
      </div>

      {/* Language Switcher - Fixed Top Right */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed top-6 right-6 z-50"
      >
        <LanguageSwitcher currentLanguage={language} onLanguageChange={setLanguage} />
      </motion.div>

      {/* Main Content - Split Layout */}
      <div className="relative h-screen flex items-center">
        <div className="max-w-7xl mx-auto w-full px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Section - Text & CTAs (40%) */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8 lg:pr-8"
            >
              {/* Language Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/20 backdrop-blur-xl border border-indigo-500/30 text-indigo-300"
              >
                <Globe2 className="w-4 h-4" />
                <span className="text-sm font-semibold">{t.languages.available}</span>
              </motion.div>

              {/* Kinetic Headline */}
              <KineticHeadline masterText={t.headline.master} words={t.headline.words} />

              {/* Subheadline */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-xl text-slate-300 leading-relaxed max-w-xl"
              >
                {t.subheadline}
              </motion.p>

              {/* Action Hub - Centered with shadcn buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Button
                  asChild
                  variant="primary"
                  size="lg"
                  className="text-lg px-8 py-6 h-auto"
                >
                  <Link href="/auth/sign-up" className="flex items-center gap-2">
                    {t.cta.primary}
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="text-lg px-8 py-6 h-auto bg-white/5 border-white/20 hover:bg-white/10 text-white backdrop-blur-xl"
                >
                  <Link href="/classes/game-demo" className="flex items-center gap-2">
                    <Play className="w-5 h-5" />
                    {t.cta.secondary}
                  </Link>
                </Button>
              </motion.div>

              {/* Trust Indicators */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="flex items-center gap-6 pt-4"
              >
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full bg-linear-to-br from-indigo-400 to-purple-500 border-2 border-slate-950 flex items-center justify-center text-white font-bold text-sm"
                    >
                      {i}k
                    </div>
                  ))}
                </div>
                <div className="text-sm text-slate-400">
                  <div className="font-semibold text-white">10,000+ {t.trust.students}</div>
                  <div>{t.trust.learning}</div>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Section - Live Game Demo (60%) */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative h-[600px] rounded-3xl backdrop-blur-xl bg-white/5 border border-white/10 shadow-2xl shadow-indigo-500/20 overflow-hidden"
            >
              <GameDemo />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Custom CSS Animations */}
      <style jsx>{`
        @keyframes gradient-shift {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        .animate-gradient-shift {
          background-size: 200% 200%;
          animation: gradient-shift 15s ease infinite;
        }
        @keyframes blob {
          0%, 100% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}
