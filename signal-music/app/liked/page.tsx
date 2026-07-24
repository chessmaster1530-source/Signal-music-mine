'use client';

import { Heart, Play, Shuffle } from 'lucide-react';
import { useLibraryStore } from '@/store/useLibraryStore';
import { usePlayerStore } from '@/store/usePlayerStore';
import TrackRow from '@/components/TrackRow';

export default function LikedPage() {
  const { likedIds, likedTracksCache } = useLibraryStore();
  const { playTrack, toggleShuffle, shuffle } = usePlayerStore();
  const tracks = likedIds.map((id) => likedTracksCache[id]).filter(Boolean);

  return (
    <div className="px-5 md:px-8 py-6">
      <header className="mb-6 flex items-end gap-5">
        <div className="flex h-28 w-28 shrink-0 items-center justify-center bg-magenta">
          <Heart size={44} className="text-void" fill="currentColor" />
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-muted mb-1">Плейлист</p>
          <h1 className="font-display text-3xl font-bold text-ink">Любимые треки</h1>
          <p className="text-sm text-muted mt-1">{tracks.length} треков</p>
        </div>
      </header>

      {tracks.length > 0 && (
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={() => playTrack(tracks[0], tracks)}
            className="flex items-center gap-2 bg-lime text-void px-5 py-2.5 text-sm font-bold focus-ring"
          >
            <Play size={14} fill="currentColor" />
            Слушать
          </button>
          <button
            onClick={toggleShuffle}
            className={`flex items-center gap-2 border border-line px-4 py-2.5 text-sm focus-ring ${
              shuffle ? 'text-lime border-lime' : 'text-muted hover:text-ink'
            }`}
          >
            <Shuffle size={14} />
            Перемешать
          </button>
        </div>
      )}

      {tracks.length === 0 ? (
        <p className="text-sm text-muted mt-10">
          Пока пусто. Нажимай на сердечко рядом с треком, чтобы добавить сюда.
        </p>
      ) : (
        <div className="mt-4">
          {tracks.map((t, i) => (
            <TrackRow key={t.id} track={t} index={i} queue={tracks} />
          ))}
        </div>
      )}
    </div>
  );
}
