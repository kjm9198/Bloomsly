/**
 * Unit 1: Basic Movement
 * 20 levels with progressive difficulty and i18n support
 * 
 * Difficulty Curve:
 * - Levels 1-5: Intro (single commands)
 * - Levels 6-12: Mid (obstacles, turns)
 * - Levels 13-20: Advanced (loops, optimization, collection)
 */

import { Locale } from '@/lib/i18n';

// Types for level configuration
export interface LevelConfig {
  width: number;
  height: number;
  characterStart: { x: number; y: number };
  characterDirection: 'up' | 'down' | 'left' | 'right';
  goals: Array<{ x: number; y: number; type: string }>;
  obstacles: Array<{ x: number; y: number; type: string }>;
  collectibles: Array<{ x: number; y: number; type: string }>;
}

export interface LevelStep {
  order: number;
  instruction: Record<Locale, string>;
  expectedPattern: string;
  hints: Array<Record<Locale, string>>;
  starterCode?: string;
}

export interface UnitLevel {
  id: string;
  levelNumber: number;
  key: string;
  requiredLevelId: string | null;
  baseXP: number;
  maxStars: number;
  difficulty: 'intro' | 'beginner' | 'mid' | 'advanced' | 'expert';
  theme: 'forest' | 'space' | 'dungeon' | 'ocean' | 'galaxy' | 'crystal';
  characterSprite: 'robot' | 'astronaut' | 'wizard' | 'explorer';
  grid: LevelConfig;
  steps: LevelStep[];
  solution: string;
  availableCommands: string[];
  successConditions: {
    reachGoal: boolean;
    collectAll?: boolean;
    maxSteps?: number;
    maxLines?: number;
  };
}

export interface UnitData {
  unitId: string;
  unitKey: string;
  totalLevels: number;
  levels: UnitLevel[];
  i18n: Record<Locale, Record<string, { title: string; description: string; goal: string }>>;
}

