/* =====================================================================
   TABLERO DE SEGUIMIENTO DEL PLAN DE ACCIÓN DE CTeI
   Los 37 indicadores, sus líneas base y metas se leen de js/data-plan.js (P-04).
   Aquí solo se registran las MEDICIONES de cada corte semestral y las líneas base certificadas.

   CÓMO REPORTAR UN CORTE (Secretaría Técnica del CODECTI · SDEI)
   1. Agregue el corte en `cortes` con su fecha (30 de junio o 31 de diciembre).
   2. En `mediciones`, use la clave "L-x|n" (línea y posición del indicador en esa línea, desde 0)
      y agregue { fecha, valor, fuente, nota } con el valor numérico medido.
   3. Si la fuente oficial certifica una línea base, regístrela en `certificadas` con el valor y la fuente.
   El semáforo se recalcula solo.
   ===================================================================== */
window.CC_SEG = {
  calendario: [
    { mes: "Días 1 a 10 de cada trimestre", t: "Captura", d: "Cada responsable de línea registra sus indicadores en el tablero" },
    { mes: "Días 11 a 15", t: "Validación", d: "La Unidad de CTeI de la Secretaría de Desarrollo, Empleo e Innovación revisa y valida" },
    { mes: "Cada trimestre", t: "Auditoría", d: "El Comité Técnico de Seguimiento revisa el tablero de 40 indicadores" },
    { mes: "Mayo y noviembre", t: "Sesiones del CODECTI", d: "Dos sesiones semestrales de seguimiento (Ordenanza 952, art. 11)" },
    { mes: "Primera semana de diciembre", t: "Informe a la Asamblea", d: "Informe anual y, en 2027, informe de periodo constitucional" }
  ],
  proximoCorte: "2027-06-30",
  cortes: [],          // p. ej. [{ fecha: "2027-06-30", acta: "Acta CODECTI n.º …" }]
  mediciones: {},      // p. ej. { "L-1|0": [{ fecha: "2027-06-30", valor: 180, fuente: "Sec. de Agricultura", nota: "" }] }
  certificadas: {},    // p. ej. { "L-4|0": { valor: 5, fuente: "ONAC", fecha: "2027-03-15" } }
  umbrales: { critico: 70, senda: 90 },
  /* Modelo de gobernanza en tres niveles (P-07) */
  niveles: [
    ["1", "Decisión política", "¿Qué se prioriza?", "Asamblea Departamental, Gobernador y CODECTI (19 sillas, Decreto 114 de 2025). El CODECTI orienta la política, avala el Plan y prioriza las demandas al SGR, con rol consultivo."],
    ["2", "Ejecución", "¿Quién hace?", "Secretaría de Desarrollo, Empleo e Innovación (Unidad de CTeI) con las secretarías líderes, alcaldías, universidades y centros, gremios, Corpocaldas, sociedad civil y el operador técnico del Plan."],
    ["3", "Seguimiento independiente", "¿Cómo se verifica?", "Comité Técnico de Seguimiento (art. 11 del CONPES departamental): sesiona cada trimestre, audita el tablero y prepara las sesiones semestrales del CODECTI. Evaluaciones externas en 2029 y 2033."]
  ],
  /* Hoja de ruta 2027: ocho hitos institucionales (P-09, tabla 5.2) */
  hitos2027: [
    ["Enero y febrero", "Ejercicio de demandas territoriales SGR 2027-2028 e inicio de la actualización del PAED"],
    ["Primer trimestre", "Instalación del Comité Técnico de Seguimiento y puesta en marcha del tablero de indicadores"],
    ["Hasta el 30 de junio", "Reconocimiento del operador técnico del Plan ante MinCiencias como actor del SNCTI"],
    ["Hasta el 30 de junio", "Levantamiento de las dos líneas base pendientes, con OCyT, MinCiencias y las IES"],
    ["Feb · may · ago · nov", "Cuatro sesiones del CODECTI, dos de ellas de seguimiento semestral"],
    ["Marzo a septiembre", "Primeros tres nodos subregionales (La Dorada, Anserma y Marmato) y dos rondas subregionales"],
    ["Octubre y noviembre", "Debate presupuestal del POAI 2028 en la Asamblea para dar continuidad a la inversión"],
    ["Primera semana de diciembre", "Informe anual 2027 e informe de periodo constitucional a la Asamblea"]
  ],
  riesgos: [
    ["R1", "Rigidez y demora en la aprobación de proyectos en el SGR", 20, "Banco de proyectos preestructurados en MGA y unidad de estructuración en la SDEI"],
    ["R2", "Discontinuidad por cambio de gobierno departamental o municipal", 16, "Metas adoptadas por ordenanza y comités técnicos del CODECTI con IES y gremios"],
    ["R3", "Bajo aporte de contrapartidas del sector privado", 16, "Vouchers de innovación, beneficios tributarios (CNBT) y contratos marco estandarizados"],
    ["R4", "Líneas base sin soporte certificable", 12, "Protocolo de certificación de la fuente primaria antes de adoptar cada meta"],
    ["R5", "Fuga de doctores formados con regalías", 9, "Subsidio salarial decreciente de 24 meses en empresas"],
    ["R6", "Desconfianza comunitaria hacia la ciencia ciudadana", 9, "Diálogo de saberes con JAC y resguardos y co-investigadores comunitarios remunerados"]
  ]
};
