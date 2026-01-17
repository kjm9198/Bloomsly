import { Locale } from '@/lib/i18n';

// ==========================================
// TYPES (Keep these as they are)
// ==========================================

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
  showPreview: boolean; // Flag to indicate if a preview should be shown for this level
}

export interface UnitData {
  unitId: string;
  unitKey: string;
  totalLevels: number;
  levels: UnitLevel[];
  i18n: Record<Locale, Record<string, { title: string; description: string; goal: string }>>;
}

// ==========================================
// I18N TRANSLATIONS (Updated for Levels 1-10)
// ==========================================
const UNIT1_I18N: UnitData['i18n'] = {
  en: {
    unit_title: { title: 'Sector Alpha: Logic Core', description: 'Initialize navigation protocols', goal: '' },
    m_01: { title: 'System Ignition', description: 'Initialize movement protocols.', goal: 'Move 1 step forward.' },
    m_02: { title: 'Neural Data Stream', description: 'Data Node detected ahead.', goal: 'Collect the Node and reach the portal.' },
    m_03: { title: 'Orientation Protocol', description: 'The robot has a "face".', goal: 'Turn Left to face the flag.' },
    m_04: { title: 'Vector Alignment', description: 'Combine turning and moving.', goal: 'Turn Right and move to the target.' },
    m_05: { title: 'The Firewall', description: 'Obstacle detected.', goal: 'Navigate around the single wall block.' },
    m_06: { title: 'Route Calculation', description: 'Complex obstruction ahead.', goal: 'Plan a path around the corner.' },
    m_07: { title: 'The Zig-Zag', description: 'Tight maneuvering required.', goal: 'Navigate the narrow corridor.' },
    m_08: { title: 'Branching Paths', description: 'Multiple options detected.', goal: 'Choose the path with the Star.' },
    m_09: { title: 'Logic Optimization', description: 'Efficiency test.', goal: 'Collect 3 Nodes using the shortest path.' },
    m_10: { title: 'Sector Gatekeeper', description: 'BOSS: Alpha Core Maze.', goal: 'Navigate the Crystal Maze to unlock Section B.' },
  },
  vi: {
    unit_title: { title: 'Khu Vực Alpha: Lõi Logic', description: 'Khởi tạo giao thức điều hướng', goal: '' },
    m_01: { title: 'Khởi Động Hệ Thống', description: 'Khởi tạo giao thức di chuyển.', goal: 'Tiến 1 bước.' },
    m_02: { title: 'Luồng Dữ Liệu Neural', description: 'Phát hiện Node dữ liệu phía trước.', goal: 'Thu thập Node và đến cổng.' },
    m_03: { title: 'Giao Thức Định Hướng', description: 'Robot có "hướng mặt".', goal: 'Quay Trái để hướng về cờ.' },
    m_04: { title: 'Căn Chỉnh Vector', description: 'Kết hợp quay và di chuyển.', goal: 'Quay Phải và đi đến mục tiêu.' },
    m_05: { title: 'Tường Lửa', description: 'Phát hiện vật cản.', goal: 'Điều hướng vòng qua khối tường.' },
    m_06: { title: 'Tính Toán Lộ Trình', description: 'Vật cản phức tạp phía trước.', goal: 'Lập kế hoạch đi vòng qua góc.' },
    m_07: { title: 'Đường Zig-Zag', description: 'Yêu cầu di chuyển khéo léo.', goal: 'Điều hướng qua hành lang hẹp.' },
    m_08: { title: 'Đường Phân Nhánh', description: 'Phát hiện nhiều lựa chọn.', goal: 'Chọn đường có Ngôi Sao.' },
    m_09: { title: 'Tối Ưu Hóa Logic', description: 'Kiểm tra hiệu suất.', goal: 'Thu thập 3 Node bằng đường ngắn nhất.' },
    m_10: { title: 'Người Giữ Cổng', description: 'BOSS: Mê Cung Lõi Alpha.', goal: 'Vượt qua Mê Cung Pha Lê để mở Khối B.' },
  },
  pl: {
    unit_title: { title: 'Sektor Alpha: Rdzeń Logiki', description: 'Inicjalizacja protokołów nawigacji', goal: '' },
    m_01: { title: 'Zapłon Systemu', description: 'Zainicjuj protokoły ruchu.', goal: 'Rusz się 1 krok naprzód.' },
    m_02: { title: 'Strumień Danych', description: 'Wykryto Node Danych.', goal: 'Zbierz Node i dotrzyj do portalu.' },
    m_03: { title: 'Protokół Orientacji', description: 'Robot ma "twarz".', goal: 'Skręć w Lewo, by patrzeć na flagę.' },
    m_04: { title: 'Wyrównanie Wektora', description: 'Połącz skręcanie i ruch.', goal: 'Skręć w Prawo i idź do celu.' },
    m_05: { title: 'Firewall', description: 'Wykryto przeszkodę.', goal: 'Omiń pojedynczy blok ściany.' },
    m_06: { title: 'Kalkulacja Trasy', description: 'Złożona blokada przed Tobą.', goal: 'Zaplanuj trasę wokół rogu.' },
    m_07: { title: 'Zygzak', description: 'Wymagane precyzyjne manewry.', goal: 'Przejdź przez wąski korytarz.' },
    m_08: { title: 'Rozwidlenie', description: 'Wykryto wiele opcji.', goal: 'Wybierz ścieżkę z Gwiazdą.' },
    m_09: { title: 'Optymalizacja Logiki', description: 'Test wydajności.', goal: 'Zbierz 3 Nody najkrótszą drogą.' },
    m_10: { title: 'Strażnik Sektora', description: 'BOSS: Labirynt Alpha.', goal: 'Przejdź Labirynt, by odblokować Sekcję B.' },
  },
};

