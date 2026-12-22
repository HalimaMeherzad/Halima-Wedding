import React, { useCallback, useEffect, useState } from 'react';
import { Music2 } from 'lucide-react';
import { copy } from './i18n/copy.js';
import { useMusic } from './hooks/useMusic.js';
import { useReveal } from './hooks/useReveal.js';
import Curtain from './components/Curtain.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Story from './components/Story.jsx';
import Countdown from './components/Countdown.jsx';
import Schedule from './components/Schedule.jsx';
import Venue from './components/Venue.jsx';
import Moments from './components/Moments.jsx';
import Closing from './components/Closing.jsx';

function savedLanguage() {
  try {
    const value = localStorage.getItem('weddingLang');
    return copy[value] ? value : 'en';
  } catch {
    return 'en';
  }
}

export default function App() {
  const [lang, setLang] = useState(savedLanguage);
  const [opening, setOpening] = useState(false);
  const [opened, setOpened] = useState(false);
  const [musicTouched, setMusicTouched] = useState(false);
  const [hint, setHint] = useState(false);
  const { playing, play, toggle } = useMusic();
  const t = copy[lang];
  useReveal();

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl';
    try { localStorage.setItem('weddingLang', lang); } catch { /* private mode */ }
  }, [lang]);

  useEffect(() => {
    document.documentElement.classList.toggle('is-locked', !opened);
  }, [opened]);

  // If the browser refused to start the song, offer one gentle tap.
  useEffect(() => {
    if (!opened || playing || musicTouched) return setHint(false);
    const id = setTimeout(() => setHint(true), 1500);
    return () => clearTimeout(id);
  }, [opened, playing, musicTouched]);

  const startOpening = useCallback(() => { play(); setOpening(true); }, [play]);
  const finishOpening = useCallback(() => setOpened(true), []);
  const toggleMusic = () => { setMusicTouched(true); toggle(); };

  return (
    <div className={`app ${opening ? 'is-revealing' : ''}`}>
      {!opened && <Curtain t={t} lang={lang} onLanguage={setLang} onOpen={startOpening} onDone={finishOpening} />}
      <div className="site" inert={!opened}>
        <Header t={t} lang={lang} onLanguage={setLang} playing={playing} onToggleMusic={toggleMusic} />
        <main>
          <Hero t={t} opened={opened} />
          <Story t={t} />
          <Countdown t={t} />
          <Schedule t={t} />
          <Venue t={t} lang={lang} />
          <Moments t={t} />
          <Closing t={t} />
        </main>
        {hint && <button type="button" className="musicHint" onClick={toggleMusic}><Music2 size={17} />{t.musicHint}</button>}
      </div>
    </div>
  );
}
