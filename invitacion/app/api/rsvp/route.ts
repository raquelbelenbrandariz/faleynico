import { NextResponse } from "next/server";

const s = (v: unknown, max = 500) => String(v ?? "").trim().slice(0, max);

export async function POST(req: Request) {
  const url = process.env.GOOGLE_SCRIPT_URL;
  if (!url) {
    return NextResponse.json({ ok: false, error: "Falta GOOGLE_SCRIPT_URL" }, { status: 500 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Datos inválidos" }, { status: 400 });
  }

  // Campo trampa: si un bot lo completó, respondemos ok sin guardar nada
  if (s(body.website)) return NextResponse.json({ ok: true });

  const nombre = s(body.nombre, 120);
  const asistencia = s(body.asistencia, 3);
  if (!nombre || (asistencia !== "si" && asistencia !== "no")) {
    return NextResponse.json({ ok: false, error: "Faltan datos" }, { status: 400 });
  }

  const fila = {
    secret: process.env.RSVP_SECRET ?? "",
    nombre,
    email: s(body.email, 160),
    asistencia: asistencia === "si" ? "Sí" : "No",
    personas: asistencia === "si" ? 1 : 0, // la confirmación es individual
    restricciones: s(body.restricciones, 300),
    mensaje: s(body.mensaje, 1000),
  };

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(fila),
      redirect: "follow",
    });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.ok) throw new Error(data?.error ?? `HTTP ${res.status}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("RSVP: error guardando en Google Sheets", err);
    return NextResponse.json({ ok: false, error: "No se pudo guardar" }, { status: 502 });
  }
}
