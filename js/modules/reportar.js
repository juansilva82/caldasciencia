/**
 * Reporte de indicadores del Plan de Acción (responsables de línea) y validación (Unidad de CTeI).
 * Servidor: Apps Script v3 (acciones seg_*). Sin servidor, o con ?demo=1, funciona con datos de prueba
 * guardados solo en este navegador.
 */
"use strict";

window.CC_REP = (function () {
  const CFG = window.CC_CONFIG || {};
  const API = (CFG.apiUrl || "").trim();
  const DEMO = !API || /[?&]demo=1\b/.test(location.search);
  const TK = DEMO ? "cc.seg.demo.tok" : "cc.seg.tok";
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const LOC = window.CC_LANG === "en" ? "en-US" : "es-CO";
  const fdate = d => d ? new Date(String(d).slice(0, 10) + "T12:00:00").toLocaleDateString(LOC, { day: "numeric", month: "short", year: "numeric" }) : "–";
  const fdt = d => d ? new Date(d).toLocaleString(LOC, { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "–";
  const fnum = v => v == null || v === "" || isNaN(v) ? "–" : Number(v).toLocaleString("es-CO", { maximumFractionDigits: 2 });
  const sp = s => `<span>${s}</span>`;
  const ss = { get: k => { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { v == null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, v); } catch (e) {} } };
  const EST = {
    pendiente: ["Pendiente de validación", "#d39a1c"],
    aprobado: ["Aprobado y publicado", "#2f8a4c"],
    devuelto: ["Devuelto para ajuste", "#b8432f"],
    reemplazado: ["Reemplazado", "#9aa6b5"]
  };
  const CORTES = (() => { const o = []; for (let y = 2027; y <= 2033; y++) o.push(y + "-06-30", y + "-12-31"); return o; })();

  let tok = ss.get(TK), perfil = null, reportes = [], bitacora = [], tab = "", msg = "", el = null;

  /* ---------------- servidor ---------------- */
  async function call(body) {
    if (DEMO) return demoCall(body);
    const r = await fetch(API, { method: "POST", body: JSON.stringify(body) });
    const j = await r.json();
    if (j && j.ok === false && j.error === "Acción no válida") j.error = "El servidor aún no tiene activado el seguimiento (Apps Script versión 3).";
    return j;
  }

  /* ---------------- modo demostración ---------------- */
  const DK = "cc.seg.demo";
  const DUS = {
    "demo-agro": { nombre: "Responsable de prueba", entidad: "Secretaría de Agricultura", rol: "reporta", lineas: ["L-1", "L-5"] },
    "demo-salud": { nombre: "Responsable de prueba", entidad: "Dirección Territorial de Salud", rol: "reporta", lineas: ["L-12"] },
    "demo-unidad": { nombre: "Validador de prueba", entidad: "Unidad de CTeI · SDEI", rol: "valida", lineas: ["todas"] }
  };
  function demoSeed() {
    const X = window.CC_SEG_VIEW ? window.CC_SEG_VIEW._indicadores(true) : [];
    // Valor = línea base + f × (avance esperado al 30 de junio de 2027), para mostrar los tres colores del semáforo
    const T = d => new Date(d + "T12:00:00").getTime();
    const pick = (key, f) => {
      const x = X.find(z => z.key === key);
      if (!x || x.base == null || x.metas[0][1] == null) return null;
      const fr = Math.min(1, (T("2027-06-30") - T(x.by + "-12-31")) / (T("2027-12-31") - T(x.by + "-12-31")));
      return +(x.base + (x.metas[0][1] - x.base) * fr * f).toFixed(1);
    };
    const now = Date.now(), iso = m => new Date(now - m * 6e4).toISOString();
    const R = [];
    const add = (key, usr, f, estado, extra) => { const v = pick(key, f); if (v == null) return; const x = X.find(z => z.key === key);
      R.push(Object.assign({ id: "d" + R.length, creado: iso(600 - R.length * 30), usuario: usr, entidad: DUS[usr].entidad, clave_indicador: key, linea: key.split("|")[0], indicador: x.i[1], fecha_corte: "2027-06-30", valor: v, fuente: DUS[usr].entidad, soporte: "", nota: "", estado, validado_por: estado === "pendiente" ? "" : "demo-unidad", validado_en: estado === "pendiente" ? "" : iso(400 - R.length * 20), comentario: "" }, extra || {})); };
    add("L-1|0", "demo-agro", 1.02, "aprobado");
    add("L-5|0", "demo-agro", 0.8, "aprobado");
    add("L-12|0", "demo-salud", 0.55, "aprobado");
    add("L-1|1", "demo-agro", 0.95, "pendiente", { nota: "Dato preliminar del primer semestre.", soporte: "https://www.caldas.gov.co" });
    add("L-12|1", "demo-salud", 0.7, "pendiente");
    add("L-5|1", "demo-agro", 0.9, "devuelto", { comentario: "Falta adjuntar el enlace al soporte de la fuente." });
    return { reportes: R, bitacora: [{ fecha: iso(700), usuario: "sistema", accion: "Datos de prueba creados", detalle: "" }] };
  }
  function demoDB() { try { const d = JSON.parse(localStorage.getItem(DK)); if (d && d.reportes) return d; } catch (e) {} const d = demoSeed(); demoSave(d); return d; }
  function demoSave(d) { try { localStorage.setItem(DK, JSON.stringify(d)); } catch (e) {} }
  function demoLog(d, u, a, det) { d.bitacora.push({ fecha: new Date().toISOString(), usuario: u, accion: a, detalle: det || "" }); }
  function demoCall(b) {
    const d = demoDB();
    const sesion = () => { const m = String(b.token || "").match(/^demo:(.+)$/); return m && DUS[m[1]] ? Object.assign({ usuario: m[1] }, DUS[m[1]]) : null; };
    if (b.action === "seg_login") {
      const usr = String(b.usuario || "").trim().toLowerCase();
      if (!DUS[usr] || b.clave !== "demo") { demoLog(d, usr, "Ingreso fallido"); demoSave(d); return { ok: false, error: "Usuario o contraseña incorrectos" }; }
      demoLog(d, usr, "Ingresó"); demoSave(d);
      return { ok: true, token: "demo:" + usr, perfil: Object.assign({ usuario: usr }, DUS[usr]) };
    }
    const u = sesion();
    if (!u) return { ok: false, error: "Sesión vencida", expirada: true };
    const puede = l => u.lineas[0] === "todas" || u.lineas.includes(l);
    if (b.action === "seg_logout") { demoLog(d, u.usuario, "Salió"); demoSave(d); return { ok: true }; }
    if (b.action === "seg_mis") return { ok: true, perfil: u, reportes: u.rol === "valida" ? d.reportes : d.reportes.filter(r => puede(r.linea)), bitacora: u.rol === "valida" ? d.bitacora.slice(-150).reverse() : undefined };
    if (b.action === "seg_reportar") {
      const m = String(b.key || "").match(/^(L-\d{1,2}|MAC)\|\d{1,2}$/);
      if (!m) return { ok: false, error: "Indicador no válido" };
      if (!puede(m[1])) return { ok: false, error: "No tiene permiso para reportar la línea " + m[1] };
      if (b.soporte && !/^https?:\/\//i.test(b.soporte)) return { ok: false, error: "El soporte debe ser un enlace que empiece por http" };
      d.reportes.filter(r => r.clave_indicador === b.key && r.fecha_corte === b.fecha && (r.estado === "pendiente" || r.estado === "devuelto")).forEach(r => { r.estado = "reemplazado"; });
      d.reportes.push({ id: "d" + Date.now(), creado: new Date().toISOString(), usuario: u.usuario, entidad: u.entidad, clave_indicador: b.key, linea: m[1], indicador: b.indicador, fecha_corte: b.fecha, valor: +b.valor, fuente: b.fuente, soporte: b.soporte || "", nota: b.nota || "", estado: "pendiente", validado_por: "", validado_en: "", comentario: "" });
      demoLog(d, u.usuario, "Envió reporte", b.key + " · corte " + b.fecha + " · valor " + b.valor); demoSave(d);
      return { ok: true };
    }
    if (b.action === "seg_validar") {
      if (u.rol !== "valida") return { ok: false, error: "Solo la Unidad de CTeI puede validar" };
      const r = d.reportes.find(x => x.id === b.id);
      if (!r || r.estado !== "pendiente") return { ok: false, error: "Este reporte ya no está pendiente" };
      if (b.decision === "devolver" && !b.comentario) return { ok: false, error: "Escriba el motivo de la devolución" };
      if (b.decision === "aprobar") d.reportes.filter(x => x.clave_indicador === r.clave_indicador && x.fecha_corte === r.fecha_corte && x.estado === "aprobado").forEach(x => { x.estado = "reemplazado"; });
      Object.assign(r, { estado: b.decision === "aprobar" ? "aprobado" : "devuelto", validado_por: u.usuario, validado_en: new Date().toISOString(), comentario: b.comentario || "" });
      demoLog(d, u.usuario, b.decision === "aprobar" ? "Aprobó" : "Devolvió", r.clave_indicador + " · corte " + r.fecha_corte); demoSave(d);
      return { ok: true };
    }
    if (b.action === "seg_clave") return { ok: false, error: "En el modo de demostración la contraseña es siempre «demo»." };
    return { ok: false, error: "Acción no válida" };
  }
  /** Mediciones aprobadas del modo demostración, para el tablero público. */
  function demoPublico() { return demoDB().reportes.filter(r => r.estado === "aprobado").map(r => ({ key: r.clave_indicador, fecha: r.fecha_corte, valor: r.valor, fuente: r.fuente, nota: r.nota })); }

  /* ---------------- datos del Plan ---------------- */
  function inds() { return window.CC_SEG_VIEW ? window.CC_SEG_VIEW._indicadores() : []; }
  const puedeLinea = l => perfil && (perfil.lineas[0] === "todas" || perfil.lineas.includes(l));
  function numIn(s) {
    s = String(s || "").trim().replace(/\s/g, "");
    if (!s) return NaN;
    if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(s)) s = s.replace(/\./g, "").replace(",", ".");
    else s = s.replace(",", ".");
    return /^-?\d+(\.\d+)?$/.test(s) ? parseFloat(s) : NaN;
  }

  /* ---------------- interfaz ---------------- */
  function render() {
    el = document.getElementById("rpBody");
    if (!el) return;
    if (!tok) return renderLogin();
    if (!perfil) { el.innerHTML = `<div class="wrap rp-load">Cargando…</div>`; return cargar(); }
    renderPanel();
  }

  async function cargar() {
    try {
      const j = await call({ action: "seg_mis", token: tok });
      if (!j.ok) { if (j.expirada) return salir("Su sesión venció. Ingrese de nuevo."); msg = j.error || "No se pudo cargar"; perfil = perfil || null; return renderLogin(); }
      perfil = j.perfil; reportes = j.reportes || []; bitacora = j.bitacora || [];
      if (!tab) tab = perfil.rol === "valida" ? "validar" : "indicadores";
      renderPanel();
    } catch (e) { msg = "No se pudo conectar con el servidor."; renderLogin(); }
  }

  function demoBox() {
    if (!DEMO) return "";
    return `<div class="rp-demo"><b>Modo de demostración</b><p>Los datos son de prueba y se guardan solo en este navegador. No llegan a la base de datos ni al tablero público real.</p>
      <ul><li><code>demo-agro</code> · responsable de las líneas L-1 y L-5</li><li><code>demo-salud</code> · responsable de la línea L-12</li><li><code>demo-unidad</code> · Unidad de CTeI (valida)</li></ul>
      <p>Contraseña para todos: <code>demo</code></p>
      <button type="button" class="btn small ghost" data-act="demo-reset">Restablecer datos de prueba</button></div>`;
  }

  function renderLogin() {
    el.innerHTML = `<section class="band white"><div class="wrap rp-login">
      <form class="card rp-form" id="rpLogin" autocomplete="on">
        <span class="eyebrow">Acceso de responsables</span>
        <h2>Ingresar</h2>
        ${msg ? `<p class="rp-msg err" role="alert">${esc(msg)}</p>` : ""}
        <label class="f">Usuario<input type="text" name="usuario" autocomplete="username" required autocapitalize="none" spellcheck="false"></label>
        <label class="f">Contraseña<input type="password" name="clave" autocomplete="current-password" required></label>
        <button class="btn lime" type="submit">Ingresar</button>
        <p class="muted rp-small">¿No tiene usuario? Solicítelo a la Secretaría Técnica del CODECTI (Unidad de CTeI de la Secretaría de Desarrollo, Empleo e Innovación).</p>
      </form>
      <div class="rp-how">
        <span class="eyebrow">Cómo funciona</span>
        <ol class="rp-steps">
          <li><b>1. Reporte</b><span>Cada responsable de línea registra el valor de sus indicadores en cada corte, con la fuente y el enlace al soporte.</span></li>
          <li><b>2. Validación</b><span>La Unidad de CTeI revisa cada dato y lo aprueba o lo devuelve con observaciones.</span></li>
          <li><b>3. Publicación</b><span>Los datos aprobados entran solos al tablero público y el semáforo se recalcula.</span></li>
        </ol>
        <p class="muted rp-small">Cortes semestrales: 30 de junio y 31 de diciembre. Todas las acciones quedan registradas en la bitácora.</p>
        ${demoBox()}
      </div>
    </div></section>`;
    msg = "";
    el.querySelector("#rpLogin").addEventListener("submit", async ev => {
      ev.preventDefault();
      const f = ev.target, b = f.querySelector("button[type=submit]");
      b.disabled = true; b.textContent = "Ingresando…";
      try {
        const j = await call({ action: "seg_login", usuario: f.usuario.value, clave: f.clave.value });
        if (!j.ok) { msg = j.error || "No fue posible ingresar"; return renderLogin(); }
        tok = j.token; ss.set(TK, tok); perfil = j.perfil; tab = "";
        cargar();
      } catch (e) { msg = "No se pudo conectar con el servidor."; renderLogin(); }
    });
    bindDemo();
  }

  function bindDemo() {
    const r = el.querySelector("[data-act=demo-reset]");
    if (r) r.addEventListener("click", () => { localStorage.removeItem(DK); demoDB(); msg = ""; if (window.CC_SEG_VIEW) window.CC_SEG_VIEW.cargar(true); render(); });
  }

  async function salir(m) {
    if (tok && !m) { try { await call({ action: "seg_logout", token: tok }); } catch (e) {} }
    tok = null; ss.set(TK, null); perfil = null; reportes = []; bitacora = []; tab = ""; msg = m || "";
    renderLogin();
  }

  function chip(e) { const s = EST[e] || [e, "#9aa6b5"]; return `<span class="rp-chip" style="--c:${s[1]}">${esc(s[0])}</span>`; }

  function renderPanel() {
    const val = perfil.rol === "valida";
    const pend = reportes.filter(r => r.estado === "pendiente");
    const mios = reportes.filter(r => r.usuario === perfil.usuario);
    const dev = mios.filter(r => r.estado === "devuelto");
    const tabs = val
      ? [["validar", `Por validar${pend.length ? ` <em>${pend.length}</em>` : ""}`], ["indicadores", "Reportar indicadores"], ["historial", "Historial de reportes"], ["bitacora", "Bitácora"]]
      : [["indicadores", `Mis indicadores${dev.length ? ` <em class="r">${dev.length}</em>` : ""}`], ["historial", "Mis reportes"]];
    el.innerHTML = `<section class="band white"><div class="wrap">
      ${DEMO ? `<p class="rp-demo-bar">Modo de demostración · datos de prueba guardados solo en este navegador</p>` : ""}
      <div class="rp-top">
        <div><b>${esc(perfil.nombre || perfil.usuario)}</b><span>${sp(esc(perfil.entidad))} · ${val ? sp("Validación (Unidad de CTeI)") : sp("Responsable de las líneas") + " " + sp(perfil.lineas.join(", "))}</span></div>
        <div class="rp-top-a"><button type="button" class="btn small ghost" data-act="clave">Cambiar contraseña</button><button type="button" class="btn small" data-act="salir">Salir</button></div>
      </div>
      <div id="rpClave"></div>
      ${msg ? `<p class="rp-msg ${/^✓/.test(msg) ? "ok" : "err"}" role="status">${esc(msg)}</p>` : ""}
      <div class="rp-tabs" role="tablist">${tabs.map(([k, t]) => `<button type="button" role="tab" data-tab="${k}" aria-selected="${tab === k}">${t}</button>`).join("")}</div>
      <div id="rpTab"></div>
    </div></section>`;
    msg = "";
    el.querySelectorAll("[data-tab]").forEach(b => b.addEventListener("click", () => { tab = b.dataset.tab; renderPanel(); }));
    el.querySelector("[data-act=salir]").addEventListener("click", () => salir());
    el.querySelector("[data-act=clave]").addEventListener("click", formClave);
    const T = el.querySelector("#rpTab");
    if (tab === "validar") tabValidar(T);
    else if (tab === "historial") tabHistorial(T);
    else if (tab === "bitacora") tabBitacora(T);
    else tabIndicadores(T);
  }

  function formClave() {
    const box = el.querySelector("#rpClave");
    if (box.innerHTML) { box.innerHTML = ""; return; }
    box.innerHTML = `<form class="card rp-clave"><div class="fields">
      <label class="f">Contraseña actual<input type="password" name="actual" autocomplete="current-password" required></label>
      <label class="f">Nueva contraseña (mínimo 8 caracteres)<input type="password" name="nueva" autocomplete="new-password" minlength="8" required></label></div>
      <div class="rp-row"><button class="btn small teal" type="submit">Guardar</button><span class="rp-out" role="status"></span></div></form>`;
    box.querySelector("form").addEventListener("submit", async ev => {
      ev.preventDefault();
      const f = ev.target, out = f.querySelector(".rp-out");
      const j = await call({ action: "seg_clave", token: tok, actual: f.actual.value, nueva: f.nueva.value }).catch(() => ({ ok: false, error: "No se pudo conectar con el servidor." }));
      if (j.ok) { msg = "✓ Contraseña actualizada."; renderPanel(); } else { out.textContent = j.error; out.className = "rp-out err"; }
    });
  }

  /* ---- Indicadores: formulario de reporte ---- */
  function tabIndicadores(T) {
    const X = inds().filter(x => puedeLinea(x.l.c));
    const porLinea = [];
    X.forEach(x => { let g = porLinea.find(g => g.l === x.l); if (!g) porLinea.push(g = { l: x.l, xs: [] }); g.xs.push(x); });
    const ult = key => reportes.filter(r => r.clave_indicador === key && r.estado !== "reemplazado").sort((a, b) => String(b.creado).localeCompare(String(a.creado)))[0];
    const aprob = key => reportes.filter(r => r.clave_indicador === key && r.estado === "aprobado").sort((a, b) => a.fecha_corte.localeCompare(b.fecha_corte)).pop();
    const proximo = (window.CC_SEG && window.CC_SEG.proximoCorte) || CORTES[0];
    T.innerHTML = `<p class="muted rp-intro">Elija el indicador, el corte y escriba el valor medido con su fuente. El dato queda pendiente hasta que la Unidad de CTeI lo valide; si lo devuelve, verá aquí el motivo y podrá corregirlo.</p>
      ${perfil.rol === "valida" ? `<p class="muted rp-small">Como validador puede registrar datos de cualquier línea, pero otra persona de la Unidad debe aprobarlos.</p>` : ""}
      <div class="rp-lines">${porLinea.map(g => `<article class="rp-l"><header><b>${esc(g.l.c)}</b><h3>${esc(g.l.n)}</h3></header>
        ${g.xs.map(x => { const u = ult(x.key), a = aprob(x.key); return `<div class="rp-i" data-key="${esc(x.key)}">
          <div class="rp-i-h">
            <div><b>${esc(x.i[1])}</b><small>${ctx(x)}</small>
              ${a ? `<small>${sp("Último dato publicado:")} <b>${fnum(a.valor)}</b> · ${sp("Corte")} ${sp(fdate(a.fecha_corte))}</small>` : ""}
              ${u && u.estado !== "aprobado" ? `<small>${chip(u.estado)} <b>${fnum(u.valor)}</b> · ${sp("Corte")} ${sp(fdate(u.fecha_corte))}${u.comentario ? ` · <i>«${esc(u.comentario)}»</i>` : ""}</small>` : ""}
            </div>
            <button type="button" class="btn small ${u && u.estado === "devuelto" ? "danger" : "teal"}" data-act="abrir">${u && u.estado === "devuelto" ? "Corregir" : "Reportar"}</button>
          </div>
          <form class="rp-f" hidden>
            <div class="fields g4">
              <label class="f">Corte<select name="fecha">${CORTES.map(c => `<option value="${c}" ${c === ((u && u.estado === "devuelto") ? u.fecha_corte : proximo) ? "selected" : ""}>${fdate(c)}</option>`).join("")}</select></label>
              <label class="f">Valor medido <span class="req">*</span><input type="text" name="valor" inputmode="decimal" required value="${u && u.estado === "devuelto" ? esc(String(u.valor).replace(".", ",")) : ""}" placeholder="Ej.: 12,5"></label>
              <label class="f">Fuente del dato <span class="req">*</span><input type="text" name="fuente" maxlength="200" required value="${u && u.estado === "devuelto" ? esc(u.fuente) : ""}" placeholder="Entidad, sistema o informe"></label>
              <label class="f">Enlace al soporte<input type="url" name="soporte" maxlength="400" value="${u && u.estado === "devuelto" ? esc(u.soporte) : ""}" placeholder="https://…"></label>
            </div>
            <label class="f">Nota o explicación (opcional)<textarea name="nota" maxlength="600" rows="2" placeholder="Contexto del dato, cambios de método o retrasos">${u && u.estado === "devuelto" ? esc(u.nota) : ""}</textarea></label>
            <div class="rp-row"><button class="btn small lime" type="submit">Enviar para validación</button><button class="btn small ghost" type="button" data-act="cerrar">Cancelar</button><span class="rp-out" role="status"></span></div>
          </form>
        </div>`; }).join("")}
      </article>`).join("") || `<p class="muted">No tiene indicadores asignados. Escriba a la Secretaría Técnica del CODECTI.</p>`}</div>`;
    T.querySelectorAll(".rp-i").forEach(box => {
      const f = box.querySelector("form");
      box.querySelector("[data-act=abrir]").addEventListener("click", () => { f.hidden = !f.hidden; if (!f.hidden) f.valor.focus(); });
      f.querySelector("[data-act=cerrar]").addEventListener("click", () => { f.hidden = true; });
      f.addEventListener("submit", async ev => {
        ev.preventDefault();
        const out = f.querySelector(".rp-out"), b = f.querySelector("button[type=submit]");
        const v = numIn(f.valor.value);
        if (isNaN(v)) { out.textContent = "Escriba un número válido (use coma para decimales)."; out.className = "rp-out err"; return; }
        const x = inds().find(z => z.key === box.dataset.key);
        b.disabled = true; out.textContent = "Enviando…"; out.className = "rp-out";
        const j = await call({ action: "seg_reportar", token: tok, key: box.dataset.key, indicador: x ? x.i[1] : "", fecha: f.fecha.value, valor: v, fuente: f.fuente.value.trim(), soporte: f.soporte.value.trim(), nota: f.nota.value.trim() }).catch(() => ({ ok: false, error: "No se pudo conectar con el servidor." }));
        b.disabled = false;
        if (j.ok) { msg = "✓ Reporte enviado. Queda pendiente de validación por la Unidad de CTeI."; await cargar(); }
        else if (j.expirada) salir("Su sesión venció. Ingrese de nuevo.");
        else { out.textContent = j.error || "No se pudo enviar"; out.className = "rp-out err"; }
      });
    });
  }

  /* ---- Validación ---- */
  function ctx(x) { return `${sp("Base")} ${sp(esc(x.i[2]))} · ${sp("Meta 2027")} ${sp(esc(x.i[3]))} · ${sp("Meta 2030")} ${sp(esc(x.i[4]))}`; }
  function contexto(r) {
    const x = inds().find(z => z.key === r.clave_indicador);
    return x ? ctx(x) : "";
  }
  function soporte(r) { return /^https?:\/\//i.test(r.soporte || "") ? `<a href="${esc(r.soporte)}" target="_blank" rel="noopener noreferrer">Ver soporte ↗</a>` : `<span class="muted">Sin enlace al soporte</span>`; }

  function tabValidar(T) {
    const P = reportes.filter(r => r.estado === "pendiente").sort((a, b) => String(a.creado).localeCompare(String(b.creado)));
    T.innerHTML = P.length ? `<p class="muted rp-intro">Revise que el valor sea coherente con la línea base y la meta, que la fuente sea oficial y que el soporte esté disponible. Al aprobar, el dato se publica en el tablero.</p>
      <div class="rp-val">${P.map(r => `<article class="card rp-v" data-id="${esc(r.id)}">
        <header><b>${esc(r.linea)}</b><h3>${esc(r.indicador || r.clave_indicador)}</h3></header>
        <p class="rp-ctx">${contexto(r)}</p>
        <div class="rp-v-d"><span>Valor reportado<b>${fnum(r.valor)}</b></span><span>Corte<b>${fdate(r.fecha_corte)}</b></span><span>Reportó<b>${esc(r.entidad || r.usuario)}</b></span><span>Fecha de registro<b>${fdt(r.creado)}</b></span></div>
        <p class="rp-src"><b>Fuente:</b> ${sp(esc(r.fuente))} · ${soporte(r)}</p>
        ${r.nota ? `<p class="rp-note">«${esc(r.nota)}»</p>` : ""}
        ${r.usuario === perfil.usuario ? `<p class="rp-msg">Usted registró este dato: debe validarlo otra persona de la Unidad.</p>` : `
        <label class="f">Observación (obligatoria para devolver)<textarea name="com" rows="2" maxlength="600"></textarea></label>
        <div class="rp-row"><button type="button" class="btn small lime" data-d="aprobar">Aprobar y publicar</button><button type="button" class="btn small danger" data-d="devolver">Devolver</button><span class="rp-out" role="status"></span></div>`}
      </article>`).join("")}</div>`
      : `<div class="rp-empty"><b>No hay reportes pendientes</b><span>Cuando un responsable de línea envíe un dato aparecerá aquí.</span></div>`;
    T.querySelectorAll(".rp-v [data-d]").forEach(b => b.addEventListener("click", async () => {
      const card = b.closest(".rp-v"), out = card.querySelector(".rp-out"), com = card.querySelector("textarea").value.trim();
      if (b.dataset.d === "devolver" && !com) { out.textContent = "Escriba el motivo de la devolución."; out.className = "rp-out err"; card.querySelector("textarea").focus(); return; }
      card.querySelectorAll("[data-d]").forEach(x => { x.disabled = true; });
      const j = await call({ action: "seg_validar", token: tok, id: card.dataset.id, decision: b.dataset.d, comentario: com }).catch(() => ({ ok: false, error: "No se pudo conectar con el servidor." }));
      if (j.ok) { msg = b.dataset.d === "aprobar" ? "✓ Dato aprobado y publicado en el tablero." : "✓ Reporte devuelto al responsable."; if (window.CC_SEG_VIEW) window.CC_SEG_VIEW.cargar(true); await cargar(); }
      else if (j.expirada) salir("Su sesión venció. Ingrese de nuevo.");
      else { out.textContent = j.error; out.className = "rp-out err"; card.querySelectorAll("[data-d]").forEach(x => { x.disabled = false; }); }
    }));
  }

  /* ---- Historial ---- */
  function tabHistorial(T) {
    const val = perfil.rol === "valida";
    const R = reportes.slice().sort((a, b) => String(b.creado).localeCompare(String(a.creado)));
    T.innerHTML = `<div class="rp-tools"><label class="pl-sel">Estado del reporte <select id="rpEst"><option value="">Todos</option>${Object.keys(EST).map(k => `<option value="${k}">${EST[k][0]}</option>`).join("")}</select></label>
      ${R.length ? `<button type="button" class="btn small ghost" data-act="csv">Descargar CSV</button>` : ""}</div>
      ${R.length ? `<div class="rp-tw"><table class="rp-t"><thead><tr><th>Registro</th><th>Indicador</th><th>Corte</th><th>Valor</th>${val ? "<th>Reportó</th>" : ""}<th>Estado del reporte</th><th>Observación</th></tr></thead><tbody>
      ${R.map(r => `<tr data-e="${esc(r.estado)}"><td>${fdt(r.creado)}</td><td><b>${esc(r.linea)}</b> ${sp(esc(r.indicador || r.clave_indicador))}</td><td>${fdate(r.fecha_corte)}</td><td class="n">${fnum(r.valor)}</td>${val ? `<td>${esc(r.entidad || r.usuario)}</td>` : ""}<td>${chip(r.estado)}</td><td>${esc(r.comentario || "")}</td></tr>`).join("")}
      </tbody></table></div>` : `<div class="rp-empty"><b>Aún no hay reportes</b><span>Los datos que envíe aparecerán aquí con su estado.</span></div>`}`;
    const s = T.querySelector("#rpEst");
    s.addEventListener("change", () => T.querySelectorAll("tbody tr").forEach(tr => { tr.hidden = !!s.value && tr.dataset.e !== s.value; }));
    const c = T.querySelector("[data-act=csv]");
    if (c) c.addEventListener("click", () => {
      const cols = ["creado", "usuario", "entidad", "clave_indicador", "linea", "indicador", "fecha_corte", "valor", "fuente", "soporte", "nota", "estado", "validado_por", "validado_en", "comentario"];
      const q = v => { v = String(v ?? ""); if (/^[=+\-@]/.test(v)) v = "'" + v; return /[;"\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
      const csv = "﻿" + [cols.join(";")].concat(R.map(r => cols.map(k => q(k === "valor" ? String(r[k]).replace(".", ",") : r[k])).join(";"))).join("\n");
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
      a.download = "reportes_seguimiento_plan_ctei.csv"; document.body.appendChild(a); a.click(); a.remove();
    });
  }

  function tabBitacora(T) {
    T.innerHTML = bitacora.length ? `<div class="rp-tw"><table class="rp-t"><thead><tr><th>Fecha</th><th>Usuario</th><th>Acción</th><th>Detalle</th></tr></thead><tbody>
      ${bitacora.map(b => `<tr><td>${fdt(b.fecha)}</td><td>${esc(b.usuario)}</td><td>${esc(b.accion)}</td><td>${esc(b.detalle)}</td></tr>`).join("")}</tbody></table></div>
      <p class="muted rp-small">Últimos 150 movimientos. El registro completo está en la hoja seg_bitacora.</p>`
      : `<div class="rp-empty"><b>Sin movimientos</b></div>`;
  }

  return { render, DEMO, demoPublico };
})();
