'use client';

import { useQuery, useMutation } from 'convex/react';
import { useUser } from '@clerk/nextjs';
import { api } from '@/../convex/_generated/api';
import { useEffect } from 'react';

/**
 * Hook to get the current user's data from Convex
 * Automatically syncs with Clerk authentication
 * Creates user in Convex if they don't exist yet
 */
export function useCurrentUser() {
  const { user: clerkUser, isLoaded: clerkLoaded } = useUser();
  const convexUser = useQuery(api.functions.getCurrentUser);
  const syncUser = useMutation(api.functions.syncCurrentUser);

  // Auto-sync user to Convex when signed in
  useEffect(() => {
    if (clerkLoaded && clerkUser && convexUser === null) {
      // User is signed in to Clerk but doesn't exist in Convex - sync them
      syncUser();
    }
  }, [clerkLoaded, clerkUser, convexUser, syncUser]);

  return {
    user: convexUser,
    isLoading: convexUser === undefined || (!clerkLoaded && clerkUser !== null),
  };
}

/**
 * Hook to get user's progress (single track system)
 */
export function useProgress() {
  const { user } = useCurrentUser();
  
  if (!user) return null;
  
  return user.progress;
}
