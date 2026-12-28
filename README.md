# MADALAB PRO · Web institucional 2.2

Sitio multipágina de Madalab, con Astro, TypeScript y fuentes locales.
No es un portal de pacientes, no guarda datos clínicos ni ofrece autenticación. El sistema oficial y el panel administrativo se integrarán más adelante.

## Desarrollo

Requiere Node.js 24.

```bash
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

## Publicación

GitHub Pages publica desde main mediante GitHub Actions (Node.js 24).
La base predeterminada es /madalab. Para otro dominio configure SITE_URL y BASE_PATH=/.
En Hostinger, compile con esas variables y suba dist/ a public_html.

## Gestión de contenidos

- `src/data.ts`: contactos, dirección técnica, horarios habituales de extracción, horarios de atención, avisos, áreas y preguntas frecuentes.
- `aviso`: mensaje visible en todas las páginas. Vacío lo oculta.
- `excepciones`: cambios por fecha local de Argentina. Ejemplo de formato, no información real:
  `{fecha:'AAAA-MM-DD', cerrado:true, nota:'Texto confirmado por el laboratorio'}` o
  `{fecha:'AAAA-MM-DD', inicio:'08:00', fin:'09:00', nota:'Horario excepcional confirmado'}`.
- Sólo incluir especialidades, coberturas, excepciones e indicaciones aprobadas por la dirección técnica.
- Las áreas de consulta orientativas no son prestaciones confirmadas.
- Reemplazar fotografías ilustrativas en `public/assets/` por imágenes reales autorizadas cuando estén disponibles.
- La fotografía editorial de portada es generada e ilustrativa; no representa al equipo ni a las instalaciones reales.

La web no almacena consultas ni integra analítica. El mapa carga desde Google; WhatsApp, Facebook y el mapa son servicios externos. Las consultas se preparan localmente y se confirman en WhatsApp.
La consulta de resultados es un acceso de contacto, no un portal.
Se mantienen redirecciones desde rutas anteriores y SEO: canonical, Open Graph, JSON-LD, sitemap y robots.
