# Wayra Landing

Landing page del producto **Wayra** (equipo **Kairox**): downscaling meteorológico con IA que convierte pronósticos GFS de ~27 km en mapas de temperatura a 3 km para andinistas y guías de montaña.

## Requisitos

- Node.js 20+
- npm 10+

## Instalación y ejecución local

```bash
npm install
npm run dev
```

Abre `http://localhost:5173`.

## Variables de entorno

Copia `.env.example` a `.env`:

```bash
VITE_API_URL=http://localhost:8000
```

Si `VITE_API_URL` está vacío o el backend no responde, la demo activa **modo mock** automáticamente.

### Contrato API (FastAPI)

- `GET /health` → `{ status: string }`
- `POST /forecast` body `ForecastRequest` → `ForecastResponse`

Tipos en `src/types/index.ts` y cliente en `src/lib/api.ts`.

## Scripts

| Script | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Typecheck + build de producción |
| `npm run preview` | Preview del build |
| `npm run lint` | Oxlint |
| `npm run typecheck` | TypeScript sin emitir |
| `npm run test` | Vitest |
| `npm run format` | Prettier |

## Decisiones técnicas

- **Vite + React 19 + TypeScript** con Tailwind 3 (tokens `ink` / `glacier`).
- **Framer Motion** solo en entradas y cambios de cards/tabs; el resto en CSS.
- Datos neutros en `src/data/` (`brand.ts`, `navigation.ts`, `metrics.ts`, `team.ts`); textos por idioma en `src/data/locales/`. Lo no medido es `null` y se muestra como `PENDIENTE` / `PENDING`.
- Code splitting lazy de secciones pesadas.
- Estilo copiado de HolarQ (navbar pill, botones `explore`/`glass`, radios, tipografía Plus Jakarta Sans + Geist Mono, cards animadas, labels de sección) con la paleta `ink` / `glacier` de Wayra y fondo blanco.
- Placeholders de imagen vacíos en Producto, Campo y Before/After para reemplazar después.

## Internacionalización (es / en)

- Diccionarios: `src/data/locales/es.ts` (fuente de verdad, define el tipo `Content`) y `en.ts` (debe cumplir `Content`; un test comprueba la paridad de claves).
- `src/lib/i18n.tsx`: `I18nProvider` y hook `useI18n()` (`locale`, `setLocale`, `content`). El idioma por defecto es español; la elección se guarda en `localStorage` (`wayra-locale`) y actualiza `<html lang>`, título y metas.
- Selector propio y accesible (listbox, no `<select>` nativo): `src/components/ui/LanguageSelect.tsx`.
- Para añadir un idioma: crear `locales/xx.ts`, registrarlo en `locales/index.ts` y ampliar `Locale` en `src/types`.

## Despliegue

### Vercel

1. Importa el repo.
2. Framework preset: Vite.
3. Build: `npm run build` · Output: `dist`.
4. Opcional: `VITE_API_URL`.

### Netlify

1. Build command: `npm run build`
2. Publish directory: `dist`
3. Variables en Site settings.

## Checklist: qué reemplazar

- [ ] Métricas reales en `src/data/metrics.ts` (`resultValues`: `score`, `inference`)
- [ ] Roles y bios en `src/data/team.ts` (`role`, `bio`)
- [ ] Fotos en `public/team/{dhilsen,diego,giussepe,cielo}.jpg`
- [ ] Links `github`, `video` y `contact` en `src/data/navigation.ts` (`externalLinks`)
- [ ] Revisar y traducir los textos en `src/data/locales/es.ts` y `en.ts`
- [ ] Imágenes de producto / casos / before-after
- [ ] `og.png` en `public/`
- [ ] Dominio real en `index.html` (OG) y `public/robots.txt`
