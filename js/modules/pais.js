/**
 * Vista «País y región»: contexto nacional de la CTeI (balance MinCiencias 2026),
 * lectura del Eje Cafetero, retos de Caldas y aporte de los productos del convenio.
 * Datos: window.CC_PAIS (js/data-pais.js).
 */
"use strict";

window.CC_PAIS_VIEW = (function () {
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = v => Number(v).toLocaleString("es-CO", { maximumFractionDigits: 1 });
  let done = false;

  function render() {
    const el = document.getElementById("paBody");
    if (!el || done || !window.CC_PAIS) return;
    done = true;
    const D = window.CC_PAIS;

    const tMax = Math.max(...D.talento.map(t => Math.abs(t[1])));
    const mMax = Math.max(...D.modelo5d.map(t => Math.abs(t[1])));
    const eMax = D.embudo[0][1];
    const div = (rows, max, lab) => rows.map(([k, v]) => {
      const w = Math.abs(v) / max * 40;
      const hi = k === "Caldas" || k === "Risaralda" || k === "Quindío";
      return `<div class="pa-dv${hi ? " hi" : ""}"><span class="pa-dv-k">${esc(k)}</span><div class="pa-dv-t"><i class="${v < 0 ? "neg" : "pos"}" style="${v < 0 ? `right:50%;width:${w}%` : `left:50%;width:${w}%`}"></i><b style="${v < 0 ? `right:calc(50% + ${w}% + 6px)` : `left:calc(50% + ${w}% + 6px)`}">${v > 0 ? "+" : ""}${fmt(v)}${lab}</b></div></div>`;
    }).join("");

    el.innerHTML = `
    <section class="band white" aria-labelledby="pa-h0">
      <div class="wrap">
        <div class="shead"><span class="n">00</span><div><h2 id="pa-h0">Lectura de un asesor en CTeI</h2><p>Cuatro ideas para leer el balance nacional desde Caldas</p></div></div>
        <div class="pa-msgs">${D.mensajes.map((m, i) => `<div class="card"><b class="pa-n">${i + 1}</b><h3>${esc(m[0])}</h3><p>${esc(m[1])}</p></div>`).join("")}</div>
      </div>
    </section>

    <section class="band" aria-labelledby="pa-h1">
      <div class="wrap">
        <div class="shead"><span class="n">01</span><div><h2 id="pa-h1">Colombia en cifras de CTeI</h2><p>Luces y sombras del Sistema Nacional según el Ministerio</p></div></div>
        <div class="pa-kpis">${D.kpis.map(k => `<div class="pa-kpi ${k[2]}"><b>${esc(k[0])}</b><span>${esc(k[1])}</span></div>`).join("")}</div>

        <div class="grid2 pa-charts">
          <div class="card"><span class="eyebrow">Regalías de CTeI por destino · % del total</span>
            <p class="pa-leg"><span><i class="h"></i>Histórico ($7,31 billones)</span><span><i class="r"></i>Escenario de rebalanceo 2027-2028</span></p>
            <div class="pa-db">${D.sgr.map(r => `<div class="pa-db-r"><span>${esc(r[0])}</span><div class="pa-db-t"><i class="h" style="left:${r[1] / 45 * 100}%"></i><i class="r" style="left:${r[2] / 45 * 100}%"></i><em style="left:${Math.min(r[1], r[2]) / 45 * 100}%;width:${Math.abs(r[2] - r[1]) / 45 * 100}%"></em></div><b>${fmt(r[1])} % → ${fmt(r[2])} %</b></div>`).join("")}</div>
            <p class="muted cf-p">Por cada $100 de regalías para ciencia, hoy $3,30 llegan a transferencia tecnológica; el escenario del Ministerio los lleva a $20 sin bajar de 28 % la I+D experimental.</p>
          </div>
          <div class="card"><span class="eyebrow">Proyectos de CTeI ante el OCAD · último bienio</span>
            <div class="pa-fun">${D.embudo.map(e => `<div style="width:${Math.max(6, e[1] / eMax * 100)}%" class="${e[1] === 1 ? "last" : ""}"><b>${fmt(e[1])}</b><span>${esc(e[0])}</span></div>`).join("")}</div>
            <p class="muted cf-p">Lo aprobado sí se ejecuta (84 % a 85 % histórico): el cuello está en la aprobación. Hay 256 proyectos represados por $4,29 billones y una cartera en Fase 3 de 26 proyectos por $205.820 millones.</p>
          </div>
        </div>

        <div class="grid2 pa-charts">
          <div class="card"><span class="eyebrow">Índice Global de Innovación 2026 · Colombia</span>
            <div class="pa-gii">
              <div><span>Insumos</span><i style="width:${D.gii.insumos / 40 * 100}%"></i><b>${fmt(D.gii.insumos)}</b></div>
              <div><span>Resultados</span><i class="o" style="width:${D.gii.resultados / 40 * 100}%"></i><b>${fmt(D.gii.resultados)}</b></div>
            </div>
            <p class="muted cf-p">Colombia absorbe tecnología como un país del Top 20 en varios insumos, pero pierde 45 % al convertirla en resultados: puesto ${D.gii.puesto} de 139 economías. Las universidades ejecutan 66,4 % de la I+D y las empresas 15,6 %.</p>
          </div>
          <div class="card"><span class="eyebrow">El valle de la muerte · actores vigentes por etapa</span>
            <div class="pa-trl">${D.actores.map(a => `<div class="${a[1] === 0 ? "z" : ""}"><b>${a[1]}</b><span>${esc(a[0])}</span><em>${esc(a[2])}</em></div>`).join("")}</div>
            <p class="muted cf-p">Los instrumentos cubren la investigación (TRL 1 a 5) y el mercado pide tecnología lista (TRL 7 a 9). En el tramo intermedio faltan prototipado, validación, propiedad intelectual y alianzas universidad-empresa.</p>
          </div>
        </div>
        <p class="cf-src">Fuente: ${esc(D.fuente)}, con base en ScienTI, OCAD de CTeI del SGR, OMPI GII 2026, SNIES, ONAC y Resolución 0957 de 2021.</p>
      </div>
    </section>

    <section class="band white" aria-labelledby="pa-h2">
      <div class="wrap">
        <div class="shead"><span class="n">02</span><div><h2 id="pa-h2">El Eje Cafetero en el balance nacional</h2><p>Caldas, Risaralda y Quindío: perfiles distintos que se complementan</p></div></div>
        <div class="grid3 pa-reg">${D.region.map(r => `<div class="card" style="--c:${r.c}"><h3>${esc(r.d)}</h3><p><span class="pa-tag l">Luz</span>${esc(r.luz)}</p><p><span class="pa-tag s">Sombra</span>${esc(r.sombra)}</p></div>`).join("")}</div>
        <div class="grid2 pa-charts">
          <div class="card"><span class="eyebrow">Saldo neto de investigadores por departamento</span>${div(D.talento, tMax, "")}
            <p class="muted cf-p">Tres polos absorben 3.032 científicos formados en las regiones. Formar investigadores sin empresas ni laboratorios que los reciban termina subsidiando a las capitales.</p></div>
          <div class="card"><span class="eyebrow">Cambio de puesto al medir ciencia y exportaciones (Modelo 5D)</span>${div(D.modelo5d, mMax, "")}
            <p class="muted cf-p">El Modelo 5D del Ministerio (ciencia, diseños, patentes, exportaciones y marcas) reordena el mapa: Risaralda sube y Quindío baja. Caldas debe pedir su ficha 5D para identificar su propio eslabón roto.</p></div>
        </div>
        <p class="pa-lead">${esc(D.regionLectura)}</p>
        <p class="cf-src">Fuentes: ${esc(D.fuente)}; ${esc(D.fuenteCaldas)}.</p>
      </div>
    </section>

    <section class="band" aria-labelledby="pa-h3">
      <div class="wrap">
        <div class="shead"><span class="n">03</span><div><h2 id="pa-h3">Retos y debilidades de Caldas frente al país</h2><p>Cada barrera nacional y cómo se expresa en el departamento</p></div></div>
        <div class="pa-retos">
          <div class="pa-rt-h"><span>Barrera</span><span>En Colombia</span><span>En Caldas</span></div>
          ${D.retos.map(r => `<div class="pa-rt ${r[3]}"><b>${esc(r[0])}</b><p>${esc(r[1])}</p><p>${esc(r[2])}</p></div>`).join("")}
        </div>
        <p class="cf-src">Fuentes: ${esc(D.fuente)}; ${esc(D.fuenteCaldas)}. El color indica la urgencia para Caldas: alta, media o una fortaleza que conviene aprovechar.</p>
      </div>
    </section>

    <section class="band white" aria-labelledby="pa-h4">
      <div class="wrap">
        <div class="shead"><span class="n">04</span><div><h2 id="pa-h4">Las tres necesidades del Ministerio y la respuesta de Caldas</h2><p>Lo que pide el diagnóstico nacional y lo que ya trae el Plan de Acción</p></div></div>
        <div class="grid3 pa-nec">${D.necesidades.map(n => `<div class="card"><b class="pa-n">${n.n}</b><h3>${esc(n.t)}</h3><p class="pa-min"><span>El país</span>${esc(n.min)}</p><p class="pa-cal"><span>Caldas</span>${esc(n.caldas)}</p><div class="pa-ps">${n.p.map(p => `<em>${p}</em>`).join("")}</div></div>`).join("")}</div>
      </div>
    </section>

    <section class="band" aria-labelledby="pa-h5">
      <div class="wrap">
        <div class="shead"><span class="n">05</span><div><h2 id="pa-h5">Qué aporta cada producto del convenio</h2><p>Al fortalecimiento del departamento y a la región</p></div></div>
        <div class="pa-prod">
          <div class="pa-pr-h"><span>Producto</span><span>Aporte a Caldas</span><span>Aporte al Eje Cafetero</span></div>
          ${D.productos.map(p => `<div class="pa-pr"><div><b>${p[0]}</b><span>${esc(p[1])}</span></div><p>${esc(p[2])}</p><p>${esc(p[3])}</p></div>`).join("")}
        </div>
        <p class="cf-src">Los nueve productos se pueden descargar en <a href="#contexto">Documentación</a>.</p>
      </div>
    </section>

    <section class="band white" aria-labelledby="pa-h6">
      <div class="wrap">
        <div class="shead"><span class="n">06</span><div><h2 id="pa-h6">Cómo dinamizar el ecosistema</h2><p>Ocho recomendaciones para generar más y mejores dinámicas de CTeI desde Caldas</p></div></div>
        <ol class="pa-rec">${D.recomendaciones.map(r => `<li><h3>${esc(r[0])}</h3><p>${esc(r[1])}</p></li>`).join("")}</ol>
        <p class="cf-src">Recomendaciones elaboradas a partir del balance del Ministerio y de los productos del convenio. Se ajustarán con la validación del CODECTI.</p>
      </div>
    </section>`;
  }

  return { render };
})();
