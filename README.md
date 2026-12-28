# MADALAB PRO

Sitio institucional multipágina de Madalab, desarrollado con Astro, TypeScript y fuentes locales.

## Desarrollo
Requiere Node.js 24.
```bash
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

## Despliegue
GitHub Pages publica automáticamente desde main con GitHub Actions y Node.js 24.
La base predeterminada es /madalab. Para otro dominio configure SITE_URL y BASE_PATH=/.
Para Hostinger, compile con esas variables y suba el contenido de dist/ a public_html.

## Contenidos
Los datos institucionales, horarios, preguntas y áreas de consulta se editan en src/data.ts.
Las áreas de consulta son orientativas: no constituyen prestaciones confirmadas.
Confirmar con dirección técnica las áreas, cobertura, horarios generales, feriados e indicaciones antes de publicar cambios de contenido.
Las consultas se arman localmente y sólo se envían si el paciente confirma en WhatsApp; no se almacenan datos clínicos.

## Compatibilidad
Se conservan enlaces a rutas de la versión previa, con redirecciones a las secciones vigentes.
SEO: canonicals, Open Graph, Twitter Card, JSON-LD, sitemap y robots.
