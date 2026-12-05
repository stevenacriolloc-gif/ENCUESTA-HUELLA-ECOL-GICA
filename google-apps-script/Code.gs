/**
 * Receptor de respuestas para Google Sheets.
 * Pegar en la hoja: Extensiones > Apps Script, guardar e implementar como
 * "Aplicación web" (Ejecutar como: Yo · Acceso: Cualquier persona).
 * La URL /exec resultante va en la variable SHEETS_WEBHOOK_URL de Render.
 */

// Debe ser igual a la variable SHEETS_TOKEN configurada en Render
const TOKEN = 'PEGAR_AQUI_EL_TOKEN';

const COLUMNAS = ['id', 'creado', 'edad', 'transporte', 'dias_carne', 'reciclaje', 'preocupacion', 'comentario'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = JSON.parse(e.postData.contents);
    if (data.token !== TOKEN) return salida({ ok: false, error: 'token inválido' });

    const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (hoja.getLastRow() === 0) hoja.appendRow(COLUMNAS);

    hoja.appendRow(COLUMNAS.map((c) => (data[c] === undefined ? '' : data[c])));
    return salida({ ok: true });
  } catch (err) {
    return salida({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function salida(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
