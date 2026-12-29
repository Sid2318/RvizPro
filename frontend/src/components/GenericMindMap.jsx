import React, { useState } from 'react';
import { renderInline } from '../inline.jsx';
import { CONCEPT_DIAGRAMS } from '../data/conceptDiagrams.js';
import { CONCEPT_IMAGES } from '../data/conceptImages.js';
import DsaDocModal from './DsaDocModal.jsx';

// Generic mind map for any subject's cheat sheet (OS, CN, DBMS, OOP, …):
//   Root (subject) → section branch → item leaf.  Clicking a leaf shows detail.
// DSA uses the richer DsaMindMap (see → think → your code) instead.

const PALETTE = ['#6366f1', '#0ea5e9', '#14b8a6', '#22c55e', '#f59e0b', '#ec4899',
  '#a855f7', '#ef4444', '#06b6d4', '#eab308', '#16a34a', '#f472b6', '#8b5cf6', '#fb7185'];

// Normalize `items` ([k,v]) and `extra` `rows` ([k, ...rest]) to [key, detail].
function pairs(section) {
  if (section.items) return section.items.map(([k, v]) => [k, v]);
  if (section.rows) return section.rows.map((r) => [r[0], r.slice(1).join('  ·  ')]);
  return [];
}

function Leaf({ k, v, badge, onOpen }) {
  return (
    <div className="mm-sub mm-sub-leaf">
      <div className="mm-node-wrap">
        <button className={'mm-leaf' + (badge === '🖼️' ? ' has-doc' : '')} onClick={() => onOpen(k, v)} title={typeof v === 'string' ? v : ''}>
          <span className="mm-leaf-txt">{renderInline(k)}</span>
          <span className="mm-badge">{badge}</span>
        </button>
      </div>
    </div>
  );
}

function Branch({ section, color, collapsed, onToggle, onOpen, badgeFor }) {
  const open = !collapsed;
  const items = pairs(section);
  return (
    <div className="mm-sub" style={{ '--bc': color }}>
      <div className={'mm-node-wrap' + (open ? ' has-children' : '')}>
        <button className="mm-node mm-section" onClick={() => onToggle(section.title)}>
          <span className="mm-sec-dot" />
          <span className="mm-sec-title">{section.title}</span>
          <span className="mm-count">{items.length}</span>
          <span className="mm-caret">{open ? '−' : '+'}</span>
        </button>
      </div>
      {open && <div className="mm-kids">{items.map(([k, v]) => <Leaf key={k} k={k} v={v} badge={badgeFor(k)} onOpen={onOpen} />)}</div>}
    </div>
  );
}

export default function GenericMindMap({ d, subject }) {
  const sections = [...(d.sections || []), ...(d.extra || [])];
  const [collapsed, setCollapsed] = useState(() => new Set());
  const [doc, setDoc] = useState(null);

  const toggle = (t) => setCollapsed((p) => { const n = new Set(p); n.has(t) ? n.delete(t) : n.add(t); return n; });
  const expandAll = () => setCollapsed(new Set());
  const collapseAll = () => setCollapsed(new Set(sections.map((s) => s.title)));
  const diagrams = CONCEPT_DIAGRAMS[subject?.id] || {};
  const images = CONCEPT_IMAGES[subject?.id] || {};
  const open = (k, v) => setDoc({
    icon: subject?.emoji || '🔹', title: k, tagline: '',
    idea: renderInline(typeof v === 'string' ? v : String(v)),
    image: images[k] || null,          // real diagram (Wikimedia) when available
    diagram: diagrams[k] || null,      // ASCII fallback otherwise
  });
  const badgeFor = (k) => (images[k] ? '🖼️' : diagrams[k] ? '📊' : 'ℹ️');

  const color = subject?.color || '#6366f1';

  return (
    <div className="mm-wrap">
      <div className="mm-toolbar no-print">
        <button className="chip chip-btn" onClick={expandAll}>⊕ Expand all</button>
        <button className="chip chip-btn" onClick={collapseAll}>⊖ Collapse all</button>
        <span className="muted mm-legend">Tap any item for detail — <span className="mm-badge">🖼️</span> has a diagram</span>
      </div>

      <div className="mm-scroll">
        <div className="mm" style={{ '--bc': color }}>
          <div className="mm-node-wrap has-children">
            <div className="mm-root" style={{ background: `linear-gradient(145deg, ${color}, ${color}bb)` }}>
              <span className="mm-root-emoji">{subject?.emoji || '📋'}</span>
              <span>{subject?.name || 'Cheat Sheet'}</span>
            </div>
          </div>
          <div className="mm-kids">
            {sections.map((s, i) => (
              <Branch key={s.title} section={s} color={PALETTE[i % PALETTE.length]}
                collapsed={collapsed.has(s.title)} onToggle={toggle} onOpen={open} badgeFor={badgeFor} />
            ))}
          </div>
        </div>
      </div>

      {doc && <DsaDocModal doc={doc} onClose={() => setDoc(null)} />}
    </div>
  );
}
