# MADALAB
`npm install` · `npm run dev` · `npm run check` · `npm run build` (salida en `dist/`). Requiere Node 22 o superior.

## Cambiar contenidos
Todo está en `src/data.ts`: datos, horarios, aviso de feriados, áreas (`confirmada: true` las publica) y preguntas.
Las fotos están en `public/assets/`.

## Publicar
- GitHub Pages: subir a `main` y elegir Settings > Pages > Source: GitHub Actions.
- Cloudflare Pages: comando `npm run build`, carpeta `dist`, variables `SITE_URL` y `BASE_PATH=/`; actualizar `public/robots.txt`.
  `public/_headers` solo funciona en Cloudflare.

## Pruebas
`astro check`: 0 errores. Build: 9 páginas. Enlaces y archivos internos: sin roturas.
Sin probar: Lighthouse, navegadores y celulares reales, lector de pantalla, contraste con herramienta.

## Pendiente de confirmar (dirección técnica)
- Áreas que se realizan (hoy solo Microbiología).
- Indicaciones de preparación y respuestas frecuentes.
- Obras sociales y prepagas, plazo y modalidad de resultados, portal de pacientes.
- Horario de atención general y feriados.
- Fotos reales del laboratorio y del equipo.
- Filosofía de atención y compromiso con el paciente, en palabras del laboratorio.

## No incluido
Panel de administración, Tailwind (se usó CSS propio), Lucide, buscador y animaciones de aparición.
La versión anterior tenía instalación como app (`sw.js`); no se conservó.