// i18n translations for Unit 1
const UNIT1_I18N: UnitData['i18n'] = {
  en: {
    unit_title: { title: 'Basic Movement', description: 'Learn the fundamentals of robot control', goal: '' },
    m_01: { title: 'Ignition', description: 'Your very first command!', goal: 'Move 1 step forward to the flag.' },
    m_02: { title: 'Walking Straight', description: 'Practice moving multiple times.', goal: 'Move 3 steps forward to reach the flag.' },
    m_03: { title: 'A Bit Further', description: 'Keep practicing forward movement.', goal: 'Move 5 steps to reach the portal.' },
    m_04: { title: 'First Turn', description: 'Learn to change direction!', goal: 'Turn right, then move forward.' },
    m_05: { title: 'Left & Right', description: 'Master both turning directions.', goal: 'Use both turn_left() and turn_right().' },
    m_06: { title: 'The Corner', description: 'Navigate around a simple corner.', goal: 'Go right, then down to the flag.' },
    m_07: { title: 'Avoid the Wall', description: 'Your first obstacle!', goal: 'Go around the wall to reach the goal.' },
    m_08: { title: 'Tight Squeeze', description: 'Navigate a narrow path.', goal: 'Find the safe path through obstacles.' },
    m_09: { title: 'The Maze Begins', description: 'Simple maze navigation.', goal: 'Navigate through the mini maze.' },
    m_10: { title: 'The Glass Wall', description: 'Multiple obstacles ahead!', goal: 'Navigate around the neural obstruction.' },
    m_11: { title: 'Coin Hunter', description: 'Collect items along the way!', goal: 'Collect the coin, then reach the flag.' },
    m_12: { title: 'Double Treasure', description: 'Collect multiple items.', goal: 'Collect both coins before finishing.' },
    m_13: { title: 'Loop Introduction', description: 'Learn the magic of loops!', goal: 'Use for loop to move 4 times.' },
    m_14: { title: 'Loop & Turn', description: 'Combine loops with turns.', goal: 'Use a loop, then turn and continue.' },
    m_15: { title: 'The L-Shape', description: 'Master L-shaped paths with loops.', goal: 'Navigate the L using efficient loops.' },
    m_16: { title: 'Zigzag Pattern', description: 'Create a zigzag movement!', goal: 'Complete the zigzag pattern.' },
    m_17: { title: 'The Square', description: 'Move in a perfect square.', goal: 'Complete a full square loop.' },
    m_18: { title: 'Collect & Loop', description: 'Loops + collection challenge.', goal: 'Use loops to collect all stars.' },
    m_19: { title: 'Optimization', description: 'Find the shortest solution!', goal: 'Reach the goal in under 5 lines of code.' },
    m_20: { title: 'The Gauntlet', description: 'Ultimate movement mastery test!', goal: 'Use all skills to complete the challenge.' },
  },
  vi: {
    unit_title: { title: 'Di Chuyển Cơ Bản', description: 'Học cách điều khiển robot', goal: '' },
    m_01: { title: 'Khởi Động', description: 'Lệnh đầu tiên của bạn!', goal: 'Di chuyển 1 bước về phía trước đến cờ.' },
    m_02: { title: 'Đi Thẳng', description: 'Luyện tập di chuyển nhiều lần.', goal: 'Di chuyển 3 bước về phía trước để đến cờ.' },
    m_03: { title: 'Xa Hơn Một Chút', description: 'Tiếp tục luyện tập di chuyển.', goal: 'Di chuyển 5 bước để đến cổng.' },
    m_04: { title: 'Quay Đầu Tiên', description: 'Học cách đổi hướng!', goal: 'Quay phải, rồi di chuyển về phía trước.' },
    m_05: { title: 'Trái & Phải', description: 'Làm chủ cả hai hướng quay.', goal: 'Sử dụng cả turn_left() và turn_right().' },
    m_06: { title: 'Góc Cua', description: 'Điều hướng qua góc đơn giản.', goal: 'Đi phải, sau đó xuống đến cờ.' },
    m_07: { title: 'Tránh Tường', description: 'Chướng ngại vật đầu tiên!', goal: 'Đi vòng qua tường để đến đích.' },
    m_08: { title: 'Khe Hẹp', description: 'Điều hướng con đường hẹp.', goal: 'Tìm đường an toàn qua chướng ngại vật.' },
    m_09: { title: 'Mê Cung Bắt Đầu', description: 'Điều hướng mê cung đơn giản.', goal: 'Điều hướng qua mê cung nhỏ.' },
    m_10: { title: 'Bức Tường Thủy Tinh', description: 'Nhiều chướng ngại vật phía trước!', goal: 'Điều hướng quanh vật cản.' },
    m_11: { title: 'Thợ Săn Xu', description: 'Thu thập vật phẩm dọc đường!', goal: 'Thu thập xu, rồi đến cờ.' },
    m_12: { title: 'Kho Báu Đôi', description: 'Thu thập nhiều vật phẩm.', goal: 'Thu thập cả hai xu trước khi hoàn thành.' },
    m_13: { title: 'Giới Thiệu Vòng Lặp', description: 'Học phép thuật vòng lặp!', goal: 'Dùng vòng for để di chuyển 4 lần.' },
    m_14: { title: 'Lặp & Quay', description: 'Kết hợp vòng lặp với quay.', goal: 'Dùng vòng lặp, quay và tiếp tục.' },
    m_15: { title: 'Hình Chữ L', description: 'Làm chủ đường chữ L với vòng lặp.', goal: 'Điều hướng chữ L với vòng lặp hiệu quả.' },
    m_16: { title: 'Mẫu Zigzag', description: 'Tạo chuyển động zigzag!', goal: 'Hoàn thành mẫu zigzag.' },
    m_17: { title: 'Hình Vuông', description: 'Di chuyển theo hình vuông hoàn hảo.', goal: 'Hoàn thành vòng lặp hình vuông.' },
    m_18: { title: 'Thu Thập & Lặp', description: 'Thử thách vòng lặp + thu thập.', goal: 'Dùng vòng lặp để thu thập tất cả sao.' },
    m_19: { title: 'Tối Ưu Hóa', description: 'Tìm giải pháp ngắn nhất!', goal: 'Đến đích trong dưới 5 dòng code.' },
    m_20: { title: 'Thử Thách Cuối', description: 'Bài kiểm tra kỹ năng tổng hợp!', goal: 'Dùng tất cả kỹ năng để hoàn thành.' },
  },
  pl: {
    unit_title: { title: 'Podstawowy Ruch', description: 'Naucz się podstaw sterowania robotem', goal: '' },
    m_01: { title: 'Zapłon', description: 'Twoja pierwsza komenda!', goal: 'Przesuń się o 1 krok do flagi.' },
    m_02: { title: 'Idź Prosto', description: 'Ćwicz wielokrotne ruchy.', goal: 'Przesuń się o 3 kroki do flagi.' },
    m_03: { title: 'Trochę Dalej', description: 'Kontynuuj ćwiczenie ruchu.', goal: 'Przesuń się o 5 kroków do portalu.' },
    m_04: { title: 'Pierwszy Skręt', description: 'Naucz się zmieniać kierunek!', goal: 'Skręć w prawo, potem idź naprzód.' },
    m_05: { title: 'Lewo i Prawo', description: 'Opanuj oba kierunki skrętu.', goal: 'Użyj turn_left() i turn_right().' },
    m_06: { title: 'Róg', description: 'Nawiguj prosty róg.', goal: 'Idź w prawo, potem w dół do flagi.' },
    m_07: { title: 'Omiń Ścianę', description: 'Twoja pierwsza przeszkoda!', goal: 'Omiń ścianę, aby dotrzeć do celu.' },
    m_08: { title: 'Ciasny Przejazd', description: 'Nawiguj wąską ścieżką.', goal: 'Znajdź bezpieczną ścieżkę przez przeszkody.' },
    m_09: { title: 'Labirynt Początek', description: 'Prosta nawigacja w labiryncie.', goal: 'Nawiguj przez mini labirynt.' },
    m_10: { title: 'Szklana Ściana', description: 'Wiele przeszkód przed tobą!', goal: 'Nawiguj wokół neuralnej blokady.' },
    m_11: { title: 'Łowca Monet', description: 'Zbieraj przedmioty po drodze!', goal: 'Zbierz monetę, potem dotrzeć do flagi.' },
    m_12: { title: 'Podwójny Skarb', description: 'Zbierz wiele przedmiotów.', goal: 'Zbierz obie monety przed końcem.' },
    m_13: { title: 'Wprowadzenie Pętli', description: 'Poznaj magię pętli!', goal: 'Użyj pętli for, aby ruszyć 4 razy.' },
    m_14: { title: 'Pętla i Skręt', description: 'Połącz pętle ze skrętami.', goal: 'Użyj pętli, skręć i kontynuuj.' },
    m_15: { title: 'Kształt L', description: 'Opanuj ścieżki L z pętlami.', goal: 'Nawiguj L efektywnymi pętlami.' },
    m_16: { title: 'Wzór Zygzak', description: 'Stwórz ruch zygzakowaty!', goal: 'Ukończ wzór zygzaka.' },
    m_17: { title: 'Kwadrat', description: 'Ruszaj w idealnym kwadracie.', goal: 'Ukończ pełną pętlę kwadratową.' },
    m_18: { title: 'Zbierz i Pętla', description: 'Wyzwanie pętli + zbierania.', goal: 'Użyj pętli, aby zebrać gwiazdy.' },
    m_19: { title: 'Optymalizacja', description: 'Znajdź najkrótsze rozwiązanie!', goal: 'Dotrzeć do celu w mniej niż 5 linii.' },
    m_20: { title: 'Rękawica', description: 'Ostateczny test umiejętności!', goal: 'Użyj wszystkich umiejętności.' },
  },
};

