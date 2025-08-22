# Kings Sportswear — Store (Next.js + Tailwind)

Landing eCommerce basada en la estética de Kings (oscuro + acento cian). Incluye tema claro/oscuro y tokens de diseño.

## Requisitos
- Node 18+ (recomendado 20)
- PNPM/NPM/Yarn

## Desarrollo
```bash
npm i
npm run dev
```
Abre http://localhost:3000

## Deploy en Vercel
1. Crea un repo en GitHub y sube este proyecto.
2. En Vercel, **Import Project** desde GitHub. Framework: **Next.js**.
3. Variables de entorno (si usas servicios externos): Stripe/Shopify, etc.
4. Deploy automático en cada push a `main` (producción) y PRs (previews).

### Staging
- Crea rama `staging` y actívala en Vercel como entorno *Preview*.
- Haz PRs desde feature branches a `staging`. Al aprobar, mergea a `main`.

### Dominio
- Añade `tienda.kingssportswear.com` en Vercel → Domains.
- En tu DNS crea un **CNAME** para `tienda` apuntando al target que indica Vercel.

## Notas
- Las imágenes de ejemplo vienen de Unsplash; configura `next.config.js` si usas tu propio CDN.
- Los tokens están en `globals.css` **y** en `page.tsx` (DesignTokens). Puedes dejar solo uno de los dos para evitar duplicación.
