import React, { useEffect, useState } from 'react';
import { CalendarDays } from 'lucide-react';
import { WEDDING_DATE } from '../config/wedding.js';

const target = new Date(WEDDING_DATE).getTime();

export default function Countdown({ t }) {
  const [now, setNow] = useState(Date.now);

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const diff = Math.max(0, target - now);
  const values = [Math.floor(diff / 86400000), Math.floor(diff / 3600000) % 24, Math.floor(diff / 60000) % 60, Math.floor(diff / 1000) % 60];

  return (
    <section className="countdown">
      <div className="countInner reveal">
        <p className="kicker">SAVE THE DATE</p>
        <h2>{t.count}</h2>
        <p>{t.countSub}</p>
        <div className="timer" dir="ltr">
          {values.map((value, i) => (
            <div className="timebox" key={t.countUnits[i]}>
              <strong>{String(value).padStart(2, '0')}</strong>
              <span>{t.countUnits[i]}</span>
            </div>
          ))}
        </div>
        <p className="countDate"><CalendarDays size={18} aria-hidden="true" /><span>{t.date}</span></p>
      </div>
    </section>
  );
}
