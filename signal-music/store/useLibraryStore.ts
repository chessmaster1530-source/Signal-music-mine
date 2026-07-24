import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Track, Playlist } from '@/lib/types';

interface LibraryState {
  likedIds: string[];
  likedTracksCache: Record<string, Track>;
  playlists: Playlist[];
  recentIds: string[];

  toggleLike: (track: Track) => void;
  isLiked: (id: string) => boolean;

  createPlaylist: (name: string) => Playlist;
  deletePlaylist: (id: string) => void;
  renamePlaylist: (id: string, name: string) => void;
  addToPlaylist: (playlistId: string, track: Track) => void;
  removeFromPlaylist: (playlistId: string, trackId: string) => void;

  pushRecent: (track: Track) => void;
}

export const useLibraryStore = create<LibraryState>()(
  persist(
    (set, get) => ({
      likedIds: [],
      likedTracksCache: {},
      playlists: [],
      recentIds: [],

      toggleLike: (track) => {
        const liked = get().likedIds.includes(track.id);
        set((s) => ({
          likedIds: liked ? s.likedIds.filter((id) => id !== track.id) : [track.id, ...s.likedIds],
          likedTracksCache: { ...s.likedTracksCache, [track.id]: track }
        }));
      },
      isLiked: (id) => get().likedIds.includes(id),

      createPlaylist: (name) => {
        const playlist: Playlist = {
          id: `pl_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
          name: name.trim() || 'Новый плейлист',
          createdAt: Date.now(),
          trackIds: []
        };
        set((s) => ({ playlists: [playlist, ...s.playlists] }));
        return playlist;
      },
      deletePlaylist: (id) => set((s) => ({ playlists: s.playlists.filter((p) => p.id !== id) })),
      renamePlaylist: (id, name) =>
        set((s) => ({
          playlists: s.playlists.map((p) => (p.id === id ? { ...p, name } : p))
        })),
      addToPlaylist: (playlistId, track) =>
        set((s) => ({
          playlists: s.playlists.map((p) =>
            p.id === playlistId && !p.trackIds.includes(track.id)
              ? { ...p, trackIds: [...p.trackIds, track.id] }
              : p
          ),
          likedTracksCache: { ...s.likedTracksCache, [track.id]: track }
        })),
      removeFromPlaylist: (playlistId, trackId) =>
        set((s) => ({
          playlists: s.playlists.map((p) =>
            p.id === playlistId ? { ...p, trackIds: p.trackIds.filter((id) => id !== trackId) } : p
          )
        })),

      pushRecent: (track) =>
        set((s) => ({
          recentIds: [track.id, ...s.recentIds.filter((id) => id !== track.id)].slice(0, 30),
          likedTracksCache: { ...s.likedTracksCache, [track.id]: track }
        }))
    }),
    { name: 'signal-library' }
  )
);
