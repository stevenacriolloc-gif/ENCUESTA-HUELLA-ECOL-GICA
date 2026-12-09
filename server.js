const express = require('express');
const path = require('path');
const { Pool } = require('pg');
const { BLOQUES } = require('./public/schema.js');
const ind = require('./lib/indicadores');

const PORT = process.env.PORT || 3000;
const DATABASE_URL = process.env.DATABASE_URL;
const DASHBOARD_PASSWORD = process.env.DASHBOARD_PASSWORD || '';
const SHEETS_WEBHOOK_URL = process.env.SHEETS_WEBHOOK_URL || '';
const SHEETS_TOKEN = process.env.SHEETS_TOKEN || '';
const SHEET_LINK = process.env.SHEET_LINK || '';

if (!DATABASE_URL) {
  console.error('Falta la variable DATABASE_URL');
  process.exit(1);
}

const isLocal = /localhost|127\.0\.0\.1/.test(DATABASE_URL);
const pool = new Pool({ connectionString: DATABASE_URL, ssl: isLocal ? false : { rejectUnauthorized: false } });

async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS entrevistas (
      id            SERIAL PRIMARY KEY,
      codigo_finca  TEXT UNIQUE NOT NULL,
      creado        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      actualizado   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      comunidad     TEXT,
      datos         JSONB NOT NULL
    );
  `);
}

// Convierte una entrevista en una fila plana (Google Sheets y CSV)
const CAMPOS = BLOQUES.flatMap((b) => b.campos);
function aplanar(fila) {
  const d = fila.datos || {};
  const o = { id: fila.id, codigo_finca: fila.codigo_finca, creado: new Date(fila.creado).toISOString(), actualizado: new Date(fila.actualizado).toISOString() };
  for (const c of CAMPOS) {
    const v = d[c.k];
    if (c.t === 'geo') {
      o.latitud = v?.lat ?? ''; o.longitud = v?.lon ?? ''; o.altitud = v?.alt ?? '';
    } else if (c.t === 'group') {
      for (const s of c.f) o[`${c.k}_${s.k}`] = v?.[s.k] ?? '';
    } else if (c.t === 'matrix') {
      for (const r of c.rows) for (const col of c.cols) o[`${c.k}_${r.k}_${col.k}`] = v?.[r.k]?.[col.k] ?? '';
    } else if (c.t === 'repeat') {
      o[`${c.k}_n`] = Array.isArray(v) ? v.length : 0;
      o[c.k] = Array.isArray(v) && v.length ? JSON.stringify(v) : '';
    } else if (c.t === 'multi') {
      o[c.k] = Array.isArray(v) ? v.join('; ') : '';
    } else if (c.k !== 'codigo_finca') {
      o[c.k] = v ?? '';
    }
  }
  const i = ind.calcular(d);
  for (const [k, v] of Object.entries(i)) {
    if (v && typeof v === 'object') for (const [k2, v2] of Object.entries(v)) o[`ind_${k}_${k2}`] = v2 ?? '';
    else o[`ind_${k}`] = v ?? '';
  }
  return o;
}

async function enviarASheets(plano) {
  if (!SHEETS_WEBHOOK_URL) return;
  try {
    const res = await fetch(SHEETS_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token: SHEETS_TOKEN, ...plano }),
      redirect: 'follow'
    });
    const txt = await res.text();
    if (!res.ok || !/"ok":\s*true/.test(txt)) console.error('Sheets:', res.status, txt.slice(0, 200));
  } catch (err) {
    console.error('No se pudo copiar a Sheets:', err.message);
  }
}

function autenticar(req, res, next) {
  if (!DASHBOARD_PASSWORD) return next();
  const [tipo, valor] = (req.headers.authorization || '').split(' ');
  if (tipo === 'Basic' && valor) {
    const dec = Buffer.from(valor, 'base64').toString();
    if (dec.slice(dec.indexOf(':') + 1) === DASHBOARD_PASSWORD) return next();
  }
  res.set('WWW-Authenticate', 'Basic realm="Dashboard", charset="UTF-8"');
  return res.status(401).send('Acceso restringido');
}

const app = express();
app.use(express.json({ limit: '300kb' }));

app.get('/health', (_req, res) => res.json({ ok: true }));

// Guardar (o corregir) una entrevista; el código de finca la identifica
app.post('/api/entrevistas', async (req, res) => {
  const d = req.body && typeof req.body.datos === 'object' ? req.body.datos : null;
  const codigo = String(d?.codigo_finca || '').trim().slice(0, 60);
  if (!d || !codigo) return res.status(400).json({ ok: false, error: 'Falta el código de la finca' });
  if (d.consentimiento !== 'Sí') return res.status(400).json({ ok: false, error: 'Sin consentimiento no se guarda la entrevista' });
  d.codigo_finca = codigo;
  delete d._paso;
  try {
    const { rows } = await pool.query(
      `INSERT INTO entrevistas (codigo_finca, comunidad, datos) VALUES ($1, $2, $3)
       ON CONFLICT (codigo_finca) DO UPDATE SET datos = EXCLUDED.datos, comunidad = EXCLUDED.comunidad, actualizado = NOW()
       RETURNING id, codigo_finca, creado, actualizado, datos, (xmax <> 0) AS actualizada`,
      [codigo, String(d.comunidad || '').slice(0, 120) || null, d]
    );
    enviarASheets(aplanar(rows[0]));
    res.status(201).json({ ok: true, id: rows[0].id, actualizada: rows[0].actualizada, indicadores: ind.calcular(d) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, error: 'Error al guardar' });
  }
});

// Entrevistas con sus indicadores, para el dashboard
app.get('/api/resumen', autenticar, async (_req, res) => {
  try {
    const { rows } = await pool.query('SELECT id, codigo_finca, comunidad, creado, actualizado, datos FROM entrevistas ORDER BY creado');
    res.json({
      parametros: { dias_laborables: ind.DIAS_LABORABLES, jornales_uth: ind.JORNALES_UTH, sbu: ind.SBU, umbral_reposicion: ind.UMBRAL_REPOSICION, umbral_sobrevivencia: ind.UMBRAL_SOBREVIVENCIA },
      sheetLink: SHEET_LINK,
      fincas: rows.map((f) => ({
        id: f.id, codigo: f.codigo_finca, comunidad: f.comunidad, creado: f.creado,
        fecha: f.datos.fecha || null, ind: ind.calcular(f.datos)
      }))
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al consultar' });
  }
});

// Descarga completa en CSV (una fila por finca)
app.get('/api/export.csv', autenticar, async (_req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM entrevistas ORDER BY id');
    const planos = rows.map(aplanar);
    const cols = planos.length ? Object.keys(planos[0]) : Object.keys(aplanar({ id: '', codigo_finca: '', creado: new Date(), actualizado: new Date(), datos: {} }));
    const esc = (v) => {
      const s = v === null || v === undefined ? '' : String(v);
      return /[",\n;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };
    const csv = [cols.join(','), ...planos.map((p) => cols.map((c) => esc(p[c])).join(','))].join('\n');
    res.set('Content-Type', 'text/csv; charset=utf-8');
    res.set('Content-Disposition', 'attachment; filename="entrevistas.csv"');
    res.send('﻿' + csv);
  } catch (err) {
    console.error(err);
    res.status(500).send('Error al exportar');
  }
});

app.get('/dashboard', autenticar, (_req, res) => res.sendFile(path.join(__dirname, 'views', 'dashboard.html')));
app.use(express.static(path.join(__dirname, 'public'), { index: 'index.html' }));

initDb()
  .then(() => app.listen(PORT, () => console.log(`Entrevista en puerto ${PORT}`)))
  .catch((err) => {
    console.error('No se pudo iniciar la base de datos:', err);
    process.exit(1);
  });
