"use client";

import { useState } from "react";
import Link from "next/link";

interface Class {
  id: string;
  name: string;
  code: string;
  studentCount: number;
  createdAt: string;
}

interface Student {
  id: string;
  name: string;
  points: number;
  lessonsCompleted: number;
}

export default function TeacherDashboard() {
  const [classes] = useState<Class[]>([
    {
      id: "class-1",
      name: "English Class A",
      code: "ENG123",
      studentCount: 24,
      createdAt: "2024-01-15",
    },
    {
      id: "class-2",
      name: "Computer Science 101",
      code: "CS001",
      studentCount: 18,
      createdAt: "2024-02-01",
    },
  ]);

  const [selectedClass, setSelectedClass] = useState<Class | null>(
    classes[0] || null
  );
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newClassName, setNewClassName] = useState("");

  // Mock students for selected class
  const students: Student[] = selectedClass
    ? [
        { id: "1", name: "Alex Johnson", points: 2850, lessonsCompleted: 32 },
        { id: "2", name: "Emma Davis", points: 2720, lessonsCompleted: 31 },
        { id: "3", name: "Lucas Martinez", points: 2640, lessonsCompleted: 29 },
        { id: "4", name: "Sophia Wilson", points: 2510, lessonsCompleted: 28 },
      ]
    : [];

  const handleCreateClass = (e: React.FormEvent) => {
    e.preventDefault();
    if (newClassName.trim()) {
      // TODO: Call Convex function to create class
      console.log("Creating class:", newClassName);
      setNewClassName("");
      setShowCreateForm(false);
    }
  };

  return (
    <div className="ml-64 min-h-screen bg-background">
      {/* Top Navbar */}
      <nav className="sticky top-0 z-40 bg-card border-b border-border shadow-sm">
        <div className="px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Teacher Dashboard</h1>
            <p className="text-sm text-muted-foreground mt-1">Manage your classes and monitor student progress</p>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-muted rounded-lg transition-colors duration-200">
              🔔
            </button>
            <button className="p-2 hover:bg-muted rounded-lg transition-colors duration-200">
              ⚙️
            </button>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-br from-blue-500 to-purple-600 text-white font-bold text-sm cursor-pointer hover:opacity-90 transition-opacity duration-200">
              AJ
            </div>
          </div>
        </div>
      </nav>

      <div className="p-8">
        {/* Header */}
        <div className="mb-8"></div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sidebar - Classes */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
              {/* Header */}
              <div className="bg-muted px-6 py-4 border-b border-border">
                <h2 className="font-bold text-foreground">Your Classes</h2>
              </div>

              {/* Classes List */}
              <div className="divide-y divide-border">
                {classes.map((cls) => (
                  <button
                    key={cls.id}
                    onClick={() => setSelectedClass(cls)}
                    className={`w-full text-left px-6 py-4 transition-all ${
                      selectedClass?.id === cls.id
                        ? "bg-indigo-50 border-l-4 border-indigo-500"
                        : "hover:bg-muted"
                    }`}
                  >
                    <p className="font-semibold text-foreground">{cls.name}</p>
                    <p className="text-sm text-muted-foreground">
                      Code: {cls.code} • {cls.studentCount} students
                    </p>
                  </button>
                ))}
              </div>

              {/* Create Class Form */}
              {showCreateForm ? (
                <div className="p-6 border-t border-border space-y-3">
                  <input
                    type="text"
                    value={newClassName}
                    onChange={(e) => setNewClassName(e.target.value)}
                    placeholder="Class name..."
                    className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:border-indigo-500"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={handleCreateClass}
                      className="flex-1 py-2 bg-indigo-500 hover:bg-indigo-600 text-white font-medium rounded-lg transition-colors"
                    >
                      Create
                    </button>
                    <button
                      onClick={() => setShowCreateForm(false)}
                      className="flex-1 py-2 bg-muted hover:bg-accent text-foreground font-medium rounded-lg transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setShowCreateForm(true)}
                  className="w-full px-6 py-3 border-t border-border text-indigo-600 font-medium hover:bg-indigo-50 transition-colors"
                >
                  + Create New Class
                </button>
              )}
            </div>
          </div>

          {/* Main Content - Class Details */}
          <div className="lg:col-span-2">
            {selectedClass ? (
              <div className="space-y-6">
                {/* Class Info Card */}
                <div className="bg-card rounded-xl border border-border shadow-sm p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h2 className="text-2xl font-bold text-foreground">
                        {selectedClass.name}
                      </h2>
                      <p className="text-muted-foreground mt-1">
                        Created on {new Date(selectedClass.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-bold text-indigo-600">
                        {selectedClass.studentCount}
                      </p>
                      <p className="text-sm text-muted-foreground">Students</p>
                    </div>
                  </div>

                  {/* Class Code */}
                  <div className="mt-6 pt-6 border-t border-border">
                    <p className="text-sm font-medium text-card-foreground mb-2">Class Code</p>
                    <div className="flex items-center gap-2">
                      <code className="flex-1 px-4 py-2 bg-muted rounded-lg font-mono font-bold text-lg">
                        {selectedClass.code}
                      </code>
                      <button className="px-4 py-2 bg-muted hover:bg-accent text-foreground font-medium rounded-lg transition-colors">
                        Copy
                      </button>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">
                      Share this code with students to join the class
                    </p>
                  </div>
                </div>

                {/* Students Leaderboard */}
                <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
                  {/* Header */}
                  <div className="bg-muted px-6 py-4 border-b border-border">
                    <h3 className="font-bold text-foreground">Student Progress</h3>
                    <p className="text-card-foreground text-sm mt-1">
                      {students.length} students in this class
                    </p>
                  </div>

                  {/* Students Table */}
                  <div className="divide-y divide-border overflow-x-auto">
                    {students.length > 0 ? (
                      <div>
                        {/* Header Row */}
                        <div className="px-6 py-3 bg-muted border-b border-border grid grid-cols-4 gap-4 text-sm font-semibold text-card-foreground">
                          <div>Student</div>
                          <div className="text-right">Lessons</div>
                          <div className="text-right">Points</div>
                          <div className="text-center">Actions</div>
                        </div>

                        {/* Student Rows */}
                        {students.map((student) => (
                          <div
                            key={student.id}
                            className="px-6 py-4 grid grid-cols-4 gap-4 items-center hover:bg-muted/30 transition-colors"
                          >
                            <div className="font-medium text-foreground">
                              {student.name}
                            </div>
                            <div className="text-right text-card-foreground">
                              {student.lessonsCompleted}
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-indigo-600">
                                {student.points}
                              </p>
                            </div>
                            <div className="text-center">
                              <button className="px-3 py-1 bg-amber-100 hover:bg-amber-200 text-amber-800 text-sm font-medium rounded-lg transition-colors">
                                Award Points
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="px-6 py-12 text-center text-muted-foreground">
                        No students in this class yet
                      </div>
                    )}
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-2 gap-4">
                  <button className="px-6 py-3 bg-card border-2 border-border rounded-lg font-semibold text-foreground hover:bg-muted transition-colors">
                    📊 View Analytics
                  </button>
                  <button className="px-6 py-3 bg-card border-2 border-border rounded-lg font-semibold text-foreground hover:bg-muted transition-colors">
                    📬 Send Message
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-card rounded-2xl shadow-lg border border-border p-12 text-center">
                <p className="text-muted-foreground mb-4">No classes yet</p>
                <button
                  onClick={() => setShowCreateForm(true)}
                  className="px-6 py-3 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold rounded-lg transition-colors"
                >
                  Create Your First Class
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
