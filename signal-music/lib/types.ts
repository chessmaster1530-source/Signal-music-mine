export interface Track {
  id: string;
  name: string;
  artist_name: string;
  album_name: string;
  duration: number; // seconds
  audio: string; // streamable mp3 url
  image: string; // cover art url
  album_image?: string;
}

export interface Playlist {
  id: string;
  name: string;
  createdAt: number;
  trackIds: string[];
}

export interface JamendoTrackRaw {
  id: string;
  name: string;
  duration: number;
  artist_name: string;
  album_name: string;
  album_image: string;
  image: string;
  audio: string;
  audiodownload: string;
}
