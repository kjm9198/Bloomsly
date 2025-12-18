// Classes configuration for English and Computer Science tracks
// Each track has 10 classes with progressive difficulty

export type Difficulty = 'beginner' | 'intermediate' | 'advanced' | 'expert';
export type Track = 'english' | 'cs';

export interface Lesson {
  id: string;
  title: string;
  description: string;
  estimatedMinutes: number;
  order: number;
}

export interface ClassData {
  id: string;
  name: string;
  description: string;
  icon: string;
  difficulty: Difficulty;
  track: Track;
  order: number;
  estimatedMinutes: number;
  lessons: Lesson[];
  // Unlock requirements
  requiredClassId: string | null; // null means first class, always unlocked
}

// Difficulty colors and labels
export const difficultyConfig: Record<Difficulty, { label: string; color: string; bgColor: string; borderColor: string }> = {
  beginner: {
    label: 'Beginner',
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-500/20',
    borderColor: 'border-emerald-500/30',
  },
  intermediate: {
    label: 'Intermediate',
    color: 'text-blue-400',
    bgColor: 'bg-blue-500/20',
    borderColor: 'border-blue-500/30',
  },
  advanced: {
    label: 'Advanced',
    color: 'text-orange-400',
    bgColor: 'bg-orange-500/20',
    borderColor: 'border-orange-500/30',
  },
  expert: {
    label: 'Expert',
    color: 'text-purple-400',
    bgColor: 'bg-purple-500/20',
    borderColor: 'border-purple-500/30',
  },
};

// Track-specific theming
export const trackConfig: Record<Track, { 
  name: string;
  accent: string; 
  accentBg: string;
  gradient: string;
  progressColor: string;
  icon: string;
}> = {
  english: {
    name: 'English',
    accent: 'text-blue-500',
    accentBg: 'bg-blue-500',
    gradient: 'from-blue-500 to-purple-600',
    progressColor: 'bg-blue-500',
    icon: '🇬🇧',
  },
  cs: {
    name: 'Computer Science',
    accent: 'text-emerald-500',
    accentBg: 'bg-emerald-500',
    gradient: 'from-emerald-500 to-teal-600',
    progressColor: 'bg-emerald-500',
    icon: '💻',
  },
};

// ============================================
// ENGLISH CLASSES (10 total)
// ============================================

