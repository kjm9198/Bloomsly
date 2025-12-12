/**
 * Exercise type configurations and templates
 */

import { ExerciseType, DifficultyLevel } from "@/types";

export const EXERCISE_TYPE_CONFIG = {
  [ExerciseType.MULTIPLE_CHOICE]: {
    name: "Multiple Choice",
    icon: "radio",
    description: "Select the correct answer from multiple options",
    estimatedDuration: 30,
  },
  [ExerciseType.FILL_BLANK]: {
    name: "Fill in the Blank",
    icon: "type",
    description: "Complete the sentence with the correct word",
    estimatedDuration: 20,
  },
  [ExerciseType.MATCHING]: {
    name: "Matching",
    icon: "link",
    description: "Match related items together",
    estimatedDuration: 45,
  },
  [ExerciseType.ESSAY]: {
    name: "Essay",
    icon: "pen",
    description: "Write a short essay or explanation",
    estimatedDuration: 120,
  },
  [ExerciseType.CODE_CHALLENGE]: {
    name: "Code Challenge",
    icon: "code",
    description: "Write code to solve a problem",
    estimatedDuration: 180,
  },
  [ExerciseType.DIALOGUE]: {
    name: "Dialogue Practice",
    icon: "message-circle",
    description: "Practice conversation exchanges",
    estimatedDuration: 60,
  },
};

export const DIFFICULTY_CONFIG = {
  [DifficultyLevel.BEGINNER]: {
    label: "Beginner",
    color: "emerald",
    textColor: "emerald-600",
    bgColor: "emerald-50",
    value: 1,
  },
  [DifficultyLevel.INTERMEDIATE]: {
    label: "Intermediate",
    color: "blue",
    textColor: "blue-600",
    bgColor: "blue-50",
    value: 2,
  },
  [DifficultyLevel.ADVANCED]: {
    label: "Advanced",
    color: "orange",
    textColor: "orange-600",
    bgColor: "orange-50",
    value: 3,
  },
  [DifficultyLevel.EXPERT]: {
    label: "Expert",
    color: "red",
    textColor: "red-600",
    bgColor: "red-50",
    value: 4,
  },
};

/**
 * ENGLISH TRACK - Level structure configuration
 * Each level contains multiple lessons
 */
export const ENGLISH_LEVELS_CONFIG = [
  {
    id: "english-level-1",
    title: "Getting Started",
    description: "Foundation English basics",
    difficulty: DifficultyLevel.BEGINNER,
    position: 0,
    color: "blue",
    rewardXP: 100,
  },
  {
    id: "english-level-2",
    title: "Grammar Essentials",
    description: "Parts of speech and basic sentence structure",
    difficulty: DifficultyLevel.BEGINNER,
    position: 1,
    color: "blue",
    rewardXP: 150,
  },
  {
    id: "english-level-3",
    title: "Vocabulary Building",
    description: "Expand your English vocabulary",
    difficulty: DifficultyLevel.INTERMEDIATE,
    position: 2,
    color: "purple",
    rewardXP: 200,
  },
  {
    id: "english-level-4",
    title: "Reading Comprehension",
    description: "Understand and analyze texts",
    difficulty: DifficultyLevel.INTERMEDIATE,
    position: 3,
    color: "purple",
    rewardXP: 250,
  },
  {
    id: "english-level-5",
    title: "Writing Skills",
    description: "Develop your writing ability",
    difficulty: DifficultyLevel.INTERMEDIATE,
    position: 4,
    color: "purple",
    rewardXP: 250,
  },
  {
    id: "english-level-6",
    title: "Conversation Practice",
    description: "Master spoken English",
    difficulty: DifficultyLevel.ADVANCED,
    position: 5,
    color: "pink",
    rewardXP: 300,
  },
  {
    id: "english-level-7",
    title: "Advanced Grammar",
    description: "Complex sentence structures and idioms",
    difficulty: DifficultyLevel.ADVANCED,
    position: 6,
    color: "pink",
    rewardXP: 300,
  },
  {
    id: "english-level-8",
    title: "Academic English",
    description: "Professional and academic writing",
    difficulty: DifficultyLevel.EXPERT,
    position: 7,
    color: "red",
    rewardXP: 500,
  },
];

/**
 * COMPUTER SCIENCE TRACK - Level structure configuration
 */
export const CS_LEVELS_CONFIG = [
  {
    id: "cs-level-1",
    title: "Getting Started",
    description: "Introduction to Computer Science",
    difficulty: DifficultyLevel.BEGINNER,
    position: 0,
    color: "emerald",
    rewardXP: 100,
  },
  {
    id: "cs-level-2",
    title: "Variables & Data Types",
    description: "Master variables, types, and assignments",
    difficulty: DifficultyLevel.BEGINNER,
    position: 1,
    color: "emerald",
    rewardXP: 150,
  },
  {
    id: "cs-level-3",
    title: "Control Flow",
    description: "If statements, loops, and decision making",
    difficulty: DifficultyLevel.INTERMEDIATE,
    position: 2,
    color: "cyan",
    rewardXP: 200,
  },
  {
    id: "cs-level-4",
    title: "Functions & Methods",
    description: "Write reusable code with functions",
    difficulty: DifficultyLevel.INTERMEDIATE,
    position: 3,
    color: "cyan",
    rewardXP: 250,
  },
  {
    id: "cs-level-5",
    title: "Data Structures",
    description: "Arrays, objects, and collections",
    difficulty: DifficultyLevel.INTERMEDIATE,
    position: 4,
    color: "cyan",
    rewardXP: 250,
  },
  {
    id: "cs-level-6",
    title: "Advanced Concepts",
    description: "OOP, async programming, and design patterns",
    difficulty: DifficultyLevel.ADVANCED,
    position: 5,
    color: "orange",
    rewardXP: 300,
  },
  {
    id: "cs-level-7",
    title: "Web Development",
    description: "Build web applications with modern frameworks",
    difficulty: DifficultyLevel.ADVANCED,
    position: 6,
    color: "orange",
    rewardXP: 300,
  },
  {
    id: "cs-level-8",
    title: "Real-World Projects",
    description: "Complex projects and professional scenarios",
    difficulty: DifficultyLevel.EXPERT,
    position: 7,
    color: "red",
    rewardXP: 500,
  },
];

