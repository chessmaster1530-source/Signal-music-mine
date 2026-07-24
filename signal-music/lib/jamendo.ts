import { Track, JamendoTrackRaw } from './types';

// Jamendo — открытая база треков, распространяемых по свободным лицензиям
// (Creative Commons и т.п.). Слушать и встраивать можно бесплатно и легально.
// Получи свой бесплатный client_id на https://devportal.jamendo.com/ и положи
// его в .env.local как NEXT_PUBLIC_JAMENDO_CLIENT_ID.
const CLIENT_ID = process.env.NEXT_PUBLIC_JAMENDO_CLIENT_ID || '';
const BASE = 'https://api.jamendo.com/v3.0';

function mapTrack(raw: JamendoTrackRaw): Track {
  return {
    id: raw.id,
    name: raw.name,
    artist_name: raw.artist_name,
    album_name: raw.album_name,
    duration: raw.duration,
    audio: raw.audio,
    image: raw.image || raw.album_image,
    album_image: raw.album_image
  };
}

async function jamendoFetch(path: string, params: Record<string, string>) {
  if (!CLIENT_ID) {
    throw new Error(
      'NEXT_PUBLIC_JAMENDO_CLIENT_ID не задан. Получи бесплатный ключ на devportal.jamendo.com и добавь в .env.local'
    );
  }
  const qs = new URLSearchParams({
    client_id: CLIENT_ID,
    format: 'json',
    ...params
  });
  const res = await fetch(`${BASE}${path}?${qs.toString()}`);
  if (!res.ok) throw new Error(`Jamendo API error: ${res.status}`);
  const json = await res.json();
  return json.results as JamendoTrackRaw[];
}

export async function getFeaturedTracks(limit = 40): Promise<Track[]> {
  const results = await jamendoFetch('/tracks/', {
    limit: String(limit),
    order: 'popularity_total',
    include: 'musicinfo',
    boost: 'popularity_total'
  });
  return results.map(mapTrack);
}

export async function getTracksByTag(tag: string, limit = 30): Promise<Track[]> {
  const results = await jamendoFetch('/tracks/', {
    limit: String(limit),
    tags: tag,
    order: 'popularity_total'
  });
  return results.map(mapTrack);
}

export async function searchTracks(query: string, limit = 30): Promise<Track[]> {
  if (!query.trim()) return [];
  const results = await jamendoFetch('/tracks/', {
    limit: String(limit),
    namesearch: query,
    order: 'relevance'
  });
  return results.map(mapTrack);
}

export async function getTracksByIds(ids: string[]): Promise<Track[]> {
  if (ids.length === 0) return [];
  const results = await jamendoFetch('/tracks/', {
    id: ids.join(','),
    limit: String(ids.length)
  });
  return results.map(mapTrack);
}

export const GENRE_TAGS = [
  'electronic',
  'rock',
  'pop',
  'jazz',
  'hiphop',
  'ambient',
  'chillout',
  'classical',
  'metal',
  'folk',
  'lounge',
  'funk'
];
