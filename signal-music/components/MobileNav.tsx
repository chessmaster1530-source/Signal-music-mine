'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, Heart, ListMusic } from 'lucide-react';

export default function MobileNav() {
  const pathname = usePathname();
  const items = [
    { href: '/', label: 'Главная', icon: Home },
    { href: '/search', label: 'Поиск', icon: Search },
    { href: '/liked', label: 'Любимые', icon: Heart },
    { href: '/playlists', label: 'Плейлисты', icon: ListMusic }
  ];

  return (
    <nav className="md:hidden fixed bottom-20 left-0 right-0 z-40 flex justify-around border-t border-line bg-surface py-2">
      {items.map((item) => {
        const Icon = item.icon;
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center gap-1 px-3 py-1 text-[10px] font-medium ${
              active ? 'text-lime' : 'text-muted'
            }`}
          >
            <Icon size={18} />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
