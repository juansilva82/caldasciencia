/* =====================================================================
   LO ESENCIAL · destacados curados de los productos P-01 a P-06
   tipo: "diag" (diagnóstico que preocupa) · "audaz" (propuesta atrevida) · "dato" (dato que sorprende)
   vistas: dónde se muestra además de la portada ("cifras", "plan", "seguimiento", "resultados")
   ===================================================================== */
window.CC_DEST = {
  tipos: {
    diag:  { t: "Diagnóstico clave", tp: "Diagnósticos clave", i: "!" },
    audaz: { t: "Propuesta audaz", tp: "Propuestas audaces", i: "↗" },
    dato:  { t: "Dato que sorprende", tp: "Datos que sorprenden", i: "?" }
  },
  items: [
    { tipo: "audaz", big: "PAL 244", titulo: "Manizales, Distrito Especial del Conocimiento",
      texto: "Un acto legislativo radicado en la Cámara daría a Manizales un régimen especial y un fondo de desarrollo distrital para la ciencia y la innovación, con acceso para Villamaría y los municipios vecinos, como hizo Medellín en 2021.",
      fuente: "Congreso", link: "#contexto", vistas: ["plan"] },
    { tipo: "diag", big: "18.º", titulo: "Caldas produce conocimiento, pero no lo convierte en riqueza",
      texto: "Es 2.º del país en investigadores por habitante y 1.º en institucionalidad de innovación, pero cae al puesto 18 en eficiencia: lo que se investiga no llega a empresas, empleo ni exportaciones.",
      fuente: "P-01", link: "#cifras", vistas: ["cifras"] },
    { tipo: "diag", big: "3 de 235", titulo: "Caldas casi no logra aprobar proyectos de regalías para ciencia",
      texto: "En 2019 Caldas obtuvo solo 3 de los 235 proyectos de CTeI aprobados en el país con regalías. Hasta el 40 % de las postulaciones cae en la revisión documental y el giro efectivo promedio ha sido del 46,7 %.",
      fuente: "P-03", link: "#plan", vistas: ["plan"] },
    { tipo: "diag", big: "1 de 22", titulo: "El plan anterior cumplió uno solo de sus compromisos de corto plazo",
      texto: "De 22 productos para 2022-2025, solo se cumplió la Fase I del Parque Tecnológico; 13 avanzaron a medias y 8 no se movieron. Los empresarios lo llamaron el «efecto plantilla»: metas tan genéricas que servirían para cualquier departamento.",
      fuente: "P-01", link: "#cifras", vistas: ["cifras"] },
    { tipo: "diag", big: "40 %", titulo: "Cuatro de cada diez proyectos caen en el papeleo",
      texto: "Hasta el 40 % de las postulaciones a regalías se rechaza en la revisión documental: cotizaciones mal hechas, cadenas MGA desarticuladas, cartas de contrapartida sin firma y vigencias vencidas.",
      fuente: "P-03", link: "#plan", vistas: ["plan"] },
    { tipo: "diag", big: "95,8 %", titulo: "La ciencia de Caldas vive en Manizales",
      texto: "136 de los 142 grupos de investigación están en Centro Sur. En el Norte, el Occidente, el Alto Oriente y el Magdalena Caldense la presencia de grupos formales es casi nula.",
      fuente: "P-02", link: "#cifras", vistas: ["cifras"] },

    { tipo: "diag", big: "23.º", titulo: "Lo peor de Caldas en competitividad: la sostenibilidad ambiental",
      texto: "En el Índice Departamental de Competitividad 2026, Caldas es 8.º de 33, pero en sostenibilidad ambiental cae al puesto 23. El crecimiento verde apenas suma 2,38 sobre 10. Por eso el ambiente es la quinta hélice del Plan.",
      fuente: "IDC 2026", link: "#proposito", vistas: ["cifras", "plan"] },
    { tipo: "dato", big: "3.º vs 15.º", titulo: "Muchos investigadores, poca producción por investigador",
      texto: "Caldas es 3.º del país en investigadores activos, pero 15.º en producción bibliográfica por investigador y 9.º en patentes. El talento existe; falta convertirlo en resultados que lleguen a las empresas.",
      fuente: "IDC 2026", link: "#proposito", vistas: ["cifras"] },
    { tipo: "diag", big: "R1", titulo: "El mayor riesgo para cumplir: la demora del SGR",
      texto: "La rigidez y lentitud en la aprobación de proyectos de regalías es el riesgo más alto del Plan. La respuesta: un banco de proyectos preestructurados y una unidad de estructuración en la SDEI.",
      fuente: "P-04", link: "#seguimiento", vistas: ["seguimiento"] },

    { tipo: "audaz", big: "Estado socio", titulo: "Que el departamento sea socio de las empresas que nacen de la ciencia",
      texto: "Crear empresas mixtas (joint ventures) entre el Estado, las universidades y privados para comercializar tecnología, en lugar de limitarse a financiar investigación.",
      fuente: "P-06 · Kenny Gómez, UAM", link: "#plan", vistas: ["plan"] },
    { tipo: "audaz", big: "$12.500 M", titulo: "Un fondo de capital semilla al estilo de Israel",
      texto: "Vehículo de co-inversión tipo Yozma con InfiCaldas, ángeles inversionistas y fondos de capital: 40 % público y 60 % privado, con tickets de $50 a $100 millones al arranque y de hasta $500 millones en escalamiento.",
      fuente: "P-03", link: "#plan", vistas: ["plan"] },
    { tipo: "audaz", big: "Cada semana", titulo: "Un gimnasio de retos tecnológicos para resolver problemas reales",
      texto: "Un «CyberGym» semanal donde estudiantes y jóvenes investigadores resuelven retos planteados por empresas y municipios, con presupuesto para prototipar.",
      fuente: "P-06 · Kenny Gómez, UAM", link: "#plan", vistas: ["plan"] },
    { tipo: "audaz", big: "45 doctores", titulo: "Pagar parte del sueldo para que las empresas contraten doctores",
      texto: "Subsidio salarial decreciente durante 24 meses para que 45 doctores y 150 jóvenes investigadores trabajen en empresas caldenses en vez de emigrar.",
      fuente: "P-05", link: "#plan", vistas: ["plan"] },
    { tipo: "audaz", big: "IA + volcán", titulo: "Vigilar el volcán y las laderas con inteligencia artificial",
      texto: "Un sistema de IA vulcanológica y geotécnica, mapas de microzonificación para 10 municipios y 300 maestros de obra certificados en bahareque sismorresistente.",
      fuente: "P-05", link: "#plan", vistas: ["plan"] },
    { tipo: "audaz", big: "ILC", titulo: "Sumar a la Industria Licorera de Caldas como aliada financiera de la innovación",
      texto: "Una de las propuestas más discutidas: vincular a la Licorera como aportante de CTeI sin desatender su cofinanciación de la salud mental. La decide el CODECTI.",
      fuente: "P-06 · María Alejandra Cuervo, Gobernación", link: "#plan", vistas: [] },

    { tipo: "dato", big: "1,5 / 10", titulo: "Lo peor calificado por los empresarios: el acceso a capital de riesgo",
      texto: "El talento humano sacó 8,2. En el otro extremo, el capital de riesgo sacó 1,5 y la redundancia de comunicaciones 2,5: en la primera hora del sismo colapsaron.",
      fuente: "P-01", link: "#cifras", vistas: ["cifras"] },
    { tipo: "dato", big: "11 de 11", titulo: "Todos los entrevistados dijeron lo mismo",
      texto: "Mucha producción académica y poco impacto económico. Fue el único diagnóstico en el que coincidieron las 11 entrevistas a profundidad.",
      fuente: "P-06", link: "#resultados", vistas: ["resultados"] },
    { tipo: "dato", big: "141 de 452", titulo: "Un tercio de las empresas tecnológicas no vendió nada en un año",
      texto: "En el clúster TIC Mantix, 42 empresas concentran el 80 % de las ventas y 141 reportaron ventas en cero. El 91,6 % son microempresas.",
      fuente: "P-02", link: "#cifras", vistas: [] },
    { tipo: "dato", big: "< 1 min", titulo: "La meta: avisar de un sismo o un deslizamiento en menos de un minuto",
      texto: "Hoy el tiempo promedio de alerta es de 45 minutos. El Plan propone bajarlo a menos de 15 en 2027, menos de 5 en 2030 y menos de 1 en 2033.",
      fuente: "P-04", link: "#seguimiento", vistas: ["seguimiento"] },
    { tipo: "dato", big: "37", titulo: "Cada meta tiene fórmula, fuente y responsable",
      texto: "Los 37 indicadores del Plan —14 de producto, 14 de resultado y 9 macro-indicadores departamentales— tienen línea base, fórmula, fuente oficial y entidad responsable, y siguen el catálogo de productos del DNP.",
      fuente: "P-04", link: "#seguimiento", vistas: ["seguimiento"] }

  ]
};
