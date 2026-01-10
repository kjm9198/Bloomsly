"use client";

import { useState, useCallback, useEffect, useMemo } from "react";
import {
  CheckCircle,
  XCircle,
  RotateCcw,
  Lightbulb,
  Star,
  Trophy,
  Zap,
  GripVertical,
  ArrowUp,
  ArrowDown,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";

// ============================================
// Types
// ============================================

export interface CodeBlock {
  id: string;
  code: string;
  correctOrder: number;
}

export interface BlockPuzzleQuestion {
  id: string;
  title: { en: string; vi: string; pl: string };
  instruction: { en: string; vi: string; pl: string };
  blocks: CodeBlock[];
  explanation: { en: string; vi: string; pl: string };
  points: number;
}

export interface BlockPuzzleQuizProps {
  title: { en: string; vi: string; pl: string };
  description: { en: string; vi: string; pl: string };
  questions: BlockPuzzleQuestion[];
  xpReward: number;
  language: "en" | "vi" | "pl";
  onComplete?: (success: boolean, score: number, stars: number) => void;
}

// ============================================
// Translations
// ============================================

const TRANSLATIONS = {
  en: {
    arrangeBlocks: "Arrange the code blocks in the correct order",
    dragToReorder: "Drag or use arrows to reorder",
    checkAnswer: "Check Answer",
    nextQuestion: "Next Question",
    showHint: "Show Hint",
    hint: "Hint",
    correct: "Correct!",
    incorrect: "Try again!",
    tryAgain: "Try Again",
    completed: "Quiz Complete!",
    score: "Score",
    stars: "Stars",
    xpEarned: "XP Earned",
    perfect: "Perfect!",
    greatJob: "Great job!",
    goodWork: "Good work!",
    keepTrying: "Keep practicing!",
    question: "Question",
    of: "of",
    yourAnswer: "Your arrangement",
    correctAnswer: "Correct order",
    restart: "Restart Quiz",
    finish: "Finish Quiz",
    thinkAboutFlow: "Think about how the code should flow from top to bottom",
    readCarefully: "Read each block carefully and think about what comes first",
  },
  vi: {
    arrangeBlocks: "Sắp xếp các khối code theo đúng thứ tự",
    dragToReorder: "Kéo hoặc dùng mũi tên để sắp xếp lại",
    checkAnswer: "Kiểm tra",
    nextQuestion: "Câu tiếp theo",
    showHint: "Gợi ý",
    hint: "Gợi ý",
    correct: "Chính xác!",
    incorrect: "Thử lại!",
    tryAgain: "Thử lại",
    completed: "Hoàn thành Quiz!",
    score: "Điểm",
    stars: "Sao",
    xpEarned: "XP kiếm được",
    perfect: "Hoàn hảo!",
    greatJob: "Tuyệt vời!",
    goodWork: "Tốt lắm!",
    keepTrying: "Tiếp tục luyện tập!",
    question: "Câu hỏi",
    of: "của",
    yourAnswer: "Câu trả lời của bạn",
    correctAnswer: "Thứ tự đúng",
    restart: "Làm lại Quiz",
    finish: "Hoàn thành Quiz",
    thinkAboutFlow: "Nghĩ về cách code nên chảy từ trên xuống dưới",
    readCarefully: "Đọc kỹ từng khối và nghĩ xem cái nào đến trước",
  },
  pl: {
    arrangeBlocks: "Ułóż bloki kodu w prawidłowej kolejności",
    dragToReorder: "Przeciągnij lub użyj strzałek aby zmienić kolejność",
    checkAnswer: "Sprawdź",
    nextQuestion: "Następne pytanie",
    showHint: "Pokaż podpowiedź",
    hint: "Podpowiedź",
    correct: "Poprawnie!",
    incorrect: "Spróbuj ponownie!",
    tryAgain: "Spróbuj ponownie",
    completed: "Quiz ukończony!",
    score: "Wynik",
    stars: "Gwiazdki",
    xpEarned: "Zdobyte XP",
    perfect: "Perfekcyjnie!",
    greatJob: "Świetna robota!",
    goodWork: "Dobra robota!",
    keepTrying: "Ćwicz dalej!",
    question: "Pytanie",
    of: "z",
    yourAnswer: "Twoja odpowiedź",
    correctAnswer: "Prawidłowa kolejność",
    restart: "Zacznij od nowa",
    finish: "Zakończ Quiz",
    thinkAboutFlow: "Pomyśl o tym, jak kod powinien płynąć od góry do dołu",
    readCarefully: "Przeczytaj uważnie każdy blok i pomyśl, co powinno być pierwsze",
  },
};

// ============================================
// Shuffle Function (Fisher-Yates)
// ============================================

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Ensure the shuffled array is not in the correct order
function shuffleUntilDifferent<T extends { correctOrder: number }>(blocks: T[]): T[] {
  const sortedOrder = [...blocks].sort((a, b) => a.correctOrder - b.correctOrder);
  let shuffled = shuffleArray(blocks);
  
  // Keep shuffling until the order is different (max 10 attempts)
  let attempts = 0;
  while (
    attempts < 10 &&
    shuffled.every((block, idx) => block.correctOrder === sortedOrder[idx].correctOrder)
  ) {
    shuffled = shuffleArray(blocks);
    attempts++;
  }
  
  return shuffled;
}

// ============================================
// Block Item Component
// ============================================

interface BlockItemProps {
  block: CodeBlock;
  index: number;
  totalBlocks: number;
  isCorrect?: boolean;
  isIncorrect?: boolean;
  showResult: boolean;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onDragStart: (e: React.DragEvent, index: number) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent, index: number) => void;
}

