'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ListMusic, Play, Shuffle, Pencil, Trash2 } from 'lucide-react';
import { useLibraryStore } from '@/store/useLibraryStore';
import { usePlayerStore } from '@/store/usePlayerStore';
import { getTracksByIds } from '@/lib/jamendo';
import { Track } from '@/lib/types';
import TrackRow from '@/components/TrackRow';

export default function PlaylistPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const { playlists, removeFromPlaylist, renamePlaylist, deletePlaylist, likedTracksCache } =
    useLibraryStore();
  const { playTrack, toggleShuffle, shuffle } = usePlayerStore();
  const [tracks, setTracks] = useState<Track[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const playlist = playlists.find((p) => p.id === id);

  useEffect(() => {
    if (!playlist) return;
    const cached = playlist.trackIds.map((tid) => likedTracksCache[tid]).filter(Boolean);
    const missingIds = playlist.trackIds.filter((tid) => !likedTracksCache[tid]);

    if (missingIds.length === 0) {
      setTracks(cached);
      setLoading(false);
      return;
    }
    setLoading(true);
    getTracksByIds(missingIds)
      .then((fetched) => {
        const order = playlist.trackIds
          .map((tid) => cached.find((t) => t.id === tid) || fetched.find((t) => t.id === tid))
          .filter(Boolean) as Track[];
        setTracks(order);
      })
      .catch((e) => setError((e as Error).message))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playlist?.trackIds.join(',')]);

  if (!playlist) {
    return (
      <div className="px-5 md:px-8 py-16">
        <p className="text-sm text-muted">Плейлист не найден.</p>
      </div>
    );
  }

  function handleRename() {
    const name = window.prompt('Новое название', playlist!.name);
    if (name) renamePlaylist(playlist!.id, name);
  }

  function handleDelete() {
    if (window.confirm(`Удалить плейлист «${playlist!.name}»?`)) {
      deletePlaylist(playlist!.id);
      router.push('/');
    }
  }

  return (
    <div className="px-5 md:px-8 py-6">
      <header className="mb-6 flex items-end gap-5">
        <div className="flex h-28 w-28 shrink-0 items-center justify-center bg-elevated border border-line">
          <ListMusic size={40} className="text-lime" />
        </div>
        <div className="min-w-0">
          <p className="font-mono text-xs uppercase tracking-widest text-muted mb-1">Плейлист</p>
          <h1 className="font-display text-3xl font-bold text-ink truncate">{playlist.name}</h1>
          <p className="text-sm text-muted mt-1">{tracks.length} треков</p>
        </div>
      </header>

      <div className="flex items-center gap-3 mb-4">
        <button
          onClick={() => tracks[0] && playTrack(tracks[0], tracks)}
          disabled={tracks.length === 0}
          className="flex items-center gap-2 bg-lime text-void px-5 py-2.5 text-sm font-bold disabled:opacity-40 focus-ring"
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
        </button>
        <button
          onClick={handleRename}
          className="flex items-center gap-2 border border-line px-4 py-2.5 text-sm text-muted hover:text-ink focus-ring"
        >
          <Pencil size={14} />
        </button>
        <button
          onClick={handleDelete}
          className="flex items-center gap-2 border border-line px-4 py-2.5 text-sm text-muted hover:text-magenta focus-ring"
        >
          <Trash2 size={14} />
        </button>
      </div>

      {error && <p className="text-sm text-magenta mt-4">{error}</p>}
      {loading && <p className="text-sm text-muted mt-6">Загрузка…</p>}

      {!loading && tracks.length === 0 && (
        <p className="text-sm text-muted mt-10">
          Плейлист пуст. Найди треки на странице поиска и добавь их через меню «⋯».
        </p>
      )}

      {!loading && tracks.length > 0 && (
        <div className="mt-4">
          {tracks.map((t, i) => (
            <TrackRow
              key={t.id}
              track={t}
              index={i}
              queue={tracks}
              onRemove={() => removeFromPlaylist(playlist!.id, t.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
