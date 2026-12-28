// Único archivo para editar contenidos.
export const lab = {
  nombre: 'MADALAB', directora: 'Bioquímica Marisa del C. Dabue', matricula: 'M.P. 3855',
  direccion: 'San Martín 3237', localidad: 'Ranchos', provincia: 'Buenos Aires', cp: 'B1987',
  telefono: '02241 48-1655', tel: '+542241481655', correo: 'madalab_05@yahoo.com.ar',
  whatsapp: 'https://wa.me/5492241680697', facebook: 'https://facebook.com/LaboratorioMadalab',
  mapa: 'https://www.google.com/maps/search/?api=1&query=Madalab%20Laboratorio%20San%20Mart%C3%ADn%203237%20Ranchos',
};
export const aviso = ''; // Feriados o novedades. Vacío = no se muestra.
export const extracciones = [['Lunes a viernes','7:30 a 9:50 hs'],['Sábados','8:00 a 9:50 hs']];
export const atencion = [['Lunes a viernes','7:30 a 12:30 y 16:30 a 19:00 hs'],['Sábados','8:00 a 12:00 hs'],['Domingos','Cerrado']];
// Solo se publican las áreas con confirmada: true (validar con la dirección técnica).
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
export const preguntas = [
  ['¿Necesito sacar turno para la extracción?','Se atiende por orden de llegada. Si tu estudio requiere un horario específico, consultanos antes.'],
  ['¿Necesito ayuno?','Depende del análisis indicado. Confirmá la preparación y el horario con el laboratorio antes de venir.'],
  ['¿Qué documentación tengo que llevar?','Consultá si necesitás orden médica, identificación, credencial o autorización.'],
  ['¿Trabajan con obras sociales y prepagas?','Consultá previamente si tu obra social o prepaga tiene cobertura y qué requisitos se necesitan.'],
  ['¿Cómo recibo mis resultados?','Consultá con el laboratorio el plazo y la modalidad de entrega.'],
];

// Áreas de consulta orientativas. No constituyen una lista de prestaciones confirmadas.
export const areasConsulta = [
  'Química clínica', 'Hematología y hemostasia', 'Endocrinología y metabolismo',
  'Proteínas', 'Microbiología', 'Virología e inmunoserología', 'Autoinmunidad y alergias',
  'Infectología molecular', 'Andrología', 'Citología', 'Filiaciones', 'Histocompatibilidad',
  'Medicina genómica', 'Oncohematología', 'Pesquisa neonatal', 'Toxicología y monitoreo de medicamentos'
];
export const consultas = ['Conocer la preparación', 'Consultar un estudio', 'Preguntar por mis resultados'];
export const coberturas = ['Obra social', 'Prepaga', 'Particular'];
