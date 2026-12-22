import React from 'react';
import { Heart, Sparkles } from 'lucide-react';
import SectionHead from './SectionHead.jsx';

export default function Moments({ t }) {
  const cards = [[Heart, t.quran, t.quranRef], [Sparkles, t.hadith, t.hadithRef]];
  return (
    <section className="section moments" id="moments">
      <div className="wrap">
        <SectionHead kicker="WORDS OF LOVE" title={t.moments} lead={t.momentsLead} />
        <div className="wisdomGrid">
          {cards.map(([Icon, text, source]) => (
            <article className="wisdomCard reveal" key={source}>
              <span className="wisdomIcon"><Icon aria-hidden="true" /></span>
              <p>{text}</p>
              <b>{source}</b>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
