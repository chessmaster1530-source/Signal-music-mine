'use client';

import { useEffect, useState } from 'react';
import { Search as SearchIcon, Loader2 } from 'lucide-react';
import { searchTracks, GENRE_TAGS } from '@/lib/jamendo';
import { Track } from '@/lib/types';
import TrackGrid from './TrackGrid';

export default function SearchClient() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Track[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }
    setLoading(true);
    setError(null);
    const handle = setTimeout(async () => {
      try {
        const tracks = await searchTracks(query);
        setResults(tracks);
      } catch (e) {
        setError((e as Error).message);
      } finally {
        setLoading(false);
      }
    }, 400);
    return () => clearTimeout(handle);
  }, [query]);

  return (
    <div className="px-5 md:px-8 py-6 space-y-8">
      <div className="relative max-w-xl">
        <SearchIcon
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
        />
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Найти трек или исполнителя"
          className="w-full bg-elevated border border-line pl-10 pr-4 py-3 text-sm text-ink placeholder:text-muted focus-ring outline-none"
        />
        {loading && (
          <Loader2
            size={16}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-lime animate-spin"
          />
        )}
      </div>

      {error && <p className="text-sm text-magenta">{error}</p>}

      {!query && (
        <div>
          <h2 className="font-display text-lg font-bold text-ink mb-3">Жанры</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {GENRE_TAGS.map((tag, i) => (
              <button
                key={tag}
                onClick={() => setQuery(tag)}
                className="aspect-[2/1] flex items-end p-4 font-display font-bold text-lg capitalize text-void focus-ring"
                style={{
                  background: i % 2 === 0 ? '#C6FF3D' : '#FF2E9A'
                }}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      )}

      {query && !loading && results.length === 0 && !error && (
        <p className="text-sm text-muted">Ничего не найдено по запросу «{query}»</p>
      )}

      {results.length > 0 && <TrackGrid tracks={results} title={`Результаты: «${query}»`} />}
    </div>
  );
}
