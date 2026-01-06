import { mutation } from "./_generated/server";
import { Id } from "./_generated/dataModel";

// ============================================
// Seed Content for Sproutly CS/IT Learning Platform
// 
// This creates the initial content structure:
// - 4 Levels: Beginner, Intermediate, Advanced, Expert
// - Classes with multilingual content (EN/VI/PL)
// - Lessons with code examples and exercises
// ============================================

export const seedLevels = mutation({
  args: {},
  async handler(ctx) {
    // Check if levels already exist
    const existingLevels = await ctx.db.query("levels").collect();
    if (existingLevels.length > 0) {
      console.log("Levels already exist, skipping seed");
      return { status: "skipped", reason: "Levels already exist" };
    }

    const levels = [
      {
        code: "beginner",
        name: {
          en: "Beginner",
          vi: "Cơ bản",
          pl: "Początkujący",
        },
        description: {
          en: "Start your programming journey with fundamental concepts",
          vi: "Bắt đầu hành trình lập trình với các khái niệm cơ bản",
          pl: "Rozpocznij swoją przygodę z programowaniem od podstawowych koncepcji",
        },
        order: 1,
        color: "emerald",
        icon: "🌱",
        requiredXP: 0,
      },
      {
        code: "intermediate",
        name: {
          en: "Intermediate",
          vi: "Trung cấp",
          pl: "Średniozaawansowany",
        },
        description: {
          en: "Build on your foundation with more complex programming patterns",
          vi: "Xây dựng nền tảng vững chắc với các mẫu lập trình phức tạp hơn",
          pl: "Rozwijaj swoje umiejętności poprzez bardziej złożone wzorce programowania",
        },
        order: 2,
        color: "blue",
        icon: "🚀",
        requiredXP: 500,
      },
      {
        code: "advanced",
        name: {
          en: "Advanced",
          vi: "Nâng cao",
          pl: "Zaawansowany",
        },
        description: {
          en: "Master advanced techniques and software engineering principles",
          vi: "Thành thạo các kỹ thuật nâng cao và nguyên tắc kỹ thuật phần mềm",
          pl: "Opanuj zaawansowane techniki i zasady inżynierii oprogramowania",
        },
        order: 3,
        color: "purple",
        icon: "⭐",
        requiredXP: 1500,
      },
      {
        code: "expert",
        name: {
          en: "Expert",
          vi: "Chuyên gia",
          pl: "Ekspert",
        },
        description: {
          en: "Apply your expertise to real-world challenges and system design",
          vi: "Áp dụng chuyên môn vào các thách thức thực tế và thiết kế hệ thống",
          pl: "Zastosuj swoją wiedzę do rzeczywistych wyzwań i projektowania systemów",
        },
        order: 4,
        color: "amber",
        icon: "🏆",
        requiredXP: 3000,
      },
    ];

    for (const level of levels) {
      await ctx.db.insert("levels", level);
    }

    return { status: "success", count: levels.length };
  },
});

export const seedClasses = mutation({
  args: {},
  async handler(ctx) {
    // Check if classes already exist
    const existingClasses = await ctx.db.query("classes").collect();
    if (existingClasses.length > 0) {
      console.log("Classes already exist, skipping seed");
      return { status: "skipped", reason: "Classes already exist" };
    }

    // Get levels
    const beginnerLevel = await ctx.db
      .query("levels")
      .withIndex("by_code", (q) => q.eq("code", "beginner"))
      .first();
    
    const intermediateLevel = await ctx.db
      .query("levels")
      .withIndex("by_code", (q) => q.eq("code", "intermediate"))
      .first();

    if (!beginnerLevel || !intermediateLevel) {
      return { status: "error", reason: "Levels not found. Run seedLevels first." };
    }

    // Beginner Classes
    const beginnerClasses = [
      {
        levelId: beginnerLevel._id,
        levelCode: "beginner",
        name: {
          en: "Introduction to Programming",
          vi: "Giới thiệu về Lập trình",
          pl: "Wprowadzenie do Programowania",
        },
        description: {
          en: "Learn what programming is and write your first lines of code",
          vi: "Tìm hiểu lập trình là gì và viết những dòng code đầu tiên",
          pl: "Dowiedz się czym jest programowanie i napisz swoje pierwsze linie kodu",
        },
        icon: "💻",
        order: 1,
        totalLessons: 5,
        estimatedMinutes: 30,
        xpReward: 100,
        requiredStars: 0,
      },
      {
        levelId: beginnerLevel._id,
        levelCode: "beginner",
        name: {
          en: "Variables & Data Types",
          vi: "Biến & Kiểu dữ liệu",
          pl: "Zmienne i Typy danych",
        },
        description: {
          en: "Store and manipulate different types of data in your programs",
          vi: "Lưu trữ và xử lý các loại dữ liệu khác nhau trong chương trình",
          pl: "Przechowuj i manipuluj różnymi typami danych w swoich programach",
        },
        icon: "📦",
        order: 2,
        totalLessons: 6,
        estimatedMinutes: 45,
        xpReward: 120,
        requiredStars: 1,
      },
      {
        levelId: beginnerLevel._id,
        levelCode: "beginner",
        name: {
          en: "Control Flow",
          vi: "Luồng điều khiển",
          pl: "Przepływ sterowania",
        },
        description: {
          en: "Make decisions and repeat actions with conditionals and loops",
          vi: "Đưa ra quyết định và lặp lại hành động với điều kiện và vòng lặp",
          pl: "Podejmuj decyzje i powtarzaj akcje za pomocą warunków i pętli",
        },
        icon: "🔀",
        order: 3,
        totalLessons: 7,
        estimatedMinutes: 60,
        xpReward: 150,
        requiredStars: 1,
      },
      {
        levelId: beginnerLevel._id,
        levelCode: "beginner",
        name: {
          en: "Functions",
          vi: "Hàm",
          pl: "Funkcje",
        },
        description: {
          en: "Organize your code into reusable blocks with functions",
          vi: "Tổ chức code thành các khối có thể tái sử dụng với hàm",
          pl: "Organizuj swój kod w wielokrotnego użytku bloki za pomocą funkcji",
        },
        icon: "🧩",
        order: 4,
        totalLessons: 6,
        estimatedMinutes: 50,
        xpReward: 140,
        requiredStars: 1,
      },
    ];

    // Intermediate Classes
    const intermediateClasses = [
      {
        levelId: intermediateLevel._id,
        levelCode: "intermediate",
        name: {
          en: "Arrays & Collections",
          vi: "Mảng & Tập hợp",
          pl: "Tablice i Kolekcje",
        },
        description: {
          en: "Work with collections of data using arrays, lists, and more",
          vi: "Làm việc với tập hợp dữ liệu sử dụng mảng, danh sách và hơn thế",
          pl: "Pracuj z kolekcjami danych używając tablic, list i innych",
        },
        icon: "📚",
        order: 1,
        totalLessons: 8,
        estimatedMinutes: 75,
        xpReward: 200,
        requiredStars: 1,
      },
      {
        levelId: intermediateLevel._id,
        levelCode: "intermediate",
        name: {
          en: "Object-Oriented Programming",
          vi: "Lập trình Hướng đối tượng",
          pl: "Programowanie Obiektowe",
        },
        description: {
          en: "Model real-world entities with classes and objects",
          vi: "Mô hình hóa các thực thể thế giới thực với lớp và đối tượng",
          pl: "Modeluj obiekty świata rzeczywistego za pomocą klas i obiektów",
        },
        icon: "🏗️",
        order: 2,
        totalLessons: 10,
        estimatedMinutes: 90,
        xpReward: 250,
        requiredStars: 1,
      },
    ];

    // Insert all classes
    const insertedClasses: Array<{ name: string }> = [];
    let previousClassId: Id<"classes"> | null = null;

    for (const classData of beginnerClasses) {
      const classId: Id<"classes"> = await ctx.db.insert("classes", {
        ...classData,
        requiredClassId: previousClassId ?? undefined,
      });
      insertedClasses.push({ name: classData.name.en });
      previousClassId = classId;
    }

    // Reset for intermediate (first class doesn't require previous)
    const lastBeginnerClassId = previousClassId;
    for (let i = 0; i < intermediateClasses.length; i++) {
      const classData = intermediateClasses[i];
      const classId: Id<"classes"> = await ctx.db.insert("classes", {
        ...classData,
        requiredClassId: i === 0 ? lastBeginnerClassId ?? undefined : previousClassId ?? undefined,
      });
      insertedClasses.push({ name: classData.name.en });
      previousClassId = classId;
    }

    return { status: "success", count: insertedClasses.length, classes: insertedClasses };
  },
});

