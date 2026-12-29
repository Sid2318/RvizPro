import React, { useEffect, useState } from 'react';
import { getSubjectCheat } from '../api.js';
import DsaMindMap from './DsaMindMap.jsx';
import GenericMindMap from './GenericMindMap.jsx';

export default function SubjectCheat({ sid, subject }) {
  const [d, setD] = useState(null);
  const [err, setErr] = useState(null);
  useEffect(() => { setD(null); getSubjectCheat(sid).then(setD).catch((e) => setErr(e.message)); }, [sid]);
  if (err) return <p className="error">{err}</p>;
  if (!d) return <p className="muted">Loading…</p>;

  const empty = d.sections.length === 0 && d.extra.length === 0;

  return (
    <div>
      <div className="row-between">
        <h1>{subject?.emoji || '🧠'} {subject ? subject.name : sid} Cheat Sheet</h1>
        <button className="btn no-print" onClick={() => window.print()}>🖨️ Print / Save PDF</button>
      </div>

      {sid === 'dsa' ? (
        <DsaMindMap />
      ) : empty ? (
        <p className="muted">No cheat sheet yet.</p>
      ) : (
        <GenericMindMap d={d} subject={subject} />
      )}
    </div>
  );
}
