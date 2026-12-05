const express = require('express');
const path = require('path');
const { Pool } = require('pg');

const PORT = process.env.PORT || 3000;
const DATABASE_URL = process.env.DATABASE_URL;
const DASHBOARD_PASSWORD = process.env.DASHBOARD_PASSWORD || '';
const SHEETS_WEBHOOK_URL = process.env.SHEETS_WEBHOOK_URL || '';
const SHEETS_TOKEN = process.env.SHEETS_TOKEN || '';
const SHEET_LINK = process.env.SHEET_LINK || ''; // enlace para abrir la hoja desde el dashboard

if (!DATABASE_URL) {
  console.error('Falta la variable DATABASE_URL');
  process.exit(1);
}

const isLocal = /localhost|127\.0\.0\.1/.test(DATABASE_URL);
const pool = new Pool({
  connectionString: DATABASE_URL,
  ssl: isLocal ? false : { rejectUnauthorized: false }
});

// Opciones válidas (deben coincidir con public/index.html)
const OPCIONES = {
  edad: ['18-24', '25-34', '35-44', '45+'],
  transporte: ['A pie / bici', 'Bus', 'Moto', 'Auto'],
  reciclaje: ['Siempre', 'A veces', 'Nunca']
};

async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS respuestas (
      id           SERIAL PRIMARY KEY,
      creado       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      edad         TEXT NOT NULL,
      transporte   TEXT NOT NULL,
      dias_carne   INTEGER NOT NULL,
      reciclaje    TEXT NOT NULL,
      preocupacion INTEGER NOT NULL,
      comentario   TEXT
    );
  `);
}

// Copia a Google Sheets mediante el Apps Script publicado como aplicación web
async function enviarASheets(fila) {
  if (!SHEETS_WEBHOOK_URL) return;
  try {
    const res = await fetch(SHEETS_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token: SHEETS_TOKEN, ...fila }),
      redirect: 'follow'
    });
    if (!res.ok) console.error('Sheets respondió', res.status);
  } catch (err) {
    console.error('No se pudo copiar a Sheets:', err.message);
  }
}

function autenticar(req, res, next) {
  if (!DASHBOARD_PASSWORD) return next();
  const header = req.headers.authorization || '';
  const [tipo, valor] = header.split(' ');
  if (tipo === 'Basic' && valor) {
    const decod = Buffer.from(valor, 'base64').toString();
    const clave = decod.slice(decod.indexOf(':') + 1);
    if (clave === DASHBOARD_PASSWORD) return next();
  }
  res.set('WWW-Authenticate', 'Basic realm="Dashboard", charset="UTF-8"');
  return res.status(401).send('Acceso restringido');
}

const app = express();
app.use(express.json({ limit: '20kb' }));

app.get('/health', (_req, res) => res.json({ ok: true }));

// Guardar una respuesta
app.post('/api/respuestas', async (req, res) => {
  const b = req.body || {};
  if (b.web) return res.status(201).json({ ok: true }); // honeypot anti-bots

  const diasCarne = Number.parseInt(b.dias_carne, 10);
  const preocupacion = Number.parseInt(b.preocupacion, 10);
  const comentario = typeof b.comentario === 'string' ? b.comentario.trim().slice(0, 500) : '';

  const valido =
    OPCIONES.edad.includes(b.edad) &&
    OPCIONES.transporte.includes(b.transporte) &&
    OPCIONES.reciclaje.includes(b.reciclaje) &&
    Number.isInteger(diasCarne) && diasCarne >= 0 && diasCarne <= 7 &&
    Number.isInteger(preocupacion) && preocupacion >= 1 && preocupacion <= 5;

  if (!valido) return res.status(400).json({ ok: false, error: 'Respuesta incompleta o inválida' });

  try {
    const { rows } = await pool.query(
      `INSERT INTO respuestas (edad, transporte, dias_carne, reciclaje, preocupacion, comentario)
       VALUES ($1,$2,$3,$4,$5,$6) RETURNING id, creado`,
      [b.edad, b.transporte, diasCarne, b.reciclaje, preocupacion, comentario || null]
    );
    const fila = {
      id: rows[0].id,
      creado: rows[0].creado.toISOString(),
      edad: b.edad,
      transporte: b.transporte,
      dias_carne: diasCarne,
      reciclaje: b.reciclaje,
      preocupacion,
      comentario
    };
    enviarASheets(fila); // no bloquea la respuesta al usuario
    res.status(201).json({ ok: true, id: fila.id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, error: 'Error al guardar' });
  }
});

// Resumen para el dashboard
app.get('/api/resumen', autenticar, async (_req, res) => {
  try {
    const q = (sql) => pool.query(sql);
    const [total, porDia, edad, transporte, carne, reciclaje, preocupacion, ultimos] = await Promise.all([
      q(`SELECT COUNT(*)::int AS n,
                COALESCE(AVG(preocupacion),0)::float AS preocupacion,
                COALESCE(AVG(dias_carne),0)::float AS carne
         FROM respuestas`),
      q(`SELECT to_char(creado AT TIME ZONE 'America/Guayaquil','YYYY-MM-DD') AS dia, COUNT(*)::int AS n
         FROM respuestas GROUP BY 1 ORDER BY 1`),
      q(`SELECT edad AS k, COUNT(*)::int AS n FROM respuestas GROUP BY 1`),
      q(`SELECT transporte AS k, COUNT(*)::int AS n FROM respuestas GROUP BY 1`),
      q(`SELECT dias_carne AS k, COUNT(*)::int AS n FROM respuestas GROUP BY 1`),
      q(`SELECT reciclaje AS k, COUNT(*)::int AS n FROM respuestas GROUP BY 1`),
      q(`SELECT preocupacion AS k, COUNT(*)::int AS n FROM respuestas GROUP BY 1`),
      q(`SELECT id, creado, edad, transporte, dias_carne, reciclaje, preocupacion, comentario
         FROM respuestas ORDER BY id DESC LIMIT 8`)
    ]);
    const mapa = (r) => Object.fromEntries(r.rows.map((x) => [x.k, x.n]));
    res.json({
      total: total.rows[0].n,
      preocupacionMedia: total.rows[0].preocupacion,
      carneMedia: total.rows[0].carne,
      porDia: porDia.rows,
      edad: mapa(edad),
      transporte: mapa(transporte),
      diasCarne: mapa(carne),
      reciclaje: mapa(reciclaje),
      preocupacion: mapa(preocupacion),
      ultimos: ultimos.rows,
      opciones: OPCIONES,
      sheetLink: SHEET_LINK
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al consultar' });
  }
});

// Descarga completa en CSV
app.get('/api/export.csv', autenticar, async (_req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM respuestas ORDER BY id');
    const cols = ['id', 'creado', 'edad', 'transporte', 'dias_carne', 'reciclaje', 'preocupacion', 'comentario'];
    const esc = (v) => {
      if (v === null || v === undefined) return '';
      const s = v instanceof Date ? v.toISOString() : String(v);
      return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };
    const csv = [cols.join(','), ...rows.map((r) => cols.map((c) => esc(r[c])).join(','))].join('\n');
    res.set('Content-Type', 'text/csv; charset=utf-8');
    res.set('Content-Disposition', 'attachment; filename="respuestas.csv"');
    res.send('﻿' + csv);
  } catch (err) {
    console.error(err);
    res.status(500).send('Error al exportar');
  }
});

app.get('/dashboard', autenticar, (_req, res) =>
  res.sendFile(path.join(__dirname, 'views', 'dashboard.html'))
);
app.use(express.static(path.join(__dirname, 'public'), { index: 'index.html' }));

initDb()
  .then(() => app.listen(PORT, () => console.log(`Encuesta en puerto ${PORT}`)))
  .catch((err) => {
    console.error('No se pudo iniciar la base de datos:', err);
    process.exit(1);
  });
