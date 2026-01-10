'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  ChevronLeft, 
  ChevronRight, 
  Check, 
  X, 
  Star, 
  BookOpen, 
  ArrowLeft, 
  PenTool, 
  FileQuestion,
  Zap,
  Code
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useQuery, useMutation } from 'convex/react';
import { api } from '../../../../convex/_generated/api';
import { useCurrentUser } from '@/hooks/use-current-user';
import { useI18n } from '@/providers/i18n-provider';
import { Id } from '../../../../convex/_generated/dataModel';
import { PythonChallenge } from '@/components/learning/python-challenge';
import { CodePlaygroundGame } from '@/components/learning/code-playground-game';
import { BlockPuzzleQuiz } from '@/components/learning/block-puzzle-quiz';

// ============================================
// Types
// ============================================

interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation?: string;
}

// ============================================
// Star thresholds
// ============================================

const STAR_THRESHOLDS = {
  ONE_STAR: 60,
  TWO_STARS: 80,
  THREE_STARS: 95
};

function calculateStars(score: number): number {
  if (score >= STAR_THRESHOLDS.THREE_STARS) return 3;
  if (score >= STAR_THRESHOLDS.TWO_STARS) return 2;
  if (score >= STAR_THRESHOLDS.ONE_STAR) return 1;
  return 0;
}

// ============================================
// Main Lesson Page
// ============================================