// ==========================================
// LEVEL CONFIGURATIONS (1-10 ONLY)
// ==========================================

export const UNIT1_MOVEMENT: UnitData = {
  unitId: 'unit_01_movement',
  unitKey: 'basic-movement',
  totalLevels: 10, // Updated to reflect current set
  i18n: UNIT1_I18N,
  levels: [
    // LEVEL 1: Ignition (The First Step)
    {
      id: 'u1-m01',
      levelNumber: 1,
      key: 'm_01',
      requiredLevelId: null,
      baseXP: 50,
      maxStars: 3,
      difficulty: 'intro',
      theme: 'space', // Theme updated to match "Sektor Alpha"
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
          en: 'Initialize Sprout-E. Use move_forward() to reach the Sync Point.',
          vi: 'Khởi động Sprout-E. Dùng move_forward() để đến Điểm Đồng Bộ.',
          pl: 'Zainicjuj Sprout-E. Użyj move_forward(), aby dotrzeć do Punktu Sync.',
        },
        expectedPattern: 'move_forward',
        hints: [{ en: '💡 Type: move_forward()', vi: '💡 Gõ: move_forward()', pl: '💡 Wpisz: move_forward()' }],
        starterCode: '# Initialize Movement\n',
      }],
      solution: 'move_forward()',
      availableCommands: ['move_forward()'],
      successConditions: { reachGoal: true },
      showPreview: true, // Tutorial on move_forward()
    },

    // LEVEL 2: Neural Data Stream (Rhythm & Collection)
    {
      id: 'u1-m02',
      levelNumber: 2,
      key: 'm_02',
      requiredLevelId: 'u1-m01',
      baseXP: 30,
      maxStars: 3,
      difficulty: 'intro',
      theme: 'space',
      characterSprite: 'robot',
      grid: {
        width: 5,
        height: 3,
        characterStart: { x: 0, y: 1 },
        characterDirection: 'right',
        goals: [{ x: 4, y: 1, type: 'portal' }],
        obstacles: [],
        collectibles: [{ x: 2, y: 1, type: 'star' }], // The "Neural Node"
      },
      steps: [{
        order: 1,
        instruction: {
          en: 'A Neural Node is emitting signals at (2, 1). Move Sprout-E forward 4 times to collect the node and synchronize with the Alpha Portal.',
          pl: 'Neural Node emituje sygnały na (2, 1). Przesuń Sprout-E do przodu 4 razy, aby zebrać węzeł i zsynchronizować się z Portalem Alpha.',
          vi: 'Một Node Neural đang phát tín hiệu tại (2, 1). Di chuyển Sprout-E về phía trước 4 lần để thu thập node và đồng bộ hóa với Cổng Alpha.',
        },
        expectedPattern: 'move_forward',
        hints: [{ en: '💡 move_forward() 4 times', pl: '💡 4 razy move_forward()', vi: '💡 move_forward() 4 lần' }],
        starterCode: '# Data Acquisition Protocol\n',
      }],
      solution: 'move_forward()\nmove_forward()\nmove_forward()\nmove_forward()',
      availableCommands: ['move_forward()'],
      successConditions: { reachGoal: true, collectAll: true },
      showPreview: true, // Tutorial on collecting Stars
    },

    // LEVEL 3: Orientation Protocol (Intro to Turning)
    {
      id: 'u1-m03',
      levelNumber: 3,
      key: 'm_03',
      requiredLevelId: 'u1-m02',
      baseXP: 40,
      maxStars: 3,
      difficulty: 'intro',
      theme: 'space',
      characterSprite: 'robot',
      grid: {
        width: 4,
        height: 4,
        characterStart: { x: 2, y: 2 },
        characterDirection: 'down', // Facing down
        goals: [{ x: 3, y: 2, type: 'flag' }], // Goal is to the RIGHT
        obstacles: [],
        collectibles: [],
      },
      steps: [{
        order: 1,
        instruction: {
          en: 'Warning: Wrong direction. Sprout-E is facing DOWN. Turn LEFT to face the flag.',
          pl: 'Uwaga: Zły kierunek. Sprout-E patrzy w DÓŁ. Skręć w LEWO, by patrzeć na flagę.',
          vi: 'Cảnh báo: Sai hướng. Sprout-E đang nhìn XUỐNG. Quay TRÁI để nhìn về cờ.',
        },
        expectedPattern: 'turn_left|move_forward',
        hints: [{ en: '💡 turn_left() then move_forward()', pl: '💡 turn_left() potem move_forward()', vi: '💡 turn_left() rồi move_forward()' }],
        starterCode: '# Fix orientation\n',
      }],
      solution: 'turn_left()\nmove_forward()',
      availableCommands: ['move_forward()', 'turn_left()'],
      successConditions: { reachGoal: true },
      showPreview: true, // Explaining the robot's "Face"
    },

    // LEVEL 4: Vector Alignment (Turning & Moving)
    {
      id: 'u1-m04',
      levelNumber: 4,
      key: 'm_04',
      requiredLevelId: 'u1-m03',
      baseXP: 50,
      maxStars: 3,
      difficulty: 'beginner',
      theme: 'space',
      characterSprite: 'robot',
      grid: {
        width: 4,
        height: 4,
        characterStart: { x: 1, y: 1 },
        characterDirection: 'up', // Facing Up
        goals: [{ x: 3, y: 1, type: 'flag' }], // Goal is to the Right
        obstacles: [],
        collectibles: [],
      },
      steps: [{
        order: 1,
        instruction: {
          en: 'Target is to your RIGHT. Use turn_right() to align your vector.',
          pl: 'Cel jest po PRAWEJ. Użyj turn_right(), aby wyrównać wektor.',
          vi: 'Mục tiêu bên PHẢI. Dùng turn_right() để căn chỉnh.',
        },
        expectedPattern: 'turn_right|move_forward',
        hints: [{ en: '💡 Turn right, then move 2 steps', pl: '💡 Skręć w prawo, potem 2 kroki', vi: '💡 Quay phải, rồi đi 2 bước' }],
        starterCode: '# Align and Move\n',
      }],
      solution: 'turn_right()\nmove_forward()\nmove_forward()',
      availableCommands: ['move_forward()', 'turn_left()', 'turn_right()'],
      successConditions: { reachGoal: true },
      showPreview: false, // Just a variation of Level 3
    },

    // LEVEL 5: The Firewall (First Obstacle)
    {
      id: 'u1-m05',
      levelNumber: 5,
      key: 'm_05',
      requiredLevelId: 'u1-m04',
      baseXP: 60,
      maxStars: 3,
      difficulty: 'mid',
      theme: 'dungeon', // Darker theme for obstacles
      characterSprite: 'robot',
      grid: {
        width: 5,
        height: 3,
        characterStart: { x: 0, y: 1 },
        characterDirection: 'right',
        goals: [{ x: 4, y: 1, type: 'flag' }],
        obstacles: [{ x: 2, y: 1, type: 'wall' }], // One block in the middle
        collectibles: [],
      },
      steps: [{
        order: 1,
        instruction: {
          en: 'Obstacle detected! You cannot move through walls. Navigate AROUND it.',
          pl: 'Wykryto przeszkodę! Nie możesz przenikać ścian. Omiń ją.',
          vi: 'Phát hiện vật cản! Không thể đi xuyên tường. Hãy đi VÒNG qua nó.',
        },
        expectedPattern: 'turn',
        hints: [{ en: '💡 Go up, over, and back down', pl: '💡 Idź w górę, nad, i w dół', vi: '💡 Đi lên, qua, rồi xuống lại' }],
        starterCode: '# Bypass the firewall\n',
      }],
      solution: 'move_forward()\nturn_left()\nmove_forward()\nturn_right()\nmove_forward()\nmove_forward()\nturn_right()\nmove_forward()\nturn_left()\nmove_forward()',
      availableCommands: ['move_forward()', 'turn_left()', 'turn_right()'],
      successConditions: { reachGoal: true },
      showPreview: true, // Explaining that walls block movement
    },

    // LEVEL 6: Route Calculation (The Corner)
    {
      id: 'u1-m06',
      levelNumber: 6,
      key: 'm_06',
      requiredLevelId: 'u1-m05',
      baseXP: 70,
      maxStars: 3,
      difficulty: 'mid',
      theme: 'dungeon',
      characterSprite: 'robot',
      grid: {
        width: 4,
        height: 4,
        characterStart: { x: 0, y: 0 },
        characterDirection: 'right',
        goals: [{ x: 3, y: 3, type: 'flag' }],
        obstacles: [
            { x: 1, y: 1, type: 'wall' }, { x: 2, y: 1, type: 'wall' }, 
            { x: 1, y: 2, type: 'wall' }, { x: 2, y: 2, type: 'wall' }
        ], // A block in the middle
        collectibles: [],
      },
      steps: [{
        order: 1,
        instruction: {
          en: 'Complex structure ahead. Follow the perimeter to reach the target.',
          pl: 'Złożona struktura. Podążaj po obwodzie, by dotrzeć do celu.',
          vi: 'Cấu trúc phức tạp. Đi theo viền để đến đích.',
        },
        expectedPattern: 'move_forward|turn',
        hints: [{ en: '💡 Go all the way right, then down', pl: '💡 Idź do końca w prawo, potem w dół', vi: '💡 Đi hết sang phải, rồi xuống' }],
        starterCode: '# Trace the perimeter\n',
      }],
      solution: 'move_forward()\nmove_forward()\nmove_forward()\nturn_right()\nmove_forward()\nmove_forward()\nmove_forward()',
      availableCommands: ['move_forward()', 'turn_left()', 'turn_right()'],
      successConditions: { reachGoal: true },
      showPreview: false, // Increasing complexity only
    },

    // LEVEL 7: The Zig-Zag (Tight Maneuvering)
    {
      id: 'u1-m07',
      levelNumber: 7,
      key: 'm_07',
      requiredLevelId: 'u1-m06',
      baseXP: 80,
      maxStars: 3,
      difficulty: 'mid',
      theme: 'dungeon',
      characterSprite: 'robot',
      grid: {
        width: 5,
        height: 5,
        characterStart: { x: 0, y: 2 },
        characterDirection: 'right',
        goals: [{ x: 4, y: 2, type: 'flag' }],
        obstacles: [
          { x: 1, y: 1, type: 'wall' }, { x: 1, y: 3, type: 'wall' },
          { x: 3, y: 1, type: 'wall' }, { x: 3, y: 3, type: 'wall' }
        ],
        collectibles: [],
      },
      steps: [{
        order: 1,
        instruction: {
          en: 'Narrow corridor detected. Precision steering required.',
          pl: 'Wykryto wąski korytarz. Wymagane precyzyjne sterowanie.',
          vi: 'Hành lang hẹp. Cần lái chính xác.',
        },
        expectedPattern: 'move_forward',
        hints: [{ en: '💡 Stay in the middle lane', pl: '💡 Trzymaj się środkowego pasa', vi: '💡 Đi làn giữa' }],
        starterCode: '# Navigate the corridor\n',
      }],
      solution: 'move_forward()\nmove_forward()\nmove_forward()\nmove_forward()',
      availableCommands: ['move_forward()', 'turn_left()', 'turn_right()'],
      successConditions: { reachGoal: true },
      showPreview: false, // Increasing complexity only
    },

    // LEVEL 8: Branching Paths (Choice)
    {
      id: 'u1-m08',
      levelNumber: 8,
      key: 'm_08',
      requiredLevelId: 'u1-m07',
      baseXP: 90,
      maxStars: 3,
      difficulty: 'advanced',
      theme: 'galaxy',
      characterSprite: 'robot',
      grid: {
        width: 5,
        height: 4,
        characterStart: { x: 0, y: 1 },
        characterDirection: 'right',
        goals: [{ x: 4, y: 2, type: 'flag' }],
        obstacles: [{ x: 2, y: 1, type: 'wall' }, { x: 2, y: 2, type: 'wall' }], // Split path
        collectibles: [{ x: 2, y: 0, type: 'star' }], // Path A has a star
      },
      steps: [{
        order: 1,
        instruction: {
          en: 'Two paths detected. The upper path contains a Neural Node. Choose wisely.',
          pl: 'Dwie ścieżki. Górna zawiera Node. Wybierz mądrze.',
          vi: 'Hai đường. Đường trên có Node. Chọn khôn ngoan.',
        },
        expectedPattern: 'turn',
        hints: [{ en: '💡 Go UP to get the star, then down to flag', pl: '💡 Idź W GÓRĘ po gwiazdę, potem w dół do flagi', vi: '💡 Đi LÊN lấy sao, rồi xuống cờ' }],
        starterCode: '# Choose the Star Path\n',
      }],
      solution: 'turn_left()\nmove_forward()\nturn_right()\nmove_forward()\nmove_forward()\nturn_right()\nmove_forward()\nmove_forward()',
      availableCommands: ['move_forward()', 'turn_left()', 'turn_right()'],
      successConditions: { reachGoal: true, collectAll: true },
      showPreview: false, // Increasing complexity only
    },

    // LEVEL 9: Logic Optimization (Efficiency)
    {
      id: 'u1-m09',
      levelNumber: 9,
      key: 'm_09',
      requiredLevelId: 'u1-m08',
      baseXP: 120,
      maxStars: 3,
      difficulty: 'advanced',
      theme: 'galaxy',
      characterSprite: 'robot',
      grid: {
        width: 5,
        height: 5,
        characterStart: { x: 2, y: 2 }, // Start in middle
        characterDirection: 'up',
        goals: [{ x: 2, y: 2, type: 'portal' }], // Return to start
        obstacles: [],
        collectibles: [
            { x: 2, y: 0, type: 'star' }, // Top
            { x: 4, y: 2, type: 'star' }, // Right
            { x: 0, y: 2, type: 'star' }  // Left
        ],
      },
      steps: [{
        order: 1,
        instruction: {
          en: 'Data Cluster detected. Collect all 3 nodes and return to center. Efficiency check active.',
          pl: 'Klaster Danych. Zbierz 3 nody i wróć na środek. Test wydajności.',
          vi: 'Cụm Dữ Liệu. Thu thập 3 node và về giữa. Kiểm tra hiệu suất.',
        },
        expectedPattern: 'move_forward',
        hints: [{ en: '💡 Plan your turns to minimize steps', pl: '💡 Zaplanuj zwroty by zminimalizować kroki', vi: '💡 Lên kế hoạch quay để giảm bước đi' }],
        starterCode: '# Collect All and Return\n',
      }],
      solution: 'move_forward()\nmove_forward()\nturn_right()\nturn_right()\nmove_forward()\nmove_forward()\nturn_left()\nmove_forward()\nmove_forward()\nturn_right()\nturn_right()\nmove_forward()\nmove_forward()\nmove_forward()\nmove_forward()', // Example solution
      availableCommands: ['move_forward()', 'turn_left()', 'turn_right()'],
      successConditions: { reachGoal: true, collectAll: true, maxLines: 20 },
      showPreview: false, // Increasing complexity only
    },

    // LEVEL 10: SECTOR GATEKEEPER (The Boss)
    {
      id: 'u1-m10',
      levelNumber: 10,
      key: 'm_10',
      requiredLevelId: 'u1-m09',
      baseXP: 250,
      maxStars: 3,
      difficulty: 'expert',
      theme: 'crystal', // Distinct BOSS theme
      characterSprite: 'robot',
      grid: {
        width: 7,
        height: 7,
        characterStart: { x: 3, y: 0 },
        characterDirection: 'down',
        goals: [{ x: 3, y: 6, type: 'flag' }],
        obstacles: [
          { x: 2, y: 2, type: 'wall' }, { x: 4, y: 2, type: 'wall' },
          { x: 2, y: 4, type: 'wall' }, { x: 4, y: 4, type: 'wall' },
          { x: 0, y: 3, type: 'wall' }, { x: 6, y: 3, type: 'wall' },
          { x: 3, y: 3, type: 'wall' } // Center block
        ],
        collectibles: [{ x: 1, y: 5, type: 'star' }, { x: 5, y: 1, type: 'star' }], // Hidden stars
      },
      steps: [{
        order: 1,
        instruction: {
          en: 'BOSS PROTOCOL: The Crystal Maze. Collect Core Nodes to unlock Section B.',
          pl: 'PROTOKÓŁ BOSS: Kryształowy Labirynt. Zbierz Nody, by odblokować Sekcję B.',
          vi: 'GIAO THỨC BOSS: Mê Cung Pha Lê. Thu thập Node để mở Khối B.',
        },
        expectedPattern: '.*',
        hints: [{ en: '💡 The direct path is blocked. Check the corners.', pl: '💡 Prosta droga zablokowana. Sprawdź rogi.', vi: '💡 Đường thẳng bị chặn. Kiểm tra các góc.' }],
        starterCode: '# DEFEAT THE MAZE\n',
      }],
      solution: 'move_forward()...', // Intentionally left open-ended for the user
      availableCommands: ['move_forward()', 'turn_left()', 'turn_right()'],
      successConditions: { reachGoal: true, collectAll: true },
      showPreview: true, // Highlighting the exit gate and Sector B
    }
  ],
};

// Helper functions (Keep unchanged)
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

export function isLevelUnlocked(levelId: string, completedLevels: Set<string>): boolean {
  const level = UNIT1_MOVEMENT.levels.find(l => l.id === levelId);
  if (!level) return false;
  if (!level.requiredLevelId) return true;
  return completedLevels.has(level.requiredLevelId);
}

export default UNIT1_MOVEMENT;
