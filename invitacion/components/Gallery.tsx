"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

const Ph = () => (
  <div className="gal-item gal-ph">
    <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="1" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21,15 16,10 5,21" /></svg>
  </div>
);

export default function Gallery({ fotos }: { fotos: string[] }) {
  const [idx, setIdx] = useState<number | null>(null);

  const close = useCallback(() => setIdx(null), []);
  const move = useCallback(
    (dir: number) => setIdx((i) => (i === null ? i : (i + dir + fotos.length) % fotos.length)),
    [fotos.length]
  );

  useEffect(() => {
    if (idx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [idx, close, move]);

  // Sin fotos todavía: mostramos 5 lugares vacíos
  if (fotos.length === 0) {
    return <div className="gal-grid">{[0, 1, 2, 3, 4].map((i) => <Ph key={i} />)}</div>;
  }

  return (
    <>
      <div className="gal-grid">
        {fotos.map((src, i) => (
          <button key={src} className="gal-item reveal" style={{ ["--d" as string]: `${(i % 6) * 0.08}s` }} onClick={() => setIdx(i)} aria-label={`Ver foto ${i + 1}`}>
            <Image src={src} alt="" fill sizes={i === 0 ? "(max-width:768px) 100vw, 600px" : "(max-width:768px) 50vw, 300px"} />
          </button>
        ))}
      </div>

      {idx !== null && (
        <div className="lightbox" onClick={close}>
          <div className="lightbox-img" key={idx} onClick={(e) => e.stopPropagation()}>
            <Image src={fotos[idx]} alt="" fill sizes="92vw" />
          </div>
          <button className="lb-btn lb-close" onClick={close} aria-label="Cerrar">✕</button>
          {fotos.length > 1 && (
            <>
              <button className="lb-btn lb-prev" onClick={(e) => { e.stopPropagation(); move(-1); }} aria-label="Anterior">‹</button>
              <button className="lb-btn lb-next" onClick={(e) => { e.stopPropagation(); move(1); }} aria-label="Siguiente">›</button>
            </>
          )}
          <span className="lb-count">{idx + 1} / {fotos.length}</span>
        </div>
      )}
    </>
  );
}
