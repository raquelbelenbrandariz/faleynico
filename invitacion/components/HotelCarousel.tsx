"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Hotel } from "@/lib/hoteles";

const INTERVALO = 3500; // ms entre pasadas automáticas

export default function HotelCarousel({ hoteles }: { hoteles: Hotel[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [activo, setActivo] = useState(0);
  const [pausa, setPausa] = useState(false);

  const irA = useCallback((i: number) => {
    const el = track.current;
    if (!el) return;
    const n = hoteles.length;
    const idx = ((i % n) + n) % n;
    const card = el.children[idx] as HTMLElement | undefined;
    if (card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: "smooth" });
  }, [hoteles.length]);

  // Detecta qué tarjeta está primera al desplazarse (también con el dedo)
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const cards = Array.from(el.children) as HTMLElement[];
      const x = el.scrollLeft;
      let best = 0;
      cards.forEach((c, i) => {
        if (Math.abs(c.offsetLeft - el.offsetLeft - x) < Math.abs(cards[best].offsetLeft - el.offsetLeft - x)) best = i;
      });
      // Al final del recorrido, marcar la última
      if (x + el.clientWidth >= el.scrollWidth - 4) best = cards.length - 1;
      setActivo(best);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  // Pasada automática
  useEffect(() => {
    if (pausa) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = setInterval(() => {
      const el = track.current;
      if (!el) return;
      const alFinal = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
      irA(alFinal ? 0 : activo + 1);
    }, INTERVALO);
    return () => clearInterval(id);
  }, [activo, pausa, irA]);

  return (
    <div
      className="hcar"
      onMouseEnter={() => setPausa(true)}
      onMouseLeave={() => setPausa(false)}
      onTouchStart={() => setPausa(true)}
      onTouchEnd={() => setTimeout(() => setPausa(false), 4000)}
    >
      <button type="button" className="hcar-btn prev" aria-label="Anterior" onClick={() => irA(activo - 1)}>‹</button>
      <div className="hcar-track" ref={track}>
        {hoteles.map((h) => {
          const esInstagram = h.link?.includes("instagram.com");
          const contenido = (
            <>
              <svg className="hcar-icon" viewBox="0 0 24 24"><path d="M3 21V8l9-5 9 5v13" /><path d="M9 21v-6h6v6" /><path d="M3 21h18" /></svg>
              <p className="hname">{h.nombre}</p>
              <p className="hzona">{h.zona}{h.distancia ? ` · ${h.distancia}` : ""}</p>
              {h.nota && <p className="hnota">{h.nota}</p>}
              {h.link && <span className="hlink">{esInstagram ? "Ver Instagram →" : "Ver sitio →"}</span>}
            </>
          );
          return h.link ? (
            <a key={h.nombre} className="hotel-card hcar-card" href={h.link} target="_blank" rel="noopener noreferrer">{contenido}</a>
          ) : (
            <div key={h.nombre} className="hotel-card hcar-card">{contenido}</div>
          );
        })}
      </div>
      <button type="button" className="hcar-btn next" aria-label="Siguiente" onClick={() => irA(activo + 1)}>›</button>
      <div className="hcar-dots">
        {hoteles.map((h, i) => (
          <button key={h.nombre} type="button" aria-label={h.nombre} className={i === activo ? "on" : ""} onClick={() => irA(i)} />
        ))}
      </div>
    </div>
  );
}
