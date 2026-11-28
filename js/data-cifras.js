/* =====================================================================
   CALDAS EN CIFRAS DE CTeI · Línea base (P-01) y capacidades y brechas (P-02)
   Fuente: productos del Convenio CDTER – Gobernación de Caldas.
   Versiones finales del compendio P-01 a P-05 (Informe de Avance N.º 1, corte 25-nov-2026).
   Para actualizar: cambie los valores aquí; la vista se dibuja sola.
   ===================================================================== */
window.CC_CIFRAS = {
  fuentes: {
    p01: { cod: "P-01", nombre: "Línea base de la Política Pública de CTeI y mapeo del CODECTI", version: "versión final", fecha: "noviembre de 2026" },
    p02: { cod: "P-02", nombre: "Diagnóstico de capacidades y brechas territoriales de CTeI", version: "versión final", fecha: "noviembre de 2026" }
  },

  /* ---------- La paradoja caldense: puesto nacional (1 = mejor) ---------- */
  paradoja: {
    capacidades: [
      { k: "Pilar institucional del IDIC", p: 1 },
      { k: "Investigadores por habitante", p: 2 },
      { k: "Calidad de la educación superior", p: 2 },
      { k: "Solicitudes de patentes por habitante", p: 2 }
    ],
    resultados: [
      { k: "Posición general en el IDIC (2021)", p: 7 },
      { k: "Posición en el IDC (2022)", p: 7 },
      { k: "Posición en el IDC (2026)", p: 8, nota: "último dato" },
      { k: "Eficiencia de la innovación (resultados ÷ insumos)", p: 18, nota: "razón de 0,629" }
    ],
    lectura: "Caldas está entre los primeros del país formando investigadores, acreditando universidades y patentando, pero cae al puesto 18 cuando se mide cuánto de ese conocimiento se convierte en empresas, exportaciones y productividad."
  },

  /* ---------- Estado de las 14 líneas de la Ordenanza 952 (P-01, hallazgo 1) ---------- */
  lineas: [
    { c: "L-1",  n: "Sistemas productivos ecoeficientes",            e: "parcial", d: "Censo preliminar de minería artesanal y buenas prácticas en café y plátano; no se diseñó la plataforma interoperable ni la cartografía 4.0 de suelos." },
    { c: "L-2",  n: "Bioeconomía para el desarrollo sostenible",     e: "parcial", d: "El Observatorio de Bioeconomía no se ejecutó; la genómica y los bionegocios apenas arrancan con Caldas Bio." },
    { c: "L-3",  n: "Información para la economía creativa",         e: "sin",     d: "No existe observatorio cultural ni cuenta satélite; solo estímulos artísticos sin componente de I+D+i." },
    { c: "L-4",  n: "Especialización inteligente municipal",         e: "parcial", d: "Hay marcas locales (Origen Caldas), pero no se crearon los nodos subregionales de La Dorada, Anserma y Salamina." },
    { c: "L-5",  n: "Servicios ecosistémicos",                       e: "sin",     d: "Solo esquemas convencionales de pago por servicios ambientales; sin monitoreo hidroclimático en tiempo real." },
    { c: "L-6",  n: "Gestión del riesgo y cambio climático",         e: "parcial", d: "Estaciones en la cuenca del Chinchiná; el sismo de 2026 mostró fallas de monitoreo y comunicaciones y obligó a formular SISEC 2.0." },
    { c: "L-7",  n: "Tenencia y gestión de la tierra",               e: "sin",     d: "Solo avanza el catastro multipropósito nacional en Centro Sur; sin analítica de suelos para pequeños productores." },
    { c: "L-8",  n: "Manufactura inteligente (Industria 4.0)",       e: "parcial", d: "Fábricas de Productividad y SENA atienden pymes; no se creó el Observatorio de Productividad ni el centro de manufactura avanzada." },
    { c: "L-9",  n: "Apropiación y transferencia tecnológica",       e: "avanzo",  d: "Caldas es 2.º en el país en solicitudes de patentes por habitante gracias a las oficinas de transferencia de SUMA." },
    { c: "L-10", n: "Economía circular y gestión energética",        e: "parcial", d: "Pacto firmado en 2023 e inversiones de la CHEC; faltan los fondos de reconversión y el plan de energías renovables para pymes." },
    { c: "L-11", n: "TIC para reducir brechas digitales",            e: "parcial", d: "Centros Digitales a medias: 40 % de las sedes rurales sin servicio continuo y redes sin redundancia tras el sismo." },
    { c: "L-12", n: "Modelo de salud basado en CTeI",                e: "avanzo",  d: "Liderazgo nacional de Telesalud (U. de Caldas); falta la historia clínica interoperable en las 27 ESE." },
    { c: "L-13", n: "Condiciones del entorno",                       e: "avanzo",  d: "La Asamblea aprobó en segundo debate la ordenanza que crea la Corporación FUTURA." },
    { c: "L-14", n: "Pacto por la educación STEAM",                  e: "sin",     d: "Ondas operó con intermitencias; no se firmó el Pacto Educativo STEM ni se ajustaron los PEI." }
  ],

  /* ---------- Plan de Acción vigente (Anexo 1 CINDE): 22 productos de corto plazo ---------- */
  plan: { productos: 22, vencidos: 100, cumplidos: 1, parciales: 13, sin: 8, parcialPct: 59.1, sinPct: 36.4, eficacia: 34.1 },

  /* ---------- Calificación de los empresarios TIC (mesa focal, escala 0-10) ---------- */
  notas: [
    { k: "Talento humano", v: 8.2 },
    { k: "Conectividad urbana", v: 7.0 },
    { k: "Ecosistema en general", v: 5.5 },
    { k: "Tracción real del clúster Mantix", v: 3.8 },
    { k: "Redundancia de comunicaciones", v: 2.5 },
    { k: "Acceso a capital de riesgo", v: 1.5 }
  ],
  citaEmpresarial: "Si uno toma el Plan de Acción de Caldas, le borra la palabra Caldas y le pone Quindío, Boyacá o Arauca, el texto se lee igual.",

  /* ---------- Metas oficiales (CONPES Departamental CTeI 2026-2033) ---------- */
  metas: [
    { k: "Inversión en I+D (% del PIB departamental)", base: "0,62 % (OCyT)", m27: "0,85 %", m30: "1,0 %", m33: "1,5 %" },
    { k: "Inversión en ACTI (% del PIB departamental)", base: "1,54 % (OCyT)", m27: "1,8 %", m30: "2,1 %", m33: "2,5 %" },
    { k: "Posición de Caldas en el IDIC", base: "8.º (2022)", m27: "7.º o mejor", m30: "6.º o mejor", m33: "5.º o mejor" },
    { k: "Puntaje de Caldas en el IDC", base: "6,02 · 8.º (2026)", m27: "6,25 o más", m30: "6,55 o más", m33: "6,85 o más (top 4)" },
    { k: "Pilar de innovación del IDC", base: "3,64 · 6.º (2026)", m27: "4,30 o más", m30: "5,00 o más", m33: "5,80 o más (top 2)" },
    { k: "Pilar de sostenibilidad ambiental del IDC", base: "4,52 · 23.º (2026)", m27: "5,20 o más", m30: "6,00 o más", m33: "6,80 o más (top 5)" },
    { k: "Empresas e instituciones ancladas en el Parque Tecnológico", base: "0 (2026)", m27: "26", m30: "91", m33: "127 o más" },
    { k: "Recursos para I+D+i apalancados a través del Parque Tecnológico", base: "$0 (2026)", m27: "$5.000 M", m30: "$60.000 M", m33: "$100.000 M" },
    { k: "Autosuficiencia del Parque Tecnológico", base: "0 % (2026)", m27: "40 %", m30: "85 %", m33: "100 %" }
  ],

  /* ---------- CODECTI: 19 miembros (Art. 10, Ordenanza 952) ---------- */
  codecti: {
    total: 19, asistencia: "55 % a 65 %",
    helices: [
      { h: "estado",   k: "Gobierno", n: 3, d: "Convoca, pero la Unidad de CTeI depende de contratos temporales sin continuidad." },
      { h: "academia", k: "Academia y formación", n: 5, d: "El estamento más fuerte, articulado en SUMA; formula la mayoría de proyectos de regalías." },
      { h: "academia", k: "Centros de I+D+i", n: 3, d: "Alta capacidad científica (Cenicafé, BIOS, CRECE), poco vinculada al seguimiento de la política." },
      { h: "empresa",  k: "Sector productivo", n: 4, d: "Participación intermitente; ven el consejo como un trámite lejano de regalías." },
      { h: "sociedad", k: "Sociedad civil", n: 4, d: "Baja incidencia en la priorización y poca conexión con las subregiones." }
    ],
    problemas: [
      "Sesionó casi solo para priorizar regalías; omitió las evaluaciones semestrales del Plan que exige el artículo 11.",
      "Los titulares asisten entre el 55 % y el 65 % de las veces y delegan en niveles medios.",
      "Sus recomendaciones no son vinculantes ante el CONFIS ni Hacienda.",
      "La Corporación FUTURA asumiría la secretaría técnica operativa permanente."
    ]
  },

  /* =================== P-02: CAPACIDADES Y BRECHAS =================== */
  oferta: {
    grupos: 142, corte: "agosto de 2026", fuente: "ScienTI – MinCiencias (GrupLAC, InstituLAC, CvLAC)",
    categorias: [ { k: "A1", v: 28 }, { k: "A", v: 34 }, { k: "B", v: 42 }, { k: "C", v: 38 } ],
    instituciones: [
      { k: "Universidad de Caldas", v: 54, a: 25, areas: "Agrícolas, médicas, naturales" },
      { k: "Universidad Nacional, sede Manizales", v: 48, a: 23, areas: "Ingeniería, tecnología, físicas" },
      { k: "Universidad de Manizales", v: 18, a: 7, areas: "Sociales, TIC, salud pública" },
      { k: "Universidad Autónoma de Manizales", v: 12, a: 4, areas: "Biomedicina, odontología, ingeniería" },
      { k: "Universidad Católica de Manizales", v: 7, a: 2, areas: "Bacteriología, educación, ambiente" },
      { k: "SENA Regional Caldas", v: 2, a: 0, areas: "Innovación aplicada y agro" },
      { k: "Centros autónomos (Cenicafé, BIOS, CRECE)", v: 1, a: 1, areas: "Biotecnología y supercómputo" }
    ],
    centroSur: 136
  },

  demanda: {
    empresas: 452, ventas: "$319.325 millones", empleos: 2423, fuente: "Censo del Clúster TIC Mantix, Cámara de Comercio de Manizales por Caldas (corte 1-ene-2025)",
    datos: [
      { b: "91,6 %", t: "son microempresas (414), muchas unipersonales, con poca capacidad propia de I+D" },
      { b: "42", t: "empresas (9,3 %) concentran el 80,2 % de las ventas del clúster" },
      { b: "141", t: "empresas (31,2 %) reportaron ventas en cero el último año" },
      { b: "~15", t: "empresas participan siempre en las iniciativas del clúster, según la mesa empresarial (P-01)" }
    ]
  },

  desajustes: [
    { t: "El valle de la muerte tecnológico", d: "Las universidades producen en niveles de madurez de laboratorio (TRL 1 a 4); las pymes necesitan prototipos validados y listos para el mercado (TRL 6 a 8). Nadie cubre ese tramo." },
    { t: "Sin capital de riesgo local", d: "Bogotá concentra cerca del 89 % del capital de riesgo del país y en Caldas no opera ningún fondo semilla estructurado. Solo hay subsidios y convocatorias." },
    { t: "La presión de la inteligencia artificial", d: "La IA generativa y los agentes de software empujan a reconvertir empleos de desarrollo básico y BPO. Sin adopción masiva en las pymes, Caldas pierde terreno frente a Medellín y Bogotá." }
  ],

  ejes: [
    { k: "Resiliencia territorial (post-sismo)", v: 9.1, nivel: "Crítica", c: "var(--eje-resiliencia)", d: "Laboratorios cerrados o afectados por el sismo, red de monitoreo SISEC por completar, bahareque patrimonial vulnerable y baja redundancia digital y energética." },
    { k: "Capacidad productiva", v: 8.6, nivel: "Alta", c: "var(--eje-productivo)", d: "Falla de capital semilla, «valle de la muerte» entre el laboratorio y el mercado, egresados técnicos que no se vinculan y poca internacionalización." },
    { k: "Sostenibilidad ambiental", v: 8.6, nivel: "Alta", c: "var(--eje-ambiental)", d: "Pilar ambiental del IDC en el puesto 23, negocios verdes en el 22 y sobrecosto de energía en trapiches y granjas." },
    { k: "Cohesión social y territorial", v: 8.5, nivel: "Alta", c: "var(--eje-cohesion)", d: "El 95,8 % de los grupos está en Centro-Sur, brecha de género en STEM, colegios rurales sin red y falta de protocolos interculturales." }
  ],

  /* Matriz de priorización: impacto territorial (i) y urgencia post-sismo (u), escala 0-10 */
  /* lin: líneas del P-04 con las que se relaciona cada brecha (correspondencia temática para el cruce de fuentes) */
  brechas: [
    { l: "B-04", lin: ["L-6", "L-9"], n: "Vulnerabilidad sísmica de la infraestructura científica", b: "Laboratorios cerrados o afectados por el sismo, red SISEC por completar y bahareque patrimonial vulnerable.", ini: "Resiliencia", i: 9.6, u: 9.8, s: 95.2, p: 1 },
    { l: "B-05", lin: ["L-4"], n: "Concentración de la ciencia en Centro-Sur", b: "El 95,8 % de los grupos de investigación está en Centro-Sur y solo el 4,2 % en las otras cinco subregiones.", ini: "Cohesión social", i: 9.5, u: 9.4, s: 93.4, p: 1 },
    { l: "B-02", lin: ["L-13", "L-8"], n: "Falta de capital semilla", b: "El acceso a capital de riesgo se califica con 1,5 sobre 10 y el 31,2 % de las empresas de Mantix reportó ventas en cero.", ini: "Capacidad productiva", i: 9.4, u: 8.8, s: 90.4, p: 1 },
    { l: "B-01", lin: ["L-3"], n: "Gobernanza del CODECTI", b: "Hace falta una secretaría técnica operativa permanente y comités subregionales que funcionen.", ini: "Gobernanza", i: 9.0, u: 9.2, s: 89.5, p: 1 },
    { l: "B-03", lin: ["L-9", "L-13", "L-2"], n: "El «valle de la muerte» tecnológico", b: "30 patentes universitarias sin licenciar y 5 o menos empresas con doctores vinculados.", ini: "Capacidad productiva", i: 9.2, u: 8.6, s: 88.9, p: 1 },
    { l: "B-13", lin: ["L-3"], n: "Plan de Acción sin indicadores del DNP", b: "El plan anterior no estaba amarrado al catálogo de productos del DNP ni a la regla de oro del artículo 12.", ini: "Gobernanza", i: 8.8, u: 9.0, s: 88.2, p: 1 },
    { l: "B-08", lin: ["L-14", "L-8"], n: "Desacople entre formación técnica y empleo", b: "Caldas cayó 20 puestos en vinculación laboral de egresados del SENA (puesto 28).", ini: "Capacidad productiva", i: 8.9, u: 8.5, s: 86.6, p: 1 },
    { l: "B-06", lin: ["L-5", "L-10"], n: "Rezago ambiental", b: "Puesto 23 en sostenibilidad ambiental y 22 en negocios verdes en el IDC 2026.", ini: "Sostenibilidad ambiental", i: 8.8, u: 8.4, s: 86.1, p: 1 },
    { l: "B-12", lin: ["L-11", "L-3"], n: "Redundancia digital y observatorio de CTeI", b: "La redundancia de comunicaciones se califica con 2,5 sobre 10 y no hay observatorio de CTeI.", ini: "Resiliencia", i: 8.6, u: 8.7, s: 85.9, p: 1 },
    { l: "B-14", lin: ["L-10"], n: "Sobrecosto de energía", b: "Puesto 24 en costo de la energía y poca reconversión térmica en trapiches y granjas porcícolas.", ini: "Sostenibilidad ambiental", i: 8.4, u: 8.6, s: 84.9, p: 2 },
    { l: "B-07", lin: ["L-14"], n: "Brecha de género en STEM", b: "Las mujeres lideran el 30 % de los grupos de investigación y el 14,1 % de las empresas de Mantix.", ini: "Cohesión social", i: 8.4, u: 8.2, s: 83.1, p: 2 },
    { l: "B-09", lin: ["L-11", "L-14"], n: "Brecha digital escolar rural", b: "Cerca del 40 % de las sedes rurales sin red y desconexión entre Ondas y las universidades.", ini: "Cohesión social", i: 8.5, u: 8.0, s: 82.8, p: 2 },
    { l: "B-10", lin: ["L-12", "L-11"], n: "Enfoque diferencial", b: "Faltan protocolos interculturales con comunidades emberá y afro, rehabilitación basada en comunidad y economía plateada.", ini: "Cohesión social", i: 8.2, u: 8.3, s: 82.3, p: 2 },
    { l: "B-11", lin: ["L-4"], n: "Baja internacionalización científica", b: "Solo el 4,2 % de los proyectos de CTeI tiene cofinanciación internacional.", ini: "Capacidad productiva", i: 7.8, u: 7.4, s: 77.1, p: 2 }
  ]
};