export const seedLessons = mutation({
  args: {},
  async handler(ctx) {
    // Check if lessons already exist
    const existingLessons = await ctx.db.query("lessons").collect();
    if (existingLessons.length > 0) {
      console.log("Lessons already exist, skipping seed");
      return { status: "skipped", reason: "Lessons already exist" };
    }

    // Get the "Introduction to Programming" class
    const introClass = await ctx.db
      .query("classes")
      .filter((q) => q.eq(q.field("order"), 1))
      .first();

    if (!introClass) {
      return { status: "error", reason: "Classes not found. Run seedClasses first." };
    }

    const introLessons = [
      {
        classId: introClass._id,
        title: {
          en: "What is Programming?",
          vi: "Lập trình là gì?",
          pl: "Czym jest Programowanie?",
        },
        description: {
          en: "Discover what programming is and why it matters",
          vi: "Khám phá lập trình là gì và tại sao nó quan trọng",
          pl: "Odkryj czym jest programowanie i dlaczego jest ważne",
        },
        type: "theory" as const,
        order: 1,
        estimatedMinutes: 5,
        xpReward: 15,
        content: {
          en: `# What is Programming?

Programming is the art of giving instructions to computers. Just like you might give directions to a friend, programmers write step-by-step instructions that computers can understand and execute.

## Why Learn Programming?

- **Problem Solving**: Programming teaches you to break down complex problems into smaller, manageable parts
- **Creativity**: Build websites, apps, games, and more
- **Career Opportunities**: High demand for programmers worldwide
- **Automation**: Make repetitive tasks easier

## How Computers Understand Instructions

Computers don't understand human language directly. They need instructions in a specific format called **code**. Programming languages like JavaScript, Python, or Java help us write these instructions in a way that's readable by both humans and computers.

Let's start your journey! 🚀`,
          vi: `# Lập trình là gì?

Lập trình là nghệ thuật đưa ra hướng dẫn cho máy tính. Giống như bạn có thể chỉ đường cho một người bạn, lập trình viên viết các hướng dẫn từng bước mà máy tính có thể hiểu và thực thi.

## Tại sao nên học Lập trình?

- **Giải quyết vấn đề**: Lập trình dạy bạn chia nhỏ các vấn đề phức tạp thành các phần nhỏ hơn, dễ quản lý
- **Sáng tạo**: Xây dựng website, ứng dụng, game và hơn thế nữa
- **Cơ hội nghề nghiệp**: Nhu cầu cao về lập trình viên trên toàn thế giới
- **Tự động hóa**: Làm cho các công việc lặp đi lặp lại trở nên dễ dàng hơn

## Máy tính hiểu hướng dẫn như thế nào

Máy tính không hiểu trực tiếp ngôn ngữ con người. Chúng cần hướng dẫn ở định dạng cụ thể gọi là **code**. Các ngôn ngữ lập trình như JavaScript, Python hoặc Java giúp chúng ta viết các hướng dẫn này theo cách mà cả con người và máy tính đều có thể đọc được.

Hãy bắt đầu hành trình của bạn! 🚀`,
          pl: `# Czym jest Programowanie?

Programowanie to sztuka wydawania instrukcji komputerom. Podobnie jak możesz podać wskazówki przyjacielowi, programiści piszą instrukcje krok po kroku, które komputer może zrozumieć i wykonać.

## Dlaczego warto uczyć się Programowania?

- **Rozwiązywanie problemów**: Programowanie uczy dzielić złożone problemy na mniejsze, łatwiejsze do zarządzania części
- **Kreatywność**: Twórz strony internetowe, aplikacje, gry i więcej
- **Możliwości kariery**: Wysokie zapotrzebowanie na programistów na całym świecie
- **Automatyzacja**: Ułatwiaj powtarzalne zadania

## Jak komputery rozumieją instrukcje

Komputery nie rozumieją bezpośrednio języka ludzkiego. Potrzebują instrukcji w określonym formacie zwanym **kodem**. Języki programowania takie jak JavaScript, Python czy Java pomagają nam pisać te instrukcje w sposób czytelny zarówno dla ludzi, jak i komputerów.

Zacznijmy Twoją podróż! 🚀`,
        },
      },
      {
        classId: introClass._id,
        title: {
          en: "Your First Program",
          vi: "Chương trình đầu tiên của bạn",
          pl: "Twój pierwszy program",
        },
        description: {
          en: "Write and run your very first line of code",
          vi: "Viết và chạy dòng code đầu tiên của bạn",
          pl: "Napisz i uruchom swoją pierwszą linię kodu",
        },
        type: "code_along" as const,
        order: 2,
        estimatedMinutes: 8,
        xpReward: 25,
        content: {
          en: `# Your First Program

Every programmer starts somewhere, and traditionally that somewhere is with a "Hello, World!" program. Let's write yours!

## The Classic Hello World

In JavaScript, we use \`console.log()\` to display messages. Think of it as telling the computer to "say something."`,
          vi: `# Chương trình đầu tiên của bạn

Mọi lập trình viên đều bắt đầu từ đâu đó, và theo truyền thống đó là với chương trình "Hello, World!". Hãy viết chương trình của bạn!

## Hello World kinh điển

Trong JavaScript, chúng ta sử dụng \`console.log()\` để hiển thị thông báo. Hãy nghĩ về nó như việc bảo máy tính "nói gì đó."`,
          pl: `# Twój pierwszy program

Każdy programista zaczyna gdzieś, a tradycyjnie tym miejscem jest program "Hello, World!". Napiszmy Twój!

## Klasyczne Hello World

W JavaScript używamy \`console.log()\` do wyświetlania wiadomości. Pomyśl o tym jak o powiedzeniu komputerowi "powiedz coś."`,
        },
        codeExamples: [
          {
            code: `console.log("Hello, World!");`,
            language: "javascript",
            explanation: {
              en: "This single line tells the computer to display the text 'Hello, World!' on the screen.",
              vi: "Dòng này bảo máy tính hiển thị văn bản 'Hello, World!' trên màn hình.",
              pl: "Ta pojedyncza linia mówi komputerowi, aby wyświetlił tekst 'Hello, World!' na ekranie.",
            },
          },
          {
            code: `// You can print anything!
console.log("My name is Sproutly Student");
console.log(2024);
console.log("🎉 I'm learning to code!");`,
            language: "javascript",
            explanation: {
              en: "You can print text, numbers, and even emojis! Lines starting with // are comments - notes for humans that the computer ignores.",
              vi: "Bạn có thể in văn bản, số và thậm chí cả emoji! Các dòng bắt đầu bằng // là chú thích - ghi chú cho con người mà máy tính bỏ qua.",
              pl: "Możesz wypisywać tekst, liczby, a nawet emoji! Linie zaczynające się od // to komentarze - notatki dla ludzi, które komputer ignoruje.",
            },
          },
        ],
      },
      {
        classId: introClass._id,
        title: {
          en: "Understanding Code Structure",
          vi: "Hiểu cấu trúc Code",
          pl: "Zrozumienie struktury kodu",
        },
        description: {
          en: "Learn how code is organized and executed",
          vi: "Tìm hiểu cách code được tổ chức và thực thi",
          pl: "Dowiedz się jak kod jest organizowany i wykonywany",
        },
        type: "theory" as const,
        order: 3,
        estimatedMinutes: 6,
        xpReward: 20,
        content: {
          en: `# Understanding Code Structure

Code runs from top to bottom, one line at a time. Understanding this flow is crucial for writing programs that work correctly.

## Sequential Execution

When you write multiple lines of code, they execute in order:

\`\`\`javascript
console.log("First");
console.log("Second");
console.log("Third");
\`\`\`

This will always print First, then Second, then Third.

## Key Concepts

- **Statements**: Each instruction is called a statement
- **Syntax**: The rules for how code must be written
- **Semicolons**: In JavaScript, we end statements with ; (optional but recommended)`,
          vi: `# Hiểu cấu trúc Code

Code chạy từ trên xuống dưới, mỗi lần một dòng. Hiểu luồng này rất quan trọng để viết các chương trình hoạt động đúng.

## Thực thi tuần tự

Khi bạn viết nhiều dòng code, chúng thực thi theo thứ tự:

\`\`\`javascript
console.log("First");
console.log("Second");
console.log("Third");
\`\`\`

Điều này sẽ luôn in ra First, sau đó Second, rồi Third.

## Khái niệm chính

- **Câu lệnh**: Mỗi hướng dẫn được gọi là một câu lệnh
- **Cú pháp**: Các quy tắc về cách code phải được viết
- **Dấu chấm phẩy**: Trong JavaScript, chúng ta kết thúc câu lệnh bằng ; (tùy chọn nhưng được khuyến nghị)`,
          pl: `# Zrozumienie struktury kodu

Kod wykonuje się od góry do dołu, jedna linia na raz. Zrozumienie tego przepływu jest kluczowe dla pisania programów, które działają poprawnie.

## Wykonanie sekwencyjne

Kiedy piszesz wiele linii kodu, wykonują się one po kolei:

\`\`\`javascript
console.log("First");
console.log("Second");
console.log("Third");
\`\`\`

To zawsze wypisze First, potem Second, potem Third.

## Kluczowe pojęcia

- **Instrukcje**: Każda instrukcja nazywana jest instrukcją (statement)
- **Składnia**: Zasady pisania kodu
- **Średniki**: W JavaScript kończymy instrukcje ; (opcjonalne, ale zalecane)`,
        },
      },
      {
        classId: introClass._id,
        title: {
          en: "Practice: Print Messages",
          vi: "Thực hành: In thông báo",
          pl: "Ćwiczenie: Wypisywanie wiadomości",
        },
        description: {
          en: "Test your knowledge with console.log exercises",
          vi: "Kiểm tra kiến thức với các bài tập console.log",
          pl: "Sprawdź swoją wiedzę z ćwiczeniami console.log",
        },
        type: "exercise" as const,
        order: 4,
        estimatedMinutes: 7,
        xpReward: 30,
        questions: [
          {
            id: "q1",
            type: "multiple_choice" as const,
            question: {
              en: "What does console.log() do?",
              vi: "console.log() làm gì?",
              pl: "Co robi console.log()?",
            },
            options: [
              { en: "Creates a new file", vi: "Tạo một file mới", pl: "Tworzy nowy plik" },
              { en: "Displays output to the console", vi: "Hiển thị đầu ra ra console", pl: "Wyświetla wyjście w konsoli" },
              { en: "Deletes code", vi: "Xóa code", pl: "Usuwa kod" },
              { en: "Saves the program", vi: "Lưu chương trình", pl: "Zapisuje program" },
            ],
            correctAnswer: "1",
            explanation: {
              en: "console.log() is used to display messages or values in the console, which is helpful for debugging and seeing program output.",
              vi: "console.log() được sử dụng để hiển thị thông báo hoặc giá trị trong console, rất hữu ích để gỡ lỗi và xem đầu ra của chương trình.",
              pl: "console.log() służy do wyświetlania wiadomości lub wartości w konsoli, co jest pomocne przy debugowaniu i sprawdzaniu wyjścia programu.",
            },
            points: 10,
          },
          {
            id: "q2",
            type: "code_completion" as const,
            question: {
              en: "Complete the code to print 'Hello':",
              vi: "Hoàn thành code để in 'Hello':",
              pl: "Uzupełnij kod, aby wypisać 'Hello':",
            },
            codeSnippet: `console.___("Hello");`,
            correctAnswer: "log",
            explanation: {
              en: "The correct method is console.log() - 'log' is the function name that outputs to the console.",
              vi: "Phương thức đúng là console.log() - 'log' là tên hàm xuất ra console.",
              pl: "Prawidłowa metoda to console.log() - 'log' to nazwa funkcji wypisującej do konsoli.",
            },
            points: 15,
          },
          {
            id: "q3",
            type: "true_false" as const,
            question: {
              en: "Code in JavaScript always runs from top to bottom.",
              vi: "Code trong JavaScript luôn chạy từ trên xuống dưới.",
              pl: "Kod w JavaScript zawsze wykonuje się od góry do dołu.",
            },
            correctAnswer: "true",
            explanation: {
              en: "Yes! JavaScript executes code sequentially from top to bottom (unless there are control flow statements like loops or conditionals).",
              vi: "Đúng! JavaScript thực thi code tuần tự từ trên xuống dưới (trừ khi có các câu lệnh điều khiển luồng như vòng lặp hoặc điều kiện).",
              pl: "Tak! JavaScript wykonuje kod sekwencyjnie od góry do dołu (chyba że są instrukcje przepływu sterowania jak pętle lub warunki).",
            },
            points: 10,
          },
        ],
      },
      {
        classId: introClass._id,
        title: {
          en: "Introduction Quiz",
          vi: "Bài kiểm tra Giới thiệu",
          pl: "Quiz Wprowadzający",
        },
        description: {
          en: "Complete this quiz to finish the class and earn stars",
          vi: "Hoàn thành bài kiểm tra này để kết thúc lớp học và nhận sao",
          pl: "Ukończ ten quiz, aby zakończyć klasę i zdobyć gwiazdki",
        },
        type: "quiz" as const,
        order: 5,
        estimatedMinutes: 5,
        xpReward: 50,
        questions: [
          {
            id: "quiz1",
            type: "multiple_choice" as const,
            question: {
              en: "What is programming?",
              vi: "Lập trình là gì?",
              pl: "Czym jest programowanie?",
            },
            options: [
              { en: "Playing video games", vi: "Chơi trò chơi điện tử", pl: "Granie w gry wideo" },
              { en: "Giving instructions to computers", vi: "Đưa ra hướng dẫn cho máy tính", pl: "Wydawanie instrukcji komputerom" },
              { en: "Watching tutorials", vi: "Xem hướng dẫn", pl: "Oglądanie tutoriali" },
              { en: "Using social media", vi: "Sử dụng mạng xã hội", pl: "Korzystanie z mediów społecznościowych" },
            ],
            correctAnswer: "1",
            explanation: {
              en: "Programming is the process of writing step-by-step instructions that computers can understand and execute.",
              vi: "Lập trình là quá trình viết các hướng dẫn từng bước mà máy tính có thể hiểu và thực thi.",
              pl: "Programowanie to proces pisania instrukcji krok po kroku, które komputer może zrozumieć i wykonać.",
            },
            points: 20,
          },
          {
            id: "quiz2",
            type: "multiple_choice" as const,
            question: {
              en: "Which function displays output in JavaScript?",
              vi: "Hàm nào hiển thị đầu ra trong JavaScript?",
              pl: "Która funkcja wyświetla wyjście w JavaScript?",
            },
            options: [
              { en: "print()", vi: "print()", pl: "print()" },
              { en: "console.log()", vi: "console.log()", pl: "console.log()" },
              { en: "display()", vi: "display()", pl: "display()" },
              { en: "show()", vi: "show()", pl: "show()" },
            ],
            correctAnswer: "1",
            explanation: {
              en: "In JavaScript, console.log() is the standard method to output values to the console.",
              vi: "Trong JavaScript, console.log() là phương thức tiêu chuẩn để xuất giá trị ra console.",
              pl: "W JavaScript console.log() to standardowa metoda wypisywania wartości do konsoli.",
            },
            points: 20,
          },
          {
            id: "quiz3",
            type: "true_false" as const,
            question: {
              en: "Lines starting with // are ignored by the computer.",
              vi: "Các dòng bắt đầu bằng // bị máy tính bỏ qua.",
              pl: "Linie zaczynające się od // są ignorowane przez komputer.",
            },
            correctAnswer: "true",
            explanation: {
              en: "Correct! Lines starting with // are comments - notes for programmers that the computer skips over.",
              vi: "Đúng! Các dòng bắt đầu bằng // là chú thích - ghi chú cho lập trình viên mà máy tính bỏ qua.",
              pl: "Poprawnie! Linie zaczynające się od // to komentarze - notatki dla programistów, które komputer pomija.",
            },
            points: 20,
          },
          {
            id: "quiz4",
            type: "code_completion" as const,
            question: {
              en: "Fill in the blank to print 'Sproutly':",
              vi: "Điền vào chỗ trống để in 'Sproutly':",
              pl: "Uzupełnij lukę, aby wypisać 'Sproutly':",
            },
            codeSnippet: `_____.log("Sproutly");`,
            correctAnswer: "console",
            explanation: {
              en: "console.log() requires the 'console' object followed by .log() to print output.",
              vi: "console.log() cần đối tượng 'console' theo sau bởi .log() để in đầu ra.",
              pl: "console.log() wymaga obiektu 'console' a następnie .log() do wypisania wyjścia.",
            },
            points: 20,
          },
          {
            id: "quiz5",
            type: "multiple_choice" as const,
            question: {
              en: "What character typically ends a JavaScript statement?",
              vi: "Ký tự nào thường kết thúc một câu lệnh JavaScript?",
              pl: "Jaki znak zazwyczaj kończy instrukcję JavaScript?",
            },
            options: [
              { en: ":", vi: ":", pl: ":" },
              { en: ";", vi: ";", pl: ";" },
              { en: ".", vi: ".", pl: "." },
              { en: ",", vi: ",", pl: "," },
            ],
            correctAnswer: "1",
            explanation: {
              en: "A semicolon (;) typically ends JavaScript statements. While optional in some cases, it's recommended for clarity.",
              vi: "Dấu chấm phẩy (;) thường kết thúc các câu lệnh JavaScript. Mặc dù tùy chọn trong một số trường hợp, nhưng được khuyến nghị để rõ ràng.",
              pl: "Średnik (;) zazwyczaj kończy instrukcje JavaScript. Choć opcjonalny w niektórych przypadkach, jest zalecany dla jasności.",
            },
            points: 20,
          },
        ],
      },
    ];

    for (const lesson of introLessons) {
      await ctx.db.insert("lessons", lesson);
    }

    return { status: "success", count: introLessons.length };
  },
});

