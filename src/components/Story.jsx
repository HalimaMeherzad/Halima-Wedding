import React from 'react';
import SectionHead from './SectionHead.jsx';

export default function Story({ t }) {
  return (
    <section className="section" id="story">
      <div className="wrap">
        <SectionHead kicker={t.storyK} title={t.storyTitle} lead={t.storyLead} />
        <div className="storyGrid">
          <img className="storyPhoto reveal" src="/images/our-story-bride-groom.webp" width="1086" height="1448" loading="lazy" alt="Bride in an ivory veil and groom seen from behind at sunset" />
          <div className="storyCopy reveal">
            <h3>{t.together}</h3>
            <p>{t.story}</p>
            <blockquote lang="en" dir="ltr">“A beautiful beginning to forever.”</blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
