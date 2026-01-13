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
      interactiveType?: "messy-brain" | "vacuum-tube";
      lessonPlan?: {
        concept: { title: { en: string; pl: string; vi: string }; text: { en: string; pl: string; vi: string } };
        rules: { title: { en: string; pl: string; vi: string }; text: { en: string; pl: string; vi: string }; codeSnippet: string };
        guide: { title: { en: string; pl: string; vi: string }; text: { en: string; pl: string; vi: string } };
        anatomy?: {
            title: { en: string; pl: string; vi: string };
            syntax: string;
            explanation: { en: string; pl: string; vi: string };
        };
        trap?: {
            title: { en: string; pl: string; vi: string };
            text: { en: string; pl: string; vi: string };
        };
      };
    };
    quiz: {
      challenge: { en: string; pl: string; vi: string };
      items?: Array<{ id: string; type: "string" | "integer" | "boolean"; value: string | number | boolean }>;
      labels?: Array<{ id: string; acceptedType: "string" | "integer" | "boolean"; name: string; expectedItemId?: string }>;
    };
    project: {
      title: { en: string; pl: string; vi: string };
      instructions: { en: string; pl: string; vi: string };
      outputTemplate?: "hero-card" | "citizen-id";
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
      en: "Variables are the computer's memory. Without them, it forgets everything instantly.",
      pl: "Zmienne to pamięć komputera. Bez nich natychmiast o wszystkim zapomina.",
      vi: "Biến là bộ nhớ của máy tính. Không có chúng, nó sẽ quên mọi thứ ngay lập tức."
    },
    careerContext: {
      en: "Netflix engineers use variables to remember where you paused your movie.",
      pl: "Inżynierowie Netflixa używają zmiennych, by pamiętać, gdzie zatrzymałeś film.",
      vi: "Kỹ sư Netflix dùng biến để nhớ bạn đã dừng phim ở đâu."
    },
    objective: {
      en: "Initialize the memory banks.",
      pl: "Zainicjuj banki pamięci.",
      vi: "Khởi tạo ngân hàng bộ nhớ."
    },
    mastery: {
      discovery: {
        metaphorTitle: { 
          en: "The Forgetful Machine", 
          pl: "Zapominalska Maszyna", 
          vi: "Cỗ Máy Hay Quên" 
        },
        conceptDefinition: { 
          en: "A computer is like a genius with a 1-second memory. It can solve complex math instantly, but it forgets the result as soon as it's done. To build anything—a game, an app, or a space station—we need to give the computer a Digital Memory.\n\nA Variable is a 'Smart Label' you stick on a piece of data. When you say player_score = 100, you are telling the computer: 'Hey, take this number 100 and put it in a slot labeled player_score!'", 
          pl: "Komputer jest jak geniusz z 1-sekundową pamięcią. Potrafi błyskawicznie rozwiązać skomplikowane równania, ale zapomina wynik zaraz po zakończeniu. Aby zbudować cokolwiek — grę, aplikację czy stację kosmiczną — musimy dać komputerowi Cyfrową Pamięć.\n\nZmienna to 'Inteligentna Etykieta', którą przyklejasz do danych. Kiedy piszesz wynik_gracza = 100, mówisz komputerowi: 'Hej, weź tę liczbę 100 i włóż ją do gniazda o nazwie wynik_gracza!'", 
          vi: "Máy tính giống như một thiên tài có trí nhớ chỉ kéo dài 1 giây. Nó có thể giải các phép toán phức tạp ngay lập tức, nhưng lại quên kết quả ngay khi vừa xong. Để xây dựng bất cứ thứ gì — một trò chơi, một ứng dụng hay một trạm vũ trụ — chúng ta cần cung cấp cho máy tính một Bộ nhớ Kỹ thuật số.\n\nBiến là một 'Nhãn dán Thông minh' mà bạn dán lên một phần dữ liệu. Khi bạn viết diem_nguoi_choi = 100, bạn đang nói với máy tính: 'Này, hãy lấy con số 100 này và đặt nó vào một ngăn có nhãn diem_nguoi_choi!'" 
        },
        careerIntel: {
          en: "Software Engineers at Netflix use these 'Labels' to remember exactly which episode you are watching.",
          pl: "Inżynierowie oprogramowania w Netflix używają tych 'Etykiet', aby dokładnie zapamiętać, który odcinek oglądasz.",
          vi: "Kỹ sư phần mềm tại Netflix sử dụng những 'Nhãn' này để ghi nhớ chính xác tập phim bạn đang xem."
        },
        interactiveType: "messy-brain",
        lessonPlan: {
          concept: { 
            title: { en: "What is Programming?", pl: "Co to jest Programowanie?", vi: "Lập trình là gì?" },
            text: { 
              en: "Programming is simply giving specific instructions to a computer. However, the computer is literal-minded.\n\nImagine a robot chef. If you say 'Make a sandwich', it fails. You must say:\n1. Open bag.\n2. Take slice.\n3. Apply spread.\n\nVariables are the ingredients we use in these recipes.",
              pl: "Programowanie to po prostu wydawanie komputerowi konkretnych poleceń. Komputer jednak myśli bardzo dosłownie.\n\nWyobraź sobie robota-kucharza. Jeśli powiesz 'Zrób kanapkę', nie zrozumie. Musisz powiedzieć:\n1. Otwórz torebkę.\n2. Weź kromkę.\n3. Posmaruj.\n\nZmienne to składniki, których używamy w tych przepisach.",
              vi: "Lập trình chỉ đơn giản là đưa ra các hướng dẫn cụ thể cho máy tính. Tuy nhiên, máy tính rất máy móc.\n\nHãy tưởng tượng một đầu bếp robot. Nếu bạn nói 'Làm bánh mì kẹp', nó sẽ thất bại. Bạn phải nói:\n1. Mở túi.\n2. Lấy lát bánh.\n3. Phết bơ.\n\nBiến là các thành phần chúng ta sử dụng trong các công thức này."
            }
          },
          anatomy: {
             title: { en: "Variables & Memory", pl: "Zmienne i Pamięć", vi: "Biến & Bộ nhớ" },
             syntax: 'variable_name = "value"',
             explanation: {
                en: "A Variable is a named container in the computer's memory. It holds data so we can use it later.\n\nThink of it as a labeled box in a warehouse. The 'Name' is the label on the outside. The 'Value' is what's inside.",
                pl: "Zmienna to nazwany pojemnik w pamięci komputera. Przechowuje dane, abyśmy mogli ich użyć później.\n\nPomyśl o tym jak o oznaczonym pudełku w magazynie. 'Nazwa' to etykieta na zewnątrz. 'Wartość' to to, co jest w środku.",
                vi: "Biến là một vùng chứa có tên trong bộ nhớ máy tính. Nó chứa dữ liệu để chúng ta có thể sử dụng sau này.\n\nHãy nghĩ về nó như một chiếc hộp có nhãn trong kho. 'Tên' là nhãn bên ngoài. 'Giá trị' là những gì bên trong."
             }
          },
          trap: {
             title: { en: "Data Type Security", pl: "Bezpieczeństwo Typów Danych", vi: "Bảo mật Kiểu Dữ liệu" },
             text: {
                en: "Computers are strict about Types. You cannot do math with text!\n\nString ('Hello'): Text, always in quotes.\nInteger (42): Whole numbers for math.\nBoolean (True): On/Off switches.\n\nMixing them up causes a 'TypeError' crash!",
                pl: "Komputery są rygorystyczne w kwestii Typów. Nie możesz wykonywać działań matematycznych na tekście!\n\nString ('Cześć'): Tekst, zawsze w cudzysłowie.\nInteger (42): Liczby całkowite do obliczeń.\nBoolean (True/False): Przełączniki Wł./Wył.\n\nPomieszanie ich powoduje awarię 'TypeError'!",
                vi: "Máy tính rất nghiêm ngặt về Kiểu. Bạn không thể làm toán với văn bản!\n\nChuỗi ('Xin chào'): Văn bản, luôn ở trong dấu ngoặc kép.\nSố nguyên (42): Số nguyên để làm toán.\nBoolean (True/False): Công tắc Bật/Tắt.\n\nTrộn lẫn chúng sẽ gây ra lỗi 'TypeError'!"
             }
          },
          rules: {
            title: { en: "The Assignment Rule", pl: "Zasada Przypisania", vi: "Quy tắc Gán" },
            text: {
              en: "In Python, we use the = sign. It’s not 'equals' like in math; it’s an assignment. Think of it as an arrow → pushing data into a box.\n\nPro-Tip: Always put your labels on the LEFT and your data on the RIGHT!",
              pl: "W Pythonie używamy znaku =. To nie znaczy 'równa się' jak w matematyce; to przypisanie. Pomyśl o tym jak o strzałce → wpychającej dane do pudełka.\n\nWskazówka: Zawsze umieszczaj etykiety po LEWEJ, a dane po PRAWEJ stronie!",
              vi: "Trong Python, chúng ta dùng dấu =. Nó không phải là 'bằng' như trong toán học; nó là phép gán. Hãy nghĩ về nó như một mũi tên → đẩy dữ liệu vào hộp.\n\nMẹo chuyên nghiệp: Luôn đặt nhãn bên TRÁI và dữ liệu bên PHẢI!"
            },
            codeSnippet: 'box_name = "Secret"'
          },
          guide: {
            title: { en: "Logic Lab Briefing", pl: "Odprawa Laboratorium Logicznego", vi: "Tóm tắt Phòng thí nghiệm Logic" },
            text: {
              en: "In the next screen, you will see 'Memory Slots'. Your job is to connect the Raw Data (on the left) to the correct Slot (on the right) using the 'Vacuum Tube' (The Assignment Flow).",
              pl: "Na następnym ekranie zobaczysz 'Gniazda Pamięci'. Twoim zadaniem jest połączenie Surowych Danych (po lewej) z odpowiednim Gniazdem (po prawej) za pomocą 'Rury Próżniowej' (Przepływu Przypisania).",
              vi: "Ở màn hình tiếp theo, bạn sẽ thấy 'Khe Bộ Nhớ'. Nhiệm vụ của bạn là kết nối Dữ liệu Thô (bên trái) với Khe Chính xác (bên phải) bằng cách sử dụng 'Ống Chân Không' (Luồng Gán)."
            }
          }
        }
      },
      quiz: {
        challenge: {
          en: "Initialize the Ship! Drag the data to the matching port.",
          pl: "Zainicjuj Statek! Przeciągnij dane do odpowiedniego portu.",
          vi: "Khởi tạo Tàu! Kéo dữ liệu đến cổng tương ứng."
        },
        items: [
          { id: "v1", type: "string", value: "Sprout-E" },
          { id: "v2", type: "integer", value: 100 },
          { id: "v3", type: "boolean", value: true }
        ],
        labels: [
          { id: "l1", acceptedType: "string", name: "pilot_name", expectedItemId: "v1" },
          { id: "l2", acceptedType: "integer", name: "engine_power", expectedItemId: "v2" },
          { id: "l3", acceptedType: "boolean", name: "system_status", expectedItemId: "v3" }
        ]
      },
      project: {
        title: {
          en: "Identity Protocol",
          pl: "Protokół Tożsamości",
          vi: "Giao Thức Danh Tính"
        },
        instructions: {
          en: "Initialize your Citizen ID. Assign your codename and security level.",
          pl: "Zainicjuj swój identyfikator obywatela. Przypisz kryptonim i poziom bezpieczeństwa.",
          vi: "Khởi tạo ID Công dân. Gán tên mã và cấp độ bảo mật."
        },
        outputTemplate: "citizen-id"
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
    },
    mastery: {
      discovery: {
        metaphorTitle: { 
          en: "The Calculator Brain", 
          pl: "Mózg Kalkulatora", 
          vi: "Bộ Não Máy Tính" 
        },
        conceptDefinition: { 
          en: "A computer is a super-fast calculator. It can process billions of math operations per second. Math Operators (+, -, *, /) are the building blocks of every program.\n\nWhen you write total_fuel = 500 - 50, you're telling the computer: 'Take 500, subtract 50, and store the result in total_fuel.' This is how games calculate damage, health, and physics!", 
          pl: "Komputer to super szybki kalkulator. Potrafi przetwarzać miliardy operacji matematycznych na sekundę. Operatory matematyczne (+, -, *, /) to fundamenty każdego programu.\n\nKiedy piszesz calkowite_paliwo = 500 - 50, mówisz komputerowi: 'Weź 500, odejmij 50 i zapisz wynik w calkowite_paliwo.' Tak gry obliczają obrażenia, zdrowie i fizykę!", 
          vi: "Máy tính là một máy tính siêu nhanh. Nó có thể xử lý hàng tỷ phép toán mỗi giây. Các toán tử (+, -, *, /) là khối xây dựng của mọi chương trình.\n\nKhi bạn viết tong_nhien_lieu = 500 - 50, bạn đang nói với máy tính: 'Lấy 500, trừ đi 50, và lưu kết quả vào tong_nhien_lieu.' Đây là cách game tính sát thương, máu và vật lý!" 
        },
        careerIntel: {
          en: "Game Developers at Epic Games use these operators to calculate Fortnite's building physics and storm damage.",
          pl: "Twórcy gier w Epic Games używają tych operatorów do obliczania fizyki budowania i obrażeń od burzy w Fortnite.",
          vi: "Nhà phát triển game tại Epic Games dùng các toán tử này để tính vật lý xây dựng và sát thương bão trong Fortnite."
        },
        lessonPlan: {
          concept: { 
            title: { en: "Math in Programming", pl: "Matematyka w Programowaniu", vi: "Toán trong Lập trình" },
            text: { 
              en: "Every video game, app, and website uses math constantly. When you jump in a game, the computer calculates your height using math. When you buy something online, it adds up the total using math.\n\nPython has 4 basic operators:\n+ Addition (5 + 3 = 8)\n- Subtraction (10 - 4 = 6)\n* Multiplication (6 * 2 = 12)\n/ Division (20 / 4 = 5)",
              pl: "Każda gra wideo, aplikacja i strona internetowa ciągle używa matematyki. Kiedy skaczesz w grze, komputer oblicza twoją wysokość za pomocą matematyki. Kiedy coś kupujesz online, sumuje całość używając matematyki.\n\nPython ma 4 podstawowe operatory:\n+ Dodawanie (5 + 3 = 8)\n- Odejmowanie (10 - 4 = 6)\n* Mnożenie (6 * 2 = 12)\n/ Dzielenie (20 / 4 = 5)",
              vi: "Mọi trò chơi điện tử, ứng dụng và trang web đều sử dụng toán học liên tục. Khi bạn nhảy trong game, máy tính tính chiều cao của bạn bằng toán. Khi bạn mua hàng trực tuyến, nó cộng tổng bằng toán.\n\nPython có 4 toán tử cơ bản:\n+ Cộng (5 + 3 = 8)\n- Trừ (10 - 4 = 6)\n* Nhân (6 * 2 = 12)\n/ Chia (20 / 4 = 5)"
            }
          },
          anatomy: {
             title: { en: "Math Operators", pl: "Operatory Matematyczne", vi: "Toán Tử Toán Học" },
             syntax: 'result = 500 - 50',
             explanation: {
                en: "The computer reads math from left to right, just like you. First it sees 500, then the - sign, then 50. It calculates 450 and stores it in 'result'.\n\nOrder matters! 10 - 5 is NOT the same as 5 - 10.",
                pl: "Komputer czyta matematykę od lewej do prawej, tak jak ty. Najpierw widzi 500, potem znak -, potem 50. Oblicza 450 i zapisuje w 'wynik'.\n\nKolejność ma znaczenie! 10 - 5 to NIE to samo co 5 - 10.",
                vi: "Máy tính đọc toán từ trái sang phải, giống như bạn. Đầu tiên nó thấy 500, sau đó dấu -, rồi 50. Nó tính 450 và lưu vào 'ket_qua'.\n\nThứ tự quan trọng! 10 - 5 KHÔNG giống 5 - 10."
             }
          },
          trap: {
             title: { en: "Division by Zero", pl: "Dzielenie przez Zero", vi: "Chia cho Không" },
             text: {
                en: "NEVER divide by zero! It crashes programs instantly.\n\nWhy? Because mathematically, dividing by zero is undefined. If you try 10 / 0, Python will throw a 'ZeroDivisionError' and your program stops.\n\nAlways check if the divisor is zero before dividing!",
                pl: "NIGDY nie dziel przez zero! Natychmiast zawiesza programy.\n\nDlaczego? Ponieważ matematycznie dzielenie przez zero jest niezdefiniowane. Jeśli spróbujesz 10 / 0, Python zgłosi 'ZeroDivisionError' i twój program się zatrzyma.\n\nZawsze sprawdzaj, czy dzielnik wynosi zero przed dzieleniem!",
                vi: "KHÔNG BAO GIỜ chia cho không! Nó làm crash chương trình ngay lập tức.\n\nTại sao? Vì về mặt toán học, chia cho không là không xác định. Nếu bạn thử 10 / 0, Python sẽ báo lỗi 'ZeroDivisionError' và chương trình dừng.\n\nLuôn kiểm tra nếu số chia bằng không trước khi chia!"
             }
          },
          rules: {
            title: { en: "The PEMDAS Rule", pl: "Zasada PEMDAS", vi: "Quy tắc PEMDAS" },
            text: {
              en: "Python follows the same math rules you learned in school: PEMDAS (Parentheses, Exponents, Multiplication, Division, Addition, Subtraction).\n\n2 + 3 * 4 = 14 (NOT 20!)\n\nUse parentheses () to control order: (2 + 3) * 4 = 20",
              pl: "Python przestrzega tych samych zasad matematycznych, których uczyłeś się w szkole: PEMDAS (Nawiasy, Potęgi, Mnożenie, Dzielenie, Dodawanie, Odejmowanie).\n\n2 + 3 * 4 = 14 (NIE 20!)\n\nUżyj nawiasów () by kontrolować kolejność: (2 + 3) * 4 = 20",
              vi: "Python tuân theo các quy tắc toán bạn học ở trường: PEMDAS (Ngoặc, Mũ, Nhân, Chia, Cộng, Trừ).\n\n2 + 3 * 4 = 14 (KHÔNG phải 20!)\n\nDùng ngoặc () để kiểm soát thứ tự: (2 + 3) * 4 = 20"
            },
            codeSnippet: 'total = (initial_fuel - burn_rate) * 2'
          },
          guide: {
            title: { en: "Logic Lab Briefing", pl: "Odprawa Laboratorium Logicznego", vi: "Tóm tắt Phòng thí nghiệm Logic" },
            text: {
              en: "In the next screen, you will calculate fuel consumption. You'll need to subtract the burn rate from the initial fuel to find how much remains for Sector B.",
              pl: "Na następnym ekranie obliczysz zużycie paliwa. Będziesz musiał odjąć współczynnik spalania od początkowego paliwa, aby znaleźć, ile pozostaje na Sektor B.",
              vi: "Ở màn hình tiếp theo, bạn sẽ tính tiêu thụ nhiên liệu. Bạn sẽ cần trừ tỷ lệ đốt từ nhiên liệu ban đầu để tìm ra còn bao nhiêu cho Khu vực B."
            }
          }
        }
      },
      quiz: {
        challenge: { 
          en: "Calculate the remaining fuel after one sector jump.", 
          pl: "Oblicz pozostałe paliwo po jednym skoku sektorowym.", 
          vi: "Tính nhiên liệu còn lại sau một lần nhảy khu vực." 
        },
        items: [
          { id: 'v1', type: 'integer', value: 500 },
          { id: 'v2', type: 'integer', value: 50 },
          { id: 'v3', type: 'string', value: 'remaining' }
        ],
        labels: [
          { id: 'l1', acceptedType: 'integer', name: 'INITIAL_FUEL', expectedItemId: 'v1' },
          { id: 'l2', acceptedType: 'integer', name: 'BURN_RATE', expectedItemId: 'v2' },
          { id: 'l3', acceptedType: 'string', name: 'RESULT_VAR', expectedItemId: 'v3' }
        ]
      },
      project: {
        title: { en: "Fuel Calculator", pl: "Kalkulator Paliwa", vi: "Máy Tính Nhiên Liệu" },
        instructions: { 
          en: "Write a program that calculates remaining fuel:\n\ninitial_fuel = 500\nburn_rate = 50\nremaining = initial_fuel - burn_rate\nprint(remaining)", 
          pl: "Napisz program, który oblicza pozostałe paliwo:\n\npoczatkowe_paliwo = 500\nwspolczynnik_spalania = 50\npozostale = poczatkowe_paliwo - wspolczynnik_spalania\nprint(pozostale)", 
          vi: "Viết chương trình tính nhiên liệu còn lại:\n\nnhien_lieu_ban_dau = 500\nty_le_dot = 50\ncon_lai = nhien_lieu_ban_dau - ty_le_dot\nprint(con_lai)" 
        }
      }
    }
  },
  {
    id: "py-01-03",
    module: 1,
    level: 3,
    trackId: "python",
    category: "core",
    xpReward: 130,
    title: { 
      en: "Math Engine: Operators", 
      pl: "Silniki Matematyczne: Operatory", 
      vi: "Động Cơ Toán Học: Các Toán Tử" 
    },
    description: {
      en: "Master addition (+) and subtraction (-) to calculate fuel and resources for deep space travel.",
      pl: "Opanuj dodawanie (+) i odejmowanie (-), aby obliczyć paliwo i zasoby do podróży w głębokiej przestrzeni.",
      vi: "Làm chủ phép cộng (+) và trừ (-) để tính nhiên liệu và tài nguyên cho du hành vũ trụ sâu."
    },
    careerContext: {
      en: "Game Engines use these operators to calculate physics, movement speed, and resource depletion in real-time.",
      pl: "Silniki gier używają tych operatorów do obliczania fizyki, prędkości ruchu i zużycia zasobów w czasie rzeczywistym.",
      vi: "Game Engine sử dụng các toán tử này để tính toán vật lý, tốc độ di chuyển và sự cạn kiệt tài nguyên theo thời gian thực."
    },
    objective: {
      en: "Calculate if ship can reach Sector B before running out of fuel.",
      pl: "Oblicz, czy statek może dotrzeć do Sektora B przed wyczerpaniem paliwa.",
      vi: "Tính xem tàu có thể đến Khu vực B trước khi hết nhiên liệu không."
    },
    mastery: {
      discovery: {
        metaphorTitle: { 
          en: "The Fuel Computer", 
          pl: "Komputer Paliwowy", 
          vi: "Máy Tính Nhiên Liệu" 
        },
        conceptDefinition: { 
          en: "Every spaceship has a Fuel Computer that constantly calculates: 'Can we reach the next sector?' This requires math operators.\n\nAddition (+): Combine resources. If you have 200 fuel + 150 backup = 350 total.\n\nSubtraction (-): Calculate consumption. If you start with 500 fuel and burn 120 per sector, you have 500 - 120 = 380 left.\n\nThese simple operations power everything from banking apps to rocket launches!", 
          pl: "Każdy statek kosmiczny ma Komputer Paliwowy, który ciągle oblicza: 'Czy dojedziemy do następnego sektora?' To wymaga operatorów matematycznych.\n\nDodawanie (+): Łączenie zasobów. Jeśli masz 200 paliwa + 150 zapasu = 350 łącznie.\n\nOdejmowanie (-): Obliczanie zużycia. Jeśli zaczynasz z 500 paliwa i palisz 120 na sektor, zostaje ci 500 - 120 = 380.\n\nTe proste operacje napędzają wszystko, od aplikacji bankowych po start rakiet!", 
          vi: "Mỗi tàu vũ trụ có Máy Tính Nhiên Liệu liên tục tính toán: 'Chúng ta có thể đến khu vực tiếp theo không?' Điều này đòi hỏi các toán tử.\n\nPhép cộng (+): Kết hợp tài nguyên. Nếu bạn có 200 nhiên liệu + 150 dự phòng = 350 tổng cộng.\n\nPhép trừ (-): Tính tiêu thụ. Nếu bạn bắt đầu với 500 nhiên liệu và đốt 120 mỗi khu vực, bạn còn 500 - 120 = 380.\n\nNhững phép toán đơn giản này vận hành mọi thứ từ ứng dụng ngân hàng đến phóng tên lửa!" 
        },
        careerIntel: {
          en: "SpaceX engineers use Python math operators to calculate Falcon 9's fuel consumption during landing burns.",
          pl: "Inżynierowie SpaceX używają operatorów matematycznych Pythona do obliczania zużycia paliwa Falcon 9 podczas spalania lądowania.",
          vi: "Kỹ sư SpaceX sử dụng toán tử Python để tính tiêu thụ nhiên liệu của Falcon 9 trong quá trình đốt hạ cánh."
        },
        lessonPlan: {
          concept: { 
            title: { en: "Basic Arithmetic", pl: "Arytmetyka Podstawowa", vi: "Số học Cơ bản" },
            text: { 
              en: "Python can perform math instantly:\n\nADDITION (+): total = 200 + 150 → 350\nSUBTRACTION (-): left = 500 - 120 → 380\nMULTIPLICATION (*): damage = 10 * 3 → 30\nDIVISION (/): share = 100 / 4 → 25\n\nFor this mission, focus on + and -. You'll use them to track fuel before each sector jump.",
              pl: "Python może wykonywać matematykę natychmiast:\n\nDODAWANIE (+): calkowite = 200 + 150 → 350\nODEJMOWANIE (-): pozostale = 500 - 120 → 380\nMNOŻENIE (*): obrazenia = 10 * 3 → 30\nDZIELENIE (/): udzial = 100 / 4 → 25\n\nDla tej misji skup się na + i -. Użyjesz ich do śledzenia paliwa przed każdym skokiem sektorowym.",
              vi: "Python có thể thực hiện toán ngay lập tức:\n\nCỘNG (+): tong = 200 + 150 → 350\nTRỪ (-): con_lai = 500 - 120 → 380\nNHÂN (*): sat_thuong = 10 * 3 → 30\nCHIA (/): chia_se = 100 / 4 → 25\n\nĐối với nhiệm vụ này, tập trung vào + và -. Bạn sẽ dùng chúng để theo dõi nhiên liệu trước mỗi lần nhảy khu vực."
            }
          },
          anatomy: {
             title: { en: "Math Syntax", pl: "Składnia Matematyczna", vi: "Cú pháp Toán học" },
             syntax: 'result = start_value - consumption',
             explanation: {
                en: "Left Side = Right Side\n\nPython evaluates the RIGHT side first (performs the math), then stores the answer in the LEFT variable.\n\nExample:\nfuel = 500 - 120\n1. Python sees '500 - 120'\n2. Calculates: 380\n3. Stores 380 in 'fuel'\n\nNow 'fuel' equals 380!",
                pl: "Lewa Strona = Prawa Strona\n\nPython najpierw ocenia PRAWĄ stronę (wykonuje matematykę), a następnie zapisuje odpowiedź w LEWEJ zmiennej.\n\nPrzykład:\npaliwo = 500 - 120\n1. Python widzi '500 - 120'\n2. Oblicza: 380\n3. Zapisuje 380 w 'paliwo'\n\nTeraz 'paliwo' wynosi 380!",
                vi: "Bên Trái = Bên Phải\n\nPython đánh giá bên PHẢI trước (thực hiện toán), sau đó lưu câu trả lời vào biến bên TRÁI.\n\nVí dụ:\nnhien_lieu = 500 - 120\n1. Python thấy '500 - 120'\n2. Tính: 380\n3. Lưu 380 vào 'nhien_lieu'\n\nBây giờ 'nhien_lieu' bằng 380!"
             }
          },
          trap: {
             title: { en: "Wrong Order", pl: "Zła Kolejność", vi: "Thứ tự Sai" },
             text: {
                en: "Order matters in subtraction!\n\n500 - 120 = 380 ✅\n120 - 500 = -380 ❌ (NEGATIVE!)\n\nNegative fuel means you ran out. Always subtract the smaller number from the larger number when tracking resources.",
                pl: "Kolejność ma znaczenie w odejmowaniu!\n\n500 - 120 = 380 ✅\n120 - 500 = -380 ❌ (UJEMNE!)\n\nUjemne paliwo oznacza, że skończyło się. Zawsze odejmuj mniejszą liczbę od większej podczas śledzenia zasobów.",
                vi: "Thứ tự quan trọng trong phép trừ!\n\n500 - 120 = 380 ✅\n120 - 500 = -380 ❌ (ÂM!)\n\nNhiên liệu âm có nghĩa là bạn đã hết. Luôn trừ số nhỏ hơn từ số lớn hơn khi theo dõi tài nguyên."
             }
          },
          rules: {
            title: { en: "Variable Updates", pl: "Aktualizacje Zmiennych", vi: "Cập nhật Biến" },
            text: {
              en: "You can update a variable using itself:\n\nfuel = 500\nfuel = fuel - 120  # Now fuel is 380\nfuel = fuel - 120  # Now fuel is 260\n\nThis is how games track health, ammo, and resources over time!",
              pl: "Możesz zaktualizować zmienną używając jej samej:\n\npaliwo = 500\npaliwo = paliwo - 120  # Teraz paliwo to 380\npaliwo = paliwo - 120  # Teraz paliwo to 260\n\nTak gry śledzą zdrowie, amunicję i zasoby w czasie!",
              vi: "Bạn có thể cập nhật biến bằng chính nó:\n\nnhien_lieu = 500\nnhien_lieu = nhien_lieu - 120  # Bây giờ nhiên liệu là 380\nnhien_lieu = nhien_lieu - 120  # Bây giờ nhiên liệu là 260\n\nĐây là cách game theo dõi máu, đạn và tài nguyên theo thời gian!"
            },
            codeSnippet: 'fuel = fuel - burn_rate'
          },
          guide: {
            title: { en: "Mission Briefing", pl: "Odprawa Misji", vi: "Tóm tắt Nhiệm vụ" },
            text: {
              en: "You are about to calculate if your ship has enough fuel to reach Sector B.\n\nGiven:\n- Initial Fuel: 600 units\n- Burn Rate per Sector: 180 units\n- Sectors to Travel: 3\n\nYour task: Calculate 'remaining_fuel' after 3 sectors.\n\nHint: Multiply burn rate by number of sectors, then subtract from initial fuel!",
              pl: "Zaraz obliczysz, czy twój statek ma wystarczająco paliwa, aby dotrzeć do Sektora B.\n\nDane:\n- Początkowe Paliwo: 600 jednostek\n- Współczynnik Spalania na Sektor: 180 jednostek\n- Sektory do Podróży: 3\n\nTwoje zadanie: Oblicz 'pozostale_paliwo' po 3 sektorach.\n\nWskazówka: Pomnóż współczynnik spalania przez liczbę sektorów, potem odejmij od początkowego paliwa!",
              vi: "Bạn sắp tính xem tàu của bạn có đủ nhiên liệu để đến Khu vực B không.\n\nCho:\n- Nhiên liệu Ban đầu: 600 đơn vị\n- Tỷ lệ Đốt mỗi Khu vực: 180 đơn vị\n- Khu vực phải Di chuyển: 3\n\nNhiệm vụ của bạn: Tính 'nhien_lieu_con_lai' sau 3 khu vực.\n\nGợi ý: Nhân tỷ lệ đốt với số khu vực, sau đó trừ từ nhiên liệu ban đầu!"
            }
          }
        }
      },
      quiz: {
        challenge: { 
          en: "Calculate the remaining fuel after traveling 3 sectors.", 
          pl: "Oblicz pozostałe paliwo po podróży przez 3 sektory.", 
          vi: "Tính nhiên liệu còn lại sau khi đi qua 3 khu vực." 
        },
        items: [
          { id: 'v1', type: 'integer', value: 600 },
          { id: 'v2', type: 'integer', value: 180 },
          { id: 'v3', type: 'integer', value: 3 }
        ],
        labels: [
          { id: 'l1', acceptedType: 'integer', name: 'INITIAL_FUEL', expectedItemId: 'v1' },
          { id: 'l2', acceptedType: 'integer', name: 'BURN_RATE_PER_SECTOR', expectedItemId: 'v2' },
          { id: 'l3', acceptedType: 'integer', name: 'NUM_SECTORS', expectedItemId: 'v3' }
        ]
      },
      project: {
        title: { 
          en: "Deep Space Fuel Calculator", 
          pl: "Kalkulator Paliwa Głębokiej Przestrzeni", 
          vi: "Máy Tính Nhiên Liệu Vũ trụ Sâu" 
        },
        instructions: { 
          en: "Write a program that calculates if you can reach Sector B:\n\ninitial_fuel = 600\nburn_rate = 180\nsectors = 3\ntotal_consumption = burn_rate * sectors\nremaining = initial_fuel - total_consumption\nprint(remaining)", 
          pl: "Napisz program, który oblicza, czy możesz dotrzeć do Sektora B:\n\npoczatkowe_paliwo = 600\nwspolczynnik_spalania = 180\nsektory = 3\ncalkowite_zuzycie = wspolczynnik_spalania * sektory\npozostale = poczatkowe_paliwo - calkowite_zuzycie\nprint(pozostale)", 
          vi: "Viết chương trình tính xem bạn có thể đến Khu vực B không:\n\nnhien_lieu_ban_dau = 600\nty_le_dot = 180\nkhu_vuc = 3\ntieu_thu_tong = ty_le_dot * khu_vuc\ncon_lai = nhien_lieu_ban_dau - tieu_thu_tong\nprint(con_lai)" 
        },
        outputTemplate: "citizen-id"
      }
    }
  },
  {
    id: "py-01-boss",
    module: 1,
    level: 4,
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
