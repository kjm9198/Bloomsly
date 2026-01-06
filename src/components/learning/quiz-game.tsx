"use client";

import { useState, useEffect } from "react";
import { Check, X, Trophy, Star, Zap, ChevronRight, RotateCcw } from "lucide-react";

interface QuizQuestion {
  id: string;
  question: string;
  code?: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: "easy" | "medium" | "hard";
}

interface QuizGameProps {
  title: string;
  description: string;
  questions: QuizQuestion[];
  xpReward: number;
  onComplete: (success: boolean, score: number, stars: number) => void;
}

export function QuizGame({ title, description, questions, xpReward, onComplete }: QuizGameProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [answers, setAnswers] = useState<Array<{ selected: number; correct: boolean }>>([]);

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const handleAnswer = (optionIndex: number) => {
    if (isAnswered) return;
    
    setSelectedAnswer(optionIndex);
    setIsAnswered(true);
    
    const isCorrect = optionIndex === question.correctAnswer;
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
    
    setAnswers(prev => [...prev, { selected: optionIndex, correct: isCorrect }]);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setShowResults(true);
      // Calculate stars: 60% = 1 star, 80% = 2 stars, 95% = 3 stars
      const percentage = (score + (selectedAnswer === question.correctAnswer ? 1 : 0)) / questions.length;
      const stars = percentage >= 0.95 ? 3 : percentage >= 0.8 ? 2 : percentage >= 0.6 ? 1 : 0;
      setTimeout(() => {
        onComplete(percentage >= 0.6, score, stars);
      }, 3000);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setScore(0);
    setShowResults(false);
    setAnswers([]);
  };

  const finalScore = score + (selectedAnswer === question?.correctAnswer ? 1 : 0);
  const percentage = Math.round((finalScore / questions.length) * 100);
  const stars = percentage >= 95 ? 3 : percentage >= 80 ? 2 : percentage >= 60 ? 1 : 0;

  if (showResults) {
    return (
      <div className="min-h-[500px] flex flex-col items-center justify-center p-8 bg-slate-800/50 rounded-3xl border border-slate-700/50">
        <div className="text-center">
          {/* Trophy */}
          <div className={`w-24 h-24 mx-auto mb-6 rounded-3xl flex items-center justify-center ${
            percentage >= 60 ? 'bg-emerald-500/20' : 'bg-red-500/20'
          }`}>
            {percentage >= 60 ? (
              <Trophy className="w-12 h-12 text-emerald-400" />
            ) : (
              <X className="w-12 h-12 text-red-400" />
            )}
          </div>

          {/* Score */}
          <h2 className="text-3xl font-black text-white mb-2">
            {percentage >= 60 ? "Well Done!" : "Try Again!"}
          </h2>
          <p className="text-slate-400 mb-6">
            You scored {finalScore} out of {questions.length} ({percentage}%)
          </p>

          {/* Stars */}
          <div className="flex justify-center gap-2 mb-8">
            {[1, 2, 3].map((i) => (
              <Star
                key={i}
                className={`w-10 h-10 ${
                  i <= stars ? "text-amber-400 fill-amber-400" : "text-slate-600"
                }`}
              />
            ))}
          </div>

          {/* XP Reward */}
          {percentage >= 60 && (
            <div className="flex items-center justify-center gap-2 bg-emerald-500/20 text-emerald-400 px-6 py-3 rounded-xl mb-8">
              <Zap className="w-5 h-5" />
              <span className="font-bold">+{xpReward} XP Earned!</span>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-4 justify-center">
            <button
              onClick={handleRestart}
              className="flex items-center gap-2 px-6 py-3 bg-slate-700 text-white rounded-xl hover:bg-slate-600 transition-colors"
            >
              <RotateCcw className="w-5 h-5" />
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-800/50 rounded-3xl border border-slate-700/50 overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-slate-700/50">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold text-white">{title}</h2>
            <p className="text-slate-400 text-sm">{description}</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-slate-400 text-sm">Question</p>
              <p className="text-white font-bold">{currentQuestion + 1} / {questions.length}</p>
            </div>
            <div className="text-right">
              <p className="text-slate-400 text-sm">Score</p>
              <p className="text-emerald-400 font-bold">{score}</p>
            </div>
          </div>
        </div>
        
        {/* Progress bar */}
        <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
          <div 
            className="h-full bg-emerald-500 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="p-6">
        <div className="mb-6">
          <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-4 ${
            question.difficulty === 'easy' ? 'bg-green-500/20 text-green-400' :
            question.difficulty === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
            'bg-red-500/20 text-red-400'
          }`}>
            {question.difficulty.toUpperCase()}
          </div>
          
          <h3 className="text-xl font-bold text-white mb-4">{question.question}</h3>
          
          {question.code && (
            <pre className="bg-slate-900 rounded-xl p-4 text-sm font-mono text-green-400 overflow-x-auto mb-4 border border-slate-700/50">
              {question.code}
            </pre>
          )}
        </div>

        {/* Options */}
        <div className="space-y-3">
          {question.options.map((option, index) => {
            const isSelected = selectedAnswer === index;
            const isCorrect = index === question.correctAnswer;
            
            let bgColor = "bg-slate-700/50 hover:bg-slate-700";
            let borderColor = "border-slate-600/50";
            let textColor = "text-white";
            
            if (isAnswered) {
              if (isCorrect) {
                bgColor = "bg-emerald-500/20";
                borderColor = "border-emerald-500/50";
                textColor = "text-emerald-400";
              } else if (isSelected && !isCorrect) {
                bgColor = "bg-red-500/20";
                borderColor = "border-red-500/50";
                textColor = "text-red-400";
              } else {
                bgColor = "bg-slate-800/50";
                textColor = "text-slate-500";
              }
            } else if (isSelected) {
              bgColor = "bg-blue-500/20";
              borderColor = "border-blue-500/50";
            }
            
            return (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
                disabled={isAnswered}
                className={`
                  w-full p-4 rounded-xl border ${borderColor} ${bgColor} ${textColor}
                  text-left transition-all flex items-center justify-between group
                  ${!isAnswered ? 'cursor-pointer' : 'cursor-default'}
                `}
              >
                <div className="flex items-center gap-4">
                  <span className={`
                    w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm
                    ${isAnswered && isCorrect ? 'bg-emerald-500 text-white' :
                      isAnswered && isSelected && !isCorrect ? 'bg-red-500 text-white' :
                      isSelected ? 'bg-blue-500 text-white' : 'bg-slate-600 text-slate-300'
                    }
                  `}>
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span className="font-medium">{option}</span>
                </div>
                
                {isAnswered && isCorrect && <Check className="w-5 h-5 text-emerald-400" />}
                {isAnswered && isSelected && !isCorrect && <X className="w-5 h-5 text-red-400" />}
              </button>
            );
          })}
        </div>

        {/* Explanation */}
        {isAnswered && (
          <div className={`mt-6 p-4 rounded-xl ${
            selectedAnswer === question.correctAnswer 
              ? 'bg-emerald-500/10 border border-emerald-500/30' 
              : 'bg-amber-500/10 border border-amber-500/30'
          }`}>
            <p className={`font-medium mb-1 ${
              selectedAnswer === question.correctAnswer ? 'text-emerald-400' : 'text-amber-400'
            }`}>
              {selectedAnswer === question.correctAnswer ? "Correct!" : "Explanation:"}
            </p>
            <p className="text-slate-300 text-sm">{question.explanation}</p>
          </div>
        )}

        {/* Next Button */}
        {isAnswered && (
          <button
            onClick={handleNext}
            className="mt-6 w-full py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            {currentQuestion < questions.length - 1 ? (
              <>
                Next Question
                <ChevronRight className="w-5 h-5" />
              </>
            ) : (
              <>
                See Results
                <Trophy className="w-5 h-5" />
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}

// Sample quiz data for Python basics
export const PYTHON_BASICS_QUIZ: QuizQuestion[] = [
  {
    id: "q1",
    question: "What will this code print?",
    code: "x = 5\nprint(x + 3)",
    options: ["5", "8", "53", "Error"],
    correctAnswer: 1,
    explanation: "The variable x holds the value 5. When we add 3 to it (5 + 3), we get 8.",
    difficulty: "easy",
  },
  {
    id: "q2",
    question: "Which of these is a valid variable name in Python?",
    options: ["2nd_place", "my-variable", "first_name", "class"],
    correctAnswer: 2,
    explanation: "Variable names can't start with numbers, can't contain hyphens, and can't be reserved words like 'class'. 'first_name' follows all the rules!",
    difficulty: "easy",
  },
  {
    id: "q3",
    question: "What does the 'print()' function do?",
    options: [
      "Saves data to a file",
      "Displays output on the screen",
      "Creates a new variable",
      "Prints to a physical printer"
    ],
    correctAnswer: 1,
    explanation: "The print() function displays text or values on the screen. It's one of the most basic ways to see output from your program.",
    difficulty: "easy",
  },
  {
    id: "q4",
    question: "What will this code print?",
    code: "name = \"Alice\"\nprint(\"Hello, \" + name)",
    options: ["Hello, Alice", "Hello, name", "Hello, + name", "Error"],
    correctAnswer: 0,
    explanation: "The + operator joins (concatenates) strings together. 'Hello, ' + 'Alice' = 'Hello, Alice'",
    difficulty: "medium",
  },
  {
    id: "q5",
    question: "How many times will this loop run?",
    code: "for i in range(3):\n    print(i)",
    options: ["1 time", "2 times", "3 times", "4 times"],
    correctAnswer: 2,
    explanation: "range(3) generates numbers 0, 1, 2 - that's 3 numbers, so the loop runs 3 times.",
    difficulty: "medium",
  },
];

export const LOOPS_QUIZ: QuizQuestion[] = [
  {
    id: "l1",
    question: "What numbers does range(1, 5) generate?",
    options: ["1, 2, 3, 4, 5", "1, 2, 3, 4", "0, 1, 2, 3, 4", "0, 1, 2, 3, 4, 5"],
    correctAnswer: 1,
    explanation: "range(start, end) generates numbers from start up to (but not including) end. So range(1, 5) gives 1, 2, 3, 4.",
    difficulty: "easy",
  },
  {
    id: "l2",
    question: "What will be printed?",
    code: "for i in range(3):\n    print(i * 2)",
    options: ["0 2 4", "2 4 6", "0 1 2", "1 2 3"],
    correctAnswer: 0,
    explanation: "The loop runs with i = 0, 1, 2. Multiplying each by 2 gives: 0*2=0, 1*2=2, 2*2=4.",
    difficulty: "medium",
  },
  {
    id: "l3",
    question: "Which loop will print numbers 5, 4, 3, 2, 1?",
    options: [
      "for i in range(5, 0): print(i)",
      "for i in range(5, 0, -1): print(i)",
      "for i in range(1, 6): print(i)",
      "for i in range(0, 5): print(5-i)"
    ],
    correctAnswer: 1,
    explanation: "range(5, 0, -1) counts down from 5 to 1 (not including 0). The -1 is the step that makes it count backwards.",
    difficulty: "hard",
  },
  {
    id: "l4",
    question: "What is a 'loop' in programming?",
    options: [
      "A way to skip code",
      "A way to repeat code multiple times",
      "A type of variable",
      "An error in the program"
    ],
    correctAnswer: 1,
    explanation: "A loop is a programming structure that repeats a block of code multiple times. This saves us from writing the same code over and over!",
    difficulty: "easy",
  },
  {
    id: "l5",
    question: "What's wrong with this code?",
    code: "for i in range(5)\n    print(i)",
    options: [
      "Nothing, it's correct",
      "Missing colon (:) after range(5)",
      "Should be 'For' not 'for'",
      "print should be Print"
    ],
    correctAnswer: 1,
    explanation: "In Python, a for loop statement must end with a colon (:). The correct syntax is: for i in range(5):",
    difficulty: "medium",
  },
];
