# MADALAB · V6 multipágina

Sitio estático de siete páginas en GitHub Pages. Cada directorio contiene su propio HTML; no requiere servidor, base de datos ni un router de JavaScript.

- `index.html`: portada y accesos directos.
- `horarios/index.html`: horarios de extracción y atención general.
- `estudios/index.html`: 16 áreas de consulta, búsqueda y filtros.
- `pacientes/index.html`: preparación, checklist imprimible, cobertura y FAQ.
- `resultados/index.html`: modalidad de entrega y futuro portal.
- `nosotros/index.html`: laboratorio y dirección técnica.
- `contacto/index.html`: dirección, canales y consultas guiadas.
- `assets/site-v6.css`, `assets/site-v6.js`: estilos y funciones compartidas.
- `manifest.webmanifest`, `sw.js`: instalación compatible y caché de páginas públicas. Versionar el caché y actualizar los recursos al modificar archivos.
- `sitemap.xml`: siete URLs canónicas. Las páginas tienen metadatos únicos y migas de pan estructuradas.
- Los antiguos enlaces con #horarios, #servicios, #pacientes, etc. se redirigen a la nueva página correspondiente mediante JavaScript.
- Completar `portalUrl` en el JS con la URL HTTPS oficial del proveedor de resultados cuando se reciba. No almacenar resultados en GitHub Pages.
- Fotografías ilustrativas; especialidades sujetas a confirmación; estado horario no considera feriados.
