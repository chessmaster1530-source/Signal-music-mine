'use client';

import Link from 'next/link';
import { ListMusic, Plus } from 'lucide-react';
import { useLibraryStore } from '@/store/useLibraryStore';
import { useRouter } from 'next/navigation';

export default function PlaylistsOverviewPage() {
  const playlists = useLibraryStore((s) => s.playlists);
  const createPlaylist = useLibraryStore((s) => s.createPlaylist);
  const router = useRouter();

  function handleCreate() {
    const name = window.prompt('Название плейлиста');
    if (name === null) return;
    const pl = createPlaylist(name);
    router.push(`/playlist/${pl.id}`);
  }

  return (
    <div className="px-5 md:px-8 py-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-bold text-ink">Плейлисты</h1>
        <button
          onClick={handleCreate}
          className="flex items-center gap-2 bg-lime text-void px-4 py-2 text-sm font-bold focus-ring"
        >
          <Plus size={14} />
          Новый
        </button>
      </div>

      {playlists.length === 0 ? (
        <p className="text-sm text-muted">Плейлистов пока нет. Создай первый.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {playlists.map((p) => (
            <Link
              key={p.id}
              href={`/playlist/${p.id}`}
              className="bg-surface hover:bg-elevated border border-line p-4 focus-ring"
            >
              <div className="flex h-16 w-16 items-center justify-center bg-elevated border border-line mb-3">
                <ListMusic size={22} className="text-lime" />
              </div>
              <p className="text-sm font-medium text-ink truncate">{p.name}</p>
              <p className="text-xs text-muted mt-0.5">{p.trackIds.length} треков</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
