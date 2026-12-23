# MADALAB · V5
Landing estática sin backend, sin analítica de terceros ni captura de información personal.

- `index.html`: contenido, SEO y datos estructurados.
- `assets/site-v5.css`: estilos, accesibilidad y diseño adaptable.
- `assets/site-v5.js`: navegación, horarios (zona de Buenos Aires, sin feriados), buscador, checklist, consultas e instalación.
- `manifest.webmanifest` y `sw.js`: instalación en navegadores compatibles y caché offline de la información pública tras una visita online exitosa.
- Para actualizar la caché, cambiar VERSION en `sw.js`, y si se cambia CSS/JS, versionar sus nombres y actualizar las referencias del HTML y el array RESOURCES.
- En `assets/site-v5.js`, completar `portalUrl` con la URL HTTPS oficial del proveedor externo cuando se reciba. No crear un inicio de sesión local ni almacenar resultados en Pages.
- Las imágenes de atención y laboratorio son ilustrativas. Sustituirlas por fotografías reales autorizadas cuando estén disponibles.
- Las especialidades son áreas de consulta: validar prestaciones, cobertura, horarios especiales y modalidades con la dirección técnica antes de retirar las aclaraciones.
