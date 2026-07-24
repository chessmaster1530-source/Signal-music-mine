'use client';

import Image from 'next/image';
import { Play, Pause, Heart, Plus, MoreHorizontal, Trash2 } from 'lucide-react';
import { Track } from '@/lib/types';
import { usePlayerStore } from '@/store/usePlayerStore';
import { useLibraryStore } from '@/store/useLibraryStore';
import { useState, useRef, useEffect } from 'react';

function formatTime(sec: number) {
  if (!sec || Number.isNaN(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export default function TrackRow({
  track,
  index,
  queue,
  onRemove
}: {
  track: Track;
  index: number;
  queue: Track[];
  onRemove?: () => void;
}) {
  const { playTrack, togglePlay, isPlaying, queue: activeQueue, currentIndex } = usePlayerStore();
  const { toggleLike, isLiked, playlists, addToPlaylist } = useLibraryStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const active = activeQueue[currentIndex]?.id === track.id;
  const liked = isLiked(track.id);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    }
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  function handlePlay() {
    if (active) togglePlay();
    else playTrack(track, queue);
  }

  return (
    <div
      className={`group grid grid-cols-[32px_1fr_auto] md:grid-cols-[32px_1fr_140px_100px] items-center gap-4 px-3 py-2 transition-colors ${
        active ? 'bg-elevated' : 'hover:bg-elevated/60'
      }`}
    >
      <button
        onClick={handlePlay}
        aria-label={active && isPlaying ? 'Пауза' : 'Играть'}
        className="flex items-center justify-center text-muted hover:text-lime focus-ring"
      >
        {active && isPlaying ? (
          <Pause size={16} className="text-lime" fill="currentColor" />
        ) : (
          <>
            <span className={`font-mono text-xs ${active ? 'text-lime' : 'group-hover:hidden'}`}>
              {index + 1}
            </span>
            <Play size={14} className="hidden group-hover:block" fill="currentColor" />
          </>
        )}
      </button>

      <button onClick={handlePlay} className="flex items-center gap-3 min-w-0 text-left focus-ring">
        <div className="relative w-10 h-10 shrink-0 bg-elevated overflow-hidden">
          {track.image && (
            <Image src={track.image} alt="" fill sizes="40px" className="object-cover" />
          )}
        </div>
        <div className="min-w-0">
          <p className={`text-sm font-medium truncate ${active ? 'text-lime' : 'text-ink'}`}>
            {track.name}
          </p>
          <p className="text-xs text-muted truncate">{track.artist_name}</p>
        </div>
      </button>

      <p className="hidden md:block text-xs text-muted truncate">{track.album_name}</p>

      <div className="flex items-center justify-end gap-3">
        <button
          onClick={() => toggleLike(track)}
          aria-label={liked ? 'Убрать из любимых' : 'Добавить в любимые'}
          className="focus-ring"
        >
          <Heart
            size={16}
            className={liked ? 'text-magenta' : 'text-muted hover:text-ink'}
            fill={liked ? 'currentColor' : 'none'}
          />
        </button>
        <span className="hidden md:inline font-mono text-xs text-muted w-10 text-right">
          {formatTime(track.duration)}
        </span>
        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Ещё"
            className="text-muted hover:text-ink focus-ring"
          >
            <MoreHorizontal size={16} />
          </button>
          {menuOpen && (
            <div className="absolute right-0 top-6 z-20 w-56 border border-line bg-elevated shadow-xl py-1">
              <p className="px-3 py-1.5 text-[10px] uppercase tracking-wider text-muted font-mono">
                Добавить в плейлист
              </p>
              {playlists.length === 0 && (
                <p className="px-3 py-1.5 text-xs text-muted">Нет плейлистов</p>
              )}
              {playlists.map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    addToPlaylist(p.id, track);
                    setMenuOpen(false);
                  }}
                  className="flex w-full items-center gap-2 px-3 py-1.5 text-xs text-ink hover:bg-surface text-left"
                >
                  <Plus size={12} />
                  {p.name}
                </button>
              ))}
              {onRemove && (
                <button
                  onClick={() => {
                    onRemove();
                    setMenuOpen(false);
                  }}
                  className="flex w-full items-center gap-2 px-3 py-1.5 text-xs text-magenta hover:bg-surface text-left border-t border-line mt-1"
                >
                  <Trash2 size={12} />
                  Удалить из плейлиста
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
