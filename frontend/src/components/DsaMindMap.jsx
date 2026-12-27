import React, { useState } from 'react';
import { renderInline } from '../inline.jsx';
import { DSA_DOCS } from '../data/dsaDocs.js';
import { DSA_PATTERNS } from '../data/dsaPatterns.js';
import DsaDocModal from './DsaDocModal.jsx';

// Mind map read as a decision flow:
//   Root  →  Group (category)  →  "If you SEE …"  →  "THINK / use …"  (opens docs)

function TechLeaf({ rule, onOpen }) {
  const hasDoc = !!DSA_DOCS[rule.doc];
  return (
    <div className="mm-sub mm-sub-leaf">
      <div className="mm-node-wrap">
        <button className={'mm-leaf mm-tech' + (hasDoc ? ' has-doc' : '')} onClick={() => onOpen(rule)}
          title={hasDoc ? `Open ${rule.think} — diagram & pseudocode` : rule.note || rule.think}>
          <span className="mm-tech-bulb">💡</span>
          <span className="mm-leaf-txt">{renderInline(rule.think)}</span>
          <span className="mm-badge">{hasDoc ? '📖' : 'ℹ️'}</span>
        </button>
      </div>
    </div>
  );
}

function Cue({ rule, onOpen }) {
  return (
    <div className="mm-sub">
      <div className="mm-node-wrap has-children">
        <div className="mm-cue"><span className="mm-eye">👁️</span><span className="mm-cue-txt">{rule.see}</span></div>
      </div>
      <div className="mm-kids">
        <TechLeaf rule={rule} onOpen={onOpen} />
      </div>
    </div>
  );
}

function Group({ group, collapsed, onToggle, onOpen }) {
  const open = !collapsed;
  return (
    <div className="mm-sub" style={{ '--bc': group.color }}>
      <div className={'mm-node-wrap' + (open ? ' has-children' : '')}>
        <button className="mm-node mm-section" onClick={() => onToggle(group.group)}>
          <span className="mm-sec-icon">{group.icon}</span>
          <span className="mm-sec-title">{group.group}</span>
          <span className="mm-count">{group.rules.length}</span>
          <span className="mm-caret">{open ? '−' : '+'}</span>
        </button>
      </div>
      {open && (
        <div className="mm-kids">
          {group.rules.map((r) => <Cue key={r.see} rule={r} onOpen={onOpen} />)}
        </div>
      )}
    </div>
  );
}

export default function DsaMindMap() {
  const [collapsed, setCollapsed] = useState(() => new Set());
  const [doc, setDoc] = useState(null);

  const toggle = (name) =>
    setCollapsed((prev) => {
      const next = new Set(prev);
      next.has(name) ? next.delete(name) : next.add(name);
      return next;
    });
  const expandAll = () => setCollapsed(new Set());
  const collapseAll = () => setCollapsed(new Set(DSA_PATTERNS.map((g) => g.group)));

  // Technique click → full doc (diagram + pseudocode) or a lightweight note card.
  const open = (rule) => {
    const rich = DSA_DOCS[rule.doc];
    setDoc(rich
      ? { ...rich, tagline: `When you see: ${rule.see}` }
      : { icon: '💡', title: rule.think, tagline: `When you see: ${rule.see}`, idea: rule.note || rule.think });
  };

  return (
    <div className="mm-wrap">
      <div className="mm-toolbar no-print">
        <button className="chip chip-btn" onClick={expandAll}>⊕ Expand all</button>
        <button className="chip chip-btn" onClick={collapseAll}>⊖ Collapse all</button>
        <span className="muted mm-legend">👁️ see this → 💡 think this → <span className="mm-badge">📖</span> open the diagram &amp; pseudocode</span>
      </div>

      <div className="mm-scroll">
        <div className="mm">
          <div className="mm-node-wrap has-children">
            <div className="mm-root"><span className="mm-root-emoji">🧠</span><span>DSA</span><span className="mm-root-sub">see → think</span></div>
          </div>
          <div className="mm-kids">
            {DSA_PATTERNS.map((g) => (
              <Group key={g.group} group={g} collapsed={collapsed.has(g.group)} onToggle={toggle} onOpen={open} />
            ))}
          </div>
        </div>
      </div>

      {doc && <DsaDocModal doc={doc} onClose={() => setDoc(null)} />}
    </div>
  );
}
