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
// Atención general y extracciones son servicios distintos, con excepciones independientes.
export type Franja = { inicio: string; fin: string };
export type Jornada = { dias: number[]; etiqueta: string; franjas: Franja[] };
export type ExcepcionAtencion = { fecha: string; cerrado?: boolean; franjas?: Franja[]; nota?: string };
export const horariosAtencion: Jornada[] = [
  { dias:[1,2,3,4,5], etiqueta:'Lunes a viernes', franjas:[{inicio:'07:30',fin:'12:30'},{inicio:'16:30',fin:'19:00'}] },
  { dias:[6], etiqueta:'Sábados', franjas:[{inicio:'08:00',fin:'12:00'}] },
  { dias:[0], etiqueta:'Domingos', franjas:[] },
];
export const excepcionesAtencion: ExcepcionAtencion[] = [];
export const franjaVisible = (f: Franja) => `${horaVisible(f.inicio)} a ${horaVisible(f.fin)}`;
export const atencion = horariosAtencion.map(h => [h.etiqueta, h.franjas.length ? h.franjas.map(franjaVisible).join(' y ')+' hs' : 'Cerrado']);

// Catálogo de análisis individuales. Publicar únicamente servicios aprobados por
// la dirección técnica, con indicación y disponibilidad también aprobadas.
export type EstudioConfirmado = { slug: string; nombre: string; area: string; aliases: string[]; descripcion: string; preparacion?: string };
export const estudiosConfirmados: EstudioConfirmado[] = [];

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
// Términos para orientar una búsqueda hacia un área; NO confirman prestaciones.
export const aliasesConsulta: Record<string, string[]> = {
  'Química clínica':['quimica','glucemia','glucosa','colesterol','trigliceridos','creatinina','urea','hepatograma','perfil lipidico','TGO','TGP','ALT','AST'],
  'Hematología y hemostasia':['hematologia','hemograma','recuento globular','plaquetas','coagulacion','coagulograma','RIN','TP','KPTT'],
  'Endocrinología y metabolismo':['endocrinologia','hormonas','tiroides','TSH','T3','T4','T4 libre','insulina'],
  'Proteínas':['proteinas','proteinograma','albumina','proteina c reactiva','PCR'],
  'Microbiología':['microbiologia','cultivo','urocultivo','hemocultivo','antibiograma','micologia','bacteriologia'],
  'Virología e inmunoserología':['virologia','serologia','anticuerpos','inmunologia'],
  'Autoinmunidad y alergias':['autoinmunidad','alergia','ANA','IgE'],
  'Infectología molecular':['infectologia','biologia molecular','PCR'],
  'Andrología':['andrologia','espermograma'],
  'Citología':['citologia','PAP','papanicolaou'],
  'Filiaciones':['filiacion','paternidad','ADN'],
  'Histocompatibilidad':['HLA'],
  'Medicina genómica':['genetica','genomica'],
  'Oncohematología':['oncohematologia'],
  'Pesquisa neonatal':['pesquisa','neonatal'],
  'Toxicología y monitoreo de medicamentos':['toxicologia','monitoreo','medicamentos'],
};
export const preguntas = [
  ['¿Necesito sacar turno para la extracción?','La atención es por orden de llegada. Si tu estudio requiere un horario específico, consultanos antes de venir.'],
  ['¿Necesito ayuno?','Depende del análisis indicado. Confirmá con el laboratorio la preparación y el horario que corresponden a tu estudio.'],
  ['¿Qué documentación tengo que llevar?','Consultá si necesitás orden médica, identificación, credencial o autorización.'],
  ['¿Trabajan con obras sociales y prepagas?','Consultá previamente si tu obra social o prepaga tiene cobertura y qué requisitos se necesitan.'],
  ['¿Cómo recibo mis resultados?','Consultá con el laboratorio el plazo y la modalidad de entrega.'],
];
export const consultas = ['Conocer la preparación', 'Consultar un estudio', 'Preguntar por mis resultados', 'Consultar cobertura'];
export const coberturas = ['Sin indicar', 'Obra social', 'Prepaga', 'Particular'];
