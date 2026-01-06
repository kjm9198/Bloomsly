"use client";

import { useState } from "react";
import { PatternMatchingGame, type CodeBlockType } from "@/components/learning/pattern-matching-game";
import { UnifiedSidebar } from "@/components/layout/unified-sidebar";
import { ChevronLeft, ChevronRight, Star, Lock, Trophy, Zap } from "lucide-react";
import Link from "next/link";

// ============================================
// Pattern Game Levels - Progressive Learning
// ============================================

const PATTERN_LEVELS = [
  // LEVEL 1: Introduction to Variables
  {
    id: "level-1",
    title: {
      en: "🎯 Variables: Storing Data",
      vi: "🎯 Biến: Lưu trữ dữ liệu",
      pl: "🎯 Zmienne: Przechowywanie danych",
    },
    description: {
      en: "Learn how to create variables to store information in Python.",
      vi: "Học cách tạo biến để lưu trữ thông tin trong Python.",
      pl: "Naucz się tworzyć zmienne do przechowywania informacji w Pythonie.",
    },
    concept: {
      en: "Variables",
      vi: "Biến",
      pl: "Zmienne",
    },
    steps: [
      {
        order: 1,
        title: {
          en: "Create Your First Variable",
          vi: "Tạo biến đầu tiên",
          pl: "Utwórz swoją pierwszą zmienną",
        },
        instruction: {
          en: "A variable stores data. To create one, we write: name = value. Arrange the blocks to create a variable called 'age' with value 10.",
          vi: "Biến lưu trữ dữ liệu. Để tạo biến, ta viết: tên = giá trị. Sắp xếp các khối để tạo biến 'age' với giá trị 10.",
          pl: "Zmienna przechowuje dane. Aby ją utworzyć, piszemy: nazwa = wartość. Ułóż bloki, aby utworzyć zmienną 'age' o wartości 10.",
        },
        codeBlocks: [
          { id: "var-age", code: "age", type: "variable" as CodeBlockType },
          { id: "equals", code: "=", type: "operator" as CodeBlockType },
          { id: "value-10", code: "10", type: "variable" as CodeBlockType },
        ],
        slots: [
          { id: "slot-1", acceptedBlockId: "var-age", hint: { en: "Variable name", vi: "Tên biến", pl: "Nazwa zmiennej" } },
          { id: "slot-2", acceptedBlockId: "equals", hint: { en: "Assignment", vi: "Gán", pl: "Przypisanie" } },
          { id: "slot-3", acceptedBlockId: "value-10", hint: { en: "Value", vi: "Giá trị", pl: "Wartość" } },
        ],
        expectedPattern: ["var-age", "equals", "value-10"],
        explanation: {
          en: "Great! You created a variable called 'age' that stores the number 10. Variables are like boxes where we keep data!",
          vi: "Tuyệt vời! Bạn đã tạo biến 'age' lưu trữ số 10. Biến giống như hộp để ta giữ dữ liệu!",
          pl: "Świetnie! Utworzyłeś zmienną 'age' przechowującą liczbę 10. Zmienne są jak pudełka, w których trzymamy dane!",
        },
        hints: [
          { en: "Start with the variable name 'age'", vi: "Bắt đầu với tên biến 'age'", pl: "Zacznij od nazwy zmiennej 'age'" },
          { en: "Use '=' to assign a value", vi: "Dùng '=' để gán giá trị", pl: "Użyj '=' aby przypisać wartość" },
        ],
      },
    ],
    xpReward: 50,
    theme: "cyber" as const,
    difficulty: "beginner" as const,
  },
  // LEVEL 2: Print Statement
  {
    id: "level-2",
    title: {
      en: "📢 Print: Showing Output",
      vi: "📢 Print: Hiển thị kết quả",
      pl: "📢 Print: Wyświetlanie wyników",
    },
    description: {
      en: "Learn how to display messages and values using print().",
      vi: "Học cách hiển thị thông báo và giá trị bằng print().",
      pl: "Naucz się wyświetlać wiadomości i wartości używając print().",
    },
    concept: {
      en: "Print Function",
      vi: "Hàm Print",
      pl: "Funkcja Print",
    },
    steps: [
      {
        order: 1,
        title: {
          en: "Say Hello to the World!",
          vi: "Chào thế giới!",
          pl: "Przywitaj się ze światem!",
        },
        instruction: {
          en: "The print() function shows text on screen. Arrange the blocks to print 'Hello World!'",
          vi: "Hàm print() hiển thị văn bản trên màn hình. Sắp xếp các khối để in 'Hello World!'",
          pl: "Funkcja print() wyświetla tekst na ekranie. Ułóż bloki, aby wydrukować 'Hello World!'",
        },
        codeBlocks: [
          { id: "print", code: "print(", type: "function" as CodeBlockType },
          { id: "hello", code: '"Hello World!"', type: "variable" as CodeBlockType },
          { id: "close", code: ")", type: "function" as CodeBlockType },
        ],
        slots: [
          { id: "slot-1", acceptedBlockId: "print", hint: { en: "Function", vi: "Hàm", pl: "Funkcja" } },
          { id: "slot-2", acceptedBlockId: "hello", hint: { en: "Message", vi: "Thông báo", pl: "Wiadomość" } },
          { id: "slot-3", acceptedBlockId: "close", hint: { en: "Close", vi: "Đóng", pl: "Zamknij" } },
        ],
        expectedPattern: ["print", "hello", "close"],
        explanation: {
          en: "Awesome! print() is one of the most useful functions - it lets you see what your program is doing!",
          vi: "Tuyệt vời! print() là một trong những hàm hữu ích nhất - nó cho bạn thấy chương trình đang làm gì!",
          pl: "Świetnie! print() to jedna z najprzydatniejszych funkcji - pozwala zobaczyć, co robi twój program!",
        },
        hints: [
          { en: "Start with the print function", vi: "Bắt đầu với hàm print", pl: "Zacznij od funkcji print" },
        ],
      },
    ],
    xpReward: 50,
    theme: "nature" as const,
    difficulty: "beginner" as const,
  },
  // LEVEL 3: If Statement
  {
    id: "level-3",
    title: {
      en: "🤔 If: Making Decisions",
      vi: "🤔 If: Đưa ra quyết định",
      pl: "🤔 If: Podejmowanie decyzji",
    },
    description: {
      en: "Learn how to make your program make decisions using if statements.",
      vi: "Học cách làm cho chương trình đưa ra quyết định bằng câu lệnh if.",
      pl: "Naucz się jak sprawić, by program podejmował decyzje używając instrukcji if.",
    },
    concept: {
      en: "Conditional Statements",
      vi: "Câu lệnh điều kiện",
      pl: "Instrukcje warunkowe",
    },
    steps: [
      {
        order: 1,
        title: {
          en: "Check if age is greater than 5",
          vi: "Kiểm tra nếu tuổi lớn hơn 5",
          pl: "Sprawdź czy wiek jest większy niż 5",
        },
        instruction: {
          en: "An if statement checks a condition. If true, the code inside runs. Build: if age > 5:",
          vi: "Câu lệnh if kiểm tra điều kiện. Nếu đúng, code bên trong sẽ chạy. Xây dựng: if age > 5:",
          pl: "Instrukcja if sprawdza warunek. Jeśli prawda, kod wewnątrz się wykonuje. Zbuduj: if age > 5:",
        },
        codeBlocks: [
          { id: "if", code: "if", type: "condition" as CodeBlockType },
          { id: "age", code: "age", type: "variable" as CodeBlockType },
          { id: "greater", code: ">", type: "operator" as CodeBlockType },
          { id: "five", code: "5:", type: "variable" as CodeBlockType },
        ],
        slots: [
          { id: "slot-1", acceptedBlockId: "if", hint: { en: "Keyword", vi: "Từ khóa", pl: "Słowo kluczowe" } },
          { id: "slot-2", acceptedBlockId: "age", hint: { en: "Variable", vi: "Biến", pl: "Zmienna" } },
          { id: "slot-3", acceptedBlockId: "greater", hint: { en: "Comparison", vi: "So sánh", pl: "Porównanie" } },
          { id: "slot-4", acceptedBlockId: "five", hint: { en: "Value", vi: "Giá trị", pl: "Wartość" } },
        ],
        expectedPattern: ["if", "age", "greater", "five"],
        explanation: {
          en: "Perfect! The if statement checks if 'age' is greater than 5. The colon (:) starts the code block that runs when the condition is true!",
          vi: "Hoàn hảo! Câu lệnh if kiểm tra nếu 'age' lớn hơn 5. Dấu hai chấm (:) bắt đầu khối code chạy khi điều kiện đúng!",
          pl: "Perfekcyjnie! Instrukcja if sprawdza czy 'age' jest większe niż 5. Dwukropek (:) rozpoczyna blok kodu, który wykona się gdy warunek jest prawdziwy!",
        },
        hints: [
          { en: "Start with the 'if' keyword", vi: "Bắt đầu với từ khóa 'if'", pl: "Zacznij od słowa kluczowego 'if'" },
          { en: "Then add what you're checking (age)", vi: "Sau đó thêm cái bạn kiểm tra (age)", pl: "Potem dodaj co sprawdzasz (age)" },
        ],
      },
    ],
    xpReward: 75,
    theme: "space" as const,
    difficulty: "beginner" as const,
  },
  // LEVEL 4: For Loop
  {
    id: "level-4",
    title: {
      en: "🔁 For Loop: Repeating Code",
      vi: "🔁 Vòng lặp For: Lặp lại code",
      pl: "🔁 Pętla For: Powtarzanie kodu",
    },
    description: {
      en: "Learn how to repeat code multiple times using for loops.",
      vi: "Học cách lặp lại code nhiều lần bằng vòng lặp for.",
      pl: "Naucz się powtarzać kod wielokrotnie używając pętli for.",
    },
    concept: {
      en: "For Loops",
      vi: "Vòng lặp For",
      pl: "Pętle For",
    },
    steps: [
      {
        order: 1,
        title: {
          en: "Loop 5 times",
          vi: "Lặp 5 lần",
          pl: "Powtórz 5 razy",
        },
        instruction: {
          en: "A for loop repeats code a specific number of times. Build: for i in range(5):",
          vi: "Vòng lặp for lặp lại code một số lần nhất định. Xây dựng: for i in range(5):",
          pl: "Pętla for powtarza kod określoną liczbę razy. Zbuduj: for i in range(5):",
        },
        codeBlocks: [
          { id: "for", code: "for", type: "loop" as CodeBlockType },
          { id: "i-in", code: "i in", type: "variable" as CodeBlockType },
          { id: "range", code: "range(5):", type: "function" as CodeBlockType },
        ],
        slots: [
          { id: "slot-1", acceptedBlockId: "for", hint: { en: "Loop keyword", vi: "Từ khóa lặp", pl: "Słowo kluczowe pętli" } },
          { id: "slot-2", acceptedBlockId: "i-in", hint: { en: "Iterator", vi: "Biến lặp", pl: "Iterator" } },
          { id: "slot-3", acceptedBlockId: "range", hint: { en: "Range", vi: "Phạm vi", pl: "Zakres" } },
        ],
        expectedPattern: ["for", "i-in", "range"],
        explanation: {
          en: "Excellent! This loop will run 5 times. 'i' will be 0, 1, 2, 3, 4 in each iteration. Loops save us from writing the same code over and over!",
          vi: "Xuất sắc! Vòng lặp này sẽ chạy 5 lần. 'i' sẽ là 0, 1, 2, 3, 4 trong mỗi lần lặp. Vòng lặp giúp ta không phải viết code giống nhau nhiều lần!",
          pl: "Doskonale! Ta pętla wykona się 5 razy. 'i' będzie 0, 1, 2, 3, 4 w każdej iteracji. Pętle oszczędzają nam pisania tego samego kodu w kółko!",
        },
        hints: [
          { en: "Start with the 'for' keyword", vi: "Bắt đầu với từ khóa 'for'", pl: "Zacznij od słowa kluczowego 'for'" },
        ],
      },
    ],
    xpReward: 75,
    theme: "neon" as const,
    difficulty: "intermediate" as const,
  },
  // LEVEL 5: Function Definition
  {
    id: "level-5",
    title: {
      en: "⚡ Functions: Reusable Code",
      vi: "⚡ Hàm: Code tái sử dụng",
      pl: "⚡ Funkcje: Kod wielokrotnego użytku",
    },
    description: {
      en: "Learn how to create your own functions to organize and reuse code.",
      vi: "Học cách tạo hàm riêng để tổ chức và tái sử dụng code.",
      pl: "Naucz się tworzyć własne funkcje do organizowania i ponownego używania kodu.",
    },
    concept: {
      en: "Function Definition",
      vi: "Định nghĩa hàm",
      pl: "Definicja funkcji",
    },
    steps: [
      {
        order: 1,
        title: {
          en: "Create a greeting function",
          vi: "Tạo hàm chào",
          pl: "Utwórz funkcję powitania",
        },
        instruction: {
          en: "Functions group code together. Build: def greet():",
          vi: "Hàm gộp code lại với nhau. Xây dựng: def greet():",
          pl: "Funkcje grupują kod razem. Zbuduj: def greet():",
        },
        codeBlocks: [
          { id: "def", code: "def", type: "function" as CodeBlockType },
          { id: "greet", code: "greet", type: "function" as CodeBlockType },
          { id: "parens", code: "():", type: "function" as CodeBlockType },
        ],
        slots: [
          { id: "slot-1", acceptedBlockId: "def", hint: { en: "Define keyword", vi: "Từ khóa định nghĩa", pl: "Słowo kluczowe definicji" } },
          { id: "slot-2", acceptedBlockId: "greet", hint: { en: "Function name", vi: "Tên hàm", pl: "Nazwa funkcji" } },
          { id: "slot-3", acceptedBlockId: "parens", hint: { en: "Parameters", vi: "Tham số", pl: "Parametry" } },
        ],
        expectedPattern: ["def", "greet", "parens"],
        explanation: {
          en: "Wonderful! You defined a function called 'greet'. Functions are like recipes - once written, you can use them anytime by calling greet()!",
          vi: "Tuyệt vời! Bạn đã định nghĩa hàm 'greet'. Hàm giống như công thức - một khi viết xong, bạn có thể dùng bất kỳ lúc nào bằng cách gọi greet()!",
          pl: "Wspaniale! Zdefiniowałeś funkcję 'greet'. Funkcje są jak przepisy - raz napisane, możesz ich używać w dowolnym momencie wywołując greet()!",
        },
        hints: [
          { en: "'def' starts a function definition", vi: "'def' bắt đầu định nghĩa hàm", pl: "'def' rozpoczyna definicję funkcji" },
        ],
      },
    ],
    xpReward: 100,
    theme: "retro" as const,
    difficulty: "intermediate" as const,
  },
  // LEVEL 6: List Creation
  {
    id: "level-6",
    title: {
      en: "📋 Lists: Collections of Data",
      vi: "📋 Danh sách: Tập hợp dữ liệu",
      pl: "📋 Listy: Kolekcje danych",
    },
    description: {
      en: "Learn how to store multiple items in a list.",
      vi: "Học cách lưu trữ nhiều mục trong danh sách.",
      pl: "Naucz się przechowywać wiele elementów w liście.",
    },
    concept: {
      en: "Lists",
      vi: "Danh sách",
      pl: "Listy",
    },
    steps: [
      {
        order: 1,
        title: {
          en: "Create a list of fruits",
          vi: "Tạo danh sách trái cây",
          pl: "Utwórz listę owoców",
        },
        instruction: {
          en: "Lists store multiple items in brackets. Build: fruits = ['apple', 'banana']",
          vi: "Danh sách lưu nhiều mục trong ngoặc vuông. Xây dựng: fruits = ['apple', 'banana']",
          pl: "Listy przechowują wiele elementów w nawiasach. Zbuduj: fruits = ['apple', 'banana']",
        },
        codeBlocks: [
          { id: "fruits", code: "fruits", type: "variable" as CodeBlockType },
          { id: "equals", code: "=", type: "operator" as CodeBlockType },
          { id: "list", code: "['apple', 'banana']", type: "variable" as CodeBlockType },
        ],
        slots: [
          { id: "slot-1", acceptedBlockId: "fruits", hint: { en: "Variable name", vi: "Tên biến", pl: "Nazwa zmiennej" } },
          { id: "slot-2", acceptedBlockId: "equals", hint: { en: "Assignment", vi: "Gán", pl: "Przypisanie" } },
          { id: "slot-3", acceptedBlockId: "list", hint: { en: "List items", vi: "Các mục", pl: "Elementy listy" } },
        ],
        expectedPattern: ["fruits", "equals", "list"],
        explanation: {
          en: "Great job! Lists can hold many items. You can add more fruits with fruits.append('orange') or access them with fruits[0]!",
          vi: "Làm tốt lắm! Danh sách có thể chứa nhiều mục. Bạn có thể thêm trái cây với fruits.append('orange') hoặc truy cập chúng với fruits[0]!",
          pl: "Świetna robota! Listy mogą przechowywać wiele elementów. Możesz dodać więcej owoców używając fruits.append('orange') lub uzyskać do nich dostęp przez fruits[0]!",
        },
        hints: [
          { en: "Start with the variable name", vi: "Bắt đầu với tên biến", pl: "Zacznij od nazwy zmiennej" },
        ],
      },
    ],
    xpReward: 75,
    theme: "minimal" as const,
    difficulty: "intermediate" as const,
  },
  // LEVEL 7: While Loop
  {
    id: "level-7",
    title: {
      en: "🔄 While Loop: Conditional Repeat",
      vi: "🔄 Vòng While: Lặp có điều kiện",
      pl: "🔄 Pętla While: Warunkowe powtarzanie",
    },
    description: {
      en: "Learn how to repeat code while a condition is true.",
      vi: "Học cách lặp lại code trong khi điều kiện còn đúng.",
      pl: "Naucz się powtarzać kod dopóki warunek jest prawdziwy.",
    },
    concept: {
      en: "While Loops",
      vi: "Vòng lặp While",
      pl: "Pętle While",
    },
    steps: [
      {
        order: 1,
        title: {
          en: "Loop while count is less than 10",
          vi: "Lặp khi count nhỏ hơn 10",
          pl: "Powtarzaj dopóki count jest mniejsze niż 10",
        },
        instruction: {
          en: "A while loop continues until the condition becomes false. Build: while count < 10:",
          vi: "Vòng while tiếp tục cho đến khi điều kiện sai. Xây dựng: while count < 10:",
          pl: "Pętla while kontynuuje dopóki warunek nie stanie się fałszywy. Zbuduj: while count < 10:",
        },
        codeBlocks: [
          { id: "while", code: "while", type: "loop" as CodeBlockType },
          { id: "count", code: "count", type: "variable" as CodeBlockType },
          { id: "less", code: "<", type: "operator" as CodeBlockType },
          { id: "ten", code: "10:", type: "variable" as CodeBlockType },
        ],
        slots: [
          { id: "slot-1", acceptedBlockId: "while", hint: { en: "Loop keyword", vi: "Từ khóa lặp", pl: "Słowo kluczowe pętli" } },
          { id: "slot-2", acceptedBlockId: "count", hint: { en: "Variable", vi: "Biến", pl: "Zmienna" } },
          { id: "slot-3", acceptedBlockId: "less", hint: { en: "Comparison", vi: "So sánh", pl: "Porównanie" } },
          { id: "slot-4", acceptedBlockId: "ten", hint: { en: "Limit", vi: "Giới hạn", pl: "Limit" } },
        ],
        expectedPattern: ["while", "count", "less", "ten"],
        explanation: {
          en: "Perfect! This while loop runs as long as 'count' is less than 10. Don't forget to increase count inside the loop, or it will run forever!",
          vi: "Hoàn hảo! Vòng while này chạy miễn là 'count' nhỏ hơn 10. Đừng quên tăng count trong vòng lặp, không thì nó sẽ chạy mãi mãi!",
          pl: "Perfekcyjnie! Ta pętla while działa tak długo jak 'count' jest mniejsze niż 10. Nie zapomnij zwiększyć count wewnątrz pętli, bo inaczej będzie działać w nieskończoność!",
        },
        hints: [
          { en: "Start with 'while'", vi: "Bắt đầu với 'while'", pl: "Zacznij od 'while'" },
        ],
      },
    ],
    xpReward: 100,
    theme: "cyber" as const,
    difficulty: "advanced" as const,
  },
  // LEVEL 8: Complex Pattern - Full Program
  {
    id: "level-8",
    title: {
      en: "🏆 Challenge: Complete Program",
      vi: "🏆 Thử thách: Chương trình hoàn chỉnh",
      pl: "🏆 Wyzwanie: Kompletny program",
    },
    description: {
      en: "Combine everything you learned to build a complete mini program!",
      vi: "Kết hợp mọi thứ bạn đã học để xây dựng chương trình mini hoàn chỉnh!",
      pl: "Połącz wszystko czego się nauczyłeś, aby zbudować kompletny mini program!",
    },
    concept: {
      en: "Program Structure",
      vi: "Cấu trúc chương trình",
      pl: "Struktura programu",
    },
    steps: [
      {
        order: 1,
        title: {
          en: "Build a counting program",
          vi: "Xây dựng chương trình đếm",
          pl: "Zbuduj program liczący",
        },
        instruction: {
          en: "Create a program that prints numbers. First: for i in range(3):",
          vi: "Tạo chương trình in số. Đầu tiên: for i in range(3):",
          pl: "Utwórz program drukujący liczby. Najpierw: for i in range(3):",
        },
        codeBlocks: [
          { id: "for", code: "for", type: "loop" as CodeBlockType },
          { id: "i-in", code: "i in", type: "variable" as CodeBlockType },
          { id: "range3", code: "range(3):", type: "function" as CodeBlockType },
          { id: "print", code: "    print(i)", type: "statement" as CodeBlockType },
        ],
        slots: [
          { id: "slot-1", acceptedBlockId: "for", hint: { en: "Start loop", vi: "Bắt đầu lặp", pl: "Rozpocznij pętlę" } },
          { id: "slot-2", acceptedBlockId: "i-in", hint: { en: "Iterator", vi: "Biến lặp", pl: "Iterator" } },
          { id: "slot-3", acceptedBlockId: "range3", hint: { en: "Range", vi: "Phạm vi", pl: "Zakres" } },
          { id: "slot-4", acceptedBlockId: "print", hint: { en: "Print inside loop", vi: "In trong vòng lặp", pl: "Drukuj w pętli" } },
        ],
        expectedPattern: ["for", "i-in", "range3", "print"],
        explanation: {
          en: "🎉 Amazing! You built a complete program! Notice the indent (spaces) before print - that tells Python it's inside the loop. This program prints 0, 1, 2!",
          vi: "🎉 Tuyệt vời! Bạn đã xây dựng một chương trình hoàn chỉnh! Chú ý khoảng trắng trước print - nó cho Python biết đây là code bên trong vòng lặp. Chương trình này in 0, 1, 2!",
          pl: "🎉 Niesamowite! Zbudowałeś kompletny program! Zwróć uwagę na wcięcie (spacje) przed print - to mówi Pythonowi, że jest wewnątrz pętli. Ten program drukuje 0, 1, 2!",
        },
        hints: [
          { en: "This is a complete program with a loop and print", vi: "Đây là chương trình hoàn chỉnh với vòng lặp và print", pl: "To jest kompletny program z pętlą i print" },
        ],
      },
    ],
    xpReward: 150,
    theme: "neon" as const,
    difficulty: "advanced" as const,
    timeLimit: 120,
  },
];

