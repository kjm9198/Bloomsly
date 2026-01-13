"use client";

import { motion, useScroll, useTransform } from 'framer-motion';
import { Terminal, Database, Code, Layout as LayoutIcon, ChevronDown, Zap, Shield, Trophy, ArrowRight, Sparkles, Globe } from 'lucide-react';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { GameDemo } from '@/components/landing/GameDemo';
import { MissionDemo } from '@/components/landing/MissionDemo';

type Lang = 'en' | 'pl';

const CONTENT = {
  en: {
    nav: {
      signIn: "Sign In",
      start: "Start",
    },
    hero: {
      badge: "The New Era of Coding",
      title_1: "Master the",
      title_2: "Neural Path",
      subtitle: "> 80+ Python & SQL Levels. Your evolution begins now.",
      start: "Start Mission",
      levels: "View Levels",
    },
    stats: {
      levels: "Levels",
      exercises: "Exercises",
      paths: "Paths",
      possibilities: "Possibilities",
    },
    levels: {
      tag: "MISSION_BRIEFING",
      title_1: "80+ Unlocked",
      title_2: "Levels",
      desc: "From 'Hello World' to Neural Architect. Each level is a mission, not just a lesson. Practical exercises, instant feedback, real skills.",
      more: "...and much more in the full version",
    },
    features: {
      tag: "SYSTEM_FEATURES",
      title_1: "Why",
      title_2: "Sproutly?",
      cards: [
        { title: "Instant Feedback", desc: "Your code is checked in real-time. No waiting." },
        { title: "Progressive Learning", desc: "Each level builds on the last. You'll never get lost." },
        { title: "Achievements & XP", desc: "Earn points and unlock special bonus levels." },
      ]
    },
    expansion: {
      tag: "COMING_2026",
      title_1: "Future",
      title_2: "Expansions",
      cards: [
        { title: "Data Engineering", desc: "ETL Pipelines & Big Data Architecture." },
        { title: "Web Design Pro", desc: "Advanced UI/UX with Framer & Motion." },
        { title: "SQL Mastery", desc: "Complex queries & database scaling." },
      ]
    },
    cta: {
      title_1: "Ready for",
      title_2: "Transformation?",
      subtitle: "Join thousands of developers who have mastered the Neural Path.",
      button: "Start for Free",
    },
    demos: {
        game: {
            title: "Interactive Coding",
            desc: "Write real code to control agents in the simulation."
        },
        mission: {
            title: "Smart Missions",
            desc: "AI-powered briefings that adapt to your skill level."
        }
    }
  },
  pl: {
    nav: {
      signIn: "Zaloguj się",
      start: "Rozpocznij",
    },
    hero: {
      badge: "Nowa era nauki programowania",
      title_1: "Opanuj",
      title_2: "Neuralną Ścieżkę",
      subtitle: "> 80+ poziomów Python & SQL. Twoja ewolucja zaczyna się teraz.",
      start: "Rozpocznij Misję",
      levels: "Zobacz Poziomy",
    },
    stats: {
      levels: "Poziomów",
      exercises: "Ćwiczeń",
      paths: "Ścieżki",
      possibilities: "Możliwości",
    },
    levels: {
      tag: "MISSION_BRIEFING",
      title_1: "80+ Odblokowanych",
      title_2: "Poziomów",
      desc: "Od 'Hello World' do Neural Architect. Każdy poziom to misja, nie tylko lekcja. Praktyczne ćwiczenia, natychmiastowy feedback, prawdziwe umiejętności.",
      more: "...i wiele więcej w pełnej wersji",
    },
    features: {
      tag: "SYSTEM_FEATURES",
      title_1: "Dlaczego",
      title_2: "Sproutly?",
      cards: [
        { title: "Natychmiastowy Feedback", desc: "Twój kod jest sprawdzany w czasie rzeczywistym. Zero czekania." },
        { title: "Progresywna Nauka", desc: "Każdy poziom buduje na poprzednim. Nigdy nie zgubisz się." },
        { title: "Osiągnięcia & XP", desc: "Zdobywaj punkty i odblokuj specjalne poziomy bonusowe." },
      ]
    },
    expansion: {
      tag: "COMING_2026",
      title_1: "Przyszłe",
      title_2: "Ekspansje",
      cards: [
        { title: "Data Engineering", desc: "ETL Pipelines & architektura Big Data." },
        { title: "Web Design Pro", desc: "Zaawansowane UI/UX z Framer & Motion." },
        { title: "SQL Mastery", desc: "Złożone zapytania & skalowanie baz danych." },
      ]
    },
    cta: {
      title_1: "Gotowy na",
      title_2: "Transformację?",
      subtitle: "Dołącz do tysięcy programistów, którzy już opanowali Neuralną Ścieżkę.",
      button: "Rozpocznij Za Darmo",
    },
    demos: {
        game: {
            title: "Interaktywne Kodowanie",
            desc: "Pisz prawdziwy kod, aby sterować agentami w symulacji."
        },
        mission: {
            title: "Inteligentne Misje",
            desc: "Odprawy AI dostosowujące się do Twojego poziomu."
        }
    }
  }
};

