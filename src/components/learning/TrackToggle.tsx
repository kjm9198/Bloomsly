'use client';

import { TrackConfig } from '@/types/dashboard';

interface TrackToggleProps {
  tracks: TrackConfig[];
  activeTrack: 'english' | 'cs';
  onTrackChange: (trackId: 'english' | 'cs') => void;
}

export default function TrackToggle({ tracks, activeTrack, onTrackChange }: TrackToggleProps) {
  return (
    <div className="inline-flex bg-muted rounded-full p-1">
      {tracks.map((track) => (
        <button
          key={track.id}
          onClick={() => onTrackChange(track.id)}
          className={`
            px-6 py-2 rounded-full font-medium transition-all duration-200
            ${
              activeTrack === track.id
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }
          `}
        >
          {track.name}
        </button>
      ))}
    </div>
  );
}
