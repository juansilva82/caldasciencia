/**
 * Catálogo de Capacidades Tecnológicas Territoriales · Caldas, edición 2026
 * Fuente: Catálogo elaborado por la Corporación FUTURA con el Sistema Universitario de Manizales (SUMA)
 * y la Gobernación de Caldas, y Ficha de Capacidades Territoriales (plantilla común de 16 campos).
 * Campos vacíos = por completar por el nodo; no se muestran en la página.
 * lin = líneas del Plan de Acción (P-04) donde el nodo aporta más.
 */
"use strict";

window.CC_CAPACIDADES = {
  edicion: "2026",
  actualizado: "28 de noviembre de 2026",
  fuente: "Catálogo de Capacidades Tecnológicas Territoriales 2026 (Corporación FUTURA, SUMA y Gobernación de Caldas)",
  contacto: "contacto@parquefutura.com",
  tipos: {
    parque: { t: "Parque científico y tecnológico", c: "#12294a" },
    cdt: { t: "Centro de desarrollo tecnológico", c: "#c8892e" },
    universidad: { t: "Universidad", c: "#17839f" },
    centro: { t: "Centro de investigación", c: "#6a9a2e" }
  },
  nodos: [
    {
      id: "CAL-08", corto: "FUTURA", nodo: "FUTURA – Parque Científico, Tecnológico y de Innovación", enfoque: "Hub tecnológico", ancla: true,
      tipo: "parque", territorio: "Villamaría, Área Metropolitana Centro Sur", lin: ["L-13", "L-8", "L-11", "L-14"],
      lineas: ["Cómputo para inteligencia artificial", "Ciberseguridad", "Internet de las cosas", "Formación STEAM", "Alojamiento de empresas de base tecnológica"],
      diferencial: "Es la infraestructura compartida que habilita y escala al resto del ecosistema: allí se procesan los datos de BIOS, la Universidad de Caldas y Cenicafé, y se escalan los prototipos de la UAM.",
      servicios: "Alojamiento de cómputo e inteligencia artificial en el datacenter; servicios de centro de operaciones de seguridad (SOC) y entrenamiento en ciber range; laboratorios IoT; coworking tecnológico y Aula STEAM.",
      acceso: "Solicitud escrita al correo del Parque.",
      infraestructura: "9.790 m² construidos; datacenter hiperconvergente HPE; Hub de Ciberseguridad con SOC y ciber range; laboratorios IoT; Aula STEAM; coworking de 300 puestos.",
      cifras: [["9.790 m²", "construidos"], ["$42.500 M", "de inversión total"], ["$10.000 M", "en el Hub de Ciberseguridad"], ["300", "puestos de coworking tecnológico"]],
      reconocimiento: "Premio SCA de Arquitectura 2024",
      contacto: "contacto@parquefutura.com", web: "https://www.parquefutura.com",
      fuentes: [["MinTIC: Centro de Operaciones de Ciberseguridad en Manizales, $10.000 M (jul. 2023)", "https://mintic.gov.co/portal/inicio/Sala-de-prensa/Noticias/276750:Manizales-sera-la-capital-mundial-de-la-ciberseguridad-Mauricio-Lizcano-Ministro-TIC"]]
    },
    {
      id: "CAL-01", corto: "INNTERFAZ", nodo: "CDT INNTERFAZ (UNAL) – CDT INNVESTIGA (UAM)", enfoque: "Materiales",
      tipo: "cdt", territorio: "Área Metropolitana Centro Sur", lin: ["L-9", "L-8"],
      lineas: ["Materiales funcionales", "Manufactura avanzada 4.0", "Sensores e IoT industrial"],
      diferencial: "Dos centros de desarrollo tecnológico que trabajan juntos: INNTERFAZ, de la Universidad Nacional sede Manizales, e INNVESTIGA, de la UAM. Abren sus laboratorios y especialistas a las empresas con retos técnicos y conectan la investigación en materiales con la infraestructura IoT de FUTURA.",
      servicios: "Asesoría especializada para retos técnicos de empresas, caracterización de materiales y proyectos de desarrollo conjunto en materiales, alimentos, medio ambiente, metalmecánica, inteligencia artificial y big data, salud, diseño y prototipado, y biotecnología.",
      acceso: "Solicitud al correo servicioscdt_man@unal.edu.co o al +57 310 487 6582. Convocatoria anual «Hoy soy científico – versión empresas» para postular retos técnicos.",
      infraestructura: "Microscopía electrónica (STEM) y de fuerza atómica; difracción de rayos X; espectroscopía FTIR y UV-visible; dispersión dinámica de luz (DLS); análisis térmico (TGA y DSC); máquina universal de ensayos; sputtering por magnetrón; potenciostato. Laboratorios remotos para caracterizar materiales.",
      cifras: [["$7.260 M", "de inversión del SGR"], ["2", "centros aliados: UNAL Manizales y UAM"], ["10+", "equipos de caracterización de materiales"]],
      reconocimiento: "", contacto: "servicioscdt_man@unal.edu.co · @innvestigacdt", web: "https://innterfazcdt.co",
      fuentes: [["CDT INNTERFAZ, sitio oficial", "https://innterfazcdt.co/"], ["INNTERFAZ e INNVESTIGA abren sus puertas a las empresas", "https://innterfazcdt.co/problemas-tecnicos-sin-resolver-dos-centros-de-desarrollo-tecnologico-abren-sus-puertas-a-las-empresas/"]]
    },
    {
      id: "CAL-02", corto: "U. de Caldas", nodo: "Universidad de Caldas", enfoque: "IA y salud",
      tipo: "universidad", territorio: "Manizales", lin: ["L-8", "L-12", "L-14"],
      lineas: ["Inteligencia artificial y ciberseguridad (CI2DT2)", "Ciencias de la salud digitales", "Biotecnología"],
      diferencial: "Primera Facultad de Inteligencia Artificial e Ingenierías de Colombia, con seis programas que van del técnico profesional al doctorado. Custodia el mayor inventario de datos de salud de SUMA, procesables por BIOS en FUTURA, y su Centro de Ciencia Francisco José de Caldas se articula con el Aula STEAM del Parque.",
      servicios: "Formación en inteligencia artificial en todos los niveles: técnico profesional en datos para IA, tecnología, ingeniería, especialización en ciencia de datos, maestría y doctorado en IA; investigación aplicada en IA, ciberseguridad, salud digital y biotecnología.",
      acceso: "Vicerrectoría de Investigaciones y Posgrados de la Universidad de Caldas.",
      infraestructura: "Facultad de Inteligencia Artificial e Ingenierías, en montaje con una inversión conjunta de MinTIC y la Universidad superior a $54.000 M; Centro de Ciencia Francisco José de Caldas.",
      cifras: [["77", "grupos reconocidos por MinCiencias"], ["182", "investigadores"], ["6", "programas en IA, del técnico al doctorado"], ["3,1 M", "registros de salud"]],
      reconocimiento: "Primera Facultad de Inteligencia Artificial e Ingenierías del país",
      contacto: "Vicerrectoría de Investigaciones y Posgrados", web: "https://www.ucaldas.edu.co",
      fuentes: [["MinTIC: avanza la Facultad de Inteligencia Artificial de la Universidad de Caldas (nov. 2025)", "https://mintic.gov.co/portal/inicio/Sala-de-prensa/Noticias/418875:Avanza-la-puesta-en-marcha-de-la-facultad-de-Inteligencia-Artificial-de-la-Universidad-de-Caldas"]]
    },
    {
      id: "CAL-03", corto: "UAM", nodo: "Universidad Autónoma de Manizales", enfoque: "Biomédica",
      tipo: "universidad", territorio: "Manizales", lin: ["L-9", "L-12", "L-8"],
      lineas: ["Ingeniería biomédica y prótesis inteligentes", "Automatización y robótica", "Transferencia tecnológica"],
      diferencial: "Su Centro CIP-TRIUAM es el nodo de transferencia universidad–empresa: conecta la investigación biomédica con el clúster Mantix y escala prototipos en los laboratorios de FUTURA.",
      servicios: "", acceso: "", infraestructura: "",
      cifras: [["15", "grupos de investigación"], ["7", "patentes registradas"], ["1", "Doctorado en Ingeniería en red con UAO y UNAB"]],
      reconocimiento: "", contacto: "CIP-TRIUAM", web: "https://www.autonoma.edu.co"
    },
    {
      id: "CAL-04", corto: "UCM + INNEO", nodo: "Universidad Católica de Manizales y Centro INNEO", enfoque: "Biotecnología social",
      tipo: "universidad", territorio: "Manizales", lin: ["L-7", "L-6", "L-2", "L-4"],
      lineas: ["Biotecnología agroindustrial", "Teledetección y territorio (GIDTA, A1)", "Innovación social con perspectiva de género"],
      diferencial: "INNEO es su brazo de innovación con impacto social y tiene una línea propia de emprendedoras tecnológicas. Su grupo GIDTA (A1) trabaja en sostenibilidad ambiental, gestión del riesgo y alertas tempranas, y tecnologías geoespaciales. Articula a las comunidades del Paisaje Cultural Cafetero con las capacidades de FUTURA.",
      servicios: "Innovación educativa, social, tecnológica y de procesos; Laboratorio de Innovación Social y Observatorio de Innovación Social; convocatorias abiertas con empresas, sociedad y Estado; investigación en teledetección, riesgo y alertas tempranas.",
      acceso: "Centro de Innovación INNEO y Unidad de Investigación e Innovación de la UCM.",
      infraestructura: "Laboratorio de Innovación Social.",
      cifras: [["A1", "categoría del grupo GIDTA en MinCiencias"], ["4", "líneas de innovación de INNEO"]],
      reconocimiento: "Primera universidad colombiana miembro de AGRIS-FAO",
      contacto: "Grupo GIDTA · gyflorez@ucm.edu.co", web: "https://www.ucm.edu.co/en/centro-de-innovacion-inneo/",
      fuentes: [["UCM: Centro de Innovación INNEO", "https://www.ucm.edu.co/en/centro-de-innovacion-inneo/"], ["UCM: Grupo GIDTA", "https://www.ucm.edu.co/en/grupo_inv/grupo-de-investigacion-en-desarrollos-tecnologicos-y-ambientales-gidta/"]]
    },
    {
      id: "CAL-05", corto: "U. de Manizales", nodo: "Universidad de Manizales", enfoque: "Sostenibilidad",
      tipo: "universidad", territorio: "Manizales", lin: ["L-5", "L-10", "L-13"],
      lineas: ["Desarrollo sostenible (CIMAD, A1)", "Derecho y política pública de CTeI", "Humanidades digitales y posgrados virtuales"],
      diferencial: "Aporta el marco habilitador de los proyectos: bioética, protección de datos y economía circular. Sus doctorados virtuales llevan el conocimiento del territorio al resto del país y a la diáspora.",
      servicios: "", acceso: "", infraestructura: "",
      cifras: [["17", "grupos de investigación"], ["92", "investigadores"], ["7", "programas de doctorado propios"]],
      reconocimiento: "Doctorado en Desarrollo Sostenible en modalidad presencial y virtual", contacto: "", web: "https://umanizales.edu.co",
      fuentes: [["El Espectador: la UManizales presentó su doctorado virtual en Desarrollo Sostenible", "https://www.elespectador.com/contenido-patrocinado/umanizales-presento-su-nuevo-doctorado-virtual-en-desarrollo-sostenible/"]]
    },
    {
      id: "CAL-06", corto: "BIOS", nodo: "BIOS – Centro de Bioinformática y Biología Computacional", enfoque: "Bioinformática",
      tipo: "centro", territorio: "Manizales", lin: ["L-2", "L-12", "L-3"],
      lineas: ["Bioinformática aplicada (genómica y proteómica)", "IA en ciencias de la vida", "Procesamiento de datos territoriales"],
      diferencial: "Creado en Manizales en 2013 con apoyo de MinTIC, Colciencias y Microsoft. Es el puente científico del ecosistema: procesa los datos de salud de la Universidad de Caldas y los datos genéticos de Cenicafé sobre la infraestructura de FUTURA para modelos de IA en salud y agrobiodiversidad.",
      acceso: "",
      servicios: "Almacenamiento y procesamiento de datos de investigación; desarrollo de software científico; asesoría en el uso e interpretación de datos; formación; apoyo a proyectos de biotecnología y bioprospección con gobierno, academia e industria.",
      infraestructura: "Capacidad de supercómputo, que también soporta el Centro de Operaciones de Ciberseguridad (SOC) impulsado por MinTIC en Manizales.",
      cifras: [["2013", "año de creación"], ["A y A1", "categorías de sus grupos en MinCiencias"]],
      reconocimiento: "", contacto: "", web: "",
      fuentes: [["ENTER.CO: el centro BIOS internacionaliza a Manizales", "https://www.enter.co/especiales/colombia-bringiton/el-centro-computacional-bios-internacionaliza-a-manizales/"], ["MinTIC: Manizales y el Centro de Operaciones de Ciberseguridad (jul. 2023)", "https://mintic.gov.co/portal/inicio/Sala-de-prensa/Noticias/276750:Manizales-sera-la-capital-mundial-de-la-ciberseguridad-Mauricio-Lizcano-Ministro-TIC"]]
    },
    {
      id: "CAL-07", corto: "Cenicafé", nodo: "Cenicafé – Centro Nacional de Investigaciones de Café", enfoque: "Agro global",
      tipo: "centro", territorio: "Chinchiná, en el Paisaje Cultural Cafetero", lin: ["L-1", "L-2", "L-6", "L-5"],
      lineas: ["Bioeconomía cafetera", "Mejoramiento genético y biotecnología", "Trazabilidad de origen y calidad"],
      diferencial: "Conserva series históricas de rendimiento, clima y fitosanidad del café: una base de datos agrícola de gran valor para entrenar modelos de IA que, procesada con BIOS y FUTURA, impulsa el agrotech cafetero.",
      servicios: "", acceso: "", infraestructura: "",
      cifras: [["1938", "año desde el que investiga sin interrupción"]],
      reconocimiento: "", contacto: "", web: "https://www.cenicafe.org"
    }
  ],
  /* Articulaciones descritas en las fichas: [desde, hacia, qué fluye] */
  enlaces: [
    ["CAL-02", "CAL-06", "Datos de salud"],
    ["CAL-07", "CAL-06", "Datos genéticos y agroclimáticos"],
    ["CAL-06", "CAL-08", "Modelos de IA en el datacenter"],
    ["CAL-03", "CAL-08", "Prototipos que escalan"],
    ["CAL-01", "CAL-08", "Materiales e IoT industrial"],
    ["CAL-02", "CAL-08", "Centro de Ciencia y Aula STEAM"],
    ["CAL-04", "CAL-08", "Comunidades del Paisaje Cultural Cafetero"],
    ["CAL-05", "CAL-08", "Marco ético, de datos y de sostenibilidad"],
    ["CAL-01", "CAL-03", "Alianza UNAL–UAM"]
  ],
  /* Plantilla común de 16 campos (para Caldas Ciencia y la red Territorios que Aprenden) */
  campos: [
    ["ID", "Código único: prefijo del territorio y número", true],
    ["Nodo", "Nombre oficial de la institución o centro", true],
    ["Enfoque", "Especialidad en dos o tres palabras", true],
    ["Verificación", "Verificado, por verificar o pendiente de datos", true],
    ["Territorio", "Municipio, subregión, departamento y país", true],
    ["Tipo de actor", "Universidad, centro, CDT, parque, empresa, gobierno o gremio", true],
    ["Líneas de capacidad", "Áreas con capacidades demostradas", true],
    ["Diferencial y articulación", "Qué lo hace único y con qué nodos se conecta", true],
    ["Servicios que ofrece", "Lo que un tercero puede pedir: servicios, laboratorios, formación, alianzas", true],
    ["Cómo acceder", "Canal, requisitos, tiempos y condiciones", true],
    ["Infraestructura y equipos", "Espacios y equipos disponibles", false],
    ["Cifras clave", "Grupos, investigadores, inversión, patentes", true],
    ["Fuente de las cifras", "Documento que respalda cada cifra, con fecha", true],
    ["Contacto", "Correo, cuenta o dependencia responsable", true],
    ["Web", "Sitio oficial", false],
    ["Actualizado", "Fecha de la última revisión", true]
  ]
};
