// Contenido institucional. Actualizar sólo datos confirmados por la dirección técnica.
export const lab = {
  nombre: 'MADALAB', directora: 'Bioquímica Marisa del C. Dabue', matricula: 'M.P. 3855',
  direccion: 'San Martín 3237', localidad: 'Ranchos', provincia: 'Buenos Aires', cp: 'B1987',
  telefono: '02241 48-1655', tel: '+542241481655', correo: 'madalab_05@yahoo.com.ar',
  whatsapp: 'https://wa.me/5492241680697', facebook: 'https://facebook.com/LaboratorioMadalab',
  mapa: 'https://www.google.com/maps/search/?api=1&query=Madalab%20Laboratorio%20San%20Mart%C3%ADn%203237%20Ranchos',
  indicacionesMapa: 'https://www.google.com/maps/dir/?api=1&destination=San+Mart%C3%ADn+3237%2C+Ranchos%2C+Buenos+Aires',
};
export const wa = (mensaje: string) => lab.whatsapp + '?text=' + encodeURIComponent(mensaje);

// Aviso visible en todas las páginas. Vacío = oculto.
export const aviso = '';
export type Horario = { dias: number[]; etiqueta: string; inicio: string; fin: string };
export type Excepcion = { fecha: string; cerrado?: boolean; inicio?: string; fin?: string; nota?: string };
// Fecha local AAAA-MM-DD. Los horarios excepcionales sólo se cargan cuando el laboratorio los confirma.
export const excepciones: Excepcion[] = [];
export const horariosExtraccion: Horario[] = [
  { dias: [1,2,3,4,5], etiqueta: 'Lunes a viernes', inicio: '07:30', fin: '09:50' },
  { dias: [6], etiqueta: 'Sábados', inicio: '08:00', fin: '09:50' },
];
export const horaVisible = (hora: string) => hora.replace(/^0/, '');
export const extracciones = horariosExtraccion.map(h => [h.etiqueta, `${horaVisible(h.inicio)} a ${horaVisible(h.fin)} hs`]);
export const atencion = [
  ['Lunes a viernes','7:30 a 12:30 y 16:30 a 19:00 hs'],
  ['Sábados','8:00 a 12:00 hs'], ['Domingos','Cerrado']
];

// Las fichas detalladas sólo se publican si la prestación fue confirmada.
const area = (slug: string, nombre: string, texto: string, confirmada = false) => ({ slug, nombre, texto, confirmada });
export const areas = [
  area('microbiologia','Microbiología','Estudio de microorganismos, como bacterias y hongos, en distintas muestras.', true),
  area('hematologia','Hematología','Estudio de las células de la sangre.'),
  area('quimica-clinica','Química clínica','Medición de sustancias presentes en sangre y orina.'),
  area('endocrinologia','Endocrinología','Estudio de hormonas y metabolismo.'),
  area('inmunologia','Inmunología','Estudios sobre la respuesta de las defensas.'),
  area('serologia','Serología','Búsqueda de anticuerpos en la sangre.'),
  area('parasitologia','Parasitología','Búsqueda de parásitos en muestras.'),
  area('coagulacion','Coagulación','Evaluación de cómo coagula la sangre.'),
  area('biologia-molecular','Biología molecular','Detección de material genético.'),
];
// Categorías orientativas para consultar, no un listado de prestaciones confirmadas.
export const areasConsulta = [
  { nombre: 'Análisis de rutina', areas: ['Química clínica','Hematología y hemostasia','Endocrinología y metabolismo','Proteínas'] },
  { nombre: 'Inmunología y microbiología', areas: ['Microbiología','Virología e inmunoserología','Autoinmunidad y alergias','Infectología molecular'] },
  { nombre: 'Estudios especializados', areas: ['Andrología','Citología','Filiaciones','Histocompatibilidad','Medicina genómica','Oncohematología','Pesquisa neonatal','Toxicología y monitoreo de medicamentos'] },
];
export const preguntas = [
  ['¿Necesito sacar turno para la extracción?','La atención es por orden de llegada. Si tu estudio requiere un horario específico, consultanos antes de venir.'],
  ['¿Necesito ayuno?','Depende del análisis indicado. Confirmá con el laboratorio la preparación y el horario que corresponden a tu estudio.'],
  ['¿Qué documentación tengo que llevar?','Consultá si necesitás orden médica, identificación, credencial o autorización.'],
  ['¿Trabajan con obras sociales y prepagas?','Consultá previamente si tu obra social o prepaga tiene cobertura y qué requisitos se necesitan.'],
  ['¿Cómo recibo mis resultados?','Consultá con el laboratorio el plazo y la modalidad de entrega.'],
];
export const consultas = ['Conocer la preparación', 'Consultar un estudio', 'Preguntar por mis resultados', 'Consultar cobertura'];
export const coberturas = ['Sin indicar', 'Obra social', 'Prepaga', 'Particular'];
