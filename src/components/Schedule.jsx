import React from 'react';
import { Users, Flower2, HandHeart, Utensils, PartyPopper } from 'lucide-react';
import SectionHead from './SectionHead.jsx';

const ICONS = [Users, Flower2, HandHeart, Utensils, PartyPopper];

export default function Schedule({ t }) {
  return (
    <section className="section schedulePanel" id="schedule">
      <div className="wrap">
        <SectionHead kicker="THE CELEBRATION" title={t.schedule} lead={t.scheduleSub} />
        <p className="eventWhen reveal"><span>{t.date}</span><span>{t.time}</span><span>{t.venue}</span></p>
        <div className="schedule">
          {t.events.map((event, i) => {
            const Icon = ICONS[i];
            return (
              <article className="event reveal" style={{ '--delay': `${i * 85}ms` }} key={event}>
                <Icon aria-hidden="true" />
                <b>{String(i + 1).padStart(2, '0')}</b>
                <span>{event}</span>
                {i === 0 && <strong className="eventTime">{t.time}</strong>}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
