import React, { useEffect, useMemo, useState, useCallback } from 'react';
import { getSubjectCheat, getCheatsheet } from '../api.js';
import { renderInline } from '../inline.jsx';

// Flashcards for any module. Cards are derived automatically from that module's
// cheat sheet (every [term, definition] pair becomes a flip card), so every
// subject + System Design gets a deck with no extra authoring.

function cardsFromSections(sections) {
  const out = [];
  for (const s of sections || []) {
    const topic = s.title || '';
    if (Array.isArray(s.items)) {
      for (const [k, v] of s.items) if (k) out.push({ front: k, back: v, topic });
    } else if (Array.isArray(s.rows)) {
      for (const r of s.rows) if (r && r[0]) out.push({ front: r[0], back: r.slice(1).join('  ·  '), topic });
    }
  }
  return out;
}

// Build the deck from whichever cheat source this module uses.
function buildCards(data, isSd) {
  if (!data) return [];
  if (isSd) {
    const extras = [];
    if (data.latency?.length) extras.push({ title: '⏱️ Latency numbers', items: data.latency });
    if (data.availability?.length) extras.push({ title: '🟢 Availability', items: data.availability });
    if (data.powers?.length) extras.push({ title: '🔢 Powers of two', items: data.powers.map(([a, b, c]) => [a, `${b} ≈ ${c}`]) });
    return cardsFromSections([...(data.sections || []), ...extras]);
  }
  return cardsFromSections([...(data.sections || []), ...(data.extra || [])]);
}

function shuffled(n) {
  const a = Array.from({ length: n }, (_, i) => i);
  for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; }
  return a;
}

export default function Flashcards({ sid, subject, sd }) {
  const [data, setData] = useState(null);
  const [err, setErr] = useState(null);
  const [order, setOrder] = useState([]);
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(() => new Set());

  useEffect(() => {
    setData(null); setErr(null);
    const p = sd ? getCheatsheet() : getSubjectCheat(sid);
    p.then(setData).catch((e) => setErr(e.message));
  }, [sid, sd]);

  const cards = useMemo(() => buildCards(data, sd), [data, sd]);

  // (Re)initialise the running order once cards are known.
  useEffect(() => {
    if (cards.length) { setOrder(Array.from({ length: cards.length }, (_, i) => i)); setPos(0); setFlipped(false); setKnown(new Set()); }
  }, [cards]);

  const go = useCallback((delta) => {
    setFlipped(false);
    setPos((p) => (cards.length ? (p + delta + cards.length) % cards.length : 0));
  }, [cards.length]);

  const flip = useCallback(() => setFlipped((f) => !f), []);
  const shuffle = useCallback(() => { setOrder(shuffled(cards.length)); setPos(0); setFlipped(false); }, [cards.length]);
  const reset = useCallback(() => { setOrder(Array.from({ length: cards.length }, (_, i) => i)); setPos(0); setFlipped(false); setKnown(new Set()); }, [cards.length]);

  // Fall back to natural order for the render(s) before the order effect runs,
  // so idx is always a valid card index (otherwise the first post-load render
  // would read an undefined card and crash).
  const activeOrder = order.length === cards.length && order.length ? order : cards.map((_, i) => i);
  const idx = activeOrder[Math.min(pos, Math.max(activeOrder.length - 1, 0))] ?? 0;
  const toggleKnown = useCallback(() => {
    setKnown((prev) => { const n = new Set(prev); n.has(idx) ? n.delete(idx) : n.add(idx); return n; });
    go(1);
  }, [idx, go]);

  // Keyboard: ← → navigate, space/enter flip, k mark known.
  useEffect(() => {
    const onKey = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') { go(1); }
      else if (e.key === 'ArrowLeft') { go(-1); }
      else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); }
      else if (e.key.toLowerCase() === 'k') { toggleKnown(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go, flip, toggleKnown]);

  const name = sd ? 'System Design' : (subject ? subject.name : sid);
  const emoji = sd ? '🏗️' : (subject?.emoji || '🧠');

  if (err) return <p className="error">{err}</p>;
  if (!data) return <p className="muted">Loading…</p>;
  if (!cards.length) return <div><h1>🃏 {name} Flashcards</h1><p className="muted">No flashcards yet.</p></div>;

  const card = cards[idx];
  if (!card) return <p className="muted">Loading…</p>;
  const isKnown = known.has(idx);

  return (
    <div>
      <div className="row-between">
        <h1>🃏 {emoji} {name} Flashcards</h1>
        <div className="btn-row no-print">
          <button className="btn secondary" onClick={shuffle}>🔀 Shuffle</button>
          <button className="btn secondary" onClick={reset}>↺ Reset</button>
        </div>
      </div>
      <p className="lead">{cards.length} cards from the cheat sheet. Tap the card to flip. <span className="muted">(← → to move · space to flip · K to mark known)</span></p>

      <div className="fc-progress"><div style={{ width: `${((pos + 1) / cards.length) * 100}%` }} /></div>
      <p className="muted fc-meta">Card {pos + 1} of {cards.length} · {card.topic} · <b>{known.size}</b> known</p>

      <div className="fc-stage">
        <button className="fc-nav prev no-print" onClick={() => go(-1)} aria-label="Previous card">‹</button>

        <div className={'fc-card' + (flipped ? ' flipped' : '') + (isKnown ? ' known' : '')} onClick={flip} role="button" tabIndex={0}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } }}>
          <div className="fc-inner">
            <div className="fc-face fc-front">
              <span className="fc-tag">{card.topic}</span>
              <div className="fc-term">{renderInline(card.front)}</div>
              <span className="fc-hint">Tap to reveal</span>
            </div>
            <div className="fc-face fc-back">
              <span className="fc-tag">{card.topic}</span>
              <div className="fc-def">{renderInline(typeof card.back === 'string' ? card.back : String(card.back))}</div>
              <span className="fc-hint">Tap to flip back</span>
            </div>
          </div>
        </div>

        <button className="fc-nav next no-print" onClick={() => go(1)} aria-label="Next card">›</button>
      </div>

      <div className="fc-controls no-print">
        <button className="btn secondary" onClick={() => go(-1)}>← Prev</button>
        <button className="btn" onClick={flip}>↻ Flip</button>
        <button className={'btn' + (isKnown ? ' secondary' : '')} onClick={toggleKnown}>{isKnown ? '↩ Unmark' : '✓ Known'}</button>
        <button className="btn secondary" onClick={() => go(1)}>Next →</button>
      </div>
    </div>
  );
}
