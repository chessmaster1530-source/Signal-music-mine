import { getFeaturedTracks, getTracksByTag, GENRE_TAGS } from '@/lib/jamendo';
import TrackGrid from '@/components/TrackGrid';
import HomeError from '@/components/HomeError';

export const revalidate = 3600;

export default async function HomePage() {
  try {
    const [featured, electronic, chillout, hiphop] = await Promise.all([
      getFeaturedTracks(15),
      getTracksByTag('electronic', 10),
      getTracksByTag('chillout', 10),
      getTracksByTag('hiphop', 10)
    ]);

    return (
      <div className="px-5 md:px-8 py-6 space-y-10">
        <header>
          <p className="font-mono text-xs uppercase tracking-widest text-lime mb-1">
            Свободный эфир
          </p>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-ink">
            Что послушать сегодня
          </h1>
        </header>

        <TrackGrid title="В топе сейчас" tracks={featured} />
        <TrackGrid title="Электроника" tracks={electronic} />
        <TrackGrid title="Чилаут" tracks={chillout} />
        <TrackGrid title="Хип-хоп" tracks={hiphop} />
      </div>
    );
  } catch (err) {
    return <HomeError message={(err as Error).message} />;
  }
}
