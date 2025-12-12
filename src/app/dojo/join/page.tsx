"use client";

import { useState } from "react";
import Link from "next/link";

export default function JoinClassPage() {
  const [code, setCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setIsLoading(true);

    try {
      // Validate code format
      if (!code.trim()) {
        setError("Please enter a class code");
        setIsLoading(false);
        return;
      }

      if (code.length !== 6) {
        setError("Class code must be exactly 6 characters");
        setIsLoading(false);
        return;
      }

      // Call Convex function to join class
      // This will be connected once Convex is integrated
      setSuccess(`Successfully joined class ${code.toUpperCase()}!`);
      setCode("");

      // TODO: Navigate to class page once class is joined
      // router.push(`/dojo/${classId}`);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to join class. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="ml-64 min-h-screen bg-background">
      {/* Top Navbar */}
      <nav className="sticky top-0 z-40 bg-card border-b border-border shadow-sm">
        <div className="px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Dojo Classes</h1>
            <p className="text-sm text-muted-foreground mt-1">Join a class to compete with classmates and earn points</p>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-muted rounded-lg transition-colors duration-200">
              🔔
            </button>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-br from-blue-500 to-purple-600 text-white font-bold text-sm cursor-pointer hover:opacity-90 transition-opacity duration-200">
              AJ
            </div>
          </div>
        </div>
      </nav>

      <div className="p-8 max-w-2xl mx-auto">
        {/* Join Form Card */}
        <div className="bg-card rounded-xl border border-border shadow-sm p-8">
          <h2 className="text-2xl font-bold text-foreground mb-6">
            Enter Class Code
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Code Input */}
            <div>
              <label htmlFor="code" className="block text-sm font-medium text-card-foreground mb-2">
                6-Character Class Code
              </label>
              <input
                id="code"
                type="text"
                value={code.toUpperCase()}
                onChange={(e) => setCode(e.target.value.toUpperCase().slice(0, 6))}
                maxLength={6}
                placeholder="ABC123"
                className="w-full px-4 py-3 text-center text-lg font-mono font-bold border-2 border-border rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all uppercase"
                disabled={isLoading}
              />
              <p className="mt-2 text-sm text-muted-foreground">
                Ask your teacher for the class code
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm font-medium text-red-800">{error}</p>
              </div>
            )}

            {/* Success Message */}
            {success && (
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-sm font-medium text-green-800">{success}</p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-4 bg-linear-to-r from-purple-500 to-blue-600 hover:from-purple-600 hover:to-blue-700 text-white font-bold rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
            >
              {isLoading ? "Joining..." : "Join Class"}
            </button>
          </form>

          {/* Divider */}
          <div className="my-6 relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-card text-muted-foreground">or</span>
            </div>
          </div>

          {/* Back to Learn */}
          <Link
            href="/learn"
            className="w-full py-3 px-4 bg-muted hover:bg-accent text-foreground font-bold rounded-lg transition-all text-center"
          >
            Continue Learning
          </Link>
        </div>

        {/* Info Cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="bg-card rounded-xl p-4 border border-border">
            <div className="text-2xl mb-2">🏆</div>
            <h3 className="font-semibold text-foreground text-sm">Earn Points</h3>
            <p className="text-xs text-muted-foreground">
              Complete lessons and exercises to earn class points
            </p>
          </div>
          <div className="bg-card rounded-xl p-4 border border-border">
            <div className="text-2xl mb-2">🥇</div>
            <h3 className="font-semibold text-foreground text-sm">Leaderboard</h3>
            <p className="text-xs text-muted-foreground">
              Climb the class leaderboard and compete with friends
            </p>
          </div>
          <div className="bg-card rounded-xl p-4 border border-border">
            <div className="text-2xl mb-2">👨‍🏫</div>
            <h3 className="font-semibold text-foreground text-sm">Teacher Awards</h3>
            <p className="text-xs text-muted-foreground">
              Earn bonus points from your teacher for great work
            </p>
          </div>
          <div className="bg-card rounded-xl p-4 border border-border">
            <div className="text-2xl mb-2">📊</div>
            <h3 className="font-semibold text-foreground text-sm">Progress</h3>
            <p className="text-xs text-muted-foreground">
              Track your progress and achievements together
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
