import React, { useEffect, useState } from 'react';
import { Menu, X, Music2, Pause } from 'lucide-react';
import { COUPLE } from '../config/wedding.js';

const NAV_IDS = ['story', 'schedule', 'venue', 'moments'];

export default function Header({ t, lang, onLanguage, playing, onToggleMusic }) {
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const close = e => e.key === 'Escape' && setMenu(false);
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);

  return (
    <header className="topbar">
      <div className="wrap nav">
        <a className="brand" href="#top" dir="ltr">{COUPLE.first} <i>&amp;</i> {COUPLE.second}</a>
        <nav id="site-nav" className={menu ? 'navlinks open' : 'navlinks'}>
          {t.nav.map((label, i) => <a key={NAV_IDS[i]} href={`#${NAV_IDS[i]}`} onClick={() => setMenu(false)}>{label}</a>)}
        </nav>
        <div className="navtools">
          <select aria-label="Language" value={lang} onChange={e => onLanguage(e.target.value)}>
            <option value="fa">دری</option><option value="ps">پښتو</option><option value="en">EN</option>
          </select>
          <button type="button" className={`music ${playing ? 'playing' : ''}`} onClick={onToggleMusic} aria-label={playing ? t.pause : t.music} title={playing ? t.pause : t.music}>
            {playing ? <Pause size={17} /> : <Music2 size={17} />}
          </button>
          <button type="button" className="menuBtn" aria-label="Menu" aria-expanded={menu} aria-controls="site-nav" onClick={() => setMenu(!menu)}>
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
