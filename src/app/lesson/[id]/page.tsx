'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Check, X } from 'lucide-react';

// Placeholder lesson data - will be replaced with Convex queries later
const PLACEHOLDER_LESSONS = {
  '1': {
    id: '1',
    title: 'Introduction to Grammar Basics',
    description: 'Learn the fundamental building blocks of English grammar',
    track: 'english',
    level: 1,
    xpReward: 50,
    content: `
# Welcome to Grammar Basics!

In this lesson, you'll learn about the core elements of English grammar that form the foundation of effective communication.

## What You'll Learn

- **Parts of Speech**: Understanding nouns, verbs, adjectives, and more
- **Sentence Structure**: How to construct clear, grammatically correct sentences  
- **Common Mistakes**: Learn to identify and avoid typical grammar errors

## Why Grammar Matters

Good grammar helps you:
- Communicate clearly and effectively
- Write with confidence
- Be understood by others
- Express complex ideas precisely

Let's get started with some exercises to test your understanding!
    `,
    exercises: [
      {
        id: 'ex1',
        type: 'fill-in-blank' as const,
        question: 'A ___ is a person, place, or thing.',
        answer: 'noun',
        alternatives: ['Noun', 'NOUN'],
        hint: 'This part of speech names things'
      },
      {
        id: 'ex2',
        type: 'multiple-choice' as const,
        question: 'Which of these is a verb?',
        options: ['Happy', 'Running', 'Blue', 'Table'],
        answer: 'Running',
        explanation: 'A verb is an action word. "Running" describes an action.'
      },
      {
        id: 'ex3',
        type: 'fill-in-blank' as const,
        question: 'She ___ to the store yesterday.',
        answer: 'went',
        alternatives: ['Went', 'WENT'],
        hint: 'Past tense of "go"'
      },
      {
        id: 'ex4',
        type: 'multiple-choice' as const,
        question: 'What is an adjective?',
        options: [
          'A word that describes a noun',
          'A word that shows action',
          'A word that connects sentences',
          'A word that replaces a noun'
        ],
        answer: 'A word that describes a noun',
        explanation: 'Adjectives modify or describe nouns (e.g., "the red car").'
      }
    ]
  },
  '2': {
    id: '2',
    title: 'Sentence Structure',
    description: 'Master the art of building well-formed sentences',
    track: 'english',
    level: 1,
    xpReward: 60,
    content: `
# Understanding Sentence Structure

Every sentence in English follows certain patterns. Let's explore how to build strong, clear sentences.

## The Basic Sentence

A complete sentence needs:
1. A **subject** (who or what the sentence is about)
2. A **predicate** (what the subject does or is)

Example: **The cat** (subject) **sleeps** (predicate).

## Sentence Types

- **Simple**: One independent clause
- **Compound**: Two independent clauses joined
- **Complex**: Independent + dependent clause

Practice building your own sentences below!
    `,
    exercises: [
      {
        id: 'ex1',
        type: 'multiple-choice' as const,
        question: 'Which is a complete sentence?',
        options: [
          'Running down the street',
          'The dog barked loudly',
          'Because it was raining',
          'After the game'
        ],
        answer: 'The dog barked loudly',
        explanation: 'This has both a subject (dog) and a verb (barked).'
      },
      {
        id: 'ex2',
        type: 'fill-in-blank' as const,
        question: 'The subject of a sentence is ___ or what the sentence is about.',
        answer: 'who',
        alternatives: ['Who', 'WHO'],
        hint: 'Refers to a person'
      }
    ]
  }
};

type ExerciseType = 'fill-in-blank' | 'multiple-choice' | 'matching';

interface Exercise {
  id: string;
  type: ExerciseType;
  question: string;
  answer: string;
  alternatives?: string[];
  options?: string[];
  explanation?: string;
  hint?: string;
}

interface Lesson {
  id: string;
  title: string;
  description: string;
  track: string;
  level: number;
  xpReward: number;
  content: string;
  exercises: Exercise[];
}

