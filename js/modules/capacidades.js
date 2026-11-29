/**
 * Capacidades tecnológicas del territorio
 * Dibuja el Catálogo de Capacidades Tecnológicas Territoriales (window.CC_CAPACIDADES):
 * red de nodos, fichas filtrables, cruce con las líneas del Plan y plantilla común.
 */
"use strict";

window.CC_CAP_VIEW = (function () {
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let done = false, fTipo = "", fLin = "";

  const lineas = () => ((window.CC_PLAN && window.CC_PLAN.lineas) || []).map(l => ({ c: l.c, n: l.n, m: l.m }));
  const linNombre = c => (lineas().find(l => l.c === c) || {}).n || c;

  const shead = (n, id, h, p) => `<div class="shead"><span class="n">${n}</span><div><h2 id="${id}">${h}</h2><p>${p}</p></div></div>`;

  /* ---------- Cifras de entrada ---------- */
  function resumen(D) {
    const N = D.nodos, cuenta = t => N.filter(n => n.tipo === t).length;
    const cub = new Set(N.flatMap(n => n.lin)), tot = lineas().length || 14;
    const k = [
      [N.length, "nodos en el Área Metropolitana Centro Sur"],
      [cuenta("universidad"), "universidades del Sistema Universitario de Manizales"],
      [cuenta("centro") + cuenta("cdt"), "centros de investigación y desarrollo tecnológico"],
      [`${cub.size} de ${tot}`, "líneas del Plan de Acción con al menos un nodo que aporta"]
    ];
    return `<div class="cp-kpis">${k.map(([v, t], i) => `<div class="cp-kpi r" style="--i:${i}"><b>${v}</b><span>${esc(t)}</span></div>`).join("")}</div>`;
  }

  /* ---------- Red de nodos ---------- */
  function red(D) {
    const W = 900, H = 560, cx = W / 2, cy = H / 2, rx = 345, ry = 205;
    const orden = ["CAL-02", "CAL-06", "CAL-07", "CAL-04", "CAL-05", "CAL-03", "CAL-01"];
    const pos = { "CAL-08": [cx, cy] };
    orden.forEach((id, i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / orden.length; pos[id] = [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; });
    const nodo = id => D.nodos.find(n => n.id === id);
    const edges = D.enlaces.map(([a, b, t], i) => {
      const [x1, y1] = pos[a], [x2, y2] = pos[b];
      const mx = (x1 + x2) / 2 + (y2 - y1) * 0.12, my = (y1 + y2) / 2 - (x2 - x1) * 0.12;
      const lx = (x1 + 2 * mx + x2) / 4, ly = (y1 + 2 * my + y2) / 4;
      return `<g class="cp-e" data-a="${a}" data-b="${b}">
        <path d="M${x1.toFixed(1)} ${y1.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="#8fb9c9" stroke-width="2.2" stroke-dasharray="6 6"><animate attributeName="stroke-dashoffset" from="48" to="0" dur="${2.2 + (i % 3) * 0.4}s" repeatCount="indefinite"/></path>
        <circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="13" fill="#fff" stroke="#17839f" stroke-width="1.6"/>
        <text x="${lx.toFixed(1)}" y="${(ly + 4.5).toFixed(1)}" text-anchor="middle" class="cp-en">${i + 1}</text></g>`;
    }).join("");
    const nodes = Object.entries(pos).map(([id, [x, y]]) => {
      const n = nodo(id), T = D.tipos[n.tipo], r = n.ancla ? 72 : 60;
      return `<g class="cp-n${n.ancla ? " ancla" : ""}" data-id="${id}" tabindex="0" role="button" aria-label="Ver la ficha de ${esc(n.corto)}">
        ${n.ancla ? `<circle cx="${x}" cy="${y}" r="${r + 16}" fill="none" stroke="${T.c}" stroke-opacity=".18" stroke-width="10"><animate attributeName="r" values="${r + 10};${r + 22};${r + 10}" dur="3.2s" repeatCount="indefinite"/></circle>` : ""}
        <circle cx="${x}" cy="${y}" r="${r}" fill="${n.ancla ? T.c : "#fff"}" stroke="${T.c}" stroke-width="4"/>
        <text x="${x}" y="${y - (n.ancla ? 10 : 6)}" text-anchor="middle" class="cp-nt${n.ancla ? " w" : ""}">${esc(n.corto)}</text>
        <text x="${x}" y="${y + (n.ancla ? 16 : 16)}" text-anchor="middle" class="cp-ns${n.ancla ? " w" : ""}">${esc(n.enfoque)}</text></g>`;
    }).join("");
    const lista = D.enlaces.map(([a, b, t], i) => `<li data-a="${a}" data-b="${b}"><i>${i + 1}</i><span><b>${esc(nodo(a).corto)} → ${esc(nodo(b).corto)}</b>${esc(t)}</span></li>`).join("");
    const leyenda = Object.values(D.tipos).map(t => `<span><i style="background:${t.c}"></i>${esc(t.t)}</span>`).join("");
    return `<div class="cp-red card">
      <div class="cp-svg"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Red de los ocho nodos: FUTURA en el centro y las universidades y centros a su alrededor, conectados por lo que intercambian">${edges}${nodes}</svg>
        <div class="cp-ley">${leyenda}</div></div>
      <div class="cp-flujos"><h3>Lo que fluye entre los nodos</h3><p class="sub">Toque un nodo para abrir su ficha.</p><ol>${lista}</ol></div>
    </div>`;
  }

  /* ---------- Fichas ---------- */
  function filtros(D) {
    const tipos = Object.entries(D.tipos).filter(([k]) => D.nodos.some(n => n.tipo === k));
    const lins = lineas().filter(l => D.nodos.some(n => n.lin.includes(l.c)));
    return `<div class="cp-fil" role="group" aria-label="Filtrar fichas">
      <div class="cp-chips">
        <button type="button" class="cp-f${fTipo ? "" : " on"}" data-t="">Todos · ${D.nodos.length}</button>
        ${tipos.map(([k, t]) => `<button type="button" class="cp-f${fTipo === k ? " on" : ""}" data-t="${k}" style="--c:${t.c}">${esc(t.t)} · ${D.nodos.filter(n => n.tipo === k).length}</button>`).join("")}
      </div>
      <label class="cp-sel"><span>Línea del Plan</span>
        <select id="cpLin"><option value="">Todas las líneas</option>${lins.map(l => `<option value="${l.c}"${fLin === l.c ? " selected" : ""}>${l.c} · ${esc(l.n)}</option>`).join("")}</select>
      </label>
    </div>`;
  }

  function ficha(D, n) {
    const T = D.tipos[n.tipo];
    const filas = [
      ["Territorio", n.territorio + ", Caldas (Colombia)"], ["Tipo de actor", T.t], ["Servicios que ofrece", n.servicios], ["Cómo acceder", n.acceso],
      ["Infraestructura y equipos", n.infraestructura], ["Reconocimiento", n.reconocimiento],
      ["Contacto", n.contacto], ["Web", n.web ? `<a href="${esc(n.web)}" target="_blank" rel="noopener">${esc(n.web.replace(/^https?:\/\/(www\.)?/, ""))}</a>` : ""],
      ["Fuente de las cifras", D.fuente], ["Actualizado", D.actualizado]
    ].filter(([, v]) => v);
    return `<article class="cp-card${n.ancla ? " ancla" : ""}" id="ficha-${n.id}" data-tipo="${n.tipo}" data-lin="${n.lin.join(" ")}" style="--c:${T.c}">
      <header>
        <span class="cp-id">${n.id}</span>
        <span class="cp-tipo">${esc(T.t)}</span>
      </header>
      <h3>${esc(n.nodo)}</h3>
      <p class="cp-enf"><b>${esc(n.enfoque)}</b> · ${esc(n.territorio)}</p>
      <ul class="cp-lc">${n.lineas.map(l => `<li>${esc(l)}</li>`).join("")}</ul>
      <div class="cp-cif">${n.cifras.map(([v, t]) => `<div><b>${esc(v)}</b><span>${esc(t)}</span></div>`).join("")}</div>
      <p class="cp-dif">${esc(n.diferencial)}</p>
      <div class="cp-pl"><span>Aporta al Plan</span>${[...n.lin].sort((a, b) => +a.slice(2) - +b.slice(2)).map(c => `<a href="#plan" title="${esc(linNombre(c))}">${c}</a>`).join("")}</div>
      <details class="cp-det"><summary>Ver ficha completa</summary>
        <dl>${filas.map(([k, v]) => `<dt>${k}</dt><dd>${k === "Web" ? v : esc(v)}</dd>`).join("")}</dl>
        ${(n.fuentes || []).length ? `<p class="cp-fu"><b>Fuentes consultadas</b>${n.fuentes.map(([t, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`).join("")}</p>` : ""}
      </details>
    </article>`;
  }

  function fichas(D) {
    const ord = [...D.nodos].sort((a, b) => (b.ancla ? 1 : 0) - (a.ancla ? 1 : 0) || a.id.localeCompare(b.id));
    return `<div class="cp-grid" id="cpGrid">${ord.map(n => ficha(D, n)).join("")}</div>
      <p class="cp-vacio" id="cpVacio" hidden>Ningún nodo coincide con ese filtro.</p>`;
  }

  /* ---------- Cruce con las líneas del Plan ---------- */
  function matriz(D) {
    const L = lineas(), N = [...D.nodos].sort((a, b) => (b.ancla ? 1 : 0) - (a.ancla ? 1 : 0) || a.id.localeCompare(b.id));
    const M = { ME1: "Misión 1", ME2: "Misión 2", ME3: "Misión 3" };
    return `<div class="card cp-mx-wrap"><div class="cp-mx" role="table" aria-label="Nodos y líneas del Plan de Acción">
      <div class="cp-mr cp-mh" role="row"><span role="columnheader">Nodo</span>${L.map(l => `<span role="columnheader" class="m-${l.m}" title="${esc(l.n)}">${l.c.replace("L-", "")}</span>`).join("")}</div>
      ${N.map(n => `<div class="cp-mr" role="row"><span role="rowheader" style="--c:${D.tipos[n.tipo].c}">${esc(n.corto)}</span>${L.map(l => `<span role="cell" class="m-${l.m}">${n.lin.includes(l.c) ? `<i title="${esc(n.corto)} aporta a ${l.c}: ${esc(l.n)}" aria-label="Aporta">●</i>` : ""}</span>`).join("")}</div>`).join("")}
      <div class="cp-mr cp-mt" role="row"><span role="rowheader">Nodos por línea</span>${L.map(l => { const k = N.filter(n => n.lin.includes(l.c)).length; return `<span role="cell" class="m-${l.m}">${k || "–"}</span>`; }).join("")}</div>
    </div>
    <div class="cp-mleg">${Object.entries(M).map(([k, t]) => `<span class="m-${k}"><i></i>${t}</span>`).join("")}<span class="cp-mnote">Pase el cursor por un número para ver el nombre de la línea.</span></div></div>`;
  }

  /* ---------- Cómo usar el catálogo ---------- */
  function usos() {
    const U = [
      ["Formular proyectos de regalías", "Identifique qué nodo aporta laboratorios, datos o talento a cada línea del Plan y súmelo como aliado desde la formulación."],
      ["Cooperación e inversión", "Muestre a organismos de cooperación y fondos de inversión capacidades concretas, verificables y articuladas en un solo territorio."],
      ["Empresas y emprendedores", "Encuentre dónde caracterizar materiales, prototipar, correr modelos de IA o alojar su empresa de base tecnológica."]
    ];
    return `<div class="cp-usos">${U.map(([t, d], i) => `<div class="card r" style="--i:${i}"><span class="cp-un">${i + 1}</span><h3>${t}</h3><p>${d}</p></div>`).join("")}</div>`;
  }

  function plantilla(D) {
    return `<details class="card cp-tpl"><summary><b>Plantilla común de 16 campos</b><span>La misma estructura para Caldas Ciencia y para los territorios de la red Territorios que Aprenden que quieran replicar el catálogo.</span></summary>
      <table class="cp-tt"><thead><tr><th>Campo</th><th>Qué contiene</th><th>Obligatorio</th></tr></thead>
      <tbody>${D.campos.map(([c, d, o]) => `<tr><td><b>${esc(c)}</b></td><td>${esc(d)}</td><td>${o ? "Sí" : "No"}</td></tr>`).join("")}</tbody></table>
    </details>`;
  }

  /* ---------- Interacción ---------- */
  function aplicar() {
    let vis = 0;
    document.querySelectorAll("#cpGrid .cp-card").forEach(c => {
      const ok = (!fTipo || c.dataset.tipo === fTipo) && (!fLin || c.dataset.lin.split(" ").includes(fLin));
      c.hidden = !ok; if (ok) vis++;
    });
    const v = document.getElementById("cpVacio"); if (v) v.hidden = vis > 0;
    document.querySelectorAll(".cp-f").forEach(b => b.classList.toggle("on", b.dataset.t === fTipo));
  }

  function abrir(id) {
    fTipo = ""; fLin = ""; const s = document.getElementById("cpLin"); if (s) s.value = ""; aplicar();
    const c = document.getElementById("ficha-" + id); if (!c) return;
    c.scrollIntoView({ behavior: "smooth", block: "center" });
    c.classList.remove("flash"); void c.offsetWidth; c.classList.add("flash");
  }

  function bind(root) {
    root.querySelectorAll(".cp-f").forEach(b => b.addEventListener("click", () => { fTipo = b.dataset.t; aplicar(); }));
    const s = root.querySelector("#cpLin"); if (s) s.addEventListener("change", () => { fLin = s.value; aplicar(); });
    root.querySelectorAll(".cp-n").forEach(g => {
      const go = () => abrir(g.dataset.id);
      g.addEventListener("click", go);
      g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
      const hi = on => root.querySelectorAll(`.cp-e, .cp-flujos li`).forEach(e => e.classList.toggle("hi", on && (e.dataset.a === g.dataset.id || e.dataset.b === g.dataset.id)));
      g.addEventListener("mouseenter", () => hi(true)); g.addEventListener("mouseleave", () => hi(false));
      g.addEventListener("focus", () => hi(true)); g.addEventListener("blur", () => hi(false));
    });
    root.querySelectorAll(".cp-flujos li").forEach(li => {
      const hi = on => { li.classList.toggle("hi", on); root.querySelectorAll(".cp-e").forEach(e => e.classList.toggle("hi", on && e.dataset.a === li.dataset.a && e.dataset.b === li.dataset.b)); };
      li.addEventListener("mouseenter", () => hi(true)); li.addEventListener("mouseleave", () => hi(false));
    });
  }

  function render() {
    const root = document.getElementById("cpBody"), D = window.CC_CAPACIDADES;
    if (!root || !D || done) return;
    root.innerHTML = `
      <section class="band white" aria-labelledby="h-cp1"><div class="wrap">
        ${shead("01", "h-cp1", "Un solo territorio, ocho nodos que se complementan", "Universidades, centros de investigación y un parque tecnológico que ya cuentan con infraestructura, datos y talento para los proyectos del Plan de Acción")}
        ${resumen(D)}
        ${red(D)}
      </div></section>
      <section class="band soft" aria-labelledby="h-cp2"><div class="wrap">
        ${shead("02", "h-cp2", "Fichas de capacidades", "Qué sabe hacer cada nodo, con qué cuenta, con quién se articula y a qué líneas del Plan aporta")}
        ${filtros(D)}
        ${fichas(D)}
      </div></section>
      <section class="band white" aria-labelledby="h-cp3"><div class="wrap">
        ${shead("03", "h-cp3", "Las capacidades frente a las 14 líneas del Plan", "Dónde aporta cada nodo en las tres misiones del Plan de Acción 2026–2033")}
        ${matriz(D)}
      </div></section>
      <section class="band soft" aria-labelledby="h-cp4"><div class="wrap">
        ${shead("04", "h-cp4", "Cómo usar el catálogo", "Un punto de entrada único para alianzas, instalación de empresas, cooperación internacional y formulación de proyectos de CTeI")}
        ${usos()}
        ${plantilla(D)}
        <div class="cp-cta">
          <div><h3>¿Su institución tiene capacidades para sumar?</h3><p>Las fichas se actualizan con cada nodo. Escriba para completar los servicios, las condiciones de acceso o los datos de su institución.</p></div>
          <a class="btn lime" href="mailto:${esc(D.contacto)}?subject=${encodeURIComponent("Catálogo de Capacidades Tecnológicas Territoriales · Caldas")}">Escribir a ${esc(D.contacto)}</a>
        </div>
        <p class="hx-src" style="margin-top:18px">Fuente: ${esc(D.fuente)} y Ficha de Capacidades Territoriales, edición ${esc(D.edicion)}, actualizada el ${esc(D.actualizado)}. Las cifras de cada nodo son las del catálogo; el total departamental de grupos de investigación reconocidos (142) es el del diagnóstico P-02.</p>
      </div></section>`;
    bind(root);
    done = true;
  }

  return { render };
})();
