/**
 * Modelo de Datos y Contenidos · Plan de Acción CTeI de Caldas
 * Ordenanza 952 de 2023 · Política Pública Departamental 2023–2033
 */
"use strict";

window.CC_DATA = {
  plan: {
    nombre: "Plan de Acción de Ciencia, Tecnología e Innovación de Caldas",
    periodo: "2023–2033 · Actualización Estratégica",
    marco: "Ordenanza 952 de abril de 2023 · Asamblea Departamental de Caldas",
    gobernanza: "Consejo Departamental de Ciencia, Tecnología e Innovación (CODECTI) y Secretaría de Desarrollo, Empleo e Innovación",
    
    // ¿Qué es el Plan de Acción?
    queEs: "Es la hoja de ruta departamental que traduce la Política Pública de CTeI (Ordenanza 952 de 2023) en metas verificables, proyectos viables, fuentes de financiación aseguradas y responsabilidades institucionales compartidas entre academia, empresa, Estado y sociedad civil.",
    
    // ¿Para qué se hace la actualización?
    paraQue: "Para corregir las desconexiones identificadas en los primeros tres años de vigencia: pasar de metas genéricas sin doliente a una agenda territorial con proyectos formulados, fuentes de financiación habilitadas y seguimiento semestral en el CODECTI, orientada a transformar la realidad de los 27 municipios de Caldas.",

    // Propósito central
    propositoCentral: "Impulsar la revisión, actualización y reformulación del Plan de Acción de la Política Pública de Ciencia, Tecnología e Innovación del departamento de Caldas, en articulación con el CODECTI, mediante el ajuste de líneas de acción, metas e indicadores orientados a fortalecer la capacidad productiva, la resiliencia territorial, la cohesión social y la sostenibilidad ambiental del departamento, a partir de la generación, transferencia y apropiación de conocimiento científico y tecnológico.",

    // 4 Resultados Territoriales
    resultadosTerritoriales: [
      {
        id: "productivo",
        titulo: "Capacidad Productiva",
        color: "var(--teal)",
        tag: "Economía & Innovación",
        descripcion: "Conectar la investigación científica con la transformación del campo y la industria. Sofisticar cadenas de valor de café especial, cacao, biotecnología, metalmecánica, TIC y turismo de naturaleza para generar empleo de calidad.",
        preguntaClave: "¿Cómo generamos riqueza y empleo de calidad desde la ciencia y la tecnología?",
        impactoEsperado: "Mayor inversión privada en I+D+i, escalamiento de patentes, creación de empresas de base tecnológica y diversificación exportadora."
      },
      {
        id: "resiliencia",
        titulo: "Resiliencia Territorial",
        color: "var(--ochre)",
        tag: "Gestión del Riesgo & Infraestructura",
        descripcion: "Anticipar, resistir y recuperarse de amenazas naturales (sismo, vulcanismo, deslizamientos). Garantizar redundancia en telecomunicaciones, monitoreo hidroclimático y planes de reconstrucción con base científica en las subregiones.",
        preguntaClave: "¿Cómo preparamos la infraestructura física, digital e institucional ante emergencias?",
        impactoEsperado: "Redes redundantes de emergencia, conectividad resiliente en nodos críticos y reconstrucción territorial sostenible."
      },
      {
        id: "cohesion",
        titulo: "Cohesión Social",
        color: "var(--sky)",
        tag: "Equidad & Enfoque Diferencial",
        descripcion: "Cerrar la brecha entre Manizales y los municipios rurales. Garantizar que mujeres, jóvenes, comunidades campesinas e indígenas accedan a la tecnología, con vocaciones científicas desde la escuela y apropiación social del conocimiento.",
        preguntaClave: "¿Cómo logramos que los beneficios de la ciencia lleguen a los 27 municipios?",
        impactoEsperado: "Descentralización de capacidades científicas, programas Talento 4.0 en subregiones y participación de comunidades étnicas y rurales."
      },
      {
        id: "ambiental",
        titulo: "Sostenibilidad Ambiental",
        color: "var(--lime)",
        tag: "Biointeligencia & Economía Circular",
        descripcion: "Es el pilar donde peor le va a Caldas en el Índice Departamental de Competitividad 2026 (puesto 23 de 33). Consolidar a Caldas como territorio biointeligente. Proteger las cuencas abastecedoras, transitar hacia energías limpias, valorizar la biomasa agroindustrial y fomentar modelos de economía circular certificados.",
        preguntaClave: "¿Cómo producimos conocimiento protegiendo el capital natural y la riqueza ecosistémica?",
        impactoEsperado: "Proyectos activos de economía circular, protección de fuentes hídricas y transición energética en el aparato productivo."
      }
    ],

    // Diagnóstico en cifras: Las 4 Desconexiones que debemos resolver
    diagnostico: [
      {
        id: "ejecucion",
        numero: "01",
        titulo: "Plan vs. Ejecución",
        datoPrincipal: "3 de 14",
        datoSubtitulo: "líneas estratégicas avanzaron",
        notaCritica: "El plan original cayó en metas genéricas sin dolientes institucionales. Los 22 compromisos previstos vencieron sin haberse ejecutado.",
        solucion: "Asignar un 'Actor Ancla' líder con capacidad instalada para cada línea reformulada."
      },
      {
        id: "territorio",
        numero: "02",
        titulo: "Manizales vs. Periferia",
        datoPrincipal: "92,3 %",
        datoSubtitulo: "de grupos de investigación en Centro-Sur",
        notaCritica: "La ciencia de Caldas está altamente concentrada en la capital. En las subregiones, 6 de 8 municipios tienen menos de 15% de conectividad efectiva.",
        solucion: "Crear una Red de Nodos Subregionales de CTeI conectados al núcleo de innovación."
      },
      {
        id: "financiacion",
        numero: "03",
        titulo: "Recursos vs. Proyectos",
        datoPrincipal: "$23.400 M",
        datoSubtitulo: "de regalías CTeI congelados",
        notaCritica: "Solo 11 de cada 100 ideas logran desembolso. El cuello de botella no es la falta de dinero: es la falta de proyectos estructurados en metodología MGA.",
        solucion: "Poner en marcha una PMO Departamental de estructuración ágil de proyectos viables."
      },
      {
        id: "seguimiento",
        numero: "04",
        titulo: "Seguimiento Institucional",
        datoPrincipal: "0",
        datoSubtitulo: "sesiones semestrales de control registradas",
        notaCritica: "El Art. 11 de la Ordenanza 952 exige mínimo dos sesiones de control al año en el CODECTI, pero los compromisos vencieron sin alertas preventivas.",
        solucion: "Diseñar un tablero público de indicadores con rendición de cuentas semestral y reporte a la Asamblea."
      }
    ],

    // 5 Fases de Construcción del Plan de Acción
    fasesPlan: [
      {
        num: 1,
        clave: "diagnosticar",
        titulo: "Diagnosticar con Evidencia",
        subtitulo: "¿Qué hay hoy en Caldas y dónde están las brechas?",
        descripcion: "Evaluación rigurosa de la línea base del Plan original, mapeo del CODECTI, identificación de capacidades y brechas en las 6 subregiones (enfoque diferencial y sismo), e inventario de fuentes de financiación (SGR, Obras por Impuestos, CNBT y cooperación).",
        entregableClave: "Línea base consolidada, mapa de brechas territoriales y catálogo de fuentes de financiación."
      },
      {
        num: 2,
        clave: "reformular",
        titulo: "Reformular con Metas Reales",
        subtitulo: "¿Hacia dónde vamos y qué metas nos trazamos?",
        descripcion: "Ajuste de las 14 líneas estratégicas con metas escalonadas a 2027, 2030 y 2033 vinculadas al catálogo oficial del DNP, y priorización de un portafolio de proyectos e iniciativas de alto impacto con fuentes de financiación identificadas.",
        entregableClave: "14 líneas reformuladas con metas escalonadas y banco de proyectos prioritarios viables."
      },
      {
        num: 3,
        clave: "validar",
        titulo: "Validar Colectivamente",
        subtitulo: "¿Cómo concertamos las decisiones con el territorio?",
        descripcion: "Socialización y validación formal de las líneas, metas y proyectos con los integrantes del CODECTI, universidades, gremios empresariales, alcaldías y sociedad civil, asegurando la memoria de todos los aportes ciudadanos.",
        entregableClave: "Sesión plenaria del CODECTI con aval institucional y memoria de aportes del ecosistema."
      },
      {
        num: 4,
        clave: "gobernar",
        titulo: "Asegurar la Gobernanza",
        subtitulo: "¿Quién responde por cada meta y cómo medimos el avance?",
        descripcion: "Definición del modelo de gobernanza con entidades ancla responsables, matriz de roles institucionales (RACI) y puesta en funcionamiento de un tablero público de seguimiento para rendir cuentas ante la Asamblea Departamental.",
        entregableClave: "Modelo de gobernanza institucional y tablero de seguimiento y evaluación en línea."
      },
      {
        num: 5,
        clave: "transferir",
        titulo: "Proyectar el Futuro",
        subtitulo: "¿Cómo dejamos capacidad instalada para los próximos 10 años?",
        descripcion: "Articulación con fuentes de cooperación nacional e internacional, estrategias de apropiación social del conocimiento (ASC) y consolidación de la hoja de ruta final de implementación territorial 2027–2033.",
        entregableClave: "Hoja de ruta final de implementación departamental y paquete de transferencia técnica."
      }
    ]
  },

  // 3 Misiones de la Política Pública (Ordenanza 952)
  misiones: {
    M1: { t: "Biodiversidad, bioeconomía y territorio", c: "var(--teal)" },
    M2: { t: "Campo, producción y manufactura inteligentes", c: "var(--lime)" },
    M3: { t: "Sociedad digital, salud y educación", c: "var(--sky)" }
  },

  // 14 Líneas Estratégicas de la Ordenanza 952
  lineas: [
    { k: "L1", m: "M1", t: "Sistemas productivos ecoeficientes", p: 3, lbl: "L-1", sugerencia: "Enfocar en bioeconomía circular y agroindustria de café y cacao" },
    { k: "L2", m: "M1", t: "Bioeconomía para el desarrollo sostenible", p: 4, lbl: "L-2", sugerencia: "Articular centros de investigación (BIOS, universidades) con pymes" },
    { k: "L3", m: "M1", t: "Gestión de información para la economía creativa", p: 3, lbl: "L-3", sugerencia: "Fusionar con L-4 en desarrollo territorial inteligente con observatorio único" },
    { k: "L4", m: "M1", t: "Especialización inteligente municipal", p: 3, lbl: "L-4", sugerencia: "Descentralizar programas a municipios fuera del área metropolitana" },
    { k: "L5", m: "M1", t: "Servicios ecosistémicos", p: 2, lbl: "L-5", sugerencia: "Focalizar en gobernanza hídrica y pago por servicios ambientales" },
    { k: "L6", m: "M1", t: "Gestión del riesgo y cambio climático", p: 3, lbl: "L-6", sugerencia: "Priorizar resiliencia territorial, reconstrucción post-sismo y monitoreo" },
    { k: "L7", m: "M2", t: "Tenencia y gestión de la tierra", p: 4, lbl: "L-7", sugerencia: "Asignar fuente financiera clara e integrar tecnologías de catastro multipropósito" },
    { k: "L8", m: "M2", t: "Manufactura inteligente", p: 4, lbl: "L-8", sugerencia: "Vouchers de innovación para pymes metalmecánicas y de transformación" },
    { k: "L9", m: "M2", t: "Apropiación de conocimiento para sofisticar modelos productivos", p: 2, lbl: "L-9", sugerencia: "Vincular a gremios (Comité de Cafeteros, ANDI, ACOPI, Cámara de Comercio)" },
    { k: "L10", m: "M2", t: "Pacto por la economía circular y la gestión energética", p: 2, lbl: "L-10", sugerencia: "Vincular con transición energética en distritos agroindustriales" },
    { k: "L11", m: "M3", t: "Acceso y uso de las TIC para reducir brechas digitales", p: 3, lbl: "L-11", sugerencia: "Priorizar conectividad de sedes educativas rurales y red dorsal de emergencia" },
    { k: "L12", m: "M3", t: "Modelo de salud basado en CTeI", p: 3, lbl: "L-12", sugerencia: "Fortalecer telemedicina e inteligencia artificial en hospitales subregionales" },
    { k: "L13", m: "M3", t: "Condiciones del entorno para la transformación social y productiva", p: 4, lbl: "L-13", sugerencia: "Fondo semilla para spin-offs y empresas de base tecnológica" },
    { k: "L14", m: "M3", t: "Pacto por una educación para la transformación", p: 3, lbl: "L-14", sugerencia: "Bootcamps de Talento 4.0 (IA, nube, programación) en colegios y jóvenes" }
  ],

  // 27 Municipios de Caldas agrupados por Subregión
  municipios: [
    { sub: "Centro-Sur", muns: ["Manizales", "Villamaría", "Chinchiná", "Palestina", "Neira"] },
    { sub: "Norte", muns: ["Salamina", "Pácora", "Aguadas", "Aranzazu"] },
    { sub: "Alto Occidente", muns: ["Riosucio", "Supía", "Marmato", "Filadelfia", "La Merced"] },
    { sub: "Bajo Occidente", muns: ["Anserma", "Risaralda", "Belalcázar", "San José", "Viterbo"] },
    { sub: "Alto Oriente", muns: ["Pensilvania", "Manzanares", "Marquetalia", "Marulanda"] },
    { sub: "Magdalena Caldense", muns: ["La Dorada", "Victoria", "Norcasia", "Samaná"] },
    { sub: "Otro", muns: ["Fuera de Caldas / Ámbito Nacional"] }
  ],

  // Cargos en el ecosistema
  cargos: [
    "Rector(a) / Vicerrector(a)",
    "Director(a) de Investigación / I+D+i",
    "Decano(a) / Director(a) de Programa Académico",
    "Investigador(a) / Docente",
    "Gerente / Director(a) Ejecutivo(a) de Empresa",
    "Líder de Innovación / Proyectos",
    "Presidente(a) / Director(a) de Gremio o Cámara",
    "Alcalde(sa) / Secretario(a) de Despacho",
    "Funcionario(a) Público(a) Departamental / Nacional",
    "Líder Comunitario(a) / Social / Campesino(a)",
    "Otro cargo"
  ],

  // Tipos de resultado / ámbito de metas (Paso 2)
  ambitosMetas: [
    "Conectividad digital e internet en sedes educativas rurales",
    "Transferencia tecnológica y vouchers de innovación para pymes",
    "Formación de talento humano en habilidades 4.0 (IA, software, nube)",
    "Investigación aplicada y proyectos de bioeconomía",
    "Gestión del riesgo, alertas tempranas y monitoreo ambiental",
    "Apropiación social del conocimiento y vocaciones científicas tempranas",
    "Creación y aceleración de spin-offs y patentes",
    "Salud digital, telemedicina e interoperabilidad",
    "Economía circular y valorización de biomasa agroindustrial"
  ],

  // Catálogo de Indicadores Oficiales DNP/KPT sugeridos (Paso 2)
  indicadoresKpt: [
    "% de sedes educativas rurales con conectividad a internet de alta velocidad",
    "Número de micro, pequeñas y medianas empresas beneficiadas con asistencia técnica e innovación",
    "Número de jóvenes formados y certificados en bootcamps de Talento 4.0",
    "Número de proyectos de investigación aplicada y desarrollo experimental financiados",
    "Número de patentes o modelos de utilidad solicitados o concedidos",
    "Número de spin-offs o empresas de base tecnológica creadas",
    "Número de hectáreas con implementación de agricultura climáticamente inteligente",
    "Número de municipios con nodos o laboratorios satélites de CTeI activos",
    "Número de comunidades beneficiadas con proyectos de apropiación social (ASC)",
    "Otro indicador propuesto"
  ],

  // Tipos de iniciativas de proyectos (Paso 3)
  tiposIniciativa: [
    "Investigación aplicada y desarrollo experimental (I+D)",
    "Innovación empresarial, prototipado y vouchers para pymes",
    "Infraestructura científica, laboratorios y nodos de CTeI",
    "Formación de talento humano de alto nivel y bootcamps 4.0",
    "Apropiación social de la ciencia y cultura de innovación",
    "Resiliencia territorial, conectividad y gestión del riesgo",
    "Bioeconomía, economía circular y energías limpias"
  ],

  // Rangos de presupuesto estimado (Paso 3)
  rangosPresupuesto: [
    "Menos de $500 millones",
    "$500 millones a $1.500 millones",
    "$1.500 millones a $3.000 millones",
    "$3.000 millones a $6.000 millones",
    "Más de $6.000 millones"
  ],

  // Rangos de contrapartida estimada (Paso 3)
  rangosContrapartida: [
    "Sin contrapartida disponible",
    "Hasta el 10% (en especie o efectivo)",
    "Entre el 10% y el 20%",
    "Más del 20%"
  ],

  // Aliados institucionales típicos (Paso 3)
  aliadosSugeridos: [
    "Universidades públicas (U. de Caldas, U. Nacional)",
    "Universidades privadas (UAM, U. de Manizales, UCM, UNIMINUTO)",
    "Centros de desarrollo tecnológico / innovación (BIOS, Cenicafé)",
    "Corporación FUTURA · Parque Tecnológico de Caldas (en construcción)",
    "Gremios de la producción (Comité de Cafeteros, ANDI, ACOPI)",
    "Cámaras de Comercio (Manizales, La Dorada)",
    "SENA Regional Caldas",
    "Gobernación de Caldas / Secretarías de Despacho",
    "Alcaldías municipales",
    "Comunidades y asociaciones campesinas o étnicas"
  ],

  // Actores Ancla propuestos para liderar líneas (Paso 4)
  actoresAnclaSugeridos: [
    "Universidad de Caldas",
    "Universidad Nacional de Colombia · Sede Manizales",
    "Universidad Autónoma de Manizales (UAM)",
    "Universidad de Manizales",
    "Universidad Católica de Manizales (UCM)",
    "UNIMINUTO · Rectoría Eje Cafetero",
    "SENA · Regional Caldas",
    "BIOS · Centro de Bioinformática y Biología Computacional",
    "Cenicafé · Centro Nacional de Investigaciones de Café",
    "Corporación FUTURA · Parque Tecnológico de Caldas (en construcción)",
    "Comité Departamental de Cafeteros de Caldas",
    "Cámara de Comercio de Manizales por Caldas",
    "Cámara de Comercio de La Dorada",
    "ANDI · Seccional Caldas",
    "ACOPI · Seccional Caldas",
    "Gobernación de Caldas (SDEI / Medio Ambiente / Agricultura)",
    "Alcaldías de los 27 municipios",
    "Otra institución"
  ],

  // Tipos de datos que la organización puede aportar (Paso 5)
  tiposDatosSeguimiento: [
    "Graduados de pregrado y posgrado en áreas STEM y CTeI",
    "Grupos de investigación, investigadores y publicaciones ScienTI",
    "Inversión privada en actividades de ciencia, tecnología e innovación (ACTI)",
    "Patentes solicitadas, modelos de utilidad y registros de software",
    "Proyectos financiados y estado de avance presupuestal y físico",
    "Datos de monitoreo agroclimático, cuencas hídricas y biodiversidad",
    "Empleo generado en sectores de tecnología y valor agregado",
    "Beneficiarios de programas de apropiación social y talleres comunitarios"
  ],

  lidera: [
    ["Desarrollo, Empleo e Innov.", 28],
    ["Medio Ambiente", 8],
    ["Agricultura", 6],
    ["Educación", 6],
    ["Cultura", 5],
    ["Salud", 4],
    ["CODECTI", 4],
    ["Planeación", 1],
    ["Vivienda (PDA)", 1]
  ],

  recomendaciones: [
    ["PMO departamental de estructuración.", "Crear una oficina técnica para pasar de ideas a proyectos viables en MGA y movilizar los $23.400 M congelados.", "Proyectos y Gobernanza", "Preguntas 3 y 4"],
    ["Reformular las 14 líneas con anclaje territorial.", "Metas concretas por subregión y con enfoque diferencial, con cortes en 2027, 2030 y 2033.", "Líneas y Metas", "Preguntas 1 y 2"],
    ["Red Dorsal de Emergencia y Resiliencia.", "Conectividad redundante en nodos críticos para evitar el aislamiento de municipios ante sismos o emergencias.", "Proyectos Prioritarios", "Pregunta 3"],
    ["Red de 5 Nodos Subregionales de CTeI.", "Conectar las capacidades de investigación del núcleo Manizales–Villamaría con el resto del departamento.", "Gobernanza Territorial", "Preguntas 3 y 4"],
    ["Fondo semilla de co-inversión para innovación.", "Apoyo a spin-offs, patentes y empresas de base tecnológica nacidas en las universidades y gremios de Caldas.", "Portafolio de Proyectos", "Pregunta 3"],
    ["CODECTI operativo y rendición periódica.", "Reuniones semestrales de seguimiento y tablero público de control ante la Asamblea Departamental.", "Seguimiento Institucional", "Preguntas 4 y 5"],
    ["Ventanilla de incentivos tributarios y vouchers.", "Mecanismos para que las micro, pequeñas y medianas empresas de Caldas apliquen beneficios tributarios de MinCiencias.", "Financiación Privada", "Pregunta 3"],
    ["Bootcamps de Talento 4.0 en subregiones.", "Formación acelerada en inteligencia artificial, desarrollo de software, nube e inglés técnico para jóvenes caldenses.", "Talento Humano", "Preguntas 1 y 3"],
    ["Asignar fuentes financieras a líneas huérfanas.", "Garantizar instrumentos de financiación para economía creativa (L-3), gestión de tierras (L-7) y pacto circular (L-10).", "Sostenibilidad Financiera", "Preguntas 2 y 3"]
  ],

  tiposActor: [
    "Institución de educación superior",
    "Centro de investigación o desarrollo tecnológico",
    "Empresa",
    "Gremio o cámara de comercio",
    "Entidad pública departamental",
    "Alcaldía o entidad municipal",
    "Entidad pública nacional",
    "Organización social o comunitaria",
    "Autoridad u organización ambiental"
  ],

  subregiones: [
    "Centro-Sur",
    "Norte",
    "Alto Occidente",
    "Bajo Occidente",
    "Alto Oriente",
    "Magdalena Caldense"
  ],

  codecti: [
    "Integrante con voto",
    "Invitado permanente",
    "Participa ocasionalmente",
    "No participa actualmente"
  ],

  conocia: [
    "Sí, y participé en su construcción o ejecución",
    "Sí, la conozco",
    "No la conocía"
  ],

  decisiones: [
    ["mantener", "Mantener tal como está", "var(--d-mantener)"],
    ["reformular", "Reformular alcance o metas", "var(--d-reformular)"],
    ["fusionar", "Fusionar con otra línea afín", "var(--d-fusionar)"],
    ["eliminar", "Eliminar del plan de acción", "var(--d-eliminar)"],
    ["sin_posicion", "No conozco / Sin opinión", "var(--muted)"]
  ],

  lineasNuevas: [
    "Reconstrucción y resiliencia territorial tras el sismo",
    "Inteligencia artificial y transformación digital",
    "Conectividad resiliente en las subregiones",
    "Talento 4.0 y formación para el trabajo",
    "Transferencia de conocimiento y emprendimiento de base tecnológica"
  ],

  poblaciones: [
    "Mujeres",
    "Jóvenes",
    "Personas mayores",
    "Comunidades étnicas (indígenas, afrodescendientes)",
    "Personas con discapacidad",
    "Población rural y campesina",
    "Víctimas del conflicto y población afectada por desastres"
  ],

  madurez: [
    ["Idea", "Problema identificado y propuesta inicial"],
    ["Perfil", "Alcance, costos estimados y aliados preliminares"],
    ["Formulado", "Estructurado en metodología MGA con estudios técnicos"],
    ["Viabilizado", "Con concepto favorable, listo para resolución y desembolso"]
  ],

  fuentes: [
    "SGR · Asignación CTeI",
    "Obras por Impuestos (ZOMAC)",
    "Beneficios tributarios CTeI (CNBT)",
    "Fondo de reconstrucción «Caldas, Reconstruir es Avanzar»",
    "Cooperación internacional",
    "Recursos privados o contrapartida institucional"
  ],

  barreras: [
    "Falta de formuladores o expertos en metodología MGA",
    "Estudios técnicos o diseños de detalle pendientes",
    "Sin recursos disponibles para contrapartida",
    "Búsqueda de socio o entidad ejecutora idónea",
    "Trámites de viabilización ante MinCiencias o DNP"
  ],

  roles: [
    ["liderar", "Liderar como Entidad Ancla"],
    ["coliderar", "Co-liderar línea temática"],
    ["cofinanciar", "Cofinanciar con recursos propios"],
    ["datos", "Aportar datos para seguimiento"],
    ["infraestructura", "Facilitar laboratorios / infraestructura"],
    ["talento", "Aportar investigadores / talento humano"]
  ],

  ajustesGobernanza: [
    ["secretaria", "Secretaría técnica fortalecida en la SDEI", "Dar continuidad y memoria técnica al CODECTI"],
    ["sillas", "Sillas rotativas para alcaldes subregionales", "Llevar la voz de las subregiones no capitales"],
    ["mesas", "Mesas técnicas por misión (M1, M2, M3)", "Hacer seguimiento temático con expertos y gremios"],
    ["pmo", "PMO departamental de estructuración de proyectos", "Pasar de ideas dispersas a proyectos viables en MGA"],
    ["nodos", "Nodos subregionales de CTeI", "Descentralizar laboratorios y capacidades fuera de Manizales"],
    ["parque", "Parque Tecnológico como articulador (Art. 10)", "Operar programas y conectar academia con empresa"]
  ],

  p5b: [
    "Tablero público en línea",
    "Informe semestral en el CODECTI",
    "Sesiones de rendición en las subregiones",
    "Boletín digital periódico"
  ],
  p5c: ["Trimestral", "Semestral", "Anual"],
  p5d: ["Sí, estamos en disposición de firmarlo", "No por el momento", "Depende del tipo de datos"],

  /* ===== Quíntuple Hélice: síntesis de entrevistas, mesas y consulta =====
     tipos: tipos de actor de la consulta que se agrupan en cada hélice (el «Otro» se clasifica con palabras clave).
     Las citas son textuales y anónimas (Ley 1581 de 2012). Fuentes: mesa focal de validación con empresarios TIC
     (Producto P-01), mapeo del CODECTI (P-01, tabla 4), diagnóstico de capacidades y brechas (P-02)
     y respuestas abiertas de la consulta. */
  helices: [
    {
      k: "academia", nombre: "Academia e I+D", icono: "🎓", color: "#17839f", soft: "#e3f2f6",
      tipos: ["Institución de educación superior", "Centro de investigación o desarrollo tecnológico"],
      clave: /universidad|instituci[oó]n educativa|centro de investigaci|laboratorio|sena/i,
      rol: "Genera conocimiento y forma el talento del ecosistema.",
      fuerza: "Es el estamento más fuerte y articulado del CODECTI (SUMA, CUEES) y el principal formulador de proyectos de regalías.",
      dice: [
        "Ofrece liderar líneas de innovación empresarial y manufactura, y aportar cada trimestre datos de graduados STEM y grupos de investigación.",
        "Quiere laboratorios y equipamiento fuera de Manizales y un observatorio o sistema de información territorial.",
        "Tiene proyectos en idea o perfil, pero la contrapartida y los estudios técnicos frenan su paso a financiación."
      ],
      cita: { t: "Se requiere ordenar y volver simétricos los objetos laborales, educacionales y organizacionales. Formación para el trabajo en prospectiva.", f: "Docente investigador · consulta" },
      cifras: [["142", "grupos de investigación reconocidos (62 en A1 y A)"], ["95,8 %", "de los grupos está en Centro-Sur"], ["TRL 1–4", "nivel de madurez de lo que produce, frente al TRL 6–8 que piden las pymes"]],
      reto: "La Paradoja Caldense: 2.º lugar nacional en investigadores por habitante, pero bajos resultados en mercado y absorción empresarial."
    },
    {
      k: "empresa", nombre: "Sector productivo", icono: "🏭", color: "#c8892e", soft: "#fbf0e1",
      tipos: ["Empresa", "Gremio o cámara de comercio"],
      clave: /empresa|cl[uú]ster|gremio|c[aá]mara|industria|software|startup/i,
      rol: "Convierte el conocimiento en empleo, ventas y exportaciones.",
      fuerza: "452 empresas TIC matriculadas en Caldas; el talento humano es su variable mejor calificada (8,2 / 10).",
      dice: [
        "Califica el ecosistema con 5,5 / 10 y el acceso a capital de riesgo con 1,5 / 10, la nota más baja del estudio.",
        "Pide un fondo de capital semilla y riesgo (modelo Yozma), consorcios para exportar y bootcamps de talento de un año.",
        "Exige que la política ponga a los empresarios en el centro y no a las instituciones."
      ],
      cita: { t: "Todo es muy romántico, pero nadie habla de plata.", f: "Empresario TIC · mesa focal de validación" },
      cita2: { t: "Roles claros, pero que el centro sean los empresarios y no las instituciones.", f: "Gestor de clúster · consulta" },
      cifras: [["452", "empresas TIC con $319.325 millones en ventas y 2.423 empleos"], ["91,6 %", "son microempresas"], ["141", "empresas reportaron ventas en cero"]],
      reto: "Siempre participan las mismas ~15 empresas: el 3,3 % del clúster. Los apoyos de $1 a $2 millones para ferias son «pañitos de agua tibia».",
      notas: [["Ecosistema", 5.5], ["Talento humano", 8.2], ["Conectividad urbana", 7.0], ["Tracción del clúster", 3.8], ["Redundancia de telecomunicaciones", 2.5], ["Capital de riesgo", 1.5]]
    },
    {
      k: "estado", nombre: "Estado", icono: "🏛️", color: "#12294a", soft: "#e6ebf2",
      tipos: ["Entidad pública departamental", "Alcaldía o entidad municipal", "Entidad pública nacional"],
      clave: /alcald|gobernaci|secretar|ministerio|entidad p[uú]blica|municipio/i,
      rol: "Fija las reglas, financia y convoca: preside el CODECTI.",
      fuerza: "Ordenanza 952 vigente, CONPES departamental 2026–2033 y la Corporación FUTURA aprobada como brazo operador del CODECTI.",
      dice: [
        "El CODECTI sesionó casi solo para aprobar regalías y omitió el seguimiento semestral que ordena la Ordenanza.",
        "La asistencia de los titulares ronda el 55–65 % y sus recomendaciones no son vinculantes ante Hacienda.",
        "La Unidad de CTeI depende de contratos temporales sin continuidad anual."
      ],
      cita: { t: "Si uno toma el Plan de Acción, le borra la palabra Caldas y le coloca Quindío, Boyacá o Arauca, el texto se lee exactamente igual.", f: "Crítica al plan vigente · mesa focal de validación" },
      cifras: [["55–65 %", "asistencia de titulares al CODECTI"], ["9,4 / 10", "severidad de la brecha de resiliencia territorial tras el sismo"], ["$14.393 M", "senda financiera 2026–2032 para FUTURA"]],
      reto: "Pasar de un plan «plantilla» a metas con dueño, fuente de financiación y tablero público de seguimiento."
    },
    {
      k: "sociedad", nombre: "Sociedad civil", icono: "🤝", color: "#8dc63f", soft: "#eef6e4",
      tipos: ["Organización social o comunitaria"],
      clave: /comunal|comunitari|social|fundaci|asociaci[oó]n de|colectiv|campesin|ind[ií]gena|jóvenes|mujeres/i,
      rol: "Apropia, valida y vigila que la CTeI llegue a los territorios.",
      fuerza: "Las Juntas de Acción Comunal están en el área urbana y rural: pueden validar y monitorear los pilotos en campo.",
      dice: [
        "Ofrece a las Juntas de Acción Comunal como nodos validadores y de monitoreo de los pilotos en campo.",
        "Prioriza economía circular, bioeconomía y gestión del riesgo, con datos por municipio cada trimestre.",
        "Pide rendir cuentas en las subregiones, con tablero público y boletín, no solo en Manizales."
      ],
      cita: { t: "El monitoreo en las comunidades y su participación en los pilotos resultan importantes para el ajuste y desempeño de los indicadores.", f: "Líder comunal · consulta" },
      cifras: [["8,5 / 10", "severidad de la brecha de cohesión social y territorial"], ["Trimestral", "frecuencia con la que ofrece reportar datos, por municipio"], ["5", "subregiones fuera de Manizales con poca articulación"]],
      reto: "Baja incidencia real en la priorización de recursos y poca articulación con las cinco subregiones fuera de Manizales."
    },
    {
      k: "ambiente", nombre: "Entorno natural", icono: "🌿", color: "#2f7a3b", soft: "#e5f1e7",
      tipos: ["Autoridad u organización ambiental"],
      clave: /ambiental|corpocaldas|parques nacionales|conservaci[oó]n|reserva natural|cuenca|bosque|ecol[oó]gic/i,
      rol: "La quinta hélice: el agua, la biodiversidad y el suelo de los que depende la riqueza de Caldas. La representan la autoridad ambiental y las organizaciones de conservación.",
      fuerza: "Caldas controla la deforestación (10.º del país en ese indicador del IDC 2026) y tiene ciencia de punta en café, biodiversidad y gestión del riesgo.",
      diceLab: "Lo que muestran los datos",
      dice: [
        "La sostenibilidad ambiental es el pilar donde peor le va a Caldas en el IDC 2026: puesto 23 de 33.",
        "Sus indicadores más débiles son la eficiencia en el uso del agua (28.º) y los negocios verdes (22.º).",
        "Los servicios ecosistémicos solo tienen esquemas convencionales de pago y no hay monitoreo hidroclimático en tiempo real (P-01)."
      ],
      cifras: [["23.º", "en sostenibilidad ambiental, entre 33 departamentos (IDC 2026)"], ["2,38 / 10", "en crecimiento verde: negocios y empleos verdes"], ["5 de 14", "líneas del Plan con foco ambiental (L-1, L-2, L-5, L-6, L-10)"]],
      reto: "Sumar a la autoridad ambiental y a las organizaciones de conservación al CODECTI y a las mesas del Plan."
    }
  ],

  /* ===== Actores entrevistados =====
     Fuente: Anexo de evidencias · Fichas de entrevistas a actores del SNCTeI (convenio CDTER–Gobernación de Caldas).
     18 actores en 15 sesiones. Nombre, cargo, foto y citas publicados con autorización de cada participante (Ley 1581 de 2012).
     h = hélice. t = temas de la agenda. l = líneas de la Ordenanza 952 que trata la entrevista. */
  temasActores: {
    futura: "Parque FUTURA", ia: "Inteligencia artificial", transferencia: "Transferencia tecnológica",
    financiacion: "Financiación y regalías", talento: "Talento y posgrados", territorio: "Descentralización subregional",
    gobernanza: "Gobernanza del CODECTI", bio: "Bioeconomía y clima", social: "Innovación social y apropiación",
    emprende: "Emprendimiento de base tecnológica", pymes: "Digitalización de mipymes"
  },
  entrevistas: { sesiones: 15, actores: 18, ies: 7 },
  actores: [
    {"n": "01", "foto": "img/actores/01.jpg", "ses": "S-01", "nombre": "Alejandro Múnera", "cargo": "Profesional de la Oficina de Innovación y Formulación de Proyectos", "entidad": "Universidad de Caldas", "h": "academia", "ideas": [["IA + SALUD", "Intersección prioritaria: detección temprana tumores"], ["IA + SUELOS", "Análisis predictivo de suelos y vulcanografía"], ["TALENTO–PYME", "Inserción de jóvenes de grupos en empresas"], ["FACULTAD IA", "Receptora de retos territoriales al 2033"]], "sintesis": "Formula proyectos de I+D+i en la Universidad de Caldas. Ve la ventaja de la universidad en la intersección de la inteligencia artificial con la salud, los suelos agropecuarios y el monitoreo volcánico, y propone vincular a los estudiantes investigadores con las empresas desde la formulación de cada proyecto.", "productos": ["P-02", "P-04", "P-05", "P-06"], "puntos": [{"t": "Intersección IA + Salud predictiva", "d": "En la Oficina de Innovación se están formulando proyectos de sistemas predictivos orientados a predecir condiciones fisiológicas y detectar tumores y patologías complejas de manera temprana.", "a": "Incluir línea de salud digital y diagnóstico predictivo por IA dentro de la Misión 3."}, {"t": "IA aplicada al análisis de suelos agropecuarios", "d": "Desarrollo de iniciativas que aplican algoritmos de Inteligencia Artificial al estudio y caracterización de suelos para mejorar la productividad agrícola en Caldas.", "a": "Integrar agricultura de precisión y análisis de suelos por IA en los proyectos agroindustriales."}, {"t": "Vulcanografía y monitoreo sísmico con IA", "d": "Uso activo de Inteligencia Artificial para potenciar el estudio vulcanográfico y el monitoreo del riesgo volcánico y sísmico en el territorio.", "a": "Conectar las capacidades de IA de la U. de Caldas con la gestión integral del riesgo y reconstrucción."}, {"t": "Inserción de estudiantes investigadores en empresas", "d": "Propone entrelazar a los estudiantes de los grupos de investigación desde la formulación del proyecto para que, al graduarse, entren a las empresas a aplicar las soluciones y abrir nuevos mercados.", "a": "Establecer componente de pasantía e inserción laboral de jóvenes investigadores en proyectos de transferencia."}, {"t": "Rol tractor de la nueva Facultad de IA", "d": "La creación de la Facultad de Inteligencia Artificial de la Universidad de Caldas permite no solo aportar conocimiento, sino recibir más retos reales del territorio para transformar el ecosistema.", "a": "Articular la Facultad de IA con el Parque Tecnológico FUTURA bajo esquema de retos territoriales."}], "voz": {"q": "Sería Inteligencia Artificial y Salud, y ambas al mismo tiempo, es decir, la relación e intersección entre ambas: han llegado proyectos a la Oficina de Innovación que son sistemas predictivos para detectar tumores de manera temprana y patologías complejas.", "c": "Apertura · Visión desde Portafolio / IA + Salud"}, "acciones": [{"t": "Línea transversal de IA Aplicada en P-05", "d": "Incorporar en el portafolio los tres casos de uso validados por la Oficina de Innovación (oncología/salud predictiva, análisis edafológico y monitoreo vulcanográfico/sísmico)."}, {"t": "Cláusula de inserción de jóvenes investigadores", "d": "Incluir en los proyectos de transferencia tecnológica un rubro de pasantía y vinculación laboral temprana de estudiantes investigadores en las empresas beneficiarias."}, {"t": "Articulación Facultad de IA –Parque FUTURA", "d": "Conectar la recepción de retos empresariales del Parque FUTURA con los grupos y laboratorios de la Facultad de IA de la Universidad de Caldas."}], "t": ["futura", "ia", "bio"], "l": ["L12", "L6", "L7", "L14"]},
    {"n": "02", "foto": "img/actores/02.jpg", "ses": "S-01", "nombre": "Jesús David Gallego Zuluaga", "cargo": "Líder de proyectos de extensión · Vicerrectoría de Proyección Universitaria", "entidad": "Universidad de Caldas", "h": "academia", "ideas": [["EXTENSIÓN", "Liderazgo de proyectos de Proyección Universitaria"], ["3 FOCOS", "Bioeconomía · Salud Ingeniería aplicada"], ["MINCIENCIAS", "Alineación de indicadores con convocatorias CTeI"], ["PUENTE I+D", "Conexión entre Extensión y Oficina de Innovación"]], "sintesis": "Lidera los proyectos de extensión que conectan a la Universidad de Caldas con entidades públicas, empresas y comunidades. Propone indicadores trazables en bioeconomía, salud e ingeniería y sincronizar el Plan con las convocatorias de MinCiencias.", "productos": ["P-04", "P-05"], "puntos": [{"t": "Indicadores trazables de proyectos e investigación", "d": "Propone medir el avance del Plan en los cortes 2027, 2030 y 2033 mediante indicadores objetivos: número de proyectos ejecutados, investigaciones desarrolladas y producción científica vinculada a retos estratégicos.", "a": "Armonizar indicadores de producto KPT con el reporte anual de las Vicerrectorías de Proyección e Investigación."}, {"t": "Trilogía sectorial: Bioeconomía, Salud e Ingeniería", "d": "Identifica la bioeconomía, la salud y la ingeniería como los tres ejes temáticos de mayor tracción para concentrar los proyectos de extensión e investigación aplicada.", "a": "Alinear las tres misiones de la Ordenanza 952 con las capacidades de extensión en bioeconomía, salud e ingeniería."}, {"t": "Sincronización con convocatorias de MinCiencias", "d": "Subraya que desde el rol de extensión es indispensable que el Plan de Acción considere fuertemente los componentes tecnológicos articulados a las convocatorias vigentes de MinCiencias.", "a": "Sincronizar el banco de proyectos departamental con el calendario y líneas de MinCiencias."}, {"t": "Articulación Extensión –Oficina de Innovación", "d": "Demuestra en la práctica el trabajo conjunto entre la gestión de extensión y los formuladores especializados de innovación (enlazando directamente con Alejandro Múnera).", "a": "Integrar a las unidades de extensión y oficinas de transferencia (OTRI) en la gobernanza operativa del Plan."}], "voz": {"q": "Acá serían indicadores como número de proyectos, número de investigaciones, número de artículos y proyectos enfocados en bioeconomía, en salud o en ingeniería. Desde el rol que yo desempeño en temas de extensión, vemos que el plan de acción debe considerar fuertemente los temas tecnológicos articulados con las convocatorias de MinCiencias.", "c": "Bloque 1 · Indicadores de extensión y articulación con MinCiencias"}, "acciones": [{"t": "Integración en protocolo de reporte P-08", "d": "Vincular a la Vicerrectoría de Proyección Universitaria en el reporte periódico de proyectos de extensión tecnológica en bioeconomía, salud e ingeniería."}, {"t": "Sinergia Extensión–Innovación", "d": "Articular las demandas territoriales captadas por Extensión con el banco de proyectos de I+D+i del Plan de Acción."}], "t": ["bio"], "l": ["L12", "L6", "L7", "L14"]},
    {"n": "03", "ses": "S-02", "nombre": "Asesor de Transformación Empresarial", "cargo": "Asesor de Transformación Empresarial", "entidad": "Cámara de Comercio de Manizales por Caldas", "h": "empresa", "ideas": [["CERO FRICCIÓN", "Digitalización y CRM para formalizar e innovar"], ["NEUROCITY", "Laboratorio de creatividad e innovación CCMPC"], ["MEGA", "Metas Estratégicas Grandes y Ambiciosas empresariales"], ["BANCÓLDEX", "Asesoría gratuita hacia liquidez post-terremoto"]], "sintesis": "Atiende a diario a los empresarios en la Cámara de Comercio. Propone tecnología para reducir trámites, conectar el laboratorio NeuroCity con el Parque FUTURA y abrir una ruta de financiación con Bancóldex para la reactivación tras el sismo.", "productos": ["P-02", "P-03", "P-04", "P-05"], "puntos": [{"t": "Reducción de fricciones mediante tecnología", "d": "Los trámites legales y operativos generan restricciones y temor en el empresario. Implementar tecnologías ágiles reduce la fricción y hace que el empresario pierda el miedo a formalizarse e innovar.", "a": "Incluir metas de adopción tecnológica práctica y digitalización de procesos en mipymes."}, {"t": "Sinergia con tendencias frescas de la academia", "d": "Reconoce a las instituciones educativas y universidades como el lugar donde nace el conocimiento fresco y las tendencias de investigación que pueden aplicarse en sistemas productivos vía formación e implementación.", "a": "Integrar a los grupos universitarios en los programas de fortalecimiento empresarial de la CCMPC."}, {"t": "Proceso MEGA, CRM propio y ecosistema digital", "d": "La CCMPC trabaja bajo la metodología MEGA priorizando eficiencia administrativa, desarrollo propio de sistemas CRM y módulos integrados en un mismo ecosistema digital.", "a": "Alinear indicadores de sofisticación empresarial con las métricas MEGA de la Cámara de Comercio."}, {"t": "NeuroCity como laboratorio de innovación empresarial", "d": "NeuroCity opera como el laboratorio y herramienta principal de creatividad e innovación de la CCMPC, donde asesores internos y consultores externos acompañan a las empresas.", "a": "Articular a NeuroCity como nodo de ideación empresarial conectado con el Parque Tecnológico FUTURA."}, {"t": "Urgencia de financiación post-sismo y ruta Bancóldex", "d": "Desde el terremoto hasta la fecha, la pregunta más frecuente de los empresarios es cómo acceder a financiación. La Oficina Empresarial (convenio CCMPC–Alcaldía) los acompaña gratuitamente hacia líneas de Bancóldex.", "a": "Incorporar la emergencia de liquidez pyme post-sismo y las líneas de redescuento Bancóldex en el mapa financiero."}, {"t": "Participación cruzada Universidad–Cámara", "d": "Propone una articulación bidireccional: que las universidades participen activamente en los programas de la Cámara y la Cámara participe en los programas de investigación e innovación de las universidades.", "a": "Formalizar mesas de participación cruzada entre SUMA y las Cámaras de Comercio del departamento."}], "voz": {"q": "La transformación que buscamos a corto, mediano y largo plazo es implementar cada vez más tecnologías que ayuden a los usuarios y empresarios a romper esas restricciones y esas fricciones que generan los trámites legales y operativos... Cuando un empresario accede a los servicios y encuentra una forma ágil apoyada en tecnología, pierde el miedo a formalizarse e innovar.", "c": "Bloque 1 · Eliminación de fricciones tecnológicas para formalizar e innovar"}, "acciones": [{"t": "Articulación NeuroCity –Parque FUTURA", "d": "Conectar el laboratorio NeuroCity de la CCMPC como puerta de entrada de creatividad e ideación para mipymes hacia los servicios tecnológicos del Parque FUTURA."}, {"t": "Ventanilla de crédito y fomento para innovación", "d": "Vincular la asesoría financiera gratuita de la Oficina Empresarial (Bancóldex) con las empresas participantes en proyectos de transferencia tecnológica."}, {"t": "Participación cruzada SUMA –CCMPC", "d": "Establecer asientos de participación recíproca entre los comités de investigación universitaria y los programas de fortalecimiento empresarial de la Cámara."}], "t": ["futura", "financiacion", "pymes"], "l": ["L8", "L11", "L13"]},
    {"n": "04", "foto": "img/actores/04.jpg", "ses": "S-03", "nombre": "Carlos Alberto Villegas Isaza", "cargo": "Decano de la Facultad de Ciencias para la Salud", "entidad": "Universidad de Caldas", "h": "academia", "ideas": [["SIMULACIÓN", "Centros de alta fidelidad y Mesa Anatómica Virtual"], ["LA DORADA", "Apertura de Medicina y Enfermería (Magdalena)"], ["50% / 50%", "Modelo de cofinanciación Gobernación –U. de Caldas"], ["TELESALUD", "Cirugía robótica, remota y realidad inmersiva"]], "sintesis": "Impulsa la simulación clínica, la telesalud y la cirugía robótica en la educación médica. Su experiencia en La Dorada muestra cómo descentralizar la formación con cofinanciación entre instituciones, como la alianza con la Fundación Luker.", "productos": ["P-02", "P-03", "P-04", "P-05", "P-07"], "puntos": [{"t": "Giro de 180° en educación médica e IA", "d": "La formación en salud pasó del esquema tradicional de salón y libro a un soporte tecnológico intensivo con aulas virtuales e Inteligencia Artificial, exigiendo cambio de mentalidad en docentes y estudiantes.", "a": "Incluir indicadores de transformación digital e IA aplicada a la formación y atención en salud."}, {"t": "Cirugía robótica y cirugía remota (Telesalud)", "d": "Hoy se realiza cirugía cardíaca mínimamente invasiva y reemplazos valvulares con robots, y es tecnológicamente viable la cirugía remota con el especialista en Manizales y el paciente a distancia.", "a": "Estructurar iniciativa de Telesalud de alta complejidad y preparación para tele-cirugía en la red hospitalaria."}, {"t": "Centros de Simulación Clínica de alta fidelidad", "d": "Proyecto estratégico prioritario: simuladores avanzados (que hablan, convulsionan, cambian de color) para entrenar habilidades clínicas y seguridad del paciente en medicina, enfermería, odontología y psicología.", "a": "Priorizar el fortalecimiento y expansión de los Centros de Simulación Clínica departamentales."}, {"t": "Hito en La Dorada y Mesa Anatómica Virtual (50/50)", "d": "Apertura reciente de Medicina y Enfermería en La Dorada y compra de Mesa Anatómica Virtual (50 % Gobernación de Caldas y 50 % U. de Caldas), complementada con gafas de realidad inmersiva.", "a": "Registrar el hito de La Dorada como caso exitoso de descentralización CTeI y replicar el esquema 50/50."}, {"t": "Regla de contrapartida propia y alianza Fundación Luker", "d": "Ante el alto costo de la tecnología médica, sostiene la regla «yo pongo esto y usted póngame esto» (no pedir con las manos cruzadas) y destaca a la Fundación Luker como gran aliado histórico en Manizales y Colombia.", "a": "Incorporar la regla de cofinanciación paritaria y la vinculación de fundaciones empresariales en proyectos de salud."}, {"t": "Credibilidad académica y transparencia anticorrupción", "d": "Advierte que en un país golpeado por la corrupción, la academia aporta credibilidad; exige honestidad, rectitud y transparencia total con resultados tangibles, trabajando por el bien común más allá del gobierno de turno.", "a": "Blindar la transparencia y veeduría pública de los recursos del Plan de Acción en el tablero de seguimiento."}], "voz": {"q": "Hoy en día el tema de educación médica y en salud ha tenido un cambio de 180 grados... donde la Inteligencia Artificial representa un reto enorme que hay que saber manejar muy bien.", "c": "Apertura · Visión desde Educación Médica e IA"}, "acciones": [{"t": "Red Departamental de Simulación Clínica y Telesalud en P-05", "d": "Estructurar la iniciativa de fortalecimiento de simulación clínica y telemedicina conectando a Manizales con La Dorada y los hospitales subregionales."}, {"t": "Institucionalización del esquema de cofinanciación 50/50", "d": "Adoptar el modelo paritario Gobernación–IES como estándar de apalancamiento en proyectos de infraestructura científica."}, {"t": "Mesa con Fundación Luker y fundaciones empresariales", "d": "Integrar a las fundaciones privadas en la cofinanciación de proyectos de salud comunitaria y educación médica."}], "t": ["ia", "financiacion", "territorio"], "l": ["L12", "L14", "L4"]},
    {"n": "05", "foto": "img/actores/05.jpg", "ses": "S-04", "nombre": "Carlos Andrés Urrego Zuluaga", "cargo": "Director de «Eureka: Ciencia para la Gente» · Docente investigador", "entidad": "Universidad de Manizales", "h": "academia", "ideas": [["8 AÑOS EUREKA", "Divulgación y periodismo científico regional"], ["POLÍTICA +", "CTeI Decisiones públicas basadas en evidencia científica"], ["≤", "5 EMPRESAS Con doctores contratados en Manizales (brecha I+D)"], ["MISIÓN SABIOS", "Caldas: único dpto. que aderizó Misión de Sabios"]], "sintesis": "Lleva ocho años divulgando la ciencia caldense. Propone que las decisiones públicas se apoyen en la ciencia local, ampliar el periodismo científico, insertar doctores en las empresas y aprovechar el turismo científico y la bioprospección.", "productos": ["P-01", "P-02", "P-03", "P-04", "P-05"], "puntos": [{"t": "Decisiones públicas y políticas basadas en ciencia local", "d": "Existe un acervo gigante de investigaciones en salud, educación y economía, pero hay un cisma frente a la decisión política (casi cero en municipios). Urge formar a tomadores de decisión y acoplar investigadores al ritmo público.", "a": "Crear programa de formación científica para alcaldes/tomadores de decisión y mesas de evidencia en el CODECTI."}, {"t": "Eureka y la necesidad de más medios científicos", "d": "Tras 8 años visibilizando la ciencia local, Eureka actúa casi en solitario; los medios tradicionales rara vez cubren ciencia. Se requieren más periodistas científicos y transformar cómo se muestra la ciencia en Caldas.", "a": "Estructurar el Programa Departamental de Divulgación de la Ciencia Caldense y red de periodismo científico."}, {"t": "Inserción de doctores y grupos A1/A en la industria", "d": "No se ha logrado que los grupos A1/A ni los investigadores Eméritos y Senior permeen la manufactura local. Estima que en Manizales no más de 5 empresas tienen doctores contratados.", "a": "Incluir meta de inserción de doctores en empresas y gobierno, y proyectos colaborativos grupo A1/A–industria."}, {"t": "Turismo científico, Ruta del Jaguar y Bioprospección", "d": "Propone aprovechar la biodiversidad en Turismo Científico (aves, Ruta del Jaguar en Magdalena Caldense con monitoreo comunitario) y Bioprospección en Occidente Próspero y Magdalena Caldense para transformar comunidades pobres.", "a": "1): Incorporar Turismo Científico Comunitario y Bioprospección subregional en el portafolio."}, {"t": "Intersección Salud + Ingeniería y transición demográfica", "d": "Destaca el potencial de los grupos que unen salud, ingeniería y epidemiología para avanzar en medicina preventiva y personalizada, crucial ante el envejecimiento demográfico acelerado de Caldas.", "a": "Incluir línea de salud preventiva, epidemiología y bioingeniería orientada al adulto mayor."}, {"t": "Rescate de la Misión de Sabios y pilotaje tributario 2–4 años", "d": "Critica depender de regalías mineras y convocatorias de 1 mes que desvían la vocación definida por la Misión de Sabios por Caldas (única en el país). Propone un fondo piloto de 2–4 años con Gobernación, alcaldías y empresas (Luker, Super, Mabe, Toptec).", "a": "Alinear portafolio con Misión de Sabios por Caldas y diseñar piloto local público-privado con beneficios tributarios."}], "voz": {"q": "Hay una meta a corto y mediano plazo y es que las decisiones públicas y políticas se tomen basadas en la ciencia que se desarrolla en Manizales y en Caldas.", "c": "Apertura · Visión desde Política y Evidencia"}, "acciones": [{"t": "Programa Departamental de Divulgación Científica y Red de Medios en P-05", "d": "Estructurar iniciativa inspirada en la experiencia de 8 años de «Eureka» para escalar el periodismo científico y las vocaciones en los 27 municipios."}, {"t": "Trazabilidad con la Misión de Sabios por Caldas en P-04", "d": "Cruzar explícitamente las 14 líneas reformuladas de la Ordenanza 952 con las recomendaciones de la Misión de Sabios por Caldas."}, {"t": "Proyectos de Turismo Científico (Ruta del Jaguar) y Salud + Ingeniería", "d": "Integrar el monitoreo comunitario de biodiversidad en el Magdalena Caldense/Occidente Próspero y la medicina preventiva para el adulto mayor en el portafolio."}, {"t": "Diseño de fondo piloto público-privado plurianual (2–4 años)", "d": "Incorporar en P-03 el esquema de cofinanciación con grandes empresas manufactureras de Caldas articulado a beneficios tributarios."}], "t": ["financiacion", "talento", "territorio", "bio"], "l": ["L13", "L14", "L4", "L2"]},
    {"n": "06", "foto": "img/actores/06.jpg", "ses": "S-05", "nombre": "Elvira Cristina Ruiz Jiménez", "cargo": "Geóloga · Decana de la Facultad de Ciencias Exactas y Naturales", "entidad": "Universidad de Caldas", "h": "academia", "ideas": [["8 AÑOS", "En Decanatura de Ciencias Exactas y Naturales UdeC"], ["7 ÁREAS DURAS", "Biología · Geología · Química Física · Datos · Energía"], ["ALERTA BRECHA", "Desconexión histórica entre Gobernación y la Facultad"], ["PRESUPUESTO", "Remuneración formal de consultoría científica"]], "sintesis": "Lidera una facultad con siete áreas científicas, de la biología a las energías renovables. Propone vincular las ciencias básicas a las mesas de biodiversidad, bosque seco y riesgo geotécnico, con convenios que reconozcan el trabajo técnico de la universidad pública.", "productos": ["P-01", "P-02", "P-03", "P-04", "P-07"], "puntos": [{"t": "Vinculación de la Facultad de Ciencias Exactas a las apuestas del departamento", "d": "Reporta que en sus 8 años como Decana la Gobernación nunca ha invitado ni vinculado a la Facultad en las apuestas de biodiversidad o bosque seco tropical, pese a contar con el programa de Biología.", "a": "Incluir a la Decanatura de Ciencias Exactas en las mesas técnicas de Misión 1 y del CODECTI."}, {"t": "Reconocimiento del trabajo técnico de la universidad pública", "d": "Explica que en experiencias previas (mapas de amenaza por movimientos en masa con Planeación/Corpocaldas), funcionarios asumían que por ser pública la Universidad debía hacer estudios técnicos gratis, mientras sí pagaban a contratistas privados.", "a": "Establecer regla de reconocimiento presupuestal obligatorio en convenios interadministrativos con universidades públicas."}, {"t": "Naturaleza de la Universidad como consultora especializada", "d": "Precisa que los docentes universitarios tienen funciones misionales regladas y el presupuesto nacional básico no cubre consultorías externas; cualquier estudio para otro ente público requiere aquiescencia docente y presupuesto.", "a": "Estructurar rubros de servicios científicos, insumos y dedicación docente en cada proyecto del portafolio."}, {"t": "Capacidad instalada en 7 áreas científicas estratégicas", "d": "La Facultad reúne Biología, Geología, Matemáticas, Física, Química, Ciencia de Datos y Energías Renovables, todas con capacidad directa para ejecutar proyectos estratégicos departamentales.", "a": "Conectar los 7 programas de la Facultad con las iniciativas de bioeconomía, riesgo geotécnico y transición energética."}, {"t": "Indicadores de articulación con presupuesto real", "d": "Advierte que el indicador de articulación no puede ser contar profesores asistentes a reuniones, sino la apropiación de presupuesto real por las entidades territoriales para trabajar conjuntamente.", "a": "Medir convenios interadministrativos efectivamente financiados y ejecutados con grupos de ciencias básicas."}], "voz": {"q": "Estoy liderando una Facultad donde hay Biología, Geología, Matemáticas, Física, Multidisciplinar Química, Ciencia de Datos y Energías Renovables; cualquiera de estas áreas tiene toda la posibilidad de desarrollar proyectos estratégicos para el departamento.", "c": "Capacidad"}, "acciones": [{"t": "Vinculación formal de la Facultad de Ciencias Exactas en Misión 1 (P-05 y P-07)", "d": "Incluir explícitamente a los programas de Biología, Geología, Química y Energías Renovables de la U. de Caldas en las mesas de biodiversidad, bosque seco tropical y riesgo geotécnico."}, {"t": "Directriz presupuestal en convenios interadministrativos", "d": "Establecer en el modelo de gobernanza (P-07) y financiación (P-03) que todo estudio técnico o consultoría científica requerida a las universidades públicas debe contar con apropiación presupuestal para cubrir dedicación docente, insumos y servicios de laboratorio."}], "t": ["gobernanza", "bio", "social"], "l": ["L5", "L6", "L10", "L13"]},
    {"n": "07", "foto": "img/actores/07.jpg", "ses": "S-06", "nombre": "Jeny Alexandra Salazar Aguirre", "cargo": "Consultora senior y gestora de proyectos de CTeI", "entidad": "Consultoría independiente en CTeI", "h": "empresa", "ideas": [["18 AÑOS", "Experiencia en formulación y gestión de proyectos CTeI"], ["ART. 71 C.P.", "Defensa de Beneficios Tributarios (Alerta Conv. 970)"], ["DATA + GEODESIA", "Manizales pionera nacional en monitoreo y datos"], ["ELECTRÓNICA", "Tejido empresarial oculto que exporta tecnología"]], "sintesis": "Con 18 años estructurando proyectos de CTeI, beneficios tributarios y cooperación internacional, destaca el tejido de empresas científicas y de electrónica de Caldas y propone el Parque Tecnológico como integrador del ecosistema.", "productos": ["P-02", "P-03", "P-04", "P-05"], "puntos": [{"t": "Tejido empresarial científico oculto en Caldas", "d": "Además de las 7 universidades de Manizales, en los últimos 5–6 años han nacido empresas en Caldas que venden y exportan ciencia y desarrollos novedosos a nivel internacional, pero que el propio departamento desconoce.", "a": "Realizar caracterización y visibilización del tejido empresarial científico-tecnológico exportador de Caldas."}, {"t": "Fortaleza oculta en el sector de Electrónica", "d": "Revela que en Manizales —apoyado en la UNAL, la U. de Caldas, otras universidades y empresas locales— existe un sector muy fuerte de electrónica que exporta desarrollos pero es desconocido a nivel nacional.", "a": "Incorporar la cadena de electrónica, hardware especializado e instrumentación en el portafolio productivo."}, {"t": "Data histórica geológica, climática y Centro Inteligente", "d": "Por su topografía compleja, Manizales es pionera en Colombia con un sistema histórico de monitoreo geológico, geográfico, climático, de aguas y geodesia. Propone convertirlo en un Centro Inteligente de Data para el agro y la industria.", "a": "Estructurar el Centro Inteligente de Monitoreo, Geodesia y Data Agroclimática/Ambiental del departamento."}, {"t": "Parque Tecnológico como integrador del ecosistema", "d": "Visualiza al Parque Tecnológico FUTURA como el espacio integrador llamado a unir a la industria, el talento formado en las universidades y la gestión ágil de la ciencia hacia el 2033.", "a": "Consolidar a FUTURA como vitrina nacional e internacional de las empresas tecnológicas caldenses."}, {"t": "Beneficios Tributarios (Art. 71 C.P.) y alerta Convocatoria 970", "d": "Las empresas de Caldas tienen éxito rotundo en beneficios tributarios (impuestos 100 % a CTeI con universidades), pero la Convocatoria 970 sigue inconclusa por falta de CONPES. Pide a la Gobernación liderar la defensa de este derecho constitucional.", "a": "Incluir gestión institucional de la Gobernación y el CODECTI ante la Nación para destrabar cupos CNBT (Conv. 970)."}, {"t": "Fondos de la Unión Europea en agro, salud, ambiente y agua", "d": "Destaca el segundo proyecto ganado con la Unión Europea y la visita reciente de científicos franceses acompañada por la Gobernación, llamando a ser gestores directos de fondos europeos.", "a": "Fortalecer la línea de formulación directa ante la Unión Europea en agua, agro, salud y medio ambiente."}], "voz": {"q": "Como departamento tenemos el indicador de innovación y de ciencia más alto del país, y como ciudad universitaria con siete universidades en Manizales tenemos una formación de alto nivel impresionante en pregrados, maestrías y doctorados.", "c": "Apertura · Visión desde Capital Humano y 7 IES"}, "acciones": [{"t": "Censo y vitrina de empresas científicas y sector Electrónica (P-02 y P-05)", "d": "Incluir el mapeo y visibilización de las empresas de base científica y de electrónica avanzada exportadoras de Caldas en articulación con el Parque FUTURA."}, {"t": "Proyecto de Centro Inteligente de Monitoreo, Geodesia y Data Agroclimática (P-05)", "d": "Integrar la capacidad histórica de datos geológicos, climáticos e hídricos en la iniciativa de monitoreo territorial (SISEC 2.0 / Observatorio)."}, {"t": "Gestión institucional CODECTI–Gobernación por los Beneficios Tributarios (P-03 y P-07)", "d": "Incorporar el respaldo departamental a las empresas y universidades de Caldas frente a la Nación para la expedición oportuna de cupos CONPES (Convocatoria 970 y siguientes) bajo el Art. 71 de la Constitución."}, {"t": "Programa de vocaciones científicas desde la niñez en colegios públicos y privados (L-03)", "d": "Fortalecer en P-04 y P-05 las metas de formación científica infantil para garantizar el relevo generacional."}], "t": ["futura", "talento", "bio", "pymes"], "l": ["L13", "L14", "L2", "L8"]},
    {"n": "08", "foto": "img/actores/08.jpg", "ses": "S-07", "nombre": "Jorge Arboleda", "cargo": "Docente investigador", "entidad": "Universidad de Manizales", "h": "academia", "ideas": [["TRL A PLANTA", "Llevar conocimiento hasta las plantas productivas"], ["INCLUSIÓN", "Participación y beneficio tangible para todo actor"], ["DOLIENTE PYME", "Proyectos con doliente empresarial y retorno"], ["5 HÉLICES", "Visión compartida para superar la dispersión"]], "sintesis": "Propone un Plan incluyente en el que cada actor reciba beneficios tangibles, con indicadores de tecnologías adoptadas en plantas productivas y proyectos de transformación agroindustrial con un doliente empresarial.", "productos": ["P-03", "P-04", "P-05", "P-07"], "puntos": [{"t": "Inclusión plural y beneficio tangible para todos los actores", "d": "Una condición esencial del Plan es no dejar por fuera a ningún actor del sistema: que todos contribuyan, sean reconocidos y reciban beneficios tangibles de las apuestas planteadas.", "a": "Garantizar participación plural de todas las IES, gremios y actores en la gobernanza y ejecución del Plan."}, {"t": "Indicadores TRL vinculados a plantas productivas", "d": "Los indicadores de TRL deben medir cómo la generación de conocimiento llega hasta las plantas productivas: transferencia tecnológica, mayor impacto en producción y fortalecimiento de la cadena productiva.", "a": "Definir indicadores de resultado basados en tecnologías implementadas en planta y mejora de productividad."}, {"t": "Proyectos de transformación y comercialización agroindustrial", "d": "Las prioridades del portafolio deben concentrarse en proyectos donde la transferencia hacia la agroindustria y las cadenas productivas genere comercialización y transformación real en el tejido económico y social.", "a": "1 y Misión 2): Priorizar iniciativas de transformación agroindustrial y aprovechamiento bioecosistémico."}, {"t": "Diversificación financiera con 'doliente empresarial' y retorno", "d": "Más allá del SGR y MinCiencias, se debe apalancar empresa privada mediante beneficios tributarios, alianzas y fondos internacionales, asegurando que todo proyecto tenga doliente empresarial y retorno.", "a": "Incluir como criterio de elegibilidad del portafolio la existencia de doliente empresarial y cofinanciación."}, {"t": "Visión compartida para superar la dispersión de esfuerzos", "d": "Llama a consolidar una hoja de ruta compartida en la Quíntuple Hélice donde todos los actores tengan claro hacia dónde va el departamento, eliminando la fragmentación.", "a": "Alinear las agendas institucionales bajo las tres misiones de la Ordenanza 952."}], "voz": {"q": "Una de las cosas más importantes dentro de estos planes es que no se deje por fuera la participación de todos los actores: que todos tengan su contribución, que se les reconozca dentro del sistema y reciban beneficios tangibles.", "c": "Apertura · Visión desde Gobernanza Inclusiva"}, "acciones": [{"t": "Indicador de tecnologías implementadas en planta productiva (P-04 y P-08)", "d": "Incorporar en el sistema de seguimiento el conteo de desarrollos TRL 6–9 adoptados en líneas de producción y encadenamientos agroindustriales."}, {"t": "Requisito de doliente empresarial en fichas P-05", "d": "Garantizar que cada proyecto de desarrollo tecnológico e innovación del portafolio identifique explícitamente los actores empresariales o gremiales receptores."}], "t": ["transferencia", "financiacion", "pymes"], "l": ["L9", "L1", "L13"]},
    {"n": "09", "foto": "img/actores/09.jpg", "ses": "S-08", "nombre": "Juana María Toro Galvis", "cargo": "Líder de Semilleros de Investigación y Jóvenes Investigadores", "entidad": "Universidad Autónoma de Manizales", "h": "academia", "ideas": [["CADENA", "CTeI Ondas → Semilleros → Jóvenes Inv. → Doctores"], ["ASC ACTIVA", "Apropiación Social como vehículo de transferencia"], ["CASO ÉXITO", "Beneficios Tributarios UAM –CHEC"], ["4 FOCOS", "Metalmecánica · Agro Biotecnología (BIOS) · Salud"]], "sintesis": "Defiende la cadena vocacional completa, de Ondas al doctorado, e indicadores de sinergia real en la quíntuple hélice. Señala la alianza UAM–CHEC como caso de éxito de beneficios tributarios.", "productos": ["P-02", "P-03", "P-04", "P-05"], "puntos": [{"t": "Preservación de la cadena vocacional completa (Ondas a Doctorado)", "d": "El indicador que nunca debe perderse es la formación continua en toda la cadena: Programa Ondas en colegios → Semilleros universitarios → Jóvenes Investigadores (eslabón debilitado en el último periodo) → Formación Doctoral.", "a": "Incluir metas e inversión específica para restaurar las convocatorias de Jóvenes Investigadores en Caldas."}, {"t": "Indicadores de sinergia real en la Quíntuple Hélice", "d": "Medir el número de proyectos que articulen de verdad a universidad, empresa, Estado y sociedad civil tanto en SGR como en MinCiencias para asegurar transferencia efectiva.", "a": "Establecer indicador de proyectos colaborativos multi-hélice con transferencia verificable."}, {"t": "Apropiación Social del Conocimiento (ASC) como vehículo de transferencia", "d": "La ASC obliga a involucrar a los expertos académicos, la empresa y la sociedad civil, convirtiéndose en el medio más efectivo para transferir conocimiento al territorio.", "a": "Incorporar componente obligatorio de ASC en todas las iniciativas del portafolio departamental."}, {"t": "Focos productivos: Metalmecánica, Agroindustria, Biotecnología (BIOS) y Salud", "d": "Prioriza fortalecer con CTeI la metalmecánica, la agroindustria (café, cafés especiales, cacao, cítricos), la biotecnología apalancando a BIOS, la salud/salud digital y la sostenibilidad.", "a": "Alinear los proyectos de las Misiones 1, 2 y 3 con estos cinco sectores de vocación regional."}, {"t": "Caso de éxito de Beneficios Tributarios (Alianza UAM –CHEC)", "d": "Los beneficios tributarios son el gran caso de éxito en la UAM (especialmente con la CHEC): la empresa obtiene descuentos tributarios y la universidad recibe recursos frescos para investigación aplicada, sin el desgaste burocrático del SGR.", "a": "Escalar el modelo de alianzas CNBT (tipo UAM–CHEC) hacia más empresas públicas, mixtas y privadas."}], "voz": {"q": "Un indicador que nunca se debe perder es la formación continua en CTeI en toda la cadena vocacional: desde los niños en los colegios con el Programa Ondas, pasando por los Semilleros de Investigación y Jóvenes Investigadores, hasta llegar a la formación doctoral.", "c": "Apertura · Visión desde Cadena Vocacional"}, "acciones": [{"t": "Programa Departamental de Jóvenes Investigadores y Semilleros (P-04 y P-05)", "d": "Restaurar en el Plan de Acción un componente específico de financiación departamental para Jóvenes Investigadores articulado con Ondas y Semilleros."}, {"t": "Escalamiento del modelo de Beneficios Tributarios (Caso UAM–CHEC) en P-03", "d": "Utilizar la experiencia UAM–CHEC como referente metodológico para multiplicar alianzas CNBT entre las universidades de SUMA y las empresas del departamento."}], "t": ["transferencia", "financiacion", "talento", "social"], "l": ["L14", "L9", "L5", "L8"]},
    {"n": "10", "foto": "img/actores/10.jpg", "ses": "S-08", "nombre": "David Felipe Ordoñez Obando", "cargo": "Ingeniero biomédico · Analista del CDT Investiga", "entidad": "Universidad Autónoma de Manizales", "h": "academia", "ideas": [["CDT INVESTIGA", "Centro de Desarrollo Tecn. UAM –UNAL (Regalías)"], ["ROMPER SESGO", "Visitas técnicas para superar mitos sobre la academia"], ["MADURACIÓN TRL", "Prototipos tangibles en procesos industriales"], ["ASC INMERSIVA", "Superar papers que solo alimentan el ego académico"]], "sintesis": "Trabaja en el Centro de Desarrollo Tecnológico creado por la UAM y la Universidad Nacional con regalías. Propone indicadores de corto y mediano plazo, la agroindustria como primer frente de tracción y espacios de demostración tecnológica para empresarios.", "productos": ["P-02", "P-03", "P-04", "P-05"], "puntos": [{"t": "Confianza entre empresas y universidades", "d": "Las empresas perciben a las universidades como lentas, costosas y teóricas: temen que les cobren demasiado y que su problema se vuelva una tesis de 2 a 4 años que termine en un documento teórico y no en un desarrollo tangible.", "a": "Utilizar a los CDT (como CDT Investiga) y al Parque FUTURA como vehículos ágiles orientados a prototipos tangibles."}, {"t": "Indicadores escalonados (corto vs. mediano plazo)", "d": "A corto plazo se deben medir acercamientos efectivos, visitas técnicas y ferias que rompan la desconfianza; a mediano plazo, el indicador debe ser desarrollos tecnológicos implementados en empresas que mejoren productos o procesos.", "a": "Estructurar indicadores de proceso (visitas/acercamientos) para 2027 e indicadores de resultado (implementación TRL) para 2030–2033."}, {"t": "Agroindustria como primer renglón de tracción tecnológica", "d": "Desde la operación práctica del CDT Investiga, la Agroindustria es el sector más fuerte de la zona por la cantidad de empresas y cadenas que demandan transformación tecnológica.", "a": "2): Priorizar desarrollos tecnológicos de transformación agroindustrial en el portafolio."}, {"t": "Incentivos departamentales a la inversión privada en I+D", "d": "Además de beneficios tributarios nacionales y SGR, propone que la inversión privada que las empresas hacen para su propio desarrollo reciba incentivos departamentales cuando aporte a las líneas estratégicas de Caldas.", "a": "Explorar incentivos territoriales y cofinanciación para empresas que inviertan en las misiones de la Ordenanza 952."}, {"t": "Investigación con apropiación social y espacios inmersivos", "d": "La investigación sin apropiación social (ej. nanopartículas para recubrir fármacos que no se transfieren) solo alimenta el ego en un paper más. Propone ambientes inmersivos prácticos en vez de eventos con títulos académicos herméticos.", "a": "Diseñar espacios prácticos e inmersivos de demostración tecnológica para empresarios y ciudadanos."}], "voz": {"q": "A las empresas no les gusta hacer proyectos con una universidad porque sienten que les van a cobrar demasiado, que el problema se lo van a adjudicar a una tesis de maestría o doctorado que se va a demorar dos o cuatro años y que al final les van a entregar un documento teórico y no un desarrollo tecnológico tangible. Las ferias empresariales y el CDT Investiga nos han servido para romper ese esquema. Y a mediano plazo, el indicador sí debe ser proyectos de desarrollo tecnológico implementados en empresas que mejoren productos o procesos reales.", "c": "Bloque 1 · Desmontaje del sesgo empresarial e indicadores de implementación tecnológica"}, "acciones": [{"t": "Fortalecimiento de Centros de Desarrollo Tecnológico (CDT Investiga) en P-05", "d": "Posicionar a los CDT como operadores clave de maduración TRL rápida (prototipado ágil sin tiempos de tesis académica) en articulación con el Parque FUTURA."}, {"t": "Incorporación de indicadores de visitas técnicas e implementación en P-04", "d": "Incluir métricas de acercamiento técnico universidad–empresa a 2027 y de desarrollos tecnológicos implementados en planta a 2030 y 2033."}], "t": ["transferencia", "financiacion"], "l": ["L14", "L9", "L5", "L8"]},
    {"n": "11", "foto": "img/actores/11.jpg", "ses": "S-08", "nombre": "Kenny Mauricio Gómez", "cargo": "Coordinador de la Unidad de Emprendimiento", "entidad": "Universidad Autónoma de Manizales", "h": "academia", "ideas": [["MIT REAP 2", "ventajas centenarias: Agua (63%) + Universidades (13%)"], ["3 PUNTA LANZA", "Agro+IA · Agua (Ósmosis) Ingeniería de Montaña"], ["CYBERGYM", "Gimnasio de retos en vivo en Parque FUTURA"], ["ESTADO SOCIO", "Joint Ventures y CNBT (CHEC · Aguas · Corpocaldas)"]], "sintesis": "Con más de 15 años en emprendimiento y escalamiento empresarial, propone concentrar el Plan en pocas apuestas tractoras —agro con IA, agua e ingeniería de montaña— y un CyberGym en el Parque FUTURA con incentivo de empleabilidad joven.", "productos": ["P-01", "P-02", "P-03", "P-04", "P-05", "P-07"], "puntos": [{"t": "Foco: priorizar entre las 14 mesas sectoriales", "d": "En Japón (modelo OVOP) o Israel definen un foco claro y alinean universidad, empresa e incentivos. En Caldas hay 13 o 14 mesas sectoriales y nadie cede; sin foco claro solo habrá 'pañitos de agua tibia' y consultorías sin transformación.", "a": "Concentrar el portafolio en apuestas tractoras con ventaja comparativa real en lugar de atomizar recursos."}, {"t": "Hallazgo MIT REAP: Agua (63 %) y Densidad Universitaria (13 %)", "d": "En el ejercicio de casi un año con el MIT (MIT REAP) se identificaron las dos ventajas comparativas de Manizales y Caldas para los próximos 100 años: el Agua (llueve el 63 % del tiempo) y la Densidad Universitaria (13 % de la población).", "a": "Sustentar las misiones del Plan sobre los dos activos centenarios validados en MIT REAP."}, {"t": "Tres focos punta de lanza: Agro+IA, Agua (Ósmosis) e Ingeniería de Montaña", "d": "1) Agroindustria/alimentos funcionales con IA aplicada (no IA base aislada, a la que llegamos tarde); 2) Tecnologías del Agua (ósmosis inversa con fibras avanzadas en el CDT para Aguas de Manizales, Pure Water, Panaclor); 3) Ingeniería de Montaña y taludes.", "a": "Estructurar iniciativas emblemáticas en Tecnologías del Agua/Ósmosis Inversa, Agroindustria+IA e Ingeniería de Montaña."}, {"t": "Beneficios Tributarios en empresas públicas/mixtas (CHEC, Aguas, Corpocaldas)", "d": "En 2019–2020 la UAM operó Alianzas y Pactos por la Innovación para beneficios tributarios CNBT con participación exitosa de Aguas de Manizales, CHEC y Corpocaldas, demostrando que lo público- empresarial también puede innovar por esta vía.", "a": "Activar línea de Beneficios Tributarios CNBT dirigida específicamente a empresas públicas y mixtas del departamento."}, {"t": "Modelo de 'Estado Socio' y Joint Ventures con K de contratación", "d": "Pasar del Estado paternalista a fondo perdido a un Estado Socio (modelo Israel): cofinanciar patentes (ej.", "a": "Diseñar figura de Joint Venture público-privado y regalías por transferencia comercial de patentes."}, {"t": "El 'CyberGym' en el Parque Tecnológico FUTURA + subsidio salarial 3 meses", "d": "Crear en FUTURA el gimnasio de retos en vivo (modelo Israel): empresas (Indra, Aguas de Manizales) llevan dolores reales, equipos de jóvenes investigadores y startups compiten resolviéndolos en vivo y el Estado subvenciona 3 meses del salario del joven…", "a": "(Línea L-07): Incorporar el programa 'CyberGym FUTURA' con incentivo de inserción laboral de 3 meses para jóvenes talentos."}], "voz": {"q": "El problema central de Caldas es la falta de foco: tenemos 13 o 14 mesas sectoriales y no nos ponemos de acuerdo porque si escoges un sector brincan los otros. Sin foco claro seguirán siendo pañitos de agua tibia.", "c": "Apertura · Visión desde Falta de Foco"}, "acciones": [{"t": "Incorporación del 'CyberGym' en el modelo operativo del Parque FUTURA (P-05)", "d": "Incluir el gimnasio de retos tecnológicos e hídricos en vivo con incentivo de empleabilidad joven (3 meses) dentro de la iniciativa del Parque FUTURA."}, {"t": "Línea de Tecnologías del Agua (Ósmosis Inversa) e Ingeniería de Montaña en Misión 1 (P-05)", "d": "Articular al CDT Investiga, Aguas de Manizales, Corpocaldas y facultades de ingeniería en torno a soluciones hídricas y geotécnicas."}, {"t": "Esquema de Joint Ventures y Beneficios Tributarios con empresas públicas/mixtas en P-03", "d": "Formalizar una ruta con CHEC, Aguas de Manizales, ILC y Corpocaldas para cofinanciar y comercializar patentes regionales con retorno de regalías."}], "t": ["futura", "ia", "transferencia", "financiacion", "emprende", "pymes"], "l": ["L14", "L9", "L5", "L8"]},
    {"n": "12", "foto": "img/actores/12.jpg", "ses": "S-09", "nombre": "Lina Marcela Flórez Loaiza", "cargo": "Directora del Centro de Innovación INNEO · Emprende UCM", "entidad": "Universidad Católica de Manizales", "h": "academia", "ideas": [["INNEO / UCM", "Centro de Innovación y Emprende UCM (GIMI/Babson)"], ["RETOS ABIERTOS", "Alianza Universidades –CCMPC –Gobernación"], ["26 MUNICIPIOS", "Cerrar brecha de mentalidad Manizales vs. subregiones"], ["ERASMUS+ / IES", "Contrapartida doctoral y ventana post-terremoto"]], "sintesis": "Propone investigación aplicada que sofistique a las empresas, llevar los Retos de Innovación Abierta a las seis subregiones y dar continuidad a los programas exitosos más allá de cada gobierno.", "productos": ["P-02", "P-03", "P-04", "P-05", "P-07"], "puntos": [{"t": "Investigación aplicada para sofisticación empresarial", "d": "El ideal del Plan es conectar de forma real a universidades, empresas y gobierno mediante investigación aplicada que resuelva problemas empresariales y desarrolle nuevos productos y servicios competitivos.", "a": "Priorizar indicadores de nuevos productos/servicios y sofisticación empresarial derivada de I+D aplicada."}, {"t": "Lección de los Retos de Innovación Abierta: atraer al empresario consolidado", "d": "El convenio entre Universidades, CCMPC y Gobernación en Retos de Innovación Abierta es una gran apuesta, pero requiere concienciar y atraer más al empresario consolidado, no solo a personas con ideas para emprender.", "a": "Escalar el programa de Retos de Innovación Abierta con un capítulo específico para empresas consolidadas."}, {"t": "Brecha territorial y de mentalidad: Manizales vs. municipios", "d": "Las convocatorias se concentran en Manizales; en los municipios no se enteran o están en lógica de supervivencia/tradición familiar frente a la mentalidad de escalamiento de Manizales. Urgen ejercicios prácticos e inmersivos.", "a": "Desplegar bootcamps y retos prácticos inmersivos directamente en las subregiones y zonas rurales."}, {"t": "Valorización del músculo financiero orgánico de las universidades", "d": "Las universidades ejecutan un presupuesto propio altísimo en investigación (salarios y horas de doctores para estándares CNA, MinCiencias y MEN). Decir 'solo mandaron un profesor' desconoce cuánto vale la hora doctoral.", "a": "Contabilizar y visibilizar formalmente la contrapartida científica en especie de las universidades en el Plan."}, {"t": "Ventana de cooperación internacional post- terremoto y Erasmus+", "d": "Aunque la clasificación de renta media-alta había restringido fondos a Colombia, la coyuntura del terremoto en Caldas abrió nuevas ventanas internacionales de reconstrucción, sumadas a convocatorias universitarias como Erasmus+.", "a": "Activar línea de cooperación internacional humanitaria/reconstrucción post-sismo y consorcios Erasmus+."}, {"t": "Continuidad de programas exitosos más allá del gobierno de turno", "d": "Exige dar continuidad a las iniciativas que ya funcionan en el territorio en lugar de descartarlas cuando cambia el partido o gobierno de turno, evitando retrocesos y reprocesos en las comunidades.", "a": "Institucionalizar políticas y programas probados (como Retos de Innovación Abierta) mediante acuerdos de largo plazo."}], "voz": {"q": "El ideal es poder conectar de manera real a las universidades con las empresas: que el ejercicio de investigación sea investigación aplicada que resuelva problemas reales en las empresas y les ayude en su sofisticación.", "c": "Apertura · Visión desde Investigación Aplicada"}, "acciones": [{"t": "Fase II Subregional e Inmersiva de Retos de Innovación Abierta (P-05)", "d": "Escalar el convenio Universidades–CCMPC–Gobernación llevándolo con talleres inmersivos prácticos a las 6 subregiones y atrayendo empresas consolidadas."}, {"t": "Valorización contable de la contrapartida doctoral universitaria en P-03 y P-05", "d": "Reconocer explícitamente en la matriz financiera del Plan el aporte en especie de horas de investigación doctoral de las universidades del departamento."}, {"t": "Gestión de fondos internacionales de reconstrucción post-sismo y Erasmus+ (P-03)", "d": "Incluir las ventanillas internacionales habilitadas tras la emergencia sísmica y los consorcios Erasmus+ en el mapa de financiación."}], "t": ["financiacion", "talento", "territorio", "emprende", "pymes"], "l": ["L13", "L14", "L4", "L8"]},
    {"n": "13", "foto": "img/actores/13.jpg", "ses": "S-10", "nombre": "Paola Alzate", "cargo": "Investigadora en logística y cadena de suministro", "entidad": "Universidad Católica Luis Amigó", "h": "academia", "ideas": [["TRL 8 Y 9", "Madurez comercial con ventas reales en mercado"], ["LOGÍSTICA", "Tecnificación de cadena de suministro (Caso ILC)"], ["INV-CREACIÓN", "Apropiación Social y Red de Investigación-Creación"], ["DOCTORES–PYME", "Conectar capital doctoral con el sector productivo"]], "sintesis": "Propone llevar los desarrollos universitarios a TRL 8 y 9 para que lleguen al mercado, aprovechar el talento doctoral y replicar la tecnificación logística que permitió internacionalizar a la ILC.", "productos": ["P-02", "P-03", "P-04", "P-05"], "puntos": [{"t": "Salto hacia niveles de madurez TRL 8 y TRL 9", "d": "No basta con investigación básica: se requiere relacionamiento real con el sector empresarial en torno a proyectos TRL 8 y TRL 9 que tengan impacto comercial, eficiencia y productividad verificable.", "a": "Incluir metas e incentivos específicos para proyectos que alcancen validación comercial TRL 8 y TRL 9."}, {"t": "Apropiación Social y Red de Investigación- Creación", "d": "Destaca el giro de MinCiencias hacia la Apropiación Social del Conocimiento (ASC) y el fortalecimiento de la Red de Investigación-Creación como dos grandes retos que el ecosistema caldense debe aprovechar.", "a": "Incorporar la línea de Investigación- Creación e industrias creativas/culturales junto con la ASC."}, {"t": "Tecnificación logística e internacionalización (Caso exitoso ILC)", "d": "Pese al reto topográfico de Manizales frente al paso troncal por Pereira, Caldas tiene enorme potencial exportador —ejemplificado en la transformación internacional de la Industria Licorera de Caldas (ILC) — que exige tecnificar la cadena de suministro.", "a": "2): Integrar un componente de logística 4.0 y tecnificación de cadena de suministro exportadora."}, {"t": "Cuatro sectores prioritarios: Salud, Productivo, Agroindustria y Educación", "d": "En la hoja de ruta 2027–2033 son ineludibles Salud, Económico-Productivo, Agroindustria y Educación, apalancados en la ventaja geográfica y de ecosistema universitario del departamento.", "a": "Alinear las iniciativas del portafolio con estos cuatro sectores de alta factibilidad territorial."}, {"t": "Superar 'patentes colgadas en la pared' para atraer inversión privada", "d": "La empresa privada invierte cuando ve retorno económico: los resultados científicos no pueden quedarse en papers ni en patentes colgadas en la pared, sino convertirse en productos TRL 8–9 que se vendan en el mercado.", "a": "Priorizar el empaquetamiento comercial de patentes existentes para atraer inversión privada y beneficios tributarios."}, {"t": "Subutilización del recurso más valioso: doctores y talento de alto nivel", "d": "El recurso más desaprovechado de Caldas no es el económico ni el ambiental, sino el talento humano de alto nivel (doctores, magísteres, especialistas). Urgen políticas y áreas de transferencia que los conecten con las empresas.", "a": "Crear programa de vinculación colaborativa de doctores y magísteres en retos de productividad empresarial."}], "voz": {"q": "Necesitamos hacer un relacionamiento real con el sector empresarial desde la academia en torno a proyectos que tengan un nivel de madurez tecnológica alto: apuntarle a niveles TRL 8 y TRL 9 que realmente tengan impacto comercial y productivo.", "c": "Apertura · Visión desde Madurez TRL 8 y 9"}, "acciones": [{"t": "Línea de empaquetamiento comercial TRL 8–9 en P-05", "d": "Incluir incentivos para llevar patentes y prototipos universitarios existentes hasta fase de comercialización real en mercado con empresas aliadas."}, {"t": "Componente de Logística 4.0 y Cadena de Suministro Exportadora", "d": "Integrar la tecnificación logística en los proyectos de sofisticación empresarial y agroindustrial del portafolio."}, {"t": "Programa de inserción colaborativa de doctores y Red de Investigación-Creación (P-04 y P-05)", "d": "Establecer metas de vinculación de doctores/magísteres en empresas y visibilizar productos de Investigación-Creación."}], "t": ["transferencia", "talento", "social", "pymes"], "l": ["L9", "L14", "L1"]},
    {"n": "14", "foto": "img/actores/14.jpg", "ses": "S-11", "nombre": "Sebastián Ruiz", "cargo": "Coordinador de proyectos internacionales e innovación", "entidad": "Universidad de Caldas", "h": "academia", "ideas": [["HORIZONTE UE", "Investigación dura y acciones Marie Curie"], ["ERASMUS+", "Capacity Building · Pacto Verde · Global Gateway"], ["CONSORCIOS IES +", "Gobernación + CCMPC + Fundación Luker (+Puntaje)"], ["BILINGÜISMO", "Formuladores en inglés y Cartas de Intención ágiles"]], "sintesis": "Traza la ruta para financiar el Plan con Horizonte Europa y Erasmus+: consorcios mixtos con empresas, cartas de intención ágiles desde la Gobernación y formuladores bilingües.", "productos": ["P-03", "P-04", "P-05", "P-08"], "puntos": [{"t": "Indicador de consorcios aprobados en Horizonte Europa y Erasmus+", "d": "Propone cuantificar la internacionalización de la CTeI de Caldas midiendo el número de universidades y entidades del departamento que participan en consorcios aprobados de Horizonte Europa (ciencia dura) y Erasmus+ (capacidades e innovación educativa).", "a": "Incluir indicador de consorcios internacionales postulados y aprobados y monto movilizado."}, {"t": "Mapa de oportunidades europeas: Marie Curie, Green Deal y Global Gateway", "d": "En Horizonte Europa (donde la participación regional aún es baja y hay gran margen de crecimiento) destacan las acciones Marie Skłodowska-Curie (Pilar 1) y los pilares de Salud, Clima y Digitalización;", "a": "Incorporar fichas técnicas detalladas de Horizonte Europa (Marie Curie) y Erasmus+ Capacity Building."}, {"t": "Tres focos globales top: IA Docente, Salud Mental/Soft Skills y Transición Verde", "d": "Las convocatorias internacionales están priorizando hoy: 1) IA aplicada a formación y medición de competencias docentes; 2) Salud Mental y habilidades blandas (soft skills); 3) Transición verde, cambio climático y transformación digital.", "a": "Alinear proyectos de Misión 1 y Misión 3 con estos tres focos de alta tracción financiera internacional."}, {"t": "El plus de puntaje de los Consorcios Mixtos (Caso Fundación Luker / CCMPC)", "d": "Un consorcio que no solo lleva universidades sino que integra sector privado, sector público y fundaciones (como la experiencia exitosa con Fundación Luker o metiendo a la CCMPC y Gobernación) obtiene un plus enorme de puntaje ante la Unión Europea.", "a": "Institucionalizar la figura de Consorcios Mixtos Regionales (SUMA + Gobernación + CCMPC + Fundaciones) para convocatorias UE."}, {"t": "Vinculación ágil vía Carta de Intención sin carga administrativa inicial", "d": "Para empezar, la Gobernación o la Cámara de Comercio ni siquiera tienen que administrar directamente el presupuesto europeo: basta vincularse como entidades asociadas mediante Carta de Intención comprometiéndose a foros de transferencia o apropiación de…", "a": "Crear protocolo rápido de expedición de Cartas de Intención y avales desde la Gobernación/SDEI para consorcios internacionales."}, {"t": "Requisito de formuladores bilingües y línea base del Banco de Proyectos UdeC", "d": "Es indispensable contar con formuladores especializados que redacten y negocien perfectamente en inglés. Además, la U. de Caldas cuenta con una base de datos de proyectos internacionales (montos, socios y logros) que sirve de línea base departamental.", "a": "Integrar la base de datos de internacionalización de la U. de Caldas y SUMA como línea base del tablero P-08."}], "voz": {"q": "Manizales y Caldas podrían llegar a tener indicadores muy potentes en la participación efectiva en proyectos de la Unión Europea, principalmente en dos grandes programas: Horizonte Europa (investigación dura) y proyectos Erasmus+ (innovación educativa y capacidades).", "c": "Apertura · Visión desde Horizonte Europa y Erasmus+"}, "acciones": [{"t": "Protocolo de Consorcios Mixtos y Cartas de Intención en P-03 y P-07", "d": "Establecer en la Unidad de CTeI de la Gobernación una ruta rápida de expedición de Cartas de Intención para respaldar consorcios de Horizonte Europa y Erasmus+ liderados por las universidades de SUMA."}, {"t": "Célula de formuladores bilingües de proyectos internacionales", "d": "Incluir el fortalecimiento de capacidades de formulación en inglés dentro de las acciones de gobernanza y gestión de recursos del Plan."}, {"t": "Integración del Banco de Proyectos Internacionales en P-08", "d": "Articular el reporte anual de las oficinas de internacionalización universitarias al tablero de seguimiento departamental."}], "t": ["ia", "pymes"], "l": ["L11", "L8"]},
    {"n": "15", "foto": "img/actores/15.jpg", "ses": "S-12", "nombre": "Valentina Vargas", "cargo": "Gestora de fuentes de financiación y fundraising", "entidad": "Universidad de Manizales", "h": "academia", "ideas": [["FUNDRAISING", "Gestión de financiación nacional e internacional UM"], ["124", "→ 22 DÍAS Alerta SGR: caída drástica en ventana de postulación"], ["SMART CITIES", "Ciudades Inteligentes (ODS y OCDE) + Convocatoria 56"], ["CERRAR FILAS", "Superar la atomización de alianzas en la región"]], "sintesis": "Propone la reactivación económica tras el sismo como motor inicial, alianzas estables en lugar de alianzas dispersas y un banco de proyectos preestructurados en MGA para responder a tiempo a las convocatorias del SGR.", "productos": ["P-01", "P-02", "P-03", "P-04", "P-05", "P-07"], "puntos": [{"t": "Reactivación económica post-terremoto del 10 de agosto como motor inicial", "d": "A raíz del terremoto del 10 de agosto, es imprescindible fortalecer primero el sector económico; solo restableciendo la economía se puede sostener y escalar el proceso de CTeI de la ciudad y el departamento.", "a": "Vincular las metas de CTeI 2027 con la reactivación económica post-sismo del 10 de agosto."}, {"t": "Superar la atomización de alianzas ('nos está matando')", "d": "Existe atomización en la gestión de fuentes de financiación porque cada entidad prioriza su interés institucional particular sobre el interés regional. Urge estructurar alianzas previas y alineadas de ciudad y región.", "a": "Crear mesa permanente de pre-estructuración de alianzas regionales para convocatorias nacionales e internacionales."}, {"t": "Retomar el Macroproyecto de Ciudades Inteligentes (Agenda OCDE y ODS)", "d": "Propone retomar el proyecto de Ciudades Inteligentes porque congrega a múltiples actores y alinea a Manizales y Caldas no solo en lo regional, sino con la agenda internacional de la OCDE, la ONU y los ODS.", "a": "2 y Misión 3): Incluir la iniciativa de Ciudades y Territorios Inteligentes alineada a estándares OCDE y ODS."}, {"t": "Proyecto estratégico Convocatoria 56 (Parque FUTURA + U. de Manizales)", "d": "Destaca el proyecto presentado a la Convocatoria 56 donde el Parque Tecnológico FUTURA actúa como entidad articuladora y la Universidad de Manizales como entidad ejecutora, clave para darle protagonismo real a FUTURA.", "a": "Incorporar y respaldar el proyecto de la Convocatoria 56 como motor de activación del Parque FUTURA."}, {"t": "Ventanas cortas del SGR y banco de proyectos MGA", "d": "Al revisar el informe de gestión de su universidad encontró que la ventana de las convocatorias del SGR pasó de 124 a 22 días, por lo que los proyectos deben estar listos en MGA-PII antes de cada apertura.", "a": "Documentar la alerta de 124 a 22 días en P-03 y crear banco previo de proyectos MGA-PII con avales pre-acordados."}, {"t": "Gobernación como gestora de Beneficios Tributarios y giro a Horizonte Europa / Banco Mundial", "d": "Los beneficios tributarios son el único mecanismo directo y rápido entre academia y empresa, pero están poco explorados en Caldas; propone que la Gobernación sea el gestor de esas alianzas.", "a": "Asignar a la Unidad CTeI el rol de gestora de alianzas tributarias y articular portafolio con Horizonte Europa y Banco Mundial."}], "voz": {"q": "A raíz de lo acaecido con el terremoto del 10 de agosto, es imprescindible fortalecer el sector económico; una vez se fortalezca ese motor inicial, podemos restablecernos como ciudad para enfrentar todo el proceso de CTeI.", "c": "Apertura · Visión desde Reactivación Post-10 Agosto"}, "acciones": [{"t": "Banco pre-estructurado MGA-PII y mesa de alianzas previas (P-03 y P-07)", "d": "Para responder a las ventanas de 22 días del SGR y eliminar la atomización, constituir un banco departamental de proyectos pre-estructurados en MGA-PII con alianzas y cartas de aval listas antes de la apertura de convocatorias."}, {"t": "Rol de la Gobernación / FUTURA como gestor de Beneficios Tributarios (P-03)", "d": "Incluir en las funciones operativas de la Unidad de CTeI y del Parque FUTURA la estructuración activa de alianzas empresariales para beneficios tributarios."}, {"t": "Respaldo al proyecto de la Convocatoria 56 (FUTURA + U. de Manizales) y Ciudades Inteligentes en P-05", "d": "Articular ambas apuestas estratégicas dentro del portafolio departamental 2026–2033."}], "t": ["futura", "financiacion"], "l": ["L13"]},
    {"n": "16", "foto": "img/actores/16.jpg", "ses": "S-13", "nombre": "Victoria Salazar Gil", "cargo": "Directora del Programa Paz y Competitividad", "entidad": "Universidad Autónoma de Manizales", "h": "academia", "ideas": [["SALUD MENTAL", "Rehabilitación Basada en Comunidad (RBC) + Familias"], ["USD", "$300.000 Cooperación EE. UU. para «Afirmación de la Vida»"], ["MODELO BRASIL", "Compras públicas locales (PAE · Hospitales · Agro)"], ["TEC. BLANDAS", "Sabedores ancestrales y formatos pedagógicos ASC"]], "sintesis": "Lideró la Política Pública de Juventud de Caldas. Propone mesas subregionales, formatos pedagógicos para apropiar el Plan, salud mental comunitaria y compras públicas locales al estilo de Brasil.", "productos": ["P-01", "P-02", "P-03", "P-04", "P-05", "P-06", "P-07"], "puntos": [{"t": "Mesas Subregionales y formatos pedagógicos de ASC (no 'ladrillos de 200 páginas')", "d": "Propone armar Mesas Territoriales por Subregión con estudiantes de pregrado y maestría, y traducir las políticas públicas en formatos pedagógicos de ASC (cartillas ilustradas, juegos interactivos, redes sociales) como se hizo en la Política de Juventud.", "a": "Diseñar productos pedagógicos de ASC para que la ciudadanía y los jóvenes apropien el Plan de Acción."}, {"t": "Salud Mental: Rehabilitación Basada en Comunidad (RBC) y Escuelas de Familia", "d": "La valoración de la Política de Salud Mental reveló graves brechas en RBC rural y tabú frente a la atención.", "a": "Incluir iniciativa de Salud Mental Comunitaria (RBC), Escuelas de Familia y diálogo con medicina ancestral."}, {"t": "Transversalidad con Políticas de Juventud (vence en 2028), Adulto Mayor y Discapacidad", "d": "La Política de Juventud vence en 2028 y requiere actualización junto con Adulto Mayor y Discapacidad; la Política de CTeI es transversal a todas porque provee las soluciones investigativas a sus problemáticas.", "a": "Articular el Plan de CTeI como motor investigativo transversal de las políticas sociales del departamento."}, {"t": "Salud mental y proyecto 'Afirmación de la Vida' (USD 300.000, cooperación EE. UU.)", "d": "Señala la paradoja de que la ILC haya disminuido recursos para salud mental (pese al impacto del alcohol). Ante la escasez local, postularon en EE. UU.", "a": "Gestionar restitución de aportes a salud mental y cofinanciar el escalamiento de 'Afirmación de la Vida'."}, {"t": "Fatiga diagnóstica rural y presupuesto asegurado de prototipado", "d": "En su tesis doctoral con productores de plátano, yuca y papa constató que el campo está cansado y sobresaturado de diagnósticos sin soluciones. Cada reto territorial lanzado debe tener presupuesto asegurado para prototipar e implementar la solución.", "a": "Prohibir diagnósticos sin fondo de implementación; todo reto subregional debe incluir capital de prototipado."}, {"t": "Modelo Brasil de Compras Públicas Locales (PAE, hospitales, hogares adulto mayor)", "d": "Caldas sigue trabado en compras públicas locales mientras en Brasil el Estado asegura por anticipado la compra de alimentos (PAE, hospitales, hogares geriátricos) al pequeño productor de plátano, yuca o papa que adopte calidad y tecnología.", "a": "1 y 2): Estructurar piloto de innovación agropecuaria atado a compra pública local garantizada (Modelo Brasil)."}], "voz": {"q": "Desde la UAM trabajamos bajo el enfoque de Laboratorios de Innovación Social por retos territoriales: podemos armar Mesas Territoriales por Subregión y ponerles estudiantes de últimos semestres y maestría de los perfiles que el territorio necesite.", "c": "Apertura · Visión desde Mesas Subregionales"}, "acciones": [{"t": "Iniciativa de Salud Mental Comunitaria (RBC), Escuelas de Familia y 'Afirmación de la Vida' en P-05 (Misión 3)", "d": "Estructurar proyecto departamental que integre RBC rural, articulación Cátedra de Inteligencia Emocional–Escuelas de Familia y cofinanciación del proyecto interuniversitario «Afirmación de la Vida»."}, {"t": "Piloto de Innovación Agropecuaria articulado a Compras Públicas Locales (Modelo Brasil) en P-05 (Misión 1 y 2)", "d": "Conectar la asistencia tecnológica en cadenas de plátano, yuca y papa con acuerdos de compra pública anticipada para el PAE, hospitales y centros de adulto mayor."}, {"t": "Regla de presupuesto de prototipado y formatos pedagógicos de ASC (P-04, P-06 y P-08)", "d": "Asegurar que los Laboratorios de Innovación Social subregionales incluyan capital de prototipado y que el Plan de Acción cuente con una versión pedagógica/interactiva para jóvenes y comunidades."}], "t": ["financiacion", "territorio"], "l": ["L13", "L12", "L1"]},
    {"n": "18", "foto": "img/actores/18.jpg", "ses": "S-14", "nombre": "María Alejandra Cuervo Cardona", "cargo": "Líder operativa del Parque FUTURA", "entidad": "Gobernación de Caldas · SDEI", "h": "estado", "ideas": [["4,5 AÑOS", "Liderazgo operativo en Parque FUTURA (SDEI)"], ["4 EJES", "Metas · Portafolio Financiación · Reflexión"], ["14 PROYECTOS", "Agenda Común CCMPC (17 diagnósticos)"], ["ALERTA SISMO", "Pérdida de laboratorios en UCM y U. de Caldas"]], "sintesis": "Conecta el Parque FUTURA con la gobernanza del ecosistema. Propone crear condiciones habilitadoras antes que más infraestructura, enfocar FUTURA en una o dos verticales y proteger los laboratorios afectados por el sismo.", "productos": ["P-01", "P-02", "P-03", "P-04", "P-05", "P-06", "P-07"], "puntos": [{"t": "Condiciones habilitadoras vs. infraestructura", "d": "FUTURA (soñado hace >15 años) enfrentó pandemia, paro nacional y alza del acero en Fase 2, exigiendo adición de recursos propios vía OCAD–MinCiencias.", "a": "Incluir requisitos habilitadores de sostenibilidad operativa antes de aprobar nuevas obras físicas."}, {"t": "Paradoja del talento y sofisticación productiva", "d": "Caldas produce conocimiento e incuba talento, pero no lo retiene ni lo aplica para hacer crecer empresas o mejorar sectores como café y aguacate. El buen lugar en IDIC/IDC se explica más por rezago de otros departamentos que por innovación efectiva.", "a": "Priorizar indicadores de transferencia efectiva, retención de talento y sofisticación empresarial sobre conteo de grupos."}, {"t": "Recuperación de laboratorios tras el sismo", "d": "El terremoto cerró totalmente laboratorios en la Universidad Católica de Manizales (UCM) y afectó gran parte de la Universidad de Caldas. Al golpear la investigación —el corazón de Caldas en los índices —, los indicadores caerán si no se actúa.", "a": "Incorporar meta de recuperación/uso compartido de laboratorios y ajustar líneas base post-sismo."}, {"t": "FUTURA: plataforma neutra y 1–2 verticales", "d": "FUTURA debe enfocarse en máximo 1 o 2 verticales especializadas y actuar como dinamizador/articulador neutro, jamás como competidor de capacidades existentes (no duplicar biotecnología de BIOS ni IA básica de la Facultad de IA de la U. de Caldas).", "a": "Blindar el rol articulador de FUTURA y adecuar su modelo de negocio a la realidad post- sismo."}, {"t": "Agenda Común CCMPC y proyectos tractores", "d": "Identifica 5 frentes tractores: Parque FUTURA, Corredor Logístico, Agenda Común CCMPC (14 proyectos estratégicos derivados de 17 diagnósticos), Bioeconomía/Bioproductos (apalancando BIOS) y Agroindustria.", "a": "Cruzar e integrar los 14 proyectos de la Agenda Común CCMPC (insumo ofrecido por la entrevistada) en el portafolio."}, {"t": "Financiación no tradicional e ILC", "d": "Los contratos públicos ya no soportan más estampillas. Se propone activar propuestas de valor gana-gana con grandes empresas privadas (al ritmo del mercado) y vincular a la Industria Licorera de Caldas (ILC) como aliado estratégico de CTeI.", "a": "Estructurar línea de cofinanciación empresarial, mesa ILC–FUTURA y consulta técnica con el asesor financiero Duván."}], "voz": {"q": "Hoy nos damos cuenta que hay que tener unas condiciones habilitadoras antes de pensar en construir una infraestructura y construir capacidades alrededor de ella para poder ponerla en operación. No basta con decir que tenemos muchos grupos de investigación, que somos una ciudad del conocimiento o que hacemos investigación científica; tenemos que tener otras condiciones que nos permitan volverlo una realidad.", "c": "Apertura · Lección estructural del Parque FUTURA"}, "acciones": [], "t": ["futura", "ia", "financiacion", "talento", "gobernanza"], "l": ["L13", "L4", "L8"]},
    {"n": "19", "foto": "img/actores/19.jpg", "ses": "S-15", "nombre": "Martín Alejandro García Velasco", "cargo": "Profesional de apoyo de la Secretaría Técnica del CODECTI", "entidad": "Gobernación de Caldas · CODECTI", "h": "estado", "ideas": [["DECRETO 114", "Conformación y reglamento CODECTI (28 feb. 2025)"], ["7 SESIONES 4", "en 2025 y 3 en 2026 (Mínimo 4 ordinarias/año)"], ["5 HÉLICES", "Incluye Medio Ambiente y Corpocaldas en CODECTI"], ["100% OBRA", "Parque Tecnológico listo + Nodos La Dorada y Anserma"]], "sintesis": "Aporta el marco del CODECTI: Decreto 114 de 2025, su composición de quíntuple hélice y las sesiones de 2025–2026. Propone indicadores de impacto después de cada proyecto y las apuestas de la Gobernación: Parque Fase 2, nodos subregionales y Ondas.", "productos": ["P-01", "P-02", "P-03", "P-04", "P-05", "P-06", "P-07"], "puntos": [{"t": "Radiografía oficial del CODECTI: Decreto 114/2025 y 7 sesiones (2025–2026)", "d": "El CODECTI está conformado desde el 28 de febrero de 2025 mediante el Decreto 114 de 2025 (que incluye reglamento interno y exige mínimo 4 sesiones ordinarias/año). Se reunió 4 veces en 2025 y lleva 3 sesiones en 2026 (7 en total).", "a": "Cerrar el mapeo oficial del CODECTI con el Decreto 114 de 2025 y el récord verificado de 7 sesiones."}, {"t": "Composición verificada bajo el modelo de Quíntuple Hélice", "d": "Detalla los miembros actuales: Gobernador Henry Gutiérrez Ángel, Alcaldía de Manizales, MinCiencias, CRC, SUMA (Dra. Carolina Olaya), AGROSAVIA (Dr. Juan Mauricio Rojas), Corpocaldas (Dr.", "a": "Actualizar la matriz de actores del CODECTI con los delegados vigentes y la 5.ª hélice ambiental (Corpocaldas)."}, {"t": "Carácter consultivo post-2018 y Demandas Territoriales 2027–2028", "d": "Tras la reforma constitucional de regalías de 2018, el CODECTI pasó de aprobar proyectos de regalías directas a ser instancia consultiva no vinculante en convocatorias competitivas, y define cada 2 años las 10–12 Demandas Territoriales (el ejercicio 2027–2028…", "a": "Alinear el Plan de Acción Reformulado para que sirva de insumo directo en las Demandas Territoriales de enero–febrero de 2027."}, {"t": "Batería de indicadores después de cada proyecto", "d": "El CODECTI no tiene una batería propia de indicadores para evaluar proyectos finalizados (cada proyecto se mide de forma aislada).", "a": "Dotar al CODECTI del Tablero P-08 con indicadores de impacto post-proyecto y horizonte 2027–2030–2033."}, {"t": "Apuestas de la Gobernación: Parque Fase 2, Nodos La Dorada/Anserma y Ondas", "d": "Prioridades departamentales: 1) Segunda Fase y transferencia del Parque Tecnológico (obra actual 100 % ejecutada, superando la frustración de CityTech, con U. de Caldas y CCMPC como socios clave);", "a": "Incluir la Fase 2 del Parque Tecnológico, los nodos de La Dorada y Anserma y el Programa Ondas en el portafolio."}, {"t": "Superar la 'regalías-dependencia' y llevar investigación al mercado", "d": "Critica pensar que 'si no hay regalías, no hay CTeI', proponiendo cooperación multilateral e internacional.", "a": "Diversificar fuentes hacia cooperación multilateral y exigir validación comercial y de procesos en la industria."}], "voz": {"q": "De acuerdo con lo establecido en el Decreto 114 de 2025, donde se tiene establecido el reglamento interno, el CODECTI debe deliberar mínimo cuatro veces al año y de manera extraordinaria cada vez que se requiera. El año pasado [2025] nos reunimos cuatro veces y este año [2026] llevamos tres reuniones, es decir, en estos dos años siete veces.", "c": "Apertura · Marco normativo (Decreto 114 de 2025) y récord de sesiones del CODECTI"}, "acciones": [{"t": "Incorporación del Decreto 114 de 2025 y nómina oficial en P-01 y P-07", "d": "Registrar en el capítulo de gobernanza el Decreto 114 de 2025 (28 feb. 2025), las 7 sesiones de 2025–2026, los delegados vigentes de las 5 hélices y la distinción jurídica entre la Secretaría Técnica (SDEI) y los miembros votantes."}, {"t": "Entrega de la Batería de Indicadores Post-Proyecto en el Tablero P-08", "d": "Suplir el vacío reportado por la relatoría dotando a la Secretaría Técnica del CODECTI de una matriz estandarizada de seguimiento al impacto post-proyecto."}, {"t": "Insumo directo para las Demandas Territoriales 2027–2028 (enero–febrero de 2027) en P-09", "d": "Estructurar la Hoja de Ruta 2027 de modo que las líneas y proyectos del Plan Reformulado alimenten directamente la sesión del CODECTI de enero–febrero de 2027."}, {"t": "Mecanismo de pre-coordinación en el CODECTI para evitar proyectos duplicados (P-07)", "d": "Incluir en el protocolo anual del CODECTI una mesa de armonización previa a las convocatorias nacionales para unir esfuerzos interinstitucionales."}], "t": ["futura", "financiacion", "territorio", "gobernanza"], "l": ["L13", "L4"]}
  ],
  entrevistasAdicionales: [],

  steps: [
    { k: "A", t: "¿Quién responde?", s: "Caracterización de la entidad" },
    { k: "1", t: "Líneas", s: "Decisiones sobre las 14 líneas de acción" },
    { k: "2", t: "Metas", s: "Metas e indicadores con impacto territorial" },
    { k: "3", t: "Proyectos", s: "Portafolio prioritario y financiación" },
    { k: "4", t: "Gobernanza", s: "Actores ancla y funcionamiento del CODECTI" },
    { k: "5", t: "Seguimiento", s: "Indicadores, datos y rendición de cuentas" },
    { k: "✓", t: "Cierre", s: "Revisar y enviar respuesta" }
  ]
};