export default function LessonPage() {
  const params = useParams();
  const router = useRouter();
  const lessonId = params.id as string;

  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [showFeedback, setShowFeedback] = useState<Record<string, boolean>>({});
  const [lessonCompleted, setLessonCompleted] = useState(false);

  const lesson: Lesson | undefined = PLACEHOLDER_LESSONS[lessonId as keyof typeof PLACEHOLDER_LESSONS];

  if (!lesson) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4">
        <h1 className="text-2xl font-bold text-foreground mb-4">Lesson not found</h1>
        <Link
          href="/learn"
          className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 transition-colors"
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Link>
      </div>
    );
  }

  const checkAnswer = (exerciseId: string, exercise: Exercise) => {
    const userAnswer = userAnswers[exerciseId]?.trim();
    if (!userAnswer) return false;

    if (exercise.type === 'fill-in-blank') {
      const correctAnswers = [exercise.answer, ...(exercise.alternatives || [])];
      return correctAnswers.some(ans => 
        ans.toLowerCase() === userAnswer.toLowerCase()
      );
    }

    return userAnswer === exercise.answer;
  };

  const handleSubmitExercise = (exerciseId: string) => {
    setShowFeedback({ ...showFeedback, [exerciseId]: true });
  };

  const handleNextExercise = () => {
    if (currentExerciseIndex < lesson.exercises.length - 1) {
      setCurrentExerciseIndex(currentExerciseIndex + 1);
    }
  };

  const handlePreviousExercise = () => {
    if (currentExerciseIndex > 0) {
      setCurrentExerciseIndex(currentExerciseIndex - 1);
    }
  };

  const handleCompleteLesson = () => {
    // TODO: Award XP and update Convex
    setLessonCompleted(true);
  };

  const currentExercise = lesson.exercises[currentExerciseIndex];
  const isCurrentAnswered = showFeedback[currentExercise?.id];
  const isCurrentCorrect = currentExercise && checkAnswer(currentExercise.id, currentExercise);
  const allExercisesCompleted = lesson.exercises.every(ex => showFeedback[ex.id] && checkAnswer(ex.id, ex));

  if (lessonCompleted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-br from-green-50 to-emerald-100 px-4">
        <div className="bg-card rounded-2xl shadow-xl p-8 max-w-md w-full text-center border border-border">
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Lesson Complete!</h1>
          <p className="text-muted-foreground mb-6">You earned {lesson.xpReward} XP</p>
          
          <div className="flex flex-col gap-3">
            <Link
              href="/learn"
              className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 transition-colors"
            >
              Back to Dashboard
            </Link>
            <button
              onClick={() => router.push(`/lesson/${parseInt(lessonId) + 1}`)}
              className="inline-flex items-center justify-center rounded-lg border-2 border-border px-6 py-3 font-semibold text-foreground hover:bg-muted transition-colors"
            >
              Next Lesson
              <ChevronRight className="w-4 h-4 ml-2" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur-sm">
        <div className="mx-auto max-w-4xl px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link 
              href="/learn" 
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </Link>
            <div>
              <h2 className="text-lg font-bold text-foreground">{lesson.title}</h2>
              <p className="text-sm text-muted-foreground">Level {lesson.level} • {lesson.xpReward} XP</p>
            </div>
          </div>
          <button
            onClick={() => router.push('/learn')}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-4xl px-4 py-8 space-y-8">
        {/* Lesson Content */}
        <div className="bg-card rounded-xl border border-border p-8 shadow-sm">
          <div className="prose prose-slate max-w-none">
            {lesson.content.split('\n').map((line, idx) => {
              if (line.startsWith('# ')) {
                return <h1 key={idx} className="text-3xl font-bold text-foreground mb-4">{line.slice(2)}</h1>;
              } else if (line.startsWith('## ')) {
                return <h2 key={idx} className="text-2xl font-bold text-foreground mt-6 mb-3">{line.slice(3)}</h2>;
              } else if (line.startsWith('- **')) {
                const match = line.match(/- \*\*(.+?)\*\*: (.+)/);
                if (match) {
                  return <li key={idx} className="ml-6 mb-2"><strong className="text-foreground">{match[1]}</strong>: {match[2]}</li>;
                }
              } else if (line.startsWith('- ')) {
                return <li key={idx} className="ml-6 mb-1 text-card-foreground">{line.slice(2)}</li>;
              } else if (line.trim()) {
                return <p key={idx} className="text-card-foreground mb-3">{line}</p>;
              }
              return null;
            })}
          </div>
        </div>

        {/* Exercises Section */}
        {lesson.exercises.length > 0 && (
          <div className="bg-card rounded-xl border border-border p-8 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-foreground">Practice Exercises</h2>
              <span className="text-sm text-muted-foreground">
                {currentExerciseIndex + 1} of {lesson.exercises.length}
              </span>
            </div>

            {/* Current Exercise */}
            {currentExercise && (
              <div className="space-y-6">
                <div>
                  <p className="text-lg font-semibold text-foreground mb-4">
                    {currentExercise.question}
                  </p>

                  {/* Fill-in-the-Blank */}
                  {currentExercise.type === 'fill-in-blank' && (
                    <div className="space-y-3">
                      <input
                        type="text"
                        value={userAnswers[currentExercise.id] || ''}
                        onChange={(e) => setUserAnswers({ ...userAnswers, [currentExercise.id]: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border-2 border-border focus:border-blue-500 focus:outline-none text-foreground"
                        placeholder="Type your answer..."
                        disabled={isCurrentAnswered}
                      />
                      {currentExercise.hint && !isCurrentAnswered && (
                        <p className="text-sm text-muted-foreground">💡 Hint: {currentExercise.hint}</p>
                      )}
                    </div>
                  )}

                  {/* Multiple Choice */}
                  {currentExercise.type === 'multiple-choice' && currentExercise.options && (
                    <div className="space-y-3">
                      {currentExercise.options.map((option, idx) => (
                        <button
                          key={idx}
                          onClick={() => setUserAnswers({ ...userAnswers, [currentExercise.id]: option })}
                          disabled={isCurrentAnswered}
                          className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-colors ${
                            userAnswers[currentExercise.id] === option
                              ? 'border-blue-500 bg-blue-50'
                              : 'border-border hover:bg-muted'
                          } ${isCurrentAnswered ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}`}
                        >
                          <span className="font-medium text-foreground">{option}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Feedback */}
                {isCurrentAnswered && (
                  <div className={`p-4 rounded-lg border-2 ${
                    isCurrentCorrect 
                      ? 'bg-green-50 border-green-200' 
                      : 'bg-red-50 border-red-200'
                  }`}>
                    <div className="flex items-center gap-2 mb-2">
                      {isCurrentCorrect ? (
                        <>
                          <Check className="w-5 h-5 text-green-600" />
                          <span className="font-semibold text-green-900">Correct!</span>
                        </>
                      ) : (
                        <>
                          <X className="w-5 h-5 text-red-600" />
                          <span className="font-semibold text-red-900">Not quite right</span>
                        </>
                      )}
                    </div>
                    {currentExercise.explanation && (
                      <p className="text-sm text-slate-700">{currentExercise.explanation}</p>
                    )}
                    {!isCurrentCorrect && (
                      <p className="text-sm text-slate-700 mt-2">
                        <strong>Correct answer:</strong> {currentExercise.answer}
                      </p>
                    )}
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex items-center justify-between pt-4">
                  <button
                    onClick={handlePreviousExercise}
                    disabled={currentExerciseIndex === 0}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-foreground hover:bg-muted transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Previous
                  </button>

                  {!isCurrentAnswered ? (
                    <button
                      onClick={() => handleSubmitExercise(currentExercise.id)}
                      disabled={!userAnswers[currentExercise.id]}
                      className="px-6 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      Check Answer
                    </button>
                  ) : currentExerciseIndex < lesson.exercises.length - 1 ? (
                    <button
                      onClick={handleNextExercise}
                      className="inline-flex items-center gap-2 px-6 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors"
                    >
                      Next
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  ) : allExercisesCompleted ? (
                    <button
                      onClick={handleCompleteLesson}
                      className="inline-flex items-center gap-2 px-6 py-2 rounded-lg bg-green-600 text-white font-semibold hover:bg-green-700 transition-colors"
                    >
                      Complete Lesson
                      <Check className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      disabled
                      className="px-6 py-2 rounded-lg bg-gray-400 text-white font-semibold cursor-not-allowed opacity-60"
                    >
                      Complete all exercises
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
