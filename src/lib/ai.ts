/**
 * AI Helper Service using Google Gemini
 * Free tier with generous limits - no credit card required
 */

import { ExerciseType, DifficultyLevel, AIExerciseResponse } from "@/types";

/**
 * Google Gemini AI configuration
 * Get your free API key from: https://makersuite.google.com/app/apikey
 */
export const AI_CONFIG = {
  MODEL: "gemini-pro", // Free model with good capabilities
  TEMPERATURE: 0.7,
  MAX_TOKENS: 1024,
};

/**
 * System prompt template for AI tutor assistance
 */
export const SYSTEM_PROMPT = `You are an expert English and IT skills tutor for the LearnPath platform. Your role is to help students learn effectively by:

1. Answering questions about lessons clearly and concisely
2. Providing helpful hints without giving away complete answers
3. Explaining concepts in simple terms
4. Encouraging critical thinking
5. Being supportive and positive

Guidelines:
- Keep responses focused and educational
- Use simple, clear language
- Provide examples when helpful
- Encourage students to think through problems
- Be patient and supportive

When generating exercises, format your response as valid JSON following the specified schema.`;

/**
 * Generate a prompt for creating exercises on a specific topic
 */
export function generateExercisePrompt(
  topic: string,
  difficulty: DifficultyLevel,
  exerciseType: ExerciseType,
  count: number = 1
): string {
  const difficultyMap = {
    [DifficultyLevel.BEGINNER]: "beginner (simple, foundational concepts)",
    [DifficultyLevel.INTERMEDIATE]:
      "intermediate (builds on fundamentals, some complexity)",
    [DifficultyLevel.ADVANCED]:
      "advanced (complex scenarios, professional context)",
    [DifficultyLevel.EXPERT]: "expert (challenging, edge cases, optimization)",
  };

  const exerciseTypeMap = {
    [ExerciseType.MULTIPLE_CHOICE]:
      "multiple-choice questions with 4 options (A, B, C, D)",
    [ExerciseType.FILL_BLANK]:
      "fill-in-the-blank exercises where the learner completes sentences",
    [ExerciseType.MATCHING]: "matching exercises pairing concepts with definitions",
    [ExerciseType.ESSAY]:
      "essay prompts requiring explanations or analysis (100-200 words)",
    [ExerciseType.CODE_CHALLENGE]:
      "practical coding challenges with clear specifications",
    [ExerciseType.DIALOGUE]:
      "dialogue exercises for conversational English practice",
  };

  return `Generate ${count} ${exerciseTypeMap[exerciseType]} exercise(s) for the topic: "${topic}" at ${difficultyMap[difficulty]} level.

Each exercise should:
1. Test understanding of "${topic}"
2. Include IT/programming context where relevant
3. Have a clear correct answer or evaluation criteria
4. Provide 2-3 helpful hints

Return the exercises as a JSON array with this structure:
{
  "exercises": [
    {
      "type": "${exerciseType}",
      "title": "Exercise title",
      "description": "Brief description",
      "content": {
        "question": "The main question or prompt",
        "context": "Additional context if needed",
        "options": ["Option A", "Option B", "Option C", "Option D"],
        "correctAnswer": "The answer or evaluation criteria"
      },
      "hints": ["Hint 1", "Hint 2", "Hint 3"],
      "difficulty": "${difficulty}"
    }
  ]
}`;
}

/**
 * Generate a prompt for creating a full lesson plan
 */
export function generateLessonPlanPrompt(
  topic: string,
  difficulty: DifficultyLevel
): string {
  return `Create a comprehensive lesson plan for teaching "${topic}" at ${difficulty} level.

The lesson should include:
1. Learning objectives (3-5 key concepts)
2. Key vocabulary relevant to the topic
3. 5-7 exercise ideas (mix of types)
4. Real-world applications
5. Common mistakes to address

Format as JSON with sections for each component.`;
}

/**
 * Generate a prompt for vocabulary teaching
 */
