import React from 'react';

// Landing page for the Flashcards section: one card per subject/area.
// `items` is the shared area metadata from App ({ id, emoji, name, tagline, color }).
export default function FlashHub({ items }) {
  return (
    <div>
      <div className="hero">
        <h1>🃏 Flashcards</h1>
        <p className="lead">Active-recall decks for every module — each card is a term on the front and its explanation on the back, built from that section's cheat sheet. Tap a subject to start flipping.</p>
      </div>
      <div className="grid subjects">
        {items.map((s) => (
          <a key={s.id} className="card subject-card" style={{ '--c': s.color }} href={`#/flash/${s.id}`}>
            <div className="big-emoji">{s.emoji}</div>
            <h3>{s.name}</h3>
            <p className="muted">{s.tagline || `${s.name} flashcards`}</p>
            <span className="pill">🃏 Flashcards</span>
          </a>
        ))}
      </div>
    </div>
  );
}
