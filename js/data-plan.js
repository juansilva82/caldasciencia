/* =====================================================================
   EL PLAN DE ACCIÓN 2026-2033 · P-04, P-05 y P-06
   Fuente: productos del Convenio de Asociación 28102026-2039 CDTER – Gobierno de Caldas (noviembre de 2026).
   P-01 a P-05: versiones finales del compendio entregado con el Informe de Avance N.º 1 (corte 25-nov-2026).
   P-04 Líneas, metas e indicadores · P-05 Portafolio de proyectos · P-06 Plan reformulado para validación del CODECTI.
   Los nombres, cargos y citas de los entrevistados se publican con su autorización (P-06, cap. 2).
   ===================================================================== */
window.CC_PLAN = {
  fuentes: {
    p04: "P-04 · Líneas estratégicas, metas e indicadores del Plan de Acción de CTeI (versión final, noviembre de 2026)",
    p05: "P-05 · Portafolio de proyectos e iniciativas prioritarias de CTeI (versión final, noviembre de 2026)",
    p06: "P-06 · Plan de Acción de CTeI reformulado para validación del CODECTI (noviembre de 2026)"
  },
  estado: "Para validación del CODECTI · la sesión está por programar con la Secretaría Técnica",

  misiones: {
    ME1: { t: "Caldas biointeligente y sustentable", c: "#17839f" },
    ME2: { t: "Nuevo modelo productivo, circular y equitativo", c: "#c8892e" },
    ME3: { t: "Caldas educada, saludable, científica e innovadora", c: "#41b6e0" }
  },

  cortes: [
    { a: 2027, t: "Alistamiento", d: "Cierre del Plan de Desarrollo «Caldas 2024-2027»: normas, líneas base certificadas y primeros pilotos (vouchers, telesalud rural, Open Lab)." },
    { a: 2030, t: "Aceleración", d: "Corte del nuevo Plan Nacional de Desarrollo y del CONPES 4069: cobertura en las 6 subregiones y escalamiento de las empresas de base tecnológica." },
    { a: 2033, t: "Consolidación", d: "Cierre decenal de la Ordenanza 952: Caldas entre los cinco primeros departamentos del IDIC." }
  ],

  /* ---------- P-04 (versión final v1.0): las 14 líneas reformuladas en 3 misiones (6 + 4 + 4) ----------
     ind: [nivel (P producto KPT · R resultado), indicador, línea base, meta 2027, meta 2030, meta 2033, estado de la línea base]
     estado: "cert" a certificar con la fuente oficial · "propia" fuente propia del Plan · "lev" por levantar */
  lineas: [
    { c: "L-1", m: "ME1", n: "Sistemas productivos ecoeficientes en agro, manufactura y servicios",
      o: "Llevar tecnología directamente a las fincas y asociaciones campesinas: vouchers agro-tech, biofábricas veredales y un sistema de compras públicas locales anticipadas que conecte la producción con el PAE y los hospitales.",
      ind: [
        ["P", "Unidades productivas y asociaciones agropecuarias tecnificadas mediante extensionismo tecnológico e innovación", "120 (2022-23)", "350 y 50 asociaciones", "750", "1.200", "cert"],
        ["R", "Incremento promedio del rendimiento por hectárea en unidades asistidas", "0 % (2023)", "+8,5 %", "+16 %", "+25 %", "cert"]],
      r: "Sec. de Agricultura, Comité de Cafeteros, SENA", a: "Gobernación (Agricultura)", f: "SGR CTeI · Fondo Francisco José de Caldas · Obras por Impuestos · gremios", rep: "Semestral" },
    { c: "L-2", m: "ME1", n: "Bioeconomía para el desarrollo sostenible",
      o: "Crear el Centro de Biointeligencia y una red de tres biorrefinerías piloto que conviertan los residuos del café y de otras cadenas en bioproductos certificados, con acompañamiento del INVIMA y el ICA.",
      ind: [
        ["P", "Proyectos de I+D implementados en biotecnología y bioeconomía (acumulado)", "8 (2023)", "15", "28", "42", "cert"],
        ["R", "Tasa de aprovechamiento y valorización de biomasa agroindustrial en cadenas priorizadas", "12,4 % (2022)", "18 %", "28 %", "40 %", "cert"]],
      r: "U. de Caldas, BIOS, SDEI", a: "Gobernación (SDEI)", f: "SGR CTeI · banca multilateral y fondos climáticos · Licorera y Comité de Cafeteros", rep: "Semestral" },
    { c: "L-3", m: "ME1", n: "Gestión de información para la economía creativa y del conocimiento",
      o: "Montar un observatorio departamental de datos de CTeI que mida capacidades y transferencia (TRL, BRL y CRL) con datos abiertos, y una red caldense de investigación-creación e industrias culturales.",
      ind: [
        ["P", "Observatorios, sistemas de información y estrategias de investigación-creación implementados", "0 (2026)", "1 observatorio y 6 proyectos", "1 observatorio y 15 proyectos", "Ecosistema de datos y 25 proyectos", "propia"],
        ["R", "Indicadores del Plan con reporte verificado en el observatorio", "0 % (2026)", "85 %", "95 %", "100 %", "propia"]],
      r: "SDEI (Unidad de CTeI), U. Católica Luis Amigó", a: "Gobernación (SDEI)", f: "Recursos propios departamentales · Fondo Francisco José de Caldas · cooperación europea en cultura", rep: "Anual" },
    { c: "L-4", m: "ME1", n: "Plataformas para la especialización inteligente municipal y subregional",
      o: "Descentralizar la CTeI con cinco nodos subregionales (La Dorada, Riosucio, Anserma, Pensilvania y Salamina) y una oficina departamental de diplomacia científica para atraer cooperación internacional.",
      ind: [
        ["P", "Subregiones con nodo activo de especialización inteligente y cooperación internacional captada al año", "1 · $1.200 M (2022)", "3 · $4.500 M", "5 · $12.000 M", "6 · $25.000 M", "cert"],
        ["R", "Municipios con al menos un proyecto de CTeI en ejecución", "18,5 % (2022)", "55,6 %", "85,2 %", "100 %", "cert"]],
      r: "SDEI, oficinas de relaciones internacionales de SUMA, alcaldías", a: "Gobernación (SDEI)", f: "SGR Inversión Regional · Obras por Impuestos · Horizonte Europa · KOICA y APC", rep: "Anual" },
    { c: "L-5", m: "ME1", n: "Desarrollo y conservación de servicios ecosistémicos",
      o: "Desplegar SISEC 2.0 con 60 estaciones IoT en 12 cuencas, un Centro de Tecnologías del Agua y una alianza público-privada con Aguas de Manizales y Empocaldas: el agua es la gran ventaja comparativa de Caldas.",
      ind: [
        ["P", "Cuencas con estudios y sistemas tecnológicos de monitoreo hídrico y ecosistémico", "5 (2022-25)", "12", "22", "32", "cert"],
        ["R", "Microcuencas abastecedoras prioritarias con monitoreo continuo en tiempo real", "15 % (2022-25)", "30 %", "55 %", "80 %", "cert"]],
      r: "Corpocaldas, CDT Investiga UAM, UNAL (IDEA)", a: "Gobernación (Medio Ambiente)", f: "Fondos climáticos y banca multilateral · SGR CTeI · Decreto 1414 · pago por servicios ambientales", rep: "Anual" },
    { c: "L-6", m: "ME1", n: "Gestión del riesgo, adaptación al cambio climático y resiliencia sísmica",
      o: "Gemelos digitales geotécnicos, vigilancia del volcán con inteligencia artificial y tecnologías sismorresistentes en guadua y bahareque para el Paisaje Cultural Cafetero.",
      ind: [
        ["P", "Sistemas tecnológicos de monitoreo multiamenaza y gestión del riesgo implementados", "4 (2022-25)", "10 y 150 estructuras", "18 y 400 estructuras", "27 municipios conectados", "cert"],
        ["R", "Tiempo promedio de alerta temprana ante sismo, volcán o remoción en masa", "45 min (2022)", "< 15 min", "< 5 min", "< 1 min", "cert"]],
      r: "UDEGERD, UNAL Manizales, U. de Caldas (Geología e IA)", a: "Gobernación (UDEGERD)", f: "SGR · canal extraordinario del Decreto 1414 · Fondo Francisco José de Caldas · JICA y AECID", rep: "Semestral" },
    { c: "L-7", m: "ME2", n: "Tenencia, ordenamiento y gestión integral de la tierra",
      o: "Una plataforma departamental de catastro multipropósito, mapeo de suelos con inteligencia artificial y zonificación productiva digital para que los 27 municipios decidan con información.",
      ind: [
        ["P", "Municipios con herramientas de catastro multipropósito y analítica de suelos", "2 (2026)", "8", "18", "27", "cert"],
        ["R", "Área rural agropecuaria con clasificación digital de suelos y riesgo actualizada", "14 % (2023)", "35 %", "70 %", "100 %", "cert"]],
      r: "Sec. de Planeación, IGAC, U. de Caldas", a: "Gobernación (Planeación)", f: "SGR CTeI · catastro multipropósito · cooperación", rep: "Anual" },
    { c: "L-8", m: "ME2", n: "Manufactura inteligente caldense (Industria 4.0 e IA aplicada)",
      o: "Un hub de inteligencia artificial aplicada (Facultad de IA de la U. de Caldas, BIOS y Mantix), 150 vouchers de transformación digital para pymes en NeuroCity y retos de innovación en los municipios.",
      ind: [
        ["P", "Empresas con soluciones de manufactura inteligente, software avanzado e IA", "15 (2022-23)", "45", "110", "190", "cert"],
        ["R", "Pymes con nivel alto de digitalización e innovación", "14,2 % (2022)", "25 %", "42 %", "60 %", "cert"]],
      r: "Cámara de Comercio de Manizales por Caldas (NeuroCity), Clúster Mantix, Facultad de IA U. de Caldas", a: "Gobernación (SDEI)", f: "Beneficios tributarios CNBT · Decreto 1414 · MinTIC · Bancóldex, iNNpulsa y SENA", rep: "Anual" },
    { c: "L-9", m: "ME2", n: "Apropiación, adopción y transferencia tecnológica para la sofisticación productiva",
      o: "Un consorcio de laboratorios compartidos y acreditados (Open Lab Caldas), una ventanilla única de beneficios tributarios y alianzas público-privadas para llevar tecnologías a TRL 8 y 9.",
      ind: [
        ["P", "Laboratorios acreditados en red compartida", "5 (2022)", "12 y 15 tecnologías transferidas", "22 y 35 tecnologías", "32 y 60 tecnologías", "cert"],
        ["R", "Ensayos certificados y servicios tecnológicos prestados a empresas (al año)", "450 (2022)", "1.200", "2.800", "5.000", "cert"]],
      r: "Red Open Lab de SUMA (U. de Caldas, UNAL, UAM, UCM)", a: "Gobernación (SDEI)", f: "Recursos propios departamentales · CNBT · Decreto 1414 · Fondo Francisco José de Caldas · exención de IVA", rep: "Anual" },
    { c: "L-10", m: "ME2", n: "Pactos por la economía circular y la gestión energética sostenible",
      o: "Comunidades energéticas rurales, cogeneración con biomasa agroindustrial y pactos de simbiosis circular en trapiches paneleros y granjas porcícolas, con los incentivos de la Ley 1715.",
      ind: [
        ["P", "Tecnologías y pactos de economía circular y energías limpias validados y operando", "3 (2022)", "8", "16", "25", "cert"],
        ["R", "Capacidad instalada de generación distribuida limpia en microrredes y pilotos", "1,2 MW (2023)", "3,5 MW", "8 MW", "15 MW", "cert"]],
      r: "UNAL Manizales, CHEC Grupo EPM, CDTER", a: "Gobernación (Medio Ambiente)", f: "Beneficios tributarios CNBT · SGR CTeI · fondos climáticos · Bancóldex verde", rep: "Anual" },
    { c: "L-11", m: "ME3", n: "Gestión, acceso y uso de tecnologías para reducir brechas digitales",
      o: "Conectividad escolar rural resiliente, un banco departamental de ciencia ciudadana y una estrategia de apropiación social del conocimiento con cartillas, juegos y periodismo científico en los 27 municipios.",
      ind: [
        ["P", "Estrategias de apropiación social del conocimiento, inclusión digital y ciencia ciudadana", "6 (2022)", "18", "40", "70", "cert"],
        ["R", "Personas que participan en procesos de apropiación social, cultura científica e inclusión digital", "12.000 (2022)", "35.000", "80.000", "150.000", "cert"]],
      r: "Gobernación (Unidad TIC y Cultura), UAM, U. de Caldas", a: "Gobernación (Unidad TIC)", f: "MinTIC y FUTIC · Obras por Impuestos en municipios ZOMAC · Decreto 1414 · SGR", rep: "Anual" },
    { c: "L-12", m: "ME3", n: "Hacia un modelo de salud basado en CTeI",
      o: "Telemedicina e inteligencia artificial para los hospitales públicos, dos centros de simulación clínica (Manizales y La Dorada) y una red departamental de salud mental comunitaria.",
      ind: [
        ["P", "Hospitales con telemedicina e IA, centros de simulación y municipios con rehabilitación basada en comunidad", "4 proyectos (2022)", "12 hospitales y 15 municipios", "22 hospitales y 27 municipios", "Red pública 100 % interoperable", "cert"],
        ["R", "Pacientes rurales atendidos en su municipio mediante telemedicina y RBC", "2.400 (2022)", "15.000", "45.000", "90.000", "cert"]],
      r: "Dirección Territorial de Salud, Facultad de Ciencias para la Salud U. de Caldas, UAM", a: "Gobernación (Dirección Territorial de Salud)", f: "SGR CTeI · Decreto 1414 · cofinanciación 50/50 Gobernación-universidad", rep: "Semestral" },
    { c: "L-13", m: "ME3", n: "Condiciones del entorno para la transformación social y productiva",
      o: "Poner a operar la infraestructura departamental de CTeI como plataforma neutra, con retos tecnológicos en vivo, una aceleradora de spin-offs y un fondo de capital semilla.",
      ind: [
        ["P", "Empresas ancladas en el Parque Tecnológico y spin-offs o empresas de base tecnológica formalizadas", "0 empresas y 6 spin-offs (2022)", "26 y 16", "91 y 36", "127 y 60", "propia"],
        ["R", "Facturación anual de las empresas de base tecnológica apoyadas", "$1.850 M (2023)", "$6.500 M", "$22.000 M", "$50.000 M", "cert"]],
      r: "SDEI, Comité SUMA, Manizales Más", a: "Gobernación (SDEI)", f: "Recursos propios departamentales · capital semilla · Fondo Francisco José de Caldas", rep: "Semestral" },
    { c: "L-14", m: "ME3", n: "Pacto por una educación para la transformación social y productiva",
      o: "De 30 a 100 aulas STEAM+ rurales, el programa Ondas ampliado, inteligencia artificial para la formación docente, escuelas de familia y doctores y jóvenes investigadores en las empresas de Caldas.",
      ind: [
        ["P", "Doctores y magísteres apoyados (acumulado) y estudiantes en aulas STEAM+ y Ondas", "45 · 3.500 estudiantes (2022)", "90 · 4.500 en 30 aulas", "180 · 9.000 en 65 aulas", "300 · 15.000 en 100 aulas", "cert"],
        ["R", "Doctores y jóvenes investigadores apoyados con SGR vinculados a empresas o IES de Caldas", "48 % (2022)", "65 %", "80 %", "90 %", "cert"]],
      r: "Sec. de Educación, universidades de SUMA, SENA, Fundación Luker", a: "Gobernación (Educación)", f: "SGR CTeI (Ondas y talento) · becas del Fondo Francisco José de Caldas · Obras por Impuestos · Erasmus+", rep: "Semestral" }
  ],

  /* ---------- P-04, tabla 5.1: los 9 macro-indicadores departamentales (CONPES 2026-2033) ---------- */
  macro: [
    ["Inversión en I+D (% del PIB departamental)", "0,62 % (OCyT)", "0,85 %", "1,0 %", "1,5 %"],
    ["Inversión en ACTI (% del PIB departamental)", "1,54 % (OCyT)", "1,8 %", "2,1 %", "2,5 %"],
    ["Posición de Caldas en el IDIC", "8.º (2022)", "7.º o mejor", "6.º o mejor", "5.º o mejor"],
    ["Puntaje de Caldas en el IDC", "6,02 · 8.º (2026)", "6,25 o más", "6,55 o más", "6,85 o más (top 4)"],
    ["Pilar de innovación del IDC", "3,64 · 6.º (2026)", "4,30 o más", "5,00 o más", "5,80 o más (top 2)"],
    ["Pilar de sostenibilidad ambiental del IDC", "4,52 · 23.º (2026)", "5,20 o más", "6,00 o más", "6,80 o más (top 5)"],
    ["Empresas e instituciones ancladas en el Parque Tecnológico", "0 (2026)", "26", "91", "127 o más"],
    ["Recursos para I+D+i apalancados a través del Parque Tecnológico (acumulado)", "$0 (2026)", "$5.000 M", "$60.000 M", "$100.000 M"],
    ["Autosuficiencia operativa y financiera del Parque Tecnológico", "0 % (2026)", "40 %", "85 %", "100 %"]
  ],

  /* ---------- P-05: 9 iniciativas prioritarias (costos en millones de pesos) ---------- */
  iniciativas: [
    { c: "M1-01", m: "ME1", n: "Biointeligencia y Open Lab Caldas", d: "Centro de Biointeligencia, red de biorrefinerías piloto y consorcio de laboratorios compartidos acreditados.",
      costo: 14500, dur: "36 meses · 2027-2029", trl: [3, 8], l: ["L-2", "L-9"],
      lider: "Universidad de Caldas (Ciencias Exactas y Naturales) y BIOS",
      fu: [["sgr", 9000], ["nacion", 3500], ["contra", 2000]],
      ent: ["12 laboratorios rehabilitados y acreditados", "3 biorrefinerías piloto", "15 bioproductos a TRL 7", "25 jóvenes investigadores y 8 doctores"],
      terr: "Nodo central Manizales–Villamaría y biorrefinerías en Chinchiná, Anserma y La Dorada",
      vida: "Hoy la cáscara, la pulpa y el mucílago se botan o contaminan las quebradas, y las muestras de un emprendedor viajan a Bogotá o Medellín. Los laboratorios se rehabilitan y se abren en red, y tres pequeñas fábricas piloto convierten esos desechos en abonos y productos naturales certificados.",
      q: ["Con el reciente terremoto perdimos muchísimas capacidades de investigación que eran nuestro corazón.", "María Alejandra Cuervo Cardona · Gobernación de Caldas"] },
    { c: "M1-02", m: "ME1", n: "SISEC 2.0 y tecnologías del agua", d: "Red telemétrica, inteligencia artificial hídrica y purificación avanzada.",
      costo: 8200, dur: "24 a 30 meses · 2027-2029", trl: [4, 8], l: ["L-5", "L-6"],
      lider: "Corpocaldas, UAM (CDT Investiga) y UNAL Manizales (IDEA)",
      fu: [["reco", 5500], ["cnbt", 1700], ["nacion", 1000]],
      ent: ["60 estaciones telemétricas en 12 cuencas", "15 sistemas de potabilización a TRL 8", "24 acueductos comunitarios fortalecidos"],
      terr: "12 municipios de las 6 subregiones, de Manizales a Samaná",
      vida: "Cuando hay un sismo o un aguacero, las quebradas se represan o se enlodan y dejan sin agua a miles de familias. Sesenta sensores avisan por celular si sube el caudal o si el agua viene contaminada, y filtros desarrollados en Caldas potabilizan el agua de los acueductos veredales.",
      q: ["Caldas tiene una ventaja comparativa única que no tiene cualquier otro territorio y es el agua.", "Kenny Mauricio Gómez · Universidad Autónoma de Manizales"] },
    { c: "M1-03", m: "ME1", n: "Ingeniería de montaña y patrimonio resiliente", d: "Tecnologías sismorresistentes, estabilización de taludes y vulcanografía con IA.",
      costo: 9800, dur: "36 meses · 2027-2029", trl: [4, 8], l: ["L-6", "L-7"],
      lider: "UNAL Manizales (Ingeniería y Arquitectura, IDEA) y U. de Caldas (Geología y Facultad de IA)",
      fu: [["reco", 6000], ["nacion", 2500], ["contra", 1300]],
      ent: ["10 mapas municipales de microzonificación", "1 sistema de IA vulcanológica y geotécnica", "150 edificaciones intervenidas", "300 maestros de obra certificados"],
      terr: "Norte, Centro Sur, Alto Occidente y vías de ladera del Alto Oriente",
      vida: "Vivimos entre montañas, fallas y a los pies del volcán. El proyecto vigila el volcán y las laderas con inteligencia artificial, actualiza los mapas de riesgo y enseña a los maestros de obra a reforzar las casas de bahareque con guadua.",
      q: ["Estamos utilizando la inteligencia artificial para potenciar otras líneas estratégicas del territorio como la salud, el estudio de suelos y la vulcanografía.", "Alejandro Múnera · Universidad de Caldas"] },
    { c: "M2-01", m: "ME2", n: "Infraestructura CTeI y nodos subregionales", d: "Operación del Parque Tecnológico, retos tecnológicos con empresas y nodos subregionales.",
      costo: 26393, dur: "2026-2032", trl: [4, 9], l: ["L-3", "L-13"],
      lider: "Gobernación de Caldas (SDEI, Secretaría Técnica del CODECTI) con el Parque Tecnológico FUTURA y las IES de SUMA",
      fu: [["registro", 14393], ["sgr", 10000], ["contra", 2000]],
      ent: ["Infraestructura CTeI operando", "Observatorio de datos en línea", "24 retos empresariales al año", "5 nodos subregionales activos"],
      terr: "Nodo central en Villamaría y nodos en La Dorada, Riosucio, Anserma, Pensilvania y Salamina",
      vida: "Un edificio vacío no genera empleo. La infraestructura de CTeI funciona como casa común de universidades y empresas, abre retos semanales donde los jóvenes resuelven problemas de las empresas y lleva sedes a cinco subregiones.",
      q: ["Nosotros vemos a FUTURA como un dinamizador, un articulador y una plataforma neutra, jamás como un competidor de las capacidades que ya existen afuera en el ecosistema.", "María Alejandra Cuervo Cardona · Gobernación de Caldas"] },
    { c: "M2-02", m: "ME2", n: "Caldas Productivo 4.0", d: "Hub de inteligencia artificial aplicada, NeuroCity, vouchers de innovación y clúster Mantix.",
      costo: 6500, dur: "24 a 36 meses · 2027-2029", trl: [5, 9], l: ["L-4", "L-8"],
      lider: "Cámara de Comercio de Manizales por Caldas (NeuroCity, Clúster TIC Mantix) y Facultad de IA de la U. de Caldas",
      fu: [["nacion", 2500], ["cnbt", 2000], ["reco", 1000], ["contra", 1000]],
      ent: ["150 mipymes digitalizadas con vouchers", "30 soluciones de IA en empresas", "12 retos de innovación abierta en municipios"],
      terr: "Los 27 municipios, con brigadas móviles de las cámaras de comercio",
      vida: "Para un comerciante o cafetero de un municipio, la tecnología suena lejana y costosa, y después del terremoto lo urgente es vender. El proyecto entrega bonos a 150 pequeñas empresas para modernizar ventas e inventarios y conecta a los jóvenes de la Facultad de IA con las empresas.",
      q: ["Cuando un empresario accede a los servicios y encuentra una forma ágil apoyada en tecnología, pierde el miedo a formalizarse e innovar.", "Asesor de Transformación Empresarial · Cámara de Comercio de Manizales por Caldas"] },
    { c: "M2-03", m: "ME2", n: "Simbiosis agroindustrial y compras públicas", d: "Economía circular en café, plátano, yuca, papa y frutales, corredor logístico y compras públicas locales.",
      costo: 7400, dur: "36 meses · 2027-2029", trl: [5, 9], l: ["L-1", "L-10"],
      lider: "Secretaría de Agricultura, Comité Departamental de Cafeteros, UAM y U. Católica Luis Amigó",
      fu: [["nacion", 3000], ["sgr", 2500], ["reco", 1000], ["cnbt", 900]],
      ent: ["350 unidades productivas y 50 asociaciones tecnificadas", "30 biofábricas en las 6 subregiones", "Compras públicas abasteciendo al PAE y hospitales"],
      terr: "6 subregiones, con énfasis en Bajo y Alto Occidente, Norte y Alto Oriente",
      vida: "Los campesinos están cansados de encuestas que no dejan nada. El proyecto lleva secadores solares, plantas de bioabonos y empaques a las veredas, organiza el acopio y conecta a las asociaciones con lo que la Gobernación y las alcaldías ya compran para colegios y hospitales.",
      q: ["La gente del campo participa, va a los espacios y conversa, pero está cansada y sobresaturada de diagnósticos sin soluciones.", "Victoria Salazar Gil · Universidad Autónoma de Manizales"] },
    { c: "M3-01", m: "ME3", n: "Telemedicina, simulación clínica y salud mental", d: "Telemedicina departamental, centros de simulación clínica en Manizales y La Dorada y salud mental comunitaria.",
      costo: 7800, dur: "24 a 36 meses · 2027-2029", trl: [5, 9], l: ["L-12"],
      lider: "U. de Caldas (Ciencias para la Salud), Dirección Territorial de Salud y UAM (Paz y Competitividad)",
      fu: [["sgr", 3000], ["reco", 2500], ["contra", 2300]],
      ent: ["2 centros de simulación clínica", "12 hospitales con telemedicina e IA", "Redes de salud mental comunitaria en 27 municipios"],
      terr: "Polos de simulación en Manizales y La Dorada conectados con hospitales de los 27 municipios",
      vida: "Una cita con un especialista o un diagnóstico de cáncer puede tardar meses en las veredas. El proyecto forma médicos en simuladores, conecta los hospitales de los pueblos con especialistas e inteligencia artificial y crea redes comunitarias de salud mental.",
      q: ["La tecnología al servicio de la salud ha cambiado muchísimo y no nos podemos quedar atrás.", "Carlos Alberto Villegas Isaza · Universidad de Caldas"] },
    { c: "M3-02", m: "ME3", n: "Aulas STEAM+ y Ondas", d: "Aulas STEAM+ y laboratorios maker rurales, programa Ondas, IA para la formación docente y escuelas de familia.",
      costo: 8600, dur: "36 meses · 2027-2029", trl: null, l: ["L-11", "L-14"],
      lider: "Secretaría de Educación, Universidad de Manizales, UAM (Ondas y semilleros) y U. de Caldas",
      fu: [["sgr", 5000], ["nacion", 2600], ["reco", 1000]],
      ent: ["30 aulas STEAM+ a 2027 (100 a 2033)", "4.500 estudiantes en semilleros Ondas", "1.200 docentes formados", "60 escuelas de familia"],
      terr: "6 subregiones, con prioridad en colegios rurales de Pensilvania, Samaná, Riosucio, Supía, Anserma, Salamina, Aguadas y La Dorada",
      vida: "La ciencia no puede ser un privilegio de las universidades de Manizales. El proyecto lleva laboratorios de robótica, programación e impresión 3D y el programa Ondas a los colegios de las veredas, forma a los docentes y acompaña a las familias.",
      q: ["Un indicador que nunca se debe perder es la formación continua en ciencia, tecnología e innovación en toda la cadena vocacional.", "Juana María Toro Galvis · Universidad Autónoma de Manizales"] },
    { c: "M3-03", m: "ME3", n: "Talento en la industria y spin-offs", d: "Jóvenes investigadores, doctores en la industria, fondo de pruebas de concepto y aceleradora de spin-offs.",
      costo: 11200, dur: "48 meses · 2027-2030", trl: [4, 9], l: ["L-9", "L-13", "L-14"],
      lider: "Sistema Universitario de Manizales (OTRI y unidades de emprendimiento) con Manizales Más",
      fu: [["sgr", 4000], ["nacion", 4000], ["cnbt", 2200], ["reco", 1000]],
      ent: ["150 jóvenes investigadores y 45 doctores en empresas", "30 tecnologías escaladas a TRL 8-9", "5 alianzas público-privadas"],
      terr: "Incubación en la red de infraestructura CTeI y pasantías en empresas de las 6 subregiones",
      vida: "Caldas forma doctores e ingenieros brillantes que se van porque aquí no los contratan, y muchos inventos se quedan guardados. El proyecto paga parte del sueldo inicial para que las empresas los contraten y financia que los prototipos lleguen al mercado.",
      q: ["Que no se queden solo en patentes colgadas en la pared o en diseños teóricos, sino que se conviertan en productos que se vendan en el mercado.", "Paola Alzate · Universidad Católica Luis Amigó"] }
  ],
  fuentesFin: {
    sgr: ["SGR · Asignación para la CTeI", "#12294a"],
    reco: ["SGR · Reconstrucción (Decreto 1414)", "#b8432f"],
    registro: ["Impuesto de Registro (infraestructura CTeI)", "#17839f"],
    nacion: ["Nación y cooperación internacional", "#41b6e0"],
    cnbt: ["Empresas y beneficios tributarios (CNBT)", "#c8892e"],
    contra: ["Contrapartidas de IES, Gobernación y municipios", "#8dc63f"]
  },
  faltan: [],


  /* ---------- P-03: cómo se financia ---------- */
  financiacion: {
    fuente: "P-03 · Mapa de instrumentos y fuentes de financiación de CTeI (versión final, noviembre de 2026)",
    lectura: "El problema de la CTeI en Caldas no es solo cuánta plata hay, sino la «trampa de la absorción»: en 2019 el departamento obtuvo apenas 3 de los 235 proyectos de CTeI aprobados en el país con regalías, y hasta el 40 % de las postulaciones cae en la revisión documental.",
    claves: [
      ["3 de 235", "proyectos de CTeI del SGR aprobados a Caldas en 2019"],
      ["40 %", "de las postulaciones rechazadas en la fase documental del SIGP"],
      ["46,7 %", "giro efectivo promedio histórico de las regalías departamentales"],
      ["12 + 12", "demandas territoriales radicadas en los bienios 2023-2024 y 2025-2026"]
    ],
    causas: [["38 %", "fallas en las dos cotizaciones de bienes de más de 50 SMMLV"], ["24 %", "cadena de valor MGA desarticulada"], ["20 %", "cartas de contrapartida sin firma del representante legal"], ["18 %", "vigencias vencidas o planes de apropiación social débiles"]],
    rubrica: "Toda iniciativa que aspire a regalías o al Fondo Francisco José de Caldas se audita antes contra los 7 criterios del procedimiento M801PR02 de MinCiencias (umbral de 70 sobre 100 puntos).",
    instrumentos: 15,
    pilares: [
      ["Recursos programados", "Caja segura", "Impuesto de Registro para la infraestructura departamental de CTeI ($14.393 M entre 2026 y 2032), presupuesto de la Unidad de CTeI y Fondo Departamental de Cofinanciación."],
      ["Fuentes por gestionar", "Competitivas", "Asignación para la CTeI e Inversión Regional del SGR, canal post-sismo del Decreto 1414 (30 % de saldos), Fondo Francisco José de Caldas, MinTIC, Fondo Emprender, iNNpulsa y Bancóldex."],
      ["Palancas fiscales", "Potenciales", "Beneficios tributarios del CNBT (descuento del 30 % y crédito fiscal del 50 %), exención de IVA y Obras por Impuestos en los 9 municipios ZOMAC."],
      ["Cooperación y privados", "Potenciales", "Horizonte Europa y Erasmus+, BID, CAF, fondos climáticos, JICA, KOICA y AECID, y coinversión de empresas ancla como la CHEC, la Licorera y el Comité de Cafeteros."]
    ],
    zomac: "Anserma, Belalcázar, Marulanda, Norcasia, Palestina, Pensilvania, Riosucio, Risaralda y Samaná",
    semilla: { total: 12500, periodo: "escala objetivo del fondo regional", aportes: [["Aporte público (InfiCaldas y aliados)", 5000], ["Aporte privado (ángeles y fondos de capital)", 7500]],
      ticket: "Arranca con una bolsa de $800 a $1.000 millones al año y tickets de $50 a $100 millones por startup; en escalamiento, tickets de $100 a $500 millones. La estructuración jurídica se haría en 2027 y la primera cohorte de inversión, en 2028." }
  },

  /* ---------- P-06: la voz del ecosistema ---------- */
  escucha: { lideres: 14, entrevistas: 11, segmentos: 341, dimensiones: 12, propuestas: 36 },
  consensos: [
    ["Mucha producción académica, poco impacto económico", 11, "Las metas de publicaciones se complementan con indicadores de absorción en planta, escalamiento TRL y retención de talento (L-9, L-14)."],
    ["Descentralizar hacia los 26 municipios", 10, "Meta de 6 subregiones con nodo o programa activo a 2033 y retos territoriales con presupuesto de prototipado (L-4, L-13)."],
    ["Continuidad más allá del gobierno de turno", 9, "Metas fechadas 2027-2030-2033 adoptadas por el CODECTI y rendición anual ante la Asamblea."]
  ],
  disensos: [
    ["Inteligencia artificial: ¿apuesta propia o herramienta aplicada?", "Se trata como tecnología habilitadora transversal en salud, suelos, riesgo y educación, apoyada en la Facultad de IA y BIOS."],
    ["Relación financiera entre el Estado y la universidad pública", "Cofinanciación paritaria y remuneración de los estudios técnicos especializados."],
    ["El papel de la Industria Licorera de Caldas", "Explorar su vinculación como aportante de innovación sin desatender su cofinanciación en salud mental."],
    ["¿14 líneas abiertas o 2 a 3 focos?", "Se mantienen las 14 líneas por mandato de la Ordenanza, pero la inversión tractora se concentra en pocos proyectos emblemáticos."]
  ],
  /* [n.º, propuesta, autor (entrevista), líneas, esfuerzo, impacto] */
  propuestas: [
    [1, "Alinear la extensión universitaria con las convocatorias de MinCiencias", "J. D. Gallego (T-01)", ["L-13", "L-9"], 35, 78],
    [2, "IA aplicada a salud predictiva y detección temprana", "A. Múnera (T-01)", ["L-12", "L-8"], 60, 92],
    [3, "IA para análisis de suelos y monitoreo volcánico y sísmico", "A. Múnera (T-01)", ["L-7", "L-6"], 58, 90],
    [4, "Puente de inserción de estudiantes investigadores en empresas", "A. Múnera (T-01)", ["L-14", "L-9"], 42, 88],
    [5, "Ventanilla de retos territoriales en la Facultad de IA", "A. Múnera (T-01)", ["L-9", "L-8"], 45, 85],
    [6, "Trámites digitales y CRM propio para reducir fricciones", "Asesor CCMPC (T-02)", ["L-11", "L-8"], 40, 80],
    [7, "Grupos de investigación conectados con NeuroCity", "Asesor CCMPC (T-02)", ["L-9", "L-3"], 38, 82],
    [8, "Ruta gratuita de financiación empresarial después del sismo", "Asesor CCMPC (T-02)", ["L-13", "L-1"], 30, 89],
    [9, "Centros de simulación clínica de alta fidelidad", "C. A. Villegas (T-03)", ["L-12", "L-14"], 65, 91],
    [10, "Educación médica subregional con cofinanciación 50/50", "C. A. Villegas (T-03)", ["L-14", "L-4"], 62, 93],
    [11, "Red de telesalud, cirugía robótica y atención remota", "C. A. Villegas (T-03)", ["L-12", "L-11"], 78, 90],
    [12, "Fondo de cofinanciación público-privada en salud", "C. A. Villegas (T-03)", ["L-12", "L-13"], 45, 84],
    [13, "Convenios remunerados Gobernación-universidad pública", "E. C. Ruiz (T-04)", ["L-13", "L-5"], 35, 94],
    [14, "Ciencias Exactas en biodiversidad, energías y amenazas", "E. C. Ruiz (T-04)", ["L-5", "L-6", "L-10"], 48, 89],
    [15, "Indicadores de escalamiento TRL hacia plantas productivas", "J. Arboleda (T-05)", ["L-9", "L-1"], 44, 87],
    [16, "Gobernanza que una investigadores, beneficios tributarios y empresa", "J. Arboleda (T-05)", ["L-13", "L-9"], 46, 85],
    [17, "Blindar la cadena vocacional: de Ondas a doctorado", "J. M. Toro (T-06)", ["L-14"], 52, 95],
    [18, "Escalar los beneficios tributarios siguiendo el caso UAM-CHEC", "J. M. Toro (T-06)", ["L-9", "L-13"], 40, 93],
    [19, "Visitas técnicas para desmontar sesgos empresa-universidad", "D. F. Ordoñez (T-06)", ["L-9"], 32, 81],
    [20, "Foco en tres apuestas: agroindustria con IA, agua e ingeniería de montaña", "K. Gómez (T-06)", ["L-1", "L-5", "L-6"], 55, 98],
    [21, "Estado socio: joint ventures para comercializar tecnología", "K. Gómez (T-06)", ["L-9", "L-13"], 64, 94],
    [22, "Gimnasio semanal de retos tecnológicos (CyberGym)", "K. Gómez (T-06)", ["L-8", "L-4"], 48, 95],
    [23, "Pacto de continuidad entre gobiernos", "K. Gómez (T-06)", ["L-13"], 40, 96],
    [24, "Retos de innovación abierta en los 26 municipios", "L. M. Flórez (T-07)", ["L-4", "L-13"], 54, 91],
    [25, "Valorar la contrapartida de las IES y la ventana Erasmus+", "L. M. Flórez (T-07)", ["L-13", "L-14"], 35, 84],
    [26, "Plan de choque para laboratorios afectados por el sismo", "M. A. Cuervo (T-08)", ["L-4", "L-6"], 70, 97],
    [27, "Infraestructura CTeI como plataforma neutra con máximo dos verticales", "M. A. Cuervo (T-08)", ["L-13", "L-4"], 50, 96],
    [28, "Integrar la Agenda Común de proyectos y el corredor logístico", "M. A. Cuervo (T-08)", ["L-4", "L-1"], 45, 93],
    [29, "Alianza financiera con la Industria Licorera de Caldas", "M. A. Cuervo (T-08)", ["L-13"], 55, 92],
    [30, "Mesa tripartita agroempresario-investigador y observatorio de datos", "M. A. Cuervo (T-08)", ["L-13", "L-3"], 46, 88],
    [31, "Incentivos a TRL 8-9, logística exportadora e inserción de doctores", "P. Alzate (T-09)", ["L-9", "L-14"], 52, 91],
    [32, "Consorcios mixtos para Horizonte Europa y Erasmus+", "S. Ruiz (T-10)", ["L-13", "L-14"], 48, 92],
    [33, "Laboratorios de innovación social con presupuesto de prototipado", "V. Salazar (T-11)", ["L-13", "L-4"], 50, 95],
    [34, "Salud mental rural con rehabilitación basada en comunidad", "V. Salazar (T-11)", ["L-12"], 58, 96],
    [35, "Compras públicas locales anticipadas conectadas a CTeI", "V. Salazar (T-11)", ["L-1", "L-13"], 56, 94],
    [36, "Experticia no académica y tecnologías blandas", "V. Salazar (T-11)", ["L-13", "L-5", "L-14"], 42, 93]
  ],

  /* ---------- P-06, cap. 8: ruta de validación ---------- */
  pasos: [
    ["Envío previo", "El documento llega a los 19 consejeros con 5 días hábiles de anticipación."],
    ["Mesas por bloque", "Academia, empresa, Estado, sociedad civil y actores ambientales revisan las metas."],
    ["Sesión plenaria", "Presentación, deliberación y votación de las 6 decisiones."],
    ["Ajustes", "Matriz de observaciones y versión ajustada del Plan."],
    ["Acta y adopción", "Acta firmada; si no hay quórum, consulta escrita en 5 días hábiles."]
  ],
  decisiones: [
    ["Escucha al ecosistema", "Se da por recibida y se aprueba como sustento participativo de la reformulación."],
    ["Líneas, indicadores y metas", "Se avalan las metas 2027-2030-2033, con los ajustes que acuerde la sesión."],
    ["Criterios del portafolio", "Se aprueban los criterios de priorización del banco de proyectos."],
    ["Complementariedad de la infraestructura CTeI", "Uso compartido de laboratorios, sin duplicar BIOS ni la Facultad de IA; se crea la mesa permanente empresario-investigador."],
    ["Pacto de financiación", "La Secretaría Técnica gestiona con Hacienda los beneficios tributarios, la cofinanciación 50/50 y la cooperación."],
    ["Acta y seguimiento", "Firma del acta, matriz de ajustes y calendario de reporte semestral."]
  ]
};
