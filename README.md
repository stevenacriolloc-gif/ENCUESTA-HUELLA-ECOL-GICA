# Encuesta · Huella ecológica

Encuesta web (Node.js + Express) desplegada en Render. Cada respuesta se guarda en **PostgreSQL** (Render), se copia a **Google Sheets** y alimenta un **dashboard en vivo**.

## Rutas

| Ruta | Contenido |
|---|---|
| `/` | Encuesta (6 preguntas) |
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
