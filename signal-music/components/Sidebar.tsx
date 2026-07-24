'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Home, Search, Heart, Plus, ListMusic } from 'lucide-react';
import Logo from './Logo';
import { useLibraryStore } from '@/store/useLibraryStore';

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const playlists = useLibraryStore((s) => s.playlists);
  const createPlaylist = useLibraryStore((s) => s.createPlaylist);

  const nav = [
    { href: '/', label: 'Главная', icon: Home },
    { href: '/search', label: 'Поиск', icon: Search }
  ];

  function handleCreate() {
    const name = window.prompt('Название плейлиста');
    if (name === null) return;
    const pl = createPlaylist(name);
    router.push(`/playlist/${pl.id}`);
  }

  return (
    <aside className="hidden md:flex w-64 shrink-0 flex-col border-r border-line bg-surface">
      <div className="px-5 py-6">
        <Link href="/">
          <Logo />
        </Link>
      </div>

      <nav className="px-3 space-y-1">
        {nav.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 text-sm font-medium transition-colors focus-ring ${
                active ? 'bg-elevated text-lime' : 'text-muted hover:text-ink hover:bg-elevated/60'
              }`}
            >
              <Icon size={18} strokeWidth={2.25} />
              {item.label}
            </Link>
          );
        })}
        <Link
          href="/liked"
          className={`flex items-center gap-3 px-3 py-2.5 text-sm font-medium transition-colors focus-ring ${
            pathname === '/liked' ? 'bg-elevated text-magenta' : 'text-muted hover:text-ink hover:bg-elevated/60'
          }`}
        >
          <Heart size={18} strokeWidth={2.25} />
          Любимые треки
        </Link>
      </nav>

      <div className="mt-6 flex items-center justify-between px-5">
        <span className="text-xs font-mono uppercase tracking-widest text-muted">Плейлисты</span>
        <button
          onClick={handleCreate}
          aria-label="Создать плейлист"
          className="text-muted hover:text-lime transition-colors focus-ring"
        >
          <Plus size={16} />
        </button>
      </div>

      <div className="mt-2 flex-1 overflow-y-auto px-3 pb-4 space-y-0.5">
        {playlists.length === 0 && (
          <p className="px-3 py-3 text-xs text-muted leading-relaxed">
            Плейлистов пока нет. Нажми «+», чтобы создать первый.
          </p>
        )}
        {playlists.map((p) => (
          <Link
            key={p.id}
            href={`/playlist/${p.id}`}
            className={`flex items-center gap-3 px-3 py-2 text-sm truncate transition-colors focus-ring ${
              pathname === `/playlist/${p.id}` ? 'text-lime bg-elevated' : 'text-muted hover:text-ink hover:bg-elevated/60'
            }`}
          >
            <ListMusic size={15} className="shrink-0" />
            <span className="truncate">{p.name}</span>
          </Link>
        ))}
      </div>

      <div className="px-5 py-4 border-t border-line">
        <p className="text-[11px] leading-relaxed text-muted">
          Музыка через <span className="text-ink">Jamendo</span> — свободные лицензии, легально и бесплатно.
        </p>
      </div>
    </aside>
  );
}