// Level data for the scrollable showcase (Language agnostic ID, text handled in component)
// For simplicity in this refactor, I'll keep the English static data here or use conditional inside the component.
// To fully translate, we updated the LEVEL_PREVIEWS object.

const LEVEL_PREVIEWS = {
  en: [
    { id: 1, name: "Python Foundations", levels: "01-10", desc: "Variables, data types, and first functions" },
    { id: 2, name: "Control Flow Mastery", levels: "11-20", desc: "Loops, conditions, and logical operations" },
    { id: 3, name: "Data Structures", levels: "21-30", desc: "Lists, dictionaries, and complex types" },
    { id: 4, name: "Functions & Modules", levels: "31-40", desc: "Reusable code and package management" },
    { id: 5, name: "Object-Oriented Python", levels: "41-50", desc: "Classes, inheritance, and polymorphism" },
    { id: 6, name: "File Operations & I/O", levels: "51-60", desc: "Reading, writing, and data processing" },
    { id: 7, name: "Error Handling", levels: "61-70", desc: "Exceptions, debugging, and best practices" },
    { id: 8, name: "Advanced Patterns", levels: "71-80", desc: "Decorators, generators, and async" },
  ],
  pl: [
    { id: 1, name: "Podstawy Pythona", levels: "01-10", desc: "Zmienne, typy danych i pierwsze funkcje" },
    { id: 2, name: "Mistrzostwo Control Flow", levels: "11-20", desc: "Pętle, warunki i operacje logiczne" },
    { id: 3, name: "Struktury Danych", levels: "21-30", desc: "Listy, słowniki i typy złożone" },
    { id: 4, name: "Funkcje i Moduły", levels: "31-40", desc: "Kod wielokrotnego użytku i zarządzanie pakietami" },
    { id: 5, name: "Python Obiektowy", levels: "41-50", desc: "Klasy, dziedziczenie i polimorfizm" },
    { id: 6, name: "Operacje na Plikach & I/O", levels: "51-60", desc: "Odczyt, zapis i przetwarzanie danych" },
    { id: 7, name: "Obsługa Błędów", levels: "61-70", desc: "Wyjątki, debugowanie i najlepsze praktyki" },
    { id: 8, name: "Zaawansowane Wzorce", levels: "71-80", desc: "Dekoratory, generatory i asynchroniczność" },
  ]
};

