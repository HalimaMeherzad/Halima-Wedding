import { useCallback, useEffect, useRef, useState } from 'react';
import { MUSIC_FILE, YOUTUBE_VIDEO_ID } from '../config/wedding.js';

// Exactly one player exists for the whole visit: an <audio> element when a
// local file is configured, otherwise one hidden YouTube player.
let player; // { play, pause }
let wanted = true; // false once the visitor presses pause
let listener = () => {};

function createPlayer() {
  if (player) return;
  if (MUSIC_FILE) {
    const audio = new Audio(MUSIC_FILE);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0.75;
    audio.addEventListener('playing', () => listener(true));
    audio.addEventListener('pause', () => listener(false));
    player = { play: () => audio.play().catch(() => listener(false)), pause: () => audio.pause() };
    player.play();
    return;
  }
  let yt;
  let ready = false;
  player = {
    play: () => { if (ready) { yt.unMute(); yt.playVideo(); } },
    pause: () => { if (ready) yt.pauseVideo(); }
  };
  const host = document.createElement('div');
  host.className = 'hiddenPlayer';
  host.setAttribute('aria-hidden', 'true');
  host.appendChild(document.createElement('div'));
  document.body.appendChild(host);
  const build = () => {
    yt = new window.YT.Player(host.firstChild, {
      videoId: YOUTUBE_VIDEO_ID,
      playerVars: { autoplay: 1, controls: 0, playsinline: 1, rel: 0 },
      events: {
        onReady: () => { ready = true; yt.setVolume(75); if (wanted) player.play(); },
        onStateChange: ({ data }) => {
          const { PLAYING, PAUSED, ENDED } = window.YT.PlayerState;
          if (data === ENDED && wanted) { yt.seekTo(0); yt.playVideo(); }
          if (data === PLAYING) { if (wanted) listener(true); else yt.pauseVideo(); }
          if (data === PAUSED) listener(false);
        }
      }
    });
  };
  if (window.YT?.Player) return build();
  window.onYouTubeIframeAPIReady = build;
  const tag = document.createElement('script');
  tag.src = 'https://www.youtube.com/iframe_api';
  document.head.appendChild(tag);
}

export function useMusic() {
  const [playing, setPlaying] = useState(false);
  const playingRef = useRef(false);
  playingRef.current = playing;

  useEffect(() => {
    listener = setPlaying;
    createPlayer(); // loads early so the first tap can start it at once
    return () => { listener = () => {}; };
  }, []);

  // Call these directly from a click: iOS only allows sound inside a gesture.
  const play = useCallback(() => { wanted = true; player?.play(); }, []);
  const pause = useCallback(() => { wanted = false; player?.pause(); setPlaying(false); }, []);
  const toggle = useCallback(() => (playingRef.current ? pause() : play()), [play, pause]);

  return { playing, play, toggle };
}