export default function LessonPage() {
  const params = useParams();
  const router = useRouter();
  const lessonId = params.id as string;
  const { user } = useCurrentUser();
  const { locale } = useI18n();

  // Fetch lesson from Convex
  const lesson = useQuery(
    api.functions.getLesson,
    { lessonId: lessonId as Id<"lessons">, language: locale }
  );

  // Fetch class for navigation
  const classData = useQuery(
    api.functions.getClass,
    lesson?.classId ? { classId: lesson.classId, language: locale } : 'skip'
  );

  // Fetch python challenge if lesson has one
  const pythonChallenge = useQuery(
    api.functions.getPythonChallenge,
    lesson?.challengeId ? { challengeId: lesson.challengeId, language: locale } : 'skip'
  );

  // State
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [showFeedback, setShowFeedback] = useState<Record<string, boolean>>({});
  const [showResults, setShowResults] = useState(false);
  const [startTime] = useState(() => Date.now());
  const [xpEarned, setXpEarned] = useState(0);
  const [score, setScore] = useState(0);

  // Convex mutations
  const completeLessonMutation = useMutation(api.functions.completeLesson);

  // Loading state
  if (!lesson) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#0D1B2A] px-4">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500" />
      </div>
    );
  }

  // Not found state
  if (lesson === null) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#0D1B2A] px-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Lesson not found</h1>
          <p className="text-slate-400 mb-6">This lesson doesn&apos;t exist or hasn&apos;t been created yet.</p>
          <Button asChild className="bg-blue-600 hover:bg-blue-700">
            <Link href="/classes">
              <ChevronLeft className="w-4 h-4 mr-2" />
              Back to Classes
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  // Use emerald theme for all lessons (single CS track)
  const questions = (lesson.questions || []) as QuizQuestion[];
  const currentQuestion = questions[currentQuestionIndex];

  // Handle answer selection
  const handleAnswerSelect = (questionId: string, answer: string) => {
    setUserAnswers({ ...userAnswers, [questionId]: answer });
  };

  // Check if answer is correct
  const isAnswerCorrect = (questionId: string) => {
    const question = questions.find(q => q.id === questionId);
    return question && userAnswers[questionId] === question.correctAnswer;
  };

  // Submit answer and show feedback
  const handleSubmitAnswer = (questionId: string) => {
    setShowFeedback({ ...showFeedback, [questionId]: true });
  };

  // Navigation
  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  // Complete lesson
  const handleCompleteLesson = async () => {
    const timeSpent = Math.floor((Date.now() - startTime) / 1000);
    
    // Calculate score
    let finalScore = 100;
    if (lesson.type === 'quiz' && questions.length > 0) {
      const correctCount = questions.filter(q => userAnswers[q.id] === q.correctAnswer).length;
      finalScore = Math.round((correctCount / questions.length) * 100);
    }

    setScore(finalScore);
    
    // Save to Convex
    if (user?._id) {
      try {
        const result = await completeLessonMutation({
          userId: user._id,
          lessonId: lesson._id,
          score: finalScore,
          timeSpentSeconds: timeSpent,
        });
        setXpEarned(result.xpEarned);
      } catch (error) {
        console.error('Failed to save progress:', error);
        setXpEarned(lesson.type === 'quiz' ? 100 : 50);
      }
    } else {
      setXpEarned(lesson.type === 'quiz' ? 100 : 50);
    }

    setShowResults(true);
  };

  // Results Screen
  if (showResults) {
    const stars = calculateStars(score);
    
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#0D1B2A] px-4">
        <div className="bg-slate-800/50 rounded-2xl shadow-xl p-8 max-w-md w-full text-center border border-slate-700">
          <div className={`w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6`}>
            <Check className="w-12 h-12 text-white" />
          </div>
          
          <h1 className="text-3xl font-bold text-white mb-2">
            {lesson.type === 'quiz' ? 'Quiz Complete!' : 'Lesson Complete!'}
          </h1>
          
          {lesson.type === 'quiz' && (
            <div className="mb-4">
              <p className="text-4xl font-bold text-white mb-2">{score}%</p>
              <div className="flex justify-center gap-1 mb-2">
                {[1, 2, 3].map((i) => (
                  <Star 
                    key={i} 
                    className={`w-8 h-8 ${i <= stars ? 'text-yellow-400 fill-yellow-400' : 'text-slate-600'}`} 
                  />
                ))}
              </div>
              <p className="text-slate-400">
                {score >= 95 ? 'Perfect!' : score >= 80 ? 'Great job!' : score >= 60 ? 'Good work!' : 'Keep practicing!'}
              </p>
            </div>
          )}
          
          <div className="bg-slate-700/50 rounded-xl p-4 mb-6">
            <div className="flex items-center justify-center gap-2">
              <Zap className="w-5 h-5 text-yellow-400" />
              <span className="text-lg font-semibold text-white">+{xpEarned} XP</span>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {classData && (
              <Button 
                onClick={() => router.push(`/classes/${classData._id}`)}
                className={`w-full bg-emerald-600 hover:bg-emerald-700`}
              >
                Back to Class
              </Button>
            )}
            <Button 
              variant="outline" 
              onClick={() => router.push('/classes')}
              className="w-full"
            >
              All Classes
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Theory Lesson View
  if (lesson.type === 'theory') {
    return (
      <div className="min-h-screen bg-[#0D1B2A]">
        {/* Header */}
        <div className="bg-slate-800/50 border-b border-slate-700">
          <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
            <Link 
              href={classData ? `/classes/${classData._id}` : '/classes'}
              className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </Link>
            <div className="flex items-center gap-2">
              <BookOpen className={`w-5 h-5 text-emerald-400`} />
              <span className="text-white font-medium">{lesson.title}</span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-3xl mx-auto px-6 py-8">
          <div className="bg-slate-800/50 rounded-2xl border border-slate-700 p-8">
            <h1 className="text-2xl font-bold text-white mb-6">{lesson.title}</h1>
            
            <div className="prose prose-invert max-w-none">
              {typeof lesson.content === 'string' ? (
                <div className="text-slate-300 whitespace-pre-wrap">{lesson.content}</div>
              ) : lesson.content && typeof lesson.content === 'object' && 'markdown' in lesson.content ? (
                <div className="text-slate-300 whitespace-pre-wrap">{(lesson.content as { markdown: string }).markdown}</div>
              ) : (
                <p className="text-slate-400">Lesson content coming soon...</p>
              )}
            </div>

            <Button
              onClick={handleCompleteLesson}
              className={`w-full mt-8 bg-emerald-600 hover:bg-emerald-700`}
            >
              Complete Lesson
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Quiz View
  if (lesson.type === 'quiz' && questions.length > 0) {
    const allAnswered = questions.every(q => userAnswers[q.id]);
    const currentAnswered = userAnswers[currentQuestion?.id];
    const currentFeedbackShown = showFeedback[currentQuestion?.id];
    const currentIsCorrect = currentAnswered && isAnswerCorrect(currentQuestion.id);

    return (
      <div className="min-h-screen bg-[#0D1B2A]">
        {/* Header */}
        <div className="bg-slate-800/50 border-b border-slate-700">
          <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
            <Link 
              href={classData ? `/classes/${classData._id}` : '/classes'}
              className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </Link>
            <div className="flex items-center gap-4">
              <span className="text-slate-400">
                Question {currentQuestionIndex + 1} of {questions.length}
              </span>
              <div className="flex items-center gap-2">
                <FileQuestion className={`w-5 h-5 text-emerald-400`} />
                <span className="text-white font-medium">{lesson.title}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="bg-slate-800/30 h-1">
          <div 
            className={`h-full transition-all duration-300 bg-emerald-500`}
            style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
          />
        </div>

        {/* Question */}
        <div className="w-full px-12 py-8">
          <div className="bg-slate-800/50 rounded-2xl border border-slate-700 p-8">
            <h2 className="text-xl font-semibold text-white mb-6">{currentQuestion.question}</h2>

            <div className="space-y-3">
              {currentQuestion.options.map((option: string, idx: number) => {
                const isSelected = userAnswers[currentQuestion.id] === option;
                const showCorrect = currentFeedbackShown && option === currentQuestion.correctAnswer;
                const showWrong = currentFeedbackShown && isSelected && option !== currentQuestion.correctAnswer;

                return (
                  <button
                    key={idx}
                    onClick={() => !currentFeedbackShown && handleAnswerSelect(currentQuestion.id, option)}
                    disabled={currentFeedbackShown}
                    className={`
                      w-full p-4 rounded-xl text-left transition-all
                      ${showCorrect 
                        ? 'bg-emerald-500/20 border-2 border-emerald-500 text-white' 
                        : showWrong
                        ? 'bg-red-500/20 border-2 border-red-500 text-white'
                        : isSelected
                        ? 'bg-emerald-500/20 border-2 border-emerald-500 text-white'
                        : 'bg-slate-700/50 border-2 border-slate-600 text-slate-300 hover:border-slate-500'
                      }
                    `}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-lg bg-slate-600/50 flex items-center justify-center text-sm font-medium">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{option}</span>
                      {showCorrect && <Check className="w-5 h-5 text-emerald-400 ml-auto" />}
                      {showWrong && <X className="w-5 h-5 text-red-400 ml-auto" />}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Feedback */}
            {currentFeedbackShown && (
              <div className={`mt-6 p-4 rounded-xl ${currentIsCorrect ? 'bg-emerald-500/20' : 'bg-red-500/20'}`}>
                <div className="flex items-center gap-2 mb-2">
                  {currentIsCorrect ? (
                    <>
                      <Check className="w-5 h-5 text-emerald-400" />
                      <span className="font-medium text-emerald-400">Correct!</span>
                    </>
                  ) : (
                    <>
                      <X className="w-5 h-5 text-red-400" />
                      <span className="font-medium text-red-400">Incorrect</span>
                    </>
                  )}
                </div>
                {currentQuestion.explanation && (
                  <p className="text-slate-300 text-sm">{currentQuestion.explanation}</p>
                )}
              </div>
            )}

            {/* Actions */}
            <div className="flex justify-between mt-8">
              <Button
                variant="outline"
                onClick={handlePreviousQuestion}
                disabled={currentQuestionIndex === 0}
              >
                <ChevronLeft className="w-4 h-4 mr-1" />
                Previous
              </Button>

              {!currentFeedbackShown && currentAnswered ? (
                <Button
                  onClick={() => handleSubmitAnswer(currentQuestion.id)}
                  className="bg-emerald-600 hover:bg-emerald-700"
                >
                  Check Answer
                </Button>
              ) : currentQuestionIndex < questions.length - 1 ? (
                <Button
                  onClick={handleNextQuestion}
                  disabled={!currentFeedbackShown}
                  className="bg-emerald-600 hover:bg-emerald-700"
                >
                  Next
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              ) : (
                <Button
                  onClick={handleCompleteLesson}
                  disabled={!allAnswered}
                  className="bg-emerald-600 hover:bg-emerald-700"
                >
                  Finish Quiz
                </Button>
              )}
            </div>
          </div>

          {/* Question Indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {questions.map((q: QuizQuestion, idx: number) => (
              <button
                key={q.id}
                onClick={() => setCurrentQuestionIndex(idx)}
                className={`
                  w-8 h-8 rounded-lg text-sm font-medium transition-all
                  ${idx === currentQuestionIndex 
                    ? `bg-emerald-500 text-white` 
                    : showFeedback[q.id]
                    ? isAnswerCorrect(q.id)
                      ? 'bg-emerald-500/30 text-emerald-400'
                      : 'bg-red-500/30 text-red-400'
                    : userAnswers[q.id]
                    ? 'bg-slate-600 text-white'
                    : 'bg-slate-700 text-slate-400'
                  }
                `}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Python Code Challenge View
  if ((lesson.type === 'code_along' || lesson.type === 'exercise' || lesson.type === 'project' || lesson.type === 'python_challenge') && pythonChallenge) {
    return (
      <div className="min-h-screen bg-[#0D1B2A]">
        {/* Header */}
        <div className="bg-slate-800/50 border-b border-slate-700">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            <Link 
              href={classData ? `/classes/${classData._id}` : '/classes'}
              className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </Link>
            <div className="flex items-center gap-2">
              <Code className="w-5 h-5 text-emerald-400" />
              <span className="text-white font-medium">{lesson.title}</span>
            </div>
          </div>
        </div>

        {/* Python Challenge */}
        <div className="w-full px-12 py-8">
          <PythonChallenge
            title={pythonChallenge.title}
            description={pythonChallenge.description}
            grid={pythonChallenge.grid}
            steps={pythonChallenge.steps.map(s => ({
              order: s.order,
              instruction: { en: s.instruction, vi: s.instruction, pl: s.instruction },
              expectedPattern: s.expectedPattern,
              hints: s.hints.map(h => ({ en: h, vi: h, pl: h })),
              starterCode: s.starterCode,
            }))}
            solution={pythonChallenge.solution}
            availableCommands={pythonChallenge.availableCommands}
            successConditions={pythonChallenge.successConditions}
            xpReward={pythonChallenge.xpReward}
            language={locale}
            onComplete={async (success: boolean) => {
              if (success && user?._id) {
                const timeSpent = Math.floor((Date.now() - startTime) / 1000);
                try {
                  const result = await completeLessonMutation({
                    userId: user._id,
                    lessonId: lesson._id,
                    score: 100,
                    timeSpentSeconds: timeSpent,
                  });
                  setXpEarned(result.xpEarned);
                  setScore(100);
                  setShowResults(true);
                } catch (error) {
                  console.error('Failed to save progress:', error);
                }
              }
            }}
          />
        </div>
      </div>
    );
  }

  // Block Puzzle Quiz View
  if (lesson.type === 'block_puzzle' && lesson.blockPuzzleQuestions && lesson.blockPuzzleQuestions.length > 0) {
    return (
      <div className="min-h-screen bg-[#0D1B2A]">
        {/* Header */}
        <div className="bg-slate-800/50 border-b border-slate-700">
          <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
            <Link 
              href={classData ? `/classes/${classData._id}` : '/classes'}
              className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </Link>
            <div className="flex items-center gap-2">
              <Code className="w-5 h-5 text-emerald-400" />
              <span className="text-white font-medium">{lesson.title}</span>
            </div>
          </div>
        </div>

        {/* Block Puzzle Quiz */}
        <div className="w-full py-8">
          <BlockPuzzleQuiz
            title={{ en: lesson.title, vi: lesson.title, pl: lesson.title }}
            description={{ en: lesson.description || '', vi: lesson.description || '', pl: lesson.description || '' }}
            questions={lesson.blockPuzzleQuestions.map(q => ({
              id: q.id,
              title: q.title,
              instruction: q.instruction,
              blocks: q.blocks,
              explanation: q.explanation,
              points: q.points,
            }))}
            xpReward={lesson.xpReward}
            language={locale}
            onComplete={async (success: boolean, finalScore: number, stars: number) => {
              if (user?._id) {
                const timeSpent = Math.floor((Date.now() - startTime) / 1000);
                try {
                  const result = await completeLessonMutation({
                    userId: user._id,
                    lessonId: lesson._id,
                    score: finalScore,
                    timeSpentSeconds: timeSpent,
                  });
                  setXpEarned(result.xpEarned);
                  setScore(finalScore);
                  setShowResults(true);
                } catch (error) {
                  console.error('Failed to save progress:', error);
                }
              }
            }}
          />
        </div>
      </div>
    );
  }

  // Default/Exercise View
  return (
    <div className="min-h-screen bg-[#0D1B2A]">
      {/* Header */}
      <div className="bg-slate-800/50 border-b border-slate-700">
        <div className="w-full px-8 py-4 flex items-center justify-between">
          <Link 
            href={classData ? `/classes/${classData._id}` : '/classes'}
            className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </Link>
          <div className="flex items-center gap-2">
            <PenTool className={`w-5 h-5 text-emerald-400`} />
            <span className="text-white font-medium">{lesson.title}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="w-full px-12 py-8">
        <div className="bg-slate-800/50 rounded-2xl border border-slate-700 p-8">
          <h1 className="text-2xl font-bold text-white mb-6">{lesson.title}</h1>
          
          {typeof lesson.content === 'string' ? (
            <div className="text-slate-300 whitespace-pre-wrap mb-8">{lesson.content}</div>
          ) : (
            <p className="text-slate-400 mb-8">Lesson content coming soon...</p>
          )}

          <Button
            onClick={handleCompleteLesson}
            className={`w-full bg-emerald-600 hover:bg-emerald-700`}
          >
            Complete Lesson
          </Button>
        </div>
      </div>
    </div>
  );
}