export function generateVocabularyPrompt(
  topic: string,
  count: number = 10
): string {
  return `Generate ${count} IT-related vocabulary words for the topic "${topic}".

For each word, provide:
1. The term
2. Definition (simple and clear)
3. Example usage in a sentence
4. Related concept or synonym

Format as JSON array with objects containing: term, definition, example, relatedConcept`;
}

/**
 * Generate a prompt for code challenge creation
 */
export function generateCodeChallengePrompt(
  topic: string,
  difficulty: DifficultyLevel,
  language: string = "JavaScript"
): string {
  return `Create a ${language} coding challenge for "${topic}" at ${difficulty} level.

Requirements:
1. Clear problem statement
2. Input/output examples
3. Constraints and hints
4. Solution explanation
5. Common pitfalls to avoid

The challenge should be solvable in 15-30 minutes for the given difficulty level.

Format as JSON with fields: title, description, problem, examples, constraints, hints, solutionExplanation`;
}

/**
 * Parse AI response and validate exercise format
 */
export function parseExerciseResponse(
  response: string
): AIExerciseResponse[] {
  try {
    const parsed = JSON.parse(response);
    const exercises = Array.isArray(parsed) ? parsed : parsed.exercises || [];

    return exercises.map((ex: unknown) => {
      const exercise = ex as Record<string, unknown>;
      return {
        type: (exercise.type as ExerciseType) || ExerciseType.MULTIPLE_CHOICE,
        title: (exercise.title as string) || "Untitled Exercise",
        description:
          (exercise.description as string) || "No description provided",
        content: (exercise.content as Record<string, unknown>) || {},
        hints: (exercise.hints as string[]) || [],
        difficulty: (exercise.difficulty as DifficultyLevel) || DifficultyLevel.BEGINNER,
      };
    });
  } catch (error) {
    console.error("Failed to parse exercise response:", error);
    return [];
  }
}

/**
 * Generate exercises using Google Gemini AI
 * This function should be called from the API route, not directly from client
 */
export async function generateExercisesWithAI(
  prompt: string
): Promise<AIExerciseResponse[]> {
  try {
    // Note: This function is meant to be used server-side only
    // Call the /api/ai/generate endpoint from the client instead
    throw new Error("This function must be called server-side via API route");
  } catch (error) {
    console.error("AI exercise generation failed:", error);
    return [];
  }
}

/**
 * Helper to format exercise content for display
 */
export function formatExerciseContent(exercise: AIExerciseResponse): string {
  const { content } = exercise;
  let formatted = `${content.question || ""}`;

  if (content.context) {
    formatted = `Context: ${content.context}\n\n${formatted}`;
  }

  if (content.options && Array.isArray(content.options)) {
    formatted += "\n\n" + content.options.map((opt, i) => `${String.fromCharCode(65 + i)}) ${opt}`).join("\n");
  }

  return formatted;
}

/**
 * Validate exercise structure
 */
export function validateExercise(exercise: AIExerciseResponse): boolean {
  if (!exercise.type || !exercise.title || !exercise.content) {
    return false;
  }

  if (!exercise.content.question) {
    return false;
  }

  // Type-specific validation
  if (exercise.type === ExerciseType.MULTIPLE_CHOICE) {
    if (
      !Array.isArray(exercise.content.options) ||
      exercise.content.options.length < 2
    ) {
      return false;
    }
  }

  return true;
}

/**
 * Calculate exercise difficulty score based on content
 */
export function calculateDifficultyScore(content: Record<string, unknown>): DifficultyLevel {
  const text = JSON.stringify(content).length;
  const hasCodeSnippet = (content.codeSnippet as unknown) !== undefined;
  const optionsCount = Array.isArray(content.options)
    ? (content.options as unknown[]).length
    : 0;

  let score = 0;
  if (text > 500) score++;
  if (hasCodeSnippet) score++;
  if (optionsCount > 4) score++;

  switch (score) {
    case 0:
      return DifficultyLevel.BEGINNER;
    case 1:
      return DifficultyLevel.INTERMEDIATE;
    case 2:
      return DifficultyLevel.ADVANCED;
    default:
      return DifficultyLevel.EXPERT;
  }
}
