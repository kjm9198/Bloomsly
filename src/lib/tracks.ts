// ============================================
// Track Configuration & Types
// Centralized configuration for all learning tracks
// ============================================

export type Track = 'english' | 'cs' | 'vietnamese' | 'polish';

export interface TrackConfig {
  id: Track;
  name: string;
  shortName: string;
  icon: string;
  flag: string;
  color: string;
  bgColor: string;
  hoverColor: string;
  description: string;
}

export const TRACKS: Record<Track, TrackConfig> = {
  english: {
    id: 'english',
    name: 'English',
    shortName: 'EN',
    icon: '🇬🇧',
    flag: '🇬🇧',
    color: 'bg-blue-600',
    bgColor: 'bg-blue-600/20',
    hoverColor: 'hover:bg-blue-600/30',
    description: 'Learn English language skills',
  },
  cs: {
    id: 'cs',
    name: 'Computer Science',
    shortName: 'CS',
    icon: '💻',
    flag: '💻',
    color: 'bg-emerald-600',
    bgColor: 'bg-emerald-600/20',
    hoverColor: 'hover:bg-emerald-600/30',
    description: 'Learn programming and computer science',
  },
  vietnamese: {
    id: 'vietnamese',
    name: 'Tiếng Việt',
    shortName: 'VI',
    icon: '🇻🇳',
    flag: '🇻🇳',
    color: 'bg-rose-600',
    bgColor: 'bg-rose-600/20',
    hoverColor: 'hover:bg-rose-600/30',
    description: 'Học tiếng Việt - Learn Vietnamese',
  },
  polish: {
    id: 'polish',
    name: 'Polski',
    shortName: 'PL',
    icon: '🇵🇱',
    flag: '🇵🇱',
    color: 'bg-red-600',
    bgColor: 'bg-red-600/20',
    hoverColor: 'hover:bg-red-600/30',
    description: 'Ucz się polskiego - Learn Polish',
  },
};

// List of all tracks for iteration
export const ALL_TRACKS: Track[] = ['english', 'cs', 'vietnamese', 'polish'];

// Language tracks only (excluding CS)
export const LANGUAGE_TRACKS: Track[] = ['english', 'vietnamese', 'polish'];

// Get track config by ID
export function getTrackConfig(track: Track): TrackConfig {
  return TRACKS[track];
}

// Get the progress field name for a track
export function getProgressField(track: Track): string {
  const fieldMap: Record<Track, string> = {
    english: 'englishProgress',
    cs: 'csProgress',
    vietnamese: 'vietnameseProgress',
    polish: 'polishProgress',
  };
  return fieldMap[track];
}

// Theme configuration for each track
export const TRACK_THEMES: Record<Track, { heroBg: string; accent: string }> = {
  english: {
    heroBg: 'from-slate-800 via-blue-900 to-purple-900',
    accent: 'from-blue-500 to-purple-600',
  },
  cs: {
    heroBg: 'from-slate-800 via-teal-900 to-emerald-900',
    accent: 'from-green-500 to-teal-600',
  },
  vietnamese: {
    heroBg: 'from-slate-800 via-rose-900 to-pink-900',
    accent: 'from-rose-500 to-pink-600',
  },
  polish: {
    heroBg: 'from-slate-800 via-red-900 to-rose-900',
    accent: 'from-red-500 to-rose-600',
  },
};
