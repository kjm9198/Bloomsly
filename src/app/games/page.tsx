"use client";

import { useState } from "react";
import Link from "next/link";
import { UnifiedSidebar } from "@/components/layout/unified-sidebar";
import { 
  Gamepad2, 
  Brain, 
  Code2, 
  Puzzle, 
  Star, 
  Trophy, 
  Zap, 
  ChevronRight,
  Sparkles,
  Target,
  Play,
  Lock,
  Crown,
  Rocket,
} from "lucide-react";

// ============================================
// Game Hub Translations
// ============================================

type Locale = "en" | "vi" | "pl";

const TRANSLATIONS = {
  en: {
    title: "Games Arena",
    subtitle: "Learn coding through fun interactive games",
    selectGame: "Select a Game",
    codingPlayground: "Code Playground",
    codingPlaygroundDesc: "Navigate robots through mazes using Python code. Learn loops, conditions, and functions!",
    patternMaster: "Pattern Master",
    patternMasterDesc: "Build correct code patterns by dragging blocks. Master coding structures visually!",
    comingSoon: "Coming Soon",
    moreComing: "More games coming soon!",
    levels: "Levels",
    xpReward: "XP Reward",
    difficulty: "Difficulty",
    beginner: "Beginner",
    intermediate: "Intermediate",
    advanced: "Advanced",
    playNow: "Play Now",
    locked: "Unlock with Pro",
    yourProgress: "Your Progress",
    gamesPlayed: "Games Played",
    totalStars: "Total Stars",
    bestScore: "Best Score",
    achievements: "Achievements",
    featured: "Featured",
    newGame: "New!",
    popular: "Popular",
    conceptsLearned: "Concepts You'll Learn",
    loops: "Loops",
    conditions: "Conditions",
    functions: "Functions",
    variables: "Variables",
    patterns: "Patterns",
    logic: "Logic",
    startPlaying: "Start Playing",
    continueGame: "Continue",
    leaderboard: "Leaderboard",
    weeklyChallenge: "Weekly Challenge",
    challengeDesc: "Complete 5 games this week to earn bonus XP!",
    progress: "Progress",
  },
  vi: {
    title: "Đấu Trường Game",
    subtitle: "Học lập trình qua các trò chơi tương tác thú vị",
    selectGame: "Chọn Trò Chơi",
    codingPlayground: "Sân Chơi Lập Trình",
    codingPlaygroundDesc: "Điều khiển robot qua mê cung bằng code Python. Học vòng lặp, điều kiện và hàm!",
    patternMaster: "Bậc Thầy Mẫu",
    patternMasterDesc: "Xây dựng mẫu code đúng bằng cách kéo thả. Thành thạo cấu trúc code một cách trực quan!",
    comingSoon: "Sắp Ra Mắt",
    moreComing: "Thêm nhiều game sắp ra mắt!",
    levels: "Cấp Độ",
    xpReward: "Phần Thưởng XP",
    difficulty: "Độ Khó",
    beginner: "Người Mới",
    intermediate: "Trung Bình",
    advanced: "Nâng Cao",
    playNow: "Chơi Ngay",
    locked: "Mở khóa với Pro",
    yourProgress: "Tiến Độ Của Bạn",
    gamesPlayed: "Game Đã Chơi",
    totalStars: "Tổng Sao",
    bestScore: "Điểm Cao Nhất",
    achievements: "Thành Tích",
    featured: "Nổi Bật",
    newGame: "Mới!",
    popular: "Phổ Biến",
    conceptsLearned: "Khái Niệm Sẽ Học",
    loops: "Vòng Lặp",
    conditions: "Điều Kiện",
    functions: "Hàm",
    variables: "Biến",
    patterns: "Mẫu",
    logic: "Logic",
    startPlaying: "Bắt Đầu Chơi",
    continueGame: "Tiếp Tục",
    leaderboard: "Bảng Xếp Hạng",
    weeklyChallenge: "Thử Thách Tuần",
    challengeDesc: "Hoàn thành 5 game tuần này để nhận XP bonus!",
    progress: "Tiến độ",
  },
  pl: {
    title: "Arena Gier",
    subtitle: "Ucz się programowania przez zabawne interaktywne gry",
    selectGame: "Wybierz Grę",
    codingPlayground: "Plac Zabaw z Kodem",
    codingPlaygroundDesc: "Nawiguj robotami przez labirynty używając kodu Python. Ucz się pętli, warunków i funkcji!",
    patternMaster: "Mistrz Wzorców",
    patternMasterDesc: "Buduj poprawne wzorce kodu przeciągając bloki. Opanuj struktury kodu wizualnie!",
    comingSoon: "Wkrótce",
    moreComing: "Więcej gier wkrótce!",
    levels: "Poziomy",
    xpReward: "Nagroda XP",
    difficulty: "Trudność",
    beginner: "Początkujący",
    intermediate: "Średni",
    advanced: "Zaawansowany",
    playNow: "Graj Teraz",
    locked: "Odblokuj z Pro",
    yourProgress: "Twój Postęp",
    gamesPlayed: "Rozegrane Gry",
    totalStars: "Wszystkie Gwiazdki",
    bestScore: "Najlepszy Wynik",
    achievements: "Osiągnięcia",
    featured: "Wyróżnione",
    newGame: "Nowe!",
    popular: "Popularne",
    conceptsLearned: "Pojęcia do Nauki",
    loops: "Pętle",
    conditions: "Warunki",
    functions: "Funkcje",
    variables: "Zmienne",
    patterns: "Wzorce",
    logic: "Logika",
    startPlaying: "Zacznij Grać",
    continueGame: "Kontynuuj",
    leaderboard: "Ranking",
    weeklyChallenge: "Wyzwanie Tygodnia",
    challengeDesc: "Ukończ 5 gier w tym tygodniu, aby zdobyć bonusowe XP!",
    progress: "Postęp",
  },
};

