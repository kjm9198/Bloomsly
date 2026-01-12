export interface MissionLevel {
  id: string;
  module: number;
  level: number;
  trackId: 'python' | 'sql';
  title: {
    en: string;
    pl: string;
    vi: string;
  };
  description: {
    en: string;
    pl: string;
    vi: string;
  };
  careerContext: {
    en: string;
    pl: string;
    vi: string;
  };
  objective: {
    en: string;
    pl: string;
    vi: string;
  };
  category: "core" | "flow" | "data" | "boss";
  isBoss?: boolean;
  xpReward: number;
  mastery?: {
    discovery: {
      metaphorTitle: { en: string; pl: string; vi: string };
      conceptDefinition: { en: string; pl: string; vi: string };
      careerIntel: { en: string; pl: string; vi: string };
    };
    quiz: {
      challenge: { en: string; pl: string; vi: string };
    };
    project: {
      title: { en: string; pl: string; vi: string };
      instructions: { en: string; pl: string; vi: string };
    };
  };
}

export const MISSION_REGISTRY: MissionLevel[] = [
  // --- MODULE 1: IGNITION (Basics) ---
  {
    id: "py-01-01",
    module: 1,
    level: 1,
    trackId: "python",
    category: "core",
    xpReward: 100,
    title: { en: "The Data Box", pl: "Skrzynia Danych", vi: "Hộp Dữ Liệu" },
    description: {
      en: "Imagine a box with a label. You can put numbers or words inside. In Python, we call this a 'Variable'.",
      pl: "Wyobraź sobie pudełko z etykietą. Możesz włożyć do środka liczby lub słowa. W Pythonie nazywamy to 'Zmienną'.",
      vi: "Hãy tưởng tượng một cái hộp có nhãn. Bạn có thể đặt số hoặc từ vào bên trong. Trong Python, gọi là 'Biến'."
    },
    careerContext: {
      en: "Software Engineers use variables to save user settings like 'Dark Mode'.",
      pl: "Inżynierowie Oprogramowania używają zmiennych do zapamiętywania ustawień (np. Tryb Ciemny).",
      vi: "Kỹ sư phần mềm dùng biến để lưu cài đặt người dùng (ví dụ: Chế độ tối)."
    },
    objective: {
      en: "Assign valid values to x.",
      pl: "Przypisz poprawne wartości do x.",
      vi: "Gán giá trị hợp lệ cho x."
    },
    mastery: {
      discovery: {
        metaphorTitle: { 
          en: "The Smart Label", 
          pl: "Inteligentna Etykieta", 
          vi: "Nhãn Dán Thông Minh" 
        },
        conceptDefinition: { 
          en: "A variable is a name you give to data so you can find it later. It's like sticking a label on a box.", 
          pl: "Zmienna to nazwa, którą nadajesz danym, aby móc je później odnaleźć. To jak przyklejenie etykiety na pudełko.", 
          vi: "Biến là một cái tên bạn đặt cho dữ liệu để có thể tìm thấy nó sau này. Giống như dán nhãn lên hộp." 
        },
        careerIntel: {
          en: "Software Engineers at Instagram use variables like user_name and follower_count to display your profile correctly every time you log in!",
          pl: "Inżynierowie w Instagramie używają zmiennych takich jak user_name czy follower_count, by wyświetlać Twój profil poprawnie za każdym razem!",
          vi: "Kỹ sư phần mềm tại Instagram dùng biến như user_name và follower_count để hiển thị hồ sơ của bạn chính xác mỗi khi đăng nhập!"
        }
      },
      quiz: {
        challenge: {
          en: "Quick! Label the pilot's name before the ship takes off.",
          pl: "Szybko! Oznacz imię pilota, zanim statek wystartuje.",
          vi: "Nhanh lên! Hãy dán nhãn tên phi công trước khi con tàu cất cánh."
        }
      },
      project: {
        title: {
          en: "Profile Architect",
          pl: "Architekt Profili",
          vi: "Kiến trúc sư Hồ sơ"
        },
        instructions: {
          en: "You are now a Profile Architect. Use labels to build a hero. Create variables for Name, Power Level, and Active Status.",
          pl: "Jesteś teraz Architektem Profili. Użyj etykiet, aby zbudować bohatera. Stwórz zmienne dla Imienia, Poziomu Mocy i Statusu.",
          vi: "Bây giờ bạn là Kiến trúc sư Hồ sơ. Hãy dùng nhãn dán để tạo ra anh hùng. Tạo biến cho Tên, Cấp độ Sức mạnh và Trạng thái."
        }
      }
    }
  },
  {
    id: "py-01-02",
    module: 1,
    level: 2,
    trackId: "python",
    category: "core",
    xpReward: 120,
    title: { en: "Math Thrusters", pl: "Silniki Matematyczne", vi: "Động Cơ Toán Học" },
    description: {
      en: "Computers are fast calculators. We use Operators (+, -, *, /) to process data and calculate fuel.",
      pl: "Komputery to szybkie kalkulatory. Używamy operatorów (+, -, *, /) do obliczania paliwa.",
      vi: "Máy tính tính toán rất nhanh. Dùng (+, -, *, /) để tính nhiên liệu."
    },
    careerContext: {
      en: "Game Physicists use math to calculate gravity and jump height.",
      pl: "Fizycy gier używają matematyki do obliczania grawitacji i skoków.",
      vi: "Nhà vật lý game dùng toán để tính trọng lực và độ cao nhảy."
    },
    objective: {
      en: "Calculate fuel * distance.",
      pl: "Oblicz paliwo * dystans.",
      vi: "Tính nhiên liệu * khoảng cách."
    }
  },
  {
    id: "py-01-boss",
    module: 1,
    level: 3,
    trackId: "python",
    category: "boss",
    isBoss: true,
    xpReward: 500,
    title: { en: "The Security Gate", pl: "Brama Bezpieczeństwa", vi: "Cổng An Ninh" },
    description: {
      en: "CAPSTONE MISSION. Combine Variables and Math to build a security scanner.",
      pl: "MISJA KOŃCOWA. Połącz zmienne i matematykę, by zbudować skaner.",
      vi: "NHIỆM VỤ CẤP CAO. Kết hợp Biến và Toán để xây máy quét."
    },
    careerContext: {
      en: "Cybersecurity Analysts build logic gates to protect servers.",
      pl: "Analitycy Cyberbezpieczeństwa budują bramki logiczne chroniące serwery.",
      vi: "Chuyên gia an ninh mạng xây cổng logic bảo vệ máy chủ."
    },
    objective: {
        en: "Pass validation logic.",
        pl: "Przejdź walidację logiczną.",
        vi: "Vượt qua logic xác thực."
    }
  },

  // --- MODULE 2: NAVIGATION (Logic) ---
  {
    id: "py-02-01",
    module: 2,
    level: 1,
    trackId: "python",
    category: "flow",
    xpReward: 150,
    title: { en: "The Choice Gate", pl: "Brama Wyboru", vi: "Cổng Lựa Chọn" },
    description: {
      en: "Code needs to make decisions. 'If' fuel is low, land immediately.",
      pl: "Kod musi podejmować decyzje. 'Jeśli' paliwo jest niskie, ląduj.",
      vi: "Mã cần ra quyết định. 'Nếu' nhiên liệu thấp, hạ cánh ngay."
    },
    careerContext: {
      en: "Game Devs use IF statements to check if player HP > 0.",
      pl: "Twórcy Gier używają IF, by sprawdzić czy HP gracza > 0.",
      vi: "Dev Game dùng IF để kiểm tra máu người chơi > 0."
    },
    objective: {
        en: "Route the ship correctly.",
        pl: "Skieruj statek poprawnie.",
        vi: "Điều hướng tàu đúng cách."
    }
  },
  {
    id: "py-02-02",
    module: 2,
    level: 2,
    trackId: "python",
    category: "flow",
    xpReward: 180,
    title: { en: "Truth Scanners", pl: "Skanery Prawdy", vi: "Máy Quét Sự Thật" },
    description: {
      en: "Booleans are simple: True or False. Like a light switch.",
      pl: "Wartości logiczne są proste: Prawda lub Fałsz. Jak włącznik światła.",
      vi: "Boolean rất đơn giản: Đúng hoặc Sai. Như công tắc đèn."
    },
    careerContext: {
      en: "AI Engineers use booleans to flag trustworthy data.",
      pl: "Inżynierowie AI używają wartości logicznych do oznaczania wiarygodnych danych.",
      vi: "Kỹ sư AI dùng boolean để đánh dấu dữ liệu tin cậy."
    },
    objective: {
        en: "Set flags to True/False.",
        pl: "Ustaw flagi na True/False.",
        vi: "Đặt cờ thành True/False."
    }
  },

  // --- MODULE 3: OPTIMIZATION (Loops) ---
  {
    id: "py-03-01",
    module: 3,
    level: 1,
    trackId: "python",
    category: "flow",
    xpReward: 250,
    title: { en: "The Repeat Machine", pl: "Maszyna Powtórzeń", vi: "Máy Lặp Lại" },
    description: {
      en: "Automation engine. Repeat a task 100 times without writing code 100 times.",
      pl: "Silnik automatyzacji. Powtórz zadanie 100 razy bez pisania kodu 100 razy.",
      vi: "Động cơ tự động hóa. Lặp lại 100 lần mà không cần viết mã 100 lần."
    },
    careerContext: {
      en: "DevOps Engineers use loops to update thousands of servers at once.",
      pl: "Inżynierowie DevOps używają pętli do aktualizacji tysięcy serwerów naraz.",
      vi: "Kỹ sư DevOps dùng vòng lặp cập nhật hàng nghìn máy chủ cùng lúc."
    },
    objective: {
        en: "Loop 5 times.",
        pl: "Pętla 5 razy.",
        vi: "Lặp 5 lần."
    }
  },
  {
    id: "py-03-02",
    module: 3,
    level: 2,
    trackId: "python",
    category: "flow",
    xpReward: 280,
    title: { en: "Sentinel Loops", pl: "Pętle Strażnicze", vi: "Vòng Lặp Lính Canh" },
    description: {
      en: "A While Loop keeps running UNTIL a condition changes. Watch out for infinite loops!",
      pl: "Pętla While działa DOPÓKI warunek się nie zmieni. Uważaj na pętle nieskończone!",
      vi: "Vòng lặp While chạy CHO ĐẾN KHI điều kiện thay đổi. Cẩn thận lặp vô hạn!"
    },
    careerContext: {
      en: "Backend Developers use While loops to keep servers listening for requests.",
      pl: "Backend Developerzy używają pętli While, by serwer nasłuchiwał żądań.",
      vi: "Backend Dev dùng While để máy chủ luôn lắng nghe yêu cầu."
    },
    objective: {
        en: "Run until condition met.",
        pl: "Uruchom do spełnienia warunku.",
        vi: "Chạy đến khi đạt điều kiện."
    }
  },

  // --- MODULE 4: DATA STORAGE ---
  {
    id: "py-04-01",
    module: 4,
    level: 1,
    trackId: "python",
    category: "data",
    xpReward: 300,
    title: { en: "The Cargo Bay", pl: "Ładownia", vi: "Kho Hàng" },
    description: {
      en: "Lists organize data in order. Access items by their index number.",
      pl: "Listy porządkują dane. Dostęp do elementów uzyskujesz przez ich indeks.",
      vi: "Danh sách sắp xếp dữ liệu. Truy cập mục bằng chỉ số."
    },
    careerContext: {
      en: "E-commerce Devs use lists to manage shopping carts.",
      pl: "Programiści E-commerce używają list do zarządzania koszykami zakupowymi.",
      vi: "Dev E-commerce dùng danh sách quản lý giỏ hàng."
    },
    objective: {
        en: "Create a list.",
        pl: "Stwórz listę.",
        vi: "Tạo danh sách."
    }
  },
  {
    id: "py-04-02",
    module: 4,
    level: 2,
    trackId: "python",
    category: "data",
    xpReward: 320,
    title: { en: "The Unbreakable Box", pl: "Niezniszczalne Pudełko", vi: "Chiếc Hộp Bất Hoại" },
    description: {
      en: "Tuples are immutable lists. Once sealed, they cannot be changed.",
      pl: "Krotki (Tuples) to listy niezmienne. Raz zamknięte, nie mogą być zmienione.",
      vi: "Tuples là danh sách bất biến. Đã đóng là không thể đổi."
    },
    careerContext: {
      en: "Security Engineers use tuples to store coordinates or cryptographic keys.",
      pl: "Inżynierowie Bezpieczeństwa używają krotek do zapisu kluczy kryptograficznych.",
      vi: "Kỹ sư bảo mật dùng tuples để lưu tọa độ hoặc khóa mật mã."
    },
    objective: {
        en: "Identify the tuple.",
        pl: "Zidentyfikuj krotkę.",
        vi: "Xác định tuple."
    }
  },
  {
    id: "py-04-03",
    module: 4,
    level: 3,
    trackId: "python",
    category: "data",
    xpReward: 350,
    title: { en: "The Database Vault", pl: "Skarbiec Danych", vi: "Hầm Dữ Liệu" },
    description: {
      en: "Dictionaries store data in Key-Value pairs. Like a real dictionary.",
      pl: "Słowniki przechowują dane w parach Klucz-Wartość. Jak prawdziwy słownik.",
      vi: "Từ điển lưu dữ liệu dạng Khóa-Giá trị. Như từ điển thật."
    },
    careerContext: {
      en: "Data Scientists use dictionaries to map user IDs to profiles.",
      pl: "Data Scientists używają słowników do mapowania ID użytkowników na profile.",
      vi: "Nhà khoa học dữ liệu dùng từ điển để ánh xạ ID người dùng với hồ sơ."
    },
    objective: {
        en: "Map keys to values.",
        pl: "Mapuj klucze do wartości.",
        vi: "Ánh xạ khóa và giá trị."
    }
  }
];

export const getMission = (id: string, lang: 'en' | 'pl' | 'vi' = 'en') => {
    const mission = MISSION_REGISTRY.find(m => m.id === id);
    if (!mission) return null;
    return {
        ...mission,
        title: mission.title[lang],
        description: mission.description[lang],
        careerContext: mission.careerContext[lang],
        objective: mission.objective[lang]
    };
};
