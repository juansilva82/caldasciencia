/**
 * Selector de idioma · Language switcher (ES / EN)
 * Traduce la interfaz en el navegador a partir del diccionario js/i18n-en.js.
 * Los valores que se envían en la consulta (atributos value) no se traducen,
 * de modo que las respuestas siempre llegan en español a la base de datos.
 */
"use strict";

(function () {
  var KEY = "cc.lang";
  var NUM = /\d+(?:[.,]\d+)*/g;
  var ATTRS = ["placeholder", "title", "aria-label", "alt"];
  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1, CODE: 1 };

  function lsGet() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function lsSet(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  var q = (location.search.match(/[?&]lang=(en|es)\b/) || [])[1];
  if (q) lsSet(q);
  var stored = q || lsGet();
  var lang = stored === "en" ? "en" : "es";
  window.CC_LANG = lang;
  document.documentElement.lang = lang;

  var EN = null;
  var setByUs = new WeakMap();
  var observer = null;

  /* Spanish number format (1.274,5) → English (1,274.5) */
  function fmtNum(s) {
    var parts = s.split(","), int = parts[0];
    // "1.274.802" (miles) → "1,274,802"; "4.0" o "36.84" ya son decimales y se dejan igual
    if (/^\d{1,3}(\.\d{3})+$/.test(int)) int = int.replace(/\./g, ",");
    return parts.length > 1 ? int + "." + parts.slice(1).join("") : int;
  }
  function ordinals(s) {
    return s.replace(/\b(\d+)(st|nd|rd|th)\b/g, function (m, n) {
      var a = +n % 100, b = +n % 10;
      var suf = (a >= 11 && a <= 13) ? "th" : b === 1 ? "st" : b === 2 ? "nd" : b === 3 ? "rd" : "th";
      return n + suf;
    });
  }

  function tr(raw) {
    if (!EN || !raw) return null;
    var core = raw.replace(/\s+/g, " ").trim();
    if (!core) return null;
    if (!/[A-Za-zÁÉÍÓÚáéíóúÑñ]/.test(core)) {
      // Cifras sueltas ("10.331,2", "+8,5 %"): solo se ajusta el formato numérico
      if (!/\d[.,]\d/.test(core)) return null;
      var c2 = raw.replace(NUM, fmtNum);
      return c2 === raw ? null : c2;
    }
    var nums = [];
    var key = core.replace(NUM, function (m) { nums.push(m); return "{n}"; });
    var t = EN[key];
    if (t == null) return null;
    var i = 0;
    var out = t.replace(/\{n\}/g, function () { var n = nums[i++]; return n == null ? "" : fmtNum(n); });
    out = ordinals(out);
    var lead = raw.match(/^\s*/)[0], trail = raw.match(/\s*$/)[0];
    return lead + out + trail;
  }
  window.CC_T = function (s) { var r = tr(String(s)); return r == null ? s : r; };

  function skipEl(el) {
    for (var p = el; p && p.nodeType === 1; p = p.parentElement) {
      if (SKIP[p.tagName]) return true;
      if (p.hasAttribute("data-noi18n") || p.getAttribute("translate") === "no") return true;
    }
    return false;
  }

  function doText(n) {
    var v = n.nodeValue;
    if (setByUs.get(n) === v) return;
    var p = n.parentElement;
    if (!p || skipEl(p)) return;
    var r = tr(v);
    if (r != null && r !== v) { n.nodeValue = r; setByUs.set(n, r); }
  }
  function doAttrs(el) {
    if (skipEl(el)) return;
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i];
      if (!el.hasAttribute(a)) continue;
      var v = el.getAttribute(a), r = tr(v);
      if (r != null && r !== v) el.setAttribute(a, r);
    }
  }
  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { doText(root); return; }
    if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
    if (root.nodeType === 1) doAttrs(root);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    var n;
    while ((n = w.nextNode())) {
      if (n.nodeType === 3) doText(n); else doAttrs(n);
    }
  }

  function translateMeta() {
    var t = tr(document.title); if (t) document.title = t;
    ["description", "og:title", "og:description"].forEach(function (k) {
      var m = document.querySelector('meta[name="' + k + '"],meta[property="' + k + '"]');
      if (!m) return;
      var r = tr(m.getAttribute("content")); if (r) m.setAttribute("content", r);
    });
  }

  function start() {
    if (observer || !EN) return;
    walk(document.documentElement);
    translateMeta();
    observer = new MutationObserver(function (list) {
      for (var i = 0; i < list.length; i++) {
        var m = list[i];
        if (m.type === "childList") {
          for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]);
        } else if (m.type === "characterData") {
          doText(m.target);
        } else if (m.type === "attributes") {
          doAttrs(m.target);
        }
      }
    });
    observer.observe(document.documentElement, {
      childList: true, subtree: true, characterData: true,
      attributes: true, attributeFilter: ATTRS
    });
    var _alert = window.alert;
    window.alert = function (msg) { return _alert.call(window, window.CC_T(msg)); };
  }

  function reveal() { document.documentElement.classList.remove("cc-i18n-wait"); }

  /* ---------- Carga del diccionario ---------- */
  if (lang === "en") {
    document.documentElement.classList.add("cc-i18n-wait");
    setTimeout(reveal, 2500); // nunca dejar la página oculta
    var s = document.createElement("script");
    s.src = "js/i18n-en.js?v=1";
    s.onload = function () {
      EN = window.CC_EN || {};
      if (document.readyState === "loading") {
        // Traduce lo que ya está en el documento y sigue traduciendo lo que llegue.
        start();
      } else {
        start();
        requestAnimationFrame(reveal);
      }
    };
    s.onerror = reveal;
    document.head.appendChild(s);
    document.addEventListener("DOMContentLoaded", function () {
      if (EN) { walk(document.body); requestAnimationFrame(reveal); }
    });
  }

  /* ---------- Cambio de idioma ---------- */
  function setLang(v) {
    lsSet(v);
    if (v === lang) { closeSplash(); return; }
    var u = location.href.replace(/([?&])lang=(en|es)\b&?/, "$1").replace(/[?&]$/, "");
    if (u === location.href) location.reload(); else location.replace(u);
  }
  window.CC_SET_LANG = setLang;

  function closeSplash() {
    var sp = document.getElementById("langSplash");
    if (!sp) return;
    sp.classList.add("out");
    document.documentElement.classList.remove("cc-splash-open");
    setTimeout(function () { sp.remove(); }, 350);
  }

  function buildSwitch() {
    var box = document.getElementById("langSwitch");
    if (!box) return;
    box.querySelectorAll("button[data-lang]").forEach(function (b) {
      var on = b.getAttribute("data-lang") === lang;
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
    });
  }

  function buildSplash() {
    if (stored === "en" || stored === "es") return;
    var d = document.createElement("div");
    d.id = "langSplash";
    d.className = "lang-splash";
    d.setAttribute("role", "dialog");
    d.setAttribute("aria-modal", "true");
    d.setAttribute("aria-labelledby", "langSplashT");
    d.setAttribute("data-noi18n", "");
    d.innerHTML =
      '<div class="ls-card">' +
        '<img src="img/cdter.png" alt="CDTER" width="169" height="42">' +
        '<p class="ls-kicker">Caldas Ciencia · Plan de Acción CTeI</p>' +
        '<h2 id="langSplashT">Bienvenido <span>·</span> Welcome</h2>' +
        '<p class="ls-sub">Elija el idioma para explorar la plataforma<br><i>Choose the language to explore the platform</i></p>' +
        '<div class="ls-btns">' +
          '<button type="button" data-lang="es"><b>Español</b><small>Continuar en español</small></button>' +
          '<button type="button" data-lang="en"><b>English</b><small>Continue in English</small></button>' +
        '</div>' +
        '<p class="ls-note">Puede cambiarlo cuando quiera en el botón ES | EN del encabezado · <i>You can switch at any time with the ES | EN button in the header</i></p>' +
      '</div>';
    document.body.appendChild(d);
    document.documentElement.classList.add("cc-splash-open");
    d.querySelectorAll("button[data-lang]").forEach(function (b) {
      b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
    });
    setTimeout(function () { var f = d.querySelector("button"); if (f) f.focus(); }, 60);
  }

  document.addEventListener("DOMContentLoaded", function () {
    buildSwitch();
    buildSplash();
  });
})();
