'use client';

import { useEffect, useState } from 'react';

interface Track {
  isPlaying: boolean;
  title:     string;
  artist:    string;
  albumArt:  string;
  songUrl:   string;
}

export default function NowPlaying() {
  const [track, setTrack] = useState<Track | null>(null);

  useEffect(() => {
    async function fetchTrack() {
      try {
        const res  = await window.fetch(`${process.env.NEXT_PUBLIC_API_URL}/now-playing`);
        const data = await res.json();

        // Backend now returns { nowPlaying: {...} | null, recentTracks: [...] }
        const np = data.nowPlaying;
        if (np) setTrack(np);
        else    setTrack(null);
      } catch {
        // fail silently
      }
    }

    fetchTrack();
    const id = setInterval(fetchTrack, 30_000);
    return () => clearInterval(id);
  }, []);

  if (!track) return null;

  return (
    <a
      href={track.songUrl}
      target="_blank"
      rel="noreferrer"
      style={{
        display:        'flex',
        alignItems:     'center',
        gap:            '8px',
        textDecoration: 'none',
        color:          'var(--comment)',
        fontSize:       '12px',
        marginTop:      '10px',
      }}
    >
      {track.albumArt && (
        <img
          src={track.albumArt}
          alt={track.title}
          style={{ width: 20, height: 20, borderRadius: 3, flexShrink: 0 }}
        />
      )}
      <span style={{ color: track.isPlaying ? 'var(--green)' : 'var(--comment)' }}>
        {track.isPlaying ? '▶' : '◾'}
      </span>
      <span>
        <span style={{ color: 'var(--foreground)' }}>{track.title}</span>
        {' — '}
        {track.artist}
      </span>
    </a>
  );
}