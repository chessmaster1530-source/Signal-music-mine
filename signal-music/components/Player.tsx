'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat,
  Repeat1,
  Volume2,
  Volume1,
  VolumeX,
  Heart,
  ListMusic
} from 'lucide-react';
import { usePlayerStore } from '@/store/usePlayerStore';
import { useLibraryStore } from '@/store/useLibraryStore';

function formatTime(sec: number) {
  if (!sec || Number.isNaN(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export default function Player() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [showQueue, setShowQueue] = useState(false);
  const {
    queue,
    currentIndex,
    isPlaying,
    volume,
    shuffle,
    repeat,
    currentTime,
    duration,
    togglePlay,
    playNext,
    playPrev,
    toggleShuffle,
    cycleRepeat,
    setVolume,
    setProgress
  } = usePlayerStore();
  const { toggleLike, isLiked, pushRecent } = useLibraryStore();

  const track = queue[currentIndex];

  // sync play/pause + source
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !track) return;
    if (audio.src !== track.audio) {
      audio.src = track.audio;
      audio.load();
      pushRecent(track);
    }
    if (isPlaying) audio.play().catch(() => {});
    else audio.pause();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [track?.id, isPlaying]);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) audio.volume = volume;
  }, [volume]);

  function handleTimeUpdate() {
    const audio = audioRef.current;
    if (!audio) return;
    setProgress(audio.currentTime, audio.duration || 0);
  }

  function handleEnded() {
    if (repeat === 'one' && audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
      return;
    }
    playNext();
  }

  function handleSeek(e: React.ChangeEvent<HTMLInputElement>) {
    const time = Number(e.target.value);
    if (audioRef.current) audioRef.current.currentTime = time;
    setProgress(time, duration);
  }

  // keyboard shortcuts
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.code === 'Space') {
        e.preventDefault();
        togglePlay();
      } else if (e.code === 'ArrowRight' && e.shiftKey) {
        playNext();
      } else if (e.code === 'ArrowLeft' && e.shiftKey) {
        playPrev();
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [togglePlay, playNext, playPrev]);

  const VolIcon = volume === 0 ? VolumeX : volume < 0.5 ? Volume1 : Volume2;

  return (
    <>
      <audio
        ref={audioRef}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleTimeUpdate}
        onEnded={handleEnded}
      />

      {showQueue && (
        <div className="fixed bottom-24 right-0 z-30 w-full sm:w-96 max-h-[60vh] overflow-y-auto border border-line bg-surface shadow-2xl">
          <div className="sticky top-0 flex items-center justify-between border-b border-line bg-surface px-4 py-3">
            <span className="font-display font-bold text-sm">Очередь</span>
            <button onClick={() => setShowQueue(false)} className="text-muted hover:text-ink text-xs">
              Закрыть
            </button>
          </div>
          {queue.length === 0 && <p className="p-4 text-sm text-muted">Очередь пуста</p>}
          {queue.map((t, i) => (
            <div
              key={`${t.id}-${i}`}
              className={`flex items-center gap-3 px-4 py-2 ${
                i === currentIndex ? 'bg-elevated text-lime' : 'text-ink'
              }`}
            >
              <span className="font-mono text-xs text-muted w-4">{i + 1}</span>
              <div className="relative w-8 h-8 shrink-0 bg-elevated overflow-hidden">
                {t.image && <Image src={t.image} alt="" fill sizes="32px" className="object-cover" />}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium truncate">{t.name}</p>
                <p className="text-[11px] text-muted truncate">{t.artist_name}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="fixed bottom-16 md:bottom-0 left-0 right-0 z-40 border-t border-line bg-surface">
        {/* progress bar (full width, top edge) */}
        <input
          type="range"
          min={0}
          max={duration || 0}
          value={currentTime}
          onChange={handleSeek}
          disabled={!track}
          aria-label="Прогресс трека"
          className="w-full h-[3px] -mt-[1px] disabled:opacity-40"
        />

        <div className="flex items-center gap-4 px-4 py-3">
          {/* track info */}
          <div className="flex items-center gap-3 w-1/3 min-w-0">
            {track ? (
              <>
                <div className="relative w-12 h-12 shrink-0 bg-elevated overflow-hidden">
                  {track.image && (
                    <Image src={track.image} alt="" fill sizes="48px" className="object-cover" />
                  )}
                </div>
                <div className="min-w-0 hidden sm:block">
                  <p className="text-sm font-medium truncate text-ink">{track.name}</p>
                  <p className="text-xs text-muted truncate">{track.artist_name}</p>
                </div>
                <button
                  onClick={() => toggleLike(track)}
                  aria-label="Любимый трек"
                  className="hidden sm:block shrink-0 focus-ring"
                >
                  <Heart
                    size={16}
                    className={isLiked(track.id) ? 'text-magenta' : 'text-muted hover:text-ink'}
                    fill={isLiked(track.id) ? 'currentColor' : 'none'}
                  />
                </button>
              </>
            ) : (
              <p className="text-xs text-muted">Выбери трек, чтобы начать слушать</p>
            )}
          </div>

          {/* controls */}
          <div className="flex flex-1 flex-col items-center gap-1.5">
            <div className="flex items-center gap-4">
              <button
                onClick={toggleShuffle}
                aria-label="Перемешать"
                aria-pressed={shuffle}
                className={`hidden sm:block focus-ring ${shuffle ? 'text-lime' : 'text-muted hover:text-ink'}`}
              >
                <Shuffle size={16} />
              </button>
              <button
                onClick={playPrev}
                aria-label="Предыдущий трек"
                disabled={!track}
                className="text-ink hover:text-lime disabled:text-muted focus-ring"
              >
                <SkipBack size={18} fill="currentColor" />
              </button>
              <button
                onClick={togglePlay}
                aria-label={isPlaying ? 'Пауза' : 'Играть'}
                disabled={!track}
                className="flex h-9 w-9 items-center justify-center bg-lime text-void disabled:bg-muted focus-ring"
              >
                {isPlaying ? (
                  <Pause size={16} fill="currentColor" />
                ) : (
                  <Play size={16} fill="currentColor" className="ml-0.5" />
                )}
              </button>
              <button
                onClick={playNext}
                aria-label="Следующий трек"
                disabled={!track}
                className="text-ink hover:text-lime disabled:text-muted focus-ring"
              >
                <SkipForward size={18} fill="currentColor" />
              </button>
              <button
                onClick={cycleRepeat}
                aria-label="Повтор"
                aria-pressed={repeat !== 'off'}
                className={`hidden sm:block focus-ring ${repeat !== 'off' ? 'text-lime' : 'text-muted hover:text-ink'}`}
              >
                {repeat === 'one' ? <Repeat1 size={16} /> : <Repeat size={16} />}
              </button>
            </div>
            <div className="hidden sm:flex items-center gap-2 font-mono text-[10px] text-muted">
              <span>{formatTime(currentTime)}</span>
              <span>/</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* volume + queue */}
          <div className="hidden md:flex w-1/3 items-center justify-end gap-3">
            <button
              onClick={() => setShowQueue((v) => !v)}
              aria-label="Очередь"
              className={`focus-ring ${showQueue ? 'text-lime' : 'text-muted hover:text-ink'}`}
            >
              <ListMusic size={16} />
            </button>
            <VolIcon size={16} className="text-muted shrink-0" />
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              aria-label="Громкость"
              className="w-24 h-[3px]"
            />
          </div>
        </div>
      </div>
    </>
  );
}
