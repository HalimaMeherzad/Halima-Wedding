import React, { useEffect, useRef, useState } from 'react';
import { COUPLE } from '../config/wedding.js';

const PORTRAIT = '(max-width: 600px) and (orientation: portrait)';

export default function Hero({ t, opened }) {
  const videoRef = useRef(null);
  const [portrait, setPortrait] = useState(() => window.matchMedia(PORTRAIT).matches);
  const name = portrait ? 'hero-mobile' : 'hero-desktop';
  // Visitors who ask for less motion or less data keep the still poster.
  const [still] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData === true);

  useEffect(() => {
    const query = window.matchMedia(PORTRAIT);
    const update = () => setPortrait(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || still) return;
    video.muted = true; // required for autoplay on iOS
    let visible = true;
    const play = () => visible && video.play().catch(() => {}); // poster stays if refused
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) play(); else video.pause();
    });
    observer.observe(video);
    // Low Power Mode blocks autoplay until the visitor touches the page.
    window.addEventListener('pointerup', play);
    play();
    return () => { observer.disconnect(); window.removeEventListener('pointerup', play); };
  }, [name, still, opened]);

  return (
    <section className="hero" id="top">
      <div className="heroMedia" style={{ backgroundImage: `url('/images/${name}-poster.jpg')` }}>
        {!still && <video key={name} ref={videoRef} src={`/videos/${name}.mp4`} poster={`/images/${name}-poster.jpg`} autoPlay muted loop playsInline preload="auto" disablePictureInPicture aria-hidden="true" tabIndex={-1} />}
      </div>
      <div className="heroTop">
        <p className="eyebrow">{t.invite}</p>
        <h1 dir="ltr" lang="en">{COUPLE.first} <span>&amp;</span> {COUPLE.second}</h1>
      </div>
      <div className="heroBottom">
        <p className="heroDate">{t.date}</p>
        <p className="heroSub">{t.hero}</p>
        <a className="outlineBtn" href="#story">{t.discover}</a>
      </div>
    </section>
  );
}
