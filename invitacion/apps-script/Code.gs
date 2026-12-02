/**
 * RSVP Fale & Nico → Google Sheets
 *
 * Cómo instalarlo:
 * 1. En Google Drive creá una Hoja de cálculo (ej. "RSVP Fale & Nico").
 * 2. Menú Extensiones → Apps Script. Borrá lo que haya y pegá este archivo.
 * 3. Cambiá SECRET por la misma clave que pusiste en RSVP_SECRET (.env.local).
 * 4. Implementar → Nueva implementación → Tipo "Aplicación web".
 *      Ejecutar como: Yo
 *      Quién tiene acceso: Cualquier persona
 * 5. Copiá la URL que termina en /exec y pegala en GOOGLE_SCRIPT_URL (.env.local).
 *
 * Si después cambiás este código: Implementar → Administrar implementaciones →
 * editar (lápiz) → Versión: "Nueva versión". Así la URL no cambia.
 *
 * Para bajarlo como Excel: Archivo → Descargar → Microsoft Excel (.xlsx).
 */

const SECRET = 'PONER_LA_CLAVE_ACA'; // la misma que RSVP_SECRET en .env.local y en Vercel
const HOJA = 'RSVP';
const COLUMNAS = ['Fecha', 'Nombre', 'Email', 'Asiste', 'Personas', 'Restricciones', 'Mensaje'];

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.secret !== SECRET) return json({ ok: false, error: 'No autorizado' });

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(HOJA) || ss.insertSheet(HOJA);
    if (sh.getLastRow() === 0) {
      sh.appendRow(COLUMNAS);
      sh.getRange(1, 1, 1, COLUMNAS.length).setFontWeight('bold');
      sh.setFrozenRows(1);
    }

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      sh.appendRow([
        new Date(),
        d.nombre,
        d.email,
        d.asistencia,
        d.personas,
        d.restricciones,
        d.mensaje,
      ]);
    } finally {
      lock.releaseLock();
    }
    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  }
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