// ============================================
// Level Selection Component
// ============================================

interface LevelSelectorProps {
  levels: typeof PATTERN_LEVELS;
  currentLevelIndex: number;
  onSelectLevel: (index: number) => void;
  completedLevels: number[];
  language: "en" | "vi" | "pl";
}

function LevelSelector({ levels, currentLevelIndex, onSelectLevel, completedLevels, language }: LevelSelectorProps) {
  const t = {
    en: { selectLevel: "Select Level", completed: "Completed", current: "Current", locked: "Locked" },
    vi: { selectLevel: "Chọn Cấp Độ", completed: "Hoàn thành", current: "Hiện tại", locked: "Khóa" },
    pl: { selectLevel: "Wybierz Poziom", completed: "Ukończony", current: "Aktualny", locked: "Zablokowany" },
  }[language];

  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {levels.map((level, index) => {
        const isCompleted = completedLevels.includes(index);
        const isCurrent = index === currentLevelIndex;
        const isLocked = index > Math.max(...completedLevels, 0) + 1 && !isCompleted;

        return (
          <button
            key={level.id}
            onClick={() => !isLocked && onSelectLevel(index)}
            disabled={isLocked}
            className={`
              relative w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold transition-all
              ${isCompleted 
                ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" 
                : isCurrent
                ? "bg-purple-500/30 text-white border-2 border-purple-500 scale-110"
                : isLocked
                ? "bg-slate-800/50 text-slate-600 cursor-not-allowed"
                : "bg-slate-700/50 text-slate-300 hover:bg-slate-600/50"
              }
            `}
            title={isLocked ? t.locked : isCompleted ? t.completed : isCurrent ? t.current : `Level ${index + 1}`}
          >
            {isLocked ? (
              <Lock className="w-5 h-5" />
            ) : isCompleted ? (
              <Star className="w-5 h-5 fill-emerald-400" />
            ) : (
              index + 1
            )}
            
            {isCurrent && (
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
            )}
          </button>
        );
      })}
    </div>
  );
}