// Level configurations for Unit 1
export const UNIT1_MOVEMENT: UnitData = {
  unitId: 'unit_01_movement',
  unitKey: 'basic-movement',
  totalLevels: 20,
  i18n: UNIT1_I18N,
  levels: [
    // LEVEL 1: Ignition - Single step forward
    {
      id: 'u1-m01',
      levelNumber: 1,
      key: 'm_01',
      requiredLevelId: null,
      baseXP: 50,
      maxStars: 3,
      difficulty: 'intro',
      theme: 'forest',
      characterSprite: 'robot',
      grid: {
        width: 3,
        height: 3,
        characterStart: { x: 0, y: 1 },
        characterDirection: 'right',
        goals: [{ x: 1, y: 1, type: 'flag' }],
        obstacles: [],
        collectibles: [],
      },
      steps: [{
        order: 1,
        instruction: {
          en: 'Welcome! Use move_forward() to make the robot take one step toward the flag.',
          vi: 'Chào mừng! Dùng move_forward() để robot tiến một bước đến cờ.',
          pl: 'Witaj! Użyj move_forward() aby robot zrobił krok do flagi.',
        },
        expectedPattern: 'move_forward',
        hints: [{ en: '💡 Type: move_forward()', vi: '💡 Gõ: move_forward()', pl: '💡 Wpisz: move_forward()' }],
        starterCode: '# Your first command!\n',
      }],
      solution: 'move_forward()',
      availableCommands: ['move_forward()'],
      successConditions: { reachGoal: true },
    },
    
    // LEVEL 2: Walking Straight - 3 steps
    {
      id: 'u1-m02',
      levelNumber: 2,
      key: 'm_02',
      requiredLevelId: 'u1-m01',
      baseXP: 30,
      maxStars: 3,
      difficulty: 'intro',
      theme: 'forest',
      characterSprite: 'robot',
      grid: {
        width: 5,
        height: 3,
        characterStart: { x: 0, y: 1 },
        characterDirection: 'right',
        goals: [{ x: 3, y: 1, type: 'flag' }],
        obstacles: [],
        collectibles: [],
      },
      steps: [{
        order: 1,
        instruction: {
          en: 'The flag is 3 steps away. Call move_forward() three times!',
          vi: 'Cờ cách 3 bước. Gọi move_forward() ba lần!',
          pl: 'Flaga jest 3 kroki dalej. Wywołaj move_forward() trzy razy!',
        },
        expectedPattern: 'move_forward',
        hints: [{ en: '💡 Write move_forward() on 3 separate lines', vi: '💡 Viết move_forward() trên 3 dòng riêng', pl: '💡 Napisz move_forward() na 3 osobnych liniach' }],
        starterCode: '# Move 3 times\n',
      }],
      solution: 'move_forward()\nmove_forward()\nmove_forward()',
      availableCommands: ['move_forward()'],
      successConditions: { reachGoal: true },
    },
    
    // LEVEL 3: A Bit Further - 5 steps
    {
      id: 'u1-m03',
      levelNumber: 3,
      key: 'm_03',
      requiredLevelId: 'u1-m02',
      baseXP: 35,
      maxStars: 3,
      difficulty: 'intro',
      theme: 'forest',
      characterSprite: 'robot',
      grid: {
        width: 7,
        height: 3,
        characterStart: { x: 0, y: 1 },
        characterDirection: 'right',
        goals: [{ x: 5, y: 1, type: 'portal' }],
        obstacles: [],
        collectibles: [],
      },
      steps: [{
        order: 1,
        instruction: {
          en: 'The portal is 5 steps away. This is getting repetitive... soon you\'ll learn a better way!',
          vi: 'Cổng cách 5 bước. Bắt đầu lặp lại rồi... sắp học cách tốt hơn!',
          pl: 'Portal jest 5 kroków dalej. To się powtarza... wkrótce poznasz lepszy sposób!',
        },
        expectedPattern: 'move_forward',
        hints: [{ en: '💡 5 move_forward() commands needed', vi: '💡 Cần 5 lệnh move_forward()', pl: '💡 Potrzebujesz 5 poleceń move_forward()' }],
        starterCode: '# Move 5 times to the portal\n',
      }],
      solution: 'move_forward()\nmove_forward()\nmove_forward()\nmove_forward()\nmove_forward()',
      availableCommands: ['move_forward()'],
      successConditions: { reachGoal: true },
    },
    
    // LEVEL 4: First Turn
    {
      id: 'u1-m04',
      levelNumber: 4,
      key: 'm_04',
      requiredLevelId: 'u1-m03',
      baseXP: 40,
      maxStars: 3,
      difficulty: 'intro',
      theme: 'forest',
      characterSprite: 'robot',
      grid: {
        width: 3,
        height: 3,
        characterStart: { x: 0, y: 0 },
        characterDirection: 'down',
        goals: [{ x: 2, y: 0, type: 'flag' }],
        obstacles: [],
        collectibles: [],
      },
      steps: [{
        order: 1,
        instruction: {
          en: 'The robot is facing down, but the flag is to the right! Use turn_left() to face right, then move.',
          vi: 'Robot đang quay xuống, nhưng cờ ở bên phải! Dùng turn_left() để quay phải, rồi di chuyển.',
          pl: 'Robot patrzy w dół, ale flaga jest po prawej! Użyj turn_left() aby patrzeć w prawo.',
        },
        expectedPattern: 'turn_left|move_forward',
        hints: [{ en: '💡 turn_left() then move_forward() twice', vi: '💡 turn_left() rồi move_forward() hai lần', pl: '💡 turn_left() potem move_forward() dwa razy' }],
        starterCode: '# Turn to face the flag, then move\n',
      }],
      solution: 'turn_left()\nmove_forward()\nmove_forward()',
      availableCommands: ['move_forward()', 'turn_left()'],
      successConditions: { reachGoal: true },
    },
    
    // LEVEL 5: Left & Right
    {
      id: 'u1-m05',
      levelNumber: 5,
      key: 'm_05',
      requiredLevelId: 'u1-m04',
      baseXP: 45,
      maxStars: 3,
      difficulty: 'intro',
      theme: 'forest',
      characterSprite: 'robot',
      grid: {
        width: 4,
        height: 4,
        characterStart: { x: 1, y: 1 },
        characterDirection: 'right',
        goals: [{ x: 1, y: 3, type: 'flag' }],
        obstacles: [],
        collectibles: [],
      },
      steps: [{
        order: 1,
        instruction: {
          en: 'Practice using both turn_left() and turn_right() to navigate to the flag below you.',
          vi: 'Luyện tập dùng cả turn_left() và turn_right() để đến cờ phía dưới.',
          pl: 'Ćwicz używanie turn_left() i turn_right() aby dotrzeć do flagi poniżej.',
        },
        expectedPattern: 'turn_right|turn_left|move_forward',
        hints: [{ en: '💡 Turn right to face down, then move twice', vi: '💡 Quay phải để quay xuống, rồi di chuyển hai lần', pl: '💡 Skręć w prawo aby patrzeć w dół, potem rusz dwa razy' }],
        starterCode: '# Use turns to reach the flag\n',
      }],
      solution: 'turn_right()\nmove_forward()\nmove_forward()',
      availableCommands: ['move_forward()', 'turn_left()', 'turn_right()'],
      successConditions: { reachGoal: true },
    },
    
    // LEVEL 6: The Corner
    {
      id: 'u1-m06',
      levelNumber: 6,
      key: 'm_06',
      requiredLevelId: 'u1-m05',
      baseXP: 60,
      maxStars: 3,
      difficulty: 'beginner',
      theme: 'forest',
      characterSprite: 'robot',
      grid: {
        width: 4,
        height: 4,
        characterStart: { x: 0, y: 0 },
        characterDirection: 'right',
        goals: [{ x: 3, y: 3, type: 'flag' }],
        obstacles: [],
        collectibles: [],
      },
      steps: [{
        order: 1,
        instruction: {
          en: 'Navigate to the bottom-right corner. Go right, then turn and go down!',
          vi: 'Điều hướng đến góc dưới bên phải. Đi phải, rồi quay và đi xuống!',
          pl: 'Nawiguj do prawego dolnego rogu. Idź w prawo, potem skręć i idź w dół!',
        },
        expectedPattern: 'move_forward|turn_right',
        hints: [{ en: '💡 3 steps right, turn_right(), 3 steps forward', vi: '💡 3 bước phải, turn_right(), 3 bước tiến', pl: '💡 3 kroki w prawo, turn_right(), 3 kroki naprzód' }],
        starterCode: '# Go to the corner\n',
      }],
      solution: 'move_forward()\nmove_forward()\nmove_forward()\nturn_right()\nmove_forward()\nmove_forward()\nmove_forward()',
      availableCommands: ['move_forward()', 'turn_left()', 'turn_right()'],
      successConditions: { reachGoal: true },
    },
    
    // LEVEL 7: Avoid the Wall
    {
      id: 'u1-m07',
      levelNumber: 7,
      key: 'm_07',
      requiredLevelId: 'u1-m06',
      baseXP: 80,
      maxStars: 3,
      difficulty: 'beginner',
      theme: 'dungeon',
      characterSprite: 'robot',
      grid: {
        width: 5,
        height: 3,
        characterStart: { x: 0, y: 1 },
        characterDirection: 'right',
        goals: [{ x: 4, y: 1, type: 'flag' }],
        obstacles: [{ x: 2, y: 1, type: 'wall' }],
        collectibles: [],
      },
      steps: [{
        order: 1,
        instruction: {
          en: 'A wall blocks the direct path! Go around it - up or down, your choice.',
          vi: 'Tường chặn đường trực tiếp! Đi vòng qua - lên hoặc xuống, tùy bạn.',
          pl: 'Ściana blokuje bezpośrednią ścieżkę! Omiń ją - góra lub dół, twój wybór.',
        },
        expectedPattern: 'move_forward|turn',
        hints: [{ en: '💡 Go up/down around the wall, then continue right', vi: '💡 Đi lên/xuống vòng qua tường, rồi tiếp tục sang phải', pl: '💡 Idź góra/dół wokół ściany, potem kontynuuj w prawo' }],
        starterCode: '# Navigate around the obstacle\n',
      }],
      solution: 'move_forward()\nmove_forward()\nturn_left()\nmove_forward()\nturn_right()\nmove_forward()\nturn_right()\nmove_forward()\nturn_left()\nmove_forward()',
      availableCommands: ['move_forward()', 'turn_left()', 'turn_right()'],
      successConditions: { reachGoal: true },
    },
    
    // LEVEL 8: Tight Squeeze
    {
      id: 'u1-m08',
      levelNumber: 8,
      key: 'm_08',
      requiredLevelId: 'u1-m07',
      baseXP: 100,
      maxStars: 3,
      difficulty: 'beginner',
      theme: 'dungeon',
      characterSprite: 'robot',
      grid: {
        width: 5,
        height: 5,
        characterStart: { x: 0, y: 2 },
        characterDirection: 'right',
        goals: [{ x: 4, y: 2, type: 'flag' }],
        obstacles: [
          { x: 1, y: 1, type: 'wall' }, { x: 2, y: 1, type: 'wall' }, { x: 3, y: 1, type: 'wall' },
          { x: 1, y: 3, type: 'wall' }, { x: 2, y: 3, type: 'wall' }, { x: 3, y: 3, type: 'wall' },
        ],
        collectibles: [],
      },
      steps: [{
        order: 1,
        instruction: {
          en: 'A narrow corridor! Navigate carefully through the gap in the walls.',
          vi: 'Hành lang hẹp! Điều hướng cẩn thận qua khe hở trong tường.',
          pl: 'Wąski korytarz! Nawiguj ostrożnie przez szczelinę w ścianach.',
        },
        expectedPattern: 'move_forward',
        hints: [{ en: '💡 The path through the middle is clear!', vi: '💡 Đường giữa thông thoáng!', pl: '💡 Ścieżka przez środek jest wolna!' }],
        starterCode: '# Find the safe path\n',
      }],
      solution: 'move_forward()\nmove_forward()\nmove_forward()\nmove_forward()',
      availableCommands: ['move_forward()', 'turn_left()', 'turn_right()'],
      successConditions: { reachGoal: true },
    },
    
    // LEVEL 9: The Maze Begins
    {
      id: 'u1-m09',
      levelNumber: 9,
      key: 'm_09',
      requiredLevelId: 'u1-m08',
      baseXP: 120,
      maxStars: 3,
      difficulty: 'mid',
      theme: 'dungeon',
      characterSprite: 'robot',
      grid: {
        width: 5,
        height: 5,
        characterStart: { x: 0, y: 0 },
        characterDirection: 'right',
        goals: [{ x: 4, y: 4, type: 'flag' }],
        obstacles: [
          { x: 1, y: 0, type: 'wall' },
          { x: 1, y: 2, type: 'wall' }, { x: 2, y: 2, type: 'wall' },
          { x: 3, y: 2, type: 'wall' }, { x: 3, y: 3, type: 'wall' },
        ],
        collectibles: [],
      },
      steps: [{
        order: 1,
        instruction: {
          en: 'Navigate the mini maze! Plan your route carefully.',
          vi: 'Điều hướng mê cung nhỏ! Lên kế hoạch đường đi cẩn thận.',
          pl: 'Nawiguj mini labirynt! Zaplanuj trasę ostrożnie.',
        },
        expectedPattern: 'move_forward|turn',
        hints: [{ en: '💡 Go down first, then find a way right', vi: '💡 Đi xuống trước, rồi tìm đường sang phải', pl: '💡 Idź najpierw w dół, potem znajdź drogę w prawo' }],
        starterCode: '# Solve the maze\n',
      }],
      solution: 'turn_right()\nmove_forward()\nmove_forward()\nmove_forward()\nmove_forward()\nturn_left()\nmove_forward()\nmove_forward()\nmove_forward()\nmove_forward()',
      availableCommands: ['move_forward()', 'turn_left()', 'turn_right()'],
      successConditions: { reachGoal: true },
    },
    
    // LEVEL 10: The Glass Wall
    {
      id: 'u1-m10',
      levelNumber: 10,
      key: 'm_10',
      requiredLevelId: 'u1-m09',
      baseXP: 150,
      maxStars: 3,
      difficulty: 'mid',
      theme: 'dungeon',
      characterSprite: 'robot',
      grid: {
        width: 7,
        height: 5,
        characterStart: { x: 0, y: 2 },
        characterDirection: 'right',
        goals: [{ x: 6, y: 2, type: 'flag' }],
        obstacles: [
          { x: 3, y: 0, type: 'wall' }, { x: 3, y: 1, type: 'wall' },
          { x: 3, y: 2, type: 'wall' }, { x: 3, y: 3, type: 'wall' },
        ],
        collectibles: [],
      },
      steps: [{
        order: 1,
        instruction: {
          en: 'The glass wall blocks your path! Navigate around the neural obstruction.',
          vi: 'Bức tường thủy tinh chặn đường! Điều hướng quanh vật cản.',
          pl: 'Szklana ściana blokuje ścieżkę! Nawiguj wokół przeszkody.',
        },
        expectedPattern: 'move_forward|turn',
        hints: [{ en: '💡 Go up or down to go around the wall', vi: '💡 Đi lên hoặc xuống để vòng qua tường', pl: '💡 Idź góra lub dół aby ominąć ścianę' }],
        starterCode: '# Navigate around the obstruction\n',
      }],
      solution: 'move_forward()\nmove_forward()\nmove_forward()\nturn_left()\nmove_forward()\nmove_forward()\nturn_right()\nmove_forward()\nmove_forward()\nmove_forward()\nturn_right()\nmove_forward()\nmove_forward()\nturn_left()',
      availableCommands: ['move_forward()', 'turn_left()', 'turn_right()'],
      successConditions: { reachGoal: true },
    },
    
    // LEVEL 11: Coin Hunter
    {
      id: 'u1-m11',
      levelNumber: 11,
      key: 'm_11',
      requiredLevelId: 'u1-m10',
      baseXP: 130,
      maxStars: 3,
      difficulty: 'mid',
      theme: 'forest',
      characterSprite: 'robot',
      grid: {
        width: 5,
        height: 3,
        characterStart: { x: 0, y: 1 },
        characterDirection: 'right',
        goals: [{ x: 4, y: 1, type: 'flag' }],
        obstacles: [],
        collectibles: [{ x: 2, y: 0, type: 'coin' }],
      },
      steps: [{
        order: 1,
        instruction: {
          en: 'There\'s a coin above! Collect it on your way to the flag for bonus stars.',
          vi: 'Có xu phía trên! Thu thập nó trên đường đến cờ để được thêm sao.',
          pl: 'Jest moneta powyżej! Zbierz ją po drodze do flagi dla dodatkowych gwiazdek.',
        },
        expectedPattern: 'move_forward|turn',
        hints: [{ en: '💡 Go up to get the coin, then continue to the flag', vi: '💡 Đi lên lấy xu, rồi tiếp tục đến cờ', pl: '💡 Idź w górę po monetę, potem kontynuuj do flagi' }],
        starterCode: '# Collect the coin!\n',
      }],
      solution: 'move_forward()\nmove_forward()\nturn_left()\nmove_forward()\nturn_right()\nmove_forward()\nturn_right()\nmove_forward()\nturn_left()\nmove_forward()',
      availableCommands: ['move_forward()', 'turn_left()', 'turn_right()'],
      successConditions: { reachGoal: true, collectAll: true },
    },
    
    // LEVEL 12: Double Treasure
    {
      id: 'u1-m12',
      levelNumber: 12,
      key: 'm_12',
      requiredLevelId: 'u1-m11',
      baseXP: 160,
      maxStars: 3,
      difficulty: 'mid',
      theme: 'forest',
      characterSprite: 'robot',
      grid: {
        width: 5,
        height: 5,
        characterStart: { x: 0, y: 2 },
        characterDirection: 'right',
        goals: [{ x: 4, y: 2, type: 'flag' }],
        obstacles: [],
        collectibles: [
          { x: 2, y: 0, type: 'coin' },
          { x: 2, y: 4, type: 'coin' },
        ],
      },
      steps: [{
        order: 1,
        instruction: {
          en: 'Two coins to collect! Plan an efficient route to get both before reaching the flag.',
          vi: 'Hai xu cần thu thập! Lên kế hoạch đường đi hiệu quả để lấy cả hai trước khi đến cờ.',
          pl: 'Dwie monety do zebrania! Zaplanuj efektywną trasę, aby zebrać obie przed flagą.',
        },
        expectedPattern: 'move_forward|turn',
        hints: [{ en: '💡 Get one coin, return to center, get the other, then finish', vi: '💡 Lấy một xu, quay lại giữa, lấy xu còn lại, rồi kết thúc', pl: '💡 Weź jedną monetę, wróć do środka, weź drugą, potem zakończ' }],
        starterCode: '# Collect both coins!\n',
      }],
      solution: 'move_forward()\nmove_forward()\nturn_left()\nmove_forward()\nmove_forward()\nturn_right()\nturn_right()\nmove_forward()\nmove_forward()\nmove_forward()\nmove_forward()\nturn_right()\nturn_right()\nmove_forward()\nmove_forward()\nturn_left()\nmove_forward()\nmove_forward()',
      availableCommands: ['move_forward()', 'turn_left()', 'turn_right()'],
      successConditions: { reachGoal: true, collectAll: true },
    },
    
    // LEVEL 13: Loop Introduction
    {
      id: 'u1-m13',
      levelNumber: 13,
      key: 'm_13',
      requiredLevelId: 'u1-m12',
      baseXP: 100,
      maxStars: 3,
      difficulty: 'advanced',
      theme: 'space',
      characterSprite: 'robot',
      grid: {
        width: 6,
        height: 3,
        characterStart: { x: 0, y: 1 },
        characterDirection: 'right',
        goals: [{ x: 4, y: 1, type: 'flag' }],
        obstacles: [],
        collectibles: [],
      },
      steps: [{
        order: 1,
        instruction: {
          en: 'Instead of writing move_forward() 4 times, use a loop! Try: for i in range(4): then move_forward() indented below.',
          vi: 'Thay vì viết move_forward() 4 lần, dùng vòng lặp! Thử: for i in range(4): rồi move_forward() thụt vào bên dưới.',
          pl: 'Zamiast pisać move_forward() 4 razy, użyj pętli! Spróbuj: for i in range(4): potem move_forward() z wcięciem.',
        },
        expectedPattern: 'for.*range',
        hints: [{ en: '💡 for i in range(4):\\n    move_forward()', vi: '💡 for i in range(4):\\n    move_forward()', pl: '💡 for i in range(4):\\n    move_forward()' }],
        starterCode: '# Use a loop to move 4 times\n# for i in range(4):\n#     move_forward()\n\n',
      }],
      solution: 'for i in range(4):\n    move_forward()',
      availableCommands: ['move_forward()', 'for i in range(n):'],
      successConditions: { reachGoal: true, maxLines: 3 },
    },
    
    // LEVEL 14: Loop & Turn
    {
      id: 'u1-m14',
      levelNumber: 14,
      key: 'm_14',
      requiredLevelId: 'u1-m13',
      baseXP: 120,
      maxStars: 3,
      difficulty: 'advanced',
      theme: 'space',
      characterSprite: 'robot',
      grid: {
        width: 5,
        height: 5,
        characterStart: { x: 0, y: 0 },
        characterDirection: 'right',
        goals: [{ x: 4, y: 4, type: 'flag' }],
        obstacles: [],
        collectibles: [],
      },
      steps: [{
        order: 1,
        instruction: {
          en: 'Use a loop to go right, then turn and use another loop to go down!',
          vi: 'Dùng vòng lặp để đi phải, rồi quay và dùng vòng lặp khác để đi xuống!',
          pl: 'Użyj pętli aby iść w prawo, potem skręć i użyj kolejnej pętli aby iść w dół!',
        },
        expectedPattern: 'for.*range.*turn',
        hints: [{ en: '💡 Two loops: one for right, one for down', vi: '💡 Hai vòng lặp: một cho phải, một cho xuống', pl: '💡 Dwie pętle: jedna w prawo, jedna w dół' }],
        starterCode: '# Loop right, turn, loop down\n\n',
      }],
      solution: 'for i in range(4):\n    move_forward()\nturn_right()\nfor i in range(4):\n    move_forward()',
      availableCommands: ['move_forward()', 'turn_left()', 'turn_right()', 'for i in range(n):'],
      successConditions: { reachGoal: true },
    },
    
    // LEVEL 15: The L-Shape
    {
      id: 'u1-m15',
      levelNumber: 15,
      key: 'm_15',
      requiredLevelId: 'u1-m14',
      baseXP: 140,
      maxStars: 3,
      difficulty: 'advanced',
      theme: 'space',
      characterSprite: 'robot',
      grid: {
        width: 6,
        height: 6,
        characterStart: { x: 0, y: 0 },
        characterDirection: 'down',
        goals: [{ x: 5, y: 5, type: 'gem' }],
        obstacles: [
          { x: 1, y: 1, type: 'fire' }, { x: 2, y: 1, type: 'fire' }, { x: 3, y: 1, type: 'fire' },
          { x: 4, y: 1, type: 'fire' }, { x: 5, y: 1, type: 'fire' },
          { x: 5, y: 2, type: 'fire' }, { x: 5, y: 3, type: 'fire' }, { x: 5, y: 4, type: 'fire' },
        ],
        collectibles: [],
      },
      steps: [{
        order: 1,
        instruction: {
          en: 'Fire blocks most paths! Use two loops to make an L-shape: down 5, then right 5.',
          vi: 'Lửa chặn hầu hết đường! Dùng hai vòng lặp để tạo hình chữ L: xuống 5, rồi phải 5.',
          pl: 'Ogień blokuje większość ścieżek! Użyj dwóch pętli aby zrobić kształt L: dół 5, potem prawo 5.',
        },
        expectedPattern: 'for.*range',
        hints: [{ en: '💡 L-shape: for down, turn_left, for right', vi: '💡 Hình L: for xuống, turn_left, for phải', pl: '💡 Kształt L: for dół, turn_left, for prawo' }],
        starterCode: '# Make an L-shape path\n\n',
      }],
      solution: 'for i in range(5):\n    move_forward()\nturn_left()\nfor i in range(5):\n    move_forward()',
      availableCommands: ['move_forward()', 'turn_left()', 'turn_right()', 'for i in range(n):'],
      successConditions: { reachGoal: true },
    },
    
    // LEVEL 16: Zigzag Pattern
    {
      id: 'u1-m16',
      levelNumber: 16,
      key: 'm_16',
      requiredLevelId: 'u1-m15',
      baseXP: 180,
      maxStars: 3,
      difficulty: 'advanced',
      theme: 'space',
      characterSprite: 'robot',
      grid: {
        width: 6,
        height: 5,
        characterStart: { x: 0, y: 2 },
        characterDirection: 'right',
        goals: [{ x: 5, y: 2, type: 'gem' }],
        obstacles: [
          { x: 1, y: 0, type: 'wall' }, { x: 1, y: 1, type: 'wall' }, { x: 1, y: 2, type: 'wall' },
          { x: 3, y: 2, type: 'wall' }, { x: 3, y: 3, type: 'wall' }, { x: 3, y: 4, type: 'wall' },
        ],
        collectibles: [],
      },
      steps: [{
        order: 1,
        instruction: {
          en: 'Create a zigzag pattern to navigate around the walls!',
          vi: 'Tạo mẫu zigzag để điều hướng quanh các bức tường!',
          pl: 'Stwórz wzór zygzak aby nawigować wokół ścian!',
        },
        expectedPattern: 'move_forward|turn',
        hints: [{ en: '💡 Down, right, up, right, down, right...', vi: '💡 Xuống, phải, lên, phải, xuống, phải...', pl: '💡 Dół, prawo, góra, prawo, dół, prawo...' }],
        starterCode: '# Create a zigzag\n\n',
      }],
      solution: 'turn_right()\nmove_forward()\nmove_forward()\nturn_left()\nmove_forward()\nmove_forward()\nturn_left()\nmove_forward()\nmove_forward()\nturn_right()\nmove_forward()\nmove_forward()\nturn_right()\nmove_forward()\nmove_forward()\nturn_left()\nmove_forward()',
      availableCommands: ['move_forward()', 'turn_left()', 'turn_right()', 'for i in range(n):'],
      successConditions: { reachGoal: true },
    },
    
    // LEVEL 17: The Square
    {
      id: 'u1-m17',
      levelNumber: 17,
      key: 'm_17',
      requiredLevelId: 'u1-m16',
      baseXP: 200,
      maxStars: 3,
      difficulty: 'advanced',
      theme: 'space',
      characterSprite: 'robot',
      grid: {
        width: 5,
        height: 5,
        characterStart: { x: 1, y: 1 },
        characterDirection: 'right',
        goals: [{ x: 1, y: 1, type: 'flag' }],
        obstacles: [],
        collectibles: [
          { x: 3, y: 1, type: 'star' }, { x: 3, y: 3, type: 'star' },
          { x: 1, y: 3, type: 'star' },
        ],
      },
      steps: [{
        order: 1,
        instruction: {
          en: 'Move in a perfect square to collect all stars and return to start!',
          vi: 'Di chuyển theo hình vuông hoàn hảo để thu thập tất cả sao và quay lại điểm bắt đầu!',
          pl: 'Ruszaj w idealnym kwadracie aby zebrać gwiazdy i wrócić na start!',
        },
        expectedPattern: 'for.*range|turn',
        hints: [{ en: '💡 Think: for 4 sides, move + turn', vi: '💡 Nghĩ: cho 4 cạnh, di chuyển + quay', pl: '💡 Pomyśl: dla 4 boków, ruch + skręt' }],
        starterCode: '# Make a square\n\n',
      }],
      solution: 'for i in range(4):\n    move_forward()\n    move_forward()\n    turn_right()',
      availableCommands: ['move_forward()', 'turn_left()', 'turn_right()', 'for i in range(n):'],
      successConditions: { reachGoal: true, collectAll: true },
    },
    
    // LEVEL 18: Collect & Loop
    {
      id: 'u1-m18',
      levelNumber: 18,
      key: 'm_18',
      requiredLevelId: 'u1-m17',
      baseXP: 220,
      maxStars: 3,
      difficulty: 'expert',
      theme: 'galaxy',
      characterSprite: 'robot',
      grid: {
        width: 7,
        height: 3,
        characterStart: { x: 0, y: 1 },
        characterDirection: 'right',
        goals: [{ x: 6, y: 1, type: 'gem' }],
        obstacles: [],
        collectibles: [
          { x: 2, y: 1, type: 'star' }, { x: 4, y: 1, type: 'star' },
        ],
      },
      steps: [{
        order: 1,
        instruction: {
          en: 'Use a loop efficiently to collect stars on your path to the gem!',
          vi: 'Dùng vòng lặp hiệu quả để thu thập sao trên đường đến viên ngọc!',
          pl: 'Użyj pętli efektywnie aby zebrać gwiazdy po drodze do klejnotu!',
        },
        expectedPattern: 'for.*range',
        hints: [{ en: '💡 One loop of 6 steps collects everything!', vi: '💡 Một vòng lặp 6 bước thu thập tất cả!', pl: '💡 Jedna pętla 6 kroków zbiera wszystko!' }],
        starterCode: '# Efficient collection\n\n',
      }],
      solution: 'for i in range(6):\n    move_forward()',
      availableCommands: ['move_forward()', 'turn_left()', 'turn_right()', 'for i in range(n):'],
      successConditions: { reachGoal: true, collectAll: true, maxLines: 3 },
    },
    
    // LEVEL 19: Optimization
    {
      id: 'u1-m19',
      levelNumber: 19,
      key: 'm_19',
      requiredLevelId: 'u1-m18',
      baseXP: 300,
      maxStars: 3,
      difficulty: 'expert',
      theme: 'galaxy',
      characterSprite: 'robot',
      grid: {
        width: 8,
        height: 6,
        characterStart: { x: 0, y: 0 },
        characterDirection: 'right',
        goals: [{ x: 7, y: 5, type: 'gem' }],
        obstacles: [],
        collectibles: [],
      },
      steps: [{
        order: 1,
        instruction: {
          en: 'Challenge: Reach the goal using ONLY 5 lines of code or less! Use loops wisely.',
          vi: 'Thử thách: Đến đích CHỈ trong 5 dòng code hoặc ít hơn! Dùng vòng lặp thông minh.',
          pl: 'Wyzwanie: Dotrzeć do celu używając TYLKO 5 linii kodu lub mniej! Używaj pętli mądrze.',
        },
        expectedPattern: 'for.*range',
        hints: [{ en: '💡 Two loops: one for each direction', vi: '💡 Hai vòng lặp: một cho mỗi hướng', pl: '💡 Dwie pętle: jedna dla każdego kierunku' }],
        starterCode: '# Can you do it in 5 lines?\n\n',
      }],
      solution: 'for i in range(7):\n    move_forward()\nturn_right()\nfor i in range(5):\n    move_forward()',
      availableCommands: ['move_forward()', 'turn_left()', 'turn_right()', 'for i in range(n):'],
      successConditions: { reachGoal: true, maxLines: 5 },
    },
    
    // LEVEL 20: The Gauntlet
    {
      id: 'u1-m20',
      levelNumber: 20,
      key: 'm_20',
      requiredLevelId: 'u1-m19',
      baseXP: 500,
      maxStars: 3,
      difficulty: 'expert',
      theme: 'galaxy',
      characterSprite: 'robot',
      grid: {
        width: 9,
        height: 9,
        characterStart: { x: 0, y: 4 },
        characterDirection: 'right',
        goals: [{ x: 8, y: 4, type: 'gem' }],
        obstacles: [
          { x: 2, y: 3, type: 'wall' }, { x: 2, y: 4, type: 'wall' }, { x: 2, y: 5, type: 'wall' },
          { x: 4, y: 4, type: 'fire' },
          { x: 6, y: 3, type: 'wall' }, { x: 6, y: 4, type: 'wall' }, { x: 6, y: 5, type: 'wall' },
        ],
        collectibles: [
          { x: 1, y: 2, type: 'gem' }, { x: 3, y: 2, type: 'gem' },
          { x: 5, y: 2, type: 'gem' }, { x: 7, y: 2, type: 'gem' },
        ],
      },
      steps: [{
        order: 1,
        instruction: {
          en: 'The ultimate challenge! Navigate obstacles and collect gems using everything you\'ve learned. Good luck!',
          vi: 'Thử thách cuối cùng! Điều hướng chướng ngại vật và thu thập ngọc bằng mọi thứ bạn đã học. Chúc may mắn!',
          pl: 'Ostateczne wyzwanie! Nawiguj przeszkody i zbieraj klejnoty używając wszystkiego czego się nauczyłeś. Powodzenia!',
        },
        expectedPattern: 'for.*range|turn',
        hints: [{ en: '💡 Go up to the gem row, collect them all, then down to finish', vi: '💡 Đi lên hàng ngọc, thu thập tất cả, rồi xuống để hoàn thành', pl: '💡 Idź w górę do rzędu klejnotów, zbierz wszystkie, potem w dół do mety' }],
        starterCode: '# Show everything you\'ve learned!\n\n',
      }],
      solution: 'turn_left()\nfor i in range(2):\n    move_forward()\nturn_right()\nfor i in range(8):\n    move_forward()\nturn_right()\nfor i in range(2):\n    move_forward()',
      availableCommands: ['move_forward()', 'turn_left()', 'turn_right()', 'for i in range(n):'],
      successConditions: { reachGoal: true },
    },
  ],
};

// Helper function to get localized level data
export function getLocalizedLevel(levelId: string, locale: Locale) {
  const level = UNIT1_MOVEMENT.levels.find(l => l.id === levelId);
  if (!level) return null;
  
  const i18nData = UNIT1_MOVEMENT.i18n[locale]?.[level.key] || UNIT1_MOVEMENT.i18n.en[level.key];
  
  return {
    ...level,
    title: i18nData?.title || level.key,
    description: i18nData?.description || '',
    goal: i18nData?.goal || '',
  };
}

// Helper to check if level is unlocked
export function isLevelUnlocked(levelId: string, completedLevels: Set<string>): boolean {
  const level = UNIT1_MOVEMENT.levels.find(l => l.id === levelId);
  if (!level) return false;
  if (!level.requiredLevelId) return true;
  return completedLevels.has(level.requiredLevelId);
}

export default UNIT1_MOVEMENT;
