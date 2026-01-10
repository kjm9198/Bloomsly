"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Medal } from "lucide-react";

interface Student {
  id: string;
  name: string;
  points: number;
  position: number;
  avatar: string;
}

export default function ClassPage({ params }: { params: { id: string } }) {
  // Mock data - will be replaced with Convex queries
  const [classData] = useState({
    id: params.id,
    name: "Mr. Smith's English Class",
    code: "SMITH1",
    studentCount: 24,
    color: "blue",
  });

  const [students] = useState<Student[]>([
    {
      id: "1",
      name: "Alex Johnson",
      points: 2850,
      position: 1,
      avatar: "AJ",
    },
    {
      id: "2",
      name: "Emma Davis",
      points: 2720,
      position: 2,
      avatar: "ED",
    },
    {
      id: "3",
      name: "Lucas Martinez",
      points: 2640,
      position: 3,
      avatar: "LM",
    },
    {
      id: "4",
      name: "Sophia Wilson",
      points: 2510,
      position: 4,
      avatar: "SW",
    },
    {
      id: "5",
      name: "You",
      points: 1250,
      position: 12,
      avatar: "YOU",
    },
  ]);

  const getMedalIcon = (position: number) => {
    switch (position) {
      case 1:
        return <Medal className="w-5 h-5 text-amber-500" />;
      case 2:
        return <Medal className="w-5 h-5 text-slate-400" />;
      case 3:
        return <Medal className="w-5 h-5 text-orange-600" />;
      default:
        return <span className="text-muted-foreground">•</span>;
    }
  };

  const getPositionColor = (position: number) => {
    switch (position) {
      case 1:
        return "bg-yellow-100";
      case 2:
        return "bg-muted";
      case 3:
        return "bg-orange-100";
      default:
        return "bg-card";
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Button variant="ghost" size="sm" asChild className="mb-4">
            <Link href="/learn" className="gap-1 text-blue-600 hover:text-blue-700">
              ← Back to Learning
            </Link>
          </Button>

          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-linear-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-2xl font-bold">
              🥋
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">
                {classData.name}
              </h1>
              <p className="text-card-foreground">Code: {classData.code}</p>
              <p className="text-sm text-muted-foreground">{classData.studentCount} students</p>
            </div>
          </div>
        </div>

        {/* Leaderboard */}
        <div className="bg-card rounded-2xl shadow-lg border border-border overflow-hidden">
          {/* Leaderboard Header */}
          <div className="bg-linear-to-r from-blue-500 to-indigo-600 px-6 py-6 text-white">
            <h2 className="text-2xl font-bold">Class Leaderboard</h2>
            <p className="text-blue-100 text-sm">
              Earn points by completing lessons and exercises
            </p>
          </div>

          {/* Leaderboard Table */}
          <div className="divide-y divide-border">
            {students.map((student, index) => (
              <div
                key={student.id}
                className={`${getPositionColor(student.position)} px-6 py-4 flex items-center justify-between hover:bg-opacity-75 transition-colors`}
              >
                <div className="flex items-center gap-4 flex-1">
                  {/* Position */}
                  <div className="text-2xl font-bold text-foreground w-12 text-center flex items-center justify-center">
                    {getMedalIcon(student.position)}
                  </div>

                  {/* Student Info */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-linear-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-white text-sm font-bold">
                        {student.avatar}
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">
                          {student.name}
                        </p>
                        {index === 4 && (
                          <p className="text-xs text-green-600 font-medium">
                            That&apos;s you!
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Points */}
                <div className="text-right">
                  <p className="text-2xl font-bold text-foreground">
                    {student.points.toLocaleString()}
                  </p>
                  <p className="text-xs text-muted-foreground">points</p>
                </div>
              </div>
            ))}
          </div>

          {/* Leaderboard Footer */}
          <div className="px-6 py-4 bg-muted border-t border-border flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Last updated: Just now
            </p>
            <Button variant="primary" size="sm">
              Refresh
            </Button>
          </div>
        </div>

        {/* Continue Learning CTA */}
        <div className="mt-8">
          <Button variant="primary" size="lg" asChild className="w-full">
            <Link href="/learn">
              Continue Learning to Earn Points
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
