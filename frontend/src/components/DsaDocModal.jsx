import React, { useEffect } from 'react';

// Documentation modal for a single DSA topic: idea, complexity chips, an ASCII
// visualization/diagram and pseudocode. `doc` comes from ../data/dsaDocs.js.
export default function DsaDocModal({ doc, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [onClose]);

  if (!doc) return null;
  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label={doc.title}>
      <div className="modal doc-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>

        <div className="modal-head">
          <span className="big-emoji">{doc.icon}</span>
          <div>
            <h2 className="modal-title">{doc.title}</h2>
            <p className="muted">{doc.tagline}</p>
          </div>
        </div>

        <div className="modal-body">
          {doc.complexity && (
            <div className="doc-chips">
              {doc.complexity.map(([k, v]) => (
                <span className="doc-chip" key={k}><span className="doc-chip-k">{k}</span><span className="doc-chip-v">{v}</span></span>
              ))}
            </div>
          )}

          {doc.idea && (<><h4>💡 Idea</h4><p className="doc-idea">{doc.idea}</p></>)}

          {doc.image ? (<>
            <h4>🖼️ Diagram</h4>
            <figure className="doc-figure">
              <img className="doc-img" src={doc.image.src} alt={doc.image.alt || doc.title} loading="lazy" />
              <figcaption className="doc-credit">
                {doc.image.source
                  ? <a href={doc.image.source} target="_blank" rel="noreferrer">{doc.image.credit}</a>
                  : doc.image.credit}
                {doc.image.license && <> · {doc.image.licenseUrl
                  ? <a href={doc.image.licenseUrl} target="_blank" rel="noreferrer">{doc.image.license}</a>
                  : doc.image.license}</>} · via Wikimedia Commons
              </figcaption>
            </figure>
          </>) : doc.diagram ? (<>
            <h4>📊 Visualization</h4>
            <pre className="doc-diagram">{doc.diagram}</pre>
          </>) : null}

          {doc.code ? (<>
            <h4>💻 Code
              {doc.codeSrc && <a className="doc-src" href={doc.codeSrc} target="_blank" rel="noreferrer">↗ view on GitHub</a>}
            </h4>
            {doc.codeFile && <div className="doc-file">📄 {doc.codeFile}</div>}
            <pre className="doc-code">{doc.code}</pre>
          </>) : doc.pseudo ? (<>
            <h4>📝 Pseudocode</h4>
            <pre className="doc-pseudo">{doc.pseudo}</pre>
          </>) : null}

          {doc.steps && doc.steps.length > 0 && (<>
            <h4>🔸 How it works</h4>
            <ol className="doc-steps">{doc.steps.map((s, i) => <li key={i}>{s}</li>)}</ol>
          </>)}
        </div>
      </div>
    </div>
  );
}