// ============================================
// Main Page Component
// ============================================

export default function PatternGamePage() {
  const [currentLevelIndex, setCurrentLevelIndex] = useState(0);
  const [completedLevels, setCompletedLevels] = useState<number[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [language] = useState<"en" | "vi" | "pl">("en");
  const [totalXP, setTotalXP] = useState(0);
  const [totalStars, setTotalStars] = useState(0);

  const currentLevel = PATTERN_LEVELS[currentLevelIndex];

  const getText = (obj: { en: string; vi: string; pl: string }) => obj[language];

  const handleComplete = (success: boolean, score: number, stars: number) => {
    if (success && !completedLevels.includes(currentLevelIndex)) {
      setCompletedLevels([...completedLevels, currentLevelIndex]);
      setTotalXP((prev) => prev + currentLevel.xpReward);
      setTotalStars((prev) => prev + stars);
    }
    setIsPlaying(false);
  };

  const t = {
    en: {
      backToGames: "Back to Games",
      patternMaster: "Pattern Master",
      subtitle: "Master Python patterns through interactive challenges",
      startLevel: "Start Level",
      continueLevel: "Continue",
      yourProgress: "Your Progress",
      levelsCompleted: "Levels Completed",
      totalXP: "Total XP",
      totalStars: "Total Stars",
      difficulty: "Difficulty",
      xpReward: "XP Reward",
      beginner: "Beginner",
      intermediate: "Intermediate",
      advanced: "Advanced",
    },
    vi: {
      backToGames: "Quay lại Games",
      patternMaster: "Bậc Thầy Mẫu",
      subtitle: "Thành thạo mẫu Python qua thử thách tương tác",
      startLevel: "Bắt Đầu",
      continueLevel: "Tiếp Tục",
      yourProgress: "Tiến Độ Của Bạn",
      levelsCompleted: "Cấp Độ Hoàn Thành",
      totalXP: "Tổng XP",
      totalStars: "Tổng Sao",
      difficulty: "Độ Khó",
      xpReward: "Phần Thưởng XP",
      beginner: "Người Mới",
      intermediate: "Trung Bình",
      advanced: "Nâng Cao",
    },
    pl: {
      backToGames: "Powrót do Gier",
      patternMaster: "Mistrz Wzorców",
      subtitle: "Opanuj wzorce Pythona przez interaktywne wyzwania",
      startLevel: "Rozpocznij",
      continueLevel: "Kontynuuj",
      yourProgress: "Twój Postęp",
      levelsCompleted: "Ukończone Poziomy",
      totalXP: "Łączne XP",
      totalStars: "Łączne Gwiazdki",
      difficulty: "Trudność",
      xpReward: "Nagroda XP",
      beginner: "Początkujący",
      intermediate: "Średni",
      advanced: "Zaawansowany",
    },
  }[language];

  if (isPlaying) {
    return (
      <PatternMatchingGame
        {...currentLevel}
        language={language}
        onComplete={handleComplete}
      />
    );
  }

  return (
    <div className="flex h-screen bg-background">
      <UnifiedSidebar />
      
      <main className="flex-1 overflow-y-auto">
        <div className="min-h-screen bg-linear-to-br from-slate-950 via-purple-950/30 to-slate-950 p-4 md:p-8">
          <div className="max-w-4xl mx-auto">
            {/* Back Button */}
            <Link 
              href="/games"
              className="inline-flex items-center gap-2 text-slate-400 hover:text-white mb-6 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
              {t.backToGames}
            </Link>

            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-4xl font-black text-white mb-2">{t.patternMaster}</h1>
              <p className="text-slate-400">{t.subtitle}</p>
            </div>

            {/* Progress Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10 text-center">
                <Trophy className="w-8 h-8 text-amber-400 mx-auto mb-2" />
                <p className="text-2xl font-bold text-white">{completedLevels.length}/{PATTERN_LEVELS.length}</p>
                <p className="text-xs text-slate-500">{t.levelsCompleted}</p>
              </div>
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10 text-center">
                <Zap className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
                <p className="text-2xl font-bold text-white">{totalXP}</p>
                <p className="text-xs text-slate-500">{t.totalXP}</p>
              </div>
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10 text-center">
                <Star className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                <p className="text-2xl font-bold text-white">{totalStars}</p>
                <p className="text-xs text-slate-500">{t.totalStars}</p>
              </div>
            </div>

            {/* Level Selector */}
            <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-6 border border-white/10 mb-6">
              <LevelSelector
                levels={PATTERN_LEVELS}
                currentLevelIndex={currentLevelIndex}
                onSelectLevel={setCurrentLevelIndex}
                completedLevels={completedLevels}
                language={language}
              />
            </div>

            {/* Current Level Card */}
            <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-6 border border-white/10">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl bg-linear-to-br from-purple-500 to-pink-500 flex items-center justify-center text-2xl">
                  {currentLevelIndex + 1}
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-white mb-1">
                    {getText(currentLevel.title)}
                  </h2>
                  <p className="text-slate-400">
                    {getText(currentLevel.description)}
                  </p>
                </div>
              </div>

              {/* Level Info */}
              <div className="flex flex-wrap gap-4 mb-6">
                <div className="flex items-center gap-2 px-3 py-2 bg-white/5 rounded-xl">
                  <span className="text-sm text-slate-400">{t.difficulty}:</span>
                  <span className={`text-sm font-medium ${
                    currentLevel.difficulty === "beginner" ? "text-emerald-400" :
                    currentLevel.difficulty === "intermediate" ? "text-amber-400" :
                    "text-rose-400"
                  }`}>
                    {t[currentLevel.difficulty]}
                  </span>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 bg-white/5 rounded-xl">
                  <Zap className="w-4 h-4 text-amber-400" />
                  <span className="text-sm text-white">{currentLevel.xpReward} XP</span>
                </div>
                {currentLevel.timeLimit && (
                  <div className="flex items-center gap-2 px-3 py-2 bg-white/5 rounded-xl">
                    <span className="text-sm text-slate-400">⏱️ {currentLevel.timeLimit}s</span>
                  </div>
                )}
              </div>

              {/* Start Button */}
              <button
                onClick={() => setIsPlaying(true)}
                className="w-full py-4 rounded-2xl font-bold text-white bg-linear-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 transition-all flex items-center justify-center gap-2"
              >
                {completedLevels.includes(currentLevelIndex) ? t.continueLevel : t.startLevel}
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