export default function LandingPage() {
  const [lang, setLang] = useState<Lang>('en'); // Default to English as requested
  const t = CONTENT[lang];
  const levels = LEVEL_PREVIEWS[lang];

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);

  return (
    <div className="bg-[#020205] text-white overflow-x-hidden">
      {/* ═══════════════════════════════════════════════════════════════════
          NAVBAR - Fixed at top with glassmorphism
      ═══════════════════════════════════════════════════════════════════ */}
      <nav className="fixed top-0 w-full z-50 px-6 py-4 backdrop-blur-xl bg-black/50 border-b border-white/5 flex justify-between items-center">
        <Link href="/" className="text-xl font-black italic tracking-tighter">
          SPROUT<span className="text-purple-500">LY</span>
        </Link>
        <div className="flex items-center gap-4">
          {/* Language Switcher */}
          <button 
            onClick={() => setLang(lang === 'en' ? 'pl' : 'en')}
            className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-white transition-colors px-2 py-2"
          >
            <Globe className="w-3 h-3" />
            {lang === 'en' ? 'EN' : 'PL'}
          </button>

          <Link 
            href="/auth/sign-in" 
            className="text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-white transition-colors px-4 py-2"
          >
            {t.nav.signIn}
          </Link>
          <Link 
            href="/auth/sign-up" 
            className="px-6 py-2.5 bg-purple-600 hover:bg-purple-500 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-purple-500/25 transition-all"
          >
            {t.nav.start}
          </Link>
        </div>
      </nav>

      {/* ═══════════════════════════════════════════════════════════════════
          HERO SECTION - Full viewport with animated text
      ═══════════════════════════════════════════════════════════════════ */}
      <motion.section 
        ref={heroRef}
        style={{ opacity: heroOpacity, scale: heroScale }}
        className="min-h-screen flex flex-col justify-center items-center text-center px-6 pt-20 relative"
      >
        {/* Background Grid Effect */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.03)_1px,transparent_1px)] bg-[size:100px_100px] pointer-events-none" />
        
        {/* Glowing orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 blur-[150px] rounded-full pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-cyan-600/10 blur-[100px] rounded-full pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-full mb-8">
            <Sparkles size={14} className="text-purple-400" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-purple-400">
              {t.hero.badge}
            </span>
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black italic uppercase leading-[0.9] mb-8 tracking-tighter">
            {t.hero.title_1} <span className="text-purple-500">{lang === 'en' ? 'Neural' : 'Neuralną'}</span><br />
            <span className="text-slate-400">{lang === 'en' ? 'Path' : 'Ścieżkę'}</span>
          </h1>
          
          <p className="max-w-xl mx-auto text-slate-500 font-mono text-xs sm:text-sm uppercase tracking-[0.3em] mb-12">
            {t.hero.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/auth/sign-up"
              className="group px-8 py-4 bg-white text-black font-black uppercase italic tracking-widest rounded-2xl flex items-center justify-center gap-3 hover:bg-purple-500 hover:text-white transition-all duration-300 shadow-lg"
            >
              {t.hero.start} <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              href="#levels"
              className="px-8 py-4 border border-white/10 text-white font-black uppercase italic tracking-widest rounded-2xl hover:bg-white/5 transition-all"
            >
              {t.hero.levels}
            </Link>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10"
        >
          <ChevronDown className="text-purple-500" size={32} />
        </motion.div>
      </motion.section>

      {/* ═══════════════════════════════════════════════════════════════════
          STATS BAR - Quick numbers
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="py-16 border-y border-white/5 bg-black/50">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
              { value: "80+", label: t.stats.levels },
              { value: "500+", label: t.stats.exercises },
              { value: "3", label: t.stats.paths },
              { value: "∞", label: t.stats.possibilities },
            ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-black italic text-purple-500 mb-2 font-data">
                {stat.value}
              </div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          INTERACTIVE DEMOS - New Section
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            
            {/* Demo 1: The Game */}
            <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
            >
                <div>
                   <span className="text-[10px] font-mono text-purple-500 uppercase tracking-widest">
                    SYSTEM_PREVIEW_01
                  </span>
                  <h3 className="text-2xl md:text-3xl font-black italic uppercase mt-2 mb-2">
                    {t.demos.game.title}
                  </h3>
                   <p className="text-slate-500 text-sm">{t.demos.game.desc}</p>
                </div>
                
                <div className="aspect-square md:aspect-[4/3] w-full rounded-2xl overflow-hidden border border-white/10 bg-black/50 relative">
                    <GameDemo />
                </div>
            </motion.div>

            {/* Demo 2: The Mission */}
            <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
            >
                <div>
                   <span className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest">
                    SYSTEM_PREVIEW_02
                  </span>
                  <h3 className="text-2xl md:text-3xl font-black italic uppercase mt-2 mb-2">
                    {t.demos.mission.title}
                  </h3>
                  <p className="text-slate-500 text-sm">{t.demos.mission.desc}</p>
                </div>
                
                <div className="aspect-square md:aspect-[4/3] w-full rounded-2xl overflow-hidden border border-white/10 bg-black/50 relative">
                    <MissionDemo />
                </div>
            </motion.div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          LEVELS SHOWCASE - Scrollable grid with sticky header
      ═══════════════════════════════════════════════════════════════════ */}
      <section id="levels" className="py-20 md:py-32 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Sticky Left Panel */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 lg:h-fit">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-[10px] font-mono text-purple-500 uppercase tracking-widest">
                {t.levels.tag}
              </span>
              <h2 className="text-4xl md:text-5xl font-black italic uppercase mt-4 mb-6 leading-[0.95]">
                {t.levels.title_1}<br />
                <span className="text-purple-500">{t.levels.title_2}</span>
              </h2>
              <p className="text-slate-400 font-mono text-xs uppercase leading-relaxed tracking-wider">
                {t.levels.desc}
              </p>
              
              <div className="mt-8 flex items-center gap-4">
                <div className="h-1 flex-1 bg-slate-800 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    transition={{ duration: 2, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="h-full bg-gradient-to-r from-purple-600 to-purple-400"
                  />
                </div>
                <span className="text-xs font-mono text-purple-400">100%</span>
              </div>
            </motion.div>
          </div>

          {/* Scrollable Right Panel - Level Cards */}
          <div className="lg:col-span-7 space-y-6">
            {levels.map((level, i) => (
              <motion.div
                key={level.id}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                viewport={{ once: true, margin: "-50px" }}
                className="group p-6 md:p-8 bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 hover:border-purple-500/30 rounded-2xl md:rounded-3xl flex items-center justify-between gap-4 transition-all duration-300"
              >
                <div className="flex-1">
                  <span className="text-[10px] text-purple-500 font-mono uppercase tracking-wider">
                    LEVEL_{level.levels}
                  </span>
                  <h4 className="text-lg md:text-xl font-black italic uppercase mt-1 group-hover:text-purple-400 transition-colors">
                    {level.name}
                  </h4>
                  <p className="text-[10px] md:text-xs font-mono text-slate-500 mt-2 uppercase tracking-wider">
                    {level.desc}
                  </p>
                </div>
                <div className="h-12 w-12 md:h-14 md:w-14 rounded-full border-2 border-purple-500/30 group-hover:border-purple-500 flex items-center justify-center font-black text-sm md:text-base font-data text-purple-400 group-hover:bg-purple-500/10 transition-all shrink-0">
                  {level.id * 10}%
                </div>
              </motion.div>
            ))}
            
            <div className="text-center py-10">
              <span className="text-slate-700 font-black italic uppercase text-sm">
                {t.levels.more}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          FEATURES GRID - Why choose us
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="py-20 px-6 bg-gradient-to-b from-transparent via-purple-600/5 to-transparent">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[10px] font-mono text-purple-500 uppercase tracking-widest">
              {t.features.tag}
            </span>
            <h3 className="text-3xl md:text-4xl font-black italic uppercase mt-4">
              {t.features.title_1} <span className="text-purple-500">{t.features.title_2}</span>
            </h3>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FeatureCard 
              icon={<Zap />} 
              title={t.features.cards[0].title} 
              desc={t.features.cards[0].desc}
              delay={0}
            />
            <FeatureCard 
              icon={<Shield />} 
              title={t.features.cards[1].title} 
              desc={t.features.cards[1].desc}
              delay={0.1}
            />
            <FeatureCard 
              icon={<Trophy />} 
              title={t.features.cards[2].title} 
              desc={t.features.cards[2].desc}
              delay={0.2}
            />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          FUTURE EXPANSIONS - Coming Soon tracks
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="p-8 md:p-12 bg-purple-600/5 rounded-3xl md:rounded-[3rem] border border-purple-500/10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <span className="text-[10px] font-mono text-purple-500 uppercase tracking-widest">
                {t.expansion.tag}
              </span>
              <h3 className="text-3xl md:text-4xl font-black italic uppercase mt-4">
                {t.expansion.title_1} <span className="text-purple-500">{t.expansion.title_2}</span>
              </h3>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <ExpansionCard 
                icon={<Database />} 
                title={t.expansion.cards[0].title}
                desc={t.expansion.cards[0].desc}
                status="Q2 2026"
              />
              <ExpansionCard 
                icon={<LayoutIcon />} 
                title={t.expansion.cards[1].title}
                desc={t.expansion.cards[1].desc}
                status="Q3 2026"
              />
              <ExpansionCard 
                icon={<Code />} 
                title={t.expansion.cards[2].title}
                desc={t.expansion.cards[2].desc}
                status="Q4 2026"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          CTA SECTION - Final push
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="py-20 md:py-32 px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-6xl font-black italic uppercase leading-[0.9] mb-8">
            {t.cta.title_1} <span className="text-purple-500">{t.cta.title_2}</span>
          </h2>
          <p className="text-slate-500 font-mono text-xs uppercase tracking-widest mb-12 max-w-xl mx-auto">
            {t.cta.subtitle}
          </p>
          <Link 
            href="/auth/sign-up"
            className="inline-flex items-center gap-3 px-10 py-5 bg-purple-600 hover:bg-purple-500 text-white font-black uppercase italic tracking-widest rounded-2xl shadow-lg shadow-purple-500/30 transition-all"
          >
            <Terminal size={20} />
            {t.cta.button}
          </Link>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          FOOTER
      ═══════════════════════════════════════════════════════════════════ */}
      <footer className="border-t border-white/5 py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-xl font-black italic tracking-tighter">
            SPROUT<span className="text-purple-500">LY</span>
          </div>
          <div className="text-[10px] font-mono text-slate-600 uppercase tracking-widest">
            © 2026 Sproutly. Działalność Nierejestrowana.
          </div>
          <div className="flex gap-6">
            <Link href="/auth/sign-in" className="text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-white transition-colors">
              {t.nav.signIn}
            </Link>
            <Link href="/auth/sign-up" className="text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-white transition-colors">
              {t.nav.start}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// COMPONENTS
// ═══════════════════════════════════════════════════════════════════

function FeatureCard({ icon, title, desc, delay }: { icon: React.ReactNode; title: string; desc: string; delay: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      viewport={{ once: true }}
      className="group p-8 bg-black/50 border border-white/5 rounded-3xl hover:border-purple-500/30 transition-all duration-300"
    >
      <div className="text-purple-500 mb-6 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h5 className="text-lg font-black italic uppercase mb-3">{title}</h5>
      <p className="text-[10px] font-mono text-slate-500 uppercase tracking-wider leading-relaxed">{desc}</p>
    </motion.div>
  );
}

function ExpansionCard({ icon, title, desc, status }: { icon: React.ReactNode; title: string; desc: string; status: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group p-8 bg-black border border-white/5 rounded-3xl hover:border-purple-500/50 transition-all duration-300"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="text-purple-500 group-hover:scale-110 transition-transform">{icon}</div>
        <span className="text-[9px] font-mono text-slate-600 uppercase tracking-wider px-2 py-1 bg-white/5 rounded-full">
          {status}
        </span>
      </div>
      <h5 className="text-lg font-black italic uppercase mb-2">{title}</h5>
      <p className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">{desc}</p>
    </motion.div>
  );
}
