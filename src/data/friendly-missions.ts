// src/data/missions-intel.ts (Updated for Friendly Academy)

export interface MissionIntel {
  id: string;
  title: string;
  category: "core" | "flow" | "data";
  icon: string; // Lucide icon name or emoji for now
  briefing: string;
  visualLogic?: {
    nodes: Array<{ id: string; label: string; type?: string; position: { x: number; y: number } }>;
    edges: Array<{ id: string; source: string; target: string; animated?: boolean; style?: Record<string, string> }>;
  };
  liveDemo?: {
    type: "chart" | "console" | "value" | "playground-box" | "playground-painter" | "playground-backpack" | "playground-tuple" | "playground-sql";
    initialData: unknown;
  };
  trackId?: 'python' | 'sql';
}

export const FRIENDLY_MISSIONS: MissionIntel[] = [
  // PYTHON PATH (Basic)
  {
    id: "py-01",
    trackId: 'python',
    title: "The Data Box",
    category: "core",
    icon: "Box", // Metaphor: Storage container
    briefing: "Imagine a box with a label. You can put anything inside it—numbers, words, or secrets. In Python, we call this a *Variable*.\n\nTask: Assign your first value to a variable.",
    visualLogic: {
      nodes: [
        { id: '1', label: 'Empty Box', position: { x: 100, y: 50 } },
        { id: '2', label: 'Put "Specter" inside', position: { x: 100, y: 150 } },
        { id: '3', label: 'Box is named "user_id"', position: { x: 100, y: 250 } }
      ],
      edges: [
        { id: 'e1-2', source: '1', target: '2' },
        { id: 'e2-3', source: '2', target: '3' }
      ]
    },
    liveDemo: {
      type: "playground-box",
      initialData: null
    }
  },
  {
    id: "py-02",
    title: "The Repeat Machine",
    category: "flow",
    icon: "Repeat", // Metaphor: Treadmill
    briefing: "Why do something once when you can do it 1,000 times automatically? Loops are like a machine that does the boring work for you, over and over.\n\nTask: Create a loop that prints your name 5 times.",
    visualLogic: {
      nodes: [
        { id: 'start', label: 'Start (0)', position: { x: 150, y: 0 } },
        { id: 'check', label: 'Count < 5?', position: { x: 150, y: 100 } },
        { id: 'action', label: 'Print Name', position: { x: 50, y: 200 } },
        { id: 'inc', label: 'Count + 1', position: { x: 250, y: 200 } },
        { id: 'end', label: 'Done!', position: { x: 150, y: 300 } }
      ],
      edges: [
        { id: 'e1', source: 'start', target: 'check' },
        { id: 'e2', source: 'check', target: 'action' },
        { id: 'e3', source: 'action', target: 'inc' },
        { id: 'e4', source: 'inc', target: 'check' },
        { id: 'e5', source: 'check', target: 'end' }
      ]
    }
  },
  {
    id: "py-03",
    title: "The Info Vault",
    category: "core",
    icon: "Backpack", // Metaphor: Locker/Backpack
    briefing: "A high-tech locker for storing your whole inventory. Instead of 10 different boxes, you have one list where everything has its own numbered slot.\n\nTask: Add items to your Python list.",
    visualLogic: {
      nodes: [
        { id: 'list', label: 'My List []', position: { x: 150, y: 50 } },
        { id: 'item1', label: 'Index 0: "Apple"', position: { x: 50, y: 150 } },
        { id: 'item2', label: 'Index 1: "Key"', position: { x: 250, y: 150 } }
      ],
      edges: [
        { id: 'e1', source: 'list', target: 'item1' },
        { id: 'e2', source: 'list', target: 'item2' }
      ]
    },
    liveDemo: {
      type: "playground-backpack",
      initialData: null
    }
  },
  {
    id: "py-03.5",
    title: "The Unbreakable Box",
    category: "core",
    icon: "Lock", // Metaphor: Locked Box
    briefing: "Sometimes you need to keep data safe from being changed. A Tuple is like a sealed lockbox—once you close it, you can't add or remove anything.\n\nTask: Try to change the tuple.",
    visualLogic: {
      nodes: [
        { id: 'tuple', label: 'My Tuple ()', position: { x: 150, y: 50 }, type: 'input' },
        { id: 'item1', label: '"Specter"', position: { x: 50, y: 150 }, type: 'locked' },
        { id: 'item2', label: '1994', position: { x: 250, y: 150 }, type: 'locked' }
      ],
      edges: [
        { id: 'e1', source: 'tuple', target: 'item1', animated: false, style: { stroke: '#475569' } },
        { id: 'e2', source: 'tuple', target: 'item2', animated: false, style: { stroke: '#475569' } }
      ]
    },
    liveDemo: {
      type: "playground-tuple",
      initialData: null
    }
  },
  {
    id: "py-04",
    title: "The Choice Gate",
    category: "flow",
    icon: "Split", // Metaphor: Crossroads
    briefing: "A security scanner or a fork in the road. If you have the key, you go left. If not, you go right.\n\nTask: Write an if/else statement.",
    visualLogic: {
      nodes: [
        { id: 'start', label: 'Start', position: { x: 150, y: 50 } },
        { id: 'cond', label: 'Has Key?', position: { x: 150, y: 150 } },
        { id: 'true', label: 'Open Door', position: { x: 50, y: 250 } },
        { id: 'false', label: 'Locked!', position: { x: 250, y: 250 } }
      ],
      edges: [
        { id: 'e1', source: 'start', target: 'cond' },
        { id: 'e2', source: 'cond', target: 'true' },
        { id: 'e3', source: 'cond', target: 'false' }
      ]
    }
  },
  {
    id: "py-05",
    title: "Visual Magic",
    category: "data",
    icon: "BarChart",
    briefing: "Numbers can be boring. Pictures are magic! Data Science is like a 'Digital Lens'—it lets you see hidden patterns in a pile of numbers.",
    visualLogic: {
      nodes: [
        { id: 'data', label: '[10, 20, 15]', position: { x: 100, y: 50 } },
        { id: 'plot', label: 'plt.plot()', position: { x: 100, y: 150 } },
        { id: 'chart', label: '📈 Beautiful Chart', position: { x: 100, y: 250 } }
      ],
      edges: [
        { id: 'e1', source: 'data', target: 'plot' },
        { id: 'e2', source: 'plot', target: 'chart' }
      ]
    },
    liveDemo: {
      type: "playground-painter",
      initialData: null
    }
  },
  
  // SQL PATH (Data Science)
  {
    id: "sql-01",
    trackId: 'sql',
    title: "The Magic Filing Cabinet",
    category: "data",
    icon: "Database", // Metaphor: Smart Cabinet
    briefing: "Welcome to the Data Archive! Instead of digging through piles of paper, we use a magic 'Lens' to see only what we need. This is how SQL works—you ask for specific data, and it appears instanly.\n\nTask: Drag the Lens over the cabinet to SELECT the data.",
    visualLogic: {
      nodes: [
        { id: 'cabinet', label: '🗄️ Big Database', position: { x: 150, y: 50 } },
        { id: 'query', label: '🔍 SELECT *', position: { x: 150, y: 150 } },
        { id: 'result', label: '📄 Data Table', position: { x: 150, y: 250 } }
      ],
      edges: [
        { id: 'e1', source: 'cabinet', target: 'query' },
        { id: 'e2', source: 'query', target: 'result' }
      ]
    },
    liveDemo: {
      type: "playground-sql",
      initialData: null
    }
  }
];
