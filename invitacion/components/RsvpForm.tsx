"use client";

import { useState } from "react";

type Estado = "idle" | "enviando" | "ok" | "error";

export default function RsvpForm() {
  const [asistencia, setAsistencia] = useState<"si" | "no" | "">("");
  const [estado, setEstado] = useState<Estado>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const nombre = String(fd.get("nombre") ?? "").trim();
    if (!nombre || !asistencia) {
      setError("Por favor completá tu nombre y confirmá si asistís.");
      return;
    }
    setError("");
    setEstado("enviando");
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre,
          email: fd.get("email"),
          asistencia,
          personas: asistencia === "si" ? fd.get("personas") : 0,
          restricciones: fd.get("restricciones"),
          mensaje: fd.get("mensaje"),
          // campo trampa contra bots (debe quedar vacío)
          website: fd.get("website"),
        }),
      });
      if (!res.ok) throw new Error();
      setEstado("ok");
    } catch {
      setEstado("error");
      setError("No pudimos guardar tu respuesta. Probá de nuevo en un ratito.");
    }
  }

  if (estado === "ok") {
    return (
      <div className="rsvp-ok">
        <span className="heart">♡</span>
        <p>{asistencia === "si" ? "¡Gracias, te esperamos!" : "¡Gracias por avisarnos!"}</p>
        <span>{asistencia === "si" ? "Recibirás más detalles por email." : "Te vamos a extrañar."}</span>
      </div>
    );
  }

  return (
    <form className="rsvp-form" onSubmit={onSubmit} noValidate>
      <div className="f-field">
        <label>¿Asistís?</label>
        <div className="pills">
          <button type="button" className={`pill-btn${asistencia === "si" ? " selected" : ""}`} onClick={() => setAsistencia("si")}>Sí, ¡ahí estaré!</button>
          <button type="button" className={`pill-btn${asistencia === "no" ? " selected" : ""}`} onClick={() => setAsistencia("no")}>No puedo</button>
        </div>
      </div>
      <div className="f-row">
        <div className="f-field"><label htmlFor="nombre">Nombre completo</label><input id="nombre" name="nombre" type="text" placeholder="Tu nombre" autoComplete="name" /></div>
        <div className="f-field"><label htmlFor="email">Email</label><input id="email" name="email" type="email" placeholder="tu@email.com" autoComplete="email" /></div>
      </div>
      {asistencia !== "no" && (
        <div className="f-row">
          <div className="f-field">
            <label htmlFor="personas">Número de personas</label>
            <select id="personas" name="personas" defaultValue="1">
              {[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n} {n === 1 ? "persona" : "personas"}</option>)}
            </select>
          </div>
          <div className="f-field"><label htmlFor="restricciones">Restricciones alimentarias</label><input id="restricciones" name="restricciones" type="text" placeholder="Celíaco, vegetariano..." /></div>
        </div>
      )}
      <div className="f-field"><label htmlFor="mensaje">Mensaje para los novios</label><textarea id="mensaje" name="mensaje" placeholder="¡Dejennos un cariño!" /></div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" style={{ display: "none" }} aria-hidden="true" />
      {error && <p className="form-error">{error}</p>}
      <button className="btn-gold" type="submit" disabled={estado === "enviando"}>
        {estado === "enviando" ? "Enviando…" : "Confirmar asistencia"}
      </button>
    </form>
  );
}
