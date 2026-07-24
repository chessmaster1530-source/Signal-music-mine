import { create } from 'zustand';
import { Track } from '@/lib/types';

type RepeatMode = 'off' | 'all' | 'one';

interface PlayerState {
  queue: Track[];
  originalQueue: Track[];
  currentIndex: number;
  isPlaying: boolean;
  volume: number;
  shuffle: boolean;
  repeat: RepeatMode;
  currentTime: number;
  duration: number;

  playTrack: (track: Track, contextQueue?: Track[]) => void;
  togglePlay: () => void;
  playNext: () => void;
  playPrev: () => void;
  toggleShuffle: () => void;
  cycleRepeat: () => void;
  setVolume: (v: number) => void;
  setProgress: (time: number, duration: number) => void;
  seekTo: (time: number) => number;
  addToQueue: (track: Track) => void;
}

function shuffleArray<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const usePlayerStore = create<PlayerState>((set, get) => ({
  queue: [],
  originalQueue: [],
  currentIndex: -1,
  isPlaying: false,
  volume: 0.8,
  shuffle: false,
  repeat: 'off',
  currentTime: 0,
  duration: 0,

  playTrack: (track, contextQueue) => {
    const base = contextQueue && contextQueue.length > 0 ? contextQueue : [track];
    const queue = get().shuffle ? shuffleArray(base) : base;
    const idx = queue.findIndex((t) => t.id === track.id);
    set({
      originalQueue: base,
      queue,
      currentIndex: idx >= 0 ? idx : 0,
      isPlaying: true,
      currentTime: 0
    });
  },

  togglePlay: () => set((s) => ({ isPlaying: s.queue.length > 0 ? !s.isPlaying : false })),

  playNext: () => {
    const { queue, currentIndex, repeat } = get();
    if (queue.length === 0) return;
    if (currentIndex >= queue.length - 1) {
      if (repeat === 'all') set({ currentIndex: 0, isPlaying: true, currentTime: 0 });
      else set({ isPlaying: false });
      return;
    }
    set({ currentIndex: currentIndex + 1, isPlaying: true, currentTime: 0 });
  },

  playPrev: () => {
    const { queue, currentIndex } = get();
    if (queue.length === 0) return;
    if (currentIndex <= 0) {
      set({ currentTime: 0 });
      return;
    }
    set({ currentIndex: currentIndex - 1, isPlaying: true, currentTime: 0 });
  },

  toggleShuffle: () => {
    const { shuffle, originalQueue, queue, currentIndex } = get();
    const current = queue[currentIndex];
    if (!shuffle) {
      const shuffled = shuffleArray(originalQueue);
      const idx = shuffled.findIndex((t) => t.id === current?.id);
      set({ shuffle: true, queue: shuffled, currentIndex: idx >= 0 ? idx : 0 });
    } else {
      const idx = originalQueue.findIndex((t) => t.id === current?.id);
      set({ shuffle: false, queue: originalQueue, currentIndex: idx >= 0 ? idx : 0 });
    }
  },

  cycleRepeat: () =>
    set((s) => ({
      repeat: s.repeat === 'off' ? 'all' : s.repeat === 'all' ? 'one' : 'off'
    })),

  setVolume: (v) => set({ volume: Math.max(0, Math.min(1, v)) }),

  setProgress: (currentTime, duration) => set({ currentTime, duration }),

  seekTo: (time) => {
    set({ currentTime: time });
    return time;
  },

  addToQueue: (track) =>
    set((s) => ({
      queue: [...s.queue, track],
      originalQueue: [...s.originalQueue, track]
    }))
}));
