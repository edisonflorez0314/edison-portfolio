# Portafolio de Edison

Portafolio profesional (Next.js + Tailwind + Framer Motion) que muestra los
proyectos para conseguir clientes. **Publicado en:**
**https://edison-portafolio.web.app**

## Se actualiza solo (casi)

Toda la página se arma desde **un único archivo**: `lib/projects.ts`.
Para **añadir un proyecto nuevo**:

1. Abre `lib/projects.ts` y copia un bloque de `projects`. Edita:
   - `title`, `category` (una de las de `categories`), `tagline`, `description`, `tags`
   - `url` (opcional) → aparece el botón **Ver en vivo** + el link visible
   - `image` (opcional) → una captura en `public/shots/` (si no, sale un degradado)
   - `status`: `"live"` o `"wip"`
2. Doble clic en **`publicar\Actualizar-Portafolio.bat`** → compila y publica.

No hay que tocar el diseño: las tarjetas, el filtro por categoría y las
estadísticas se generan solos desde los datos.

## Correr en local

```
npm install
npm run dev -- -p 3004     # desarrollo
```

## Publicar a mano

```
set EXPORT=1 && npm run build    # genera out/
firebase deploy --only hosting:edison-portafolio --project gestionpro-21ce4
```

## Proyectos enlazados (en vivo)

- Caja Maestra → cajamaestra-landing.web.app
- Suite POS → gymmaestro.web.app
- Velocity Motors → velocity-motors-demo.web.app
- Chronos → chronos-watch-demo.web.app
- Fall Line House → fall-line-house-demo.web.app
- Servicios → edison-servicios.web.app

Los canales de YouTube y la automatización están como "En producción" (sin
link) hasta que tengan URL pública — agrégala en `lib/projects.ts` cuando la
tengas.