export const englishClasses: ClassData[] = [
  {
    id: 'eng-1',
    name: 'English Essentials',
    description: 'Master the building blocks of English with fundamental vocabulary and basic grammar rules.',
    icon: '📚',
    difficulty: 'beginner',
    track: 'english',
    order: 1,
    estimatedMinutes: 45,
    requiredClassId: null,
    lessons: [
      { id: 'eng-1-1', title: 'The Alphabet & Pronunciation', description: 'Learn correct pronunciation of all letters', estimatedMinutes: 8, order: 1 },
      { id: 'eng-1-2', title: 'Common Greetings', description: 'Essential phrases for everyday conversations', estimatedMinutes: 10, order: 2 },
      { id: 'eng-1-3', title: 'Numbers & Counting', description: 'Numbers 1-100 and basic counting', estimatedMinutes: 8, order: 3 },
      { id: 'eng-1-4', title: 'Days & Months', description: 'Time-related vocabulary', estimatedMinutes: 9, order: 4 },
      { id: 'eng-1-5', title: 'Basic Sentence Structure', description: 'Subject-verb-object patterns', estimatedMinutes: 10, order: 5 },
    ],
  },
  {
    id: 'eng-2',
    name: 'Word Power',
    description: 'Expand your vocabulary with 200+ essential words organized by themes and categories.',
    icon: '💪',
    difficulty: 'beginner',
    track: 'english',
    order: 2,
    estimatedMinutes: 50,
    requiredClassId: 'eng-1',
    lessons: [
      { id: 'eng-2-1', title: 'Family & Relationships', description: 'Words for family members and relationships', estimatedMinutes: 10, order: 1 },
      { id: 'eng-2-2', title: 'Food & Drinks', description: 'Common food vocabulary', estimatedMinutes: 10, order: 2 },
      { id: 'eng-2-3', title: 'Colors & Shapes', description: 'Descriptive vocabulary', estimatedMinutes: 10, order: 3 },
      { id: 'eng-2-4', title: 'Home & Furniture', description: 'Household items and rooms', estimatedMinutes: 10, order: 4 },
      { id: 'eng-2-5', title: 'Weather & Seasons', description: 'Nature and weather vocabulary', estimatedMinutes: 10, order: 5 },
    ],
  },
  {
    id: 'eng-3',
    name: 'Grammar Fundamentals',
    description: 'Build a solid foundation with parts of speech, articles, and basic tenses.',
    icon: '📝',
    difficulty: 'beginner',
    track: 'english',
    order: 3,
    estimatedMinutes: 55,
    requiredClassId: 'eng-2',
    lessons: [
      { id: 'eng-3-1', title: 'Nouns & Pronouns', description: 'Understanding naming words', estimatedMinutes: 10, order: 1 },
      { id: 'eng-3-2', title: 'Verbs & Actions', description: 'Action words and their forms', estimatedMinutes: 12, order: 2 },
      { id: 'eng-3-3', title: 'Articles (A, An, The)', description: 'When and how to use articles', estimatedMinutes: 10, order: 3 },
      { id: 'eng-3-4', title: 'Adjectives & Adverbs', description: 'Words that describe', estimatedMinutes: 11, order: 4 },
      { id: 'eng-3-5', title: 'Present Simple Tense', description: 'Talking about habits and facts', estimatedMinutes: 12, order: 5 },
    ],
  },
  {
    id: 'eng-4',
    name: 'Sentence Structure',
    description: 'Learn to construct clear, grammatically correct sentences with proper word order.',
    icon: '🔧',
    difficulty: 'intermediate',
    track: 'english',
    order: 4,
    estimatedMinutes: 50,
    requiredClassId: 'eng-3',
    lessons: [
      { id: 'eng-4-1', title: 'Simple Sentences', description: 'One clause sentences', estimatedMinutes: 9, order: 1 },
      { id: 'eng-4-2', title: 'Compound Sentences', description: 'Joining ideas with conjunctions', estimatedMinutes: 10, order: 2 },
      { id: 'eng-4-3', title: 'Questions & Negatives', description: 'Forming questions and negations', estimatedMinutes: 11, order: 3 },
      { id: 'eng-4-4', title: 'Prepositions', description: 'Words showing relationships', estimatedMinutes: 10, order: 4 },
      { id: 'eng-4-5', title: 'Word Order Rules', description: 'Correct placement of words', estimatedMinutes: 10, order: 5 },
    ],
  },
  {
    id: 'eng-5',
    name: 'Reading & Comprehension',
    description: 'Develop skills to understand and analyze written texts of increasing complexity.',
    icon: '📖',
    difficulty: 'intermediate',
    track: 'english',
    order: 5,
    estimatedMinutes: 60,
    requiredClassId: 'eng-4',
    lessons: [
      { id: 'eng-5-1', title: 'Finding Main Ideas', description: 'Identifying key points', estimatedMinutes: 12, order: 1 },
      { id: 'eng-5-2', title: 'Context Clues', description: 'Understanding words in context', estimatedMinutes: 12, order: 2 },
      { id: 'eng-5-3', title: 'Making Inferences', description: 'Reading between the lines', estimatedMinutes: 12, order: 3 },
      { id: 'eng-5-4', title: 'Summarizing', description: 'Condensing information', estimatedMinutes: 12, order: 4 },
      { id: 'eng-5-5', title: 'Critical Analysis', description: 'Evaluating what you read', estimatedMinutes: 12, order: 5 },
    ],
  },
  {
    id: 'eng-6',
    name: 'Writing Skills',
    description: 'Transform your ideas into well-organized paragraphs and short compositions.',
    icon: '✍️',
    difficulty: 'intermediate',
    track: 'english',
    order: 6,
    estimatedMinutes: 55,
    requiredClassId: 'eng-5',
    lessons: [
      { id: 'eng-6-1', title: 'Paragraph Structure', description: 'Topic sentences and supporting details', estimatedMinutes: 11, order: 1 },
      { id: 'eng-6-2', title: 'Transition Words', description: 'Connecting ideas smoothly', estimatedMinutes: 10, order: 2 },
      { id: 'eng-6-3', title: 'Descriptive Writing', description: 'Painting pictures with words', estimatedMinutes: 12, order: 3 },
      { id: 'eng-6-4', title: 'Narrative Writing', description: 'Telling stories effectively', estimatedMinutes: 11, order: 4 },
      { id: 'eng-6-5', title: 'Editing & Proofreading', description: 'Polishing your writing', estimatedMinutes: 11, order: 5 },
    ],
  },
  {
    id: 'eng-7',
    name: 'Advanced Grammar',
    description: 'Master complex grammatical structures including all tenses and conditional forms.',
    icon: '🎯',
    difficulty: 'advanced',
    track: 'english',
    order: 7,
    estimatedMinutes: 65,
    requiredClassId: 'eng-6',
    lessons: [
      { id: 'eng-7-1', title: 'Past Tenses Deep Dive', description: 'Past simple, continuous, perfect', estimatedMinutes: 13, order: 1 },
      { id: 'eng-7-2', title: 'Future Forms', description: 'Will, going to, present continuous', estimatedMinutes: 12, order: 2 },
      { id: 'eng-7-3', title: 'Conditionals', description: 'If clauses and hypotheticals', estimatedMinutes: 14, order: 3 },
      { id: 'eng-7-4', title: 'Passive Voice', description: 'Shifting focus in sentences', estimatedMinutes: 13, order: 4 },
      { id: 'eng-7-5', title: 'Reported Speech', description: 'Quoting others accurately', estimatedMinutes: 13, order: 5 },
    ],
  },
  {
    id: 'eng-8',
    name: 'Creative Writing',
    description: 'Unleash your imagination with techniques for fiction, poetry, and creative expression.',
    icon: '🎨',
    difficulty: 'advanced',
    track: 'english',
    order: 8,
    estimatedMinutes: 60,
    requiredClassId: 'eng-7',
    lessons: [
      { id: 'eng-8-1', title: 'Character Development', description: 'Creating memorable characters', estimatedMinutes: 12, order: 1 },
      { id: 'eng-8-2', title: 'Setting & Atmosphere', description: 'Building immersive worlds', estimatedMinutes: 12, order: 2 },
      { id: 'eng-8-3', title: 'Dialogue Writing', description: 'Making conversations real', estimatedMinutes: 12, order: 3 },
      { id: 'eng-8-4', title: 'Plot Structure', description: 'Beginning, middle, end', estimatedMinutes: 12, order: 4 },
      { id: 'eng-8-5', title: 'Poetry Basics', description: 'Rhythm, rhyme, and imagery', estimatedMinutes: 12, order: 5 },
    ],
  },
  {
    id: 'eng-9',
    name: 'Professional English',
    description: 'Prepare for academic and professional success with formal writing and communication.',
    icon: '💼',
    difficulty: 'expert',
    track: 'english',
    order: 9,
    estimatedMinutes: 70,
    requiredClassId: 'eng-8',
    lessons: [
      { id: 'eng-9-1', title: 'Formal vs Informal', description: 'Register and tone', estimatedMinutes: 12, order: 1 },
      { id: 'eng-9-2', title: 'Email Writing', description: 'Professional correspondence', estimatedMinutes: 14, order: 2 },
      { id: 'eng-9-3', title: 'Essay Structure', description: 'Introduction, body, conclusion', estimatedMinutes: 15, order: 3 },
      { id: 'eng-9-4', title: 'Argumentation', description: 'Building persuasive arguments', estimatedMinutes: 14, order: 4 },
      { id: 'eng-9-5', title: 'Presentation Skills', description: 'Speaking confidently', estimatedMinutes: 15, order: 5 },
    ],
  },
  {
    id: 'eng-10',
    name: 'Master Communicator',
    description: 'The ultimate challenge! Prove your mastery across all English skills with advanced exercises.',
    icon: '🏆',
    difficulty: 'expert',
    track: 'english',
    order: 10,
    estimatedMinutes: 75,
    requiredClassId: 'eng-9',
    lessons: [
      { id: 'eng-10-1', title: 'Idiomatic Expressions', description: 'Speaking like a native', estimatedMinutes: 15, order: 1 },
      { id: 'eng-10-2', title: 'Advanced Vocabulary', description: 'Sophisticated word choices', estimatedMinutes: 15, order: 2 },
      { id: 'eng-10-3', title: 'Complex Sentences', description: 'Multi-clause mastery', estimatedMinutes: 15, order: 3 },
      { id: 'eng-10-4', title: 'Style & Voice', description: 'Developing your unique style', estimatedMinutes: 15, order: 4 },
      { id: 'eng-10-5', title: 'Final Challenge', description: 'Comprehensive mastery test', estimatedMinutes: 15, order: 5 },
    ],
  },
];

