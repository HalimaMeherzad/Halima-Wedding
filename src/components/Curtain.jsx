import React, { useEffect, useState } from 'react';
import { COUPLE } from '../config/wedding.js';

const OPENING_MS = 5200; // keep in step with the .curtain transitions in styles.css

export default function Curtain({ t, lang, onLanguage, onOpen, onDone }) {
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    if (!opening) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const id = setTimeout(onDone, still ? 50 : OPENING_MS);
    return () => clearTimeout(id);
  }, [opening, onDone]);

  function open() {
    if (opening) return;
    onOpen();
    setOpening(true);
  }

  return (
    <div className={`curtain ${opening ? 'is-opening' : ''}`} role="dialog" aria-modal="true" aria-label={t.open} onClick={open}>
      <span className="curtainPanel curtainLeft" />
      <span className="curtainPanel curtainRight" />
      <div className="curtainCopy">
        <p className="curtainOf">{t.of}</p>
        <p className="curtainNames" dir="ltr">{COUPLE.first} <i>&amp;</i> {COUPLE.second}</p>
        <p className="curtainDate">{t.date}</p>
        <button type="button" className="curtainOpen" autoFocus disabled={opening}>{t.open}</button>
        <div className="curtainLangs" onClick={e => e.stopPropagation()}>
          {[['fa', 'دری'], ['ps', 'پښتو'], ['en', 'EN']].map(([code, label]) => (
            <button type="button" key={code} aria-pressed={lang === code} onClick={() => onLanguage(code)}>{label}</button>
          ))}
        </div>
      </div>
    </div>
  );
}
