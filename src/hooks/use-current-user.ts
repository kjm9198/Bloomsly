'use client';

import { useQuery } from 'convex/react';
import { api } from '@/../convex/_generated/api';
import { useUser } from '@clerk/nextjs';

/**
 * Hook to get the current user's data from Convex
 * Automatically synced with Clerk authentication
 */
export function useCurrentUser() {
  const { user: clerkUser } = useUser();
  
  const convexUser = useQuery(
    api.functions.getUserByClerkId,
    clerkUser?.id ? { clerkId: clerkUser.id } : 'skip'
  );

  return {
    user: convexUser,
    isLoading: convexUser === undefined,
    clerkUser,
  };
}

/**
 * Hook to get user's progress for a specific track
 */
export function useTrackProgress(track: 'english' | 'cs') {
  const { user } = useCurrentUser();
  
  if (!user) return null;
  
  return track === 'english' ? user.englishTrackProgress : user.csTrackProgress;
}
