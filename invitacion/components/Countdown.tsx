"use client";

import { useEffect, useState } from "react";
import { FECHA_BODA } from "@/lib/config";

function calc() {
  const diff = new Date(FECHA_BODA).getTime() - Date.now();
  if (diff <= 0) return null;
  return {
    d: Math.floor(diff / 86400000),
    h: Math.floor((diff % 86400000) / 3600000),
    m: String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0"),
    s: String(Math.floor((diff % 60000) / 1000)).padStart(2, "0"),
  };
}

export default function Countdown() {
  // Arranca en null para que el HTML del servidor y del navegador coincidan
  const [t, setT] = useState<ReturnType<typeof calc> | undefined>(undefined);

  useEffect(() => {
    setT(calc());
    const id = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(id);
  }, []);

  if (t === null) return null;
  const v = t ?? { d: "–", h: "–", m: "–", s: "–" };

  return (
    <div className="countdown-wrap">
      <div className="cd-unit"><span className="cd-num">{v.d}</span><span className="cd-label">días</span></div>
      <span className="cd-sep">·</span>
      <div className="cd-unit"><span className="cd-num">{v.h}</span><span className="cd-label">horas</span></div>
      <span className="cd-sep">·</span>
      <div className="cd-unit"><span className="cd-num">{v.m}</span><span className="cd-label">min</span></div>
      <span className="cd-sep">·</span>
      <div className="cd-unit"><span className="cd-num">{v.s}</span><span className="cd-label">seg</span></div>
    </div>
  );
}
