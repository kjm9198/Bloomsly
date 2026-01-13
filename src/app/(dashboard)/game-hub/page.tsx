"use client";

import { CodePlaygroundGame } from "@/components/learning/code-playground-game";
import { CircuitMeshBackground } from "@/components/layout/circuit-mesh-background";
import { FloatingHUDHeader } from "@/components/layout/floating-hud-header";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip";
import { useState, useEffect, useCallback, useMemo } from "react";
import { ArrowLeft, Play, Lightbulb, Code, Target, BookOpen, ChevronRight, Sparkles, Trophy, Zap, Lock, Shield, Users, Settings2, UserPlus, X, Check, Award, Crown, Medal, Star, Sprout, Search, Puzzle, Monitor, Cog, Building2, GraduationCap, Wand2, Terminal, Eye, Flag, ChevronLeft } from "lucide-react";
import { useCurrentUser } from "@/hooks/use-current-user";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { Id } from "../../../../convex/_generated/dataModel";
import { useI18n } from "@/providers/i18n-provider";
import { Locale } from "@/lib/i18n";
import Link from "next/link";
import { type LucideIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// ============================================
// TITLE/RANK SYSTEM
// ============================================
interface Title {
  id: string;
  name: TranslatedText;
  minXP: number;
  IconComponent: LucideIcon;
  color: string;
  description: TranslatedText;
}

const TITLES: Title[] = [
  { id: "novice", name: { en: "Novice Coder", vi: "Lập Trình Viên Mới", pl: "Nowicjusz" }, minXP: 0, IconComponent: Sprout, color: "text-slate-400", description: { en: "Just starting your coding journey", vi: "Mới bắt đầu hành trình lập trình", pl: "Dopiero zaczynasz przygodę z kodem" } },
  { id: "apprentice", name: { en: "Code Apprentice", vi: "Học Viên Code", pl: "Uczeń Kodu" }, minXP: 100, IconComponent: BookOpen, color: "text-green-400", description: { en: "Learning the basics", vi: "Đang học những điều cơ bản", pl: "Uczysz się podstaw" } },
  { id: "explorer", name: { en: "Logic Explorer", vi: "Nhà Thám Hiểm Logic", pl: "Odkrywca Logiki" }, minXP: 300, IconComponent: Search, color: "text-blue-400", description: { en: "Exploring the world of code", vi: "Khám phá thế giới code", pl: "Odkrywasz świat kodu" } },
  { id: "solver", name: { en: "Problem Solver", vi: "Người Giải Quyết Vấn Đề", pl: "Rozwiązywacz Problemów" }, minXP: 600, IconComponent: Puzzle, color: "text-purple-400", description: { en: "You can tackle challenges!", vi: "Bạn có thể vượt qua thử thách!", pl: "Możesz pokonywać wyzwania!" } },
  { id: "developer", name: { en: "Junior Developer", vi: "Lập Trình Viên Junior", pl: "Młodszy Programista" }, minXP: 1000, IconComponent: Monitor, color: "text-cyan-400", description: { en: "Building real skills", vi: "Xây dựng kỹ năng thực sự", pl: "Budujesz prawdziwe umiejętności" } },
  { id: "engineer", name: { en: "Code Engineer", vi: "Kỹ Sư Code", pl: "Inżynier Kodu" }, minXP: 1500, IconComponent: Cog, color: "text-orange-400", description: { en: "Crafting elegant solutions", vi: "Tạo ra giải pháp tinh tế", pl: "Tworzysz eleganckie rozwiązania" } },
  { id: "architect", name: { en: "Logic Architect", vi: "Kiến Trúc Sư Logic", pl: "Architekt Logiki" }, minXP: 2500, IconComponent: Building2, color: "text-pink-400", description: { en: "Designing complex systems", vi: "Thiết kế hệ thống phức tạp", pl: "Projektujesz złożone systemy" } },
  { id: "master", name: { en: "Code Master", vi: "Bậc Thầy Code", pl: "Mistrz Kodu" }, minXP: 4000, IconComponent: GraduationCap, color: "text-amber-400", description: { en: "Mastery achieved!", vi: "Đã đạt đến sự thành thạo!", pl: "Osiągnąłeś mistrzostwo!" } },
  { id: "wizard", name: { en: "Code Wizard", vi: "Phù Thủy Code", pl: "Czarodziej Kodu" }, minXP: 6000, IconComponent: Wand2, color: "text-violet-400", description: { en: "Magic with every line", vi: "Ma thuật trong từng dòng code", pl: "Magia w każdej linijce" } },
  { id: "legend", name: { en: "Coding Legend", vi: "Huyền Thoại Lập Trình", pl: "Legenda Programowania" }, minXP: 10000, IconComponent: Crown, color: "text-yellow-400", description: { en: "A true programming legend!", vi: "Một huyền thoại lập trình thực sự!", pl: "Prawdziwa legenda programowania!" } },
];

function getCurrentTitle(xp: number): Title {
  let currentTitle = TITLES[0];
  for (const title of TITLES) {
    if (xp >= title.minXP) {
      currentTitle = title;
    }
  }
  return currentTitle;
}

function getNextTitle(xp: number): Title | null {
  for (const title of TITLES) {
    if (xp < title.minXP) {
      return title;
    }
  }
  return null;
}

// ============================================
// MULTILINGUAL TRANSLATIONS
// ============================================
type Language = Locale;

interface TranslatedText {
  en: string;
  pl: string;
  vi: string;
}

// UI Translations
const UI_TRANSLATIONS: Record<string, TranslatedText> = {
  // Headers & Titles
  codeAdventure: {
    en: "Code Adventure",
    pl: "Przygoda z Kodem",
    vi: "Phiêu Lưu Lập Trình"
  },
  learnProgramming: {
    en: "Learn programming through fun challenges!",
    pl: "Naucz się programować poprzez zabawne wyzwania!",
    vi: "Học lập trình qua các thử thách vui nhộn!"
  },
  levels: {
    en: "Levels",
    pl: "Poziomy",
    vi: "Cấp độ"
  },
  totalXP: {
    en: "Total XP",
    pl: "Łączne XP",
    vi: "Tổng XP"
  },
  stars: {
    en: "Stars",
    pl: "Gwiazdki",
    vi: "Sao"
  },
  allLevels: {
    en: "All Levels",
    pl: "Wszystkie Poziomy",
    vi: "Tất cả cấp độ"
  },
  locked: {
    en: "Locked",
    pl: "Zablokowane",
    vi: "Đã khóa"
  },
  
  // Unit names
  basicMovement: {
    en: "Basic Movement",
    pl: "Podstawowe Ruchy",
    vi: "Di Chuyển Cơ Bản"
  },
  patternRecognition: {
    en: "Pattern Recognition",
    pl: "Rozpoznawanie Wzorców",
    vi: "Nhận Diện Mẫu"
  },
  problemSolving: {
    en: "Problem Solving",
    pl: "Rozwiązywanie Problemów",
    vi: "Giải Quyết Vấn Đề"
  },
  advanced: {
    en: "Advanced",
    pl: "Zaawansowane",
    vi: "Nâng Cao"
  },
  
  // Unit subtitles
  learnToControl: {
    en: "Learn to control the robot",
    pl: "Naucz się sterować robotem",
    vi: "Học cách điều khiển robot"
  },
  spotPatterns: {
    en: "Spot repeating patterns",
    pl: "Znajdź powtarzające się wzorce",
    vi: "Tìm các mẫu lặp lại"
  },
  findBestPath: {
    en: "Find the best path",
    pl: "Znajdź najlepszą drogę",
    vi: "Tìm đường đi tốt nhất"
  },
  masterAllSkills: {
    en: "Master all skills",
    pl: "Opanuj wszystkie umiejętności",
    vi: "Thành thạo mọi kỹ năng"
  },
  
  // Buttons & Actions
  startLevel: {
    en: "Start Level",
    pl: "Rozpocznij Poziom",
    vi: "Bắt đầu"
  },
  runCode: {
    en: "Run Code",
    pl: "Uruchom Kod",
    vi: "Chạy Code"
  },
  reset: {
    en: "Reset",
    pl: "Resetuj",
    vi: "Đặt lại"
  },
  hint: {
    en: "Hint",
    pl: "Podpowiedź",
    vi: "Gợi ý"
  },
  back: {
    en: "Back",
    pl: "Wstecz",
    vi: "Quay lại"
  },
  next: {
    en: "Next",
    pl: "Dalej",
    vi: "Tiếp theo"
  },
  
  // Intro screen
  whyLearnThis: {
    en: "Why learn this?",
    pl: "Dlaczego warto się tego nauczyć?",
    vi: "Tại sao học điều này?"
  },
  howItWorks: {
    en: "How it works:",
    pl: "Jak to działa:",
    vi: "Cách hoạt động:"
  },
  example: {
    en: "Example:",
    pl: "Przykład:",
    vi: "Ví dụ:"
  },
  availableCommands: {
    en: "Available Commands:",
    pl: "Dostępne Polecenia:",
    vi: "Lệnh có sẵn:"
  },
  yourGoal: {
    en: "Your Goal:",
    pl: "Twój Cel:",
    vi: "Mục tiêu:"
  },
  xpReward: {
    en: "XP Reward",
    pl: "Nagroda XP",
    vi: "Phần thưởng XP"
  },
  
  // Achievements & Titles
  currentTitle: {
    en: "Current Title",
    pl: "Aktualny Tytuł",
    vi: "Danh hiệu hiện tại"
  },
  nextTitle: {
    en: "Next Title",
    pl: "Następny Tytuł",
    vi: "Danh hiệu tiếp theo"
  },
  xpToNextTitle: {
    en: "XP to next title",
    pl: "XP do następnego tytułu",
    vi: "XP đến danh hiệu tiếp theo"
  },
  perfectRun: {
    en: "Perfect Run!",
    pl: "Perfekcyjne Przejście!",
    vi: "Hoàn hảo!"
  },
  optimalSolution: {
    en: "Optimal Solution",
    pl: "Optymalne Rozwiązanie",
    vi: "Giải pháp Tối ưu"
  },
  bonusXP: {
    en: "Bonus XP",
    pl: "Bonus XP",
    vi: "XP Thưởng"
  },
  achievementUnlocked: {
    en: "Achievement Unlocked!",
    pl: "Osiągnięcie Odblokowane!",
    vi: "Đã mở thành tựu!"
  },
  optimalMoves: {
    en: "Optimal moves",
    pl: "Optymalne ruchy",
    vi: "Số bước tối ưu"
  },
  yourMoves: {
    en: "Your moves",
    pl: "Twoje ruchy",
    vi: "Số bước của bạn"
  },
  
  // Success/Failure messages
  levelComplete: {
    en: "Level Complete!",
    pl: "Poziom Ukończony!",
    vi: "Hoàn thành!"
  },
  tryAgain: {
    en: "Try Again",
    pl: "Spróbuj Ponownie",
    vi: "Thử lại"
  },
  greatJob: {
    en: "Great job!",
    pl: "Świetna robota!",
    vi: "Tuyệt vời!"
  },
  
  // Admin panel
  adminMode: {
    en: "Admin Mode",
    pl: "Tryb Administratora",
    vi: "Chế độ Quản trị"
  },
  allUnlocked: {
    en: "All levels unlocked",
    pl: "Wszystkie poziomy odblokowane",
    vi: "Tất cả cấp độ đã mở"
  },
  manageAccess: {
    en: "Manage User Access",
    pl: "Zarządzaj Dostępem",
    vi: "Quản lý Quyền truy cập"
  },
  userGameAccess: {
    en: "User Game Access",
    pl: "Dostęp do Gry",
    vi: "Quyền truy cập Game"
  },
  grantOrRevoke: {
    en: "Grant or revoke access to game units",
    pl: "Przyznaj lub odbierz dostęp do jednostek gry",
    vi: "Cấp hoặc thu hồi quyền truy cập"
  },
  searchUsers: {
    en: "Search users by name or email...",
    pl: "Szukaj użytkowników po nazwie lub emailu...",
    vi: "Tìm người dùng theo tên hoặc email..."
  },
  fullAccess: {
    en: "Full Access",
    pl: "Pełny Dostęp",
    vi: "Truy cập đầy đủ"
  },
  grantAll: {
    en: "Grant All",
    pl: "Przyznaj Wszystko",
    vi: "Cấp tất cả"
  },
  studentsShown: {
    en: "students shown",
    pl: "uczniów wyświetlonych",
    vi: "học sinh hiển thị"
  },
  
  // Access required
  accessRequired: {
    en: "Access Required",
    pl: "Wymagany Dostęp",
    vi: "Yêu cầu Quyền truy cập"
  },
  noAccessMessage: {
    en: "You don't have access to any levels yet. Please contact your teacher or administrator to get access to the coding games.",
    pl: "Nie masz jeszcze dostępu do żadnych poziomów. Skontaktuj się z nauczycielem lub administratorem, aby uzyskać dostęp do gier programistycznych.",
    vi: "Bạn chưa có quyền truy cập vào bất kỳ cấp độ nào. Vui lòng liên hệ giáo viên hoặc quản trị viên để được cấp quyền truy cập."
  },
  askTeacher: {
    en: "Ask your teacher to grant you access to specific units or all levels.",
    pl: "Poproś nauczyciela o dostęp do konkretnych jednostek lub wszystkich poziomów.",
    vi: "Hãy nhờ giáo viên cấp quyền truy cập cho bạn."
  },
  tip: {
    en: "Tip",
    pl: "Wskazówka",
    vi: "Mẹo"
  },
  comingSoon: {
    en: "Coming Soon",
    pl: "Wkrótce",
    vi: "Sắp ra mắt"
  },
  levelPreview: {
    en: "Level Preview",
    pl: "Podgląd Poziomu",
    vi: "Xem trước cấp độ"
  },
  autoPlaying: {
    en: "Auto-playing...",
    pl: "Autoodtwarzanie...",
    vi: "Tự động chạy..."
  },
  language: {
    en: "Language",
    pl: "Język",
    vi: "Ngôn ngữ"
  },
};

// Animated background component with floating particles
function AnimatedBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Gradient orbs - subtle and professional */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-teal-500/10 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '2s' }} />
      
      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}
      />
      
      {/* Floating particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${15 + Math.random() * 10}s`
            }}
          />
        ))}
      </div>
    </div>
  );
}

// Educational levels with CLEAR beginner-friendly instructions
const DEMO_LEVELS = [
  // UNIT 1: Basic Movement & Introduction to Loops
  {
    id: "level-1-1",
    icon: "fi-rr-rocket",
    title: {
      en: "First Steps",
      vi: "Bước Đầu Tiên",
      pl: "Pierwsze Kroki"
    },
    description: {
      en: "Learn how to make the robot move forward!",
      vi: "Học cách điều khiển robot di chuyển!",
      pl: "Naucz się jak poruszać robotem!"
    },
    // Intro explanation shown BEFORE playing
    intro: {
      concept: {
        en: "Commands & Loops",
        vi: "Lệnh & Vòng lặp",
        pl: "Polecenia i Pętle"
      },
      why: {
        en: "Computers follow instructions exactly as we write them. But writing the same thing over and over is boring! That's why programmers invented LOOPS - a way to repeat commands automatically.",
        vi: "Máy tính thực hiện chính xác những gì chúng ta viết. Nhưng viết đi viết lại thì chán lắm! Đó là lý do lập trình viên phát minh ra VÒNG LẶP - cách để lặp lại lệnh tự động.",
        pl: "Komputery wykonują instrukcje dokładnie tak, jak je napiszemy. Ale pisanie tego samego w kółko jest nudne! Dlatego programiści wymyślili PĘTLE - sposób na automatyczne powtarzanie poleceń."
      },
      howItWorks: [
        {
          en: "move_forward() - This command makes the robot take 1 step in the direction it's facing",
          vi: "move_forward() - Lệnh này làm robot tiến 1 bước theo hướng nó đang nhìn",
          pl: "move_forward() - To polecenie sprawia, że robot robi 1 krok w kierunku, w którym patrzy"
        },
        {
          en: "for i in range(5): - This is a LOOP. It means 'repeat the next line 5 times'",
          vi: "for i in range(5): - Đây là VÒNG LẶP. Nghĩa là 'lặp lại dòng tiếp theo 5 lần'",
          pl: "for i in range(5): - To jest PĘTLA. Oznacza 'powtórz następną linię 5 razy'"
        },
        {
          en: "The code UNDER the loop must have 4 spaces before it (this is called indentation)",
          vi: "Code BÊN DƯỚI vòng lặp phải có 4 dấu cách phía trước (gọi là thụt lề)",
          pl: "Kod POD pętlą musi mieć 4 spacje przed nim (to się nazywa wcięcie)"
        }
      ],
      example: {
        en: "for i in range(3):\n    move_forward()\n\n# This makes the robot move 3 times!",
        vi: "for i in range(3):\n    move_forward()\n\n# Lệnh này làm robot di chuyển 3 lần!",
        pl: "for i in range(3):\n    move_forward()\n\n# To sprawia, że robot rusza się 3 razy!"
      }
    },
    grid: {
      width: 6,
      height: 3,
      characterStart: { x: 0, y: 1 },
      characterDirection: "right" as const,
      goals: [{ x: 5, y: 1, type: "flag" }],
      obstacles: [],
      collectibles: [],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Make the robot reach the flag by moving 5 steps to the right. Use a loop to keep your code short!",
          vi: "Làm robot đến cờ bằng cách di chuyển 5 bước sang phải. Sử dụng vòng lặp để code ngắn gọn!",
          pl: "Spraw, aby robot dotarł do flagi, przesuwając się o 5 kroków w prawo. Użyj pętli!",
        },
        expectedPattern: "for.*range|move_forward",
        hints: [
          {
            en: "Tip: Type: for i in range(5):\n    Then on the next line (with 4 spaces): move_forward()",
            vi: "Tip: Gõ: for i in range(5):\n    Sau đó ở dòng tiếp (với 4 dấu cách): move_forward()",
            pl: "Tip: Wpisz: for i in range(5):\n    Potem w następnej linii (z 4 spacjami): move_forward()",
          },
        ],
        starterCode: "# Make the robot move 5 times\n# Write your loop here:\n\n",
      },
    ],
    solution: "for i in range(5):\n    move_forward()",
    availableCommands: ["move_forward()", "for i in range(n):"],
    successConditions: { reachGoal: true },
    xpReward: 50,
    optimalMoves: 5, // 5 forward moves
    theme: "forest" as const,
    characterSprite: "robot" as const,
  },
  {
    id: "level-1-2",
    icon: "fi-rr-refresh",
    title: {
      en: "Turn & Move",
      vi: "Quay & Di Chuyển",
      pl: "Obrót i Ruch"
    },
    description: {
      en: "Learn to change direction!",
      vi: "Học cách đổi hướng!",
      pl: "Naucz się zmieniać kierunek!"
    },
    intro: {
      concept: {
        en: "Turning & Direction",
        vi: "Quay & Hướng",
        pl: "Obracanie i Kierunek"
      },
      why: {
        en: "The robot can only move FORWARD - in the direction it's facing. To go a different way, we need to TURN it first!",
        vi: "Robot chỉ có thể di chuyển TIẾN - theo hướng nó đang nhìn. Để đi hướng khác, chúng ta cần QUAY nó trước!",
        pl: "Robot może się poruszać tylko DO PRZODU - w kierunku, w którym patrzy. Aby iść w inną stronę, musimy go najpierw OBRÓCIĆ!"
      },
      howItWorks: [
        {
          en: "turn_right() - Rotates the robot 90° to the right (clockwise)",
          vi: "turn_right() - Xoay robot 90° sang phải (theo chiều kim đồng hồ)",
          pl: "turn_right() - Obraca robota o 90° w prawo (zgodnie ze wskazówkami zegara)"
        },
        {
          en: "turn_left() - Rotates the robot 90° to the left (counter-clockwise)",
          vi: "turn_left() - Xoay robot 90° sang trái (ngược chiều kim đồng hồ)",
          pl: "turn_left() - Obraca robota o 90° w lewo (przeciwnie do wskazówek zegara)"
        },
        {
          en: "After turning, move_forward() will move in the NEW direction",
          vi: "Sau khi quay, move_forward() sẽ di chuyển theo hướng MỚI",
          pl: "Po obrocie, move_forward() przemieści się w NOWYM kierunku"
        },
        {
          en: "You can use multiple loops - one for each direction you need to go",
          vi: "Bạn có thể dùng nhiều vòng lặp - một cho mỗi hướng cần đi",
          pl: "Możesz użyć wielu pętli - jednej dla każdego kierunku"
        }
      ],
      example: {
        en: "# Go right 3 times, then turn and go down 2 times\nfor i in range(3):\n    move_forward()\nturn_right()\nfor i in range(2):\n    move_forward()",
        vi: "# Đi phải 3 lần, sau đó quay và đi xuống 2 lần\nfor i in range(3):\n    move_forward()\nturn_right()\nfor i in range(2):\n    move_forward()",
        pl: "# Idź w prawo 3 razy, potem skręć i idź w dół 2 razy\nfor i in range(3):\n    move_forward()\nturn_right()\nfor i in range(2):\n    move_forward()"
      }
    },
    grid: {
      width: 5,
      height: 5,
      characterStart: { x: 0, y: 0 },
      characterDirection: "right" as const,
      goals: [{ x: 4, y: 4, type: "flag" }],
      obstacles: [],
      collectibles: [
        { x: 4, y: 0, type: "coin" },
        { x: 4, y: 2, type: "coin" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Go to the bottom-right corner! First go RIGHT 4 times, then TURN to face down, then go FORWARD 4 times.",
          vi: "Đi đến góc dưới bên phải! Đầu tiên đi PHẢI 4 lần, sau đó QUAY xuống, rồi đi TIẾP 4 lần.",
          pl: "Idź do prawego dolnego rogu! Najpierw idź W PRAWO 4 razy, potem SKRĘĆ w dół, potem idź DO PRZODU 4 razy.",
        },
        expectedPattern: "for.*range|turn",
        hints: [
          {
            en: "Tip: Use two loops:\nfor i in range(4):\n    move_forward()\nturn_right()\nfor i in range(4):\n    move_forward()",
            vi: "Tip: Sử dụng hai vòng lặp:\nfor i in range(4):\n    move_forward()\nturn_right()\nfor i in range(4):\n    move_forward()",
            pl: "Tip: Użyj dwóch pętli:\nfor i in range(4):\n    move_forward()\nturn_right()\nfor i in range(4):\n    move_forward()"
          },
        ],
        starterCode: {
          en: "# Step 1: Go right 4 times\n\n# Step 2: Turn to face down\n\n# Step 3: Go down 4 times\n\n",
          vi: "# Bước 1: Đi phải 4 lần\n\n# Bước 2: Quay xuống\n\n# Bước 3: Đi xuống 4 lần\n\n",
          pl: "# Krok 1: Idź w prawo 4 razy\n\n# Krok 2: Skręć w dół\n\n# Krok 3: Idź w dół 4 razy\n\n"
        },
      },
    ],
    solution: "for i in range(4):\n    move_forward()\nturn_right()\nfor i in range(4):\n    move_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true },
    xpReward: 75,
    optimalMoves: 9, // 4 forward + 1 turn + 4 forward
    theme: "forest" as const,
    characterSprite: "robot" as const,
  },
  {
    id: "level-1-3",
    icon: "fi-rr-cube",
    title: { en: "First Obstacle", vi: "Vật Cản Đầu Tiên", pl: "Pierwsza Przeszkoda" },
    description: { en: "Navigate around walls!", vi: "Đi vòng qua tường!", pl: "Omijaj ściany!" },
    intro: {
      concept: { en: "Problem Solving", vi: "Giải Quyết Vấn Đề", pl: "Rozwiązywanie Problemów" },
      why: { en: "In real programming, we often face obstacles! We need to think ahead and plan our path before writing code.", vi: "Trong lập trình thực tế, chúng ta thường gặp vật cản! Chúng ta cần suy nghĩ trước và lên kế hoạch đường đi trước khi viết code.", pl: "W prawdziwym programowaniu często spotykamy przeszkody! Musimy myśleć z wyprzedzeniem i planować trasę przed pisaniem kodu." },
      howItWorks: [
        { en: "Walls block your path - you can't move through them!", vi: "Tường chặn đường đi - bạn không thể đi xuyên qua!", pl: "Ściany blokują drogę - nie możesz przez nie przejść!" },
        { en: "Plan your route BEFORE coding: count the steps in each direction", vi: "Lên kế hoạch đường đi TRƯỚC KHI viết code: đếm số bước theo mỗi hướng", pl: "Zaplanuj trasę PRZED kodowaniem: policz kroki w każdym kierunku" },
        { en: "turn_left() faces UP when you're going right", vi: "turn_left() quay LÊN khi bạn đang đi sang phải", pl: "turn_left() kieruje W GÓRĘ gdy idziesz w prawo" },
        { en: "turn_right() faces DOWN when you're going right", vi: "turn_right() quay XUỐNG khi bạn đang đi sang phải", pl: "turn_right() kieruje W DÓŁ gdy idziesz w prawo" },
      ],
      example: { en: "# To go around a wall on your right:\n# 1. Turn left (face up)\n# 2. Move past the wall\n# 3. Turn right (face original direction)\n# 4. Continue forward", vi: "# Để đi vòng qua tường bên phải:\n# 1. Quay trái (hướng lên)\n# 2. Đi qua tường\n# 3. Quay phải (về hướng ban đầu)\n# 4. Tiếp tục đi thẳng", pl: "# Aby ominąć ścianę po prawej:\n# 1. Skręć w lewo (twarzą do góry)\n# 2. Omiń ścianę\n# 3. Skręć w prawo (twarzą w pierwotnym kierunku)\n# 4. Kontynuuj do przodu" },
    },
    grid: {
      width: 6,
      height: 5,
      characterStart: { x: 0, y: 2 },
      characterDirection: "right" as const,
      goals: [{ x: 5, y: 2, type: "flag" }],
      obstacles: [
        { x: 3, y: 1, type: "wall" },
        { x: 3, y: 2, type: "wall" },
        { x: 3, y: 3, type: "wall" },
      ],
      collectibles: [
        { x: 3, y: 0, type: "star" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "There's a wall blocking your way! Go right 3 times, turn UP, go up 2 times to pass the wall, then continue to the flag.",
          vi: "Có tường chặn đường! Đi phải 3 lần, quay LÊN, đi lên 2 lần để qua tường, rồi tiếp tục đến cờ.",
          pl: "Ściana blokuje drogę! Idź w prawo 3 razy, skręć W GÓRĘ, idź w górę 2 razy, potem kontynuuj do flagi.",
        },
        expectedPattern: "for.*range|turn",
        hints: [
          {
            en: "Tip: Path: right 3 → turn_left() → up 2 → turn_right() → right 2 → turn_right() → down 2",
            vi: "Tip: Đường đi: phải 3 → turn_left() → lên 2 → turn_right() → phải 2 → turn_right() → xuống 2",
            pl: "Tip: Ścieżka: prawo 3 → turn_left() → góra 2 → turn_right() → prawo 2 → turn_right() → dół 2",
          },
        ],
        starterCode: { en: "# Go right until the wall\n\n# Turn up and go around\n\n# Continue to the flag\n\n", vi: "# Đi phải đến tường\n\n# Quay lên và đi vòng qua\n\n# Tiếp tục đến cờ\n\n", pl: "# Idź w prawo do ściany\n\n# Skręć w górę i omiń\n\n# Kontynuuj do flagi\n\n" },
      },
    ],
    solution: "for i in range(3):\n    move_forward()\nturn_left()\nfor i in range(2):\n    move_forward()\nturn_right()\nfor i in range(2):\n    move_forward()\nturn_right()\nfor i in range(2):\n    move_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true },
    xpReward: 100,
    optimalMoves: 13, // 3+turn+2+turn+2+turn+2 = 9 moves + 4 turns = 13 actions
    theme: "dungeon" as const,
    characterSprite: "robot" as const,
  },

  // UNIT 2: Pattern Recognition & Planning
  {
    id: "level-2-1",
    icon: "fi-rr-angle-90",
    title: { en: "The L-Shape", vi: "Hình Chữ L", pl: "Kształt L" },
    description: { en: "Make an L-shaped path!", vi: "Tạo đường đi hình chữ L!", pl: "Utwórz ścieżkę w kształcie L!" },
    intro: {
      concept: { en: "L-Shape Pattern", vi: "Mẫu Hình Chữ L", pl: "Wzór w Kształcie L" },
      why: { en: "Many paths in programming follow simple shapes. The L-shape is one of the most common - down then right, or right then down!", vi: "Nhiều đường đi trong lập trình theo các hình đơn giản. Hình chữ L là một trong những hình phổ biến nhất - xuống rồi phải, hoặc phải rồi xuống!", pl: "Wiele ścieżek w programowaniu to proste kształty. Kształt L jest jednym z najczęstszych - w dół, potem w prawo, lub w prawo, potem w dół!" },
      howItWorks: [
        { en: "An L-shape has two parts: a vertical line and a horizontal line", vi: "Hình chữ L có hai phần: một đường dọc và một đường ngang", pl: "Kształt L ma dwie części: linię pionową i poziomą" },
        { en: "Fire blocks are dangerous - avoid them!", vi: "Khối lửa nguy hiểm - tránh chúng!", pl: "Bloki ognia są niebezpieczne - unikaj ich!" },
        { en: "The safe path goes: DOWN first, then RIGHT", vi: "Đường đi an toàn: XUỐNG trước, sau đó PHẢI", pl: "Bezpieczna ścieżka: najpierw W DÓŁ, potem W PRAWO" },
        { en: "Use one loop for down, turn, then another loop for right", vi: "Dùng một vòng lặp đi xuống, quay, rồi một vòng lặp khác đi phải", pl: "Użyj jednej pętli w dół, skręć, potem drugiej pętli w prawo" },
      ],
      example: { en: "# L-shape pattern:\nfor i in range(5):\n    move_forward()  # Go down 5\nturn_left()         # Turn to face right\nfor i in range(5):\n    move_forward()  # Go right 5", vi: "# Mẫu hình chữ L:\nfor i in range(5):\n    move_forward()  # Đi xuống 5\nturn_left()         # Quay để hướng phải\nfor i in range(5):\n    move_forward()  # Đi phải 5", pl: "# Wzór w kształcie L:\nfor i in range(5):\n    move_forward()  # Idź w dół 5\nturn_left()         # Skręć w prawo\nfor i in range(5):\n    move_forward()  # Idź w prawo 5" },
    },
    grid: {
      width: 6,
      height: 6,
      characterStart: { x: 0, y: 0 },
      characterDirection: "down" as const,
      goals: [{ x: 5, y: 5, type: "gem" }],
      obstacles: [
        { x: 1, y: 1, type: "fire" },
        { x: 2, y: 1, type: "fire" },
        { x: 3, y: 1, type: "fire" },
        { x: 4, y: 1, type: "fire" },
        { x: 5, y: 1, type: "fire" },
        { x: 5, y: 2, type: "fire" },
        { x: 5, y: 3, type: "fire" },
        { x: 5, y: 4, type: "fire" },
      ],
      collectibles: [
        { x: 0, y: 2, type: "coin" },
        { x: 0, y: 4, type: "coin" },
        { x: 2, y: 5, type: "coin" },
        { x: 4, y: 5, type: "coin" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Fire blocks the direct paths! Make an L-shape: Go DOWN 5 times, turn LEFT to face right, then go RIGHT 5 times.",
          vi: "Lửa chặn đường! Tạo hình chữ L: Đi XUỐNG 5 lần, quay TRÁI để quay sang phải, rồi đi PHẢI 5 lần.",
          pl: "Ogień blokuje drogę! Zrób kształt L: Idź W DÓŁ 5 razy, skręć W LEWO, potem idź W PRAWO 5 razy.",
        },
        expectedPattern: "for.*range",
        hints: [
          {
            en: "Tip: Two loops with a turn between them!",
            vi: "Tip: Hai vòng lặp với một lần quay giữa chúng!",
            pl: "Tip: Dwie pętle z obrotem między nimi!",
          },
        ],
        starterCode: { en: "# Go down 5 times\n\n# Turn to face right\n\n# Go right 5 times\n\n", vi: "# Đi xuống 5 lần\n\n# Quay để hướng phải\n\n# Đi phải 5 lần\n\n", pl: "# Idź w dół 5 razy\n\n# Skręć w prawo\n\n# Idź w prawo 5 razy\n\n" },
      },
    ],
    solution: "for i in range(5):\n    move_forward()\nturn_left()\nfor i in range(5):\n    move_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true, collectAll: true },
    xpReward: 125,
    optimalMoves: 11, // 5 forward + 1 turn + 5 forward
    theme: "dungeon" as const,
    characterSprite: "robot" as const,
  },
  {
    id: "level-2-2",
    icon: "fi-rr-spinner",
    title: { en: "The Spiral", vi: "Đường Xoắn Ốc", pl: "Spirala" },
    description: { en: "Navigate a spiral maze!", vi: "Đi qua mê cung xoắn ốc!", pl: "Nawiguj przez labirynt spiralny!" },
    intro: {
      concept: { en: "Spiral Patterns", vi: "Mẫu Xoắn Ốc", pl: "Wzory Spiralne" },
      why: { en: "Spirals appear everywhere in nature and programming! The key is noticing that the numbers DECREASE as you go inward.", vi: "Hình xoắn ốc xuất hiện ở khắp nơi trong tự nhiên và lập trình! Chìa khóa là nhận ra rằng các số GIẢM khi đi vào trong.", pl: "Spirale pojawiają się wszędzie w naturze i programowaniu! Kluczem jest zauważenie, że liczby MALEJĄ gdy idziesz do środka." },
      howItWorks: [
        { en: "A spiral goes: right → down → left → up → right... (keeps turning the same way)", vi: "Đường xoắn đi: phải → xuống → trái → lên → phải... (tiếp tục quay cùng hướng)", pl: "Spirala idzie: prawo → dół → lewo → góra → prawo... (ciągle skręca w tę samą stronę)" },
        { en: "Each segment gets SHORTER as you go toward the center", vi: "Mỗi đoạn NGẮN hơn khi bạn đi về phía trung tâm", pl: "Każdy odcinek jest KRÓTSZY gdy idziesz do środka" },
        { en: "Pattern: 6 → 5 → 5 → 3 → 3 → 1 → 1 (see how it decreases?)", vi: "Mẫu: 6 → 5 → 5 → 3 → 3 → 1 → 1 (thấy nó giảm dần không?)", pl: "Wzór: 6 → 5 → 5 → 3 → 3 → 1 → 1 (widzisz jak maleje?)" },
        { en: "Always turn the same direction (right) at each corner", vi: "Luôn quay cùng hướng (phải) tại mỗi góc", pl: "Zawsze skręcaj w tę samą stronę (prawo) na każdym rogu" },
      ],
      example: { en: "# Spiral inward:\nfor i in range(6): move_forward()  # Right 6\nturn_right()\nfor i in range(5): move_forward()  # Down 5\nturn_right()\n# ... continue the pattern", vi: "# Xoắn vào trong:\nfor i in range(6): move_forward()  # Phải 6\nturn_right()\nfor i in range(5): move_forward()  # Xuống 5\nturn_right()\n# ... tiếp tục mẫu", pl: "# Spirala do środka:\nfor i in range(6): move_forward()  # Prawo 6\nturn_right()\nfor i in range(5): move_forward()  # Dół 5\nturn_right()\n# ... kontynuuj wzór" },
    },
    grid: {
      width: 7,
      height: 7,
      characterStart: { x: 0, y: 0 },
      characterDirection: "right" as const,
      goals: [{ x: 3, y: 3, type: "gem" }],
      obstacles: [
        { x: 0, y: 1, type: "wall" }, { x: 0, y: 2, type: "wall" }, { x: 0, y: 3, type: "wall" }, 
        { x: 0, y: 4, type: "wall" }, { x: 0, y: 5, type: "wall" }, { x: 0, y: 6, type: "wall" },
        { x: 1, y: 6, type: "wall" }, { x: 2, y: 6, type: "wall" }, { x: 3, y: 6, type: "wall" },
        { x: 4, y: 6, type: "wall" }, { x: 5, y: 6, type: "wall" }, { x: 6, y: 6, type: "wall" },
        { x: 6, y: 5, type: "wall" }, { x: 6, y: 4, type: "wall" }, { x: 6, y: 3, type: "wall" },
        { x: 6, y: 2, type: "wall" }, { x: 6, y: 1, type: "wall" },
        { x: 2, y: 1, type: "wall" }, { x: 2, y: 2, type: "wall" }, { x: 2, y: 3, type: "wall" }, { x: 2, y: 4, type: "wall" },
        { x: 3, y: 4, type: "wall" }, { x: 4, y: 4, type: "wall" },
        { x: 4, y: 3, type: "wall" }, { x: 4, y: 2, type: "wall" },
      ],
      collectibles: [
        { x: 3, y: 0, type: "star" },
        { x: 5, y: 0, type: "star" },
        { x: 5, y: 4, type: "star" },
        { x: 1, y: 4, type: "star" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Follow the spiral inward! Pattern: right 6, turn, down 5, turn, left 5, turn, up 3, turn, right 3, turn, down 1, turn, left 1",
          vi: "Đi theo đường xoắn! Mẫu: phải 6, quay, xuống 5, quay, trái 5, quay, lên 3, quay, phải 3, quay, xuống 1, quay, trái 1",
          pl: "Podążaj spiralą! Wzór: prawo 6, skręć, dół 5, skręć, lewo 5, skręć, góra 3, skręć, prawo 3, skręć, dół 1, skręć, lewo 1",
        },
        expectedPattern: "for.*range",
        hints: [
          {
            en: "Tip: After each loop, add turn_right(). The pattern is: 6, 5, 5, 3, 3, 1, 1",
            vi: "Tip: Sau mỗi vòng lặp, thêm turn_right(). Mẫu là: 6, 5, 5, 3, 3, 1, 1",
            pl: "Tip: Po każdej pętli dodaj turn_right(). Wzór: 6, 5, 5, 3, 3, 1, 1",
          },
        ],
        starterCode: { en: "# Follow the spiral: 6, 5, 5, 3, 3, 1, 1\n# Turn right after each segment\n\n", vi: "# Đi theo xoắn ốc: 6, 5, 5, 3, 3, 1, 1\n# Quay phải sau mỗi đoạn\n\n", pl: "# Podążaj spiralą: 6, 5, 5, 3, 3, 1, 1\n# Skręć w prawo po każdym odcinku\n\n" },
      },
    ],
    solution: "for i in range(6):\n    move_forward()\nturn_right()\nfor i in range(5):\n    move_forward()\nturn_right()\nfor i in range(5):\n    move_forward()\nturn_right()\nfor i in range(3):\n    move_forward()\nturn_right()\nfor i in range(3):\n    move_forward()\nturn_right()\nmove_forward()\nturn_right()\nmove_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true },
    xpReward: 175,
    optimalMoves: 30, // 6+5+5+3+3+1+1 moves + 6 turns = 24 + 6 = 30
    theme: "dungeon" as const,
    characterSprite: "robot" as const,
  },

  // UNIT 3: Problem Solving & Optimization
  {
    id: "level-3-1",
    icon: "fi-rr-running",
    title: { en: "The Shortcut", vi: "Đường Tắt", pl: "Skrót" },
    description: { en: "Find the best path!", vi: "Tìm đường đi tốt nhất!", pl: "Znajdź najlepszą drogę!" },
    intro: {
      concept: { en: "Path Optimization", vi: "Tối Ưu Hóa Đường Đi", pl: "Optymalizacja Ścieżki" },
      why: { en: "Good programmers don't just find A solution - they find the BEST solution! Sometimes there are multiple paths, and you need to choose wisely.", vi: "Lập trình viên giỏi không chỉ tìm MỘT giải pháp - họ tìm giải pháp TỐT NHẤT! Đôi khi có nhiều đường đi, và bạn cần chọn khôn ngoan.", pl: "Dobrzy programiści nie szukają tylko JAKIEGOŚ rozwiązania - szukają NAJLEPSZEGO! Czasem jest wiele ścieżek i musisz wybrać mądrze." },
      howItWorks: [
        { en: "Fire is blocking the middle path - you MUST go around", vi: "Lửa chặn đường giữa - bạn PHẢI đi vòng", pl: "Ogień blokuje środkową ścieżkę - MUSISZ iść dookoła" },
        { en: "You can go UP (through row 1) or DOWN (through row 5)", vi: "Bạn có thể đi LÊN (qua hàng 1) hoặc XUỐNG (qua hàng 5)", pl: "Możesz iść W GÓRĘ (przez rząd 1) lub W DÓŁ (przez rząd 5)" },
        { en: "The TOP path has 2 gems 💎 worth more points!", vi: "Đường TRÊN có 2 viên ngọc 💎 đáng nhiều điểm hơn!", pl: "GÓRNA ścieżka ma 2 klejnoty 💎 warte więcej punktów!" },
        { en: "Plan: right 2 → up 2 → right 3 → down 2 → right 1", vi: "Kế hoạch: phải 2 → lên 2 → phải 3 → xuống 2 → phải 1", pl: "Plan: prawo 2 → góra 2 → prawo 3 → dół 2 → prawo 1" },
      ],
      example: { en: "# Think before coding!\n# Top path collects gems\n# Bottom path is longer\n# Choose the top path for max points!", vi: "# Suy nghĩ trước khi viết code!\n# Đường trên thu thập ngọc\n# Đường dưới dài hơn\n# Chọn đường trên để được điểm cao nhất!", pl: "# Pomyśl przed kodowaniem!\n# Górna ścieżka zbiera klejnoty\n# Dolna ścieżka jest dłuższa\n# Wybierz górną dla max punktów!" },
    },
    grid: {
      width: 7,
      height: 7,
      characterStart: { x: 0, y: 3 },
      characterDirection: "right" as const,
      goals: [{ x: 6, y: 3, type: "flag" }],
      obstacles: [
        { x: 2, y: 0, type: "rock" },
        { x: 2, y: 1, type: "rock" },
        { x: 3, y: 3, type: "fire" },
        { x: 2, y: 5, type: "water" },
        { x: 2, y: 6, type: "water" },
        { x: 4, y: 5, type: "water" },
        { x: 4, y: 6, type: "water" },
      ],
      collectibles: [
        { x: 1, y: 1, type: "gem" },
        { x: 5, y: 1, type: "gem" },
        { x: 3, y: 5, type: "coin" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Fire blocks the middle! Go UP to collect gems: right 2, turn up, up 2, turn right, right 3, turn down, down 2, turn left, right 1",
          vi: "Lửa chặn giữa! Đi LÊN để lấy ngọc: phải 2, quay lên, lên 2, quay phải, phải 3, quay xuống, xuống 2, quay trái, phải 1",
          pl: "Ogień blokuje środek! Idź W GÓRĘ po klejnoty: prawo 2, skręć w górę, góra 2, skręć prawo, prawo 3, skręć dół, dół 2, skręć lewo, prawo 1",
        },
        expectedPattern: "for.*range",
        hints: [
          {
            en: "Tip: Take the top path: right 2, up 2, right 3, down 2, right 1",
            vi: "Tip: Đi đường trên: phải 2, lên 2, phải 3, xuống 2, phải 1",
            pl: "Tip: Idź górą: prawo 2, góra 2, prawo 3, dół 2, prawo 1",
          },
        ],
        starterCode: { en: "# Take the top path to get gems!\n# right 2 → up 2 → right 3 → down 2 → right 1\n\n", vi: "# Đi đường trên để lấy ngọc!\n# phải 2 → lên 2 → phải 3 → xuống 2 → phải 1\n\n", pl: "# Idź górną ścieżką po klejnoty!\n# prawo 2 → góra 2 → prawo 3 → dół 2 → prawo 1\n\n" },
      },
    ],
    solution: "for i in range(2):\n    move_forward()\nturn_left()\nfor i in range(2):\n    move_forward()\nturn_right()\nfor i in range(3):\n    move_forward()\nturn_right()\nfor i in range(2):\n    move_forward()\nturn_left()\nmove_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true },
    xpReward: 150,
    optimalMoves: 14, // 2+turn+2+turn+3+turn+2+turn+1 = 10 moves + 4 turns = 14
    theme: "forest" as const,
    characterSprite: "robot" as const,
  },
  {
    id: "level-3-2",
    icon: "fi-rr-puzzle-piece",
    title: { en: "The Zigzag", vi: "Đường Zigzag", pl: "Zygzak" },
    description: { en: "Master the zigzag pattern!", vi: "Thành thạo mẫu zigzag!", pl: "Opanuj wzór zygzaka!" },
    intro: {
      concept: { en: "Zigzag Patterns", vi: "Mẫu Zigzag", pl: "Wzory Zygzakowe" },
      why: { en: "Zigzags are everywhere - from mountain roads to circuit boards! The key is finding the REPEATING pattern.", vi: "Zigzag có ở khắp nơi - từ đường núi đến bảng mạch! Chìa khóa là tìm ra mẫu LẶP LẠI.", pl: "Zygzaki są wszędzie - od dróg górskich po płytki drukowane! Kluczem jest znalezienie POWTARZAJĄCEGO się wzoru." },
      howItWorks: [
        { en: "A zigzag alternates: down-right, up-right, down-right, up-right...", vi: "Zigzag xen kẽ: xuống-phải, lên-phải, xuống-phải, lên-phải...", pl: "Zygzak na przemian: dół-prawo, góra-prawo, dół-prawo, góra-prawo..." },
        { en: "Notice the PATTERN: go vertical, then horizontal, repeat", vi: "Chú ý MẪU: đi dọc, rồi ngang, lặp lại", pl: "Zauważ WZÓR: idź pionowo, potem poziomo, powtórz" },
        { en: "Each 'zig' or 'zag' is the same length (2 steps)", vi: "Mỗi 'zig' hoặc 'zag' có cùng độ dài (2 bước)", pl: "Każdy 'zig' lub 'zag' ma tę samą długość (2 kroki)" },
        { en: "The pattern: down 2, right 2, up 2, right 2, down 2, right 2...", vi: "Mẫu: xuống 2, phải 2, lên 2, phải 2, xuống 2, phải 2...", pl: "Wzór: dół 2, prawo 2, góra 2, prawo 2, dół 2, prawo 2..." },
      ],
      example: { en: "# Zigzag pattern repeats!\nturn_right()  # Face down\nfor i in range(2): move_forward()\nturn_left()   # Face right\nfor i in range(2): move_forward()\n# Repeat for each zig and zag", vi: "# Mẫu zigzag lặp lại!\nturn_right()  # Hướng xuống\nfor i in range(2): move_forward()\nturn_left()   # Hướng phải\nfor i in range(2): move_forward()\n# Lặp lại cho mỗi zig và zag", pl: "# Wzór zygzaka się powtarza!\nturn_right()  # Twarzą w dół\nfor i in range(2): move_forward()\nturn_left()   # Twarzą w prawo\nfor i in range(2): move_forward()\n# Powtórz dla każdego zig i zag" },
    },
    grid: {
      width: 8,
      height: 5,
      characterStart: { x: 0, y: 2 },
      characterDirection: "right" as const,
      goals: [{ x: 7, y: 2, type: "gem" }],
      obstacles: [
        { x: 1, y: 0, type: "wall" }, { x: 1, y: 1, type: "wall" }, { x: 1, y: 2, type: "wall" },
        { x: 3, y: 2, type: "wall" }, { x: 3, y: 3, type: "wall" }, { x: 3, y: 4, type: "wall" },
        { x: 5, y: 0, type: "wall" }, { x: 5, y: 1, type: "wall" }, { x: 5, y: 2, type: "wall" },
      ],
      collectibles: [
        { x: 2, y: 4, type: "star" },
        { x: 4, y: 0, type: "star" },
        { x: 6, y: 4, type: "star" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Navigate the zigzag! Pattern: down 2, right 2, up 4, right 2, down 4, right 2, up 2, right 1",
          vi: "Đi zigzag! Mẫu: xuống 2, phải 2, lên 4, phải 2, xuống 4, phải 2, lên 2, phải 1",
          pl: "Nawiguj zygzakiem! Wzór: dół 2, prawo 2, góra 4, prawo 2, dół 4, prawo 2, góra 2, prawo 1",
        },
        expectedPattern: "for.*range",
        hints: [
          {
            en: "Tip: Start by turning right (to face down), then follow the zigzag pattern",
            vi: "Tip: Bắt đầu bằng cách quay phải (để quay xuống), sau đó theo mẫu zigzag",
            pl: "Tip: Zacznij od skrętu w prawo (aby stanąć twarzą w dół), potem podążaj za wzorem zygzaka",
          },
        ],
        starterCode: { en: "# Zigzag through the maze!\n# down 2, right 2, up 4, right 2, down 4, right 2, up 2, right 1\n\n", vi: "# Zigzag qua mê cung!\n# xuống 2, phải 2, lên 4, phải 2, xuống 4, phải 2, lên 2, phải 1\n\n", pl: "# Zygzakiem przez labirynt!\n# dół 2, prawo 2, góra 4, prawo 2, dół 4, prawo 2, góra 2, prawo 1\n\n" },
      },
    ],
    solution: "turn_right()\nfor i in range(2):\n    move_forward()\nturn_left()\nfor i in range(2):\n    move_forward()\nturn_left()\nfor i in range(4):\n    move_forward()\nturn_right()\nfor i in range(2):\n    move_forward()\nturn_right()\nfor i in range(4):\n    move_forward()\nturn_left()\nfor i in range(2):\n    move_forward()\nturn_left()\nfor i in range(2):\n    move_forward()\nturn_right()\nmove_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true, collectAll: true },
    xpReward: 200,
    optimalMoves: 25, // turn+2+turn+2+turn+4+turn+2+turn+4+turn+2+turn+2+turn+1 = 17 moves + 8 turns = 25
    theme: "space" as const,
    characterSprite: "robot" as const,
  },

  // UNIT 4: Advanced Challenges
  {
    id: "level-4-1",
    icon: "fi-rr-trophy",
    title: { en: "The Gauntlet", vi: "Thử Thách Cuối", pl: "Rękawica" },
    description: { en: "The final challenge!", vi: "Thử thách cuối cùng!", pl: "Ostatnie wyzwanie!" },
    intro: {
      concept: { en: "Putting It All Together", vi: "Kết Hợp Tất Cả", pl: "Wszystko Razem" },
      why: { en: "This is your final test! You'll need everything you've learned: loops, turns, path planning, and pattern recognition.", vi: "Đây là bài kiểm tra cuối cùng! Bạn sẽ cần mọi thứ đã học: vòng lặp, quay, lập kế hoạch đường đi, và nhận dạng mẫu.", pl: "To twój ostatni test! Potrzebujesz wszystkiego, czego się nauczyłeś: pętli, skrętów, planowania ścieżki i rozpoznawania wzorów." },
      howItWorks: [
        { en: "Multiple obstacles block the middle path", vi: "Nhiều vật cản chặn đường giữa", pl: "Wiele przeszkód blokuje środkową ścieżkę" },
        { en: "Choose your path: TOP (row 2) has gems, BOTTOM (row 6) has stars", vi: "Chọn đường đi: TRÊN (hàng 2) có ngọc, DƯỚI (hàng 6) có sao", pl: "Wybierz ścieżkę: GÓRNA (rząd 2) ma klejnoty, DOLNA (rząd 6) ma gwiazdy" },
        { en: "Both paths work, but the top path is shorter!", vi: "Cả hai đường đều được, nhưng đường trên ngắn hơn!", pl: "Obie ścieżki działają, ale górna jest krótsza!" },
        { en: "TOP path: up 2 → right 8 → down 2", vi: "Đường TRÊN: lên 2 → phải 8 → xuống 2", pl: "GÓRNA ścieżka: góra 2 → prawo 8 → dół 2" },
      ],
      example: { en: "# Recommended: Take the top path!\nturn_left()  # Face up\nfor i in range(2): move_forward()\nturn_right()  # Face right\nfor i in range(8): move_forward()\nturn_right()  # Face down\nfor i in range(2): move_forward()", vi: "# Khuyên dùng: Đi đường trên!\nturn_left()  # Hướng lên\nfor i in range(2): move_forward()\nturn_right()  # Hướng phải\nfor i in range(8): move_forward()\nturn_right()  # Hướng xuống\nfor i in range(2): move_forward()", pl: "# Zalecane: Idź górną ścieżką!\nturn_left()  # Twarzą w górę\nfor i in range(2): move_forward()\nturn_right()  # Twarzą w prawo\nfor i in range(8): move_forward()\nturn_right()  # Twarzą w dół\nfor i in range(2): move_forward()" },
    },
    grid: {
      width: 9,
      height: 9,
      characterStart: { x: 0, y: 4 },
      characterDirection: "right" as const,
      goals: [{ x: 8, y: 4, type: "gem" }],
      obstacles: [
        { x: 2, y: 0, type: "fire" }, { x: 2, y: 1, type: "fire" },
        { x: 4, y: 0, type: "water" }, { x: 4, y: 1, type: "water" }, { x: 4, y: 2, type: "water" },
        { x: 6, y: 0, type: "fire" }, { x: 6, y: 1, type: "fire" },
        { x: 2, y: 3, type: "wall" }, { x: 2, y: 4, type: "wall" }, { x: 2, y: 5, type: "wall" },
        { x: 4, y: 4, type: "lava" },
        { x: 6, y: 3, type: "wall" }, { x: 6, y: 4, type: "wall" }, { x: 6, y: 5, type: "wall" },
        { x: 2, y: 7, type: "fire" }, { x: 2, y: 8, type: "fire" },
        { x: 4, y: 6, type: "water" }, { x: 4, y: 7, type: "water" }, { x: 4, y: 8, type: "water" },
        { x: 6, y: 7, type: "fire" }, { x: 6, y: 8, type: "fire" },
      ],
      collectibles: [
        { x: 1, y: 2, type: "gem" },
        { x: 3, y: 2, type: "gem" },
        { x: 5, y: 2, type: "gem" },
        { x: 7, y: 2, type: "gem" },
        { x: 1, y: 6, type: "star" },
        { x: 3, y: 6, type: "star" },
        { x: 5, y: 6, type: "star" },
        { x: 7, y: 6, type: "star" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Final challenge! Take the top path: turn_left (face up), up 2, turn_right (face right), right 8, turn_right (face down), down 2",
          vi: "Thử thách cuối! Đi đường trên: turn_left (quay lên), lên 2, turn_right (quay phải), phải 8, turn_right (quay xuống), xuống 2",
          pl: "Ostatnie wyzwanie! Górna ścieżka: turn_left (w górę), góra 2, turn_right (w prawo), prawo 8, turn_right (w dół), dół 2",
        },
        expectedPattern: "for.*range",
        hints: [
          {
            en: "Tip: Simple path: turn_left(), up 2, turn_right(), right 8, turn_right(), down 2",
            vi: "Tip: Đường đơn giản: turn_left(), lên 2, turn_right(), phải 8, turn_right(), xuống 2",
            pl: "Tip: Prosta ścieżka: turn_left(), góra 2, turn_right(), prawo 8, turn_right(), dół 2",
          },
        ],
        starterCode: { en: "# The Final Challenge!\n# Path: up 2, right 8, down 2\n\n", vi: "# Thử Thách Cuối Cùng!\n# Đường đi: lên 2, phải 8, xuống 2\n\n", pl: "# Ostatnie Wyzwanie!\n# Ścieżka: góra 2, prawo 8, dół 2\n\n" },
      },
    ],
    solution: "turn_left()\nfor i in range(2):\n    move_forward()\nturn_right()\nfor i in range(8):\n    move_forward()\nturn_right()\nfor i in range(2):\n    move_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true },
    xpReward: 300,
    optimalMoves: 15, // turn+2+turn+8+turn+2 = 12 moves + 3 turns = 15
    theme: "dungeon" as const,
    characterSprite: "robot" as const,
  },

  // ========================================
  // ADDITIONAL LEVELS - More challenges!
  // ========================================

  // UNIT 2 EXPANSION: Pattern Recognition - Level 5
  {
    id: "level-2-3",
    icon: "fi-rr-angle-double-small-right",
    title: { en: "Spiral Inward", vi: "Xoắn Ốc Vào Trong", pl: "Spirala do Środka" },
    description: { en: "Learn to move in a spiral pattern!", vi: "Học cách di chuyển theo mẫu xoắn ốc!", pl: "Naucz się poruszać po spirali!" },
    intro: {
      concept: { en: "Spiral Patterns", vi: "Mẫu Xoắn Ốc", pl: "Wzory Spiralne" },
      why: { en: "Spirals are everywhere in nature and programming! From snail shells to file system traversal, understanding spiral patterns helps you think in new ways.", vi: "Hình xoắn ốc có ở khắp nơi trong tự nhiên và lập trình! Từ vỏ ốc sên đến duyệt hệ thống tệp, hiểu mẫu xoắn ốc giúp bạn suy nghĩ theo cách mới.", pl: "Spirale są wszędzie w naturze i programowaniu! Od muszli ślimaków po przeszukiwanie systemu plików, zrozumienie wzorów spiralnych pomaga myśleć na nowe sposoby." },
      howItWorks: [
        { en: "A spiral gets smaller each time you complete a 'layer'", vi: "Hình xoắn ốc nhỏ dần sau mỗi 'lớp'", pl: "Spirala staje się mniejsza po każdej 'warstwie'" },
        { en: "Start by going right 4 steps, then down 3, left 3, up 2", vi: "Bắt đầu đi phải 4 bước, rồi xuống 3, trái 3, lên 2", pl: "Zacznij idąc w prawo 4 kroki, potem dół 3, lewo 3, góra 2" },
        { en: "Each side of the spiral is one step shorter than the last", vi: "Mỗi cạnh của xoắn ốc ngắn hơn cạnh trước một bước", pl: "Każdy bok spirali jest o jeden krok krótszy od poprzedniego" },
        { en: "Use loops with decreasing ranges to create the spiral", vi: "Dùng vòng lặp với phạm vi giảm dần để tạo xoắn ốc", pl: "Użyj pętli z malejącymi zakresami aby stworzyć spiralę" },
      ],
      example: { en: "# Spiral pattern\nfor i in range(4): move_forward()  # Right 4\nturn_right()\nfor i in range(3): move_forward()  # Down 3\nturn_right()\nfor i in range(3): move_forward()  # Left 3", vi: "# Mẫu xoắn ốc\nfor i in range(4): move_forward()  # Phải 4\nturn_right()\nfor i in range(3): move_forward()  # Xuống 3\nturn_right()\nfor i in range(3): move_forward()  # Trái 3", pl: "# Wzór spiralny\nfor i in range(4): move_forward()  # Prawo 4\nturn_right()\nfor i in range(3): move_forward()  # Dół 3\nturn_right()\nfor i in range(3): move_forward()  # Lewo 3" },
    },
    grid: {
      width: 6,
      height: 5,
      characterStart: { x: 0, y: 0 },
      characterDirection: "right" as const,
      goals: [{ x: 2, y: 2, type: "gem" }],
      obstacles: [],
      collectibles: [
        { x: 4, y: 0, type: "star" },
        { x: 4, y: 3, type: "star" },
        { x: 1, y: 3, type: "star" },
        { x: 1, y: 1, type: "star" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Create a clockwise spiral: right 4, down 3, left 3, up 2, right 2, down 1 to reach the gem!",
          vi: "Tạo xoắn ốc theo chiều kim đồng hồ: phải 4, xuống 3, trái 3, lên 2, phải 2, xuống 1!",
          pl: "Stwórz spiralę zgodną z ruchem wskazówek zegara: prawo 4, dół 3, lewo 3, góra 2, prawo 2, dół 1!",
        },
        expectedPattern: "for.*range",
        hints: [
          {
            en: "Tip: After each segment, turn_right() to change direction",
            vi: "Tip: Sau mỗi đoạn, turn_right() để đổi hướng",
            pl: "Tip: Po każdym segmencie użyj turn_right() aby zmienić kierunek",
          },
        ],
        starterCode: { en: "# Spiral inward: right 4, down 3, left 3, up 2, right 2, down 1\n\n", vi: "# Xoắn ốc vào trong: phải 4, xuống 3, trái 3, lên 2, phải 2, xuống 1\n\n", pl: "# Spirala do środka: prawo 4, dół 3, lewo 3, góra 2, prawo 2, dół 1\n\n" },
      },
    ],
    solution: "for i in range(4): move_forward()\nturn_right()\nfor i in range(3): move_forward()\nturn_right()\nfor i in range(3): move_forward()\nturn_right()\nfor i in range(2): move_forward()\nturn_right()\nfor i in range(2): move_forward()\nturn_right()\nmove_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true },
    xpReward: 120,
    optimalMoves: 21, // 4+3+3+2+2+1 moves + 6 turns = 15 + 6 = 21
    theme: "galaxy" as const,
    characterSprite: "robot" as const,
  },

  // UNIT 3 EXPANSION: Problem Solving - Level 7
  {
    id: "level-3-3",
    icon: "fi-rr-route",
    title: { en: "The Shortcut", vi: "Đường Tắt", pl: "Skrót" },
    description: { en: "Find the optimal path through obstacles!", vi: "Tìm đường đi tối ưu qua các vật cản!", pl: "Znajdź optymalną ścieżkę przez przeszkody!" },
    intro: {
      concept: { en: "Path Optimization", vi: "Tối Ưu Hóa Đường Đi", pl: "Optymalizacja Ścieżki" },
      why: { en: "Good programmers don't just find ANY solution - they find the BEST solution. This means using fewer steps, less code, or faster execution.", vi: "Lập trình viên giỏi không chỉ tìm BẤT KỲ giải pháp nào - họ tìm giải pháp TỐT NHẤT. Điều này có nghĩa là ít bước hơn, ít code hơn, hoặc thực thi nhanh hơn.", pl: "Dobrzy programiści nie szukają JAKIEGOKOLWIEK rozwiązania - szukają NAJLEPSZEGO. To oznacza mniej kroków, mniej kodu, lub szybsze wykonanie." },
      howItWorks: [
        { en: "There are multiple paths to the goal", vi: "Có nhiều đường đi đến mục tiêu", pl: "Jest wiele ścieżek do celu" },
        { en: "The obvious path has many obstacles", vi: "Đường đi rõ ràng có nhiều vật cản", pl: "Oczywista ścieżka ma wiele przeszkód" },
        { en: "Look for shortcuts that go around the obstacles", vi: "Tìm đường tắt đi vòng qua vật cản", pl: "Szukaj skrótów omijających przeszkody" },
        { en: "Sometimes going a bit longer saves you from complicated turns", vi: "Đôi khi đi xa hơn một chút giúp bạn tránh những khúc quanh phức tạp", pl: "Czasem dłuższa droga oszczędza skomplikowanych skrętów" },
      ],
      example: { en: "# Sometimes the 'longer' path is actually easier!\n# Direct: lots of turns\n# Shortcut: up 2, right 6, down 2", vi: "# Đôi khi đường 'dài hơn' thực ra dễ hơn!\n# Trực tiếp: nhiều khúc quanh\n# Đường tắt: lên 2, phải 6, xuống 2", pl: "# Czasem 'dłuższa' ścieżka jest łatwiejsza!\n# Prosto: dużo skrętów\n# Skrót: góra 2, prawo 6, dół 2" },
    },
    grid: {
      width: 8,
      height: 5,
      characterStart: { x: 0, y: 2 },
      characterDirection: "right" as const,
      goals: [{ x: 7, y: 2, type: "flag" }],
      obstacles: [
        { x: 2, y: 2, type: "wall" }, { x: 3, y: 2, type: "wall" }, { x: 4, y: 2, type: "wall" }, { x: 5, y: 2, type: "wall" },
        { x: 2, y: 1, type: "fire" }, { x: 2, y: 3, type: "fire" },
        { x: 5, y: 1, type: "water" }, { x: 5, y: 3, type: "water" },
      ],
      collectibles: [
        { x: 1, y: 0, type: "gem" },
        { x: 6, y: 0, type: "gem" },
        { x: 3, y: 4, type: "star" },
        { x: 4, y: 4, type: "star" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "The middle path is blocked! Go around: up 2, right 7, down 2 - or find your own shortcut!",
          vi: "Đường giữa bị chặn! Đi vòng: lên 2, phải 7, xuống 2 - hoặc tìm đường tắt!",
          pl: "Środkowa ścieżka jest zablokowana! Obejdź: góra 2, prawo 7, dół 2 - lub znajdź własny skrót!",
        },
        expectedPattern: "for.*range",
        hints: [
          {
            en: "Tip: The top path (row 0) is clear! Go up 2, right 7, down 2",
            vi: "Tip: Đường phía trên (hàng 0) trống! Lên 2, phải 7, xuống 2",
            pl: "Tip: Górna ścieżka (rząd 0) jest pusta! Góra 2, prawo 7, dół 2",
          },
        ],
        starterCode: { en: "# Find the best path around the obstacles!\n# Hint: up 2, right 7, down 2\n\n", vi: "# Tìm đường đi tốt nhất qua vật cản!\n# Gợi ý: lên 2, phải 7, xuống 2\n\n", pl: "# Znajdź najlepszą drogę wokół przeszkód!\n# Wskazówka: góra 2, prawo 7, dół 2\n\n" },
      },
    ],
    solution: "turn_left()\nfor i in range(2): move_forward()\nturn_right()\nfor i in range(7): move_forward()\nturn_right()\nfor i in range(2): move_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true },
    xpReward: 150,
    optimalMoves: 14, // turn+2+turn+7+turn+2 = 11 moves + 3 turns = 14
    theme: "forest" as const,
    characterSprite: "robot" as const,
  },

  // UNIT 4 EXPANSION: Advanced - Level 9
  {
    id: "level-4-2",
    icon: "fi-rr-gem",
    title: { en: "Diamond Collector", vi: "Người Thu Thập Kim Cương", pl: "Zbieracz Diamentów" },
    description: { en: "Collect all diamonds and reach the goal!", vi: "Thu thập tất cả kim cương và đến đích!", pl: "Zbierz wszystkie diamenty i dotarj do celu!" },
    intro: {
      concept: { en: "Multi-Objective Challenges", vi: "Thử Thách Đa Mục Tiêu", pl: "Wyzwania Wielocelowe" },
      why: { en: "Real programs often need to accomplish multiple goals at once. You need to plan a route that visits all required locations.", vi: "Các chương trình thực tế thường cần hoàn thành nhiều mục tiêu cùng lúc. Bạn cần lập kế hoạch đường đi qua tất cả vị trí cần thiết.", pl: "Prawdziwe programy często muszą osiągnąć wiele celów naraz. Musisz zaplanować trasę odwiedzającą wszystkie wymagane lokalizacje." },
      howItWorks: [
        { en: "You must collect ALL 4 diamonds before reaching the flag", vi: "Bạn phải thu thập TẤT CẢ 4 kim cương trước khi đến cờ", pl: "Musisz zebrać WSZYSTKIE 4 diamenty przed dotarciem do flagi" },
        { en: "The diamonds are at the corners of a square", vi: "Các kim cương ở các góc của hình vuông", pl: "Diamenty są w rogach kwadratu" },
        { en: "Plan your route to visit all 4 corners efficiently", vi: "Lập kế hoạch đi qua tất cả 4 góc hiệu quả", pl: "Zaplanuj trasę odwiedzającą wszystkie 4 rogi efektywnie" },
        { en: "The flag is in the center - end there after collecting all diamonds", vi: "Cờ ở trung tâm - kết thúc ở đó sau khi thu thập hết kim cương", pl: "Flaga jest w centrum - zakończ tam po zebraniu wszystkich diamentów" },
      ],
      example: { en: "# Visit all 4 corners then center\n# Corner 1 → Corner 2 → Corner 3 → Corner 4 → Center", vi: "# Đi qua tất cả 4 góc rồi về trung tâm\n# Góc 1 → Góc 2 → Góc 3 → Góc 4 → Trung tâm", pl: "# Odwiedź wszystkie 4 rogi, potem centrum\n# Róg 1 → Róg 2 → Róg 3 → Róg 4 → Centrum" },
    },
    grid: {
      width: 5,
      height: 5,
      characterStart: { x: 0, y: 0 },
      characterDirection: "right" as const,
      goals: [{ x: 2, y: 2, type: "flag" }],
      obstacles: [],
      collectibles: [
        { x: 4, y: 0, type: "gem" },
        { x: 4, y: 4, type: "gem" },
        { x: 0, y: 4, type: "gem" },
        { x: 2, y: 0, type: "star" },
        { x: 2, y: 4, type: "star" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Collect all gems! Route: start → right to (4,0) → down to (4,4) → left to (0,4) → up to center (2,2)",
          vi: "Thu thập tất cả đá quý! Lộ trình: bắt đầu → phải đến (4,0) → xuống (4,4) → trái (0,4) → lên trung tâm (2,2)",
          pl: "Zbierz wszystkie klejnoty! Trasa: start → prawo do (4,0) → dół do (4,4) → lewo do (0,4) → góra do centrum (2,2)",
        },
        expectedPattern: "for.*range",
        hints: [
          {
            en: "Tip: Right 4, down 4, left 4, up 2, right 2 - this visits all corners!",
            vi: "Tip: Phải 4, xuống 4, trái 4, lên 2, phải 2 - đi qua tất cả góc!",
            pl: "Tip: Prawo 4, dół 4, lewo 4, góra 2, prawo 2 - odwiedza wszystkie rogi!",
          },
        ],
        starterCode: { en: "# Collect all gems, then reach the center flag!\n# Right 4, Down 4, Left 4, Up 2, Right 2\n\n", vi: "# Thu thập tất cả đá quý, rồi đến cờ trung tâm!\n# Phải 4, Xuống 4, Trái 4, Lên 2, Phải 2\n\n", pl: "# Zbierz wszystkie klejnoty, potem dotarj do flagi!\n# Prawo 4, Dół 4, Lewo 4, Góra 2, Prawo 2\n\n" },
      },
    ],
    solution: "for i in range(4): move_forward()\nturn_right()\nfor i in range(4): move_forward()\nturn_right()\nfor i in range(4): move_forward()\nturn_right()\nfor i in range(2): move_forward()\nturn_right()\nfor i in range(2): move_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true, collectAll: true },
    xpReward: 250,
    optimalMoves: 20, // 4+turn+4+turn+4+turn+2+turn+2 = 16 moves + 4 turns = 20
    theme: "crystal" as const,
    characterSprite: "robot" as const,
  },

  // UNIT 4 EXPANSION: Advanced - Level 10
  {
    id: "level-4-3",
    icon: "fi-rr-crown",
    title: { en: "Master Challenge", vi: "Thử Thách Bậc Thầy", pl: "Wyzwanie Mistrzowskie" },
    description: { en: "The ultimate test of your coding skills!", vi: "Bài kiểm tra tối thượng về kỹ năng lập trình!", pl: "Ostateczny test twoich umiejętności programowania!" },
    intro: {
      concept: { en: "Everything Combined", vi: "Tất Cả Kết Hợp", pl: "Wszystko Połączone" },
      why: { en: "This is the master challenge! You'll need loops, precise turns, pattern recognition, and path optimization all in one solution.", vi: "Đây là thử thách bậc thầy! Bạn sẽ cần vòng lặp, quay chính xác, nhận dạng mẫu, và tối ưu đường đi trong một giải pháp.", pl: "To wyzwanie mistrzowskie! Potrzebujesz pętli, precyzyjnych skrętów, rozpoznawania wzorów i optymalizacji ścieżki w jednym rozwiązaniu." },
      howItWorks: [
        { en: "Navigate through a complex maze with obstacles", vi: "Điều hướng qua mê cung phức tạp với vật cản", pl: "Nawiguj przez złożony labirynt z przeszkodami" },
        { en: "Multiple collectibles are scattered throughout", vi: "Nhiều vật phẩm thu thập nằm rải rác khắp nơi", pl: "Wiele przedmiotów do zebrania jest rozrzuconych wszędzie" },
        { en: "You need to reach the goal at the end", vi: "Bạn cần đến đích ở cuối", pl: "Musisz dotrzeć do celu na końcu" },
        { en: "Use everything you've learned to succeed!", vi: "Sử dụng mọi thứ bạn đã học để thành công!", pl: "Użyj wszystkiego, czego się nauczyłeś, aby odnieść sukces!" },
      ],
      example: { en: "# Plan your route carefully!\n# Watch for patterns you can loop\n# Sometimes backing up and retrying is part of coding!", vi: "# Lập kế hoạch đường đi cẩn thận!\n# Tìm các mẫu có thể dùng vòng lặp\n# Đôi khi quay lại và thử lại là một phần của lập trình!", pl: "# Zaplanuj trasę starannie!\n# Szukaj wzorów do użycia w pętli\n# Czasem cofanie się i próbowanie ponownie to część programowania!" },
    },
    grid: {
      width: 7,
      height: 7,
      characterStart: { x: 0, y: 3 },
      characterDirection: "right" as const,
      goals: [{ x: 6, y: 3, type: "gem" }],
      obstacles: [
        { x: 1, y: 1, type: "wall" }, { x: 2, y: 1, type: "wall" },
        { x: 1, y: 5, type: "wall" }, { x: 2, y: 5, type: "wall" },
        { x: 3, y: 2, type: "fire" }, { x: 3, y: 3, type: "fire" }, { x: 3, y: 4, type: "fire" },
        { x: 4, y: 1, type: "water" }, { x: 5, y: 1, type: "water" },
        { x: 4, y: 5, type: "water" }, { x: 5, y: 5, type: "water" },
      ],
      collectibles: [
        { x: 1, y: 0, type: "star" },
        { x: 5, y: 0, type: "star" },
        { x: 1, y: 6, type: "star" },
        { x: 5, y: 6, type: "star" },
        { x: 3, y: 0, type: "gem" },
        { x: 3, y: 6, type: "gem" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Master Challenge! Navigate to the gem. The middle is blocked - go around using the top path: up 3, right 6, down 3",
          vi: "Thử thách Master! Đến viên ngọc. Giữa bị chặn - đi đường trên: lên 3, phải 6, xuống 3",
          pl: "Wyzwanie Mistrzowskie! Dotrzyj do klejnotu. Środek zablokowany - idź górą: góra 3, prawo 6, dół 3",
        },
        expectedPattern: "for.*range",
        hints: [
          {
            en: "Tip: Top path is safest: turn_left(), up 3, turn_right(), right 6, turn_right(), down 3",
            vi: "Tip: Đường trên an toàn nhất: turn_left(), lên 3, turn_right(), phải 6, turn_right(), xuống 3",
            pl: "Tip: Górna ścieżka jest najbezpieczniejsza: turn_left(), góra 3, turn_right(), prawo 6, turn_right(), dół 3",
          },
        ],
        starterCode: { en: "# The Master Challenge!\n# Navigate around obstacles to reach the goal\n# Try: up 3, right 6, down 3\n\n", vi: "# Thử Thách Bậc Thầy!\n# Điều hướng qua vật cản để đến đích\n# Thử: lên 3, phải 6, xuống 3\n\n", pl: "# Wyzwanie Mistrzowskie!\n# Nawiguj wokół przeszkód do celu\n# Spróbuj: góra 3, prawo 6, dół 3\n\n" },
      },
    ],
    solution: "turn_left()\nfor i in range(3): move_forward()\nturn_right()\nfor i in range(6): move_forward()\nturn_right()\nfor i in range(3): move_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true },
    xpReward: 400,
    optimalMoves: 15, // turn+3+turn+6+turn+3 = 12 moves + 3 turns = 15
    theme: "dungeon" as const,
    characterSprite: "robot" as const,
  },

  // ========================================
  // NEW LEVELS - EXPANDED CURRICULUM
  // ========================================

  // ===== BASIC MOVEMENT EXPANSION (Unit 1 - indices 12-16) =====
  {
    id: "level-1-4",
    icon: "fi-rr-baby-carriage",
    title: { en: "Baby Steps", vi: "Bước Đi Đầu Tiên", pl: "Pierwsze Kroki" },
    description: { en: "Your very first command - just move forward once!", vi: "Lệnh đầu tiên của bạn - chỉ cần di chuyển về phía trước một lần!", pl: "Twoje pierwsze polecenie - po prostu rusz się raz do przodu!" },
    intro: {
      concept: { en: "Single Commands", vi: "Lệnh Đơn", pl: "Pojedyncze Polecenia" },
      why: { en: "Before we can run, we must learn to walk! Every programmer starts with the simplest command possible.", vi: "Trước khi chạy, chúng ta phải học đi! Mọi lập trình viên đều bắt đầu với lệnh đơn giản nhất.", pl: "Zanim będziemy biegać, musimy nauczyć się chodzić! Każdy programista zaczyna od najprostszego polecenia." },
      howItWorks: [
        { en: "move_forward() - Makes the robot take ONE step forward", vi: "move_forward() - Robot đi MỘT bước về phía trước", pl: "move_forward() - Robot robi JEDEN krok do przodu" },
        { en: "The robot moves in the direction it's facing (the arrow shows the direction)", vi: "Robot di chuyển theo hướng nó đang hướng về (mũi tên chỉ hướng)", pl: "Robot porusza się w kierunku, w którym jest zwrócony (strzałka pokazuje kierunek)" },
        { en: "Press 'Run Code' to execute your command", vi: "Nhấn 'Chạy Code' để thực thi lệnh của bạn", pl: "Naciśnij 'Uruchom Kod' aby wykonać polecenie" },
        { en: "Watch the robot move to the flag!", vi: "Xem robot di chuyển đến cờ!", pl: "Patrz jak robot idzie do flagi!" },
      ],
      example: { en: "move_forward()\n\n# This single command moves the robot 1 step!", vi: "move_forward()\n\n# Lệnh đơn này di chuyển robot 1 bước!", pl: "move_forward()\n\n# To pojedyncze polecenie przesuwa robota o 1 krok!" },
    },
    grid: {
      width: 3,
      height: 1,
      characterStart: { x: 0, y: 0 },
      characterDirection: "right" as const,
      goals: [{ x: 1, y: 0, type: "flag" }],
      obstacles: [],
      collectibles: [],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Type move_forward() and press Run! The robot will move 1 step to reach the flag.",
          vi: "Gõ move_forward() và nhấn Chạy! Robot sẽ di chuyển 1 bước đến cờ.",
          pl: "Wpisz move_forward() i naciśnij Uruchom! Robot przesunie się o 1 krok do flagi.",
        },
        expectedPattern: "move_forward",
        hints: [
          {
            en: "Tip: Just type: move_forward()",
            vi: "Tip: Chỉ cần gõ: move_forward()",
            pl: "Tip: Po prostu wpisz: move_forward()",
          },
        ],
        starterCode: { en: "# Your first code! Type the command below:\n", vi: "# Code đầu tiên của bạn! Gõ lệnh bên dưới:\n", pl: "# Twój pierwszy kod! Wpisz polecenie poniżej:\n" },
      },
    ],
    solution: "move_forward()",
    availableCommands: ["move_forward()"],
    successConditions: { reachGoal: true },
    xpReward: 20,
    optimalMoves: 1, // just 1 move
    theme: "forest" as const,
    characterSprite: "robot" as const,
  },
  {
    id: "level-1-5",
    icon: "fi-rr-walking",
    title: { en: "Walking Straight", vi: "Đi Thẳng", pl: "Chodzenie Prosto" },
    description: { en: "Practice moving multiple times in a row!", vi: "Thực hành di chuyển nhiều lần liên tiếp!", pl: "Ćwicz poruszanie się wielokrotnie z rzędu!" },
    intro: {
      concept: { en: "Sequential Commands", vi: "Lệnh Tuần Tự", pl: "Polecenia Sekwencyjne" },
      why: { en: "You can write multiple commands! Each command runs one after another, from top to bottom.", vi: "Bạn có thể viết nhiều lệnh! Mỗi lệnh chạy lần lượt, từ trên xuống dưới.", pl: "Możesz pisać wiele poleceń! Każde polecenie wykonuje się jedno po drugim, od góry do dołu." },
      howItWorks: [
        { en: "Write commands on separate lines", vi: "Viết lệnh trên các dòng riêng biệt", pl: "Pisz polecenia w oddzielnych liniach" },
        { en: "The robot executes them in order: first line, then second line, etc.", vi: "Robot thực hiện theo thứ tự: dòng đầu tiên, rồi dòng thứ hai, v.v.", pl: "Robot wykonuje je po kolei: pierwsza linia, potem druga, itd." },
        { en: "Each move_forward() moves ONE step", vi: "Mỗi move_forward() di chuyển MỘT bước", pl: "Każde move_forward() to JEDEN krok" },
        { en: "Count the steps needed and write that many commands!", vi: "Đếm số bước cần thiết và viết đủ số lệnh!", pl: "Policz potrzebne kroki i napisz tyle poleceń!" },
      ],
      example: { en: "move_forward()\nmove_forward()\nmove_forward()\n\n# Three commands = three steps!", vi: "move_forward()\nmove_forward()\nmove_forward()\n\n# Ba lệnh = ba bước!", pl: "move_forward()\nmove_forward()\nmove_forward()\n\n# Trzy polecenia = trzy kroki!" },
    },
    grid: {
      width: 4,
      height: 1,
      characterStart: { x: 0, y: 0 },
      characterDirection: "right" as const,
      goals: [{ x: 3, y: 0, type: "flag" }],
      obstacles: [],
      collectibles: [{ x: 1, y: 0, type: "coin" }],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Write move_forward() THREE times to reach the flag! Put each command on its own line.",
          vi: "Viết move_forward() BA lần để đến cờ! Đặt mỗi lệnh trên một dòng riêng.",
          pl: "Napisz move_forward() TRZY razy, aby dotrzeć do flagi! Każde polecenie w osobnej linii.",
        },
        expectedPattern: "move_forward",
        hints: [
          {
            en: "Tip: Write move_forward() on line 1, then again on line 2, then again on line 3",
            vi: "Tip: Viết move_forward() ở dòng 1, sau đó lại ở dòng 2, rồi ở dòng 3",
            pl: "Tip: Napisz move_forward() w linii 1, potem znowu w linii 2, potem w linii 3",
          },
        ],
        starterCode: { en: "# Move 3 times - write the command 3 times:\n", vi: "# Di chuyển 3 lần - viết lệnh 3 lần:\n", pl: "# Rusz się 3 razy - napisz polecenie 3 razy:\n" },
      },
    ],
    solution: "move_forward()\nmove_forward()\nmove_forward()",
    availableCommands: ["move_forward()"],
    successConditions: { reachGoal: true },
    xpReward: 30,
    optimalMoves: 3, // 3 forward moves
    theme: "forest" as const,
    characterSprite: "robot" as const,
  },
  {
    id: "level-1-6",
    icon: "fi-rr-undo-alt",
    title: { en: "Your First Turn", vi: "Lượt Quay Đầu Tiên", pl: "Twój Pierwszy Skręt" },
    description: { en: "Learn to change direction!", vi: "Học cách đổi hướng!", pl: "Naucz się zmieniać kierunek!" },
    intro: {
      concept: { en: "Turning", vi: "Quay Hướng", pl: "Skręcanie" },
      why: { en: "The robot can only move FORWARD. To go sideways, we need to TURN first, then move!", vi: "Robot chỉ có thể di chuyển TIẾN. Để đi sang ngang, chúng ta cần QUAY trước, rồi mới di chuyển!", pl: "Robot może poruszać się tylko DO PRZODU. Aby iść na boki, musimy najpierw SKRĘCIĆ, potem ruszyć!" },
      howItWorks: [
        { en: "turn_right() - Rotates the robot 90° clockwise (like a clock hand)", vi: "turn_right() - Xoay robot 90° theo chiều kim đồng hồ", pl: "turn_right() - Obraca robota o 90° w prawo (jak wskazówka zegara)" },
        { en: "turn_left() - Rotates the robot 90° counter-clockwise", vi: "turn_left() - Xoay robot 90° ngược chiều kim đồng hồ", pl: "turn_left() - Obraca robota o 90° w lewo" },
        { en: "After turning, move_forward() goes in the NEW direction", vi: "Sau khi quay, move_forward() đi theo hướng MỚI", pl: "Po skręceniu, move_forward() idzie w NOWYM kierunku" },
        { en: "The robot starts facing RIGHT. Turn right = face DOWN", vi: "Robot bắt đầu hướng PHẢI. Quay phải = hướng XUỐNG", pl: "Robot zaczyna skierowany W PRAWO. Skręć w prawo = twarzą W DÓŁ" },
      ],
      example: { en: "turn_right()    # Now facing down\nmove_forward()  # Move down\n\n# Two commands: turn then move!", vi: "turn_right()    # Bây giờ hướng xuống\nmove_forward()  # Di chuyển xuống\n\n# Hai lệnh: quay rồi di chuyển!", pl: "turn_right()    # Teraz twarzą w dół\nmove_forward()  # Idź w dół\n\n# Dwa polecenia: skręć, potem idź!" },
    },
    grid: {
      width: 3,
      height: 3,
      characterStart: { x: 1, y: 0 },
      characterDirection: "right" as const,
      goals: [{ x: 1, y: 1, type: "flag" }],
      obstacles: [],
      collectibles: [],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "The flag is BELOW you! Turn right (to face down), then move forward once.",
          vi: "Cờ ở DƯỚI bạn! Quay phải (để quay xuống), sau đó di chuyển tiến một lần.",
          pl: "Flaga jest PONIŻEJ! Skręć w prawo (aby stanąć twarzą w dół), potem idź do przodu raz.",
        },
        expectedPattern: "turn.*move",
        hints: [
          {
            en: "Tip: First: turn_right() Then: move_forward()",
            vi: "Tip: Đầu tiên: turn_right() Sau đó: move_forward()",
            pl: "Tip: Najpierw: turn_right() Potem: move_forward()",
          },
        ],
        starterCode: { en: "# Turn to face down, then move:\n", vi: "# Quay xuống, rồi di chuyển:\n", pl: "# Skręć w dół, potem idź:\n" },
      },
    ],
    solution: "turn_right()\nmove_forward()",
    availableCommands: ["move_forward()", "turn_right()", "turn_left()"],
    successConditions: { reachGoal: true },
    xpReward: 35,
    optimalMoves: 2, // 1 turn + 1 move
    theme: "forest" as const,
    characterSprite: "robot" as const,
  },
  {
    id: "level-1-7",
    icon: "fi-rr-square",
    title: { en: "The Square Corner", vi: "Góc Vuông", pl: "Kwadratowy Róg" },
    description: { en: "Navigate an L-shaped path!", vi: "Đi theo đường hình chữ L!", pl: "Poruszaj się po ścieżce w kształcie L!" },
    intro: {
      concept: { en: "Combining Movement & Turns", vi: "Kết Hợp Di Chuyển & Quay", pl: "Łączenie Ruchu i Skrętów" },
      why: { en: "Real paths aren't always straight! Now you'll combine moving AND turning to navigate corners.", vi: "Đường đi thực tế không phải lúc nào cũng thẳng! Bây giờ bạn sẽ kết hợp di chuyển VÀ quay để đi qua các góc.", pl: "Prawdziwe ścieżki nie zawsze są proste! Teraz połączysz ruch I skręty, aby pokonywać zakręty." },
      howItWorks: [
        { en: "First, move right to reach the corner", vi: "Đầu tiên, di chuyển sang phải để đến góc", pl: "Najpierw idź w prawo do rogu" },
        { en: "Then, turn right to face downward", vi: "Sau đó, quay phải để hướng xuống", pl: "Potem skręć w prawo, aby stanąć twarzą w dół" },
        { en: "Finally, move down to reach the flag", vi: "Cuối cùng, di chuyển xuống để đến cờ", pl: "Na koniec idź w dół do flagi" },
        { en: "Think of it like walking through a hallway with a turn!", vi: "Hãy nghĩ như đang đi qua hành lang có khúc quanh!", pl: "Pomyśl o tym jak o chodzeniu przez korytarz ze skrętem!" },
      ],
      example: { en: "move_forward()  # Go right\nmove_forward()  # Go right again\nturn_right()    # Turn to face down\nmove_forward()  # Go down", vi: "move_forward()  # Đi phải\nmove_forward()  # Đi phải tiếp\nturn_right()    # Quay để hướng xuống\nmove_forward()  # Đi xuống", pl: "move_forward()  # Idź w prawo\nmove_forward()  # Znowu w prawo\nturn_right()    # Skręć w dół\nmove_forward()  # Idź w dół" },
    },
    grid: {
      width: 4,
      height: 3,
      characterStart: { x: 0, y: 0 },
      characterDirection: "right" as const,
      goals: [{ x: 2, y: 2, type: "flag" }],
      obstacles: [],
      collectibles: [{ x: 2, y: 0, type: "star" }],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Go RIGHT 2 steps, then TURN RIGHT, then go DOWN 2 steps to reach the flag!",
          vi: "Đi PHẢI 2 bước, sau đó QUAY PHẢI, rồi đi XUỐNG 2 bước để đến cờ!",
          pl: "Idź W PRAWO 2 kroki, potem SKRĘĆ W PRAWO, potem idź W DÓŁ 2 kroki do flagi!",
        },
        expectedPattern: "move_forward|turn_right",
        hints: [
          {
            en: "Tip: Write: move_forward() twice, then turn_right(), then move_forward() twice more",
            vi: "Tip: Viết: move_forward() hai lần, sau đó turn_right(), rồi move_forward() hai lần nữa",
            pl: "Tip: Napisz: move_forward() dwa razy, potem turn_right(), potem move_forward() jeszcze dwa razy",
          },
        ],
        starterCode: { en: "# Right 2, Turn, Down 2:\n", vi: "# Phải 2, Quay, Xuống 2:\n", pl: "# Prawo 2, Skręć, Dół 2:\n" },
      },
    ],
    solution: "move_forward()\nmove_forward()\nturn_right()\nmove_forward()\nmove_forward()",
    availableCommands: ["move_forward()", "turn_right()", "turn_left()"],
    successConditions: { reachGoal: true },
    xpReward: 40,
    optimalMoves: 5, // 2 forward + 1 turn + 2 forward
    theme: "forest" as const,
    characterSprite: "robot" as const,
  },
  {
    id: "level-1-8",
    icon: "fi-rr-arrows-repeat",
    title: { en: "Loop Introduction", vi: "Giới Thiệu Vòng Lặp", pl: "Wprowadzenie do Pętli" },
    description: { en: "Learn the magic of loops - repeat without retyping!", vi: "Học phép thuật của vòng lặp - lặp lại mà không cần gõ lại!", pl: "Poznaj magię pętli - powtarzaj bez przepisywania!" },
    intro: {
      concept: { en: "For Loops", vi: "Vòng Lặp For", pl: "Pętle For" },
      why: { en: "Writing the same command 10 times is boring! Loops let you repeat code automatically - a programmer's best friend!", vi: "Viết cùng một lệnh 10 lần thật nhàm chán! Vòng lặp cho phép bạn lặp lại code tự động - người bạn tốt nhất của lập trình viên!", pl: "Pisanie tego samego polecenia 10 razy jest nudne! Pętle pozwalają powtarzać kod automatycznie - najlepszy przyjaciel programisty!" },
      howItWorks: [
        { en: "for i in range(5): - Means 'repeat the next line 5 times'", vi: "for i in range(5): - Nghĩa là 'lặp lại dòng tiếp theo 5 lần'", pl: "for i in range(5): - Oznacza 'powtórz następną linię 5 razy'" },
        { en: "The indented code (4 spaces before it) is what gets repeated", vi: "Code thụt đầu dòng (4 dấu cách trước nó) là phần được lặp lại", pl: "Kod z wcięciem (4 spacje przed nim) jest tym, co się powtarza" },
        { en: "range(5) = repeat 5 times, range(3) = repeat 3 times", vi: "range(5) = lặp 5 lần, range(3) = lặp 3 lần", pl: "range(5) = powtórz 5 razy, range(3) = powtórz 3 razy" },
        { en: "This saves you from writing move_forward() many times!", vi: "Điều này giúp bạn không phải viết move_forward() nhiều lần!", pl: "To oszczędza ci pisania move_forward() wiele razy!" },
      ],
      example: { en: "for i in range(4):\n    move_forward()\n\n# This runs move_forward() 4 times!\n# Same as writing move_forward() 4 separate times!", vi: "for i in range(4):\n    move_forward()\n\n# Điều này chạy move_forward() 4 lần!\n# Giống như viết move_forward() 4 lần riêng biệt!", pl: "for i in range(4):\n    move_forward()\n\n# To uruchamia move_forward() 4 razy!\n# To samo co napisanie move_forward() 4 oddzielne razy!" },
    },
    grid: {
      width: 5,
      height: 1,
      characterStart: { x: 0, y: 0 },
      characterDirection: "right" as const,
      goals: [{ x: 4, y: 0, type: "flag" }],
      obstacles: [],
      collectibles: [{ x: 2, y: 0, type: "coin" }],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Use a loop to move 4 times! Type: for i in range(4): then press Enter and add 4 spaces before move_forward()",
          vi: "Dùng vòng lặp để di chuyển 4 lần! Gõ: for i in range(4): sau đó nhấn Enter và thêm 4 dấu cách trước move_forward()",
          pl: "Użyj pętli, aby ruszyć się 4 razy! Wpisz: for i in range(4): potem Enter i 4 spacje przed move_forward()",
        },
        expectedPattern: "for.*range.*4",
        hints: [
          {
            en: "Tip: for i in range(4):\n    move_forward()\n\nDon't forget the 4 spaces!",
            vi: "Tip: for i in range(4):\n    move_forward()\n\nĐừng quên 4 dấu cách!",
            pl: "Tip: for i in range(4):\n    move_forward()\n\nNie zapomnij o 4 spacjach!",
          },
        ],
        starterCode: { en: "# Use a loop to move 4 times:\n", vi: "# Dùng vòng lặp để di chuyển 4 lần:\n", pl: "# Użyj pętli, aby ruszyć się 4 razy:\n" },
      },
    ],
    solution: "for i in range(4):\n    move_forward()",
    availableCommands: ["move_forward()", "for i in range(n):"],
    successConditions: { reachGoal: true },
    xpReward: 50,
    optimalMoves: 4, // 4 forward moves
    theme: "forest" as const,
    characterSprite: "robot" as const,
  },

  // ===== PATTERN RECOGNITION EXPANSION (Unit 2 - indices 17-19) =====
  {
    id: "level-2-4",
    icon: "fi-rr-calculator",
    title: { en: "Count & Move", vi: "Đếm & Di Chuyển", pl: "Licz i Ruszaj" },
    description: { en: "Practice counting steps in different directions!", vi: "Thực hành đếm bước theo các hướng khác nhau!", pl: "Ćwicz liczenie kroków w różnych kierunkach!" },
    intro: {
      concept: { en: "Planning Ahead", vi: "Lập Kế Hoạch Trước", pl: "Planowanie z Wyprzedzeniem" },
      why: { en: "Good programmers plan before they code! Count the steps in each direction before writing your loops.", vi: "Lập trình viên giỏi lên kế hoạch trước khi viết code! Đếm số bước theo mỗi hướng trước khi viết vòng lặp.", pl: "Dobrzy programiści planują przed kodowaniem! Policz kroki w każdym kierunku przed pisaniem pętli." },
      howItWorks: [
        { en: "Look at the grid and count: How many steps right? How many down?", vi: "Nhìn vào lưới và đếm: Bao nhiêu bước sang phải? Bao nhiêu bước xuống?", pl: "Spójrz na siatkę i policz: Ile kroków w prawo? Ile w dół?" },
        { en: "Write a loop for each direction", vi: "Viết một vòng lặp cho mỗi hướng", pl: "Napisz pętlę dla każdego kierunku" },
        { en: "Remember to turn between directions!", vi: "Nhớ quay giữa các hướng!", pl: "Pamiętaj o skręcaniu między kierunkami!" },
        { en: "Tip: Count the squares between the robot and the goal", vi: "Mẹo: Đếm số ô giữa robot và mục tiêu", pl: "Wskazówka: Policz kwadraty między robotem a celem" },
      ],
      example: { en: "# Count: 3 right, then 2 down\nfor i in range(3):\n    move_forward()\nturn_right()\nfor i in range(2):\n    move_forward()", vi: "# Đếm: 3 phải, rồi 2 xuống\nfor i in range(3):\n    move_forward()\nturn_right()\nfor i in range(2):\n    move_forward()", pl: "# Policz: 3 w prawo, potem 2 w dół\nfor i in range(3):\n    move_forward()\nturn_right()\nfor i in range(2):\n    move_forward()" },
    },
    grid: {
      width: 6,
      height: 5,
      characterStart: { x: 0, y: 0 },
      characterDirection: "right" as const,
      goals: [{ x: 4, y: 3, type: "gem" }],
      obstacles: [],
      collectibles: [
        { x: 2, y: 0, type: "coin" },
        { x: 4, y: 0, type: "coin" },
        { x: 4, y: 1, type: "coin" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Count the steps: Go RIGHT 4 steps, then DOWN 3 steps. Use two loops!",
          vi: "Đếm các bước: Đi PHẢI 4 bước, sau đó XUỐNG 3 bước. Dùng hai vòng lặp!",
          pl: "Policz kroki: Idź W PRAWO 4 kroki, potem W DÓŁ 3 kroki. Użyj dwóch pętli!",
        },
        expectedPattern: "for.*range",
        hints: [
          {
            en: "Tip: First loop: for i in range(4): move_forward()\nThen: turn_right()\nSecond loop: for i in range(3): move_forward()",
            vi: "Tip: Vòng lặp 1: for i in range(4): move_forward()\nSau đó: turn_right()\nVòng lặp 2: for i in range(3): move_forward()",
            pl: "Tip: Pierwsza pętla: for i in range(4): move_forward()\nPotem: turn_right()\nDruga pętla: for i in range(3): move_forward()",
          },
        ],
        starterCode: { en: "# Count the steps: right 4, down 3\n", vi: "# Đếm các bước: phải 4, xuống 3\n", pl: "# Policz kroki: prawo 4, dół 3\n" },
      },
    ],
    solution: "for i in range(4):\n    move_forward()\nturn_right()\nfor i in range(3):\n    move_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true },
    xpReward: 80,
    optimalMoves: 8, // 4 forward + 1 turn + 3 forward
    theme: "space" as const,
    characterSprite: "robot" as const,
  },
  {
    id: "level-2-5",
    icon: "fi-rr-box",
    title: { en: "Box Pattern", vi: "Mẫu Hình Hộp", pl: "Wzór Pudełka" },
    description: { en: "Walk around a square!", vi: "Đi vòng quanh hình vuông!", pl: "Obejdź kwadrat!" },
    intro: {
      concept: { en: "Square Pattern", vi: "Mẫu Hình Vuông", pl: "Wzór Kwadratu" },
      why: { en: "A square has 4 equal sides and 4 turns. This pattern appears in many real programs!", vi: "Hình vuông có 4 cạnh bằng nhau và 4 lượt quay. Mẫu này xuất hiện trong nhiều chương trình thực tế!", pl: "Kwadrat ma 4 równe boki i 4 skręty. Ten wzór pojawia się w wielu prawdziwych programach!" },
      howItWorks: [
        { en: "Walk around a square: side → turn → side → turn → side → turn → side", vi: "Đi vòng quanh hình vuông: cạnh → quay → cạnh → quay → cạnh → quay → cạnh", pl: "Obejdź kwadrat: bok → skręć → bok → skręć → bok → skręć → bok" },
        { en: "Each side is 3 steps long", vi: "Mỗi cạnh dài 3 bước", pl: "Każdy bok ma 3 kroki" },
        { en: "Always turn in the same direction (right)", vi: "Luôn quay cùng hướng (phải)", pl: "Zawsze skręcaj w tę samą stronę (prawo)" },
        { en: "After 4 sides and 4 turns, you're back where you started!", vi: "Sau 4 cạnh và 4 lượt quay, bạn quay lại nơi xuất phát!", pl: "Po 4 bokach i 4 skrętach wracasz na start!" },
      ],
      example: { en: "# Walk one side then turn - repeat 4 times\nfor i in range(3):\n    move_forward()\nturn_right()\n# Repeat this 3 more times!", vi: "# Đi một cạnh rồi quay - lặp lại 4 lần\nfor i in range(3):\n    move_forward()\nturn_right()\n# Lặp lại điều này 3 lần nữa!", pl: "# Przejdź jeden bok, potem skręć - powtórz 4 razy\nfor i in range(3):\n    move_forward()\nturn_right()\n# Powtórz to jeszcze 3 razy!" },
    },
    grid: {
      width: 5,
      height: 5,
      characterStart: { x: 0, y: 0 },
      characterDirection: "right" as const,
      goals: [{ x: 0, y: 0, type: "flag" }],
      obstacles: [],
      collectibles: [
        { x: 3, y: 0, type: "star" },
        { x: 3, y: 3, type: "star" },
        { x: 0, y: 3, type: "star" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Walk in a complete square (3 steps per side) and return to start! Collect all stars along the way.",
          vi: "Đi thành một hình vuông hoàn chỉnh (3 bước mỗi cạnh) và quay về điểm xuất phát! Thu thập tất cả ngôi sao.",
          pl: "Przejdź cały kwadrat (3 kroki na stronę) i wróć na start! Zbierz wszystkie gwiazdy po drodze.",
        },
        expectedPattern: "for.*range",
        hints: [
          {
            en: "Tip: Repeat 4 times: go 3 steps, then turn right",
            vi: "Tip: Lặp lại 4 lần: đi 3 bước, rồi quay phải",
            pl: "Tip: Powtórz 4 razy: idź 3 kroki, potem skręć w prawo",
          },
        ],
        starterCode: { en: "# Walk a square: 4 sides, each 3 steps\n# After each side, turn right\n", vi: "# Đi hình vuông: 4 cạnh, mỗi cạnh 3 bước\n# Sau mỗi cạnh, quay phải\n", pl: "# Obejdź kwadrat: 4 boki, każdy 3 kroki\n# Po każdym boku skręć w prawo\n" },
      },
    ],
    solution: "for i in range(3):\n    move_forward()\nturn_right()\nfor i in range(3):\n    move_forward()\nturn_right()\nfor i in range(3):\n    move_forward()\nturn_right()\nfor i in range(3):\n    move_forward()",
    availableCommands: ["move_forward()", "turn_right()", "turn_left()", "for i in range(n):"],
    successConditions: { reachGoal: true, collectAll: true },
    xpReward: 100,
    optimalMoves: 15, // 3+turn+3+turn+3+turn+3 = 12 moves + 3 turns = 15
    theme: "space" as const,
    characterSprite: "robot" as const,
  },
  {
    id: "level-2-6",
    icon: "fi-rr-diagram-sankey",
    title: { en: "Staircase", vi: "Cầu Thang", pl: "Schody" },
    description: { en: "Climb the stairs step by step!", vi: "Leo cầu thang từng bước một!", pl: "Wchodź po schodach krok po kroku!" },
    intro: {
      concept: { en: "Staircase Pattern", vi: "Mẫu Cầu Thang", pl: "Wzór Schodów" },
      why: { en: "Stairs are a repeating pattern: go horizontal, then vertical, repeat! Finding patterns saves coding time.", vi: "Cầu thang là mẫu lặp lại: đi ngang, rồi dọc, lặp lại! Tìm ra mẫu tiết kiệm thời gian viết code.", pl: "Schody to powtarzający się wzór: idź poziomo, potem pionowo, powtórz! Znajdowanie wzorów oszczędza czas kodowania." },
      howItWorks: [
        { en: "Each 'stair' is: 1 step right + 1 step down", vi: "Mỗi 'bậc thang' là: 1 bước phải + 1 bước xuống", pl: "Każdy 'stopień' to: 1 krok w prawo + 1 krok w dół" },
        { en: "The pattern repeats for each stair", vi: "Mẫu lặp lại cho mỗi bậc thang", pl: "Wzór powtarza się dla każdego stopnia" },
        { en: "Notice how the same two moves repeat", vi: "Chú ý hai động tác giống nhau lặp lại", pl: "Zauważ jak te same dwa ruchy się powtarzają" },
        { en: "Count the stairs: right, down, right, down...", vi: "Đếm các bậc: phải, xuống, phải, xuống...", pl: "Policz stopnie: prawo, dół, prawo, dół..." },
      ],
      example: { en: "# One stair = right 1, turn, down 1\nmove_forward()  # Right\nturn_right()\nmove_forward()  # Down\nturn_left()     # Face right again", vi: "# Một bậc = phải 1, quay, xuống 1\nmove_forward()  # Phải\nturn_right()\nmove_forward()  # Xuống\nturn_left()     # Hướng phải lại", pl: "# Jeden stopień = prawo 1, skręć, dół 1\nmove_forward()  # Prawo\nturn_right()\nmove_forward()  # Dół\nturn_left()     # Znowu twarzą w prawo" },
    },
    grid: {
      width: 5,
      height: 5,
      characterStart: { x: 0, y: 0 },
      characterDirection: "right" as const,
      goals: [{ x: 4, y: 4, type: "flag" }],
      obstacles: [],
      collectibles: [
        { x: 1, y: 1, type: "coin" },
        { x: 2, y: 2, type: "coin" },
        { x: 3, y: 3, type: "coin" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Climb down the stairs! Pattern: right 1, down 1, right 1, down 1... Repeat until you reach the flag!",
          vi: "Leo xuống cầu thang! Mẫu: phải 1, xuống 1, phải 1, xuống 1... Lặp lại cho đến khi đến cờ!",
          pl: "Zejdź po schodach! Wzór: prawo 1, dół 1, prawo 1, dół 1... Powtarzaj aż dotrzesz do flagi!",
        },
        expectedPattern: "move_forward|turn",
        hints: [
          {
            en: "Tip: Pattern: move_forward(), turn_right(), move_forward(), turn_left() - repeat this 4 times!",
            vi: "Tip: Mẫu: move_forward(), turn_right(), move_forward(), turn_left() - lặp lại 4 lần!",
            pl: "Tip: Wzór: move_forward(), turn_right(), move_forward(), turn_left() - powtórz 4 razy!",
          },
        ],
        starterCode: { en: "# Staircase pattern: right, down, right, down...\n", vi: "# Mẫu cầu thang: phải, xuống, phải, xuống...\n", pl: "# Wzór schodów: prawo, dół, prawo, dół...\n" },
      },
    ],
    solution: "move_forward()\nturn_right()\nmove_forward()\nturn_left()\nmove_forward()\nturn_right()\nmove_forward()\nturn_left()\nmove_forward()\nturn_right()\nmove_forward()\nturn_left()\nmove_forward()\nturn_right()\nmove_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true },
    xpReward: 110,
    optimalMoves: 15, // 8 moves + 7 turns = 15 (staircase pattern)
    theme: "dungeon" as const,
    characterSprite: "robot" as const,
  },

  // ===== PROBLEM SOLVING EXPANSION (Unit 3 - indices 20-22) =====
  {
    id: "level-3-4",
    icon: "fi-rr-barricade",
    title: { en: "Obstacle Course", vi: "Đường Đua Vượt Chướng Ngại", pl: "Tor Przeszkód" },
    description: { en: "Navigate around multiple obstacles!", vi: "Đi vòng qua nhiều vật cản!", pl: "Nawiguj wokół wielu przeszkód!" },
    intro: {
      concept: { en: "Obstacle Avoidance", vi: "Tránh Vật Cản", pl: "Omijanie Przeszkód" },
      why: { en: "In real programming, we often face obstacles. Learning to navigate around them is key to solving problems!", vi: "Trong lập trình thực tế, chúng ta thường gặp vật cản. Học cách đi vòng qua chúng là chìa khóa để giải quyết vấn đề!", pl: "W prawdziwym programowaniu często spotykamy przeszkody. Nauka omijania ich jest kluczem do rozwiązywania problemów!" },
      howItWorks: [
        { en: "Rocks and walls block your path - plan around them!", vi: "Đá và tường chặn đường - lập kế hoạch đi vòng!", pl: "Skały i ściany blokują drogę - zaplanuj objazd!" },
        { en: "Look for gaps between obstacles", vi: "Tìm khoảng trống giữa các vật cản", pl: "Szukaj przerw między przeszkodami" },
        { en: "Sometimes the longer path is the only path", vi: "Đôi khi đường dài hơn là đường duy nhất", pl: "Czasem dłuższa droga jest jedyną drogą" },
        { en: "Plan your entire route before coding", vi: "Lập kế hoạch toàn bộ đường đi trước khi viết code", pl: "Zaplanuj całą trasę przed kodowaniem" },
      ],
      example: { en: "# When blocked, go around:\n# Instead of straight, go up + over + down\nturn_left()\nmove_forward()\nturn_right()\n# ... continue around", vi: "# Khi bị chặn, đi vòng:\n# Thay vì đi thẳng, đi lên + qua + xuống\nturn_left()\nmove_forward()\nturn_right()\n# ... tiếp tục vòng qua", pl: "# Gdy zablokowany, obejdź:\n# Zamiast prosto, idź góra + przez + dół\nturn_left()\nmove_forward()\nturn_right()\n# ... kontynuuj dookoła" },
    },
    grid: {
      width: 7,
      height: 5,
      characterStart: { x: 0, y: 2 },
      characterDirection: "right" as const,
      goals: [{ x: 6, y: 2, type: "flag" }],
      obstacles: [
        { x: 2, y: 1, type: "rock" },
        { x: 2, y: 2, type: "rock" },
        { x: 2, y: 3, type: "rock" },
        { x: 4, y: 0, type: "wall" },
        { x: 4, y: 1, type: "wall" },
        { x: 4, y: 2, type: "wall" },
      ],
      collectibles: [
        { x: 3, y: 4, type: "star" },
        { x: 5, y: 3, type: "star" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Two walls block your way! Go around the bottom: right 2, down 2, right 2, up 1, right 2",
          vi: "Hai bức tường chặn đường! Đi vòng phía dưới: phải 2, xuống 2, phải 2, lên 1, phải 2",
          pl: "Dwie ściany blokują drogę! Obejdź dołem: prawo 2, dół 2, prawo 2, góra 1, prawo 2",
        },
        expectedPattern: "for.*range|move_forward",
        hints: [
          {
            en: "Tip: Path: right 2, turn down, down 2, turn right, right 2, turn up, up 1, turn right, right 2",
            vi: "Tip: Đường: phải 2, quay xuống, xuống 2, quay phải, phải 2, quay lên, lên 1, quay phải, phải 2",
            pl: "Tip: Ścieżka: prawo 2, skręć dół, dół 2, skręć prawo, prawo 2, skręć góra, góra 1, skręć prawo, prawo 2",
          },
        ],
        starterCode: { en: "# Navigate around the obstacles!\n", vi: "# Đi vòng qua các vật cản!\n", pl: "# Nawiguj wokół przeszkód!\n" },
      },
    ],
    solution: "for i in range(2):\n    move_forward()\nturn_right()\nfor i in range(2):\n    move_forward()\nturn_left()\nfor i in range(2):\n    move_forward()\nturn_left()\nmove_forward()\nturn_right()\nfor i in range(2):\n    move_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true },
    xpReward: 130,
    optimalMoves: 12, // 2+turn+2+turn+2+turn+1+turn+2 = 9 moves + 4 turns = 13 (adjusted)
    theme: "dungeon" as const,
    characterSprite: "robot" as const,
  },
  {
    id: "level-3-5",
    icon: "fi-rr-diamond",
    title: { en: "Gem Hunter", vi: "Thợ Săn Ngọc", pl: "Łowca Klejnotów" },
    description: { en: "Plan a route to collect all gems!", vi: "Lập kế hoạch đường đi để thu thập tất cả ngọc!", pl: "Zaplanuj trasę, aby zebrać wszystkie klejnoty!" },
    intro: {
      concept: { en: "Multi-Goal Planning", vi: "Lập Kế Hoạch Đa Mục Tiêu", pl: "Planowanie Wielocelowe" },
      why: { en: "Real programs often have multiple objectives. You need to find a path that achieves ALL goals efficiently!", vi: "Các chương trình thực tế thường có nhiều mục tiêu. Bạn cần tìm đường đi đạt được TẤT CẢ mục tiêu một cách hiệu quả!", pl: "Prawdziwe programy często mają wiele celów. Musisz znaleźć ścieżkę, która osiąga WSZYSTKIE cele efektywnie!" },
      howItWorks: [
        { en: "You must collect ALL gems before reaching the flag", vi: "Bạn phải thu thập TẤT CẢ viên ngọc trước khi đến cờ", pl: "Musisz zebrać WSZYSTKIE klejnoty przed dotarciem do flagi" },
        { en: "Plan a route that visits each gem", vi: "Lập kế hoạch lộ trình ghé thăm mỗi viên ngọc", pl: "Zaplanuj trasę odwiedzającą każdy klejnot" },
        { en: "The order matters - some routes are shorter!", vi: "Thứ tự quan trọng - một số lộ trình ngắn hơn!", pl: "Kolejność ma znaczenie - niektóre trasy są krótsze!" },
        { en: "Visualize the path before writing code", vi: "Hình dung đường đi trước khi viết code", pl: "Zwizualizuj ścieżkę przed pisaniem kodu" },
      ],
      example: { en: "# Visit each gem in order:\n# Start → Gem 1 → Gem 2 → Gem 3 → Flag\n# Plan the most efficient route!", vi: "# Ghé thăm từng viên ngọc theo thứ tự:\n# Bắt đầu → Ngọc 1 → Ngọc 2 → Ngọc 3 → Cờ\n# Lập kế hoạch lộ trình hiệu quả nhất!", pl: "# Odwiedź każdy klejnot po kolei:\n# Start → Klejnot 1 → Klejnot 2 → Klejnot 3 → Flaga\n# Zaplanuj najbardziej efektywną trasę!" },
    },
    grid: {
      width: 6,
      height: 4,
      characterStart: { x: 0, y: 0 },
      characterDirection: "right" as const,
      goals: [{ x: 5, y: 3, type: "flag" }],
      obstacles: [],
      collectibles: [
        { x: 2, y: 0, type: "gem" },
        { x: 4, y: 0, type: "gem" },
        { x: 0, y: 3, type: "gem" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Collect all 3 gems then reach the flag! One route: right 2 (gem 1), right 2 (gem 2), back to start, down 3 (gem 3), right 5 (flag)",
          vi: "Thu thập cả 3 viên ngọc rồi đến cờ! Một lộ trình: phải 2 (ngọc 1), phải 2 (ngọc 2), quay lại, xuống 3 (ngọc 3), phải 5 (cờ)",
          pl: "Zbierz wszystkie 3 klejnoty i dotrzyj do flagi! Trasa: prawo 2 (klejnot 1), prawo 2 (klejnot 2), wróć, dół 3 (klejnot 3), prawo 5 (flaga)",
        },
        expectedPattern: "for.*range",
        hints: [
          {
            en: "Tip: Efficient route: right 4 (both top gems), down 3, left 4, collect gem, right 5 to flag",
            vi: "Tip: Lộ trình hiệu quả: phải 4 (cả hai ngọc trên), xuống 3, trái 4, lấy ngọc, phải 5 đến cờ",
            pl: "Tip: Efektywna trasa: prawo 4 (oba górne klejnoty), dół 3, lewo 4, zbierz klejnot, prawo 5 do flagi",
          },
        ],
        starterCode: { en: "# Collect all gems then reach the flag!\n", vi: "# Thu thập tất cả ngọc rồi đến cờ!\n", pl: "# Zbierz wszystkie klejnoty i dotrzyj do flagi!\n" },
      },
    ],
    solution: "for i in range(4):\n    move_forward()\nturn_right()\nfor i in range(3):\n    move_forward()\nturn_right()\nfor i in range(4):\n    move_forward()\nturn_right()\nturn_right()\nfor i in range(5):\n    move_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true, collectAll: true },
    xpReward: 150,
    optimalMoves: 17, // 4+turn+3+turn+4+turn+turn+5 = 16 moves + 4 turns = 20 (adjusted for actual solution)
    theme: "crystal" as const,
    characterSprite: "robot" as const,
  },
  {
    id: "level-3-6",
    icon: "fi-rr-flame",
    title: { en: "Water & Fire", vi: "Nước & Lửa", pl: "Woda i Ogień" },
    description: { en: "Navigate between dangers!", vi: "Đi giữa các nguy hiểm!", pl: "Nawiguj między niebezpieczeństwami!" },
    intro: {
      concept: { en: "Dangerous Terrain", vi: "Địa Hình Nguy Hiểm", pl: "Niebezpieczny Teren" },
      why: { en: "Sometimes you're caught between multiple dangers. Finding the safe path requires careful analysis!", vi: "Đôi khi bạn bị kẹt giữa nhiều nguy hiểm. Tìm đường an toàn đòi hỏi phân tích cẩn thận!", pl: "Czasem jesteś uwięziony między wieloma niebezpieczeństwami. Znalezienie bezpiecznej ścieżki wymaga starannej analizy!" },
      howItWorks: [
        { en: "Fire 🔥 and Water 💧 are both dangerous!", vi: "Lửa 🔥 và Nước 💧 đều nguy hiểm!", pl: "Ogień 🔥 i Woda 💧 są niebezpieczne!" },
        { en: "You must find the safe path between them", vi: "Bạn phải tìm đường an toàn giữa chúng", pl: "Musisz znaleźć bezpieczną ścieżkę między nimi" },
        { en: "The safe path is narrow - be precise!", vi: "Đường an toàn hẹp - hãy chính xác!", pl: "Bezpieczna ścieżka jest wąska - bądź precyzyjny!" },
        { en: "One wrong move and you fail", vi: "Một bước sai và bạn thất bại", pl: "Jeden zły ruch i przegrywasz" },
      ],
      example: { en: "# Navigate carefully!\n# Stay on safe tiles\n# Plan each move precisely", vi: "# Đi cẩn thận!\n# Ở trên ô an toàn\n# Lập kế hoạch mỗi bước chính xác", pl: "# Nawiguj ostrożnie!\n# Trzymaj się bezpiecznych pól\n# Zaplanuj każdy ruch precyzyjnie" },
    },
    grid: {
      width: 7,
      height: 5,
      characterStart: { x: 0, y: 2 },
      characterDirection: "right" as const,
      goals: [{ x: 6, y: 2, type: "flag" }],
      obstacles: [
        { x: 1, y: 0, type: "fire" }, { x: 2, y: 0, type: "fire" }, { x: 3, y: 0, type: "fire" },
        { x: 1, y: 1, type: "fire" }, { x: 3, y: 1, type: "fire" },
        { x: 1, y: 3, type: "water" }, { x: 3, y: 3, type: "water" },
        { x: 1, y: 4, type: "water" }, { x: 2, y: 4, type: "water" }, { x: 3, y: 4, type: "water" },
        { x: 4, y: 1, type: "fire" }, { x: 5, y: 1, type: "fire" },
        { x: 4, y: 3, type: "water" }, { x: 5, y: 3, type: "water" },
      ],
      collectibles: [
        { x: 2, y: 2, type: "star" },
        { x: 4, y: 2, type: "star" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "The safe path is through the middle (row 2)! Go straight right 6 steps.",
          vi: "Đường an toàn là qua giữa (hàng 2)! Đi thẳng phải 6 bước.",
          pl: "Bezpieczna ścieżka jest przez środek (rząd 2)! Idź prosto w prawo 6 kroków.",
        },
        expectedPattern: "for.*range.*6|move_forward",
        hints: [
          {
            en: "Tip: Simple solution: for i in range(6): move_forward()",
            vi: "Tip: Giải pháp đơn giản: for i in range(6): move_forward()",
            pl: "Tip: Proste rozwiązanie: for i in range(6): move_forward()",
          },
        ],
        starterCode: { en: "# Navigate the narrow safe path!\n", vi: "# Đi qua đường an toàn hẹp!\n", pl: "# Nawiguj przez wąską bezpieczną ścieżkę!\n" },
      },
    ],
    solution: "for i in range(6):\n    move_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true },
    xpReward: 140,
    optimalMoves: 6, // just 6 forward moves
    theme: "dungeon" as const,
    characterSprite: "robot" as const,
  },

  // ===== ADVANCED EXPANSION (Unit 4 - indices 23-25) =====
  {
    id: "level-4-4",
    icon: "fi-rr-castle",
    title: { en: "Castle Maze", vi: "Mê Cung Lâu Đài", pl: "Labirynt Zamku" },
    description: { en: "Navigate the castle corridors!", vi: "Đi qua các hành lang lâu đài!", pl: "Nawiguj przez korytarze zamku!" },
    intro: {
      concept: { en: "Complex Navigation", vi: "Điều Hướng Phức Tạp", pl: "Złożona Nawigacja" },
      why: { en: "Mazes require you to think multiple steps ahead. Planning the entire path before coding is crucial!", vi: "Mê cung đòi hỏi bạn phải nghĩ trước nhiều bước. Lập kế hoạch toàn bộ đường đi trước khi viết code rất quan trọng!", pl: "Labirynty wymagają myślenia kilka kroków do przodu. Planowanie całej ścieżki przed kodowaniem jest kluczowe!" },
      howItWorks: [
        { en: "The maze has walls forming corridors", vi: "Mê cung có tường tạo thành hành lang", pl: "Labirynt ma ściany tworzące korytarze" },
        { en: "Only one path leads to the goal", vi: "Chỉ có một đường dẫn đến đích", pl: "Tylko jedna ścieżka prowadzi do celu" },
        { en: "Trace the path with your finger first", vi: "Vẽ đường đi bằng ngón tay trước", pl: "Najpierw prześledź ścieżkę palcem" },
        { en: "Then write the code step by step", vi: "Sau đó viết code từng bước", pl: "Potem pisz kod krok po kroku" },
      ],
      example: { en: "# Break the maze into sections:\n# Section 1: down 2\n# Section 2: right 3\n# Section 3: up 2\n# ... and so on", vi: "# Chia mê cung thành các phần:\n# Phần 1: xuống 2\n# Phần 2: phải 3\n# Phần 3: lên 2\n# ... và tiếp tục", pl: "# Podziel labirynt na sekcje:\n# Sekcja 1: dół 2\n# Sekcja 2: prawo 3\n# Sekcja 3: góra 2\n# ... i tak dalej" },
    },
    grid: {
      width: 8,
      height: 6,
      characterStart: { x: 0, y: 0 },
      characterDirection: "right" as const,
      goals: [{ x: 7, y: 5, type: "gem" }],
      obstacles: [
        { x: 1, y: 0, type: "wall" }, { x: 1, y: 1, type: "wall" }, { x: 1, y: 2, type: "wall" },
        { x: 3, y: 2, type: "wall" }, { x: 3, y: 3, type: "wall" }, { x: 3, y: 4, type: "wall" }, { x: 3, y: 5, type: "wall" },
        { x: 5, y: 0, type: "wall" }, { x: 5, y: 1, type: "wall" }, { x: 5, y: 2, type: "wall" }, { x: 5, y: 3, type: "wall" },
        { x: 6, y: 3, type: "wall" },
      ],
      collectibles: [
        { x: 2, y: 4, type: "star" },
        { x: 4, y: 1, type: "star" },
        { x: 7, y: 3, type: "star" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Navigate the castle maze! Path: down 5, right 2, up 3, right 2, down 1, right 1, down 2",
          vi: "Đi qua mê cung lâu đài! Đường: xuống 5, phải 2, lên 3, phải 2, xuống 1, phải 1, xuống 2",
          pl: "Nawiguj przez labirynt zamku! Ścieżka: dół 5, prawo 2, góra 3, prawo 2, dół 1, prawo 1, dół 2",
        },
        expectedPattern: "for.*range",
        hints: [
          {
            en: "Tip: Start facing down (turn_right), then follow the path around walls",
            vi: "Tip: Bắt đầu hướng xuống (turn_right), rồi đi theo đường quanh tường",
            pl: "Tip: Zacznij twarzą w dół (turn_right), potem podążaj wokół ścian",
          },
        ],
        starterCode: { en: "# Navigate the castle maze step by step!\n", vi: "# Đi qua mê cung lâu đài từng bước!\n", pl: "# Nawiguj przez labirynt zamku krok po kroku!\n" },
      },
    ],
    solution: "turn_right()\nfor i in range(5):\n    move_forward()\nturn_left()\nfor i in range(2):\n    move_forward()\nturn_left()\nfor i in range(3):\n    move_forward()\nturn_right()\nfor i in range(2):\n    move_forward()\nturn_right()\nmove_forward()\nturn_left()\nmove_forward()\nturn_right()\nfor i in range(2):\n    move_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true },
    xpReward: 300,
    optimalMoves: 22, // complex maze navigation
    theme: "dungeon" as const,
    characterSprite: "robot" as const,
  },
  {
    id: "level-4-5",
    icon: "fi-rr-bolt",
    title: { en: "Speed Run", vi: "Chạy Tốc Độ", pl: "Wyścig Prędkości" },
    description: { en: "Find the shortest path to the goal!", vi: "Tìm đường ngắn nhất đến đích!", pl: "Znajdź najkrótszą ścieżkę do celu!" },
    intro: {
      concept: { en: "Code Optimization", vi: "Tối Ưu Hóa Code", pl: "Optymalizacja Kodu" },
      why: { en: "Good programmers don't just solve problems - they solve them efficiently! Fewer steps = faster code.", vi: "Lập trình viên giỏi không chỉ giải quyết vấn đề - họ giải quyết hiệu quả! Ít bước hơn = code nhanh hơn.", pl: "Dobrzy programiści nie tylko rozwiązują problemy - rozwiązują je efektywnie! Mniej kroków = szybszy kod." },
      howItWorks: [
        { en: "Multiple paths lead to the goal", vi: "Nhiều đường dẫn đến đích", pl: "Wiele ścieżek prowadzi do celu" },
        { en: "Find the SHORTEST path possible", vi: "Tìm đường NGẮN NHẤT có thể", pl: "Znajdź NAJKRÓTSZĄ możliwą ścieżkę" },
        { en: "Fewer commands = better solution", vi: "Ít lệnh hơn = giải pháp tốt hơn", pl: "Mniej poleceń = lepsze rozwiązanie" },
        { en: "Challenge: Can you do it in 12 moves or less?", vi: "Thử thách: Bạn có thể làm trong 12 bước hoặc ít hơn?", pl: "Wyzwanie: Czy możesz to zrobić w 12 ruchach lub mniej?" },
      ],
      example: { en: "# Think diagonally!\n# Instead of: right 5, down 5\n# Try: down 2, right 2, down 3, right 3", vi: "# Nghĩ theo đường chéo!\n# Thay vì: phải 5, xuống 5\n# Thử: xuống 2, phải 2, xuống 3, phải 3", pl: "# Myśl po przekątnej!\n# Zamiast: prawo 5, dół 5\n# Spróbuj: dół 2, prawo 2, dół 3, prawo 3" },
    },
    grid: {
      width: 7,
      height: 7,
      characterStart: { x: 0, y: 0 },
      characterDirection: "right" as const,
      goals: [{ x: 6, y: 6, type: "gem" }],
      obstacles: [],
      collectibles: [
        { x: 3, y: 3, type: "star" },
        { x: 2, y: 1, type: "coin" },
        { x: 5, y: 4, type: "coin" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Reach the gem in the minimum number of moves! Shortest path: right 6, down 6 (12 moves total)",
          vi: "Đến viên ngọc với số bước ít nhất! Đường ngắn nhất: phải 6, xuống 6 (tổng 12 bước)",
          pl: "Dotrzyj do klejnotu w minimalnej liczbie ruchów! Najkrótsza ścieżka: prawo 6, dół 6 (12 ruchów)",
        },
        expectedPattern: "for.*range",
        hints: [
          {
            en: "Tip: Optimal: for i in range(6): move_forward() then turn_right() then for i in range(6): move_forward()",
            vi: "Tip: Tối ưu: for i in range(6): move_forward() rồi turn_right() rồi for i in range(6): move_forward()",
            pl: "Tip: Optymalne: for i in range(6): move_forward() potem turn_right() potem for i in range(6): move_forward()",
          },
        ],
        starterCode: { en: "# Find the shortest path!\n# Challenge: 12 moves or less!\n", vi: "# Tìm đường ngắn nhất!\n# Thử thách: 12 bước hoặc ít hơn!\n", pl: "# Znajdź najkrótszą ścieżkę!\n# Wyzwanie: 12 ruchów lub mniej!\n" },
      },
    ],
    solution: "for i in range(6):\n    move_forward()\nturn_right()\nfor i in range(6):\n    move_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true },
    xpReward: 250,
    optimalMoves: 13, // 6+turn+6 = 12 moves + 1 turn
    theme: "space" as const,
    characterSprite: "robot" as const,
  },
  {
    id: "level-4-6",
    icon: "fi-rr-chess-king",
    title: { en: "Grand Finale", vi: "Trận Chung Kết", pl: "Wielki Finał" },
    description: { en: "The ultimate challenge - prove you're a master coder!", vi: "Thử thách tối thượng - chứng minh bạn là bậc thầy lập trình!", pl: "Ostateczne wyzwanie - udowodnij, że jesteś mistrzem kodowania!" },
    intro: {
      concept: { en: "Master Challenge", vi: "Thử Thách Bậc Thầy", pl: "Wyzwanie Mistrzowskie" },
      why: { en: "This is it! Everything you've learned comes together. Loops, turns, obstacle avoidance, planning - use it all!", vi: "Đây là lúc! Mọi thứ bạn học được kết hợp lại. Vòng lặp, quay, tránh vật cản, lập kế hoạch - sử dụng tất cả!", pl: "To jest to! Wszystko, czego się nauczyłeś, łączy się razem. Pętle, skręty, unikanie przeszkód, planowanie - użyj wszystkiego!" },
      howItWorks: [
        { en: "Complex maze with multiple sections", vi: "Mê cung phức tạp với nhiều khu vực", pl: "Złożony labirynt z wieloma sekcjami" },
        { en: "Collect stars for bonus points", vi: "Thu thập sao để có điểm thưởng", pl: "Zbieraj gwiazdy dla punktów bonusowych" },
        { en: "Multiple valid solutions exist", vi: "Có nhiều giải pháp hợp lệ", pl: "Istnieje wiele prawidłowych rozwiązań" },
        { en: "The best solution is short AND collects all stars", vi: "Giải pháp tốt nhất vừa ngắn VÀ thu thập tất cả sao", pl: "Najlepsze rozwiązanie jest krótkie I zbiera wszystkie gwiazdy" },
      ],
      example: { en: "# Plan your route:\n# 1. Navigate around obstacles\n# 2. Collect collectibles\n# 3. Reach the goal\n# Think like a master programmer!", vi: "# Lập kế hoạch đường đi:\n# 1. Đi quanh vật cản\n# 2. Thu thập vật phẩm\n# 3. Đến đích\n# Nghĩ như lập trình viên bậc thầy!", pl: "# Zaplanuj trasę:\n# 1. Nawiguj wokół przeszkód\n# 2. Zbieraj przedmioty\n# 3. Dotarj do celu\n# Myśl jak mistrz programowania!" },
    },
    grid: {
      width: 9,
      height: 7,
      characterStart: { x: 0, y: 3 },
      characterDirection: "right" as const,
      goals: [{ x: 8, y: 3, type: "gem" }],
      obstacles: [
        { x: 2, y: 0, type: "wall" }, { x: 2, y: 1, type: "wall" },
        { x: 2, y: 5, type: "wall" }, { x: 2, y: 6, type: "wall" },
        { x: 4, y: 2, type: "fire" }, { x: 4, y: 3, type: "fire" }, { x: 4, y: 4, type: "fire" },
        { x: 6, y: 0, type: "water" }, { x: 6, y: 1, type: "water" },
        { x: 6, y: 5, type: "water" }, { x: 6, y: 6, type: "water" },
      ],
      collectibles: [
        { x: 1, y: 1, type: "star" },
        { x: 3, y: 0, type: "star" },
        { x: 5, y: 3, type: "gem" },
        { x: 7, y: 5, type: "star" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Grand Finale! Navigate through fire and water. Top route: up 3, right 8, down 3. Or find your own path!",
          vi: "Trận chung kết! Đi qua lửa và nước. Đường trên: lên 3, phải 8, xuống 3. Hoặc tìm đường riêng!",
          pl: "Wielki Finał! Nawiguj przez ogień i wodę. Górna trasa: góra 3, prawo 8, dół 3. Lub znajdź własną ścieżkę!",
        },
        expectedPattern: "for.*range",
        hints: [
          {
            en: "Tip: Safest path (top): turn_left(), up 3, turn_right(), right 8, turn_right(), down 3",
            vi: "Tip: Đường an toàn nhất (trên): turn_left(), lên 3, turn_right(), phải 8, turn_right(), xuống 3",
            pl: "Tip: Najbezpieczniejsza ścieżka (góra): turn_left(), góra 3, turn_right(), prawo 8, turn_right(), dół 3",
          },
        ],
        starterCode: { en: "# The Grand Finale!\n# Show off everything you've learned!\n", vi: "# Trận Chung Kết!\n# Thể hiện mọi thứ bạn đã học!\n", pl: "# Wielki Finał!\n# Pokaż wszystko, czego się nauczyłeś!\n" },
      },
    ],
    solution: "turn_left()\nfor i in range(3):\n    move_forward()\nturn_right()\nfor i in range(8):\n    move_forward()\nturn_right()\nfor i in range(3):\n    move_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true },
    xpReward: 500,
    optimalMoves: 17, // turn+3+turn+8+turn+3 = 14 moves + 3 turns
    theme: "galaxy" as const,
    characterSprite: "robot" as const,
  },

  // ========================================
  // UNIT 1 EXPANSION: Advanced Basic Movement
  // ========================================
  {
    id: "level-1-9",
    icon: "fi-rr-calculator",
    title: { en: "Loop Master", vi: "Bậc Thầy Vòng Lặp", pl: "Mistrz Pętli" },
    description: { en: "Master complex loop patterns!", vi: "Thành thạo mẫu vòng lặp phức tạp!", pl: "Opanuj złożone wzory pętli!" },
    intro: {
      concept: { en: "Multiple Loops & Planning", vi: "Nhiều Vòng Lặp & Lập Kế Hoạch", pl: "Wiele Pętli i Planowanie" },
      why: { en: "Real programs use MANY loops! You need to plan which direction needs how many steps, then turn and repeat.", vi: "Chương trình thực tế dùng NHIỀU vòng lặp! Bạn cần lập kế hoạch hướng nào cần bao nhiêu bước, rồi quay và lặp lại.", pl: "Prawdziwe programy używają WIELU pętli! Musisz zaplanować, który kierunek wymaga ilu kroków, potem skręcić i powtórzyć." },
      howItWorks: [
        { en: "You need to make a STAIRCASE pattern: right 3, down 2, right 3, down 2, right 3", vi: "Bạn cần tạo mẫu CẦU THANG: phải 3, xuống 2, phải 3, xuống 2, phải 3", pl: "Musisz stworzyć wzór SCHODÓW: prawo 3, dół 2, prawo 3, dół 2, prawo 3" },
        { en: "Use separate loops for each segment", vi: "Dùng vòng lặp riêng cho mỗi đoạn", pl: "Użyj oddzielnych pętli dla każdego segmentu" },
        { en: "Don't forget to turn between segments!", vi: "Đừng quên quay giữa các đoạn!", pl: "Nie zapomnij skręcić między segmentami!" },
        { en: "Pattern: for i in range(3) → turn_right → for i in range(2) → turn_left → repeat", vi: "Mẫu: for i in range(3) → turn_right → for i in range(2) → turn_left → lặp lại", pl: "Wzór: for i in range(3) → turn_right → for i in range(2) → turn_left → powtórz" },
      ],
      example: { en: "# Staircase pattern:\nfor i in range(3):\n    move_forward()  # Right 3\nturn_right()\nfor i in range(2):\n    move_forward()  # Down 2\nturn_left()\n# Continue...", vi: "# Mẫu cầu thang:\nfor i in range(3):\n    move_forward()  # Phải 3\nturn_right()\nfor i in range(2):\n    move_forward()  # Xuống 2\nturn_left()\n# Tiếp tục...", pl: "# Wzór schodów:\nfor i in range(3):\n    move_forward()  # Prawo 3\nturn_right()\nfor i in range(2):\n    move_forward()  # Dół 2\nturn_left()\n# Kontynuuj..." },
    },
    grid: {
      width: 10,
      height: 5,
      characterStart: { x: 0, y: 0 },
      characterDirection: "right" as const,
      goals: [{ x: 9, y: 4, type: "gem" }],
      obstacles: [
        { x: 0, y: 1, type: "wall" }, { x: 1, y: 1, type: "wall" }, { x: 2, y: 1, type: "wall" },
        { x: 3, y: 3, type: "wall" }, { x: 4, y: 3, type: "wall" }, { x: 5, y: 3, type: "wall" },
      ],
      collectibles: [
        { x: 2, y: 0, type: "star" },
        { x: 5, y: 2, type: "star" },
        { x: 8, y: 4, type: "star" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Create a staircase! Pattern: right 3, down 2, right 3, down 2, right 3",
          vi: "Tạo cầu thang! Mẫu: phải 3, xuống 2, phải 3, xuống 2, phải 3",
          pl: "Stwórz schody! Wzór: prawo 3, dół 2, prawo 3, dół 2, prawo 3",
        },
        expectedPattern: "for.*range",
        hints: [
          {
            en: "Tip: 5 loops total: right 3, turn, down 2, turn, right 3, turn, down 2, turn, right 3",
            vi: "Tip: 5 vòng lặp: phải 3, quay, xuống 2, quay, phải 3, quay, xuống 2, quay, phải 3",
            pl: "Tip: 5 pętli: prawo 3, skręć, dół 2, skręć, prawo 3, skręć, dół 2, skręć, prawo 3",
          },
        ],
        starterCode: { en: "# Staircase: right 3, down 2, right 3, down 2, right 3\n\n", vi: "# Cầu thang: phải 3, xuống 2, phải 3, xuống 2, phải 3\n\n", pl: "# Schody: prawo 3, dół 2, prawo 3, dół 2, prawo 3\n\n" },
      },
    ],
    solution: "for i in range(3):\n    move_forward()\nturn_right()\nfor i in range(2):\n    move_forward()\nturn_left()\nfor i in range(3):\n    move_forward()\nturn_right()\nfor i in range(2):\n    move_forward()\nturn_left()\nfor i in range(3):\n    move_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true },
    xpReward: 180,
    optimalMoves: 17, // 3+turn+2+turn+3+turn+2+turn+3 = 13 moves + 4 turns = 17
    theme: "dungeon" as const,
    characterSprite: "robot" as const,
  },
  {
    id: "level-1-10",
    icon: "fi-rr-box",
    title: { en: "The Box Challenge", vi: "Thử Thách Hộp", pl: "Wyzwanie Pudełka" },
    description: { en: "Navigate around a box obstacle!", vi: "Điều hướng quanh vật cản hình hộp!", pl: "Nawiguj wokół przeszkody w kształcie pudełka!" },
    intro: {
      concept: { en: "Complex Obstacle Navigation", vi: "Điều Hướng Vật Cản Phức Tạp", pl: "Złożona Nawigacja Przeszkód" },
      why: { en: "When obstacles block your path, you need to think creatively! Sometimes the best path goes AROUND, not through.", vi: "Khi vật cản chặn đường, bạn cần suy nghĩ sáng tạo! Đôi khi đường tốt nhất là đi VÒNG, không phải xuyên qua.", pl: "Gdy przeszkody blokują drogę, musisz myśleć kreatywnie! Czasem najlepsza droga prowadzi DOOKOŁA, nie przez przeszkodę." },
      howItWorks: [
        { en: "A 3x3 box of walls blocks the middle of the map", vi: "Hộp tường 3x3 chặn giữa bản đồ", pl: "Pudełko ścian 3x3 blokuje środek mapy" },
        { en: "You start at top-left, goal is bottom-right", vi: "Bạn bắt đầu ở trên-trái, đích ở dưới-phải", pl: "Zaczynasz w lewym górnym rogu, cel w prawym dolnym" },
        { en: "You can go: TOP path (around top) or BOTTOM path (around bottom)", vi: "Bạn có thể đi: Đường TRÊN (vòng qua trên) hoặc Đường DƯỚI (vòng qua dưới)", pl: "Możesz iść: Górną ścieżką (dookoła góry) lub Dolną (dookoła dołu)" },
        { en: "TOP path: right 6, down 5 (shorter and has gems!)", vi: "Đường TRÊN: phải 6, xuống 5 (ngắn hơn và có ngọc!)", pl: "Górna ścieżka: prawo 6, dół 5 (krótsza i ma klejnoty!)" },
      ],
      example: { en: "# Go around the top:\nfor i in range(6):\n    move_forward()  # Right 6\nturn_right()\nfor i in range(5):\n    move_forward()  # Down 5", vi: "# Đi vòng qua trên:\nfor i in range(6):\n    move_forward()  # Phải 6\nturn_right()\nfor i in range(5):\n    move_forward()  # Xuống 5", pl: "# Idź dookoła góry:\nfor i in range(6):\n    move_forward()  # Prawo 6\nturn_right()\nfor i in range(5):\n    move_forward()  # Dół 5" },
    },
    grid: {
      width: 7,
      height: 6,
      characterStart: { x: 0, y: 0 },
      characterDirection: "right" as const,
      goals: [{ x: 6, y: 5, type: "flag" }],
      obstacles: [
        { x: 2, y: 1, type: "wall" }, { x: 3, y: 1, type: "wall" }, { x: 4, y: 1, type: "wall" },
        { x: 2, y: 2, type: "wall" }, { x: 3, y: 2, type: "wall" }, { x: 4, y: 2, type: "wall" },
        { x: 2, y: 3, type: "wall" }, { x: 3, y: 3, type: "wall" }, { x: 4, y: 3, type: "wall" },
      ],
      collectibles: [
        { x: 5, y: 0, type: "gem" },
        { x: 6, y: 2, type: "gem" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "The box blocks the center! Go around the TOP: right 6, then down 5",
          vi: "Hộp chặn giữa! Đi vòng TRÊN: phải 6, rồi xuống 5",
          pl: "Pudełko blokuje środek! Idź wokół GÓRY: prawo 6, potem dół 5",
        },
        expectedPattern: "for.*range",
        hints: [
          {
            en: "Tip: Two loops: for i in range(6) move right, turn, for i in range(5) move down",
            vi: "Tip: Hai vòng lặp: for i in range(6) đi phải, quay, for i in range(5) đi xuống",
            pl: "Tip: Dwie pętle: for i in range(6) idź prawo, skręć, for i in range(5) idź dół",
          },
        ],
        starterCode: { en: "# Go around the box via the top path\n# Right 6, Down 5\n\n", vi: "# Đi vòng qua hộp bằng đường trên\n# Phải 6, Xuống 5\n\n", pl: "# Obejdź pudełko górną ścieżką\n# Prawo 6, Dół 5\n\n" },
      },
    ],
    solution: "for i in range(6):\n    move_forward()\nturn_right()\nfor i in range(5):\n    move_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true },
    xpReward: 160,
    optimalMoves: 12, // 6+turn+5 = 11 moves + 1 turn = 12
    theme: "dungeon" as const,
    characterSprite: "robot" as const,
  },

  // ========================================
  // UNIT 2 EXPANSION: Advanced Pattern Recognition
  // ========================================
  {
    id: "level-2-4",
    icon: "fi-rr-diagram-sankey",
    title: { en: "The Double Spiral", vi: "Xoắn Ốc Kép", pl: "Podwójna Spirala" },
    description: { en: "Master nested spiral patterns!", vi: "Thành thạo mẫu xoắn ốc lồng nhau!", pl: "Opanuj zagnieżdżone wzory spiralne!" },
    intro: {
      concept: { en: "Complex Spiral Patterns", vi: "Mẫu Xoắn Ốc Phức Tạp", pl: "Złożone Wzory Spiralne" },
      why: { en: "This spiral has TWO repeating patterns! First you go 5-5-3-3, then notice the pattern changes. Advanced pattern recognition!", vi: "Xoắn ốc này có HAI mẫu lặp lại! Đầu tiên bạn đi 5-5-3-3, rồi nhận ra mẫu thay đổi. Nhận dạng mẫu nâng cao!", pl: "Ta spirala ma DWA powtarzające się wzory! Najpierw idziesz 5-5-3-3, potem zauważasz zmianę wzoru. Zaawansowane rozpoznawanie wzorów!" },
      howItWorks: [
        { en: "Pattern: 5 → 5 → 3 → 3 → 1 → 1 (notice the pairs?)", vi: "Mẫu: 5 → 5 → 3 → 3 → 1 → 1 (thấy các cặp không?)", pl: "Wzór: 5 → 5 → 3 → 3 → 1 → 1 (widzisz pary?)" },
        { en: "Each number appears TWICE before decreasing", vi: "Mỗi số xuất hiện HAI LẦN trước khi giảm", pl: "Każda liczba pojawia się DWUKROTNIE przed zmniejszeniem" },
        { en: "Always turn RIGHT after each segment", vi: "Luôn quay PHẢI sau mỗi đoạn", pl: "Zawsze skręcaj W PRAWO po każdym segmencie" },
        { en: "This creates a tighter, more complex spiral", vi: "Điều này tạo ra xoắn ốc chặt chẽ và phức tạp hơn", pl: "To tworzy ciaśniejszą, bardziej złożoną spiralę" },
      ],
      example: { en: "# Double spiral pattern:\nfor i in range(5): move_forward()\nturn_right()\nfor i in range(5): move_forward()\nturn_right()\nfor i in range(3): move_forward()\n# Continue 3, 1, 1...", vi: "# Mẫu xoắn ốc kép:\nfor i in range(5): move_forward()\nturn_right()\nfor i in range(5): move_forward()\nturn_right()\nfor i in range(3): move_forward()\n# Tiếp tục 3, 1, 1...", pl: "# Wzór podwójnej spirali:\nfor i in range(5): move_forward()\nturn_right()\nfor i in range(5): move_forward()\nturn_right()\nfor i in range(3): move_forward()\n# Kontynuuj 3, 1, 1..." },
    },
    grid: {
      width: 6,
      height: 6,
      characterStart: { x: 0, y: 0 },
      characterDirection: "right" as const,
      goals: [{ x: 2, y: 2, type: "gem" }],
      obstacles: [
        { x: 0, y: 1, type: "wall" }, { x: 0, y: 2, type: "wall" }, { x: 0, y: 3, type: "wall" }, 
        { x: 0, y: 4, type: "wall" }, { x: 0, y: 5, type: "wall" },
        { x: 1, y: 5, type: "wall" }, { x: 2, y: 5, type: "wall" }, { x: 3, y: 5, type: "wall" }, 
        { x: 4, y: 5, type: "wall" }, { x: 5, y: 5, type: "wall" },
        { x: 5, y: 4, type: "wall" }, { x: 5, y: 3, type: "wall" }, { x: 5, y: 2, type: "wall" }, 
        { x: 5, y: 1, type: "wall" },
        { x: 1, y: 1, type: "wall" }, { x: 1, y: 2, type: "wall" }, { x: 1, y: 3, type: "wall" },
        { x: 2, y: 3, type: "wall" }, { x: 3, y: 3, type: "wall" },
        { x: 3, y: 2, type: "wall" }, { x: 3, y: 1, type: "wall" },
      ],
      collectibles: [
        { x: 2, y: 0, type: "star" },
        { x: 4, y: 0, type: "star" },
        { x: 4, y: 3, type: "star" },
        { x: 1, y: 4, type: "star" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Follow the double spiral! Pattern: 5, 5, 3, 3, 1, 1 (turn right after each)",
          vi: "Đi theo xoắn ốc kép! Mẫu: 5, 5, 3, 3, 1, 1 (quay phải sau mỗi đoạn)",
          pl: "Podążaj podwójną spiralą! Wzór: 5, 5, 3, 3, 1, 1 (skręć w prawo po każdym)",
        },
        expectedPattern: "for.*range",
        hints: [
          {
            en: "Tip: 6 loops with turns: 5, turn, 5, turn, 3, turn, 3, turn, 1, turn, 1",
            vi: "Tip: 6 vòng lặp với các lượt quay: 5, quay, 5, quay, 3, quay, 3, quay, 1, quay, 1",
            pl: "Tip: 6 pętli ze skrętami: 5, skręć, 5, skręć, 3, skręć, 3, skręć, 1, skręć, 1",
          },
        ],
        starterCode: { en: "# Double spiral: 5, 5, 3, 3, 1, 1\n# Turn right after each segment\n\n", vi: "# Xoắn ốc kép: 5, 5, 3, 3, 1, 1\n# Quay phải sau mỗi đoạn\n\n", pl: "# Podwójna spirala: 5, 5, 3, 3, 1, 1\n# Skręć w prawo po każdym segmencie\n\n" },
      },
    ],
    solution: "for i in range(5):\n    move_forward()\nturn_right()\nfor i in range(5):\n    move_forward()\nturn_right()\nfor i in range(3):\n    move_forward()\nturn_right()\nfor i in range(3):\n    move_forward()\nturn_right()\nmove_forward()\nturn_right()\nmove_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true },
    xpReward: 220,
    optimalMoves: 24, // 5+5+3+3+1+1 = 18 moves + 6 turns = 24
    theme: "crystal" as const,
    characterSprite: "robot" as const,
  },
  {
    id: "level-2-5",
    icon: "fi-rr-barricade",
    title: { en: "The Maze Runner", vi: "Người Chạy Mê Cung", pl: "Biegacz Labiryntu" },
    description: { en: "Navigate through a complex maze!", vi: "Điều hướng qua mê cung phức tạp!", pl: "Nawiguj przez złożony labirynt!" },
    intro: {
      concept: { en: "Maze Navigation", vi: "Điều Hướng Mê Cung", pl: "Nawigacja Labiryntu" },
      why: { en: "Mazes teach you to think ahead! You can't just react - you need a PLAN. Count your steps in each direction.", vi: "Mê cung dạy bạn suy nghĩ trước! Bạn không thể chỉ phản ứng - bạn cần KẾ HOẠCH. Đếm số bước theo mỗi hướng.", pl: "Labirynty uczą myśleć z wyprzedzeniem! Nie możesz tylko reagować - potrzebujesz PLANU. Policz kroki w każdym kierunku." },
      howItWorks: [
        { en: "Multiple walls create a winding path", vi: "Nhiều tường tạo ra đường đi quanh co", pl: "Wiele ścian tworzy krętą ścieżkę" },
        { en: "Path: right 2, down 3, right 2, up 1, right 2, down 2", vi: "Đường đi: phải 2, xuống 3, phải 2, lên 1, phải 2, xuống 2", pl: "Ścieżka: prawo 2, dół 3, prawo 2, góra 1, prawo 2, dół 2" },
        { en: "Collect all stars along the way!", vi: "Thu thập tất cả sao dọc đường!", pl: "Zbierz wszystkie gwiazdy po drodze!" },
        { en: "Think step-by-step and test your solution", vi: "Suy nghĩ từng bước và kiểm tra giải pháp", pl: "Myśl krok po kroku i testuj rozwiązanie" },
      ],
      example: { en: "# Maze solution requires planning:\n# Count the steps in each direction\n# Turn at the right moments\nfor i in range(2): move_forward()\nturn_right()\nfor i in range(3): move_forward()\n# Continue...", vi: "# Giải mê cung cần lập kế hoạch:\n# Đếm số bước theo mỗi hướng\n# Quay đúng lúc\nfor i in range(2): move_forward()\nturn_right()\nfor i in range(3): move_forward()\n# Tiếp tục...", pl: "# Rozwiązanie labiryntu wymaga planowania:\n# Policz kroki w każdym kierunku\n# Skręcaj we właściwych momentach\nfor i in range(2): move_forward()\nturn_right()\nfor i in range(3): move_forward()\n# Kontynuuj..." },
    },
    grid: {
      width: 7,
      height: 5,
      characterStart: { x: 0, y: 0 },
      characterDirection: "right" as const,
      goals: [{ x: 6, y: 4, type: "flag" }],
      obstacles: [
        { x: 2, y: 0, type: "wall" }, { x: 2, y: 1, type: "wall" }, { x: 2, y: 2, type: "wall" },
        { x: 4, y: 2, type: "wall" }, { x: 4, y: 3, type: "wall" }, { x: 4, y: 4, type: "wall" },
        { x: 0, y: 4, type: "fire" }, { x: 1, y: 4, type: "fire" },
      ],
      collectibles: [
        { x: 1, y: 3, type: "star" },
        { x: 3, y: 1, type: "star" },
        { x: 5, y: 3, type: "star" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Navigate the maze! Path: right 2, down 3, right 2, up 1, right 2, down 2",
          vi: "Điều hướng mê cung! Đường đi: phải 2, xuống 3, phải 2, lên 1, phải 2, xuống 2",
          pl: "Nawiguj labirynt! Ścieżka: prawo 2, dół 3, prawo 2, góra 1, prawo 2, dół 2",
        },
        expectedPattern: "for.*range",
        hints: [
          {
            en: "Tip: 6 loops: right 2, turn_right, down 3, turn_left, right 2, turn_left, up 1, turn_right, right 2, turn_right, down 2",
            vi: "Tip: 6 vòng lặp: phải 2, turn_right, xuống 3, turn_left, phải 2, turn_left, lên 1, turn_right, phải 2, turn_right, xuống 2",
            pl: "Tip: 6 pętli: prawo 2, turn_right, dół 3, turn_left, prawo 2, turn_left, góra 1, turn_right, prawo 2, turn_right, dół 2",
          },
        ],
        starterCode: { en: "# Maze path: right 2, down 3, right 2, up 1, right 2, down 2\n\n", vi: "# Đường mê cung: phải 2, xuống 3, phải 2, lên 1, phải 2, xuống 2\n\n", pl: "# Ścieżka labiryntu: prawo 2, dół 3, prawo 2, góra 1, prawo 2, dół 2\n\n" },
      },
    ],
    solution: "for i in range(2):\n    move_forward()\nturn_right()\nfor i in range(3):\n    move_forward()\nturn_left()\nfor i in range(2):\n    move_forward()\nturn_left()\nmove_forward()\nturn_right()\nfor i in range(2):\n    move_forward()\nturn_right()\nfor i in range(2):\n    move_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true, collectAll: true },
    xpReward: 240,
    optimalMoves: 17, // 2+turn+3+turn+2+turn+1+turn+2+turn+2 = 12 moves + 5 turns = 17
    theme: "dungeon" as const,
    characterSprite: "robot" as const,
  },
  {
    id: "level-2-6",
    icon: "fi-rr-diamond",
    title: { en: "Diamond Pattern", vi: "Mẫu Kim Cương", pl: "Wzór Diamentowy" },
    description: { en: "Create a diamond-shaped path!", vi: "Tạo đường đi hình kim cương!", pl: "Stwórz ścieżkę w kształcie diamentu!" },
    intro: {
      concept: { en: "Symmetrical Patterns", vi: "Mẫu Đối Xứng", pl: "Wzory Symetryczne" },
      why: { en: "Diamond patterns are symmetrical - the same on both sides! Learning symmetry helps you write better code.", vi: "Mẫu kim cương đối xứng - giống nhau cả hai bên! Học đối xứng giúp bạn viết code tốt hơn.", pl: "Wzory diamentowe są symetryczne - takie same po obu stronach! Nauka symetrii pomaga pisać lepszy kod." },
      howItWorks: [
        { en: "Diamond has 4 sides: go diagonal up-right, then down-right, down-left, up-left", vi: "Kim cương có 4 cạnh: đi chéo lên-phải, rồi xuống-phải, xuống-trái, lên-trái", pl: "Diament ma 4 boki: idź po przekątnej góra-prawo, potem dół-prawo, dół-lewo, góra-lewo" },
        { en: "Pattern: right 1 + up 1, repeated, then mirrored for each side", vi: "Mẫu: phải 1 + lên 1, lặp lại, rồi phản chiếu cho mỗi cạnh", pl: "Wzór: prawo 1 + góra 1, powtórzone, potem odbite dla każdej strony" },
        { en: "Path: diagonal to top corner, then to right corner, bottom corner, back to start", vi: "Đường đi: chéo đến góc trên, rồi góc phải, góc dưới, trở về đầu", pl: "Ścieżka: po przekątnej do górnego rogu, potem do prawego rogu, dolnego rogu, z powrotem do startu" },
        { en: "Total path: up-right 2, down-right 2, down-left 2, up-left 2", vi: "Đường đi tổng: lên-phải 2, xuống-phải 2, xuống-trái 2, lên-trái 2", pl: "Całkowita ścieżka: góra-prawo 2, dół-prawo 2, dół-lewo 2, góra-lewo 2" },
      ],
      example: { en: "# Diamond pattern (diagonal movements):\nmove_forward()  # Right 1\nturn_left()     # Face up\nmove_forward()  # Up 1\nturn_right()    # Face right again\n# Repeat this pattern...", vi: "# Mẫu kim cương (di chuyển chéo):\nmove_forward()  # Phải 1\nturn_left()     # Hướng lên\nmove_forward()  # Lên 1\nturn_right()    # Hướng phải lại\n# Lặp lại mẫu này...", pl: "# Wzór diamentowy (ruchy po przekątnej):\nmove_forward()  # Prawo 1\nturn_left()     # Twarzą w górę\nmove_forward()  # Góra 1\nturn_right()    # Znów twarzą w prawo\n# Powtórz ten wzór..." },
    },
    grid: {
      width: 5,
      height: 5,
      characterStart: { x: 0, y: 2 },
      characterDirection: "right" as const,
      goals: [{ x: 0, y: 2, type: "gem" }],
      obstacles: [],
      collectibles: [
        { x: 2, y: 0, type: "star" },
        { x: 4, y: 2, type: "star" },
        { x: 2, y: 4, type: "star" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Make a diamond! Go up-right to top, then down-right, down-left, up-left back to start!",
          vi: "Tạo kim cương! Đi lên-phải đến đỉnh, rồi xuống-phải, xuống-trái, lên-trái về điểm bắt đầu!",
          pl: "Zrób diament! Idź góra-prawo do szczytu, potem dół-prawo, dół-lewo, góra-lewo z powrotem!",
        },
        expectedPattern: "move_forward|turn",
        hints: [
          {
            en: "Tip: Diagonal = forward, turn, forward, turn back. Repeat for each direction!",
            vi: "Tip: Chéo = tiến, quay, tiến, quay lại. Lặp lại cho mỗi hướng!",
            pl: "Tip: Przekątna = do przodu, skręć, do przodu, skręć z powrotem. Powtórz dla każdego kierunku!",
          },
        ],
        starterCode: { en: "# Diamond: up-right, down-right, down-left, up-left\n\n", vi: "# Kim cương: lên-phải, xuống-phải, xuống-trái, lên-trái\n\n", pl: "# Diament: góra-prawo, dół-prawo, dół-lewo, góra-lewo\n\n" },
      },
    ],
    solution: "move_forward()\nturn_left()\nmove_forward()\nturn_right()\nmove_forward()\nturn_left()\nmove_forward()\nturn_right()\nturn_right()\nmove_forward()\nturn_left()\nmove_forward()\nturn_right()\nmove_forward()\nturn_left()\nmove_forward()\nturn_right()\nturn_right()\nmove_forward()\nturn_left()\nmove_forward()\nturn_right()\nmove_forward()\nturn_left()\nmove_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true, collectAll: true },
    xpReward: 260,
    optimalMoves: 24, // Complex diagonal path with many turns
    theme: "crystal" as const,
    characterSprite: "robot" as const,
  },

  // ========================================
  // UNIT 3 EXPANSION: Advanced Problem Solving
  // ========================================
  {
    id: "level-3-7",
    icon: "fi-rr-flame",
    title: { en: "Fire Corridor", vi: "Hành Lang Lửa", pl: "Korytarz Ognia" },
    description: { en: "Navigate through dangerous fire corridors!", vi: "Điều hướng qua hành lang lửa nguy hiểm!", pl: "Nawiguj przez niebezpieczne korytarze ognia!" },
    intro: {
      concept: { en: "Risk Assessment", vi: "Đánh Giá Rủi Ro", pl: "Ocena Ryzyka" },
      why: { en: "Sometimes you need to choose between a SAFE but long path, or a RISKY but short path. Good programmers minimize risk!", vi: "Đôi khi bạn cần chọn giữa đường AN TOÀN nhưng dài, hoặc đường RỦI RO nhưng ngắn. Lập trình viên giỏi giảm thiểu rủi ro!", pl: "Czasem musisz wybierać między BEZPIECZNĄ ale długą drogą, a RYZYKOWNĄ ale krótką. Dobrzy programiści minimalizują ryzyko!" },
      howItWorks: [
        { en: "Fire blocks are everywhere! Choose your path wisely", vi: "Khối lửa ở khắp nơi! Chọn đường đi khôn ngoan", pl: "Bloki ognia są wszędzie! Wybierz mądrze swoją ścieżkę" },
        { en: "SAFE path: Go around the perimeter (longer but no fire)", vi: "Đường AN TOÀN: Đi vòng theo chu vi (dài hơn nhưng không có lửa)", pl: "BEZPIECZNA droga: Obejdź obwód (dłuższa ale bez ognia)" },
        { en: "RISKY path: Thread between fire blocks (shorter but requires precision)", vi: "Đường RỦI RO: Luồn giữa các khối lửa (ngắn hơn nhưng cần chính xác)", pl: "RYZYKOWNA droga: Przejdź między blokami ognia (krótsza ale wymaga precyzji)" },
        { en: "Recommended: SAFE path = up 3, right 7, down 3", vi: "Khuyến nghị: Đường AN TOÀN = lên 3, phải 7, xuống 3", pl: "Zalecane: BEZPIECZNA droga = góra 3, prawo 7, dół 3" },
      ],
      example: { en: "# Safe path (go around):\nturn_left()     # Face up\nfor i in range(3):\n    move_forward()\nturn_right()    # Face right\nfor i in range(7):\n    move_forward()\nturn_right()    # Face down\nfor i in range(3):\n    move_forward()", vi: "# Đường an toàn (đi vòng):\nturn_left()     # Hướng lên\nfor i in range(3):\n    move_forward()\nturn_right()    # Hướng phải\nfor i in range(7):\n    move_forward()\nturn_right()    # Hướng xuống\nfor i in range(3):\n    move_forward()", pl: "# Bezpieczna droga (obejdź):\nturn_left()     # Twarzą w górę\nfor i in range(3):\n    move_forward()\nturn_right()    # Twarzą w prawo\nfor i in range(7):\n    move_forward()\nturn_right()    # Twarzą w dół\nfor i in range(3):\n    move_forward()" },
    },
    grid: {
      width: 8,
      height: 7,
      characterStart: { x: 0, y: 3 },
      characterDirection: "right" as const,
      goals: [{ x: 7, y: 3, type: "flag" }],
      obstacles: [
        { x: 2, y: 1, type: "fire" }, { x: 2, y: 2, type: "fire" }, { x: 2, y: 3, type: "fire" }, 
        { x: 2, y: 4, type: "fire" }, { x: 2, y: 5, type: "fire" },
        { x: 4, y: 1, type: "fire" }, { x: 4, y: 2, type: "fire" }, { x: 4, y: 3, type: "fire" }, 
        { x: 4, y: 4, type: "fire" }, { x: 4, y: 5, type: "fire" },
        { x: 6, y: 1, type: "fire" }, { x: 6, y: 2, type: "fire" }, { x: 6, y: 4, type: "fire" }, 
        { x: 6, y: 5, type: "fire" },
      ],
      collectibles: [
        { x: 3, y: 0, type: "gem" },
        { x: 5, y: 0, type: "gem" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Fire everywhere! Take the SAFE path: up 3, right 7, down 3",
          vi: "Lửa khắp nơi! Đi đường AN TOÀN: lên 3, phải 7, xuống 3",
          pl: "Ogień wszędzie! Weź BEZPIECZNĄ drogę: góra 3, prawo 7, dół 3",
        },
        expectedPattern: "for.*range",
        hints: [
          {
            en: "Tip: Safe route: turn_left(), up 3, turn_right(), right 7, turn_right(), down 3",
            vi: "Tip: Lộ trình an toàn: turn_left(), lên 3, turn_right(), phải 7, turn_right(), xuống 3",
            pl: "Tip: Bezpieczna trasa: turn_left(), góra 3, turn_right(), prawo 7, turn_right(), dół 3",
          },
        ],
        starterCode: { en: "# Fire corridor - take the safe path!\n# Up 3, Right 7, Down 3\n\n", vi: "# Hành lang lửa - đi đường an toàn!\n# Lên 3, Phải 7, Xuống 3\n\n", pl: "# Korytarz ognia - weź bezpieczną drogę!\n# Góra 3, Prawo 7, Dół 3\n\n" },
      },
    ],
    solution: "turn_left()\nfor i in range(3):\n    move_forward()\nturn_right()\nfor i in range(7):\n    move_forward()\nturn_right()\nfor i in range(3):\n    move_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true },
    xpReward: 280,
    optimalMoves: 16, // turn+3+turn+7+turn+3 = 13 moves + 3 turns = 16
    theme: "dungeon" as const,
    characterSprite: "robot" as const,
  },
  {
    id: "level-3-8",
    icon: "fi-rr-castle",
    title: { en: "Castle Walls", vi: "Tường Thành", pl: "Mury Zamku" },
    description: { en: "Navigate through castle fortifications!", vi: "Điều hướng qua công sự thành!", pl: "Nawiguj przez forty zamku!" },
    intro: {
      concept: { en: "Multi-Path Optimization", vi: "Tối Ưu Đa Đường", pl: "Optymalizacja Wielu Ścieżek" },
      why: { en: "This level has 3 possible paths! You need to analyze all options and pick the BEST one (shortest with most collectibles).", vi: "Cấp độ này có 3 đường đi! Bạn cần phân tích tất cả lựa chọn và chọn TỐT NHẤT (ngắn nhất với nhiều vật phẩm nhất).", pl: "Ten poziom ma 3 możliwe ścieżki! Musisz przeanalizować wszystkie opcje i wybrać NAJLEPSZĄ (najkrótszą z największą liczbą przedmiotów)." },
      howItWorks: [
        { en: "Path 1 (TOP): Long but has 3 gems", vi: "Đường 1 (TRÊN): Dài nhưng có 3 viên ngọc", pl: "Ścieżka 1 (GÓRA): Długa ale ma 3 klejnoty" },
        { en: "Path 2 (MIDDLE): Blocked by walls - impossible!", vi: "Đường 2 (GIỮA): Bị chặn bởi tường - không thể!", pl: "Ścieżka 2 (ŚRODEK): Zablokowana przez ściany - niemożliwa!" },
        { en: "Path 3 (BOTTOM): Shortest and has 2 gems - BEST choice!", vi: "Đường 3 (DƯỚI): Ngắn nhất và có 2 viên ngọc - Lựa chọn TỐT NHẤT!", pl: "Ścieżka 3 (DÓŁ): Najkrótsza i ma 2 klejnoty - NAJLEPSZY wybór!" },
        { en: "OPTIMAL: down 2, right 8, up 2", vi: "TỐI ƯU: xuống 2, phải 8, lên 2", pl: "OPTYMALNA: dół 2, prawo 8, góra 2" },
      ],
      example: { en: "# Bottom path (optimal):\nturn_right()    # Face down\nfor i in range(2):\n    move_forward()\nturn_left()     # Face right\nfor i in range(8):\n    move_forward()\nturn_left()     # Face up\nfor i in range(2):\n    move_forward()", vi: "# Đường dưới (tối ưu):\nturn_right()    # Hướng xuống\nfor i in range(2):\n    move_forward()\nturn_left()     # Hướng phải\nfor i in range(8):\n    move_forward()\nturn_left()     # Hướng lên\nfor i in range(2):\n    move_forward()", pl: "# Dolna ścieżka (optymalna):\nturn_right()    # Twarzą w dół\nfor i in range(2):\n    move_forward()\nturn_left()     # Twarzą w prawo\nfor i in range(8):\n    move_forward()\nturn_left()     # Twarzą w górę\nfor i in range(2):\n    move_forward()" },
    },
    grid: {
      width: 9,
      height: 5,
      characterStart: { x: 0, y: 2 },
      characterDirection: "right" as const,
      goals: [{ x: 8, y: 2, type: "flag" }],
      obstacles: [
        { x: 2, y: 0, type: "wall" }, { x: 3, y: 0, type: "wall" }, { x: 4, y: 0, type: "wall" },
        { x: 5, y: 0, type: "wall" }, { x: 6, y: 0, type: "wall" }, { x: 7, y: 0, type: "wall" },
        { x: 2, y: 1, type: "wall" }, { x: 2, y: 2, type: "wall" }, { x: 2, y: 3, type: "wall" },
        { x: 4, y: 1, type: "wall" }, { x: 4, y: 2, type: "wall" }, { x: 4, y: 3, type: "wall" },
        { x: 6, y: 1, type: "wall" }, { x: 6, y: 2, type: "wall" }, { x: 6, y: 3, type: "wall" },
        { x: 2, y: 4, type: "wall" }, { x: 3, y: 4, type: "wall" }, { x: 4, y: 4, type: "wall" },
        { x: 5, y: 4, type: "wall" }, { x: 6, y: 4, type: "wall" }, { x: 7, y: 4, type: "wall" },
      ],
      collectibles: [
        { x: 3, y: 4, type: "gem" },
        { x: 5, y: 4, type: "gem" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Analyze the paths! BOTTOM is optimal: down 2, right 8, up 2",
          vi: "Phân tích các đường! DƯỚI là tối ưu: xuống 2, phải 8, lên 2",
          pl: "Przeanalizuj ścieżki! DOLNA jest optymalna: dół 2, prawo 8, góra 2",
        },
        expectedPattern: "for.*range",
        hints: [
          {
            en: "Tip: Shortest path with gems: turn_right(), down 2, turn_left(), right 8, turn_left(), up 2",
            vi: "Tip: Đường ngắn nhất với ngọc: turn_right(), xuống 2, turn_left(), phải 8, turn_left(), lên 2",
            pl: "Tip: Najkrótsza droga z klejnotami: turn_right(), dół 2, turn_left(), prawo 8, turn_left(), góra 2",
          },
        ],
        starterCode: { en: "# Choose the BEST path through the castle!\n# Bottom path: down 2, right 8, up 2\n\n", vi: "# Chọn đường TỐT NHẤT qua thành!\n# Đường dưới: xuống 2, phải 8, lên 2\n\n", pl: "# Wybierz NAJLEPSZĄ drogę przez zamek!\n# Dolna ścieżka: dół 2, prawo 8, góra 2\n\n" },
      },
    ],
    solution: "turn_right()\nfor i in range(2):\n    move_forward()\nturn_left()\nfor i in range(8):\n    move_forward()\nturn_left()\nfor i in range(2):\n    move_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true },
    xpReward: 300,
    optimalMoves: 15, // turn+2+turn+8+turn+2 = 12 moves + 3 turns = 15
    theme: "dungeon" as const,
    characterSprite: "robot" as const,
  },
  {
    id: "level-3-9",
    icon: "fi-rr-bolt",
    title: { en: "Lightning Reflexes", vi: "Phản Xạ Chớp Nhoáng", pl: "Błyskawiczne Refleksy" },
    description: { en: "Quick thinking required - find the optimal route!", vi: "Cần suy nghĩ nhanh - tìm lộ trình tối ưu!", pl: "Wymagane szybkie myślenie - znajdź optymalną trasę!" },
    intro: {
      concept: { en: "Speed vs Accuracy", vi: "Tốc Độ vs Độ Chính Xác", pl: "Szybkość vs Dokładność" },
      why: { en: "In real programming, you need BOTH speed and accuracy. This level tests your ability to quickly find the optimal solution!", vi: "Trong lập trình thực tế, bạn cần CẢ tốc độ và độ chính xác. Cấp độ này kiểm tra khả năng tìm giải pháp tối ưu nhanh chóng!", pl: "W prawdziwym programowaniu potrzebujesz ZARÓWNO szybkości jak i dokładności. Ten poziom testuje twoją zdolność szybkiego znajdowania optymalnego rozwiązania!" },
      howItWorks: [
        { en: "Complex maze with multiple dead ends", vi: "Mê cung phức tạp với nhiều ngõ cụt", pl: "Złożony labirynt z wieloma ślepymi zaułkami" },
        { en: "Only ONE path leads to the goal efficiently", vi: "Chỉ MỘT đường dẫn đến đích hiệu quả", pl: "Tylko JEDNA ścieżka prowadzi efektywnie do celu" },
        { en: "Collect all 4 gems along the way", vi: "Thu thập tất cả 4 viên ngọc dọc đường", pl: "Zbierz wszystkie 4 klejnoty po drodze" },
        { en: "Path: right 3, up 2, right 2, down 3, right 2, up 1", vi: "Đường đi: phải 3, lên 2, phải 2, xuống 3, phải 2, lên 1", pl: "Ścieżka: prawo 3, góra 2, prawo 2, dół 3, prawo 2, góra 1" },
      ],
      example: { en: "# Lightning fast solution:\nfor i in range(3): move_forward()\nturn_left()\nfor i in range(2): move_forward()\nturn_right()\nfor i in range(2): move_forward()\n# Continue the pattern...", vi: "# Giải pháp nhanh như chớp:\nfor i in range(3): move_forward()\nturn_left()\nfor i in range(2): move_forward()\nturn_right()\nfor i in range(2): move_forward()\n# Tiếp tục mẫu...", pl: "# Błyskawiczne rozwiązanie:\nfor i in range(3): move_forward()\nturn_left()\nfor i in range(2): move_forward()\nturn_right()\nfor i in range(2): move_forward()\n# Kontynuuj wzór..." },
    },
    grid: {
      width: 8,
      height: 5,
      characterStart: { x: 0, y: 4 },
      characterDirection: "right" as const,
      goals: [{ x: 7, y: 1, type: "gem" }],
      obstacles: [
        { x: 0, y: 0, type: "fire" }, { x: 1, y: 0, type: "fire" }, { x: 2, y: 0, type: "fire" },
        { x: 3, y: 3, type: "wall" }, { x: 3, y: 4, type: "wall" },
        { x: 5, y: 0, type: "wall" }, { x: 5, y: 1, type: "wall" }, { x: 5, y: 2, type: "wall" },
        { x: 7, y: 3, type: "fire" }, { x: 7, y: 4, type: "fire" },
      ],
      collectibles: [
        { x: 2, y: 4, type: "star" },
        { x: 2, y: 2, type: "star" },
        { x: 4, y: 1, type: "star" },
        { x: 6, y: 1, type: "star" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Lightning maze! Path: right 3, up 2, right 2, down 3, right 2, up 1",
          vi: "Mê cung chớp! Đường: phải 3, lên 2, phải 2, xuống 3, phải 2, lên 1",
          pl: "Błyskawiczny labirynt! Ścieżka: prawo 3, góra 2, prawo 2, dół 3, prawo 2, góra 1",
        },
        expectedPattern: "for.*range",
        hints: [
          {
            en: "Tip: Count carefully: 3, turn, 2, turn, 2, turn, 3, turn, 2, turn, 1",
            vi: "Tip: Đếm cẩn thận: 3, quay, 2, quay, 2, quay, 3, quay, 2, quay, 1",
            pl: "Tip: Licz uważnie: 3, skręć, 2, skręć, 2, skręć, 3, skręć, 2, skręć, 1",
          },
        ],
        starterCode: { en: "# Fast thinking! Right 3, Up 2, Right 2, Down 3, Right 2, Up 1\n\n", vi: "# Suy nghĩ nhanh! Phải 3, Lên 2, Phải 2, Xuống 3, Phải 2, Lên 1\n\n", pl: "# Szybkie myślenie! Prawo 3, Góra 2, Prawo 2, Dół 3, Prawo 2, Góra 1\n\n" },
      },
    ],
    solution: "for i in range(3):\n    move_forward()\nturn_left()\nfor i in range(2):\n    move_forward()\nturn_right()\nfor i in range(2):\n    move_forward()\nturn_right()\nfor i in range(3):\n    move_forward()\nturn_left()\nfor i in range(2):\n    move_forward()\nturn_left()\nmove_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true, collectAll: true },
    xpReward: 320,
    optimalMoves: 18, // 3+turn+2+turn+2+turn+3+turn+2+turn+1 = 13 moves + 5 turns = 18
    theme: "space" as const,
    characterSprite: "robot" as const,
  },

  // ========================================
  // UNIT 4 EXPANSION: Master-Level Advanced Challenges
  // ========================================
  {
    id: "level-4-7",
    icon: "fi-rr-chess-king",
    title: { en: "Chess Knight", vi: "Mã Cờ", pl: "Skoczek Szachowy" },
    description: { en: "Move like a chess knight - L-shaped jumps!", vi: "Di chuyển như mã cờ - nhảy hình chữ L!", pl: "Poruszaj się jak skoczek szachowy - skoki w kształcie L!" },
    intro: {
      concept: { en: "Complex Movement Patterns", vi: "Mẫu Di Chuyển Phức Tạp", pl: "Złożone Wzory Ruchu" },
      why: { en: "Chess knight moves in an L-shape (2 forward + 1 sideways OR 1 forward + 2 sideways). This teaches advanced spatial thinking!", vi: "Mã cờ di chuyển theo hình chữ L (2 về phía trước + 1 sang ngang HOẶC 1 về phía trước + 2 sang ngang). Điều này dạy tư duy không gian nâng cao!", pl: "Skoczek szachowy porusza się w kształcie L (2 do przodu + 1 na bok LUB 1 do przodu + 2 na bok). To uczy zaawansowanego myślenia przestrzennego!" },
      howItWorks: [
        { en: "Each 'knight move' = move 2 in one direction, turn, move 1 perpendicular", vi: "Mỗi 'nước đi mã' = di chuyển 2 theo một hướng, quay, di chuyển 1 vuông góc", pl: "Każdy 'ruch skoczka' = 2 kroki w jednym kierunku, skręć, 1 krok prostopadle" },
        { en: "Make 4 knight moves to reach the goal", vi: "Thực hiện 4 nước đi mã để đến đích", pl: "Wykonaj 4 ruchy skoczka, aby dotrzeć do celu" },
        { en: "Pattern: right 2 + up 1, right 2 + down 1, right 1 + down 2, right 1 + down 2", vi: "Mẫu: phải 2 + lên 1, phải 2 + xuống 1, phải 1 + xuống 2, phải 1 + xuống 2", pl: "Wzór: prawo 2 + góra 1, prawo 2 + dół 1, prawo 1 + dół 2, prawo 1 + dół 2" },
        { en: "Each L-shape collects a gem!", vi: "Mỗi hình chữ L thu thập một viên ngọc!", pl: "Każdy kształt L zbiera klejnot!" },
      ],
      example: { en: "# Knight move pattern:\nfor i in range(2): move_forward()  # Right 2\nturn_left()\nmove_forward()                      # Up 1\nturn_right()\n# This completes ONE knight move!", vi: "# Mẫu nước đi mã:\nfor i in range(2): move_forward()  # Phải 2\nturn_left()\nmove_forward()                      # Lên 1\nturn_right()\n# Điều này hoàn thành MỘT nước đi mã!", pl: "# Wzór ruchu skoczka:\nfor i in range(2): move_forward()  # Prawo 2\nturn_left()\nmove_forward()                      # Góra 1\nturn_right()\n# To kończy JEDEN ruch skoczka!" },
    },
    grid: {
      width: 8,
      height: 7,
      characterStart: { x: 0, y: 3 },
      characterDirection: "right" as const,
      goals: [{ x: 6, y: 6, type: "flag" }],
      obstacles: [
        { x: 1, y: 3, type: "wall" }, { x: 2, y: 3, type: "wall" },
        { x: 3, y: 2, type: "wall" }, { x: 4, y: 2, type: "wall" },
        { x: 5, y: 4, type: "wall" },
      ],
      collectibles: [
        { x: 2, y: 2, type: "gem" },
        { x: 4, y: 4, type: "gem" },
        { x: 5, y: 6, type: "gem" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Move like a knight! Make 4 L-shaped moves: (2 right, 1 up), (2 right, 1 down), (1 right, 2 down), (1 right, 2 down)",
          vi: "Di chuyển như mã! Thực hiện 4 nước đi hình L: (2 phải, 1 lên), (2 phải, 1 xuống), (1 phải, 2 xuống), (1 phải, 2 xuống)",
          pl: "Poruszaj się jak skoczek! Wykonaj 4 ruchy w kształcie L: (2 prawo, 1 góra), (2 prawo, 1 dół), (1 prawo, 2 dół), (1 prawo, 2 dół)",
        },
        expectedPattern: "for.*range|move_forward|turn",
        hints: [
          {
            en: "Tip: Each knight move: move 2, turn, move 1, turn back. Repeat with different directions!",
            vi: "Tip: Mỗi nước đi mã: di chuyển 2, quay, di chuyển 1, quay lại. Lặp lại với các hướng khác nhau!",
            pl: "Tip: Każdy ruch skoczka: 2 kroki, skręć, 1 krok, skręć z powrotem. Powtórz z różnymi kierunkami!",
          },
        ],
        starterCode: { en: "# Chess knight moves - 4 L-shaped patterns!\n# Move 1: right 2, up 1\n# Move 2: right 2, down 1\n# Move 3: right 1, down 2\n# Move 4: right 1, down 2\n\n", vi: "# Nước đi mã - 4 mẫu hình L!\n# Nước 1: phải 2, lên 1\n# Nước 2: phải 2, xuống 1\n# Nước 3: phải 1, xuống 2\n# Nước 4: phải 1, xuống 2\n\n", pl: "# Ruchy skoczka - 4 wzory w kształcie L!\n# Ruch 1: prawo 2, góra 1\n# Ruch 2: prawo 2, dół 1\n# Ruch 3: prawo 1, dół 2\n# Ruch 4: prawo 1, dół 2\n\n" },
      },
    ],
    solution: "for i in range(2):\n    move_forward()\nturn_left()\nmove_forward()\nturn_right()\nfor i in range(2):\n    move_forward()\nturn_right()\nmove_forward()\nturn_left()\nmove_forward()\nturn_right()\nfor i in range(2):\n    move_forward()\nturn_left()\nmove_forward()\nturn_right()\nfor i in range(2):\n    move_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true },
    xpReward: 400,
    optimalMoves: 19, // Complex pattern with multiple turns
    theme: "crystal" as const,
    characterSprite: "robot" as const,
  },
  {
    id: "level-4-8",
    icon: "fi-rr-lock",
    title: { en: "The Labyrinth", vi: "Mê Cung Khổng Lồ", pl: "Labirynt" },
    description: { en: "The ultimate maze challenge - find your way out!", vi: "Thử thách mê cung tối thượng - tìm đường ra!", pl: "Najwyższewyzyanie labiryntowe - znajdź wyjście!" },
    intro: {
      concept: { en: "Extreme Problem Solving", vi: "Giải Quyết Vấn Đề Cực Đoan", pl: "Ekstremalne Rozwiązywanie Problemów" },
      why: { en: "The final test! This massive labyrinth requires EVERYTHING: planning, loops, turns, pattern recognition, and persistence!", vi: "Bài kiểm tra cuối cùng! Mê cung khổng lồ này yêu cầu MỌI THỨ: lập kế hoạch, vòng lặp, quay, nhận dạng mẫu, và sự kiên trì!", pl: "Ostatni test! Ten ogromny labirynt wymaga WSZYSTKIEGO: planowania, pętli, skrętów, rozpoznawania wzorów i wytrwałości!" },
      howItWorks: [
        { en: "Massive 9x9 maze with countless dead ends", vi: "Mê cung 9x9 khổng lồ với vô số ngõ cụt", pl: "Ogromny labirynt 9x9 z niezliczonymi ślepymi zaułkami" },
        { en: "Fire, walls, and water obstacles everywhere", vi: "Lửa, tường, và nước chướng ngại khắp nơi", pl: "Ogień, ściany i woda wszędzie" },
        { en: "Collect all 5 gems to prove mastery", vi: "Thu thập cả 5 viên ngọc để chứng minh sự thành thạo", pl: "Zbierz wszystkie 5 klejnotów, aby udowodnić mistrzostwo" },
        { en: "Solution requires 40+ commands - use loops wisely!", vi: "Giải pháp yêu cầu hơn 40 lệnh - dùng vòng lặp khôn ngoan!", pl: "Rozwiązanie wymaga ponad 40 poleceń - mądrze używaj pętli!" },
      ],
      example: { en: "# The Labyrinth - break it into sections:\n# Section 1: Navigate first corridor\n# Section 2: Turn and go through second passage\n# Section 3: Final sprint to goal\n# Use loops to save code!", vi: "# Mê Cung - chia thành các phần:\n# Phần 1: Điều hướng hành lang đầu tiên\n# Phần 2: Quay và đi qua lối đi thứ hai\n# Phần 3: Sprint cuối đến đích\n# Dùng vòng lặp để tiết kiệm code!", pl: "# Labirynt - podziel na sekcje:\n# Sekcja 1: Nawiguj pierwszy korytarz\n# Sekcja 2: Skręć i przejdź przez drugie przejście\n# Sekcja 3: Finalny sprint do celu\n# Używaj pętli aby oszczędzić kod!" },
    },
    grid: {
      width: 10,
      height: 10,
      characterStart: { x: 0, y: 0 },
      characterDirection: "right" as const,
      goals: [{ x: 9, y: 9, type: "gem" }],
      obstacles: [
        // Create a complex maze pattern
        { x: 1, y: 0, type: "wall" }, { x: 2, y: 0, type: "wall" }, { x: 3, y: 0, type: "wall" },
        { x: 5, y: 0, type: "wall" }, { x: 6, y: 0, type: "wall" }, { x: 7, y: 0, type: "wall" },
        { x: 0, y: 2, type: "wall" }, { x: 1, y: 2, type: "wall" }, { x: 2, y: 2, type: "wall" },
        { x: 4, y: 1, type: "fire" }, { x: 4, y: 2, type: "fire" }, { x: 4, y: 3, type: "fire" },
        { x: 6, y: 2, type: "wall" }, { x: 7, y: 2, type: "wall" }, { x: 8, y: 2, type: "wall" },
        { x: 2, y: 4, type: "fire" }, { x: 3, y: 4, type: "fire" },
        { x: 5, y: 4, type: "wall" }, { x: 6, y: 4, type: "wall" },
        { x: 8, y: 4, type: "fire" }, { x: 8, y: 5, type: "fire" },
        { x: 0, y: 6, type: "wall" }, { x: 1, y: 6, type: "wall" }, { x: 2, y: 6, type: "wall" },
        { x: 4, y: 6, type: "fire" }, { x: 4, y: 7, type: "fire" },
        { x: 6, y: 6, type: "wall" }, { x: 6, y: 7, type: "wall" },
        { x: 2, y: 8, type: "wall" }, { x: 3, y: 8, type: "wall" }, { x: 4, y: 8, type: "wall" },
        { x: 7, y: 8, type: "fire" }, { x: 8, y: 8, type: "fire" },
      ],
      collectibles: [
        { x: 0, y: 1, type: "gem" },
        { x: 4, y: 0, type: "gem" },
        { x: 9, y: 3, type: "gem" },
        { x: 3, y: 6, type: "gem" },
        { x: 7, y: 9, type: "gem" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "THE LABYRINTH! Plan your route through this massive maze. There's only one path - find it!",
          vi: "MÊ CUNG! Lập kế hoạch đường đi qua mê cung khổng lồ này. Chỉ có một đường - tìm nó!",
          pl: "LABIRYNT! Zaplanuj swoją trasę przez ten ogromny labirynt. Jest tylko jedna droga - znajdź ją!",
        },
        expectedPattern: "for.*range",
        hints: [
          {
            en: "Tip: Break it into sections: explore right wall, then navigate down, finally reach bottom-right",
            vi: "Tip: Chia thành các phần: khám phá tường phải, sau đó điều hướng xuống, cuối cùng đến dưới-phải",
            pl: "Tip: Podziel na sekcje: eksploruj prawą ścianę, potem nawiguj w dół, w końcu dotarj do dolnego-prawego rogu",
          },
        ],
        starterCode: { en: "# The ultimate challenge - The Labyrinth!\n# Take your time and plan each section\n# Use loops to simplify your code\n\n", vi: "# Thử thách tối thượng - Mê Cung!\n# Dành thời gian và lập kế hoạch từng phần\n# Dùng vòng lặp để đơn giản hóa code\n\n", pl: "# Najwyższe wyzwanie - Labirynt!\n# Poświęć czas i zaplanuj każdą sekcję\n# Używaj pętli, aby uprościć kod\n\n" },
      },
    ],
    solution: "turn_right()\nmove_forward()\nturn_left()\nfor i in range(4):\n    move_forward()\nturn_right()\nfor i in range(3):\n    move_forward()\nturn_right()\nfor i in range(2):\n    move_forward()\nturn_left()\nfor i in range(5):\n    move_forward()\nturn_left()\nfor i in range(3):\n    move_forward()\nturn_right()\nfor i in range(3):\n    move_forward()\nturn_right()\nmove_forward()\nturn_left()\nfor i in range(2):\n    move_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true, collectAll: true },
    xpReward: 600,
    optimalMoves: 32, // Extremely complex path
    theme: "dungeon" as const,
    characterSprite: "robot" as const,
  },
  {
    id: "level-4-9",
    icon: "fi-rr-check",
    title: { en: "Victory Lap", vi: "Vòng Quang Vinh", pl: "Okrążenie Zwycięstwa" },
    description: { en: "Celebrate your mastery with a victory lap!", vi: "Ăn mừng sự thành thạo với vòng quang vinh!", pl: "Świętuj swoje mistrzostwo okrążeniem zwycięstwa!" },
    intro: {
      concept: { en: "Mastery Celebration", vi: "Ăn Mừng Thành Thạo", pl: "Celebracja Mistrzostwa" },
      why: { en: "You've mastered everything! This final level is a victory lap - a challenging but FUN celebration of all you've learned!", vi: "Bạn đã thành thạo mọi thứ! Cấp độ cuối này là vòng quang vinh - một thử thách nhưng VUI để ăn mừng tất cả những gì bạn đã học!", pl: "Opanowałeś wszystko! Ten ostatni poziom to okrążenie zwycięstwa - wymagające ale FAJNE świętowanie wszystkiego czego się nauczyłeś!" },
      howItWorks: [
        { en: "Race around the perimeter of the map", vi: "Chạy vòng quanh chu vi bản đồ", pl: "Jedź dookoła obwodu mapy" },
        { en: "Collect ALL 8 stars (one on each side)", vi: "Thu thập TẤT CẢ 8 sao (một ở mỗi bên)", pl: "Zbierz WSZYSTKIE 8 gwiazd (jedna na każdej stronie)" },
        { en: "Make a complete lap: right 8, down 8, left 8, up 8", vi: "Hoàn thành vòng: phải 8, xuống 8, trái 8, lên 8", pl: "Wykonaj pełne okrążenie: prawo 8, dół 8, lewo 8, góra 8" },
        { en: "You're the champion! Enjoy this victory!", vi: "Bạn là nhà vô địch! Tận hưởng chiến thắng này!", pl: "Jesteś mistrzem! Ciesz się tym zwycięstwem!" },
      ],
      example: { en: "# Victory lap - run the perimeter:\nfor i in range(8): move_forward()  # Right 8\nturn_right()\nfor i in range(8): move_forward()  # Down 8\nturn_right()\nfor i in range(8): move_forward()  # Left 8\nturn_right()\nfor i in range(8): move_forward()  # Up 8", vi: "# Vòng quang vinh - chạy chu vi:\nfor i in range(8): move_forward()  # Phải 8\nturn_right()\nfor i in range(8): move_forward()  # Xuống 8\nturn_right()\nfor i in range(8): move_forward()  # Trái 8\nturn_right()\nfor i in range(8): move_forward()  # Lên 8", pl: "# Okrążenie zwycięstwa - biegnij po obwodzie:\nfor i in range(8): move_forward()  # Prawo 8\nturn_right()\nfor i in range(8): move_forward()  # Dół 8\nturn_right()\nfor i in range(8): move_forward()  # Lewo 8\nturn_right()\nfor i in range(8): move_forward()  # Góra 8" },
    },
    grid: {
      width: 9,
      height: 9,
      characterStart: { x: 0, y: 0 },
      characterDirection: "right" as const,
      goals: [{ x: 0, y: 0, type: "flag" }],
      obstacles: [],
      collectibles: [
        { x: 4, y: 0, type: "star" },
        { x: 8, y: 4, type: "star" },
        { x: 4, y: 8, type: "star" },
        { x: 0, y: 4, type: "star" },
        { x: 2, y: 0, type: "gem" },
        { x: 8, y: 2, type: "gem" },
        { x: 6, y: 8, type: "gem" },
        { x: 0, y: 6, type: "gem" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "VICTORY LAP! Run the perimeter: right 8, down 8, left 8, up 8 to return home!",
          vi: "VÒNG QUANG VINH! Chạy chu vi: phải 8, xuống 8, trái 8, lên 8 để trở về nhà!",
          pl: "OKRĄŻENIE ZWYCIĘSTWA! Biegnij po obwodzie: prawo 8, dół 8, lewo 8, góra 8, aby wrócić!",
        },
        expectedPattern: "for.*range.*8",
        hints: [
          {
            en: "Tip: Simple pattern: 8 steps, turn right, 8 steps, turn right, 8 steps, turn right, 8 steps!",
            vi: "Tip: Mẫu đơn giản: 8 bước, quay phải, 8 bước, quay phải, 8 bước, quay phải, 8 bước!",
            pl: "Tip: Prosty wzór: 8 kroków, skręć w prawo, 8 kroków, skręć w prawo, 8 kroków, skręć w prawo, 8 kroków!",
          },
        ],
        starterCode: { en: "# YOU DID IT! Now take a victory lap!\n# Right 8, Down 8, Left 8, Up 8\n\n", vi: "# BẠN ĐÃ LÀM ĐƯỢC! Bây giờ chạy vòng quang vinh!\n# Phải 8, Xuống 8, Trái 8, Lên 8\n\n", pl: "# UDAŁO CI SIĘ! Teraz wykonaj okrążenie zwycięstwa!\n# Prawo 8, Dół 8, Lewo 8, Góra 8\n\n" },
      },
    ],
    solution: "for i in range(8):\n    move_forward()\nturn_right()\nfor i in range(8):\n    move_forward()\nturn_right()\nfor i in range(8):\n    move_forward()\nturn_right()\nfor i in range(8):\n    move_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true, collectAll: true },
    xpReward: 1000,
    optimalMoves: 35, // 8+turn+8+turn+8+turn+8 = 32 moves + 3 turns = 35
    theme: "galaxy" as const,
    characterSprite: "robot" as const,
  },
];

// View states: 'levels' | 'intro' | 'game'
type ViewState = 'levels' | 'intro' | 'game';

// Simple animated grid preview component
function AnimatedGridPreview({ grid, level }: { grid: typeof DEMO_LEVELS[0]['grid'], level: typeof DEMO_LEVELS[0] }) {
  const [robotPos, setRobotPos] = useState({ x: grid.characterStart.x, y: grid.characterStart.y });
  const [robotDir, setRobotDir] = useState(grid.characterDirection);
  const [animStep, setAnimStep] = useState(0);
  
  // Simple animation loop
  useEffect(() => {
    const interval = setInterval(() => {
      setAnimStep(prev => (prev + 1) % 20);
    }, 500);
    return () => clearInterval(interval);
  }, []);
  
  // Reset position periodically for demo
  useEffect(() => {
    if (animStep === 0) {
      setRobotPos({ x: grid.characterStart.x, y: grid.characterStart.y });
      setRobotDir(grid.characterDirection);
    } else if (animStep < 10) {
      // Move robot towards goal
      const goal = grid.goals[0];
      if (goal) {
        setRobotPos(prev => ({
          x: prev.x < goal.x ? prev.x + 1 : prev.x > goal.x ? prev.x - 1 : prev.x,
          y: prev.y < goal.y ? prev.y + 1 : prev.y > goal.y ? prev.y - 1 : prev.y,
        }));
      }
    }
  }, [animStep, grid]);
  
  const directionRotation = {
    right: 0,
    down: 90,
    left: 180,
    up: 270,
  };

  return (
    <div className="p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-white font-bold text-lg flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-yellow-400" />
          Level Preview
        </h3>
        <span className="text-emerald-400 text-sm bg-emerald-500/20 px-3 py-1 rounded-full border border-emerald-500/30">Live Demo</span>
      </div>
      
      <div className="flex-1 flex items-center justify-center py-4">
        <div 
          className="grid gap-2 p-5 bg-slate-700/30 rounded-2xl border border-slate-600/30"
          style={{ 
            gridTemplateColumns: `repeat(${Math.min(grid.width, 8)}, minmax(0, 1fr))`,
          }}
        >
          {Array.from({ length: Math.min(grid.height, 6) * Math.min(grid.width, 8) }).map((_, i) => {
            const x = i % Math.min(grid.width, 8);
            const y = Math.floor(i / Math.min(grid.width, 8));
            const isRobot = robotPos.x === x && robotPos.y === y;
            const isGoal = grid.goals.some(g => g.x === x && g.y === y);
            const isObstacle = grid.obstacles.some(o => o.x === x && o.y === y);
            const isCollectible = grid.collectibles?.some(c => c.x === x && c.y === y);
            
            return (
              <div
                key={i}
                className={`
                  w-12 h-12 rounded-xl flex items-center justify-center text-2xl transition-all duration-300 border
                  ${isObstacle ? 'bg-red-500/20 border-red-500/30' : 'bg-slate-600/30 border-slate-500/20'}
                  ${isRobot ? 'ring-2 ring-cyan-400 ring-offset-2 ring-offset-slate-800 bg-cyan-500/20' : ''}
                  ${isGoal && !isRobot ? 'bg-green-500/20 border-green-500/30' : ''}
                `}
              >
                {isRobot && (
                  <div 
                    className="transition-transform duration-300 text-3xl flex items-center justify-center"
                    style={{ transform: `rotate(${directionRotation[robotDir]}deg)` }}
                  >
                    <i className="fi-rr-user-robot text-indigo-400" />
                  </div>
                )}
                {!isRobot && isGoal && <i className="fi-rr-flag text-3xl text-green-400 animate-pulse" />}
                {!isRobot && !isGoal && isCollectible && <i className="fi-sr-star text-2xl text-amber-400 animate-bounce" />}
                {!isRobot && !isGoal && !isCollectible && isObstacle && <i className="fi-rr-flame text-2xl text-red-500" />}
              </div>
            );
          })}
        </div>
      </div>
      
      {/* Command preview */}
      <div className="mt-4 bg-slate-700/30 rounded-2xl p-5 border border-slate-600/30">
        <p className="text-slate-400 text-sm font-medium mb-3">Available Commands:</p>
        <div className="flex flex-wrap gap-2">
          {level.availableCommands.map((cmd, i) => (
            <code key={i} className="px-3 py-1.5 bg-slate-800 rounded-lg text-green-400 text-sm font-mono border border-slate-600/50">
              {cmd}
            </code>
          ))}
        </div>
      </div>
    </div>
  );
}

