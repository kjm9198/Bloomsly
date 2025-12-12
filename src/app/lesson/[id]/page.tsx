"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { LESSONS_CONFIG } from "@/config/exercises";
import { formatTime, getDifficultyColor, getDifficultyBgColor } from "@/lib/utils";
import { Lesson } from "@/types";

export default function LessonPage() {
  const params = useParams();
  const router = useRouter();
  const lessonId = params.id as string;

  // Find the lesson - in a real app, this would be a database query
  let lesson: Lesson | undefined;

  for (const lessonsArray of Object.values(LESSONS_CONFIG)) {
    const found = lessonsArray.find((l) => l.id === lessonId);
    if (found) {
      lesson = {
        ...found,
        levelId: Object.entries(LESSONS_CONFIG).find(
          ([, lessons]) =>
            lessons.some((l) => l.id === lessonId)
        )?.[0] || "",
        exercises: [],
      };
      break;
    }
  }

  if (!lesson) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4">
        <h1 className="text-2xl font-bold text-foreground mb-4">Lesson not found</h1>
        <Link
          href="/learn"
          className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-6 py-2 font-semibold text-white hover:bg-blue-700 transition-colors"
        >
          ← Back to Learning Path
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-background to-muted">
      {/* Sticky Header */}
      <div className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div>
            <Link href="/learn" className="text-blue-600 hover:text-blue-700 font-medium">
              ← Learning Path
            </Link>
            <h2 className="text-xl font-bold text-foreground mt-1">{lesson.title}</h2>
          </div>
          <button
            onClick={() => router.push("/learn")}
            className="text-muted-foreground hover:text-foreground">
          >
            ✕
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Lesson Header Card */}
        <div className={`rounded-xl border-2 p-6 mb-8 ${getDifficultyBgColor(lesson.difficulty)} border-border`}>
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground">{lesson.title}</h1>
              <p className="text-card-foreground mt-2">{lesson.description}</p>
            </div>
            <span
              className={`inline-block rounded-lg px-3 py-2 text-sm font-semibold ${getDifficultyBgColor(
                lesson.difficulty
              )} ${getDifficultyColor(lesson.difficulty)}`}
            >
              {lesson.difficulty.charAt(0).toUpperCase() +
                lesson.difficulty.slice(1)}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <div>
              <p className="text-sm text-muted-foreground">Topic</p>
              <p className="font-semibold text-foreground">{lesson.topic}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Duration</p>
              <p className="font-semibold text-foreground">
                {formatTime(lesson.estimatedDuration)}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Exercises</p>
              <p className="font-semibold text-foreground">
                {lesson.exercises.length || "TBD"}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Status</p>
              <p className="font-semibold text-blue-600">In Progress</p>
            </div>
          </div>
        </div>

        {/* Lesson Content */}
        <div className="space-y-8">
          {/* Introduction Section */}
          <section className="rounded-lg bg-card p-6 shadow-sm border border-border">
            <h2 className="text-2xl font-bold text-foreground mb-4">📚 Introduction</h2>
            <p className="text-card-foreground leading-relaxed mb-4">
              In this lesson, you will learn about {lesson.topic.toLowerCase()} and how to
              apply these concepts in real-world scenarios. This is an essential topic for
              mastering English and IT skills.
            </p>
            <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
              <div className="rounded-lg bg-blue-50 p-4">
                <h3 className="font-semibold text-foreground mb-2">Key Concepts</h3>
                <ul className="text-sm text-card-foreground space-y-1">
                  <li>• Core principle 1</li>
                  <li>• Core principle 2</li>
                  <li>• Core principle 3</li>
                </ul>
              </div>
              <div className="rounded-lg bg-emerald-50 p-4">
                <h3 className="font-semibold text-foreground mb-2">Learning Outcomes</h3>
                <ul className="text-sm text-card-foreground space-y-1">
                  <li>✓ Understand the fundamentals</li>
                  <li>✓ Apply in practice</li>
                  <li>✓ Solve real problems</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Exercises Section (Placeholder) */}
          <section className="rounded-lg bg-card p-6 shadow-sm border border-border">
            <h2 className="text-2xl font-bold text-foreground mb-4">💪 Exercises</h2>
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="rounded-lg border-2 border-border p-4 bg-muted hover:bg-accent transition-colors cursor-pointer"
                >
                  <h3 className="font-semibold text-foreground">
                    Exercise {i}: Multiple Choice Question
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Test your understanding with this interactive exercise
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">~3 min</span>
                    <span className="text-blue-600 font-semibold">Start →</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Resources Section */}
          <section className="rounded-lg bg-card p-6 shadow-sm border border-border">
            <h2 className="text-2xl font-bold text-foreground mb-4">📖 Resources</h2>
            <ul className="space-y-2 text-card-foreground">
              <li className="flex items-center gap-2">
                <span>📄</span>
                <span>Lesson notes and documentation</span>
              </li>
              <li className="flex items-center gap-2">
                <span>🎥</span>
                <span>Related video tutorials</span>
              </li>
              <li className="flex items-center gap-2">
                <span>🔗</span>
                <span>External reference materials</span>
              </li>
            </ul>
          </section>

          {/* Action Buttons */}
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
            <Link
              href="/learn"
              className="inline-flex items-center justify-center rounded-lg border-2 border-border px-6 py-3 font-semibold text-foreground hover:bg-muted transition-all">
            >
              ← Back to Path
            </Link>
            <button className="inline-flex items-center justify-center rounded-lg bg-linear-to-r from-blue-500 to-blue-600 px-8 py-3 font-semibold text-white shadow-lg hover:shadow-xl transition-all hover:scale-105">
              Start Exercises →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