// ============================================
// Seed Python Challenges for Interactive Coding
// ============================================
export const seedPythonChallenges = mutation({
  args: {},
  async handler(ctx) {
    // Check if python challenges already exist
    const existingChallenges = await ctx.db.query("pythonChallenges").collect();
    if (existingChallenges.length > 0) {
      console.log("Python challenges already exist, skipping seed");
      return { status: "skipped", reason: "Python challenges already exist" };
    }

    // Get the "Introduction to Programming" class
    const introClass = await ctx.db
      .query("classes")
      .filter((q) => q.eq(q.field("order"), 1))
      .first();

    if (!introClass) {
      return { status: "error", reason: "Classes not found. Run seedClasses first." };
    }

    // Create Python Challenge 1: Reach the Star
    const challenge1 = await ctx.db.insert("pythonChallenges", {
      title: {
        en: "Reach the Star!",
        vi: "Đến ngôi sao!",
        pl: "Dotrzyj do gwiazdki!",
      },
      description: {
        en: "Help Robo reach the star by moving forward. Type robot.move_forward() to move!",
        vi: "Giúp Robo đến ngôi sao bằng cách di chuyển về phía trước. Gõ robot.move_forward() để di chuyển!",
        pl: "Pomóż Robo dotrzeć do gwiazdki, ruszając do przodu. Wpisz robot.move_forward() aby się ruszyć!",
      },
      concepts: ["move_forward"],
      difficulty: "easy",
      grid: {
        width: 5,
        height: 5,
        robotStart: { x: 0, y: 2 },
        robotDirection: "right",
        goals: [{ x: 3, y: 2, type: "star" }],
        obstacles: [],
      },
      steps: [
        {
          order: 1,
          instruction: {
            en: "Write robot.move_forward() to move Robo one step towards the star",
            vi: "Viết robot.move_forward() để di chuyển Robo một bước về phía ngôi sao",
            pl: "Napisz robot.move_forward() aby ruszyć Robo o krok w stronę gwiazdki",
          },
          expectedPattern: "robot\\.move_forward\\(\\)",
          hints: [
            {
              en: "Type exactly: robot.move_forward()",
              vi: "Gõ chính xác: robot.move_forward()",
              pl: "Wpisz dokładnie: robot.move_forward()",
            },
          ],
        },
        {
          order: 2,
          instruction: {
            en: "Add two more move_forward() commands to reach the star!",
            vi: "Thêm hai lệnh move_forward() nữa để đến ngôi sao!",
            pl: "Dodaj jeszcze dwa polecenia move_forward() aby dotrzeć do gwiazdki!",
          },
          expectedPattern: "(robot\\.move_forward\\(\\).*){3}",
          hints: [
            {
              en: "You need 3 move_forward() commands total",
              vi: "Bạn cần tổng cộng 3 lệnh move_forward()",
              pl: "Potrzebujesz łącznie 3 poleceń move_forward()",
            },
          ],
          starterCode: "robot.move_forward()\n",
        },
      ],
      solution: "robot.move_forward()\nrobot.move_forward()\nrobot.move_forward()",
      availableCommands: ["robot.move_forward()"],
      successConditions: {
        reachGoal: true,
      },
      xpReward: 50,
    });

    // Create the lesson for the Python challenge
    await ctx.db.insert("lessons", {
      classId: introClass._id,
      title: {
        en: "Code Challenge: Reach the Star!",
        vi: "Thử thách code: Đến ngôi sao!",
        pl: "Wyzwanie kodowe: Dotrzyj do gwiazdki!",
      },
      description: {
        en: "Guide Robo to the star using move_forward commands",
        vi: "Dẫn Robo đến ngôi sao bằng lệnh move_forward",
        pl: "Poprowadź Robo do gwiazdki używając poleceń move_forward",
      },
      type: "python_challenge",
      order: 6, // After existing lessons
      estimatedMinutes: 10,
      xpReward: 50,
      challengeId: challenge1,
      content: {
        en: "Complete the coding challenge to earn XP!",
        vi: "Hoàn thành thử thách code để nhận XP!",
        pl: "Ukończ wyzwanie kodowe aby zdobyć XP!",
      },
    });

    // Create Python Challenge 2: Turn and Collect
    const challenge2 = await ctx.db.insert("pythonChallenges", {
      title: {
        en: "Turn and Collect!",
        vi: "Quay và thu thập!",
        pl: "Obróć się i zbieraj!",
      },
      description: {
        en: "Learn to turn Robo and collect the gem. Use turn_right() and turn_left() to change direction!",
        vi: "Học cách quay Robo và thu thập viên ngọc. Sử dụng turn_right() và turn_left() để đổi hướng!",
        pl: "Naucz się obracać Robo i zbierać klejnot. Użyj turn_right() i turn_left() aby zmienić kierunek!",
      },
      concepts: ["move_forward", "turn_left", "turn_right"],
      difficulty: "easy",
      grid: {
        width: 5,
        height: 5,
        robotStart: { x: 0, y: 0 },
        robotDirection: "right",
        goals: [{ x: 2, y: 2, type: "gem" }],
        obstacles: [
          { x: 2, y: 0, type: "wall" },
          { x: 2, y: 1, type: "wall" },
        ],
      },
      steps: [
        {
          order: 1,
          instruction: {
            en: "Move forward twice to get close to the wall",
            vi: "Di chuyển về phía trước hai lần để đến gần bức tường",
            pl: "Rusz do przodu dwa razy, aby zbliżyć się do ściany",
          },
          expectedPattern: "(robot\\.move_forward\\(\\).*){2}",
          hints: [
            {
              en: "Write robot.move_forward() twice on separate lines",
              vi: "Viết robot.move_forward() hai lần trên các dòng riêng biệt",
              pl: "Napisz robot.move_forward() dwa razy w osobnych liniach",
            },
          ],
        },
        {
          order: 2,
          instruction: {
            en: "Turn right and move forward to go around the wall, then turn right again to face the gem",
            vi: "Quay phải, đi tới và quay phải lại để hướng về viên ngọc",
            pl: "Obróć w prawo, idź do przodu, potem obróć ponownie w prawo aby stanąć przodem do klejnotu",
          },
          expectedPattern: "robot\\.turn_right\\(\\)",
          hints: [
            {
              en: "Use robot.turn_right() to change direction",
              vi: "Sử dụng robot.turn_right() để đổi hướng",
              pl: "Użyj robot.turn_right() aby zmienić kierunek",
            },
          ],
          starterCode: "robot.move_forward()\nrobot.move_forward()\n",
        },
        {
          order: 3,
          instruction: {
            en: "Now move forward to reach the gem!",
            vi: "Bây giờ di chuyển về phía trước để đến viên ngọc!",
            pl: "Teraz ruszaj do przodu aby dotrzeć do klejnotu!",
          },
          expectedPattern: "(robot\\.move_forward\\(\\).*){4}",
          hints: [
            {
              en: "You need to move 2 more times after turning to reach the gem",
              vi: "Bạn cần di chuyển thêm 2 lần sau khi quay để đến viên ngọc",
              pl: "Musisz ruszyć jeszcze 2 razy po obróceniu aby dotrzeć do klejnotu",
            },
          ],
          starterCode: "robot.move_forward()\nrobot.move_forward()\nrobot.turn_right()\nrobot.move_forward()\nrobot.move_forward()\nrobot.turn_right()\n",
        },
      ],
      solution: "robot.move_forward()\nrobot.move_forward()\nrobot.turn_right()\nrobot.move_forward()\nrobot.move_forward()\nrobot.turn_right()\nrobot.move_forward()\nrobot.move_forward()",
      availableCommands: ["robot.move_forward()", "robot.turn_right()", "robot.turn_left()"],
      successConditions: {
        reachGoal: true,
      },
      xpReward: 75,
    });

    // Create the lesson for the second Python challenge
    await ctx.db.insert("lessons", {
      classId: introClass._id,
      title: {
        en: "Code Challenge: Turn and Collect!",
        vi: "Thử thách code: Quay và thu thập!",
        pl: "Wyzwanie kodowe: Obróć się i zbieraj!",
      },
      description: {
        en: "Learn to navigate around obstacles using turn commands",
        vi: "Học cách điều hướng quanh chướng ngại vật bằng lệnh quay",
        pl: "Naucz się nawigować wokół przeszkód używając poleceń obracania",
      },
      type: "python_challenge",
      order: 7,
      estimatedMinutes: 15,
      xpReward: 75,
      challengeId: challenge2,
      content: {
        en: "Complete the coding challenge to earn XP!",
        vi: "Hoàn thành thử thách code để nhận XP!",
        pl: "Ukończ wyzwanie kodowe aby zdobyć XP!",
      },
    });

    return { 
      status: "success", 
      challengeCount: 2, 
      message: "Created 2 Python challenges with lessons" 
    };
  },
});

