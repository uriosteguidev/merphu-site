# MERPHU — Modern Engineering / Portal corporativo V2
Portal estático bilingüe de MERPHU — Software & Cloud Solutions, un Hybrid Technology Studio. Usa Astro 7.4.14, TypeScript y Tailwind CSS 4.

## Desarrollo local

Usa Node.js 24.23.0 (fijado en `.node-version`) y pnpm 10.34.9 (declarado en `package.json`).

```bash
pnpm install --frozen-lockfile
pnpm dev
pnpm check
pnpm exec tsc --noEmit
pnpm build
pnpm audit
pnpm preview
```

Rutas `/es/` y `/en/`, con página corporativa (`studio/`), servicios (`services/:slug/`), índice de industrias (`industries/`), fichas sectoriales (`industries/:slug/`) y consulta (`consultation/`) en ambos idiomas. Inicio en español. Los activos SVG vienen del kit de identidad V1.

El contenido bilingüe vive en `src/content.ts`, `src/company.ts` y `src/industries.ts`. Las páginas comparten `src/layouts/Base.astro`, los componentes de `src/components/` y los estilos responsive de `src/styles/global.css`. Las rutas están en `src/pages/` y los activos estáticos en `public/`.

Los enlaces de consulta de cada industria preseleccionan el sector en el formulario. La capacidad Nube e infraestructura cubre entornos cloud, locales e híbridos y conserva la ruta `services/cloud-solutions/`.

## Módulo de industrias V2

- `src/industries.ts` reúne los seis sectores y sus resúmenes bilingües. Para sumar un sector, agrega su slug y sus textos ES/EN. Agrega un bloque `detail` bilingüe cuando tenga contenido propio. Los sectores con solo un resumen enlazan a consulta con la industria preseleccionada.
- `src/components/IndustryCards.astro` comparte el catálogo entre la portada y el índice de industrias. La ruta de detalle genera las fichas de Banca y servicios financieros, Educación y Despachos contables y servicios profesionales. Servicios profesionales conserva la ficha contable en `industries/accounting-professional-services/`.
- `src/pages/sitemap.xml.ts` genera `/sitemap.xml` durante el build e incluye automáticamente el índice y las fichas de industrias publicadas en ambos idiomas.

## Contenido corporativo V2

- `src/company.ts` centraliza la propuesta de valor, el propósito, la filosofía, los modelos de colaboración y las categorías del ecosistema tecnológico. Los nombres de las tecnologías se declaran una vez y los encabezados de categoría se traducen por idioma.
- `src/pages/[lang]/index.astro` presenta el mensaje corporativo y enlaza a `src/pages/[lang]/studio.astro`. Ambas páginas comparten la metodología de `src/components/Approach.astro`, que también admite las descripciones sectoriales, y el CTA de `src/components/ConsultationCta.astro`. Los textos generales y las etiquetas de navegación viven en `src/content.ts`.
- `src/layouts/Base.astro` enlaza Studio/Nosotros con la ruta de cada idioma y genera URLs canónicas, alternas y Open Graph a partir del dominio configurado en Astro. Las dos rutas corporativas figuran en `/sitemap.xml`.
- `src/styles/global.css` usa un indicador de foco para fondos claros y otro para fondos oscuros. La página corporativa reutiliza las rejillas y los tokens de la marca.

## Migración y seguridad de dependencias

- Astro 7.4.14 compila el sitio en modo estático con Vite 8.4.1 y Tailwind CSS 4.3.5. El build genera 23 páginas, incluidas las variantes ES/EN y la raíz.
- `pnpm-workspace.yaml` exige una hora de antigüedad para nuevas resoluciones, bloquea fuentes exóticas en dependencias transitivas, exige la versión declarada de pnpm y trata como errores los conflictos de dependencias pares y los scripts de instalación pendientes de aprobación. La lista de aprobación se limita a `sharp`.
- La auditoría inicial detectó esbuild 0.27.7 a través de Vite. Se retiró esa dependencia par opcional con un override acotado a Vite 8.4.1 y se regeneró `pnpm-lock.yaml`. Vite usa su configuración predeterminada con Rolldown y Oxc. Al actualizar Vite, revisa si el override sigue siendo necesario y vuelve a ejecutar los checks, el build y la auditoría. [Aviso GHSA-g7r4-m6w7-qqqr](https://github.com/advisories/GHSA-g7r4-m6w7-qqqr) · [Guía de migración de Vite 8](https://v8.vite.dev/guide/migration)
- El repositorio incluye el lockfile de pnpm. `node_modules/`, `.astro/` y `dist/` se generan localmente y se excluyen de Git.

**Conversión:** por defecto el formulario solo prepara y permite copiar una solicitud; no transmite datos, no reserva citas. Configura `PUBLIC_BOOKING_URL` (URL HTTPS de la agenda) y `PUBLIC_CONTACT_EMAIL` (correo real, verificado) en un archivo local `.env` para habilitar agenda externa y mailto. El usuario envía el correo manualmente. Para producción se recomienda un backend/form provider con protección antispam, consentimiento y aviso de privacidad revisado. No se inventaron datos de contacto ni casos de éxito.

**Antes de publicar:** revisar logo final y marca, contrastes y accesibilidad con pruebas reales, dominio y DNS, sitemap, privacidad, SEO, analítica opcional con consentimiento, formulario y agenda, pruebas en dispositivos y auditoría de dependencias con pnpm. Las rutas de proyectos e insights quedan para fase posterior.
