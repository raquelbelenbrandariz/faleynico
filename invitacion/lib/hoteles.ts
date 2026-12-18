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

export const HOTELES: Hotel[] = [
  { nombre: "Hotel Alto San Isidro", zona: "San Isidro", link: "https://www.hotelaltosanisidro.com/es/index.html" },
  { nombre: "San Isidro Plaza Hotel", zona: "San Isidro", link: "https://www.sanisidroplazahotel.com/es/index.html" },
  { nombre: "Villa Isidro", zona: "San Isidro", link: "https://villaisidro.com.ar/" },
  { nombre: "Posada de San Isidro", zona: "San Isidro", link: "https://www.instagram.com/posadadesanisidro/?hl=es" },
  { nombre: "Hotel del Casco", zona: "San Isidro", link: "https://www.hoteldelcasco.com.ar/" },
];