// Run all seeds in order
export const seedAll = mutation({
  args: {},
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async handler(_ctx) {
    // This is a helper to run from the dashboard
    // In practice, call each seed function separately
    return { 
      status: "info", 
      message: "Please run seedLevels, then seedClasses, then seedLessons, then seedPythonChallenges in order from the Convex Dashboard" 
    };
  },
});

// ============================================
// Seed Courses for /courses page
// ============================================
export const seedCourses = mutation({
  args: {},
  async handler(ctx) {
    // Check if courses already exist
    const existingCourses = await ctx.db.query("courses").collect();
    if (existingCourses.length > 0) {
      console.log("Courses already exist, skipping seed");
      return { status: "skipped", reason: "Courses already exist" };
    }

    // Create Senior Track Courses
    const seniorCourse1 = await ctx.db.insert("courses", {
      ageTrack: "senior",
      name: {
        en: "Python Fundamentals",
        vi: "Cơ bản Python",
        pl: "Podstawy Pythona",
      },
      description: {
        en: "Learn Python programming from scratch. Variables, loops, functions, and more!",
        vi: "Học lập trình Python từ đầu. Biến, vòng lặp, hàm và nhiều hơn nữa!",
        pl: "Naucz się programowania w Pythonie od podstaw. Zmienne, pętle, funkcje i więcej!",
      },
      icon: "🐍",
      color: "emerald",
      order: 1,
      difficulty: "beginner",
      estimatedHours: 10,
      totalLessons: 5,
      concepts: ["variables", "loops", "functions", "conditionals"],
      prerequisites: [],
      isPublished: true,
    });

    const seniorCourse2 = await ctx.db.insert("courses", {
      ageTrack: "senior",
      name: {
        en: "Data Structures & Algorithms",
        vi: "Cấu trúc dữ liệu & Thuật toán",
        pl: "Struktury danych i Algorytmy",
      },
      description: {
        en: "Master essential data structures and algorithms for technical interviews.",
        vi: "Thành thạo cấu trúc dữ liệu và thuật toán thiết yếu cho phỏng vấn kỹ thuật.",
        pl: "Opanuj niezbędne struktury danych i algorytmy na rozmowy techniczne.",
      },
      icon: "🧮",
      color: "blue",
      order: 2,
      difficulty: "intermediate",
      estimatedHours: 20,
      totalLessons: 10,
      concepts: ["arrays", "linked-lists", "trees", "sorting", "searching"],
      prerequisites: [seniorCourse1],
      isPublished: true,
    });

    // Create Junior Track Courses
    const juniorCourse1 = await ctx.db.insert("courses", {
      ageTrack: "junior",
      name: {
        en: "Robot Adventures",
        vi: "Phiêu lưu Robot",
        pl: "Przygody Robota",
      },
      description: {
        en: "Program a cute robot to collect gems! Learn coding through fun games.",
        vi: "Lập trình robot dễ thương để thu thập đá quý! Học code qua trò chơi vui nhộn.",
        pl: "Programuj słodkiego robota do zbierania klejnotów! Ucz się kodowania przez gry.",
      },
      icon: "🤖",
      color: "orange",
      order: 1,
      difficulty: "beginner",
      estimatedHours: 5,
      totalLessons: 5,
      concepts: ["sequences", "commands", "loops"],
      prerequisites: [],
      isPublished: true,
    });

    // Create lessons for Python Fundamentals (first 2 are free demo)
    const pyLessons = [
      {
        courseId: seniorCourse1,
        title: { en: "Welcome to Python!", vi: "Chào mừng đến với Python!", pl: "Witaj w Pythonie!" },
        description: { en: "Your first Python program", vi: "Chương trình Python đầu tiên của bạn", pl: "Twój pierwszy program w Pythonie" },
        type: "theory" as const,
        order: 1,
        estimatedMinutes: 10,
        xpReward: 25,
        isFree: true,
        content: {
          en: "# Welcome to Python!\\n\\nPython is one of the most popular programming languages in the world. It's used by companies like Google, Netflix, and Instagram.\\n\\n## Why Python?\\n\\n- Easy to read and write\\n- Great for beginners\\n- Powerful for experts\\n- Used in AI, web development, data science\\n\\n## Your First Program\\n\\nThe classic first program in any language is 'Hello, World!'\\n\\n```python\\nprint('Hello, World!')\\n```\\n\\nClick 'Complete Lesson' to continue!",
          vi: "# Chào mừng đến với Python!\\n\\nPython là một trong những ngôn ngữ lập trình phổ biến nhất thế giới...",
          pl: "# Witaj w Pythonie!\\n\\nPython jest jednym z najpopularniejszych języków programowania na świecie...",
        },
      },
      {
        courseId: seniorCourse1,
        title: { en: "Variables & Data Types", vi: "Biến & Kiểu dữ liệu", pl: "Zmienne i Typy danych" },
        description: { en: "Learn to store and manipulate data", vi: "Học cách lưu trữ và xử lý dữ liệu", pl: "Naucz się przechowywać i manipulować danymi" },
        type: "theory" as const,
        order: 2,
        estimatedMinutes: 15,
        xpReward: 30,
        isFree: true,
        content: {
          en: "# Variables & Data Types\\n\\nVariables are containers that store data values.\\n\\n## Creating Variables\\n\\n```python\\nname = 'Alice'\\nage = 15\\nheight = 1.65\\nis_student = True\\n```\\n\\n## Data Types\\n\\n- **String**: Text in quotes ('hello')\\n- **Integer**: Whole numbers (42)\\n- **Float**: Decimal numbers (3.14)\\n- **Boolean**: True or False",
          vi: "# Biến & Kiểu dữ liệu\\n\\nBiến là các container lưu trữ giá trị dữ liệu...",
          pl: "# Zmienne i Typy danych\\n\\nZmienne to kontenery przechowujące wartości danych...",
        },
      },
      {
        courseId: seniorCourse1,
        title: { en: "Quiz: Python Basics", vi: "Quiz: Python Cơ bản", pl: "Quiz: Podstawy Pythona" },
        description: { en: "Test your knowledge!", vi: "Kiểm tra kiến thức của bạn!", pl: "Sprawdź swoją wiedzę!" },
        type: "quiz" as const,
        order: 3,
        estimatedMinutes: 10,
        xpReward: 50,
        isFree: false,
        questions: [
          {
            id: "q1",
            type: "multiple_choice" as const,
            question: { en: "What function is used to display output in Python?", vi: "Hàm nào dùng để hiển thị output trong Python?", pl: "Jaka funkcja służy do wyświetlania wyjścia w Pythonie?" },
            options: [{ en: "print()", vi: "print()", pl: "print()" }, { en: "display()", vi: "display()", pl: "display()" }, { en: "show()", vi: "show()", pl: "show()" }, { en: "output()", vi: "output()", pl: "output()" }],
            correctAnswer: "print()",
            explanation: { en: "The print() function is used to display output in Python.", vi: "Hàm print() dùng để hiển thị output trong Python.", pl: "Funkcja print() służy do wyświetlania wyjścia w Pythonie." },
            points: 25,
          },
          {
            id: "q2",
            type: "multiple_choice" as const,
            question: { en: "Which is NOT a valid Python data type?", vi: "Đâu KHÔNG phải là kiểu dữ liệu Python hợp lệ?", pl: "Który NIE jest prawidłowym typem danych w Pythonie?" },
            options: [{ en: "String", vi: "String", pl: "String" }, { en: "Integer", vi: "Integer", pl: "Integer" }, { en: "Character", vi: "Character", pl: "Character" }, { en: "Boolean", vi: "Boolean", pl: "Boolean" }],
            correctAnswer: "Character",
            explanation: { en: "Python doesn't have a separate character type - single characters are just strings of length 1.", vi: "Python không có kiểu character riêng - ký tự đơn chỉ là chuỗi có độ dài 1.", pl: "Python nie ma oddzielnego typu znakowego - pojedyncze znaki to po prostu ciągi o długości 1." },
            points: 25,
          },
        ],
      },
    ];

    for (const lesson of pyLessons) {
      await ctx.db.insert("lessons", lesson);
    }

    // Create lessons for Robot Adventures (first 2 are free demo)
    const robotLessons = [
      {
        courseId: juniorCourse1,
        title: { en: "Meet the Robot! 🤖", vi: "Gặp Robot! 🤖", pl: "Poznaj Robota! 🤖" },
        description: { en: "Learn about your new robot friend", vi: "Tìm hiểu về người bạn robot mới của bạn", pl: "Poznaj swojego nowego przyjaciela robota" },
        type: "theory" as const,
        order: 1,
        estimatedMinutes: 5,
        xpReward: 20,
        isFree: true,
        content: {
          en: "# Meet Your Robot! 🤖\\n\\nHello, young programmer! You're about to go on an amazing adventure with your new robot friend.\\n\\n## Your Robot Can:\\n\\n- 🚶 Move forward\\n- ↩️ Turn left\\n- ↪️ Turn right\\n- 💎 Collect gems\\n\\n## Your Mission\\n\\nHelp the robot collect all the gems by giving it commands!\\n\\nReady to start? Click 'Complete Lesson' and let's code!",
          vi: "# Gặp Robot của bạn! 🤖\\n\\nXin chào, lập trình viên nhỏ! Bạn sắp bắt đầu một cuộc phiêu lưu tuyệt vời với người bạn robot mới...",
          pl: "# Poznaj swojego Robota! 🤖\\n\\nCześć, młody programisto! Właśnie zaczynasz niesamowitą przygodę ze swoim nowym przyjacielem robotem...",
        },
      },
      {
        courseId: juniorCourse1,
        title: { en: "First Steps 👣", vi: "Những bước đầu tiên 👣", pl: "Pierwsze kroki 👣" },
        description: { en: "Make the robot move!", vi: "Làm cho robot di chuyển!", pl: "Spraw by robot się ruszył!" },
        type: "theory" as const,
        order: 2,
        estimatedMinutes: 5,
        xpReward: 20,
        isFree: true,
        content: {
          en: "# First Steps! 👣\\n\\nLet's learn our first command!\\n\\n## Move Forward\\n\\n```python\\nrobot.move_forward()\\n```\\n\\nThis tells the robot to take one step forward.\\n\\n## Try It!\\n\\nIn the next lesson, you'll write code to move the robot!\\n\\nRemember: Robots do EXACTLY what you tell them. No more, no less!",
          vi: "# Những bước đầu tiên! 👣\\n\\nHãy học lệnh đầu tiên của chúng ta!...",
          pl: "# Pierwsze kroki! 👣\\n\\nNauczmy się naszego pierwszego polecenia!...",
        },
      },
    ];

    for (const lesson of robotLessons) {
      await ctx.db.insert("lessons", lesson);
    }

    return { 
      status: "success", 
      courseCount: 3,
      lessonCount: pyLessons.length + robotLessons.length,
      message: "Created 3 courses with demo lessons" 
    };
  },
});

