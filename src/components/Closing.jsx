import React from 'react';
import { COUPLE } from '../config/wedding.js';

export default function Closing({ t }) {
  return (
    <>
      <section className="section contact">
        <div className="wrap reveal">
          <p className="kicker">WITH LOVE</p>
          <h2>{t.contact}</h2>
          <p className="lead">{t.contactText}</p>
          <div className="seal" lang="en" dir="ltr">with love ♡</div>
          <p className="signature" dir="ltr">{COUPLE.first} <span>&amp;</span> {COUPLE.second}</p>
        </div>
      </section>
      <footer dir="ltr">
        {COUPLE.first.toUpperCase()} &amp; {COUPLE.second.toUpperCase()} <span>·</span> <bdi>{t.footer}</bdi>
      </footer>
    </>
  );
}