// ============================================
// COMPUTER SCIENCE CLASSES (10 total)
// ============================================

export const csClasses: ClassData[] = [
  {
    id: 'cs-1',
    name: 'Introduction to Programming',
    description: 'Start your coding journey! Learn what programming is and write your first lines of code.',
    icon: '🚀',
    difficulty: 'beginner',
    track: 'cs',
    order: 1,
    estimatedMinutes: 45,
    requiredClassId: null,
    lessons: [
      { id: 'cs-1-1', title: 'What is Programming?', description: 'Understanding code and computers', estimatedMinutes: 8, order: 1 },
      { id: 'cs-1-2', title: 'Setting Up Your Environment', description: 'Tools for coding', estimatedMinutes: 10, order: 2 },
      { id: 'cs-1-3', title: 'Your First Program', description: 'Hello, World!', estimatedMinutes: 9, order: 3 },
      { id: 'cs-1-4', title: 'Comments & Documentation', description: 'Explaining your code', estimatedMinutes: 8, order: 4 },
      { id: 'cs-1-5', title: 'Debugging Basics', description: 'Finding and fixing errors', estimatedMinutes: 10, order: 5 },
    ],
  },
  {
    id: 'cs-2',
    name: 'Variables & Data Types',
    description: 'Learn to store and manipulate data using variables, strings, numbers, and booleans.',
    icon: '📦',
    difficulty: 'beginner',
    track: 'cs',
    order: 2,
    estimatedMinutes: 50,
    requiredClassId: 'cs-1',
    lessons: [
      { id: 'cs-2-1', title: 'What are Variables?', description: 'Storing data in memory', estimatedMinutes: 10, order: 1 },
      { id: 'cs-2-2', title: 'Numbers & Math', description: 'Integers, floats, and operations', estimatedMinutes: 10, order: 2 },
      { id: 'cs-2-3', title: 'Strings & Text', description: 'Working with text data', estimatedMinutes: 10, order: 3 },
      { id: 'cs-2-4', title: 'Booleans & Logic', description: 'True, false, and conditions', estimatedMinutes: 10, order: 4 },
      { id: 'cs-2-5', title: 'Type Conversion', description: 'Converting between types', estimatedMinutes: 10, order: 5 },
    ],
  },
  {
    id: 'cs-3',
    name: 'Conditionals & Logic',
    description: 'Make decisions in your code with if statements, comparisons, and logical operators.',
    icon: '🔀',
    difficulty: 'beginner',
    track: 'cs',
    order: 3,
    estimatedMinutes: 55,
    requiredClassId: 'cs-2',
    lessons: [
      { id: 'cs-3-1', title: 'If Statements', description: 'Making decisions', estimatedMinutes: 10, order: 1 },
      { id: 'cs-3-2', title: 'Else & Else If', description: 'Multiple branches', estimatedMinutes: 11, order: 2 },
      { id: 'cs-3-3', title: 'Comparison Operators', description: '>, <, ==, !=', estimatedMinutes: 11, order: 3 },
      { id: 'cs-3-4', title: 'Logical Operators', description: 'AND, OR, NOT', estimatedMinutes: 11, order: 4 },
      { id: 'cs-3-5', title: 'Switch Statements', description: 'Multiple choice logic', estimatedMinutes: 12, order: 5 },
    ],
  },
  {
    id: 'cs-4',
    name: 'Loops & Iteration',
    description: 'Automate repetitive tasks with for loops, while loops, and iteration patterns.',
    icon: '🔄',
    difficulty: 'intermediate',
    track: 'cs',
    order: 4,
    estimatedMinutes: 55,
    requiredClassId: 'cs-3',
    lessons: [
      { id: 'cs-4-1', title: 'For Loops', description: 'Counting iterations', estimatedMinutes: 11, order: 1 },
      { id: 'cs-4-2', title: 'While Loops', description: 'Condition-based loops', estimatedMinutes: 11, order: 2 },
      { id: 'cs-4-3', title: 'Loop Control', description: 'Break and continue', estimatedMinutes: 11, order: 3 },
      { id: 'cs-4-4', title: 'Nested Loops', description: 'Loops inside loops', estimatedMinutes: 11, order: 4 },
      { id: 'cs-4-5', title: 'Loop Patterns', description: 'Common loop techniques', estimatedMinutes: 11, order: 5 },
    ],
  },
  {
    id: 'cs-5',
    name: 'Functions & Methods',
    description: 'Organize your code into reusable blocks with functions, parameters, and return values.',
    icon: '⚡',
    difficulty: 'intermediate',
    track: 'cs',
    order: 5,
    estimatedMinutes: 60,
    requiredClassId: 'cs-4',
    lessons: [
      { id: 'cs-5-1', title: 'Defining Functions', description: 'Creating reusable code', estimatedMinutes: 12, order: 1 },
      { id: 'cs-5-2', title: 'Parameters & Arguments', description: 'Passing data to functions', estimatedMinutes: 12, order: 2 },
      { id: 'cs-5-3', title: 'Return Values', description: 'Getting results back', estimatedMinutes: 12, order: 3 },
      { id: 'cs-5-4', title: 'Scope & Variables', description: 'Local vs global', estimatedMinutes: 12, order: 4 },
      { id: 'cs-5-5', title: 'Arrow Functions', description: 'Modern function syntax', estimatedMinutes: 12, order: 5 },
    ],
  },
  {
    id: 'cs-6',
    name: 'Arrays & Lists',
    description: 'Store and manipulate collections of data with arrays and powerful array methods.',
    icon: '📋',
    difficulty: 'intermediate',
    track: 'cs',
    order: 6,
    estimatedMinutes: 60,
    requiredClassId: 'cs-5',
    lessons: [
      { id: 'cs-6-1', title: 'Creating Arrays', description: 'Lists of data', estimatedMinutes: 12, order: 1 },
      { id: 'cs-6-2', title: 'Accessing Elements', description: 'Indexes and retrieval', estimatedMinutes: 12, order: 2 },
      { id: 'cs-6-3', title: 'Array Methods', description: 'Push, pop, slice, splice', estimatedMinutes: 12, order: 3 },
      { id: 'cs-6-4', title: 'Iterating Arrays', description: 'forEach, map, filter', estimatedMinutes: 12, order: 4 },
      { id: 'cs-6-5', title: 'Multidimensional Arrays', description: 'Arrays of arrays', estimatedMinutes: 12, order: 5 },
    ],
  },
  {
    id: 'cs-7',
    name: 'Objects & Classes',
    description: 'Model real-world entities with objects, properties, methods, and class-based design.',
    icon: '🏗️',
    difficulty: 'advanced',
    track: 'cs',
    order: 7,
    estimatedMinutes: 65,
    requiredClassId: 'cs-6',
    lessons: [
      { id: 'cs-7-1', title: 'Object Basics', description: 'Key-value pairs', estimatedMinutes: 13, order: 1 },
      { id: 'cs-7-2', title: 'Object Methods', description: 'Functions in objects', estimatedMinutes: 13, order: 2 },
      { id: 'cs-7-3', title: 'Classes & Constructors', description: 'Blueprints for objects', estimatedMinutes: 13, order: 3 },
      { id: 'cs-7-4', title: 'Inheritance', description: 'Extending classes', estimatedMinutes: 13, order: 4 },
      { id: 'cs-7-5', title: 'This Keyword', description: 'Context in objects', estimatedMinutes: 13, order: 5 },
    ],
  },
  {
    id: 'cs-8',
    name: 'File Handling & APIs',
    description: 'Connect your programs to the outside world with file I/O and web API interactions.',
    icon: '🌐',
    difficulty: 'advanced',
    track: 'cs',
    order: 8,
    estimatedMinutes: 65,
    requiredClassId: 'cs-7',
    lessons: [
      { id: 'cs-8-1', title: 'JSON Format', description: 'Data interchange format', estimatedMinutes: 12, order: 1 },
      { id: 'cs-8-2', title: 'Reading Files', description: 'Loading data from files', estimatedMinutes: 13, order: 2 },
      { id: 'cs-8-3', title: 'Writing Files', description: 'Saving data to files', estimatedMinutes: 13, order: 3 },
      { id: 'cs-8-4', title: 'Fetch & APIs', description: 'Getting data from the web', estimatedMinutes: 14, order: 4 },
      { id: 'cs-8-5', title: 'Async/Await', description: 'Handling asynchronous code', estimatedMinutes: 13, order: 5 },
    ],
  },
  {
    id: 'cs-9',
    name: 'Algorithms & Problem Solving',
    description: 'Think like a programmer! Learn algorithmic thinking, sorting, and searching techniques.',
    icon: '🧩',
    difficulty: 'expert',
    track: 'cs',
    order: 9,
    estimatedMinutes: 70,
    requiredClassId: 'cs-8',
    lessons: [
      { id: 'cs-9-1', title: 'What are Algorithms?', description: 'Step-by-step problem solving', estimatedMinutes: 13, order: 1 },
      { id: 'cs-9-2', title: 'Searching Algorithms', description: 'Linear and binary search', estimatedMinutes: 14, order: 2 },
      { id: 'cs-9-3', title: 'Sorting Algorithms', description: 'Bubble, selection, insertion', estimatedMinutes: 15, order: 3 },
      { id: 'cs-9-4', title: 'Recursion', description: 'Functions calling themselves', estimatedMinutes: 14, order: 4 },
      { id: 'cs-9-5', title: 'Big O Notation', description: 'Measuring efficiency', estimatedMinutes: 14, order: 5 },
    ],
  },
  {
    id: 'cs-10',
    name: 'Final Project Challenge',
    description: 'Put it all together! Build a complete project using everything you\'ve learned.',
    icon: '🏆',
    difficulty: 'expert',
    track: 'cs',
    order: 10,
    estimatedMinutes: 90,
    requiredClassId: 'cs-9',
    lessons: [
      { id: 'cs-10-1', title: 'Project Planning', description: 'Designing your application', estimatedMinutes: 15, order: 1 },
      { id: 'cs-10-2', title: 'Building the Core', description: 'Main functionality', estimatedMinutes: 20, order: 2 },
      { id: 'cs-10-3', title: 'Adding Features', description: 'Expanding capabilities', estimatedMinutes: 20, order: 3 },
      { id: 'cs-10-4', title: 'Testing & Debugging', description: 'Making it bulletproof', estimatedMinutes: 15, order: 4 },
      { id: 'cs-10-5', title: 'Final Presentation', description: 'Showcase your work', estimatedMinutes: 20, order: 5 },
    ],
  },
];

// Helper function to get classes by track
export function getClassesByTrack(track: Track): ClassData[] {
  return track === 'english' ? englishClasses : csClasses;
}

// Helper function to get a specific class by ID
export function getClassById(id: string): ClassData | undefined {
  return [...englishClasses, ...csClasses].find(c => c.id === id);
}

// Helper to calculate star rating from percentage
export function calculateStars(percentage: number): 0 | 1 | 2 | 3 {
  if (percentage >= 95) return 3;
  if (percentage >= 80) return 2;
  if (percentage >= 60) return 1;
  return 0;
}

// Star thresholds for display
export const starThresholds = {
  one: { min: 60, max: 79, label: 'Pass' },
  two: { min: 80, max: 94, label: 'Good' },
  three: { min: 95, max: 100, label: 'Perfect' },
};
