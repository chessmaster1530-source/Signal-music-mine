import type { Metadata } from 'next';
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Sidebar from '@/components/Sidebar';
import Player from '@/components/Player';
import MobileNav from '@/components/MobileNav';

const display = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['500', '700']
});
const body = Inter({ subsets: ['latin', 'cyrillic'], variable: '--font-body' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

export const metadata: Metadata = {
  title: 'SIGNAL — бесплатная музыка без границ',
  description: 'Стриминг свободной музыки. Ищи, слушай, собирай плейлисты — без подписки.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="h-screen overflow-hidden bg-void text-ink">
        <div className="flex h-full flex-col">
          <div className="flex flex-1 min-h-0">
            <Sidebar />
            <main className="flex-1 min-w-0 overflow-y-auto pb-40 md:pb-24">{children}</main>
          </div>
          <Player />
          <MobileNav />
        </div>
      </body>
    </html>
  );
}
