"use client";

import { CodePlaygroundGame } from "@/components/learning/code-playground-game";
import { PatternMatchingGame } from "@/components/learning/pattern-matching-game";
import { UnifiedSidebar } from "@/components/layout/unified-sidebar";
import { Button } from "@/components/ui/button";
import { useState, useEffect, useCallback, useMemo } from "react";
import { ArrowLeft, Play, Lightbulb, Code, Target, BookOpen, ChevronRight, Sparkles, Trophy, Zap, Lock, Shield, Users, Settings2, UserPlus, X, Check, Award, Crown, Medal, Star } from "lucide-react";
import { useCurrentUser } from "@/hooks/use-current-user";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { Id } from "../../../convex/_generated/dataModel";
import { useI18n } from "@/providers/i18n-provider";
import { Locale } from "@/lib/i18n";
import Link from "next/link";

// ============================================
// TITLE/RANK SYSTEM
// ============================================
interface Title {
  id: string;
  name: TranslatedText;
  minXP: number;
  icon: string;
  color: string;
  description: TranslatedText;
}

const TITLES: Title[] = [
  { id: "novice", name: { en: "Novice Coder", vi: "Lập Trình Viên Mới", pl: "Nowicjusz" }, minXP: 0, icon: "🌱", color: "text-slate-400", description: { en: "Just starting your coding journey", vi: "Mới bắt đầu hành trình lập trình", pl: "Dopiero zaczynasz przygodę z kodem" } },
  { id: "apprentice", name: { en: "Code Apprentice", vi: "Học Viên Code", pl: "Uczeń Kodu" }, minXP: 100, icon: "📚", color: "text-green-400", description: { en: "Learning the basics", vi: "Đang học những điều cơ bản", pl: "Uczysz się podstaw" } },
  { id: "explorer", name: { en: "Logic Explorer", vi: "Nhà Thám Hiểm Logic", pl: "Odkrywca Logiki" }, minXP: 300, icon: "🔍", color: "text-blue-400", description: { en: "Exploring the world of code", vi: "Khám phá thế giới code", pl: "Odkrywasz świat kodu" } },
  { id: "solver", name: { en: "Problem Solver", vi: "Người Giải Quyết Vấn Đề", pl: "Rozwiązywacz Problemów" }, minXP: 600, icon: "🧩", color: "text-purple-400", description: { en: "You can tackle challenges!", vi: "Bạn có thể vượt qua thử thách!", pl: "Możesz pokonywać wyzwania!" } },
  { id: "developer", name: { en: "Junior Developer", vi: "Lập Trình Viên Junior", pl: "Młodszy Programista" }, minXP: 1000, icon: "💻", color: "text-cyan-400", description: { en: "Building real skills", vi: "Xây dựng kỹ năng thực sự", pl: "Budujesz prawdziwe umiejętności" } },
  { id: "engineer", name: { en: "Code Engineer", vi: "Kỹ Sư Code", pl: "Inżynier Kodu" }, minXP: 1500, icon: "⚙️", color: "text-orange-400", description: { en: "Crafting elegant solutions", vi: "Tạo ra giải pháp tinh tế", pl: "Tworzysz eleganckie rozwiązania" } },
  { id: "architect", name: { en: "Logic Architect", vi: "Kiến Trúc Sư Logic", pl: "Architekt Logiki" }, minXP: 2500, icon: "🏗️", color: "text-pink-400", description: { en: "Designing complex systems", vi: "Thiết kế hệ thống phức tạp", pl: "Projektujesz złożone systemy" } },
  { id: "master", name: { en: "Code Master", vi: "Bậc Thầy Code", pl: "Mistrz Kodu" }, minXP: 4000, icon: "🎓", color: "text-amber-400", description: { en: "Mastery achieved!", vi: "Đã đạt đến sự thành thạo!", pl: "Osiągnąłeś mistrzostwo!" } },
  { id: "wizard", name: { en: "Code Wizard", vi: "Phù Thủy Code", pl: "Czarodziej Kodu" }, minXP: 6000, icon: "🧙", color: "text-violet-400", description: { en: "Magic with every line", vi: "Ma thuật trong từng dòng code", pl: "Magia w każdej linijce" } },
  { id: "legend", name: { en: "Coding Legend", vi: "Huyền Thoại Lập Trình", pl: "Legenda Programowania" }, minXP: 10000, icon: "👑", color: "text-yellow-400", description: { en: "A true programming legend!", vi: "Một huyền thoại lập trình thực sự!", pl: "Prawdziwa legenda programowania!" } },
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
    title: {
      en: "🚀 First Steps",
      vi: "🚀 Bước Đầu Tiên",
      pl: "🚀 Pierwsze Kroki"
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
            en: "💡 Type: for i in range(5):\n    Then on the next line (with 4 spaces): move_forward()",
            vi: "💡 Gõ: for i in range(5):\n    Sau đó ở dòng tiếp (với 4 dấu cách): move_forward()",
            pl: "💡 Wpisz: for i in range(5):\n    Potem w następnej linii (z 4 spacjami): move_forward()",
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
    title: {
      en: "🔄 Turn & Move",
      vi: "🔄 Quay & Di Chuyển",
      pl: "🔄 Obrót i Ruch"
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
            en: "💡 Use two loops:\nfor i in range(4):\n    move_forward()\nturn_right()\nfor i in range(4):\n    move_forward()",
            vi: "💡 Sử dụng hai vòng lặp:\nfor i in range(4):\n    move_forward()\nturn_right()\nfor i in range(4):\n    move_forward()",
            pl: "💡 Użyj dwóch pętli:\nfor i in range(4):\n    move_forward()\nturn_right()\nfor i in range(4):\n    move_forward()"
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
    title: { en: "🧱 First Obstacle", vi: "🧱 Vật Cản Đầu Tiên", pl: "🧱 Pierwsza Przeszkoda" },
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
            en: "💡 Path: right 3 → turn_left() → up 2 → turn_right() → right 2 → turn_right() → down 2",
            vi: "💡 Đường đi: phải 3 → turn_left() → lên 2 → turn_right() → phải 2 → turn_right() → xuống 2",
            pl: "💡 Ścieżka: prawo 3 → turn_left() → góra 2 → turn_right() → prawo 2 → turn_right() → dół 2",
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
    title: { en: "📐 The L-Shape", vi: "📐 Hình Chữ L", pl: "📐 Kształt L" },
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
            en: "💡 Two loops with a turn between them!",
            vi: "💡 Hai vòng lặp với một lần quay giữa chúng!",
            pl: "💡 Dwie pętle z obrotem między nimi!",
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
    characterSprite: "explorer" as const,
  },
  {
    id: "level-2-2",
    title: { en: "🌀 The Spiral", vi: "🌀 Đường Xoắn Ốc", pl: "🌀 Spirala" },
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
            en: "💡 After each loop, add turn_right(). The pattern is: 6, 5, 5, 3, 3, 1, 1",
            vi: "💡 Sau mỗi vòng lặp, thêm turn_right(). Mẫu là: 6, 5, 5, 3, 3, 1, 1",
            pl: "💡 Po każdej pętli dodaj turn_right(). Wzór: 6, 5, 5, 3, 3, 1, 1",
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
    characterSprite: "explorer" as const,
  },

  // UNIT 3: Problem Solving & Optimization
  {
    id: "level-3-1",
    title: { en: "🏃 The Shortcut", vi: "🏃 Đường Tắt", pl: "🏃 Skrót" },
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
            en: "💡 Take the top path: right 2, up 2, right 3, down 2, right 1",
            vi: "💡 Đi đường trên: phải 2, lên 2, phải 3, xuống 2, phải 1",
            pl: "💡 Idź górą: prawo 2, góra 2, prawo 3, dół 2, prawo 1",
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
    title: { en: "🧩 The Zigzag", vi: "🧩 Đường Zigzag", pl: "🧩 Zygzak" },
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
            en: "💡 Start by turning right (to face down), then follow the zigzag pattern",
            vi: "💡 Bắt đầu bằng cách quay phải (để quay xuống), sau đó theo mẫu zigzag",
            pl: "💡 Zacznij od skrętu w prawo (aby stanąć twarzą w dół), potem podążaj za wzorem zygzaka",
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
    characterSprite: "astronaut" as const,
  },

  // UNIT 4: Advanced Challenges
  {
    id: "level-4-1",
    title: { en: "🏆 The Gauntlet", vi: "🏆 Thử Thách Cuối", pl: "🏆 Rękawica" },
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
            en: "💡 Simple path: turn_left(), up 2, turn_right(), right 8, turn_right(), down 2",
            vi: "💡 Đường đơn giản: turn_left(), lên 2, turn_right(), phải 8, turn_right(), xuống 2",
            pl: "💡 Prosta ścieżka: turn_left(), góra 2, turn_right(), prawo 8, turn_right(), dół 2",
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
    characterSprite: "explorer" as const,
  },

  // ========================================
  // ADDITIONAL LEVELS - More challenges!
  // ========================================

  // UNIT 2 EXPANSION: Pattern Recognition - Level 5
  {
    id: "level-2-3",
    title: { en: "📐 Spiral Inward", vi: "📐 Xoắn Ốc Vào Trong", pl: "📐 Spirala do Środka" },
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
            en: "💡 After each segment, turn_right() to change direction",
            vi: "💡 Sau mỗi đoạn, turn_right() để đổi hướng",
            pl: "💡 Po każdym segmencie użyj turn_right() aby zmienić kierunek",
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
    title: { en: "🧩 The Shortcut", vi: "🧩 Đường Tắt", pl: "🧩 Skrót" },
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
            en: "💡 The top path (row 0) is clear! Go up 2, right 7, down 2",
            vi: "💡 Đường phía trên (hàng 0) trống! Lên 2, phải 7, xuống 2",
            pl: "💡 Górna ścieżka (rząd 0) jest pusta! Góra 2, prawo 7, dół 2",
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
    title: { en: "🏆 Diamond Collector", vi: "🏆 Người Thu Thập Kim Cương", pl: "🏆 Zbieracz Diamentów" },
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
            en: "💡 Right 4, down 4, left 4, up 2, right 2 - this visits all corners!",
            vi: "💡 Phải 4, xuống 4, trái 4, lên 2, phải 2 - đi qua tất cả góc!",
            pl: "💡 Prawo 4, dół 4, lewo 4, góra 2, prawo 2 - odwiedza wszystkie rogi!",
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
    characterSprite: "explorer" as const,
  },

  // UNIT 4 EXPANSION: Advanced - Level 10
  {
    id: "level-4-3",
    title: { en: "🏆 Master Challenge", vi: "🏆 Thử Thách Bậc Thầy", pl: "🏆 Wyzwanie Mistrzowskie" },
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
            en: "💡 Top path is safest: turn_left(), up 3, turn_right(), right 6, turn_right(), down 3",
            vi: "💡 Đường trên an toàn nhất: turn_left(), lên 3, turn_right(), phải 6, turn_right(), xuống 3",
            pl: "💡 Górna ścieżka jest najbezpieczniejsza: turn_left(), góra 3, turn_right(), prawo 6, turn_right(), dół 3",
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
    characterSprite: "explorer" as const,
  },

  // ========================================
  // NEW LEVELS - EXPANDED CURRICULUM
  // ========================================

  // ===== BASIC MOVEMENT EXPANSION (Unit 1 - indices 12-16) =====
  {
    id: "level-1-4",
    title: { en: "🐣 Baby Steps", vi: "🐣 Bước Đi Đầu Tiên", pl: "🐣 Pierwsze Kroki" },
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
            en: "💡 Just type: move_forward()",
            vi: "💡 Chỉ cần gõ: move_forward()",
            pl: "💡 Po prostu wpisz: move_forward()",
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
    title: { en: "🚶 Walking Straight", vi: "🚶 Đi Thẳng", pl: "🚶 Chodzenie Prosto" },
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
            en: "💡 Write move_forward() on line 1, then again on line 2, then again on line 3",
            vi: "💡 Viết move_forward() ở dòng 1, sau đó lại ở dòng 2, rồi ở dòng 3",
            pl: "💡 Napisz move_forward() w linii 1, potem znowu w linii 2, potem w linii 3",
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
    title: { en: "↪️ Your First Turn", vi: "↪️ Lượt Quay Đầu Tiên", pl: "↪️ Twój Pierwszy Skręt" },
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
            en: "💡 First: turn_right() Then: move_forward()",
            vi: "💡 Đầu tiên: turn_right() Sau đó: move_forward()",
            pl: "💡 Najpierw: turn_right() Potem: move_forward()",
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
    title: { en: "🔲 The Square Corner", vi: "🔲 Góc Vuông", pl: "🔲 Kwadratowy Róg" },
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
            en: "💡 Write: move_forward() twice, then turn_right(), then move_forward() twice more",
            vi: "💡 Viết: move_forward() hai lần, sau đó turn_right(), rồi move_forward() hai lần nữa",
            pl: "💡 Napisz: move_forward() dwa razy, potem turn_right(), potem move_forward() jeszcze dwa razy",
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
    title: { en: "🔁 Loop Introduction", vi: "🔁 Giới Thiệu Vòng Lặp", pl: "🔁 Wprowadzenie do Pętli" },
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
            en: "💡 for i in range(4):\n    move_forward()\n\nDon't forget the 4 spaces!",
            vi: "💡 for i in range(4):\n    move_forward()\n\nĐừng quên 4 dấu cách!",
            pl: "💡 for i in range(4):\n    move_forward()\n\nNie zapomnij o 4 spacjach!",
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
    title: { en: "🔢 Count & Move", vi: "🔢 Đếm & Di Chuyển", pl: "🔢 Licz i Ruszaj" },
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
            en: "💡 First loop: for i in range(4): move_forward()\nThen: turn_right()\nSecond loop: for i in range(3): move_forward()",
            vi: "💡 Vòng lặp 1: for i in range(4): move_forward()\nSau đó: turn_right()\nVòng lặp 2: for i in range(3): move_forward()",
            pl: "💡 Pierwsza pętla: for i in range(4): move_forward()\nPotem: turn_right()\nDruga pętla: for i in range(3): move_forward()",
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
    characterSprite: "astronaut" as const,
  },
  {
    id: "level-2-5",
    title: { en: "📦 Box Pattern", vi: "📦 Mẫu Hình Hộp", pl: "📦 Wzór Pudełka" },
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
            en: "💡 Repeat 4 times: go 3 steps, then turn right",
            vi: "💡 Lặp lại 4 lần: đi 3 bước, rồi quay phải",
            pl: "💡 Powtórz 4 razy: idź 3 kroki, potem skręć w prawo",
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
    characterSprite: "astronaut" as const,
  },
  {
    id: "level-2-6",
    title: { en: "🪜 Staircase", vi: "🪜 Cầu Thang", pl: "🪜 Schody" },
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
            en: "💡 Pattern: move_forward(), turn_right(), move_forward(), turn_left() - repeat this 4 times!",
            vi: "💡 Mẫu: move_forward(), turn_right(), move_forward(), turn_left() - lặp lại 4 lần!",
            pl: "💡 Wzór: move_forward(), turn_right(), move_forward(), turn_left() - powtórz 4 razy!",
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
    characterSprite: "explorer" as const,
  },

  // ===== PROBLEM SOLVING EXPANSION (Unit 3 - indices 20-22) =====
  {
    id: "level-3-4",
    title: { en: "🚧 Obstacle Course", vi: "🚧 Đường Đua Vượt Chướng Ngại", pl: "🚧 Tor Przeszkód" },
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
            en: "💡 Path: right 2, turn down, down 2, turn right, right 2, turn up, up 1, turn right, right 2",
            vi: "💡 Đường: phải 2, quay xuống, xuống 2, quay phải, phải 2, quay lên, lên 1, quay phải, phải 2",
            pl: "💡 Ścieżka: prawo 2, skręć dół, dół 2, skręć prawo, prawo 2, skręć góra, góra 1, skręć prawo, prawo 2",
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
    characterSprite: "explorer" as const,
  },
  {
    id: "level-3-5",
    title: { en: "💎 Gem Hunter", vi: "💎 Thợ Săn Ngọc", pl: "💎 Łowca Klejnotów" },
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
            en: "💡 Efficient route: right 4 (both top gems), down 3, left 4, collect gem, right 5 to flag",
            vi: "💡 Lộ trình hiệu quả: phải 4 (cả hai ngọc trên), xuống 3, trái 4, lấy ngọc, phải 5 đến cờ",
            pl: "💡 Efektywna trasa: prawo 4 (oba górne klejnoty), dół 3, lewo 4, zbierz klejnot, prawo 5 do flagi",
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
    characterSprite: "explorer" as const,
  },
  {
    id: "level-3-6",
    title: { en: "🌊 Water & Fire", vi: "🌊 Nước & Lửa", pl: "🌊 Woda i Ogień" },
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
            en: "💡 Simple solution: for i in range(6): move_forward()",
            vi: "💡 Giải pháp đơn giản: for i in range(6): move_forward()",
            pl: "💡 Proste rozwiązanie: for i in range(6): move_forward()",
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
    characterSprite: "explorer" as const,
  },

  // ===== ADVANCED EXPANSION (Unit 4 - indices 23-25) =====
  {
    id: "level-4-4",
    title: { en: "🏰 Castle Maze", vi: "🏰 Mê Cung Lâu Đài", pl: "🏰 Labirynt Zamku" },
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
            en: "💡 Start facing down (turn_right), then follow the path around walls",
            vi: "💡 Bắt đầu hướng xuống (turn_right), rồi đi theo đường quanh tường",
            pl: "💡 Zacznij twarzą w dół (turn_right), potem podążaj wokół ścian",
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
    characterSprite: "explorer" as const,
  },
  {
    id: "level-4-5",
    title: { en: "⚡ Speed Run", vi: "⚡ Chạy Tốc Độ", pl: "⚡ Wyścig Prędkości" },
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
            en: "💡 Optimal: for i in range(6): move_forward() then turn_right() then for i in range(6): move_forward()",
            vi: "💡 Tối ưu: for i in range(6): move_forward() rồi turn_right() rồi for i in range(6): move_forward()",
            pl: "💡 Optymalne: for i in range(6): move_forward() potem turn_right() potem for i in range(6): move_forward()",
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
    characterSprite: "astronaut" as const,
  },
  {
    id: "level-4-6",
    title: { en: "👑 Grand Finale", vi: "👑 Trận Chung Kết", pl: "👑 Wielki Finał" },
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
            en: "💡 Safest path (top): turn_left(), up 3, turn_right(), right 8, turn_right(), down 3",
            vi: "💡 Đường an toàn nhất (trên): turn_left(), lên 3, turn_right(), phải 8, turn_right(), xuống 3",
            pl: "💡 Najbezpieczniejsza ścieżka (góra): turn_left(), góra 3, turn_right(), prawo 8, turn_right(), dół 3",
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
    characterSprite: "astronaut" as const,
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
        <span className="text-slate-400 text-sm bg-slate-700/50 px-3 py-1 rounded-full">Auto-playing...</span>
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
                  <span 
                    className="transition-transform duration-300 text-3xl"
                    style={{ transform: `rotate(${directionRotation[robotDir]}deg)` }}
                  >
                    🤖
                  </span>
                )}
                {!isRobot && isGoal && <span className="animate-pulse text-3xl">🚩</span>}
                {!isRobot && !isGoal && isCollectible && <span className="animate-bounce text-2xl">⭐</span>}
                {!isRobot && !isGoal && !isCollectible && isObstacle && <span className="text-2xl">🔥</span>}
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
  { name: "Basic Movement", icon: "🚀" },
  { name: "Pattern Recognition", icon: "📐" },
  { name: "Problem Solving", icon: "🧩" },
  { name: "Advanced", icon: "🏆" },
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
    // Game selection state
    const [selectedGame, setSelectedGame] = useState<'code' | 'pattern'>('code');
  const [viewState, setViewState] = useState<ViewState>('levels');
  const [selectedLevel, setSelectedLevel] = useState(0);
  const [completedLevels, setCompletedLevels] = useState<Record<string, { 
    stars: number; 
    completed: boolean; 
    moves?: number; 
    isOptimal?: boolean;
    xpEarned?: number;
  }>>({});
  const [activeCategory, setActiveCategory] = useState(0);
  // Admin management UI moved to /admin panel
  const [lastAchievement, setLastAchievement] = useState<{ type: string; xp: number } | null>(null);
  
  // Get global locale from i18n provider
  const { locale } = useI18n();
  const language: Language = locale;
  
  // Helper to get UI translations
  const t = (key: string): string => {
    const translation = UI_TRANSLATIONS[key];
    return translation ? translation[language] : key;
  };
  
  // Get current user to check if admin
  const { user, isLoading: userLoading } = useCurrentUser();
  const isAdmin = user?.role === 'admin';
  
  // Game access management
  const GAME_ID = "code-playground";
  const userGameAccess = useQuery(api.functions.getUserGameAccess, { gameId: GAME_ID });
  // Admin controls removed from classes page; managed in Admin panel
  
  // Determine unlocked units based on game access
  const getUnlockedUnits = useCallback((): number[] => {
    // Admin has all unlocked
    if (isAdmin) return [0, 1, 2, 3];
    
    // Default: Unit 1 (Basic Movement) is ALWAYS unlocked for everyone
    if (!userGameAccess || userGameAccess.length === 0) return [0];
    
    // Check for "all units" access (-1)
    const hasAllAccess = userGameAccess.some(
      access => access.unitIndex === -1 && 
      (!access.expiresAt || access.expiresAt > Date.now())
    );
    if (hasAllAccess) return [0, 1, 2, 3];
    
    // Get specific unlocked units (NO default free units)
    const unlockedIndices = new Set<number>();
    userGameAccess.forEach(access => {
      if (!access.expiresAt || access.expiresAt > Date.now()) {
        unlockedIndices.add(access.unitIndex);
      }
    });
    
    return Array.from(unlockedIndices).sort();
  }, [isAdmin, userGameAccess]);
  
  const unlockedUnits = getUnlockedUnits();

  const currentLevel = DEMO_LEVELS[selectedLevel];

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

  const handleComplete = (success: boolean, code: string, stars: number, moves?: number) => {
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
      setTimeout(() => {
        if (selectedLevel < DEMO_LEVELS.length - 1) {
          setSelectedLevel(selectedLevel + 1);
          setViewState('intro');
        } else {
          setViewState('levels');
        }
      }, 3000);
    }
  };

  const units = [
    { name: "Basic Movement", subtitle: "Learn to control the robot", levels: [12, 13, 14, 15, 16, 0, 1, 2], color: "from-blue-500 to-cyan-500", bgColor: "bg-blue-500", lightBg: "bg-blue-50", textColor: "text-blue-600", icon: "🚀", borderColor: "border-blue-400" },
    { name: "Pattern Recognition", subtitle: "Spot repeating patterns", levels: [17, 18, 19, 3, 4, 8], color: "from-purple-500 to-pink-500", bgColor: "bg-purple-500", lightBg: "bg-purple-50", textColor: "text-purple-600", icon: "📐", borderColor: "border-purple-400" },
    { name: "Problem Solving", subtitle: "Find the best path", levels: [20, 21, 22, 5, 6, 9], color: "from-orange-500 to-red-500", bgColor: "bg-orange-500", lightBg: "bg-orange-50", textColor: "text-orange-600", icon: "🧩", borderColor: "border-orange-400" },
    { name: "Advanced", subtitle: "Master all skills", levels: [23, 24, 25, 7, 10, 11], color: "from-amber-500 to-yellow-500", bgColor: "bg-amber-500", lightBg: "bg-amber-50", textColor: "text-amber-600", icon: "🏆", borderColor: "border-amber-400" },
  ];

  // Calculate total XP including bonuses
  const totalXP = useMemo(() => {
    return Object.entries(completedLevels).reduce((sum, [levelId, data]) => {
      // Use xpEarned if available (includes bonuses), otherwise fallback to base XP
      if (data.xpEarned) return sum + data.xpEarned;
      const level = DEMO_LEVELS.find(l => l.id === levelId);
      return sum + (level?.xpReward || 0);
    }, 0);
  }, [completedLevels]);
  
  const totalStars = Object.values(completedLevels).reduce((sum, l) => sum + l.stars, 0);
  
  // Get current and next title based on XP
  const currentTitle = useMemo(() => getCurrentTitle(totalXP), [totalXP]);
  const nextTitle = useMemo(() => getNextTitle(totalXP), [totalXP]);
  const xpToNextTitle = nextTitle ? nextTitle.minXP - totalXP : 0;
  const titleProgress = nextTitle ? ((totalXP - currentTitle.minXP) / (nextTitle.minXP - currentTitle.minXP)) * 100 : 100;

  // Get levels for active category or all levels
  const displayLevels = activeCategory === -1 
    ? DEMO_LEVELS.map((_, i) => i)
    : units[activeCategory]?.levels || [];

  // Helper function to check if a level is locked
  const isLevelLocked = (levelIndex: number): boolean => {
    // Admin has everything unlocked
    if (isAdmin) return false;
    
    // Find which unit this level belongs to
    const unitIndex = units.findIndex(u => u.levels.includes(levelIndex));
    
    // Check if the unit is unlocked
    if (!unlockedUnits.includes(unitIndex)) return true;
    
    // The very first level in Unit 1 (index 12 = "Baby Steps") is ALWAYS unlocked
    if (levelIndex === 12) return false;
    
    // Within an unlocked unit, check if previous level in THAT UNIT is completed
    const currentUnit = units[unitIndex];
    const levelPositionInUnit = currentUnit.levels.indexOf(levelIndex);
    
    // If it's the first level of this unit, it's unlocked (unit is unlocked)
    if (levelPositionInUnit === 0) return false;
    
    // Check if the previous level IN THIS UNIT is completed
    const prevLevelIndexInUnit = currentUnit.levels[levelPositionInUnit - 1];
    const prevLevelId = DEMO_LEVELS[prevLevelIndexInUnit]?.id;
    
    if (prevLevelId && !completedLevels[prevLevelId]?.completed) {
      return true; // Previous level in this unit not completed
    }
    
    return false;
  };
  
  // Helper to check if a unit is locked
  const isUnitLocked = (unitIndex: number): boolean => {
    if (isAdmin) return false;
    return !unlockedUnits.includes(unitIndex);
  };

  // ==================== LEVEL SELECTION SCREEN ====================
  if (viewState === 'levels') {
    return (
      <div className="flex h-screen bg-[#0A1628]">
        <UnifiedSidebar />
        <main className="flex-1 overflow-y-auto">
          {/* Animated background */}
          <AnimatedBackground />
          <div className="relative z-10">
            {/* ===== GAME SELECTION UI ===== */}
            <div className="px-8 pt-8">
              <div className="max-w-7xl mx-auto">
                <div className="flex gap-6 justify-center mb-8">
                  <Button
                    variant={selectedGame === 'code' ? 'default' : 'outline'}
                    size="lg"
                    className={`text-lg font-bold transition-all ${
                      selectedGame === 'code' 
                        ? 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg shadow-emerald-500/30 scale-105 border-2 border-emerald-400' 
                        : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                    }`}
                    onClick={() => setSelectedGame('code')}
                  >
                    <span className="mr-2">🤖</span> Code Playground
                  </Button>
                  <Button
                    variant={selectedGame === 'pattern' ? 'default' : 'outline'}
                    size="lg"
                    className={`text-lg font-bold transition-all ${
                      selectedGame === 'pattern' 
                        ? 'bg-purple-500 hover:bg-purple-600 text-white shadow-lg shadow-purple-500/30 scale-105 border-2 border-purple-400' 
                        : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                    }`}
                    onClick={() => setSelectedGame('pattern')}
                  >
                    <span className="mr-2">🧩</span> Pattern Matching Game
                  </Button>
                </div>
              </div>
            </div>
            {/* ===== HERO SECTION ===== */}
            {selectedGame === 'pattern' ? (
              <>
                {/* ===== PATTERN MATCHING GAME HERO SECTION ===== */}
                <div className="px-8 pt-10 pb-8">
                  <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                      {/* Left: Title & Description */}
                      <div className="flex-1 text-center lg:text-left">
                        <div className="flex items-center gap-4 justify-center lg:justify-start mb-4">
                          <div className="w-20 h-20 bg-gradient-to-br from-purple-400 to-pink-500 rounded-3xl flex items-center justify-center text-5xl shadow-2xl shadow-purple-500/30">
                            🧩
                          </div>
                          <div>
                            <h1 className="text-4xl lg:text-5xl font-black text-white drop-shadow-lg">
                              Pattern Master
                            </h1>
                            <p className="text-lg text-slate-400 mt-1">
                              Master Python patterns through interactive challenges
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      {/* Right: Stats */}
                      <div className="flex gap-4 flex-wrap justify-center items-center">
                        {/* Levels Completed */}
                        <div className="bg-slate-800/80 backdrop-blur-md rounded-2xl px-6 py-4 border border-slate-700/50 min-w-[180px] hover:bg-slate-700/80 transition-colors">
                          <div className="flex items-center gap-2 text-slate-400 text-sm mb-2">
                            <Trophy className="w-4 h-4" />
                            <span>Levels Completed</span>
                          </div>
                          <p className="text-3xl font-black text-white">0/8</p>
                        </div>
                        
                        {/* Total XP */}
                        <div className="bg-slate-800/80 backdrop-blur-md rounded-2xl px-6 py-4 border border-slate-700/50 min-w-[180px] hover:bg-slate-700/80 transition-colors">
                          <div className="flex items-center gap-2 text-slate-400 text-sm mb-2">
                            <Zap className="w-4 h-4" />
                            <span>Total XP</span>
                          </div>
                          <p className="text-3xl font-black text-purple-400">0</p>
                        </div>
                        
                        {/* Total Stars */}
                        <div className="bg-slate-800/80 backdrop-blur-md rounded-2xl px-6 py-4 border border-slate-700/50 min-w-[180px] hover:bg-slate-700/80 transition-colors">
                          <div className="flex items-center gap-2 text-slate-400 text-sm mb-2">
                            <Star className="w-4 h-4" />
                            <span>Total Stars</span>
                          </div>
                          <p className="text-3xl font-black text-yellow-400">0</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Pattern Matching levels will be shown here - similar to Code Playground levels */}
                <div className="px-8 pb-20">
                  <div className="max-w-7xl mx-auto">
                    <div className="bg-slate-800/40 backdrop-blur-xl rounded-3xl p-8 border border-slate-700/50">
                      <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                        <Sparkles className="w-6 h-6 text-purple-400" />
                        Pattern Challenges
                      </h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {/* Level cards would go here - for now showing coming soon */}
                        <div className="bg-slate-700/50 rounded-2xl p-6 border border-slate-600/50">
                          <div className="flex items-center justify-between mb-4">
                            <span className="text-3xl">🎯</span>
                            <Lock className="w-5 h-5 text-slate-500" />
                          </div>
                          <h3 className="font-bold text-white mb-2">Level 1: Variables</h3>
                          <p className="text-sm text-slate-400 mb-3">Learn to store data</p>
                          <div className="flex items-center justify-between text-xs text-slate-500">
                            <span>⚡ 50 XP</span>
                            <span>Locked</span>
                          </div>
                        </div>
                        
                        <div className="bg-slate-700/30 rounded-2xl p-6 border border-slate-600/30 opacity-50">
                          <div className="flex items-center justify-between mb-4">
                            <span className="text-3xl">📢</span>
                            <Lock className="w-5 h-5 text-slate-500" />
                          </div>
                          <h3 className="font-bold text-white mb-2">Level 2: Print</h3>
                          <p className="text-sm text-slate-400 mb-3">Display messages</p>
                          <div className="flex items-center justify-between text-xs text-slate-500">
                            <span>⚡ 75 XP</span>
                            <span>Locked</span>
                          </div>
                        </div>
                        
                        <div className="bg-slate-700/30 rounded-2xl p-6 border border-slate-600/30 opacity-50">
                          <div className="flex items-center justify-between mb-4">
                            <span className="text-3xl">🔢</span>
                            <Lock className="w-5 h-5 text-slate-500" />
                          </div>
                          <h3 className="font-bold text-white mb-2">Level 3: Math</h3>
                          <p className="text-sm text-slate-400 mb-3">Do calculations</p>
                          <div className="flex items-center justify-between text-xs text-slate-500">
                            <span>⚡ 100 XP</span>
                            <span>Locked</span>
                          </div>
                        </div>
                        
                        <div className="bg-slate-700/30 rounded-2xl p-6 border border-slate-600/30 opacity-50">
                          <div className="flex items-center justify-between mb-4">
                            <span className="text-3xl">❓</span>
                            <Lock className="w-5 h-5 text-slate-500" />
                          </div>
                          <h3 className="font-bold text-white mb-2">More Coming...</h3>
                          <p className="text-sm text-slate-400 mb-3">Stay tuned!</p>
                          <div className="flex items-center justify-between text-xs text-slate-500">
                            <span>⚡ ??? XP</span>
                            <span>Locked</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="mt-8 bg-purple-500/10 border border-purple-500/30 rounded-2xl p-6">
                        <div className="flex items-start gap-4">
                          <div className="text-4xl">🚧</div>
                          <div>
                            <h3 className="text-lg font-bold text-white mb-2">Under Construction</h3>
                            <p className="text-slate-300 text-sm">
                              Pattern Matching Game levels are being integrated! For now, try the full game at <Link href="/classes/pattern-game" className="text-purple-400 hover:text-purple-300 underline">/classes/pattern-game</Link>
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <>
            {/* ===== CODE PLAYGROUND HERO SECTION ===== */}
            <div className="px-8 pt-10 pb-8">
              <div className="max-w-7xl mx-auto">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                  {/* Left: Title & Description */}
                  <div className="flex-1 text-center lg:text-left">
                    <div className="flex items-center gap-4 justify-center lg:justify-start mb-4">
                      <div className="w-20 h-20 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-3xl flex items-center justify-center text-5xl shadow-2xl shadow-emerald-500/30">
                        🤖
                      </div>
                      <div>
                        <h1 className="text-4xl lg:text-5xl font-black text-white drop-shadow-lg">
                          {t('codeAdventure')}
                        </h1>
                        <p className="text-lg text-slate-400 mt-1">
                          {t('learnProgramming')}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Right: Stats + Title */}
                  <div className="flex gap-4 flex-wrap justify-center items-center">
                    {/* Current Title Card */}
                    <div className="bg-slate-800/80 backdrop-blur-md rounded-2xl px-6 py-4 border border-slate-700/50 min-w-[180px] hover:bg-slate-700/80 transition-colors">
                      <div className="flex items-center gap-2 text-slate-400 text-sm mb-2">
                        <Crown className="w-4 h-4" />
                        <span>{t('currentTitle')}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{currentTitle.icon}</span>
                        <span className={`font-bold ${currentTitle.color}`}>{getText(currentTitle.name, language)}</span>
                      </div>
                      {nextTitle && (
                        <div className="mt-2">
                          <div className="flex justify-between text-xs text-slate-500 mb-1">
                            <span>{t('nextTitle')}: {getText(nextTitle.name, language)}</span>
                            <span>{xpToNextTitle} XP</span>
                          </div>
                          <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full transition-all"
                              style={{ width: `${Math.min(titleProgress, 100)}%` }}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                    
                    <div className="bg-slate-800/80 backdrop-blur-md rounded-2xl px-6 py-4 border border-slate-700/50 min-w-[120px] text-center hover:bg-slate-700/80 transition-colors">
                      <div className="flex items-center justify-center gap-2 text-slate-400 text-sm mb-1">
                        <Trophy className="w-4 h-4" />
                        <span>{t('levels')}</span>
                      </div>
                      <p className="text-3xl font-black text-white">{Object.keys(completedLevels).length}<span className="text-slate-500">/{DEMO_LEVELS.length}</span></p>
                    </div>
                    <div className="bg-slate-800/80 backdrop-blur-md rounded-2xl px-6 py-4 border border-slate-700/50 min-w-[120px] text-center hover:bg-slate-700/80 transition-colors">
                      <div className="flex items-center justify-center gap-2 text-slate-400 text-sm mb-1">
                        <Zap className="w-4 h-4" />
                        <span>{t('totalXP')}</span>
                      </div>
                      <p className="text-3xl font-black text-emerald-400">{totalXP}</p>
                    </div>
                    <div className="bg-slate-800/80 backdrop-blur-md rounded-2xl px-6 py-4 border border-slate-700/50 min-w-[120px] text-center hover:bg-slate-700/80 transition-colors">
                      <div className="flex items-center justify-center gap-2 text-slate-400 text-sm mb-1">
                        <Sparkles className="w-4 h-4" />
                        <span>{t('stars')}</span>
                      </div>
                      <p className="text-3xl font-black text-amber-400">⭐ {totalStars}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            </>
            )}
            
            {/* Achievement Notification */}
            {lastAchievement && (
              <div className="fixed top-4 right-4 z-50 animate-in slide-in-from-right">
                <div className="bg-gradient-to-r from-amber-500 to-yellow-500 rounded-2xl p-4 shadow-2xl border border-amber-400/50">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                      {lastAchievement.type === 'perfect' ? '🏆' : '⚡'}
                    </div>
                    <div>
                      <p className="text-white font-bold">
                        {lastAchievement.type === 'perfect' ? t('perfectRun') : t('optimalSolution')}
                      </p>
                      <p className="text-amber-100 text-sm">
                        +{lastAchievement.xp} {t('bonusXP')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            {/* ===== CATEGORY TABS ===== */}
            <div className="px-8 pb-6">
              <div className="max-w-7xl mx-auto">
                {/* Admin controls moved to /admin */}
                
                <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                  <Button
                    variant={activeCategory === -1 ? 'default' : 'outline'}
                    size="lg"
                    onClick={() => setActiveCategory(-1)}
                    className={`font-bold whitespace-nowrap ${
                      activeCategory === -1 
                        ? 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-xl shadow-emerald-500/30 scale-105' 
                        : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 border border-slate-700/50'
                    }`}
                  >
                    <span className="text-xl mr-2">🎯</span>
                    <span>{t('allLevels')}</span>
                  </Button>
                  {units.map((unit, i) => {
                    const unitLocked = isUnitLocked(i);
                    // Get translated unit name
                    const unitNames = ['basicMovement', 'patternRecognition', 'problemSolving', 'advanced'];
                    return (
                      <Button
                        key={unit.name}
                        variant={activeCategory === i ? 'default' : 'outline'}
                        size="lg"
                        onClick={() => setActiveCategory(i)}
                        disabled={unitLocked}
                        className={`font-bold whitespace-nowrap ${
                          activeCategory === i 
                            ? 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-xl shadow-emerald-500/30 scale-105' 
                            : unitLocked
                            ? 'bg-slate-800/50 text-slate-500 cursor-not-allowed border border-slate-700/30 opacity-60'
                            : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 border border-slate-700/50'
                        }`}
                      >
                        <span className="text-xl mr-2">{unitLocked ? '🔒' : unit.icon}</span>
                        <span>{t(unitNames[i])}</span>
                        {unitLocked ? (
                          <span className="text-xs px-2 py-0.5 rounded-full bg-slate-700/50 ml-2">{t('locked')}</span>
                        ) : (
                          <span className={`text-xs px-2 py-0.5 rounded-full ml-2 ${activeCategory === i ? 'bg-emerald-600' : 'bg-slate-700/80'}`}>
                            {unit.levels.length}
                          </span>
                        )}
                      </Button>
                    );
                  })}
                </div>
              </div>
            </div>
            
            {/* ===== LEVEL CARDS GRID ===== */}
            <div className="px-8 pb-12">
              <div className="max-w-7xl mx-auto">
                {/* No access message for users without any game access */}
                {unlockedUnits.length === 0 && !isAdmin && (
                  <div className="flex flex-col items-center justify-center py-16 px-8">
                    <div className="w-24 h-24 bg-slate-800/80 rounded-full flex items-center justify-center mb-6 border border-slate-700">
                      <Lock className="w-12 h-12 text-slate-500" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3">Access Required</h3>
                    <p className="text-slate-400 text-center max-w-md mb-6">
                      You don't have access to any levels yet. Please contact your teacher or administrator to get access to the coding games.
                    </p>
                    <div className="bg-slate-800/60 rounded-2xl p-6 border border-slate-700/50 max-w-sm">
                      <p className="text-sm text-slate-300 text-center">
                        <span className="text-emerald-400 font-semibold">💡 Tip:</span> Ask your teacher to grant you access to specific units or all levels.
                      </p>
                    </div>
                  </div>
                )}
                
                {(unlockedUnits.length > 0 || isAdmin) && (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
                  {displayLevels.map((levelIndex) => {
                    const level = DEMO_LEVELS[levelIndex];
                    if (!level) return null;
                    
                    const isCompleted = completedLevels[level.id]?.completed;
                    const stars = completedLevels[level.id]?.stars || 0;
                    const isLocked = isLevelLocked(levelIndex);
                    const unitForLevel = units.find(u => u.levels.includes(levelIndex)) || units[0];
                    const unitIdx = units.findIndex(u => u.levels.includes(levelIndex));
                    const unitIsLocked = isUnitLocked(unitIdx);
                    
                    // Calculate the level number within the unit (1-based)
                    const levelNumberInUnit = unitForLevel.levels.indexOf(levelIndex) + 1;
                    
                    return (
                      <button
                        key={level.id}
                        onClick={() => !isLocked && handleLevelClick(levelIndex)}
                        disabled={isLocked}
                        className={`
                          relative bg-slate-800/90 rounded-3xl p-5 text-left transition-all duration-300 group overflow-hidden border border-slate-700/50
                          ${isLocked 
                            ? "opacity-60 cursor-not-allowed" 
                            : "hover:scale-105 hover:-translate-y-2 hover:shadow-2xl hover:shadow-emerald-500/10 hover:border-slate-600/50 cursor-pointer"
                          }
                        `}
                      >
                        {/* Colored accent bar at top */}
                        <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${isLocked ? 'from-slate-600 to-slate-700' : unitForLevel.color}`} />
                        
                        {/* Unit locked overlay */}
                        {unitIsLocked && (
                          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm rounded-3xl flex flex-col items-center justify-center z-10">
                            <Lock className="w-10 h-10 text-slate-400 mb-2" />
                            <p className="text-slate-400 text-sm font-medium text-center px-4">
                              Coming Soon
                            </p>
                          </div>
                        )}
                        
                        {/* Level number badge */}
                        <div className={`
                          w-12 h-12 rounded-2xl flex items-center justify-center font-black text-lg mb-4
                          ${isLocked 
                            ? "bg-slate-700 text-slate-500" 
                            : isCompleted 
                            ? `bg-gradient-to-br ${unitForLevel.color} text-white shadow-lg`
                            : "bg-slate-700/80 text-slate-300"
                          }
                        `}>
                          {isLocked ? "🔒" : isCompleted ? "✓" : levelNumberInUnit}
                        </div>
                        
                        {/* Icon */}
                        <div className={`text-4xl mb-3 ${isLocked ? 'grayscale opacity-50' : ''}`}>
                          {getText(level.title, language).split(' ')[0]}
                        </div>
                        
                        {/* Title */}
                        <h3 className={`font-bold text-lg mb-1 line-clamp-1 ${isLocked ? "text-slate-500" : "text-white"}`}>
                          {getText(level.title, language).replace(/^[^\s]+\s/, '')}
                        </h3>
                        
                        {/* Description */}
                        <p className={`text-sm mb-4 line-clamp-2 ${isLocked ? "text-slate-600" : "text-slate-400"}`}>
                          {getText(level.description, language)}
                        </p>
                        
                        {/* Footer */}
                        <div className="flex items-center justify-between mt-auto">
                          {isCompleted ? (
                            <div className="flex items-center gap-2">
                              <div className="flex gap-0.5">
                                {[1, 2, 3].map((i) => (
                                  <span key={i} className={`text-xl ${i <= stars ? "text-amber-400 drop-shadow" : "text-slate-600"}`}>
                                    ★
                                  </span>
                                ))}
                              </div>
                              {/* Achievement badges */}
                              {completedLevels[level.id]?.isOptimal && (
                                <div className="w-6 h-6 bg-amber-500/20 rounded-full flex items-center justify-center" title={t('optimalSolution')}>
                                  <span className="text-xs">⚡</span>
                                </div>
                              )}
                            </div>
                          ) : (
                            <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-bold ${isLocked ? 'bg-slate-700 text-slate-500' : 'bg-emerald-500/20 text-emerald-400'}`}>
                              ⚡ {level.xpReward} XP
                            </span>
                          )}
                          
                          {!isLocked && !isCompleted && (
                            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${unitForLevel.color} flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-12 transition-all`}>
                              <Play className="w-5 h-5 text-white ml-0.5" fill="white" />
                            </div>
                          )}
                        </div>
                        
                        {/* Completed overlay effect */}
                        {isCompleted && (
                          <div className="absolute top-4 right-4 flex items-center gap-1">
                            {completedLevels[level.id]?.isOptimal && stars === 3 && (
                              <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                                <span className="text-white text-sm">🏆</span>
                              </div>
                            )}
                            <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center shadow-lg">
                              <span className="text-white text-sm">✓</span>
                            </div>
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
                )}
              </div>
            </div>
          </div>
        </main>
        
        {/* Admin Access Panel moved to /admin */}
      </div>
    );
  }

  // ==================== INTRO SCREEN (Two-Column) ====================
  if (viewState === 'intro') {
    const intro = currentLevel.intro;
    const unitIndex = units.findIndex(u => u.levels.includes(selectedLevel));
    const unit = units[unitIndex] || units[0];
    // Calculate the level number within the unit (1-based)
    const levelNumberInUnit = unit.levels.indexOf(selectedLevel) + 1;
    
    return (
      <div className="flex h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <UnifiedSidebar />
        
        <main className="flex-1 overflow-y-auto">
          {/* Subtle background effects */}
          <div className="fixed inset-0 overflow-hidden pointer-events-none">
            <div className={`absolute top-20 right-20 w-96 h-96 bg-gradient-to-br ${unit.color} opacity-10 rounded-full blur-3xl`} />
            <div className="absolute bottom-20 left-20 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />
          </div>
          
          <div className="relative z-10 min-h-screen p-6 lg:p-8">
            {/* Back button */}
            <Button
              variant="ghost"
              onClick={handleBackToLevels}
              className="text-white/60 hover:text-white mb-6 font-medium group"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform mr-2" />
              Back to levels
            </Button>
            
            {/* Main content - Two column layout */}
            <div className="max-w-7xl mx-auto">
              {/* Header - Glassmorphism Style */}
              <div className={`relative bg-gradient-to-br ${unit.color} rounded-3xl p-8 lg:p-10 mb-8 shadow-2xl border border-white/10 backdrop-blur-xl overflow-hidden`}>
                {/* Subtle pattern overlay */}
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>
                <div className="relative z-10 flex items-center gap-5">
                  <div className="w-20 h-20 lg:w-24 lg:h-24 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-5xl lg:text-6xl shadow-lg border border-white/20">
                    {unit.icon}
                  </div>
                  <div className="flex-1">
                    <p className="text-white/80 text-sm font-medium flex items-center gap-2">
                      {t('levels')} {levelNumberInUnit}
                      <ChevronRight className="w-4 h-4" />
                      {unit.name}
                    </p>
                    <h1 className="text-2xl lg:text-4xl font-black text-white">{getText(currentLevel.title, language).replace(/^[^\s]+\s/, '')}</h1>
                  </div>
                  <div className="hidden lg:flex items-center gap-2 bg-white/20 backdrop-blur px-4 py-2 rounded-xl">
                    <Zap className="w-5 h-5 text-emerald-400" />
                    <span className="text-white font-bold">{currentLevel.xpReward} XP</span>
                  </div>
                </div>
                <p className="text-white/90 mt-4 text-lg max-w-2xl">{getText(currentLevel.description, language)}</p>
              </div>
              
              {/* Two column content */}
              <div className="grid lg:grid-cols-5 gap-8">
                {/* Left Column: Instructions (3/5 width) */}
                <div className="lg:col-span-3 space-y-6">
                  {/* Concept Card - Enhanced Glassmorphism */}
                  <div className="group bg-slate-800/60 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-slate-700/40 hover:border-slate-600/60 hover:shadow-3xl hover:shadow-blue-500/10 transform hover:scale-[1.01] hover:-translate-y-1 transition-all duration-300">
                    <div className="flex items-center gap-4 mb-6">
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${unit.color} flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300 border border-white/10`}>
                        <Lightbulb className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">{t('example').replace(':', '')}</p>
                        <h2 className="text-2xl font-bold text-white">{getText(intro.concept, language)}</h2>
                      </div>
                    </div>
                    <p className="text-slate-300 leading-relaxed text-base">{getText(intro.why, language)}</p>
                  </div>
                  
                  {/* Divider */}
                  <div className="flex items-center gap-4 px-4">
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-600 to-transparent" />
                    <span className="text-slate-500 text-sm">📚</span>
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-600 to-transparent" />
                  </div>
                  
                  {/* How It Works Card - Enhanced with gradient pills */}
                  <div className="group bg-slate-800/60 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-slate-700/40 hover:border-slate-600/60 hover:shadow-3xl hover:shadow-purple-500/10 transform hover:scale-[1.01] hover:-translate-y-1 transition-all duration-300">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300 border border-white/10">
                        <BookOpen className="w-8 h-8 text-white" />
                      </div>
                      <h2 className="text-2xl font-bold text-white">{t('howItWorks')}</h2>
                    </div>
                    <div className="space-y-3">
                      {intro.howItWorks.map((item, i) => (
                        <div key={i} className="group/item flex items-start gap-4 bg-gradient-to-r from-slate-700/40 to-slate-700/20 backdrop-blur-sm rounded-2xl p-5 hover:from-slate-700/60 hover:to-slate-700/40 hover:shadow-lg transition-all duration-200 border border-slate-600/20 hover:border-slate-500/40">
                          <span className={`w-11 h-11 bg-gradient-to-br ${unit.color} text-white rounded-xl flex items-center justify-center text-base font-bold shrink-0 shadow-md group-hover/item:shadow-lg group-hover/item:scale-110 transition-all duration-200 border border-white/20`}>
                            {i + 1}
                          </span>
                          <span className="text-slate-200 text-base leading-relaxed pt-2">{getText(item, language)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Divider */}
                  <div className="flex items-center gap-4 px-4">
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-600 to-transparent" />
                    <span className="text-slate-500 text-sm">💻</span>
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-600 to-transparent" />
                  </div>
                  
                  {/* Example Code Card - Monaco-inspired styling */}
                  <div className="group bg-slate-800/60 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-slate-700/40 hover:border-slate-600/60 hover:shadow-3xl hover:shadow-emerald-500/10 transform hover:scale-[1.01] hover:-translate-y-1 transition-all duration-300">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300 border border-white/10">
                        <Code className="w-8 h-8 text-white" />
                      </div>
                      <h2 className="text-2xl font-bold text-white">{t('example')}</h2>
                    </div>
                    <pre className="bg-slate-950/80 backdrop-blur-sm rounded-2xl p-6 text-sm lg:text-base font-mono text-emerald-400 overflow-x-auto border border-emerald-500/20 shadow-inner">
                      {getText(intro.example, language)}
                    </pre>
                  </div>
                </div>
                
                {/* Right Column: Preview & Mission (2/5 width) */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Animated Preview - Polished card */}
                  <div className="bg-slate-800/60 backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl border border-slate-700/40 hover:border-slate-600/60 hover:shadow-3xl transition-all duration-300">
                    <AnimatedGridPreview grid={currentLevel.grid} level={currentLevel} />
                  </div>
                  
                  {/* Mission Card - Enhanced glassmorphism */}
                  <div className={`relative bg-gradient-to-br ${unit.color} rounded-3xl p-8 shadow-2xl border border-white/10 backdrop-blur-sm transform hover:scale-[1.01] hover:-translate-y-1 transition-all duration-300 overflow-hidden`}>
                    {/* Subtle overlay */}
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-20"></div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-4 mb-5">
                      <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center shadow-lg">
                        <Target className="w-7 h-7 text-white" />
                      </div>
                      <h2 className="text-2xl font-bold text-white">{t('yourGoal')}</h2>
                    </div>
                    <p className="text-white/90 text-lg leading-relaxed mb-5">
                      {getText(currentLevel.steps[0].instruction, language)}
                    </p>
                    
                    {/* Achievement Challenge - Polished badge style */}
                    {currentLevel.optimalMoves && (
                      <div className="bg-white/15 backdrop-blur-sm rounded-xl p-4 mb-5 border border-white/20 shadow-lg hover:bg-white/20 transition-colors">
                        <div className="flex items-center gap-2 text-amber-200 text-sm font-bold mb-2">
                          <Award className="w-5 h-5" />
                          <span>{t('achievementUnlocked')}</span>
                        </div>
                        <p className="text-white/90 text-sm">
                          🎯 {t('optimalMoves')}: <span className="font-bold text-amber-200">{currentLevel.optimalMoves}</span> {language === 'en' ? 'moves' : language === 'vi' ? 'bước' : 'ruchów'}
                        </p>
                        <p className="text-white/70 text-xs mt-1">
                          {language === 'en' ? 'Complete in optimal moves + get 3 stars for bonus XP!' : 
                           language === 'vi' ? 'Hoàn thành với số bước tối ưu + 3 sao để nhận XP thưởng!' :
                           'Ukończ optymalnie + zdobądź 3 gwiazdki po bonus XP!'}
                        </p>
                      </div>
                    )}
                    
                    <div className="flex items-center gap-2 text-white/80 text-sm lg:hidden mb-4 bg-white/15 backdrop-blur-sm rounded-xl p-3 border border-white/20">
                      <Zap className="w-5 h-5 text-emerald-300" />
                      Complete to earn <span className="font-bold text-emerald-300">{currentLevel.xpReward} XP</span>
                    </div>
                  </div>
                  </div>
                  
                  {/* Start Button - Enhanced with modern styling */}
                  <Button
                    onClick={handleStartGame}
                    variant="gradient"
                    size="lg"
                    className="w-full py-7 text-white font-bold text-xl rounded-3xl group hover:scale-[1.03] hover:shadow-2xl hover:shadow-emerald-500/40 shadow-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 hover:from-emerald-600 hover:via-teal-600 hover:to-cyan-600 border border-white/20 backdrop-blur-sm transition-all duration-300"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-white/25 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg border border-white/30 mr-3">
                      <Play className="w-7 h-7 text-white ml-0.5" fill="white" />
                    </div>
                    <span className="tracking-wide">Let&apos;s Go!</span>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // ==================== GAME SCREEN ====================
  const unitIndex = units.findIndex(u => u.levels.includes(selectedLevel));
  const unit = units[unitIndex] || units[0];
  // Calculate the level number within the unit (1-based)
  const levelNumberInUnit = unit.levels.indexOf(selectedLevel) + 1;
  
  return (
    <div className="flex h-screen bg-slate-900">
      <UnifiedSidebar />
      
      <main className="flex-1 overflow-y-auto">
        {/* Compact colorful header */}
        <div className={`bg-gradient-to-r ${unit.color} px-4 py-3 flex items-center justify-between sticky top-0 z-40 shadow-lg`}>
          <Button
            variant="ghost"
            onClick={handleBackToLevels}
            className="text-white/80 hover:text-white hover:bg-white/20 bg-white/10"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            <span className="hidden sm:inline font-medium">{t('back')}</span>
          </Button>
          
          <div className="text-center">
            <div className="flex items-center gap-2 justify-center">
              <span className="text-2xl">{unit.icon}</span>
              <div>
                <p className="text-white/70 text-xs font-medium">{t('levels')} {levelNumberInUnit}</p>
                <h1 className="text-white font-bold">{getText(currentLevel.title, language).replace(/^[^\s]+\s/, '')}</h1>
              </div>
            </div>
          </div>
          
          <div className="bg-white/10 px-4 py-2 rounded-xl">
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              ⚡ {currentLevel.xpReward} XP
            </span>
          </div>
        </div>

        {/* Game takes full remaining space */}
        <div className="p-4">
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
            onComplete={handleComplete}
          />
        </div>
      </main>
    </div>
  );
}
