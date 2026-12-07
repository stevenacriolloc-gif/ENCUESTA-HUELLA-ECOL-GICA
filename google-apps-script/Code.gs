/**
 * Receptor de entrevistas para Google Sheets.
 * Pegar en la hoja: Extensiones > Apps Script, guardar y publicar como
 * "Aplicación web" (Ejecutar como: Yo · Acceso: Cualquier persona).
 * Si ya estaba publicada: Implementar > Gestionar implementaciones > editar (lápiz)
 * > Versión: Nueva versión > Implementar. Así la URL /exec no cambia.
 */

// Debe ser igual a la variable SHEETS_TOKEN configurada en Render
const TOKEN = 'PEGAR_AQUI_EL_TOKEN';
const HOJA = 'Entrevistas';

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const data = JSON.parse(e.postData.contents);
    if (data.token !== TOKEN) return salida({ ok: false, error: 'token inválido' });
    delete data.token;

    const libro = SpreadsheetApp.getActiveSpreadsheet();
    const hoja = libro.getSheetByName(HOJA) || libro.insertSheet(HOJA);

    // Encabezados: se agregan columnas nuevas cuando aparecen
    let cab = hoja.getLastColumn() ? hoja.getRange(1, 1, 1, hoja.getLastColumn()).getValues()[0] : [];
    const nuevas = Object.keys(data).filter((k) => cab.indexOf(k) === -1);
    if (nuevas.length) {
      hoja.getRange(1, cab.length + 1, 1, nuevas.length).setValues([nuevas]);
      cab = cab.concat(nuevas);
      hoja.setFrozenRows(1);
    }
    const fila = cab.map((k) => (data[k] === undefined || data[k] === null ? '' : data[k]));

    // Si la finca ya existe (misma clave codigo_finca), se reemplaza su fila
    const col = cab.indexOf('codigo_finca') + 1;
    let destino = hoja.getLastRow() + 1;
    if (col > 0 && hoja.getLastRow() > 1) {
      const codigos = hoja.getRange(2, col, hoja.getLastRow() - 1, 1).getValues().map((r) => String(r[0]));
      const i = codigos.indexOf(String(data.codigo_finca));
      if (i >= 0) destino = i + 2;
    }
    hoja.getRange(destino, 1, 1, fila.length).setValues([fila]);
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
