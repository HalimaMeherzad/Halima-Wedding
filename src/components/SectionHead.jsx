import React from 'react';

export default function SectionHead({ kicker, title, lead }) {
  return (
    <div className="sectionHead reveal">
      <p className="kicker">{kicker}</p>
      <h2>{title}</h2>
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}
