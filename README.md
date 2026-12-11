# Encuesta · Sistemas de producción de San Joaquín (cuestionario v4)

Cuestionario estructurado a familias productoras de San Joaquín según el enfoque sistémico de Apollin y Eberhart (1999): 220 preguntas en 47 grupos y seis módulos (I identificación, S social, A agrícola, T tecnológico, E ecológico, C cultural), con los mismos códigos, categorías y saltos del documento `Cuestionario_San_Joaquin_v4.tex`. Cada entrevista se guarda en **PostgreSQL** (tabla `entrevistas_v4`, datos en JSONB con las claves de los códigos, por ejemplo `I1` o `S1.3`), se copia a **Google Sheets** si está configurado y alimenta el **dashboard** de indicadores.

- `public/schema.js` se genera con `python3 tools/gen_schema.py Cuestionario_San_Joaquin_v4.tex public/schema.js`; ahí están los saltos, las tablas que repiten filas y los filtros (T3 solo con riego; A7, A8, A9 y E10 solo con animales).
- Se añadieron dos identificadores que el documento no numera: `A7.0` (especie) y `T6.0` (producto de T5), y al cierre `Q1` (calidad de la información) y `Q2` (justificación).
- Los códigos 97, 98 y 99 se guardan en `<código>_esp`.
- Una entrevista cuyo código de finca empieza por `PRUEBA` queda marcada como prueba y no entra en el dashboard.
- La tabla `entrevistas` de la guía anterior se conserva sin cambios.

El cálculo de indicadores está en `lib/indicadores.js`. Variables opcionales: `SBU` (482 USD), `UMBRAL_REPOSICION`, `UMBRAL_SOBREVIVENCIA`, `DIAS_LABORABLES` (240), `JORNALES_UTH` (220) y `EDAD_ANCIANO` (65).

## Rutas

| Ruta | Contenido |
|---|---|
| `/` | Cuestionario (una pantalla por grupo); guarda borrador en el equipo |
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
