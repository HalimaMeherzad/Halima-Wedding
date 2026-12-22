import React from 'react';
import { MapPin, CalendarDays, Clock3 } from 'lucide-react';
import SectionHead from './SectionHead.jsx';
import { MAP_EMBED, MAP_LINK, VENUE_NAME } from '../config/wedding.js';

export default function Venue({ t, lang }) {
  return (
    <section className="section venue" id="venue">
      <div className="venueBg" role="img" aria-label={t.photoAlt} />
      <div className="wrap">
        <SectionHead kicker="THE WEDDING VENUE" title={t.venue} lead={t.venueText} />
        <div className="venueGrid">
          <div className="venueCard reveal">
            <h3>{VENUE_NAME}</h3>
            <p><MapPin size={18} aria-hidden="true" /><span>{t.address}</span></p>
            <p><CalendarDays size={18} aria-hidden="true" /><span>{t.date}</span></p>
            <p><Clock3 size={18} aria-hidden="true" /><span>{t.time}</span></p>
            <a className="mapBtn" href={MAP_LINK} target="_blank" rel="noreferrer"><MapPin size={17} />{t.map}</a>
          </div>
          <div className="mapFrame reveal">
            <iframe title={t.mapTitle} src={`${MAP_EMBED}&hl=${lang === 'fa' ? 'fa' : lang}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          </div>
        </div>
      </div>
    </section>
  );
}