// Unit configuration for the game
const UNITS_CONFIG = [
  { name: "Basic Movement", icon: "fi-rr-user-robot" },
  { name: "Pattern Recognition", icon: "fi-rr-user-robot" },
  { name: "Problem Solving", icon: "fi-rr-user-robot" },
  { name: "Advanced", icon: "fi-rr-user-robot" },
];

// Admin panel code removed; helper functions retained in other parts of file

// Helper function to get text based on current language
function getText(textOrTranslation: string | TranslatedText, language: Language): string {
  if (typeof textOrTranslation === 'string') return textOrTranslation;
  return textOrTranslation[language] || textOrTranslation.en;
}

// Helper function to get array of translated texts
function getTextArray(arr: (string | TranslatedText)[], language: Language): string[] {
  return arr.map(item => getText(item, language));
}

export default function GamePage() {
    // Game selection state - Pattern matching game removed
  const [viewState, setViewState] = useState<ViewState>('levels');
  const [selectedLevel, setSelectedLevel] = useState(0);
  const [completedLevels, setCompletedLevels] = useState<Record<string, { 
    stars: number; 
    completed: boolean; 
    moves?: number; 
    isOptimal?: boolean;
    xpEarned?: number;
  }>>({});
  // LINEAR PROGRESSION: Start with Unit 1, no "All Levels" option
  const [activeCategory, setActiveCategory] = useState(0);
  // Admin management UI moved to /admin panel
  const [lastAchievement, setLastAchievement] = useState<{ type: string; xp: number } | null>(null);
  // Mission briefing stepper state (must stay outside conditional renders)
  const [selectedStep, setSelectedStep] = useState(0);
  
  // Get global locale from i18n provider
  const { locale } = useI18n();
  const language: Language = locale;
  
  // Convex mutations for saving progress
  const saveProgressMutation = useMutation(api.functions.saveGameLevelProgress);
  const GAME_ID = "code-playground";
  
  // Load saved progress from Convex
  const savedProgress = useQuery(api.functions.getUserGameProgress, { gameId: GAME_ID });
  
  // Initialize completedLevels from Convex data
  useEffect(() => {
    if (savedProgress && savedProgress.length > 0) {
      const loadedProgress: Record<string, { 
        stars: number; 
        completed: boolean; 
        moves?: number; 
        isOptimal?: boolean;
        xpEarned?: number;
      }> = {};
      
      for (const progress of savedProgress) {
        loadedProgress[progress.levelId] = {
          stars: progress.bestStars,
          completed: progress.completed,
          moves: progress.bestMoves,
          isOptimal: progress.isOptimal,
          xpEarned: progress.xpEarned,
        };
      }
      
      setCompletedLevels(loadedProgress);
    }
  }, [savedProgress]);
  
  // Helper to get UI translations
  const t = (key: string): string => {
    const translation = UI_TRANSLATIONS[key];
    return translation ? translation[language] : key;
  };
  
  // Get current user to check if admin
  const { user, isLoading: userLoading } = useCurrentUser();
  const isAdmin = user?.role === 'admin';
  
  // Game access management - GAME_ID defined above for saveProgressMutation
  const userGameAccess = useQuery(api.functions.getUserGameAccess, { gameId: GAME_ID });
  // Admin controls removed from classes page; managed in Admin panel
  
  // Determine unlocked units based on game access
  const getUnlockedUnits = useCallback((): number[] => {
    // Admin has all unlocked
    if (isAdmin) return [0, 1, 2, 3];
    
    // DEMO MODE: Only Unit 1 is visible by default (first 5 levels are free trial)
    if (!userGameAccess || userGameAccess.length === 0) return [0];
    
    // Check for full game access (unitIndex: -1 means all units)
    const hasFullGameAccess = userGameAccess.some(
      access => access.unitIndex === -1 && 
      (!access.expiresAt || access.expiresAt > Date.now())
    );
    
    // If admin unlocked full game, show all units
    if (hasFullGameAccess) return [0, 1, 2, 3];
    
    // Otherwise, only Unit 1 is accessible
    return [0];
  }, [isAdmin, userGameAccess]);
  
  const unlockedUnits = getUnlockedUnits();

  const currentLevel = DEMO_LEVELS[selectedLevel];
  
  // Safety check: If level doesn't exist, go back to level select
  useEffect(() => {
    if (!currentLevel && viewState !== 'levels') {
      console.warn(`Invalid level index: ${selectedLevel}, resetting to levels view`);
      setViewState('levels');
      setSelectedLevel(0);
    }
  }, [currentLevel, selectedLevel, viewState]);

  // Only access intro after safety check
  const intro = currentLevel?.intro;

  // Reset mission step when switching levels
  useEffect(() => {
    setSelectedStep(0);
  }, [selectedLevel]);

  const handleLevelClick = (levelIndex: number) => {
    setSelectedLevel(levelIndex);
    setViewState('intro');
  };

  const handleStartGame = () => {
    setViewState('game');
  };

  const handleBackToLevels = () => {
    setViewState('levels');
  };

  const handleComplete = async (success: boolean, code: string, stars: number, moves?: number) => {
    if (success) {
      const optimalMoves = currentLevel.optimalMoves || 999;
      const isOptimal = moves !== undefined && moves <= optimalMoves;
      const isPerfect = stars === 3 && isOptimal;
      
      // Calculate XP: base + bonus for optimal + bonus for perfect
      let totalXP = currentLevel.xpReward;
      let bonusXP = 0;
      
      if (isOptimal) {
        bonusXP += Math.floor(currentLevel.xpReward * 0.25); // 25% bonus for optimal
      }
      if (isPerfect) {
        bonusXP += Math.floor(currentLevel.xpReward * 0.25); // Additional 25% for perfect (3 stars + optimal)
      }
      
      totalXP += bonusXP;
      
      // Show achievement notification
      if (isPerfect) {
        setLastAchievement({ type: 'perfect', xp: bonusXP });
        setTimeout(() => setLastAchievement(null), 4000);
      } else if (isOptimal) {
        setLastAchievement({ type: 'optimal', xp: bonusXP });
        setTimeout(() => setLastAchievement(null), 4000);
      }
      
      // Save progress to Convex (this also updates user XP and checks achievements)
      try {
        await saveProgressMutation({
          gameId: GAME_ID,
          levelId: currentLevel.id,
          stars,
          moves,
          isOptimal,
          xpEarned: totalXP,
        });
      } catch (error) {
        console.error("Failed to save progress:", error);
      }
      
      // Update local state
      setCompletedLevels((prev) => ({
        ...prev,
        [currentLevel.id]: { 
          stars, 
          completed: true,
          moves,
          isOptimal,
          xpEarned: totalXP,
        },
      }));
      // NO AUTO-ADVANCE - Victory Modal in CodePlaygroundGame handles this via onNextLevel
    }
  };

  // Handle next level from Victory Modal
  const handleNextLevel = useCallback(() => {
    if (selectedLevel < DEMO_LEVELS.length - 1) {
      setSelectedLevel(selectedLevel + 1);
      setViewState('intro');
    } else {
      setViewState('levels');
    }
  }, [selectedLevel]);

  // Handle replay from Victory Modal
  const handleReplay = useCallback(() => {
    // Force re-render by toggling view states
    setViewState('levels');
    setTimeout(() => {
      setViewState('game');
    }, 50);
  }, []);

  const units = [
    { name: "Basic Movement", subtitle: "Learn to control the robot", levels: [12, 13, 14, 15, 16, 0, 1, 2, 26, 27], color: "from-blue-500 to-cyan-500", bgColor: "bg-blue-500", glowColor: "rgba(59, 130, 246, 0.5)", lightBg: "bg-blue-50", textColor: "text-blue-600", iconClass: "fi-rr-user-robot", borderColor: "border-blue-400" },
    { name: "Pattern Recognition", subtitle: "Spot repeating patterns", levels: [17, 18, 19, 3, 4, 8, 28, 29, 30], color: "from-purple-500 to-pink-500", bgColor: "bg-purple-500", glowColor: "rgba(168, 85, 247, 0.5)", lightBg: "bg-purple-50", textColor: "text-purple-600", iconClass: "fi-rr-user-robot", borderColor: "border-purple-400" },
    { name: "Problem Solving", subtitle: "Find the best path", levels: [20, 21, 22, 5, 6, 9, 31, 32, 33], color: "from-orange-500 to-red-500", bgColor: "bg-orange-500", glowColor: "rgba(249, 115, 22, 0.5)", lightBg: "bg-orange-50", textColor: "text-orange-600", iconClass: "fi-rr-user-robot", borderColor: "border-orange-400" },
    { name: "Advanced", subtitle: "Master all skills", levels: [23, 24, 25, 7, 10, 11, 34, 35, 36], color: "from-amber-500 to-yellow-500", bgColor: "bg-amber-500", glowColor: "rgba(245, 158, 11, 0.5)", lightBg: "bg-amber-50", textColor: "text-amber-600", iconClass: "fi-rr-user-robot", borderColor: "border-amber-400" },
  ];

  const unitIndexForSelected = units.findIndex(u => u.levels.includes(selectedLevel));
  const unitForSelected = units[unitIndexForSelected] || units[0];
  const levelNumberInUnit = unitForSelected.levels.indexOf(selectedLevel) + 1;

  const stepData = useMemo(() => [
    { id: 0, title: 'Mission Overview', icon: Target, content: intro.why },
    { id: 1, title: 'Tactical Intel', icon: Shield, content: intro.howItWorks },
    { id: 2, title: 'Command Reference', icon: Terminal, content: intro.example },
    { id: 3, title: 'Field Preview', icon: Eye, content: 'grid' }
  ], [intro]);

  // Calculate total XP using Global User Progress (Game + Missions)
  const totalXP = user?.progress?.totalXP || 0;

  /* 
  // OLD LOCAL CALCULATION (Game Only) -> Removed to combine XP sources
  const totalXP = useMemo(() => {
    return Object.entries(completedLevels).reduce((sum, [levelId, data]) => {
      // Use xpEarned if available (includes bonuses), otherwise fallback to base XP
      if (data.xpEarned) return sum + data.xpEarned;
      const level = DEMO_LEVELS.find(l => l.id === levelId);
      return sum + (level?.xpReward || 0);
    }, 0);
  }, [completedLevels]);
  */
  
  const totalStars = Object.values(completedLevels).reduce((sum, l) => sum + l.stars, 0);
  
  // Get current and next title based on XP
  const currentTitle = useMemo(() => getCurrentTitle(totalXP), [totalXP]);
  const nextTitle = useMemo(() => getNextTitle(totalXP), [totalXP]);
  const xpToNextTitle = nextTitle ? nextTitle.minXP - totalXP : 0;
  const titleProgress = nextTitle ? ((totalXP - currentTitle.minXP) / (nextTitle.minXP - currentTitle.minXP)) * 100 : 100;

  // LINEAR PROGRESSION: Get levels for active category (NO "All Levels" option)
  const displayLevels = units[activeCategory]?.levels || [];

  // STRICT LINEAR PROGRESSION with FREE DEMO (first 5 levels)
  const isLevelLocked = (levelIndex: number): boolean => {
    // Admin has everything unlocked
    if (isAdmin) return false;
    
    // Find which unit this level belongs to
    const unitIndex = units.findIndex(u => u.levels.includes(levelIndex));
    
    // Get all levels that come before this one in the global sequence
    const allLevelsInOrder: number[] = [];
    for (let i = 0; i <= unitIndex; i++) {
      allLevelsInOrder.push(...units[i].levels);
    }
    
    // Find the position of current level in the global sequence
    const globalPosition = allLevelsInOrder.indexOf(levelIndex);
    
    // FREE DEMO: First 5 levels (positions 0-4) are always unlocked for everyone
    if (globalPosition < 5) {
      // Still need to check linear progression within the demo
      if (globalPosition === 0) return false;
      
      // Check if previous demo levels are completed
      for (let i = 0; i < globalPosition; i++) {
        const prevLevelIndex = allLevelsInOrder[i];
        const prevLevelId = DEMO_LEVELS[prevLevelIndex]?.id;
        
        if (prevLevelId && !completedLevels[prevLevelId]?.completed) {
          return true; // Previous demo level NOT completed
        }
      }
      return false; // Demo level unlocked
    }
    
    // LEVEL 6+ (position 5+): Requires full game access from admin
    const hasFullGameAccess = userGameAccess?.some(
      access => access.unitIndex === -1 && 
      (!access.expiresAt || access.expiresAt > Date.now())
    );
    
    if (!hasFullGameAccess) {
      return true; // Locked - need admin to unlock full game
    }
    
    // Has full game access - check linear progression
    for (let i = 0; i < globalPosition; i++) {
      const prevLevelIndex = allLevelsInOrder[i];
      const prevLevelId = DEMO_LEVELS[prevLevelIndex]?.id;
      
      if (prevLevelId && !completedLevels[prevLevelId]?.completed) {
        return true; // Previous level NOT completed
      }
    }
    
    return false; // Unlocked and can progress
  };
  
  // Helper to check if a unit is locked
  const isUnitLocked = (unitIndex: number): boolean => {
    if (isAdmin) return false;
    
    // Unit 1 (index 0) is always visible (demo)
    if (unitIndex === 0) return false;
    
    // Units 2-4 require full game access from admin
    const hasFullGameAccess = userGameAccess?.some(
      access => access.unitIndex === -1 && 
      (!access.expiresAt || access.expiresAt > Date.now())
    );
    
    return !hasFullGameAccess;
  };

  // ==================== MISSION CONTROL - RESPONSIVE INTERFACE ====================
  if (viewState === 'levels') {
    return (
      <div className="bg-[#020617] min-h-screen w-full">
        <motion.div 
          key="game-levels"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="h-screen w-full flex flex-col overflow-hidden"
        >
          {/* Atmospheric Grid SVG */}
          <svg width="100%" height="100%" className="absolute inset-0 opacity-[0.08] pointer-events-none">
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
              <circle cx="0" cy="0" r="1" fill="white" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        
          {/* MAIN CONTENT - RESPONSIVE GRID */}
          <main className="flex-1 flex flex-col overflow-y-auto h-full relative">
            {/* Circuit Mesh Background */}
            <div className="absolute inset-0 z-0 opacity-50">
               <CircuitMeshBackground />
            </div>
          
          {/* COMMAND BAR - Responsive header */}
          <header className="shrink-0 px-6 pt-8 lg:pt-12 pb-4 lg:pb-6 relative z-10">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 lg:gap-0 mb-4 lg:mb-8">
              <div className="flex flex-col lg:flex-row gap-3 lg:gap-4 lg:items-center">
                <h1 className="text-xl lg:text-3xl font-black tracking-tighter text-white uppercase">GAME HUB</h1>
                <div className="hidden lg:block h-8 w-px bg-white/10" />
                <span className="hidden lg:inline-block text-slate-500 font-mono text-sm tracking-widest">
                  SECTOR: {activeCategory === 0 ? 'ALPHA' : activeCategory === 1 ? 'BETA' : activeCategory === 2 ? 'GAMMA' : 'DELTA'}
                </span>
              </div>
              
              {/* Stats - Compact on mobile */}
              <div className="flex items-center gap-3 lg:gap-6">
                <div className="flex items-center gap-1.5 lg:gap-2 text-xs lg:text-sm">
                  <Trophy className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-indigo-400" />
                  <span className="text-slate-400 font-mono">{Object.keys(completedLevels).length}/{DEMO_LEVELS.length}</span>
                </div>
                <div className="flex items-center gap-1.5 lg:gap-2 text-xs lg:text-sm">
                  <Zap className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-purple-400" />
                  <span className="text-slate-400 font-mono">{totalXP} XP</span>
                </div>
                <div className="flex items-center gap-1.5 lg:gap-2 text-xs lg:text-sm">
                  <span className="text-yellow-400">★</span>
                  <span className="text-slate-400 font-mono">{totalStars}</span>
                </div>
              </div>
            </div>
          </header>

          {/* RESPONSIVE GRID AREA - Scrollable on mobile, fills remaining space on desktop */}
          <section className="flex-1 lg:overflow-hidden px-6 pb-20 lg:pb-6 relative z-10">
            {/* No access message */}
            {unlockedUnits.length === 0 && !isAdmin && (
              <div className="h-full flex flex-col items-center justify-center py-8">
                <div className="w-16 h-16 lg:w-24 lg:h-24 bg-slate-800/80 rounded-full flex items-center justify-center mb-4 lg:mb-6 border border-slate-700">
                  <Lock className="w-8 h-8 lg:w-12 lg:h-12 text-slate-500" />
                </div>
                <h3 className="text-lg lg:text-2xl font-bold text-white mb-2 lg:mb-3">Access Required</h3>
                <p className="text-slate-400 text-center max-w-md text-sm">
                  Contact your teacher to unlock missions
                </p>
              </div>
            )}

            {/* HIGH-DENSITY MISSION GRID - Responsive columns */}
            {(unlockedUnits.length > 0 || isAdmin) && (
              <TooltipProvider>
                <div className="lg:h-full flex flex-wrap content-start items-center justify-center gap-6 lg:gap-8 pb-4 lg:pb-0 overflow-y-auto">
                  {displayLevels.map((levelIndex) => {
                    const level = DEMO_LEVELS[levelIndex];
                    if (!level) return null;
                    
                    const isCompleted = completedLevels[level.id]?.completed;
                    const stars = completedLevels[level.id]?.stars || 0;
                    const isLocked = isLevelLocked(levelIndex);
                    const unitIdx = units.findIndex(u => u.levels.includes(levelIndex));
                    const unitForLevel = units[unitIdx] || units[0];
                    const levelNumberInUnit = unitForLevel.levels.indexOf(levelIndex) + 1;
                    const stageNumber = `${unitIdx + 1}-${levelNumberInUnit}`;
                    
                    // Calculate global position for tooltip message
                    const allLevelsInOrder: number[] = [];
                    for (let i = 0; i <= unitIdx; i++) {
                      allLevelsInOrder.push(...units[i].levels);
                    }
                    const globalPosition = allLevelsInOrder.indexOf(levelIndex);
                    
                    // Get flat color icon based on unit type
                    const getIconClass = () => {
                      if (unitIdx === 0) return "fi-rr-arrow-right text-blue-400";
                      if (unitIdx === 1) return "fi-rr-spinner text-purple-400";
                      if (unitIdx === 2) return "fi-rr-puzzle-piece text-green-400";
                      if (unitIdx === 3) return "fi-rr-trophy text-yellow-400";
                      return "fi-rr-user-robot text-indigo-400";
                    };
                    
                    return (
                      <Tooltip key={`${level.id}-${levelIndex}`}>
                        <TooltipTrigger asChild>
                          <button
                            onClick={() => !isLocked && handleLevelClick(levelIndex)}
                            disabled={isLocked}
                            className={`
                              w-36 h-44 rounded-lg bg-slate-900/80 border border-white/10 
                              flex flex-col items-center justify-center group cursor-pointer relative
                              transition-all duration-300 overflow-hidden backdrop-blur-md
                              ${isLocked 
                                ? 'opacity-40 cursor-not-allowed grayscale' 
                                : 'hover:border-indigo-500 hover:shadow-[0_0_25px_rgba(99,102,241,0.3)] hover:-translate-y-1'
                              }
                            `}
                          >
                            {/* Node Header - Stage Number */}
                            <div className="absolute top-0 inset-x-0 h-8 border-b border-white/5 bg-white/5 flex items-center justify-center">
                                <span className="text-[10px] text-slate-400 font-mono font-bold tracking-widest uppercase">
                                  Node {stageNumber}
                                </span>
                            </div>
                            
                            {/* Center Icon */}
                            <div className="flex-1 flex items-center justify-center relative w-full group-hover:scale-110 transition-transform duration-500">
                                <div className={`absolute inset-0 bg-radial-gradient from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                                <i className={`${getIconClass()} text-3xl lg:text-4xl relative z-10 drop-shadow-[0_0_15px_rgba(99,102,241,0.5)]`} />
                            </div>
                            
                            {/* Stars indicator */}
                            {isCompleted && stars > 0 && (
                              <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1">
                                {[...Array(stars)].map((_, i) => (
                                  <span key={i} className="text-yellow-400 text-[10px] drop-shadow-[0_0_5px_rgba(250,204,21,0.8)]">★</span>
                                ))}
                              </div>
                            )}
                            
                            {/* Lock overlay with central icon */}
                            {isLocked && (
                              <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] rounded-lg flex items-center justify-center">
                                <Lock className="w-8 h-8 text-slate-500" />
                              </div>
                            )}
                            
                            {/* Completion/Active indicator */}
                            {(!isLocked) && (
                              <div className={`absolute top-2 right-2 w-2 h-2 rounded-full ${isCompleted ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]' : 'bg-blue-400 animate-pulse shadow-[0_0_8px_rgba(96,165,250,0.8)]'}`} />
                            )}
                          </button>
                        </TooltipTrigger>
                        <TooltipContent side="top" className="bg-slate-800/95 border-indigo-500/30 hidden lg:block">
                          <div className="p-2">
                            <p className="font-bold text-indigo-400">{getText(level.title, language)}</p>
                            <p className="text-xs text-slate-300">{getText(level.description, language)}</p>
                            <p className="text-xs text-slate-500 mt-1">XP: {level.xpReward}</p>
                            {isLocked && (
                              <p className="text-xs text-red-400 mt-1">
                                {globalPosition < 5 
                                  ? "🔒 Complete previous level to unlock"
                                  : "🔒 Full game access required - Contact teacher"}
                              </p>
                            )}
                          </div>
                        </TooltipContent>
                      </Tooltip>
                    );
                  })}
                </div>
              </TooltipProvider>
            )}
          </section>

          {/* SECTOR TOGGLE - Footer with backdrop blur */}
          <footer className="fixed bottom-0 left-0 right-0 h-16 lg:h-20 border-t border-white/5 flex items-center justify-center gap-4 lg:gap-8 z-40 bg-slate-900/80 backdrop-blur-xl px-4 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
            {/* Sector A Button (Unit 1) */}
            <button 
              onClick={() => setActiveCategory(0)} // Sector A = Unit 1
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all shrink-0 ${
                activeCategory === 0
                  ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 shadow-[0_0_15px_rgba(99,102,241,0.2)]' 
                  : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
              }`}
            >
              <div className={`w-1.5 h-1.5 lg:w-2 lg:h-2 rounded-full ${activeCategory === 0 ? 'bg-indigo-400 animate-pulse' : 'bg-slate-600'}`} />
              <div className="flex flex-col items-start leading-none">
                <span className="text-[8px] lg:text-[10px] opacity-50 tracking-widest font-mono">SECTOR</span>
                <span className="text-xs lg:text-sm font-bold tracking-wider">ALPHA</span>
              </div>
            </button>
            
            {/* Sector B Button (Unit 2) */}
            <button 
              onClick={() => setActiveCategory(1)} // Sector B = Unit 2
              disabled={isUnitLocked(1)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all shrink-0 ${
                activeCategory === 1
                  ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30 shadow-[0_0_15px_rgba(168,85,247,0.2)]' 
                  : isUnitLocked(1) 
                    ? 'opacity-30 cursor-not-allowed grayscale' 
                    : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
              }`}
            >
              <div className={`w-1.5 h-1.5 lg:w-2 lg:h-2 rounded-full ${activeCategory === 1 ? 'bg-purple-400 animate-pulse' : 'bg-slate-600'}`} />
              <div className="flex flex-col items-start leading-none">
                <span className="text-[8px] lg:text-[10px] opacity-50 tracking-widest font-mono">SECTOR</span>
                <span className="text-xs lg:text-sm font-bold tracking-wider">BETA</span>
              </div>
            </button>

            {/* Sector C Button (Unit 3) */}
            <button 
              onClick={() => setActiveCategory(2)} // Sector C = Unit 3
              disabled={isUnitLocked(2)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all shrink-0 ${
                activeCategory === 2
                  ? 'bg-orange-500/20 text-orange-300 border border-orange-500/30 shadow-[0_0_15px_rgba(249,115,22,0.2)]' 
                  : isUnitLocked(2) 
                    ? 'opacity-30 cursor-not-allowed grayscale' 
                    : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
              }`}
            >
              <div className={`w-1.5 h-1.5 lg:w-2 lg:h-2 rounded-full ${activeCategory === 2 ? 'bg-orange-400 animate-pulse' : 'bg-slate-600'}`} />
              <div className="flex flex-col items-start leading-none">
                <span className="text-[8px] lg:text-[10px] opacity-50 tracking-widest font-mono">SECTOR</span>
                <span className="text-xs lg:text-sm font-bold tracking-wider">GAMMA</span>
              </div>
            </button>

            {/* Sector D Button (Unit 4) */}
            <button 
              onClick={() => setActiveCategory(3)} // Sector D = Unit 4
              disabled={isUnitLocked(3)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all shrink-0 ${
                activeCategory === 3
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 shadow-[0_0_15px_rgba(245,158,11,0.2)]' 
                  : isUnitLocked(3) 
                    ? 'opacity-30 cursor-not-allowed grayscale' 
                    : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
              }`}
            >
              <div className={`w-1.5 h-1.5 lg:w-2 lg:h-2 rounded-full ${activeCategory === 3 ? 'bg-amber-400 animate-pulse' : 'bg-slate-600'}`} />
              <div className="flex flex-col items-start leading-none">
                <span className="text-[8px] lg:text-[10px] opacity-50 tracking-widest font-mono">SECTOR</span>
                <span className="text-xs lg:text-sm font-bold tracking-wider">DELTA</span>
              </div>
            </button>
          </footer>
        </main>
      </motion.div>
    </div>
    );
  }

  // ==================== MISSION BRIEFING SCREEN ====================
  if (viewState === 'intro') {
    // Safety check
    if (!currentLevel || !intro) {
      return (
        <div className="bg-slate-900 min-h-screen w-full">
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <p className="text-slate-400 mb-4">Loading level data...</p>
              <Button onClick={() => setViewState('levels')}>Back to Mission Hub</Button>
            </div>
          </div>
        </div>
      );
    }
    
    return (
      <div className="bg-[#0A1628] min-h-screen w-full">
        <div className="h-full w-full relative overflow-hidden">
          <CircuitMeshBackground />
        
          {/* Scanline overlay animation */}
          <div className="absolute inset-0 pointer-events-none z-50 opacity-20">
            <div className="absolute inset-0 bg-linear-to-b from-transparent via-indigo-500/10 to-transparent h-24 animate-scan" 
                 style={{ 
                   animation: 'scan 4s linear infinite',
                   background: 'linear-gradient(180deg, transparent 0%, rgba(99, 102, 241, 0.1) 50%, transparent 100%)'
                 }} />
          </div>
          
          <div className="relative z-10 h-full flex items-center justify-center p-4 lg:p-8">
            {/* Back button - floating */}
            <Button
              variant="ghost"
              onClick={handleBackToLevels}
              className="absolute top-4 left-4 text-slate-400 hover:text-white font-medium group bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 hover:border-slate-600"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform mr-2" />
              Back
            </Button>
            
            {/* The Hologram Frame - Mission Briefing Container */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="w-full max-w-6xl mx-auto bg-indigo-950/40 backdrop-blur-2xl rounded-3xl border border-indigo-500/30 shadow-2xl shadow-indigo-500/20 overflow-hidden"
            >
              {/* Mission Header - Commander Badge */}
              <div className="relative bg-linear-to-r from-indigo-600/30 via-purple-600/30 to-indigo-600/30 px-6 py-4 border-b border-indigo-500/30">
                <div className="flex items-center gap-4">
                  {/* Sproutly Bot SVG Icon */}
                  <div className="w-14 h-14 bg-indigo-500/20 backdrop-blur-sm rounded-xl flex items-center justify-center border border-indigo-400/30 shadow-lg">
                    <i className="fi-rr-user-robot text-3xl text-indigo-300" />
                  </div>
                  <div className="flex-1">
                    <p className="text-indigo-300 text-xs font-bold uppercase tracking-wider mb-1 flex items-center gap-2">
                      <span className="inline-block w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                      Mission Intel: Level {levelNumberInUnit}
                    </p>
                    <h1 className="text-2xl lg:text-3xl font-black text-white tracking-tight">
                      {getText(currentLevel.title, language).toUpperCase()}
                    </h1>
                  </div>
                  <div className="bg-indigo-500/20 backdrop-blur-sm px-4 py-2 rounded-xl border border-indigo-400/30">
                    <div className="text-emerald-400 font-bold flex items-center gap-2">
                      <Zap className="w-5 h-5" />
                      <span>{currentLevel.xpReward} XP</span>
                    </div>
                  </div>
                </div>
                
                {/* Mission Status Badge */}
                <div className="mt-3 flex items-center gap-3">
                  <span className="text-indigo-200 text-sm">{getText(intro.concept, language)}</span>
                  <div className="h-1 flex-1 bg-indigo-900/50 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${((selectedStep + 1) / stepData.length) * 100}%` }}
                      className="h-full bg-linear-to-r from-indigo-500 to-purple-500"
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                  <span className="text-indigo-400 text-xs font-bold">{selectedStep + 1}/{stepData.length}</span>
                </div>
              </div>
              
              {/* Dual-Pane Layout */}
              <div className="grid lg:grid-cols-5 min-h-[60vh]">
                {/* LEFT PANE: Command Console (Step Navigator) */}
                <div className="lg:col-span-2 border-r border-indigo-500/20 bg-slate-900/30 p-6 overflow-y-auto">
                  <h2 className="text-indigo-300 text-sm font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
                    <Terminal className="w-4 h-4" />
                    Mission Phases
                  </h2>
                  
                  <div className="space-y-3">
                    {stepData.map((step, index) => {
                      const Icon = step.icon;
                      const isActive = selectedStep === index;
                      const isCompleted = selectedStep > index;
                      
                      return (
                        <motion.button
                          key={step.id}
                          onClick={() => setSelectedStep(index)}
                          whileHover={{ scale: 1.02, x: 4 }}
                          whileTap={{ scale: 0.98 }}
                          className={`w-full text-left p-4 rounded-xl border transition-all duration-300 ${
                            isActive 
                              ? 'bg-indigo-500/20 border-indigo-400/50 shadow-lg shadow-indigo-500/20' 
                              : isCompleted
                              ? 'bg-emerald-500/10 border-emerald-500/30 hover:border-emerald-500/50'
                              : 'bg-slate-800/40 border-slate-700/30 hover:border-slate-600/50'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            {/* Status Icon */}
                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${
                              isActive 
                                ? 'bg-indigo-500/30 border border-indigo-400/50' 
                                : isCompleted
                                ? 'bg-emerald-500/20 border border-emerald-500/30'
                                : 'bg-slate-700/50 border border-slate-600/30'
                            }`}>
                              {isCompleted ? (
                                <Check className="w-5 h-5 text-emerald-400" />
                              ) : (
                                <Icon className={`w-5 h-5 ${isActive ? 'text-indigo-300' : 'text-slate-400'}`} />
                              )}
                            </div>
                            
                            {/* Step Info */}
                            <div className="flex-1">
                              <p className={`text-xs font-bold uppercase tracking-wider mb-1 ${
                                isActive ? 'text-indigo-300' : isCompleted ? 'text-emerald-300' : 'text-slate-500'
                              }`}>
                                Phase {index + 1}
                              </p>
                              <p className={`text-sm font-bold ${
                                isActive ? 'text-white' : isCompleted ? 'text-emerald-100' : 'text-slate-300'
                              }`}>
                                {step.title}
                              </p>
                            </div>
                            
                            {/* Active Indicator */}
                            {isActive && (
                              <motion.div 
                                layoutId="activeIndicator"
                                className="w-2 h-2 bg-indigo-400 rounded-full"
                                initial={false}
                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                              />
                            )}
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>
                  
                  {/* Optimal Challenge Badge */}
                  {currentLevel.optimalMoves && (
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                      className="mt-6 bg-linear-to-br from-amber-500/10 to-orange-500/10 border border-amber-500/30 rounded-xl p-4"
                    >
                      <div className="flex items-center gap-2 text-amber-300 text-xs font-bold uppercase tracking-wider mb-2">
                        <Award className="w-4 h-4" />
                        Elite Challenge
                      </div>
                      <p className="text-slate-200 text-sm">
                        Optimal: <span className="text-amber-300 font-bold">{currentLevel.optimalMoves}</span> moves
                      </p>
                      <p className="text-slate-400 text-xs mt-1">
                        Complete with 3 stars for bonus XP!
                      </p>
                    </motion.div>
                  )}
                </div>
                
                {/* RIGHT PANE: Visual Intel (Dynamic Content) */}
                <div className="lg:col-span-3 bg-slate-900/20 p-6 overflow-y-auto">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={selectedStep}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                      className="h-full"
                    >
                      {/* Step 0: Mission Overview */}
                      {selectedStep === 0 && (
                        <div className="space-y-6">
                          <div className="flex items-center gap-3 mb-4">
                            <Target className="w-8 h-8 text-indigo-400" />
                            <h2 className="text-2xl font-bold text-white">Mission Overview</h2>
                          </div>
                          
                          <div className="bg-indigo-500/10 border border-indigo-500/30 rounded-2xl p-6 backdrop-blur-sm">
                            <p className="text-slate-200 text-lg leading-relaxed">
                              {getText(intro.why, language)}
                            </p>
                          </div>
                          
                          <div className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-6">
                            <h3 className="text-indigo-300 font-bold mb-3 flex items-center gap-2">
                              <Flag className="w-5 h-5" />
                              Primary Objective
                            </h3>
                            <p className="text-slate-300 leading-relaxed">
                              {getText(currentLevel.steps[0].instruction, language)}
                            </p>
                          </div>
                        </div>
                      )}
                      
                      {/* Step 1: Tactical Intel */}
                      {selectedStep === 1 && (
                        <div className="space-y-4">
                          <div className="flex items-center gap-3 mb-4">
                            <Shield className="w-8 h-8 text-purple-400" />
                            <h2 className="text-2xl font-bold text-white">Tactical Intel</h2>
                          </div>
                          
                          {intro.howItWorks.map((item, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: i * 0.1 }}
                              className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-5 hover:border-purple-500/50 hover:bg-slate-800/60 transition-all group"
                            >
                              <div className="flex items-start gap-4">
                                <div className="w-10 h-10 bg-linear-to-br from-purple-500 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                                  {i + 1}
                                </div>
                                <p className="text-slate-200 leading-relaxed pt-1.5">
                                  {getText(item, language)}
                                </p>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      )}
                      
                      {/* Step 2: Command Reference */}
                      {selectedStep === 2 && (
                        <div className="space-y-6">
                          <div className="flex items-center gap-3 mb-4">
                            <Terminal className="w-8 h-8 text-emerald-400" />
                            <h2 className="text-2xl font-bold text-white">Command Reference</h2>
                          </div>
                          
                          <div className="bg-slate-950/80 border border-emerald-500/30 rounded-2xl p-6 backdrop-blur-sm overflow-x-auto">
                            <pre className="text-emerald-400 font-mono text-sm leading-relaxed">
                              {getText(intro.example, language)}
                            </pre>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-3">
                            {currentLevel.availableCommands.slice(0, 4).map((cmd, i) => (
                              <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-4 hover:border-emerald-500/50 transition-all"
                              >
                                <code className="text-emerald-400 font-mono text-sm font-bold">
                                  {cmd}
                                </code>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      {/* Step 3: Field Preview */}
                      {selectedStep === 3 && (
                        <div className="space-y-4">
                          <div className="flex items-center gap-3 mb-4">
                            <Eye className="w-8 h-8 text-cyan-400" />
                            <h2 className="text-2xl font-bold text-white">Field Preview</h2>
                          </div>
                          
                          <div className="bg-slate-800/40 border border-cyan-500/30 rounded-2xl overflow-hidden">
                            <AnimatedGridPreview grid={currentLevel.grid} level={currentLevel} />
                          </div>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
              
              {/* Bottom Action Bar */}
              <div className="border-t border-indigo-500/20 bg-slate-900/40 px-6 py-4 flex items-center justify-between">
                {/* Navigation Buttons */}
                <div className="flex items-center gap-2">
                  <Button
                    onClick={() => setSelectedStep(Math.max(0, selectedStep - 1))}
                    disabled={selectedStep === 0}
                    variant="ghost"
                    className="text-slate-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="w-5 h-5 mr-1" />
                    Previous
                  </Button>
                  
                  {selectedStep < stepData.length - 1 ? (
                    <Button
                      onClick={() => setSelectedStep(Math.min(stepData.length - 1, selectedStep + 1))}
                      className="bg-indigo-600/80 hover:bg-indigo-500 text-white border-indigo-500/50"
                    >
                      Next
                      <ChevronRight className="w-5 h-5 ml-1" />
                    </Button>
                  ) : null}
                </div>
                
                {/* INITIATE MISSION Button - Shimmer Effect */}
                <motion.button
                  onClick={handleStartGame}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative px-8 py-4 bg-linear-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white font-black text-lg rounded-2xl shadow-2xl shadow-emerald-500/40 border border-emerald-400/30 overflow-hidden group"
                >
                  {/* Shimmer overlay */}
                  <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                  
                  <div className="relative flex items-center gap-3">
                    <Play className="w-6 h-6" fill="white" />
                    <span>INITIATE MISSION</span>
                  </div>
                </motion.button>
              </div>
            </motion.div>
          </div>
        
          <style jsx>{`
            @keyframes scan {
              0% {
                transform: translateY(-100%);
              }
              100% {
                transform: translateY(100vh);
              }
            }
            .animate-scan {
              animation: scan 4s linear infinite;
            }
          `}</style>
        </div>
      </div>
    );
  }

  // ==================== GAME SCREEN ====================
  // Safety check for game view
  if (!currentLevel) {
    return (
      <div className="bg-slate-900 min-h-screen w-full">
        <div className="h-full flex items-center justify-center">
          <div className="text-center">
            <p className="text-slate-400 mb-4">Level data not found</p>
            <Button onClick={() => { setViewState('levels'); setSelectedLevel(0); }}>
              Back to Mission Hub
            </Button>
          </div>
        </div>
      </div>
    );
  }
  
  const unit = unitForSelected;
  
  return (
    <div className="bg-slate-900 min-h-screen w-full">
      <div className="h-full w-full flex flex-col overflow-hidden">
        {/* Game takes full remaining space - NO colored header stripe */}
        <div className="flex-1 min-h-0 overflow-hidden">
          <CodePlaygroundGame
            key={currentLevel.id}
            title={getText(currentLevel.title, language)}
            description={getText(currentLevel.description, language)}
            grid={currentLevel.grid}
            steps={currentLevel.steps.map(step => ({
              ...step,
              starterCode: typeof step.starterCode === 'object' 
                ? getText(step.starterCode, language) 
                : step.starterCode,
            }))}
            solution={currentLevel.solution}
            availableCommands={currentLevel.availableCommands}
            successConditions={currentLevel.successConditions}
            xpReward={currentLevel.xpReward}
            language={language}
            theme={currentLevel.theme}
            characterSprite={currentLevel.characterSprite}
            levelNumber={levelNumberInUnit}
            unitName={getText({ en: unit.name, vi: unit.name, pl: unit.name }, language)}
            categoryName={getText({ en: unit.subtitle, vi: unit.subtitle, pl: unit.subtitle }, language)}
            onComplete={handleComplete}
            onNextLevel={handleNextLevel}
            onReplay={handleReplay}
            onBack={handleBackToLevels}
          />
        </div>
      </div>
    </div>
  );
}
