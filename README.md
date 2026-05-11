# DAT — Landing (pacientes)

Sitio estático de una sola página para la plataforma DAT (Rosario). Stack: **Next.js 16** (App Router), **TypeScript**, **Tailwind CSS v4**, **Radix Accordion** y **lucide-react**.

## Desarrollo

```bash
npm install
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000).

## Variables de entorno (CTAs)

Los botones usan anclas internas por defecto. Para enlazar a la app o registro, definí URLs públicas (opcional):

| Variable | Uso |
|----------|-----|
| `NEXT_PUBLIC_URL_START_PATIENT` | CTA principal “Comenzar” (hero) |
| `NEXT_PUBLIC_URL_SEARCH` | “Comenzar a buscar” y similares |
| `NEXT_PUBLIC_URL_HEALTH_PRO` | “Soy profesional de la salud” |

Copiá `.env.example` a `.env.local` y ajustá los valores.

## Imágenes

Las fotos de hero y lifestyle viven en `public/images/`. Reemplazalas por entregables finales del cliente cuando estén listas (misma ruta o actualizá los `src` en `components/Hero.tsx` y `components/LifestyleCta.tsx`).

## GitHub y Vercel

1. Creá un repositorio vacío en GitHub.
2. En esta carpeta (si aún no está conectado):

   ```bash
   git remote add origin https://github.com/<tu-org>/<tu-repo>.git
   git push -u origin main
   ```

3. En [Vercel](https://vercel.com): **Add New Project** → importar el repo → framework **Next.js** (detectado automáticamente).
4. Añadí las variables de entorno en **Project Settings → Environment Variables** si usás URLs externas.
5. Cada push a `main` despliega producción; los PRs generan previews.

## Scripts

- `npm run dev` — servidor de desarrollo
- `npm run build` — compilación de producción
- `npm run start` — servir el build localmente
- `npm run lint` — ESLint
