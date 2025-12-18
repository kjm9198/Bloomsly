'use client';

import { useState, useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Check, X, Clock, Star, BookOpen, Award, Lightbulb, ArrowLeft, PenTool, FileQuestion } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useMutation } from 'convex/react';
import { api } from '../../../../convex/_generated/api';
import { useCurrentUser } from '@/hooks/use-current-user';
import { getLessonById, getNextLesson, getPreviousLesson, calculateQuizScore, type Exercise } from '@/config/lessons';

// XP rewards (matching Convex)
const XP_REWARDS = {
  theory: 50,
  exercise: 50,
  quiz: 25,
  finalQuiz: 100,
  perfectBonus: 20,
};

export default function LessonPage() {
  const params = useParams();
  const router = useRouter();
  const lessonId = params.id as string;
  const { user } = useCurrentUser();

  // Get lesson data from config
  const lesson = useMemo(() => getLessonById(lessonId), [lessonId]);

  // State
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [showFeedback, setShowFeedback] = useState<Record<string, boolean>>({});
  const [showResults, setShowResults] = useState(false);
  const [startTime] = useState(() => Date.now());
  const [xpEarned, setXpEarned] = useState(0);
  const [score, setScore] = useState(0);

  // Convex mutations
  const completeLesson = useMutation(api.functions.completeLesson);
  const startLessonMutation = useMutation(api.functions.startLesson);

  // Mark lesson as started when component mounts
  // useEffect removed to avoid dependencies issues - startLesson called implicitly

  if (!lesson) {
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

  const track = lesson.classId.startsWith('eng') ? 'english' : 'cs';
  const isEnglish = track === 'english';

  // Handle exercise/quiz answer checking
  const checkExerciseAnswer = (exerciseId: string, exercise: Exercise): boolean => {
    const userAnswer = userAnswers[exerciseId]?.trim().toLowerCase();
    if (!userAnswer) return false;

    const correctAnswer = Array.isArray(exercise.correctAnswer)
      ? exercise.correctAnswer.map(a => a.toLowerCase())
      : [exercise.correctAnswer.toLowerCase()];

    return correctAnswer.includes(userAnswer);
  };

  const handleSubmitAnswer = (id: string) => {
    setShowFeedback({ ...showFeedback, [id]: true });
  };

  const handleNextExercise = () => {
    const exercises = lesson.exercises || [];
    const questions = lesson.quiz?.questions || [];
    const total = lesson.type === 'quiz' ? questions.length : exercises.length;
    
    if (currentExerciseIndex < total - 1) {
      setCurrentExerciseIndex(currentExerciseIndex + 1);
    }
  };

  const handlePreviousExercise = () => {
    if (currentExerciseIndex > 0) {
      setCurrentExerciseIndex(currentExerciseIndex - 1);
    }
  };

  // Complete lesson and award XP
  const handleCompleteLesson = async () => {
    const timeSpent = Math.floor((Date.now() - startTime) / 1000);
    let finalScore = 100; // Default for theory

    // Calculate score for quizzes
    if (lesson.type === 'quiz' && lesson.quiz) {
      finalScore = calculateQuizScore(userAnswers, lesson.quiz);
    } else if (lesson.type === 'exercise' && lesson.exercises) {
      const correctCount = lesson.exercises.filter(ex => 
        checkExerciseAnswer(ex.id, ex)
      ).length;
      finalScore = Math.round((correctCount / lesson.exercises.length) * 100);
    }

    // Determine XP reward
    let xp = lesson.xpReward;
    if (lesson.type === 'quiz' && lesson.id.includes('final')) {
      xp = XP_REWARDS.finalQuiz;
    }
    if (finalScore >= 95) {
      xp += XP_REWARDS.perfectBonus;
    }

    setScore(finalScore);

    // Try to save to Convex if user is logged in
    if (user?._id) {
      try {
        // Start the lesson first
        await startLessonMutation({
          userId: user._id,
          lessonId: lesson.id,
          classId: lesson.classId,
          track: track as 'english' | 'cs',
          lessonType: lesson.type,
        });

        // Then complete it
        const result = await completeLesson({
          userId: user._id,
          lessonId: lesson.id,
          classId: lesson.classId,
          track: track as 'english' | 'cs',
          lessonType: lesson.type,
          score: finalScore,
          timeSpent,
        });

        setXpEarned(result.xpEarned);
      } catch (error) {
        console.error('Failed to save progress:', error);
        setXpEarned(xp);
      }
    } else {
      setXpEarned(xp);
    }

    setShowResults(true);
  };

  // Get next/previous lessons
  const nextLesson = getNextLesson(lesson.classId, lesson.order);
  const prevLesson = getPreviousLesson(lesson.classId, lesson.order);

  // Calculate stars from score
  const getStars = (s: number) => {
    if (s >= 95) return 3;
    if (s >= 80) return 2;
    if (s >= 60) return 1;
    return 0;
  };

  // Completion Screen
  if (showResults) {
    const stars = getStars(score);
    
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#0D1B2A] px-4">
        <div className="bg-slate-800/50 rounded-2xl shadow-xl p-8 max-w-md w-full text-center border border-slate-700">
          <div className={`w-20 h-20 ${isEnglish ? 'bg-blue-500' : 'bg-emerald-500'} rounded-full flex items-center justify-center mx-auto mb-6`}>
            <Check className="w-12 h-12 text-white" />
          </div>
          
          <h1 className="text-3xl font-bold text-white mb-2">
            {lesson.type === 'quiz' ? 'Quiz Complete!' : 'Lesson Complete!'}
          </h1>
          
          {(lesson.type === 'quiz' || lesson.type === 'exercise') && (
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
          
          <div className={`${isEnglish ? 'bg-blue-500/20 border-blue-500/30' : 'bg-emerald-500/20 border-emerald-500/30'} border rounded-lg p-4 mb-6`}>
            <div className="flex items-center justify-center gap-2">
              <Award className={`w-6 h-6 ${isEnglish ? 'text-blue-400' : 'text-emerald-400'}`} />
              <span className="text-2xl font-bold text-white">+{xpEarned} XP</span>
            </div>
          </div>
          
          <div className="flex flex-col gap-3">
            {nextLesson ? (
              <Button 
                className={`w-full ${isEnglish ? 'bg-blue-600 hover:bg-blue-700' : 'bg-emerald-600 hover:bg-emerald-700'}`}
                onClick={() => router.push(`/lesson/${nextLesson.id}`)}
              >
                Next Lesson
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button 
                className={`w-full ${isEnglish ? 'bg-blue-600 hover:bg-blue-700' : 'bg-emerald-600 hover:bg-emerald-700'}`}
                onClick={() => router.push(`/classes/${lesson.classId}`)}
              >
                Back to Class
              </Button>
            )}
            <Button
              variant="outline"
              className="w-full border-slate-600 text-slate-300 hover:bg-slate-700"
              onClick={() => router.push('/classes')}
            >
              All Classes
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Get type icon and label
  const getTypeInfo = () => {
    switch (lesson.type) {
      case 'theory':
        return { icon: BookOpen, label: 'Theory', color: 'text-blue-400' };
      case 'exercise':
        return { icon: PenTool, label: 'Exercise', color: 'text-amber-400' };
      case 'quiz':
        return { icon: FileQuestion, label: 'Quiz', color: 'text-purple-400' };
      default:
        return { icon: BookOpen, label: 'Lesson', color: 'text-slate-400' };
    }
  };

  const typeInfo = getTypeInfo();
  const TypeIcon = typeInfo.icon;

  // Render Theory Lesson
  if (lesson.type === 'theory') {
    return (
      <div className="min-h-screen bg-[#0D1B2A]">
        {/* Header */}
        <header className="sticky top-0 z-10 bg-[#0D1B2A]/95 backdrop-blur-sm border-b border-slate-800">
          <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                size="icon"
                className="text-slate-400 hover:text-white"
                onClick={() => router.push(`/classes/${lesson.classId}`)}
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-lg font-bold text-white">{lesson.title}</h1>
                <div className="flex items-center gap-3 text-sm text-slate-400">
                  <span className={`flex items-center gap-1 ${typeInfo.color}`}>
                    <TypeIcon className="w-4 h-4" />
                    {typeInfo.label}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {lesson.estimatedMinutes} min
                  </span>
                  <span className="flex items-center gap-1">
                    <Star className="w-4 h-4" />
                    {lesson.xpReward} XP
                  </span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="max-w-4xl mx-auto px-4 py-8">
          <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-6 md:p-8">
            {/* Render markdown content as HTML-like structure */}
            <div className="prose prose-invert prose-lg max-w-none">
              {lesson.content?.markdown?.split('\n').map((line, idx) => {
                // Handle headings
                if (line.startsWith('# ')) {
                  return <h1 key={idx} className="text-3xl font-bold text-white mt-6 mb-4">{line.slice(2)}</h1>;
                }
                if (line.startsWith('## ')) {
                  return <h2 key={idx} className="text-2xl font-semibold text-white mt-6 mb-3">{line.slice(3)}</h2>;
                }
                if (line.startsWith('### ')) {
                  return <h3 key={idx} className="text-xl font-semibold text-white mt-4 mb-2">{line.slice(4)}</h3>;
                }
                // Handle bullet points
                if (line.startsWith('- ')) {
                  return (
                    <div key={idx} className="flex items-start gap-2 text-slate-300 mb-2 pl-4">
                      <span className="text-blue-400 mt-1">•</span>
                      <span dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(line.slice(2)) }} />
                    </div>
                  );
                }
                // Handle numbered lists
                if (/^\d+\. /.test(line)) {
                  const match = line.match(/^(\d+)\. (.*)$/);
                  if (match) {
                    return (
                      <div key={idx} className="flex items-start gap-2 text-slate-300 mb-2 pl-4">
                        <span className="text-blue-400 font-semibold">{match[1]}.</span>
                        <span dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(match[2]) }} />
                      </div>
                    );
                  }
                }
                // Handle code blocks (simple version)
                if (line.startsWith('```')) {
                  return null; // Skip code fence markers for now
                }
                // Handle empty lines
                if (line.trim() === '') {
                  return <div key={idx} className="h-4" />;
                }
                // Handle horizontal rule
                if (line === '---') {
                  return <hr key={idx} className="border-slate-700 my-6" />;
                }
                // Regular paragraph
                return (
                  <p key={idx} className="text-slate-300 mb-3 leading-relaxed" 
                     dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(line) }} />
                );
              })}
            </div>
          </div>

          {/* Complete Button */}
          <div className="mt-8 flex justify-between items-center">
            {prevLesson && (
              <Button
                variant="outline"
                className="border-slate-600 text-slate-300 hover:bg-slate-700"
                onClick={() => router.push(`/lesson/${prevLesson.id}`)}
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>
            )}
            <div className="flex-1" />
            <Button 
              className={`${isEnglish ? 'bg-blue-600 hover:bg-blue-700' : 'bg-emerald-600 hover:bg-emerald-700'}`}
              size="lg"
              onClick={handleCompleteLesson}
            >
              <Check className="w-4 h-4 mr-2" />
              Complete Lesson
            </Button>
          </div>
        </main>
      </div>
    );
  }

  // Render Exercise Lesson
  if (lesson.type === 'exercise' && lesson.exercises) {
    const currentExercise = lesson.exercises[currentExerciseIndex];
    const isAnswered = showFeedback[currentExercise.id];
    const isCorrect = checkExerciseAnswer(currentExercise.id, currentExercise);
    const allCompleted = lesson.exercises.every(ex => showFeedback[ex.id]);

    return (
      <div className="min-h-screen bg-[#0D1B2A]">
        {/* Header */}
        <header className="sticky top-0 z-10 bg-[#0D1B2A]/95 backdrop-blur-sm border-b border-slate-800">
          <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                size="icon"
                className="text-slate-400 hover:text-white"
                onClick={() => router.push(`/classes/${lesson.classId}`)}
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-lg font-bold text-white">{lesson.title}</h1>
                <div className="flex items-center gap-3 text-sm text-slate-400">
                  <span className={`flex items-center gap-1 ${typeInfo.color}`}>
                    <TypeIcon className="w-4 h-4" />
                    Exercise {currentExerciseIndex + 1} of {lesson.exercises.length}
                  </span>
                  <span>•</span>
                  <span>{lesson.xpReward} XP</span>
                </div>
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="w-32 h-2 bg-slate-700 rounded-full overflow-hidden">
              <div 
                className={`h-full ${isEnglish ? 'bg-blue-500' : 'bg-emerald-500'} transition-all duration-300`}
                style={{ width: `${((currentExerciseIndex + (isAnswered ? 1 : 0)) / lesson.exercises.length) * 100}%` }}
              />
            </div>
          </div>
        </header>

        {/* Exercise Content */}
        <main className="max-w-2xl mx-auto px-4 py-8">
          <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-6 md:p-8">
            {/* Question */}
            <p className="text-xl font-semibold text-white mb-6">{currentExercise.question}</p>

            {/* Context if any */}
            {currentExercise.context && (
              <p className="text-slate-400 mb-4 italic">{currentExercise.context}</p>
            )}

            {/* Answer Input based on type */}
            {currentExercise.type === 'fill-blank' && (
              <div className="space-y-4">
                <input
                  type="text"
                  value={userAnswers[currentExercise.id] || ''}
                  onChange={(e) => setUserAnswers({ ...userAnswers, [currentExercise.id]: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-slate-900 border-2 border-slate-600 focus:border-blue-500 focus:outline-none text-white placeholder-slate-500"
                  placeholder="Type your answer..."
                  disabled={isAnswered}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !isAnswered && userAnswers[currentExercise.id]) {
                      handleSubmitAnswer(currentExercise.id);
                    }
                  }}
                />
                {currentExercise.hint && !isAnswered && (
                  <p className="flex items-center gap-2 text-sm text-slate-400">
                    <Lightbulb className="w-4 h-4 text-yellow-500" />
                    Hint: {currentExercise.hint}
                  </p>
                )}
              </div>
            )}

            {(currentExercise.type === 'multiple-choice' || currentExercise.type === 'matching') && currentExercise.options && (
              <div className="space-y-3">
                {currentExercise.options.map((option, idx) => (
                  <button
                    key={idx}
                    className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-all ${
                      userAnswers[currentExercise.id] === option
                        ? isAnswered
                          ? option === currentExercise.correctAnswer
                            ? 'bg-green-500/20 border-green-500 text-green-400'
                            : 'bg-red-500/20 border-red-500 text-red-400'
                          : isEnglish 
                            ? 'bg-blue-500/20 border-blue-500 text-blue-400'
                            : 'bg-emerald-500/20 border-emerald-500 text-emerald-400'
                        : isAnswered && option === currentExercise.correctAnswer
                          ? 'bg-green-500/20 border-green-500 text-green-400'
                          : 'bg-slate-900 border-slate-600 text-slate-300 hover:border-slate-500'
                    }`}
                    onClick={() => !isAnswered && setUserAnswers({ ...userAnswers, [currentExercise.id]: option })}
                    disabled={isAnswered}
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}

            {/* Feedback */}
            {isAnswered && (
              <div className={`mt-6 p-4 rounded-lg border-2 ${
                isCorrect 
                  ? 'bg-green-500/10 border-green-500/30' 
                  : 'bg-red-500/10 border-red-500/30'
              }`}>
                <div className="flex items-center gap-2 mb-2">
                  {isCorrect ? (
                    <>
                      <Check className="w-5 h-5 text-green-500" />
                      <span className="font-semibold text-green-400">Correct!</span>
                    </>
                  ) : (
                    <>
                      <X className="w-5 h-5 text-red-500" />
                      <span className="font-semibold text-red-400">Not quite right</span>
                    </>
                  )}
                </div>
                {currentExercise.explanation && (
                  <p className="text-sm text-slate-300">{currentExercise.explanation}</p>
                )}
                {!isCorrect && (
                  <p className="text-sm text-slate-300 mt-2">
                    <strong>Correct answer:</strong> {Array.isArray(currentExercise.correctAnswer) ? currentExercise.correctAnswer[0] : currentExercise.correctAnswer}
                  </p>
                )}
              </div>
            )}

            {/* Action Buttons */}
            <div className="mt-8 flex items-center justify-between">
              <Button
                variant="outline"
                className="border-slate-600 text-slate-300 hover:bg-slate-700"
                onClick={handlePreviousExercise}
                disabled={currentExerciseIndex === 0}
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>

              {!isAnswered ? (
                <Button
                  className={`${isEnglish ? 'bg-blue-600 hover:bg-blue-700' : 'bg-emerald-600 hover:bg-emerald-700'}`}
                  onClick={() => handleSubmitAnswer(currentExercise.id)}
                  disabled={!userAnswers[currentExercise.id]}
                >
                  Check Answer
                </Button>
              ) : currentExerciseIndex < lesson.exercises.length - 1 ? (
                <Button
                  className={`${isEnglish ? 'bg-blue-600 hover:bg-blue-700' : 'bg-emerald-600 hover:bg-emerald-700'}`}
                  onClick={handleNextExercise}
                >
                  Next
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              ) : allCompleted ? (
                <Button
                  className="bg-green-600 hover:bg-green-700"
                  onClick={handleCompleteLesson}
                >
                  <Check className="w-4 h-4 mr-2" />
                  Complete Lesson
                </Button>
              ) : (
                <Button disabled className="bg-slate-700">
                  Complete all exercises
                </Button>
              )}
            </div>
          </div>

          {/* Exercise Navigator */}
          <div className="mt-6 flex justify-center gap-2">
            {lesson.exercises.map((ex, idx) => (
              <button
                key={ex.id}
                className={`w-8 h-8 rounded-lg text-sm font-medium transition-all ${
                  idx === currentExerciseIndex
                    ? isEnglish ? 'bg-blue-600 text-white' : 'bg-emerald-600 text-white'
                    : showFeedback[ex.id]
                      ? checkExerciseAnswer(ex.id, ex)
                        ? 'bg-green-600 text-white'
                        : 'bg-red-600 text-white'
                      : 'bg-slate-700 text-slate-400 hover:bg-slate-600'
                }`}
                onClick={() => setCurrentExerciseIndex(idx)}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        </main>
      </div>
    );
  }

  // Render Quiz Lesson
  if (lesson.type === 'quiz' && lesson.quiz) {
    const { questions } = lesson.quiz;
    const currentQuestion = questions[currentExerciseIndex];
    const allQuestionsAnswered = questions.every(q => userAnswers[q.id]);

    return (
      <div className="min-h-screen bg-[#0D1B2A]">
        {/* Header */}
        <header className="sticky top-0 z-10 bg-[#0D1B2A]/95 backdrop-blur-sm border-b border-slate-800">
          <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                size="icon"
                className="text-slate-400 hover:text-white"
                onClick={() => router.push(`/classes/${lesson.classId}`)}
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-lg font-bold text-white">{lesson.title}</h1>
                <div className="flex items-center gap-3 text-sm text-slate-400">
                  <span className={`flex items-center gap-1 ${typeInfo.color}`}>
                    <TypeIcon className="w-4 h-4" />
                    Question {currentExerciseIndex + 1} of {questions.length}
                  </span>
                  <span>•</span>
                  <span>{lesson.xpReward} XP</span>
                </div>
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="w-32 h-2 bg-slate-700 rounded-full overflow-hidden">
              <div 
                className={`h-full ${isEnglish ? 'bg-blue-500' : 'bg-emerald-500'} transition-all duration-300`}
                style={{ width: `${((currentExerciseIndex + (userAnswers[currentQuestion.id] ? 1 : 0)) / questions.length) * 100}%` }}
              />
            </div>
          </div>
        </header>

        {/* Quiz Content */}
        <main className="max-w-2xl mx-auto px-4 py-8">
          <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-6 md:p-8">
            {/* Question */}
            <div className="flex items-center justify-between mb-4">
              <span className={`text-xs font-medium px-2 py-1 rounded ${isEnglish ? 'bg-blue-500/20 text-blue-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
                {currentQuestion.points} points
              </span>
            </div>
            
            <p className="text-xl font-semibold text-white mb-6">{currentQuestion.question}</p>

            {/* Options */}
            <div className="space-y-3">
              {currentQuestion.options.map((option, idx) => (
                <button
                  key={idx}
                  className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-all ${
                    userAnswers[currentQuestion.id] === option
                      ? isEnglish 
                        ? 'bg-blue-500/20 border-blue-500 text-blue-400'
                        : 'bg-emerald-500/20 border-emerald-500 text-emerald-400'
                      : 'bg-slate-900 border-slate-600 text-slate-300 hover:border-slate-500'
                  }`}
                  onClick={() => setUserAnswers({ ...userAnswers, [currentQuestion.id]: option })}
                >
                  <span className={`inline-flex items-center justify-center w-6 h-6 mr-3 rounded-full border-2 text-sm ${
                    userAnswers[currentQuestion.id] === option
                      ? isEnglish ? 'border-blue-400' : 'border-emerald-400'
                      : 'border-slate-500'
                  }`}>
                    {String.fromCharCode(65 + idx)}
                  </span>
                  {option}
                </button>
              ))}
            </div>

            {/* Navigation */}
            <div className="mt-8 flex items-center justify-between">
              <Button
                variant="outline"
                className="border-slate-600 text-slate-300 hover:bg-slate-700"
                onClick={handlePreviousExercise}
                disabled={currentExerciseIndex === 0}
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>

              {currentExerciseIndex < questions.length - 1 ? (
                <Button
                  className={`${isEnglish ? 'bg-blue-600 hover:bg-blue-700' : 'bg-emerald-600 hover:bg-emerald-700'}`}
                  onClick={handleNextExercise}
                  disabled={!userAnswers[currentQuestion.id]}
                >
                  Next
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button
                  className="bg-green-600 hover:bg-green-700"
                  onClick={handleCompleteLesson}
                  disabled={!allQuestionsAnswered}
                >
                  <Check className="w-4 h-4 mr-2" />
                  Submit Quiz
                </Button>
              )}
            </div>

            {/* Question Navigator */}
            <div className="mt-8 pt-6 border-t border-slate-700">
              <p className="text-sm text-slate-400 mb-3">Questions:</p>
              <div className="flex flex-wrap gap-2">
                {questions.map((q, idx) => (
                  <button
                    key={q.id}
                    className={`w-8 h-8 rounded-lg text-sm font-medium transition-all ${
                      idx === currentExerciseIndex
                        ? isEnglish ? 'bg-blue-600 text-white' : 'bg-emerald-600 text-white'
                        : userAnswers[q.id]
                          ? 'bg-slate-600 text-white'
                          : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                    }`}
                    onClick={() => setCurrentExerciseIndex(idx)}
                  >
                    {idx + 1}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // Fallback
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0D1B2A]">
      <p className="text-white">Loading lesson...</p>
    </div>
  );
}

// Helper function to format inline markdown (bold, italic, code, links)
function formatInlineMarkdown(text: string): string {
  return text
    // Bold: **text** or __text__
    .replace(/\*\*(.+?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>')
    .replace(/__(.+?)__/g, '<strong class="text-white font-semibold">$1</strong>')
    // Italic: *text* or _text_
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/_(.+?)_/g, '<em>$1</em>')
    // Inline code: `code`
    .replace(/`(.+?)`/g, '<code class="bg-slate-900/50 text-blue-400 px-1.5 py-0.5 rounded text-sm">$1</code>')
    // Links: [text](url)
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" class="text-blue-400 hover:underline" target="_blank" rel="noopener">$1</a>');
}
