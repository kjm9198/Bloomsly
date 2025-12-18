// Example: Using authentication in your pages
// This file shows how to integrate Clerk + Convex into your existing components

import { useCurrentUser, useTrackProgress } from '../src/hooks/use-current-user';
import { useUser, UserButton, SignOutButton } from '@clerk/nextjs';
import { useMutation, useQuery } from 'convex/react';
import { api } from '../convex/_generated/api';
import Link from 'next/link';
import type { Doc } from '../convex/_generated/dataModel';

// ============================================
// Example 1: Get Current User Data
// ============================================
export function UserProfileExample() {
  const { user, isLoading } = useCurrentUser();
  
  if (isLoading) return <div>Loading...</div>;
  if (!user) return <div>Please sign in</div>;
  
  return (
    <div>
      <h1>Welcome, {user.displayName}!</h1>
      <p>Email: {user.email}</p>
      <p>Level: {user.englishTrackProgress.currentLevel}</p>
      <p>XP: {user.englishTrackProgress.totalXP}</p>
      <p>Streak: {user.englishTrackProgress.currentStreak} days</p>
      
      {/* Clerk User Button (shows profile, sign out) */}
      <UserButton afterSignOutUrl="/" />
    </div>
  );
}

// ============================================
// Example 2: Get Track Progress
// ============================================
export function TrackProgressExample() {
  const englishProgress = useTrackProgress('english');
  const csProgress = useTrackProgress('cs');
  
  return (
    <div>
      <h2>English Track</h2>
      <p>Level: {englishProgress?.currentLevel}</p>
      <p>XP: {englishProgress?.totalXP}</p>
      
      <h2>CS Track</h2>
      <p>Level: {csProgress?.currentLevel}</p>
      <p>XP: {csProgress?.totalXP}</p>
    </div>
  );
}

// ============================================
// Example 3: Update User Progress (Mutation)
// ============================================
export function CompleteLesson() {
  const { user } = useCurrentUser();
  
  const completeLessonMutation = useMutation(api.functions.completeLesson);
  
  const handleCompleteLesson = async () => {
    if (!user) return;
    
    await completeLessonMutation({
      userId: user._id,
      lessonId: "eng-1-1",
      classId: "eng-1",
      track: "english",
      lessonType: "theory",
      score: 95,
      timeSpent: 300,
    });
  };
  
  return (
    <button onClick={handleCompleteLesson}>
      Complete Lesson
    </button>
  );
}

// ============================================
// Example 4: Query Lesson Progress
// ============================================
export function LessonProgressExample() {
  const { user } = useCurrentUser();
  
  const lessonProgress = useQuery(
    api.functions.getLessonProgress,
    user ? { userId: user._id, track: "english" } : "skip"
  );
  
  return (
    <div>
      <h2>Your Lessons</h2>
      {lessonProgress?.map((lesson: Doc<"lessonProgress">) => (
        <div key={lesson._id}>
          <p>Lesson: {lesson.lessonId}</p>
          <p>Status: {lesson.status}</p>
          <p>Score: {lesson.score}%</p>
        </div>
      ))}
    </div>
  );
}

// ============================================
// Example 5: Protect a Page (Server Component)
// ============================================
// app/protected-page/page.tsx
import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';

export default async function ProtectedPage() {
  const { userId } = await auth();
  
  if (!userId) {
    redirect('/auth/sign-in');
  }
  
  return (
    <div>
      <h1>Protected Content</h1>
      <p>Only authenticated users can see this</p>
    </div>
  );
}

// ============================================
// Example 6: Sign Out Button
// ============================================
export function SignOutExample() {
  return (
    <SignOutButton>
      <button className="px-4 py-2 bg-red-500 text-white rounded">
        Sign Out
      </button>
    </SignOutButton>
  );
}

// ============================================
// Example 7: Conditional Rendering
// ============================================
export function ConditionalExample() {
  const { isSignedIn, user } = useUser();
  
  if (!isSignedIn) {
    return (
      <div>
        <Link href="/auth/sign-in">Sign In</Link>
        <Link href="/auth/sign-up">Sign Up</Link>
      </div>
    );
  }
  
  return (
    <div>
      <p>Welcome back, {user.firstName}!</p>
      <UserButton />
    </div>
  );
}

// ============================================
// Example 8: Update User XP
// ============================================
// Note: addXPToTrack function needs to be implemented in convex/functions.ts
// export function AddXPExample() {
//   const { user } = useCurrentUser();
//   const addXP = useMutation(api.functions.addXPToTrack);
//   
//   const handleAddXP = async (amount: number) => {
//     if (!user) return;
//     
//     await addXP({
//       userId: user._id,
//       track: "english",
//       xpAmount: amount,
//     });
//   };
//   
//   return (
//     <button onClick={() => handleAddXP(50)}>
//       Earn 50 XP
//     </button>
//   );
// }

// ============================================
// Example 9: Join Dojo Class
// ============================================
export function JoinClassExample() {
  const { user } = useCurrentUser();
  const joinClass = useMutation(api.functions.joinDojoClass);
  
  const handleJoinClass = async (classCode: string) => {
    if (!user) return;
    
    try {
      await joinClass({
        studentId: user._id,
        classCode: classCode.toUpperCase(),
      });
      alert('Successfully joined class!');
    } catch {
      alert('Failed to join class');
    }
  };
  
  return (
    <div>
      <input 
        type="text" 
        placeholder="Enter class code"
        id="classCode"
      />
      <button onClick={() => {
        const code = (document.getElementById('classCode') as HTMLInputElement).value;
        handleJoinClass(code);
      }}>
        Join Class
      </button>
    </div>
  );
}

// ============================================
// Example 10: Get All Dojo Classes
// ============================================
export function MyClassesExample() {
  const { user } = useCurrentUser();
  
  const myClasses = useQuery(
    api.functions.getStudentDojoClasses,
    user ? { studentId: user._id } : "skip"
  );
  
  return (
    <div>
      <h2>My Dojo Classes</h2>
      {myClasses?.map((dojoClass: Doc<"dojoClasses">) => (
        <div key={dojoClass._id}>
          <h3>{dojoClass.name}</h3>
          <p>Code: {dojoClass.classCode}</p>
          <p>Students: {dojoClass.studentIds.length}</p>
        </div>
      ))}
    </div>
  );
}

// ============================================
// QUICK REFERENCE:
// ============================================

// Clerk Hooks (Client Components):
// - useUser() → Get Clerk user data
// - useAuth() → Get auth state
// - useClerk() → Access Clerk instance

// Convex Hooks (Client Components):
// - useQuery(api.function, args) → Query data
// - useMutation(api.function) → Update data
// - useAction(api.function) → Run actions

// Custom Hooks:
// - useCurrentUser() → Get synced Convex user
// - useTrackProgress(track) → Get track progress

// Server Components:
// - auth() from @clerk/nextjs/server → Get user ID
// - currentUser() → Get full Clerk user

// Protection:
// - Middleware already protects: /learn, /profile, /dojo, etc.
// - Public routes: /, /auth/*, /api/webhook/*
