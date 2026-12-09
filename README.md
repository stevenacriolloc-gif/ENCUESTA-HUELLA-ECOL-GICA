# Entrevista · Sistemas de producción (huella ecológica)

Entrevista semiestructurada a familias productoras según el enfoque sistémico de Apollin y Eberhart (1999), con bloques social, agrícola, tecnológico, ecológico y cultural. Cada entrevista se guarda en **PostgreSQL** (tabla `entrevistas`, datos en JSONB), se copia a **Google Sheets** (pestaña `Entrevistas`) y alimenta un **dashboard** con los indicadores de la matriz (UTH, VAN, ingreso por UTH frente al umbral de reposición, etc.).

El esquema de preguntas está en `public/schema.js` y el cálculo de indicadores en `lib/indicadores.js`. Variables opcionales: `SBU` (482 USD), `UMBRAL_REPOSICION`, `UMBRAL_SOBREVIVENCIA`, `DIAS_LABORABLES` (240), `JORNALES_UTH` (220) y `EDAD_ANCIANO` (65).

## Rutas

| Ruta | Contenido |
|---|---|
| `/` | Entrevista (bloques 0 a 5); guarda borrador en el equipo |
| `/dashboard` | Dashboard en vivo (protegido con contraseña) |
| `/api/export.csv` | Descarga de todas las respuestas (protegido) |
| `/health` | Estado del servicio |

## Variables de entorno (Render)

| Variable | Uso |
|---|---|
| `DATABASE_URL` | Conexión a Postgres (la pone Render al enlazar la base) |
| `DASHBOARD_PASSWORD` | Contraseña del dashboard; el usuario puede ser cualquiera |
| `SHEETS_WEBHOOK_URL` | URL `/exec` del Apps Script de la hoja |
| `SHEETS_TOKEN` | Clave compartida con el Apps Script |
| `SHEET_LINK` | Enlace a la hoja de cálculo, para el botón del dashboard |

## Conectar Google Sheets

1. Abrir la hoja › **Extensiones › Apps Script**.
2. Pegar `google-apps-script/Code.gs` y reemplazar `PEGAR_AQUI_EL_TOKEN` por el valor de `SHEETS_TOKEN`.
3. **Implementar › Nueva implementación › Aplicación web**, con *Ejecutar como: Yo* y *Acceso: Cualquier persona*.
4. Copiar la URL que termina en `/exec` en `SHEETS_WEBHOOK_URL` de Render.

Si la copia a Sheets falla, la respuesta igual queda guardada en Postgres.

## Ejecutar en local

```bash
npm install
DATABASE_URL=postgres://usuario@localhost:5432/encuesta npm start
```