/**
 * Sample lessons for ENGLISH track
 */
export const ENGLISH_LESSONS_CONFIG = {
  "english-level-1": [
    {
      id: "english-lesson-1-1",
      title: "Greetings & Introductions",
      description: "Learn how to greet and introduce yourself",
      topic: "Introduction",
      difficulty: DifficultyLevel.BEGINNER,
      estimatedDuration: 300,
      order: 1,
    },
    {
      id: "english-lesson-1-2",
      title: "Basic Vocabulary",
      description: "Master essential everyday words",
      topic: "Vocabulary",
      difficulty: DifficultyLevel.BEGINNER,
      estimatedDuration: 600,
      order: 2,
    },
  ],
  "english-level-2": [
    {
      id: "english-lesson-2-1",
      title: "Nouns and Pronouns",
      description: "Understanding parts of speech",
      topic: "Grammar",
      difficulty: DifficultyLevel.BEGINNER,
      estimatedDuration: 420,
      order: 1,
    },
    {
      id: "english-lesson-2-2",
      title: "Verbs and Tenses",
      description: "Present, past, and future tenses",
      topic: "Grammar",
      difficulty: DifficultyLevel.BEGINNER,
      estimatedDuration: 480,
      order: 2,
    },
  ],
  "english-level-3": [
    {
      id: "english-lesson-3-1",
      title: "Common Phrases",
      description: "Learn useful everyday phrases",
      topic: "Vocabulary",
      difficulty: DifficultyLevel.INTERMEDIATE,
      estimatedDuration: 420,
      order: 1,
    },
    {
      id: "english-lesson-3-2",
      title: "Word Families",
      description: "Related words and word patterns",
      topic: "Vocabulary",
      difficulty: DifficultyLevel.INTERMEDIATE,
      estimatedDuration: 480,
      order: 2,
    },
  ],
};

/**
 * Sample lessons for COMPUTER SCIENCE track
 */
export const CS_LESSONS_CONFIG = {
  "cs-level-1": [
    {
      id: "cs-lesson-1-1",
      title: "Hello World",
      description: "Write your first program",
      topic: "Introduction",
      difficulty: DifficultyLevel.BEGINNER,
      estimatedDuration: 300,
      order: 1,
    },
    {
      id: "cs-lesson-1-2",
      title: "Programming Basics",
      description: "Understand fundamental programming concepts",
      topic: "Fundamentals",
      difficulty: DifficultyLevel.BEGINNER,
      estimatedDuration: 600,
      order: 2,
    },
  ],
  "cs-level-2": [
    {
      id: "cs-lesson-2-1",
      title: "Variables and Assignment",
      description: "Understand how to store data in variables",
      topic: "Variables",
      difficulty: DifficultyLevel.BEGINNER,
      estimatedDuration: 420,
      order: 1,
    },
    {
      id: "cs-lesson-2-2",
      title: "Data Types Explained",
      description: "Strings, numbers, booleans, and more",
      topic: "Data Types",
      difficulty: DifficultyLevel.BEGINNER,
      estimatedDuration: 480,
      order: 2,
    },
  ],
  "cs-level-3": [
    {
      id: "cs-lesson-3-1",
      title: "If and Else Statements",
      description: "Make decisions in your code",
      topic: "Conditionals",
      difficulty: DifficultyLevel.INTERMEDIATE,
      estimatedDuration: 420,
      order: 1,
    },
    {
      id: "cs-lesson-3-2",
      title: "Loops and Iteration",
      description: "Repeat code with for and while loops",
      topic: "Loops",
      difficulty: DifficultyLevel.INTERMEDIATE,
      estimatedDuration: 480,
      order: 2,
    },
  ],
};

/**
 * Sample exercises per lesson type
 */
export const SAMPLE_EXERCISES = {
  multipleChoice: {
    type: ExerciseType.MULTIPLE_CHOICE,
    title: "Understanding Concepts",
    description: "Test your knowledge",
    estimatedDuration: 30,
  },
  fillBlank: {
    type: ExerciseType.FILL_BLANK,
    title: "Complete the Exercise",
    description: "Fill in the missing parts",
    estimatedDuration: 20,
  },
  codeChallenge: {
    type: ExerciseType.CODE_CHALLENGE,
    title: "Solve the Challenge",
    description: "Write code to solve a problem",
    estimatedDuration: 180,
  },
};

/**
 * Badges and achievements
 */
export const BADGES = {
  FIRST_LESSON: {
    id: "first-lesson",
    name: "Getting Started",
    description: "Complete your first lesson",
    icon: "🎯",
  },
  PERFECT_SCORE: {
    id: "perfect-score",
    name: "Perfect!",
    description: "Score 100% on a lesson",
    icon: "⭐",
  },
  STREAK_7: {
    id: "streak-7",
    name: "On Fire!",
    description: "Maintain a 7-day streak",
    icon: "🔥",
  },
  LEVEL_MASTER: {
    id: "level-master",
    name: "Level Master",
    description: "Complete all lessons in a level",
    icon: "👑",
  },
};
