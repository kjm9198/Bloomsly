"use client";

import { motion } from "framer-motion";
import { Lock, CheckCircle, PlayCircle, Star } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface ClassNode {
  _id: string;
  name: string;
  icon?: string;
  totalLessons: number;
  order: number;
  ageTrack: "junior" | "senior";
}

interface ClassProgressData {
  classId: string;
  status: "locked" | "available" | "in_progress" | "completed";
  lessonsCompleted: number;
  totalLessons: number;
  starsEarned: number;
}

interface SkillTreeMapProps {
  classes: ClassNode[];
  progress: ClassProgressData[];
  ageTrack: "junior" | "senior";
}

export function SkillTreeMap({ classes, progress, ageTrack }: SkillTreeMapProps) {
  const getClassProgress = (classId: string) => {
    return progress?.find(p => p.classId === classId);
  };

  const getNodeStatus = (classData: ClassNode, index: number) => {
    const classProgress = getClassProgress(classData._id);
    if (classProgress) {
      return classProgress.status;
    }
    // If no progress, first class is available, rest are locked
    return index === 0 ? "available" : "locked";
  };

  // Junior Track: Linear path with Z-pattern
  if (ageTrack === "junior") {
    return (
      <div className="relative p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {classes.map((classData, index) => {
            const classProgress = getClassProgress(classData._id);
            const status = getNodeStatus(classData, index);
            const progressPercent = classProgress 
              ? (classProgress.lessonsCompleted / classProgress.totalLessons) * 100 
              : 0;

            return (
              <motion.div
                key={classData._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <ClassNode
                  classData={classData}
                  status={status}
                  progress={progressPercent}
                  starsEarned={classProgress?.starsEarned || 0}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    );
  }

  // Senior Track: Skill tree with branching
  return (
    <div className="relative p-8">
      {/* Core Foundation */}
      <div className="flex justify-center mb-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative"
        >
          {classes[0] && (
            <ClassNode
              classData={classes[0]}
              status={getNodeStatus(classes[0], 0)}
              progress={getClassProgress(classes[0]._id) ? (getClassProgress(classes[0]._id)!.lessonsCompleted / getClassProgress(classes[0]._id)!.totalLessons) * 100 : 0}
              starsEarned={getClassProgress(classes[0]._id)?.starsEarned || 0}
              isCore={true}
            />
          )}
        </motion.div>
      </div>

      {/* Branching Paths */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {classes.slice(1).map((classData, index) => {
          const classProgress = getClassProgress(classData._id);
          const status = getNodeStatus(classData, index + 1);
          const progressPercent = classProgress 
            ? (classProgress.lessonsCompleted / classProgress.totalLessons) * 100 
            : 0;

          return (
            <motion.div
              key={classData._id}
              initial={{ opacity: 0, x: (index % 3 - 1) * 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: (index + 1) * 0.15 }}
            >
              <ClassNode
                classData={classData}
                status={status}
                progress={progressPercent}
                starsEarned={classProgress?.starsEarned || 0}
              />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function ClassNode({ 
  classData, 
  status, 
  progress, 
  starsEarned,
  isCore = false 
}: { 
  classData: ClassNode; 
  status: string; 
  progress: number; 
  starsEarned: number;
  isCore?: boolean;
}) {
  const isLocked = status === "locked";
  const isCompleted = status === "completed";
  const isInProgress = status === "in_progress";
  const isAvailable = status === "available";

  const content = (
    <div
      className={`relative backdrop-blur-md border rounded-2xl p-6 transition-all ${
        isLocked
          ? "opacity-50 grayscale bg-white/5 border-white/10"
          : isCompleted
          ? "bg-emerald-500/10 border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.3)]"
          : isInProgress
          ? "bg-indigo-500/10 border-indigo-500/30 shadow-[0_0_15px_rgba(99,102,241,0.3)]"
          : "bg-white/5 border-white/10 hover:bg-white/10 shadow-[0_0_15px_rgba(139,92,246,0.2)]"
      } ${isCore ? "scale-110" : ""}`}
    >
      {/* Lock Icon for Locked Classes */}
      {isLocked && (
        <div className="absolute top-4 right-4">
          <Lock className="w-6 h-6 text-slate-500" />
        </div>
      )}

      {/* Completed Checkmark */}
      {isCompleted && (
        <div className="absolute top-4 right-4">
          <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center">
            <CheckCircle className="w-5 h-5 text-white" />
          </div>
        </div>
      )}

      {/* Class Icon */}
      <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center ${
        isCompleted ? "bg-emerald-500" :
        isInProgress ? "bg-indigo-500" :
        isAvailable ? "bg-purple-500" :
        "bg-slate-700"
      }`}>
        {isCompleted ? (
          <CheckCircle className="w-8 h-8 text-white" />
        ) : isInProgress ? (
          <PlayCircle className="w-8 h-8 text-white" />
        ) : (
          <Star className="w-8 h-8 text-white" />
        )}
      </div>

      {/* Class Name */}
      <h3 className={`font-black text-lg text-center mb-2 ${
        isLocked ? "text-slate-500" : "text-white"
      }`}>
        {classData.name}
      </h3>

      {/* Progress Bar */}
      {!isLocked && progress > 0 && (
        <div className="mb-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-slate-400">Progress</span>
            <span className="text-xs text-indigo-400 font-semibold">{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      )}

      {/* Stats */}
      <div className="flex items-center justify-center gap-3 text-xs">
        <Badge variant="secondary" className="bg-white/10 text-white border-0">
          {classData.totalLessons} lessons
        </Badge>
        {starsEarned > 0 && (
          <Badge variant="secondary" className="bg-yellow-500/20 text-yellow-400 border-0">
            <Star className="w-3 h-3 mr-1" />
            {starsEarned}
          </Badge>
        )}
      </div>
    </div>
  );

  if (isLocked) {
    return content;
  }

  return (
    <Link href={`/game-hub/${classData._id}`}>
      <motion.div
        whileHover={{ scale: 1.05, y: -4 }}
        whileTap={{ scale: 0.98 }}
        className="cursor-pointer"
      >
        {content}
      </motion.div>
    </Link>
  );
}
