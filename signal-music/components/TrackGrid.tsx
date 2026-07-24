'use client';

import Image from 'next/image';
import { Play, Pause } from 'lucide-react';
import { Track } from '@/lib/types';
import { usePlayerStore } from '@/store/usePlayerStore';

export default function TrackGrid({ tracks, title }: { tracks: Track[]; title?: string }) {
  const { playTrack, togglePlay, isPlaying, queue, currentIndex } = usePlayerStore();

  return (
    <div>
      {title && (
        <h2 className="font-display text-lg font-bold text-ink mb-3 px-1">{title}</h2>
      )}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {tracks.map((track) => {
          const active = queue[currentIndex]?.id === track.id;
          return (
            <button
              key={track.id}
              onClick={() => (active ? togglePlay() : playTrack(track, tracks))}
              className="group text-left bg-surface hover:bg-elevated border border-line p-3 transition-colors focus-ring"
            >
              <div className="relative aspect-square w-full mb-3 bg-elevated overflow-hidden">
                {track.image && (
                  <Image
                    src={track.image}
                    alt={track.name}
                    fill
                    sizes="(max-width: 768px) 45vw, 220px"
                    className="object-cover"
                  />
                )}
                <div
                  className={`absolute bottom-2 right-2 flex h-9 w-9 items-center justify-center bg-lime text-void shadow-lg transition-all ${
                    active ? 'opacity-100' : 'opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0'
                  }`}
                >
                  {active && isPlaying ? (
                    <Pause size={15} fill="currentColor" />
                  ) : (
                    <Play size={15} fill="currentColor" className="ml-0.5" />
                  )}
                </div>
              </div>
              <p className={`text-sm font-medium truncate ${active ? 'text-lime' : 'text-ink'}`}>
                {track.name}
              </p>
              <p className="text-xs text-muted truncate mt-0.5">{track.artist_name}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
