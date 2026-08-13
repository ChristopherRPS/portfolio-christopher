# Portafolio — Christopher Pérez Silva

Sitio de portafolio para Data Analyst Jr. / Data Engineering, construido con Next.js 16 (App Router), TypeScript, Tailwind CSS v4.

## Empezar

```bash
npm install
npm run dev
```

Abre http://localhost:3000

## Estructura

- `app/` — páginas (landing + `/proyectos/[slug]` generado dinámicamente)
- `components/ui` — botones, badges, métricas (design system base)
- `components/layout` — Navbar, Footer
- `components/sections` — Hero, About, Skills, ProjectsGrid, Experience, Contact
- `components/projects` — ProjectCard, ProjectDetail, DashboardEmbed
- `content/` — datos del sitio en JSON (proyectos, experiencia, skills)
- `types/project.ts` — tipos TypeScript del contenido

## Cómo agregar un nuevo proyecto

Crea un archivo `content/projects/mi-nuevo-proyecto.json` siguiendo la misma forma que los existentes (ver `types/project.ts`). La página `/proyectos/mi-nuevo-proyecto` y la tarjeta en la landing se generan solas — no hay que tocar componentes.

## Dashboards de Power BI

Los proyectos de fraude, riesgo crediticio y churn usan Power BI. Mientras no estén publicados (Publish to Web), `dashboard.embedUrl` se deja vacío y el sitio muestra un placeholder con link al repo. Cuando publiques un dashboard, agrega la URL de embed en el JSON correspondiente:

```json
"dashboard": {
  "tool": "Power BI",
  "embedUrl": "https://app.powerbi.com/view?r=...",
  "note": "..."
}
```

## CV descargable

El botón "Descargar CV" apunta a `public/cv/Christopher-Perez-Silva-CV.pdf`. Reemplaza ese archivo cuando actualices el CV.

## Deploy

Pensado para desplegar en Vercel: conecta el repo de GitHub y el build se detecta automáticamente (`npm run build`).