// ============================================
// Game Data
// ============================================

const GAMES = [
  {
    id: "code-playground",
    icon: Code2,
    gradient: "from-emerald-500 to-cyan-500",
    bgGradient: "from-emerald-500/20 to-cyan-500/20",
    titleKey: "codingPlayground" as const,
    descKey: "codingPlaygroundDesc" as const,
    href: "/classes/game-demo",
    levels: 12,
    xpReward: 500,
    difficulty: "beginner" as const,
    badge: "popular" as const,
    concepts: ["loops", "conditions", "functions"] as const,
    available: true,
  },
  {
    id: "pattern-master",
    icon: Puzzle,
    gradient: "from-purple-500 to-pink-500",
    bgGradient: "from-purple-500/20 to-pink-500/20",
    titleKey: "patternMaster" as const,
    descKey: "patternMasterDesc" as const,
    href: "/classes/pattern-game",
    levels: 10,
    xpReward: 450,
    difficulty: "beginner" as const,
    badge: "newGame" as const,
    concepts: ["patterns", "variables", "logic"] as const,
    available: true,
  },
];

// ============================================
// Main Component
// ============================================

export default function GamesPage() {
  const [language] = useState<Locale>("en");
  const t = TRANSLATIONS[language];

  // Mock user progress (would come from database)
  const userProgress = {
    gamesPlayed: 24,
    totalStars: 45,
    bestScore: 2450,
    weeklyProgress: 3,
    weeklyGoal: 5,
  };

  return (
    <div className="flex h-screen bg-background">
      <UnifiedSidebar />
      <div className="flex-1 overflow-y-auto min-h-screen bg-linear-to-br from-slate-950 via-purple-950/30 to-slate-950">
        {/* Hero Section */}
        <div className="relative overflow-hidden">
          {/* Background Effects */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl" />
          </div>

          <div className="relative px-4 py-12 md:px-8 md:py-16">
            <div className="max-w-6xl mx-auto">
              {/* Title */}
              <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10 mb-6">
                  <Gamepad2 className="w-5 h-5 text-purple-400" />
                  <span className="text-sm text-purple-400 font-medium">{t.selectGame}</span>
                </div>
                <h1 className="text-4xl md:text-6xl font-black text-white mb-4">
                  {t.title}
                </h1>
                <p className="text-lg text-slate-400 max-w-2xl mx-auto">
                  {t.subtitle}
                </p>
              </div>

              {/* Stats Bar */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                      <Gamepad2 className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-white">{userProgress.gamesPlayed}</p>
                      <p className="text-xs text-slate-500">{t.gamesPlayed}</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
                      <Star className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-white">{userProgress.totalStars}</p>
                      <p className="text-xs text-slate-500">{t.totalStars}</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center">
                      <Trophy className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-white">{userProgress.bestScore}</p>
                      <p className="text-xs text-slate-500">{t.bestScore}</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 to-red-500 flex items-center justify-center">
                      <Zap className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-white">Level 8</p>
                      <p className="text-xs text-slate-500">{t.achievements}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Weekly Challenge Banner */}
              <div className="mb-12 bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-3xl p-6 border border-purple-500/30 backdrop-blur-xl">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                      <Target className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">{t.weeklyChallenge}</h3>
                      <p className="text-sm text-slate-400">{t.challengeDesc}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-sm text-slate-400">{t.progress}</p>
                      <p className="text-2xl font-bold text-white">
                        {userProgress.weeklyProgress}/{userProgress.weeklyGoal}
                      </p>
                    </div>
                    <div className="w-32 h-3 bg-white/10 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                        style={{ width: `${(userProgress.weeklyProgress / userProgress.weeklyGoal) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Games Grid */}
              <div className="grid md:grid-cols-2 gap-6">
                {GAMES.map((game) => (
                  <Link 
                    key={game.id}
                    href={game.href}
                    className="group relative bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 overflow-hidden hover:border-white/20 transition-all hover:scale-[1.02] hover:shadow-2xl"
                  >
                    {/* Badge */}
                    {game.badge && (
                      <div className="absolute top-4 right-4 z-10">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                          game.badge === "newGame" 
                            ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white" 
                            : "bg-gradient-to-r from-emerald-500 to-cyan-500 text-white"
                        }`}>
                          {game.badge === "newGame" ? t.newGame : t.popular}
                        </span>
                      </div>
                    )}

                    {/* Header Background */}
                    <div className={`h-32 bg-gradient-to-br ${game.bgGradient} relative overflow-hidden`}>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <game.icon className="w-20 h-20 text-white/20" />
                      </div>
                      {/* Animated particles */}
                      <div className="absolute top-4 left-4">
                        <Sparkles className="w-6 h-6 text-white/40 animate-pulse" />
                      </div>
                      <div className="absolute bottom-4 right-8">
                        <Star className="w-5 h-5 text-white/30 animate-pulse" style={{ animationDelay: "0.5s" }} />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <div className="flex items-start gap-4 mb-4">
                        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${game.gradient} flex items-center justify-center shrink-0 shadow-lg`}>
                          <game.icon className="w-7 h-7 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-white mb-1">
                            {t[game.titleKey]}
                          </h3>
                          <p className="text-sm text-slate-400 line-clamp-2">
                            {t[game.descKey]}
                          </p>
                        </div>
                      </div>

                      {/* Concepts Tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {game.concepts.map((concept) => (
                          <span 
                            key={concept}
                            className="px-2 py-1 bg-white/5 rounded-lg text-xs text-slate-400 border border-white/10"
                          >
                            {t[concept]}
                          </span>
                        ))}
                      </div>

                      {/* Stats */}
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-4">
                          <span className="flex items-center gap-1 text-slate-400">
                            <Rocket className="w-4 h-4" />
                            {game.levels} {t.levels}
                          </span>
                          <span className="flex items-center gap-1 text-amber-400">
                            <Zap className="w-4 h-4" />
                            {game.xpReward} XP
                          </span>
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          game.difficulty === "beginner" 
                            ? "bg-emerald-500/20 text-emerald-400"
                            : game.difficulty === "intermediate"
                            ? "bg-amber-500/20 text-amber-400"
                            : "bg-rose-500/20 text-rose-400"
                        }`}>
                          {t[game.difficulty]}
                        </span>
                      </div>

                      {/* Play Button */}
                      <div className={`mt-6 py-3 rounded-xl font-bold text-white bg-gradient-to-r ${game.gradient} flex items-center justify-center gap-2 group-hover:shadow-lg transition-all`}>
                        {game.available ? (
                          <>
                            <Play className="w-5 h-5" />
                            {t.playNow}
                          </>
                        ) : (
                          <>
                            <Lock className="w-5 h-5" />
                            {t.locked}
                          </>
                        )}
                        <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                ))}

                {/* Coming Soon Card */}
                <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 overflow-hidden opacity-60">
                  <div className="h-32 bg-gradient-to-br from-slate-700/30 to-slate-800/30 relative overflow-hidden flex items-center justify-center">
                    <Brain className="w-20 h-20 text-white/10" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-slate-600 to-slate-700 flex items-center justify-center shrink-0">
                        <Crown className="w-7 h-7 text-white/50" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-white/50 mb-1">
                          {t.comingSoon}
                        </h3>
                        <p className="text-sm text-slate-500">
                          {t.moreComing}
                        </p>
                      </div>
                    </div>
                    <div className="mt-6 py-3 rounded-xl font-bold text-white/50 bg-white/5 flex items-center justify-center gap-2 cursor-not-allowed">
                      <Lock className="w-5 h-5" />
                      {t.comingSoon}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
