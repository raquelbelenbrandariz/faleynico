/* ─── PANEL DE CONTROL ─────────────────────
   Para mostrar u ocultar una sección: true / false */
export const SECCIONES = {
  nosotros: true,
  evento: true,
  dresscode: true,
  galeria: false,
  rsvp: true,
  regalos: true,
  comoLlegar: true,
};

/* Fecha y hora de la fiesta (para la cuenta regresiva) */
export const FECHA_BODA = "2027-03-06T21:00:00-03:00";

/* Fecha límite para confirmar */
export const FECHA_LIMITE_RSVP = "06 de enero de 2027";

export const NAV_LINKS: { id: string; key: keyof typeof SECCIONES; label: string; mobile?: string }[] = [
  { id: "nosotros", key: "nosotros", label: "Nosotros" },
  { id: "evento", key: "evento", label: "El Evento" },
  { id: "dresscode", key: "dresscode", label: "Dress Code" },
  { id: "galeria", key: "galeria", label: "Fotos" },
  { id: "rsvp", key: "rsvp", label: "Confirmar", mobile: "Confirmar asistencia" },
  { id: "regalos", key: "regalos", label: "Regalos" },
  { id: "como-llegar", key: "comoLlegar", label: "Cómo llegar" },
];
