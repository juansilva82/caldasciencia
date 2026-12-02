/* =====================================================================
   COLOMBIA, EL EJE CAFETERO Y CALDAS · Contexto nacional de la CTeI
   Fuente nacional: Ministerio de Ciencia, Tecnología e Innovación,
   «Balance a cinco años: luces y sombras de la CTeI», Cumbre CAUCE, diciembre de 2026.
   Datos de Caldas: productos P-02, P-03, P-05 y P-09 del convenio CDTER – Gobernación de Caldas.
   Para actualizar: cambie los valores aquí; la vista se dibuja sola.
   ===================================================================== */
window.CC_PAIS = {
  fuente: "MinCiencias, «Balance a cinco años: luces y sombras de la CTeI», Cumbre CAUCE (diciembre de 2026)",
  fuenteCaldas: "Productos P-02, P-03, P-05 y P-09 del convenio CDTER – Gobernación de Caldas (noviembre de 2026)",

  /* ---- Mensajes del asesor ---- */
  mensajes: [
    ["La arquitectura ya existe", "Colombia no necesita más instituciones ni consejos de CTeI. El reto, dice el Ministerio, es fortalecer lo que hay y orientar los recursos hacia la empresa y el territorio."],
    ["El cuello de botella está en la transferencia", "Por cada $100 de regalías para ciencia, $39,70 van al laboratorio y solo $3,30 a llevar tecnología a empresas y productores. El tramo TRL 3 a 7 quedó huérfano."],
    ["Caldas tiene la base, falta la conversión", "El departamento es 1.º en instituciones y 2.º en investigadores por habitante, pero capta 0,6 % de la I+D nacional y pierde investigadores frente a Bogotá, Antioquia y Atlántico."],
    ["Las reglas nuevas favorecen a quien llegue preparado", "El rebalanceo del SGR, las alianzas en red de la Ley 2056 y la prioridad a proyectos en Fase 3 premian carteras maduras y regiones que deciden juntas."]
  ],

  /* ---- El país en cifras ---- */
  kpis: [
    ["6.322", "grupos de investigación y 25.850 investigadores reconocidos", "t"],
    ["0,3 %", "del PIB en I+D, frente a 2,70 % en la OCDE (meta de 1994: 2 %)", "o"],
    ["$7,31 B", "de regalías para CTeI en 2.443 proyectos territoriales", "t"],
    ["1 de 536", "proyectos radicados al OCAD de CTeI aprobado en el último bienio", "o"],
    ["2,7 %", "de los investigadores trabaja en empresas (74 % en Corea)", "o"],
    ["1 de 470", "graduados de educación superior es doctor (5.525 en cinco años)", "o"],
    ["12 de 33", "territorios sin laboratorios acreditados ante ONAC", "o"],
    ["27,3 %", "de inventores en patentes PCT son mujeres: 1,51 veces el promedio mundial", "l"]
  ],

  /* ---- Regalías de CTeI por destino: histórico y escenario de rebalanceo (%) ---- */
  sgr: [
    ["Transferencia tecnológica", 3.3, 20.0],
    ["I+D experimental", 39.7, 28.0],
    ["Innovación empresarial", 20.6, 26.0],
    ["Formación de capital humano", 16.5, 14.0],
    ["Apropiación social", 14.3, 7.0],
    ["Centros e infraestructura (ONAC)", 5.6, 5.0]
  ],

  /* ---- Embudo del OCAD de CTeI, último bienio ---- */
  embudo: [["Presentados", 536], ["Elegibles", 168], ["Transferidos", 67], ["En el OCAD", 50], ["Aprobado", 1]],

  /* ---- Índice Global de Innovación 2026 ---- */
  gii: { insumos: 36.84, resultados: 20.40, puesto: 78 },

  /* ---- Saldo neto de investigadores por departamento (ScienTI) ---- */
  talento: [["Bogotá", 1815], ["Antioquia", 743], ["Atlántico", 474], ["Caldas", -164], ["Tolima", -295], ["Nariño", -374], ["Boyacá", -443]],

  /* ---- Cambio de puesto al pasar del modelo tradicional al Modelo 5D ---- */
  modelo5d: [["Cauca", 10], ["Cundinamarca", 9], ["Bolívar", 6], ["Risaralda", 4], ["Antioquia", 3], ["Atlántico", -3], ["Tolima", -4], ["Quindío", -5], ["Norte de Santander", -8]],

  /* ---- Actores del Sistema en el «valle de la muerte» (TRL 3 a 7) ---- */
  actores: [["Centros de investigación", 50, "TRL 1 a 6"], ["Centros de desarrollo tecnológico", 11, "TRL 3 a 7"], ["Oficinas de transferencia (OTRI)", 8, "TRL 3 a 7"], ["Incubadoras", 2, "TRL 3 a 7"], ["Parques científicos (PCTI)", 0, "TRL 3 a 7"]],

  /* ---- El Eje Cafetero en el balance nacional ---- */
  region: [
    { d: "Caldas", c: "#17839f", luz: "1.º en el pilar de instituciones del IDIC y 2.º en investigadores por habitante; 142 grupos categorizados.", sombra: "Pierde 164 investigadores netos y en la línea base de regalías obtuvo 3 de 235 proyectos de I+D+i (1,3 %); 95,8 % de los grupos está en Centro Sur." },
    { d: "Risaralda", c: "#8dc63f", luz: "Sube 4 puestos cuando se miden ciencia y exportaciones (Modelo 5D).", sombra: "Un solo ejecutor, la UTP, concentra el 65,4 % de sus regalías de CTeI, lo que limita el protagonismo empresarial." },
    { d: "Quindío", c: "#c8892e", luz: "Entre 2018 y 2024 ganó 7,22 puntos en el IDIC, de los mayores avances del país.", sombra: "Baja 5 puestos en el Modelo 5D: su posición se apoya más en registro de marcas que en ciencia aplicada y exportaciones complejas." }
  ],
  regionLectura: "Tres perfiles complementarios: Caldas aporta masa crítica científica, Risaralda vocación exportadora y Quindío el mayor ritmo de mejora. Juntos cumplen lo que el Ministerio llama «socios naturales»: la Ley 2056 permite presentar proyectos en red y el escenario de rebalanceo del SGR premia la transferencia hacia empresas y productores.",

  /* ---- Retos y debilidades: barrera nacional y cómo se expresa en Caldas ---- */
  retos: [
    ["Sesgo hacia la oferta", "3,3 % de las regalías de CTeI va a transferencia tecnológica; 39,7 % a I+D experimental.", "Caldas capta 0,6 % de la inversión nacional en I+D y la política 2023-2025 tuvo 20,4 % de eficacia de corto plazo.", "alto"],
    ["Aprobación de proyectos SGR", "De 536 proyectos radicados en el último bienio se aprobó 1; 256 proyectos por $4,29 billones están represados.", "En la línea base, Caldas obtuvo 3 de 235 proyectos de I+D+i financiados con regalías (1,3 %).", "alto"],
    ["Valle de la muerte (TRL 3 a 7)", "50 centros de investigación frente a 11 CDT, 8 OTRI, 2 incubadoras y ningún parque científico vigente.", "31,2 % de las 452 empresas del clúster TIC reporta ventas cero; acceso a capital semilla de 1,5 sobre 10.", "alto"],
    ["Fuga de talento", "24 de 33 departamentos pierden investigadores frente a Bogotá, Antioquia y Atlántico.", "Caldas pierde 164 investigadores netos; solo 2,7 % de los investigadores del país trabaja en empresas.", "alto"],
    ["Centralismo dentro del departamento", "Las capitales concentran entre 83 % y 99 % de la actividad científica de su departamento.", "95,8 % de los grupos y 66 % de los proyectos mapeados por el CODECTI están en Centro Sur.", "medio"],
    ["Infraestructura de calidad", "12 territorios sin laboratorios acreditados ante ONAC; sin validación local, la agroindustria no puede exportar.", "El sismo de 2026 cerró laboratorios y descalibró equipos en universidades de Manizales.", "medio"],
    ["Propiedad intelectual", "126 marcas por cada patente nacional; 86,9 % de las patentes del país son extranjeras.", "Fortaleza a aprovechar: Caldas es 2.º del país en solicitudes de patente por habitante.", "bajo"]
  ],

  /* ---- Tres necesidades del Ministerio y cómo responde Caldas ---- */
  necesidades: [
    { n: "1", t: "Regiones que deciden juntas", min: "19 departamentos no tienen centros tecnológicos en las comisiones de competitividad; ciencia y competitividad siguen en carriles paralelos.", caldas: "Gobernanza en tres niveles con el CODECTI y un Comité Técnico de Seguimiento (P-07); seis nodos y seis comités subregionales; agenda conjunta del Eje Cafetero.", p: ["P-06", "P-07", "P-09"] },
    { n: "2", t: "Recurso que llega a la empresa", min: "Solo 3,3 % de las regalías de CTeI va a transferencia y 256 proyectos por $4,29 billones siguen represados.", caldas: "Nueve iniciativas por $100.393 M con fichas MGA (P-05), quince instrumentos de financiación más allá del SGR (P-03) y bloque post-sismo de $18.000 M por el Decreto 1414.", p: ["P-03", "P-05"] },
    { n: "3", t: "Talento que transforma", min: "24 territorios pierden investigadores y solo 2,7 % trabaja en empresas; agroindustria y bioeconomía sin doctores suficientes.", caldas: "Líneas de talento con metas a 2027, 2030 y 2033 (P-04), subsidio salarial decreciente para doctores en empresas y tablero de 40 indicadores para medir la retención (P-08).", p: ["P-04", "P-08"] }
  ],

  /* ---- Aporte de cada producto: al departamento y a la región ---- */
  productos: [
    ["P-01", "Línea base y CODECTI", "Mide la eficacia real de la política vigente con IDIC, IDC e ICC, en vez de partir de cero.", "Ofrece una línea base comparable para un tablero regional del Eje Cafetero."],
    ["P-02", "Capacidades y brechas", "Identifica el eslabón roto propio de Caldas, como pide el Ministerio: transferencia, periferia y talento.", "Muestra en qué campos Caldas puede ser socio natural de Risaralda y Quindío."],
    ["P-03", "Fuentes de financiación", "Quince instrumentos para salir de la dependencia de una sola bolsa: SGR, beneficios tributarios, Obras por Impuestos y cooperación.", "Habilita proyectos regionales en red bajo la Ley 2056 y el Decreto 1414."],
    ["P-04", "Líneas, metas e indicadores", "Catorce líneas en tres misiones, con 42 metas a 2027, 2030 y 2033.", "Metas trazables que se pueden sumar a una agenda regional."],
    ["P-05", "Portafolio de iniciativas", "Nueve iniciativas por $100.393 M; al menos 57,8 % del portafolio fuera de Centro Sur.", "Cartera que puede madurar a Fase 3 y presentarse con socios del Eje Cafetero."],
    ["P-06", "Plan para el CODECTI", "Reúne el Plan en un solo documento para su validación y adopción.", "Base para que el Eje Cafetero lleve una sola voz al ejercicio de demandas SGR 2027-2028."],
    ["P-07", "Gobernanza", "Separa quién decide, quién ejecuta y quién verifica; da continuidad más allá de un gobierno.", "Modelo replicable para coordinar CODECTI y comisiones de competitividad de la región."],
    ["P-08", "Tablero y protocolo", "Cuarenta indicadores con semáforo y reporte trimestral.", "Compatible con el sistema de inteligencia territorial del Ministerio."],
    ["P-09", "Hoja de ruta 2027", "Ocho hitos institucionales y secuencia trimestral de las 14 líneas.", "Calendario para articular convocatorias y demandas territoriales con la región."]
  ],

  /* ---- Recomendaciones del asesor para dinamizar el ecosistema ---- */
  recomendaciones: [
    ["Llegar al SGR 2027-2028 con cartera madura", "Priorizar en el ejercicio de demandas territoriales (enero y febrero de 2027) proyectos en Fase 3 orientados a transferencia, prototipado y validación (TRL 4 a 8), en línea con el escenario que lleva la transferencia de 3,3 % a 20 %."],
    ["Una agenda de CTeI del Eje Cafetero", "Formular con Risaralda y Quindío dos o tres proyectos regionales en red (Ley 2056) en agroindustria del café, bioeconomía y salud, compartiendo laboratorios, oficinas de transferencia y datos."],
    ["Cerrar el valle de la muerte", "Consolidar la interfaz de transferencia de Caldas: oficina de transferencia regional, centros de desarrollo tecnológico y parque científico en proceso de reconocimiento, en un país que hoy no tiene ninguno vigente."],
    ["Retener y movilizar talento", "Doctores en empresas con subsidio salarial decreciente, becas con retorno al territorio y retos de empresas resueltos por grupos de investigación de Caldas."],
    ["Llevar a las empresas a los beneficios tributarios", "Acompañar a las empresas caldenses en el uso del cupo de beneficios tributarios para CTeI, que creció siete veces y probó que la empresa responde cuando las reglas son claras."],
    ["Descentralizar con nodos subregionales", "Arrancar en 2027 con los nodos de La Dorada, Anserma y Marmato para que la inversión llegue a las seis subregiones."],
    ["Laboratorios acreditados tras el sismo", "Usar el bloque post-sismo para reponer y acreditar ante ONAC laboratorios clave para la agroindustria y la salud."],
    ["Aprovechar las fortalezas en propiedad intelectual", "Convertir el segundo lugar en solicitudes de patente por habitante en licencias y empresas de base tecnológica, con fondos dirigidos a científicas inventoras."]
  ]
};
