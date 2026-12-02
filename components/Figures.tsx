export function SlitFigure({ caption }: { caption?: string }) {
  return (
    <figure className="media-figure">
      <svg
        viewBox="0 0 720 360"
        role="img"
        aria-label="Diagrama de una rendija: un haz de luz pasa por una apertura y llega a una pantalla"
        className="slit-diagram"
      >
        <rect width="720" height="360" fill="var(--bg)" />
        <line x1="48" y1="180" x2="250" y2="180" stroke="var(--mark-slit)" strokeWidth="3" />
        <rect x="250" y="48" width="16" height="264" fill="var(--fg)" />
        <rect x="256" y="168" width="4" height="24" fill="var(--mark-slit)" />
        <line x1="266" y1="180" x2="620" y2="96" stroke="var(--fg)" strokeWidth="1.25" opacity="0.55" />
        <line x1="266" y1="180" x2="620" y2="180" stroke="var(--mark-slit)" strokeWidth="2" />
        <line x1="266" y1="180" x2="620" y2="264" stroke="var(--fg)" strokeWidth="1.25" opacity="0.55" />
        <line x1="620" y1="48" x2="620" y2="312" stroke="var(--fg)" strokeWidth="2" />
        <text x="48" y="164" fill="var(--muted)" fontSize="14" fontFamily="var(--font-ibm-mono), ui-monospace, monospace">
          haz
        </text>
        <text x="232" y="336" fill="var(--muted)" fontSize="14" fontFamily="var(--font-ibm-mono), ui-monospace, monospace">
          rendija
        </text>
        <text x="580" y="336" fill="var(--muted)" fontSize="14" fontFamily="var(--font-ibm-mono), ui-monospace, monospace">
          pantalla
        </text>
      </svg>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

export function VideoSlot({ caption }: { caption?: string }) {
  return (
    <figure className="media-figure">
      <div className="video-slot" role="img" aria-label="Espacio reservado para un video">
        <span>Espacio para video</span>
      </div>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}