function BlockItem({
  block,
  index,
  totalBlocks,
  isCorrect,
  isIncorrect,
  showResult,
  onMoveUp,
  onMoveDown,
  onDragStart,
  onDragOver,
  onDrop,
}: BlockItemProps) {
  return (
    <div
      draggable={!showResult}
      onDragStart={(e) => onDragStart(e, index)}
      onDragOver={onDragOver}
      onDrop={(e) => onDrop(e, index)}
      className={`
        group flex items-center gap-3 p-4 rounded-xl border-2 transition-all
        ${showResult
          ? isCorrect
            ? "bg-emerald-500/20 border-emerald-500/50"
            : isIncorrect
            ? "bg-red-500/20 border-red-500/50"
            : "bg-slate-800/50 border-slate-600/50"
          : "bg-slate-800/50 border-slate-600/50 hover:border-emerald-500/50 cursor-grab active:cursor-grabbing"
        }
      `}
    >
      {/* Drag Handle */}
      <div className={`flex-shrink-0 ${showResult ? "opacity-30" : "opacity-50 group-hover:opacity-100"}`}>
        <GripVertical className="w-5 h-5 text-slate-400" />
      </div>

      {/* Order Number */}
      <div
        className={`
          flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold
          ${showResult
            ? isCorrect
              ? "bg-emerald-500 text-white"
              : isIncorrect
              ? "bg-red-500 text-white"
              : "bg-slate-700 text-slate-300"
            : "bg-slate-700 text-slate-300"
          }
        `}
      >
        {index + 1}
      </div>

      {/* Code Block */}
      <code className="flex-grow font-mono text-sm text-slate-200 bg-slate-900/50 px-3 py-2 rounded-lg">
        {block.code}
      </code>

      {/* Result Icon */}
      {showResult && (
        <div className="flex-shrink-0">
          {isCorrect ? (
            <CheckCircle className="w-5 h-5 text-emerald-400" />
          ) : isIncorrect ? (
            <XCircle className="w-5 h-5 text-red-400" />
          ) : null}
        </div>
      )}

      {/* Arrow Buttons */}
      {!showResult && (
        <div className="flex flex-col gap-1 flex-shrink-0">
          <button
            onClick={onMoveUp}
            disabled={index === 0}
            className={`p-1 rounded transition-colors ${
              index === 0
                ? "text-slate-600 cursor-not-allowed"
                : "text-slate-400 hover:text-white hover:bg-slate-700"
            }`}
          >
            <ArrowUp className="w-4 h-4" />
          </button>
          <button
            onClick={onMoveDown}
            disabled={index === totalBlocks - 1}
            className={`p-1 rounded transition-colors ${
              index === totalBlocks - 1
                ? "text-slate-600 cursor-not-allowed"
                : "text-slate-400 hover:text-white hover:bg-slate-700"
            }`}
          >
            <ArrowDown className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}

// ============================================
// Main Component
// ============================================

export function BlockPuzzleQuiz({
  title,
  description,
  questions,
  xpReward,
  language,
  onComplete,
}: BlockPuzzleQuizProps) {
  const t = TRANSLATIONS[language];
  const getText = useCallback(
    (obj: { en: string; vi: string; pl: string }) => obj[language] || obj.en,
    [language]
  );

  // State
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [shuffledBlocks, setShuffledBlocks] = useState<CodeBlock[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [scores, setScores] = useState<number[]>([]);
  const [isComplete, setIsComplete] = useState(false);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [attempts, setAttempts] = useState(0);

  const currentQuestion = questions[currentQuestionIndex];

  // Initialize shuffled blocks when question changes
  useEffect(() => {
    if (currentQuestion) {
      setShuffledBlocks(shuffleUntilDifferent(currentQuestion.blocks));
      setShowResult(false);
      setShowHint(false);
      setAttempts(0);
    }
  }, [currentQuestionIndex, currentQuestion]);

  // Check if current arrangement is correct
  const checkAnswer = useCallback(() => {
    const isCorrect = shuffledBlocks.every(
      (block, idx) => block.correctOrder === idx + 1
    );
    setShowResult(true);
    setAttempts((prev) => prev + 1);

    if (isCorrect) {
      // Calculate score based on attempts
      let questionScore = currentQuestion.points;
      if (attempts > 0) {
        questionScore = Math.max(
          Math.floor(currentQuestion.points * (1 - attempts * 0.2)),
          Math.floor(currentQuestion.points * 0.3)
        );
      }
      setScores((prev) => [...prev, questionScore]);
    }
  }, [shuffledBlocks, currentQuestion, attempts]);

  // Move block
  const moveBlock = useCallback((fromIndex: number, toIndex: number) => {
    if (showResult) return;
    setShuffledBlocks((prev) => {
      const newBlocks = [...prev];
      const [movedBlock] = newBlocks.splice(fromIndex, 1);
      newBlocks.splice(toIndex, 0, movedBlock);
      return newBlocks;
    });
  }, [showResult]);

  // Drag handlers
  const handleDragStart = useCallback((e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = "move";
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent, targetIndex: number) => {
      e.preventDefault();
      if (draggedIndex !== null && draggedIndex !== targetIndex) {
        moveBlock(draggedIndex, targetIndex);
      }
      setDraggedIndex(null);
    },
    [draggedIndex, moveBlock]
  );

  // Try again
  const handleTryAgain = useCallback(() => {
    setShuffledBlocks(shuffleUntilDifferent(currentQuestion.blocks));
    setShowResult(false);
    setShowHint(false);
  }, [currentQuestion]);

  // Next question
  const handleNextQuestion = useCallback(() => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      // Quiz complete
      const totalPossible = questions.reduce((sum, q) => sum + q.points, 0);
      const totalScore = scores.reduce((sum, s) => sum + s, 0);
      const percentScore = Math.round((totalScore / totalPossible) * 100);
      const stars = percentScore >= 95 ? 3 : percentScore >= 80 ? 2 : percentScore >= 60 ? 1 : 0;
      
      setIsComplete(true);
      onComplete?.(stars > 0, percentScore, stars);
    }
  }, [currentQuestionIndex, questions, scores, onComplete]);

  // Restart quiz
  const handleRestart = useCallback(() => {
    setCurrentQuestionIndex(0);
    setScores([]);
    setIsComplete(false);
    setShowResult(false);
    setShowHint(false);
    setAttempts(0);
  }, []);

  // Calculate current correctness for each block
  const blockResults = useMemo(() => {
    return shuffledBlocks.map((block, idx) => ({
      isCorrect: block.correctOrder === idx + 1,
      isIncorrect: block.correctOrder !== idx + 1,
    }));
  }, [shuffledBlocks]);

  const allCorrect = blockResults.every((r) => r.isCorrect);

  // Completion screen
  if (isComplete) {
    const totalPossible = questions.reduce((sum, q) => sum + q.points, 0);
    const totalScore = scores.reduce((sum, s) => sum + s, 0);
    const percentScore = Math.round((totalScore / totalPossible) * 100);
    const stars = percentScore >= 95 ? 3 : percentScore >= 80 ? 2 : percentScore >= 60 ? 1 : 0;

    return (
      <div className="min-h-[500px] flex items-center justify-center p-6">
        <div className="bg-slate-800/50 backdrop-blur-xl rounded-3xl p-8 max-w-md w-full text-center border border-slate-700/50">
          {/* Trophy Animation */}
          <div className="relative mb-6">
            <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-amber-400 to-yellow-500 flex items-center justify-center animate-bounce">
              <Trophy className="w-12 h-12 text-white" />
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              {[...Array(8)].map((_, i) => (
                <Sparkles
                  key={i}
                  className="absolute w-5 h-5 text-yellow-400 animate-ping"
                  style={{
                    transform: `rotate(${i * 45}deg) translateY(-50px)`,
                    animationDelay: `${i * 0.1}s`,
                  }}
                />
              ))}
            </div>
          </div>

          <h2 className="text-3xl font-black text-white mb-2">{t.completed}</h2>
          <p className="text-lg text-slate-300 mb-4">
            {percentScore >= 95
              ? t.perfect
              : percentScore >= 80
              ? t.greatJob
              : percentScore >= 60
              ? t.goodWork
              : t.keepTrying}
          </p>

          {/* Stars */}
          <div className="flex justify-center gap-2 mb-6">
            {[1, 2, 3].map((star) => (
              <Star
                key={star}
                className={`w-10 h-10 transition-all duration-500 ${
                  star <= stars
                    ? "text-yellow-400 fill-yellow-400 scale-110"
                    : "text-slate-600"
                }`}
                style={{ animationDelay: `${star * 0.2}s` }}
              />
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-slate-900/50 rounded-xl p-4">
              <p className="text-slate-400 text-sm">{t.score}</p>
              <p className="text-2xl font-bold text-white">{percentScore}%</p>
            </div>
            <div className="bg-slate-900/50 rounded-xl p-4">
              <p className="text-slate-400 text-sm">{t.xpEarned}</p>
              <p className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                +{Math.round(xpReward * (percentScore / 100))}
              </p>
            </div>
          </div>

          <Button
            onClick={handleRestart}
            variant="outline"
            className="w-full"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            {t.restart}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-3xl mx-auto p-6">
      {/* Header */}
      <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white">{getText(title)}</h2>
          <span className="text-slate-400 text-sm">
            {t.question} {currentQuestionIndex + 1} {t.of} {questions.length}
          </span>
        </div>
        <p className="text-slate-400">{getText(description)}</p>
        
        {/* Progress */}
        <div className="mt-4 h-2 bg-slate-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-300"
            style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50 mb-6">
        <h3 className="text-lg font-semibold text-white mb-2">
          {getText(currentQuestion.title)}
        </h3>
        <p className="text-slate-400 mb-6">{getText(currentQuestion.instruction)}</p>

        {/* Info */}
        <div className="flex items-center gap-2 text-sm text-slate-500 mb-4">
          <GripVertical className="w-4 h-4" />
          <span>{t.dragToReorder}</span>
        </div>

        {/* Blocks */}
        <div className="space-y-3">
          {shuffledBlocks.map((block, index) => (
            <BlockItem
              key={block.id}
              block={block}
              index={index}
              totalBlocks={shuffledBlocks.length}
              isCorrect={showResult ? blockResults[index].isCorrect : undefined}
              isIncorrect={showResult ? blockResults[index].isIncorrect : undefined}
              showResult={showResult}
              onMoveUp={() => moveBlock(index, index - 1)}
              onMoveDown={() => moveBlock(index, index + 1)}
              onDragStart={handleDragStart}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
            />
          ))}
        </div>

        {/* Result Feedback */}
        {showResult && (
          <div
            className={`mt-6 p-4 rounded-xl ${
              allCorrect ? "bg-emerald-500/20" : "bg-amber-500/20"
            }`}
          >
            <div className="flex items-center gap-2 mb-2">
              {allCorrect ? (
                <>
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                  <span className="font-medium text-emerald-400">{t.correct}</span>
                </>
              ) : (
                <>
                  <XCircle className="w-5 h-5 text-amber-400" />
                  <span className="font-medium text-amber-400">{t.incorrect}</span>
                </>
              )}
            </div>
            <p className="text-slate-300 text-sm">{getText(currentQuestion.explanation)}</p>
          </div>
        )}

        {/* Hint */}
        {showHint && !showResult && (
          <div className="mt-4 p-4 rounded-xl bg-blue-500/20 border border-blue-500/30">
            <div className="flex items-center gap-2 mb-2">
              <Lightbulb className="w-4 h-4 text-blue-400" />
              <span className="font-medium text-blue-400">{t.hint}</span>
            </div>
            <p className="text-slate-300 text-sm">{t.thinkAboutFlow}</p>
            <p className="text-slate-400 text-sm mt-1">{t.readCarefully}</p>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between gap-4">
        {!showResult && (
          <Button
            variant="outline"
            onClick={() => setShowHint(true)}
            disabled={showHint}
            className="gap-2"
          >
            <Lightbulb className="w-4 h-4" />
            {t.showHint}
          </Button>
        )}

        <div className="flex-1" />

        {!showResult ? (
          <Button
            onClick={checkAnswer}
            className="bg-emerald-600 hover:bg-emerald-700 gap-2"
          >
            {t.checkAnswer}
          </Button>
        ) : allCorrect ? (
          <Button
            onClick={handleNextQuestion}
            className="bg-emerald-600 hover:bg-emerald-700 gap-2"
          >
            {currentQuestionIndex < questions.length - 1 ? t.nextQuestion : t.finish}
          </Button>
        ) : (
          <Button
            onClick={handleTryAgain}
            variant="outline"
            className="gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            {t.tryAgain}
          </Button>
        )}
      </div>

      {/* Question Indicators */}
      <div className="flex justify-center gap-2 mt-6">
        {questions.map((_, idx) => (
          <div
            key={idx}
            className={`w-3 h-3 rounded-full transition-all ${
              idx === currentQuestionIndex
                ? "bg-emerald-500 scale-125"
                : idx < currentQuestionIndex
                ? "bg-emerald-500/50"
                : "bg-slate-600"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
