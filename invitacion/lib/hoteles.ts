/* ─── HOTELES ─────────────────────────────
   Completá cada hotel. Los campos opcionales se pueden borrar.
   Mientras la lista esté vacía se muestra "Próximamente".

   Ejemplo:
   {
     nombre: "Hotel Ejemplo",
     zona: "Pilar",
     distancia: "15 min de la fiesta",
     telefono: "+54 11 1234-5678",
     link: "https://www.hotelejemplo.com",
     nota: "Mencioná la boda de Fale & Nico para tarifa especial",
   },
*/
export type Hotel = {
  nombre: string;
  zona: string;
  distancia?: string;
  telefono?: string;
  link?: string;
  nota?: string;
};

export const HOTELES: Hotel[] = [];
