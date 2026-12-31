/*! Madae Studio free-tool toolkit — 2026-12-31
 *
 * One progressive script for every calculator on hmadae.github.io/tools/.
 * Adds the things a one-off calculator does not have:
 *   1. Saved scenarios (localStorage) — name the numbers, load them next visit
 *   2. A vs B compare — every result card with the delta between A and now
 *   3. Goal seek — type the result you want, pick the input to move, get the value
 *   4. Share link built from the current inputs (also for the first-generation tools)
 *   5. CSV download (when the page exposes its own csvExport through window.__tkHook)
 *   6. "Welcome back" restore of the numbers from the last visit
 *
 * It never re-implements the page's maths: every number is read from the
 * .stat cards the page already renders, and every input is written into the
 * page's own inputs and fires the page's own input/change listeners.
 * It only boots when #calculator holds fields and .calc-out holds .stat cards.
 */
(function () {
  "use strict";
  if (window.__madaeToolkit) return;

  var PATH = (location.pathname || "").split("/");
  var SLUG = (PATH[PATH.length - 1] || "tool").replace(/\.html?$/i, "") || "tool";
  var K_SCEN = "madae.tk.v1." + SLUG + ".scenarios";
  var K_LAST = "madae.tk.v1." + SLUG + ".last";
  var K_SESS = "madae.tk.v1." + SLUG + ".dismissed";
  var MAX_SCEN = 12;
  var HOOK = window.__tkHook || null;

  var root = null, out = null, panel = null;
  var fields = [];
  var busy = false;
  var saveTimer = null;
  var lastA = null;
  var pendingApply = null;
  var pendingLast = null;

  function $(id) { return document.getElementById(id); }
  function txt(s) { return String(s == null ? "" : s).replace(/\s+/g, " ").replace(/^\s+|\s+$/g, ""); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function lsGet(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { window.localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  function ssGet(k) { try { return window.sessionStorage.getItem(k); } catch (e) { return null; } }
  function ssSet(k, v) { try { window.sessionStorage.setItem(k, v); } catch (e) {} }

  // ------------------------------------------------------------------ numbers
  function parseNum(raw) {
    if (raw == null) return null;
    var t = String(raw).replace(/\u2212/g, "-").replace(/[\u00a0\u2009\u202f]/g, " ");
    t = t.replace(/^\s+|\s+$/g, "");
    if (!t || t === "—" || t === "-" || t === "–") return null;
    var m = /^([+\-])?\s*(\$)?\s*([+\-])?\s*([0-9][0-9,]*(?:\.[0-9]+)?)\s*(%|×|x)?$/.exec(t);
    if (!m) return null;
    var v = parseFloat(m[4].replace(/,/g, ""));
    if (!isFinite(v)) return null;
    if ((m[1] === "-" || m[3] === "-") && v !== 0) v = -v;
    var unit = m[5] || "";
    if (unit === "x") unit = "×";
    var dec = m[4].indexOf(".") >= 0 ? m[4].split(".")[1].length : 0;
    return { v: v, money: !!m[2], unit: unit, dec: Math.min(dec, 2), raw: t };
  }
  function fmtAbs(v, dec) {
    var neg = v < 0;
    v = Math.abs(v);
    var s = v.toFixed(dec);
    var p = s.split(".");
    p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return (neg ? "−" : "") + p.join(".");
  }
  function fmtDelta(a, b) {
    var d = b.v - a.v;
    if (Math.abs(d) < 1e-9) return { text: "0", dir: 0 };
    var sign = d > 0 ? "+" : "−";
    var ad = Math.abs(d);
    var text;
    if (a.unit === "%") text = sign + ad.toFixed(2) + " pp";
    else if (a.unit === "×") text = sign + ad.toFixed(2) + "×";
    else if (a.money) text = sign + "$" + fmtAbs(ad, 2);
    else text = sign + fmtAbs(ad, a.dec > 0 ? Math.min(4, Math.max(a.dec, 1)) : (ad >= 1 ? 0 : 2));
    return { text: text, dir: d > 0 ? 1 : -1 };
  }
  function fmtMetric(v, sample) {
    if (!isFinite(v)) return "—";
    var dec = sample && sample.dec !== undefined ? sample.dec : 2;
    var sign = v < 0 ? "−" : "";
    var body = fmtAbs(Math.abs(v), Math.max(dec, 2));
    if (sample && sample.money) return sign + "$" + body;
    if (sample && sample.unit === "%") return sign + body + "%";
    if (sample && sample.unit === "×") return sign + body + "×";
    return sign + body;
  }
  function fmtStep(v, step) {
    var dec = 0;
    if (step < 1) {
      var s = String(step);
      dec = s.indexOf(".") >= 0 ? s.split(".")[1].length : 2;
    }
    dec = Math.min(Math.max(dec, 0), 4);
    var r = Number(Math.abs(v).toFixed(dec));
    var p = String(r).split(".");
    p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return (v < 0 ? "−" : "") + p.join(".");
  }
  function fmtWhen(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return "";
    function p(n) { return n < 10 ? "0" + n : "" + n; }
    return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()) + " " + p(d.getHours()) + ":" + p(d.getMinutes());
  }

  // ------------------------------------------------------------------ fields
  function isField(el) {
    if (!el || !el.id) return false;
    var tag = el.tagName ? el.tagName.toLowerCase() : "";
    if (tag !== "input" && tag !== "select" && tag !== "textarea") return false;
    var t = (el.getAttribute("type") || (tag === "input" ? "text" : "")).toLowerCase();
    if (t === "file" || t === "button" || t === "submit" || t === "reset" || t === "hidden" || t === "image") return false;
    if (el.disabled || el.readOnly) return false;
    if (out && out.contains(el)) return false;
    if (el.closest && el.closest(".tk-panel")) return false;
    return true;
  }
  function collectFields() {
    var arr = [], all = root.querySelectorAll("input,select,textarea");
    for (var i = 0; i < all.length; i++) if (isField(all[i])) arr.push(all[i]);
    return arr;
  }
  function labelOf(el) {
    var l = null;
    try { l = document.querySelector('label[for="' + String(el.id).replace(/"/g, '\\"') + '"]'); } catch (e) { l = null; }
    if (l) {
      var t = "";
      for (var i = 0; i < l.childNodes.length; i++) {
        var n = l.childNodes[i];
        if (n.nodeType === 3) t += n.nodeValue;
        else if (n.nodeType === 1 && n.tagName.toLowerCase() !== "span") t += n.textContent;
      }
      t = txt(t);
      if (t) return t;
      t = txt(l.textContent);
      if (t) return t;
    }
    return el.id.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/^./, function (c) { return c.toUpperCase(); });
  }
  function getState() {
    var s = {};
    for (var i = 0; i < fields.length; i++) {
      var el = fields[i];
      s[el.id] = (el.type === "checkbox") ? (el.checked ? "1" : "0") : String(el.value);
    }
    return s;
  }
  function fire(el) {
    try { el.dispatchEvent(new Event("input", { bubbles: true })); } catch (e) {}
    try { el.dispatchEvent(new Event("change", { bubbles: true })); } catch (e) {}
  }
  function setValue(el, v, fireEvt) {
    var t = (el.type || "").toLowerCase();
    if (t === "checkbox") {
      var c = (String(v) === "1" || String(v) === "true");
      if (el.checked === c) return false;
      el.checked = c;
    } else {
      if (String(el.value) === String(v)) return false;
      el.value = String(v);
    }
    if (fireEvt !== false) fire(el);
    return true;
  }
  function applyState(values, fireEvt) {
    var changed = 0;
    if (!values) return 0;
    for (var i = 0; i < fields.length; i++) {
      var el = fields[i];
      if (values[el.id] !== undefined) {
        if (setValue(el, values[el.id], fireEvt !== false)) changed++;
      }
    }
    return changed;
  }
  function sameState(a, b) {
    if (!a || !b) return false;
    for (var i = 0; i < fields.length; i++) {
      var id = fields[i].id;
      if (String(a[id] === undefined ? "" : a[id]) !== String(b[id] === undefined ? "" : b[id])) return false;
    }
    return true;
  }

  // ------------------------------------------------------------------ results
  function statNodes() {
    var all = out.querySelectorAll(".stat"), arr = [];
    for (var i = 0; i < all.length; i++) arr.push(all[i]);
    return arr;
  }
  function statValueNode(stat) { return stat.querySelector(".v") || stat; }
  function capture() {
    var els = statNodes(), stats = [];
    for (var i = 0; i < els.length; i++) {
      var kEl = els[i].querySelector(".k"), vEl = els[i].querySelector(".v");
      var label = kEl ? txt(kEl.textContent) : "Result " + (i + 1);
      var raw = vEl ? txt(vEl.textContent) : "";
      stats.push({ label: label, raw: raw, num: parseNum(raw) });
    }
    var pillEl = $("gate-pill");
    var gateTxt = pillEl ? txt(pillEl.textContent) : "";
    var gm = /(\d+)\s*(?:of|\/)\s*(\d+)/i.exec(gateTxt);
    var vEl2 = $("verdict-pill") || $("stage-pill");
    return {
      stats: stats,
      gateText: gateTxt,
      gatePass: gm ? parseInt(gm[1], 10) : null,
      gateTotal: gm ? parseInt(gm[2], 10) : null,
      verdict: vEl2 ? txt(vEl2.textContent) : ""
    };
  }
  function gatesShort(cap) {
    if (cap.gatePass !== null && cap.gateTotal !== null) return cap.gatePass + " of " + cap.gateTotal + " gates";
    return cap.gateText || "—";
  }
  function csvCell(s) {
    s = String(s == null ? "" : s);
    if (/[",\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }
  // fallback CSV for the pages that ship no csvExport: inputs + the result cards + the gates
  function genericCsv() {
    var L = ["section,metric,value"], st = getState(), i, cap = capture();
    for (i = 0; i < fields.length; i++) {
      L.push(["input", csvCell(labelOf(fields[i])), csvCell(st[fields[i].id])].join(","));
    }
    for (i = 0; i < cap.stats.length; i++) {
      L.push(["output", csvCell(cap.stats[i].label), csvCell(cap.stats[i].raw)].join(","));
    }
    if (cap.gateText) L.push(["gates", csvCell(cap.gateText), csvCell(cap.gatePass !== null ? cap.gatePass + "/" + cap.gateTotal : "")].join(","));
    if (cap.verdict) L.push(["verdict", csvCell(cap.verdict), ""].join(","));
    return L.join("\n") + "\n";
  }

  // ------------------------------------------------------------------ scenarios
  function loadList() {
    try {
      var o = JSON.parse(lsGet(K_SCEN) || "null");
      if (o && o.scenarios && o.scenarios.length) return o.scenarios;
    } catch (e) {}
    return [];
  }
  function persist(list) {
    return lsSet(K_SCEN, JSON.stringify({ v: 1, slug: SLUG, updated: new Date().toISOString(), scenarios: list }));
  }
  function newId() { return "s" + Date.now().toString(36) + Math.floor(Math.random() * 1e6).toString(36); }

  // ------------------------------------------------------------------ share link
  function b64url(s) {
    try { return btoa(unescape(encodeURIComponent(s))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }
    catch (e) { return ""; }
  }
  function unb64url(s) {
    try {
      var b = s.replace(/-/g, "+").replace(/_/g, "/");
      while (b.length % 4) b += "=";
      return decodeURIComponent(escape(atob(b)));
    } catch (e) { return null; }
  }
  function buildShareUrl(values) {
    var base = location.href.split("#")[0].split("?")[0];
    var v = values || getState();
    if (HOOK && typeof HOOK.share === "function") {
      // the 2026-12 quality-layer pages read ?<fieldId>=<value> for every input
      var parts = [];
      for (var i = 0; i < fields.length; i++) {
        var el = fields[i];
        if (v[el.id] === undefined || v[el.id] === "") continue;
        parts.push(encodeURIComponent(el.id) + "=" + encodeURIComponent(v[el.id]));
      }
      return base + (parts.length ? "?" + parts.join("&") : "");
    }
    // first-generation pages: one self-describing parameter the toolkit reads back
    return base + "?tk=" + b64url(JSON.stringify(v));
  }
  function readTkParam() {
    var m = /[?&]tk=([^&#]+)/.exec(location.search || "");
    if (!m) return null;
    var json = unb64url(m[1]);
    if (!json) return null;
    try { var o = JSON.parse(json); return (o && typeof o === "object") ? o : null; } catch (e) { return null; }
  }

  // ------------------------------------------------------------------ clipboard & download
  function copyText(text, okMsg) {
    function done() { msg(okMsg); }
    function fallback() {
      try {
        var ta = document.createElement("textarea");
        ta.value = text; ta.setAttribute("readonly", "readonly");
        ta.style.position = "fixed"; ta.style.top = "-1000px";
        document.body.appendChild(ta); ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        done();
      } catch (e) { window.prompt("Copy this link", text); }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else fallback();
  }
  function download(name, text, mime) {
    try {
      var blob = new Blob([text], { type: mime || "text/plain;charset=utf-8" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = name;
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
      return true;
    } catch (e) { return false; }
  }
  var msgTimer = null;
  function msg(text, isErr) {
    var el = $("tk-msg");
    if (!el) return;
    el.textContent = text || "";
    el.className = "tk-msg" + (isErr ? " is-err" : "");
    if (msgTimer) clearTimeout(msgTimer);
    if (text) msgTimer = setTimeout(function () { el.textContent = ""; }, 7000);
  }

  // ------------------------------------------------------------------ CSS
  function injectCSS() {
    if ($("tk-style")) return;
    var css = [
      ".tk-panel{border:1px solid var(--rule,#dcd9d3);background:#fff;padding:18px 18px 15px;margin:16px 0 4px;min-width:0}",
      ".tk-kicker{font-size:10px;letter-spacing:.13em;text-transform:uppercase;color:var(--accent,#a8432a);font-weight:600}",
      ".tk-h{font-family:var(--serif,Georgia,serif);font-size:22px;line-height:1.16;font-weight:400;color:var(--ink,#1c1b1a);margin:4px 0 6px}",
      ".tk-sub,.tk-sub2{font-size:12px;line-height:1.55;color:var(--muted,#6e6a63);margin:0 0 10px;max-width:64ch}",
      ".tk-sub2{margin:0 0 8px}",
      ".tk-h3{font-family:var(--sans,inherit);font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted,#6e6a63);margin:0 0 8px;font-weight:600}",
      ".tk-block{border-top:1px solid var(--rule,#dcd9d3);padding-top:14px;margin-top:14px}",
      ".tk-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:0 0 8px;min-width:0}",
      ".tk-lbl{font-size:11.5px;color:var(--ink-soft,#3a3a40);flex:0 0 auto}",
      ".tk-in{font:inherit;font-size:13px;padding:7px 9px;border:1px solid var(--rule,#dcd9d3);background:var(--paper,#fff);color:var(--ink,#1c1b1a);border-radius:0;min-width:0;max-width:100%;flex:1 1 150px}",
      ".tk-in:focus{outline:2px solid var(--accent,#a8432a);outline-offset:-1px}",
      ".tk-num{flex:0 1 120px}",
      ".tk-list-wrap,.tk-ab-wrap{margin:6px 0 2px}",
      ".tk-table{width:100%}",
      ".tk-table td,.tk-table th{white-space:normal;vertical-align:top}",
      ".tk-table td.tk-num-c,.tk-table th.tk-num-c{text-align:right;white-space:nowrap}",
      ".tk-name{font-weight:600;color:var(--ink,#1c1b1a)}",
      ".tk-acts{text-align:right;white-space:nowrap}",
      ".tk-act{font:inherit;font-size:11.5px;background:none;border:0;padding:0 2px;margin:0 0 0 6px;color:var(--accent,#a8432a);cursor:pointer;text-decoration:underline;text-underline-offset:2px;white-space:nowrap}",
      ".tk-act:hover{text-decoration-thickness:2px}",
      ".tk-act--del{color:var(--muted,#6e6a63)}",
      ".tk-note{font-size:11.5px;color:var(--muted,#6e6a63);line-height:1.55;margin:6px 0 0;overflow-wrap:anywhere}",
      ".tk-note b{color:var(--ink,#1c1b1a)}",
      ".tk-msg{font-size:12px;color:#204d33;min-height:1.1em;margin:8px 0 0;line-height:1.5}",
      ".tk-msg.is-err{color:#8f3823}",
      ".tk-resume{display:flex;flex-wrap:wrap;gap:8px;align-items:center;background:#fdf3e4;border:1px solid #e8d0aa;padding:8px 10px;margin:10px 0 4px;font-size:12px;line-height:1.5;color:#5c4318}",
      ".tk-empty{font-size:12px;color:var(--muted,#6e6a63);margin:4px 0 0;line-height:1.55}",
      ".tk-res{font-size:13px;line-height:1.6;color:var(--ink-soft,#3a3a40);margin:6px 0 8px}",
      ".tk-res b{color:var(--ink,#1c1b1a)}",
      ".tk-delta-up{color:#204d33;white-space:nowrap;font-weight:600}",
      ".tk-delta-dn{color:#8f3823;white-space:nowrap;font-weight:600}",
      ".tk-delta-0{color:var(--muted,#6e6a63);white-space:nowrap}",
      ".tk-hide{display:none !important}",
      "@media (max-width:520px){",
      ".tk-panel{padding:14px 12px 12px}",
      ".tk-h{font-size:19px}",
      ".tk-in{flex:1 1 100%}",
      ".tk-num{flex:1 1 100%}",
      ".tk-table{font-size:11.5px}",
      ".tk-acts{white-space:normal}",
      ".tk-act{margin:0 0 0 4px}",
      "}",
      "@media print{.tk-panel{display:none !important}}"
    ].join("");
    var st = document.createElement("style");
    st.id = "tk-style"; st.type = "text/css";
    if (st.styleSheet) st.styleSheet.cssText = css;
    else st.appendChild(document.createTextNode(css));
    (document.head || document.documentElement).appendChild(st);
  }

  // ------------------------------------------------------------------ panel
  var PANEL_HTML = [
    '<div class="tk-top">',
    '  <div class="tk-kicker">Your numbers · saved scenarios · A/B · goal seek</div>',
    '  <h2 class="tk-h">Save this scenario, compare two, or start from the profit you want</h2>',
    '  <p class="tk-sub">Saved in this browser only — nothing is uploaded. A link carries every number to a colleague, and the CSV opens in Excel or Google Sheets.</p>',
    '</div>',
    '<div class="tk-resume tk-hide" id="tk-resume">',
    '  <span id="tk-resume-txt"></span>',
    '  <button class="btn btn--ghost btn--sm" type="button" id="tk-resume-btn">Restore my numbers</button>',
    '  <button class="tk-act" type="button" id="tk-resume-no">Dismiss</button>',
    '</div>',
    '<div class="tk-row tk-save">',
    '  <label class="tk-lbl" for="tk-name">Scenario name</label>',
    '  <input class="tk-in" id="tk-name" type="text" maxlength="48" placeholder="e.g. Base case · Price +$5 · January" autocomplete="off">',
    '  <button class="btn btn--accent btn--sm" type="button" id="tk-save">Save scenario</button>',
    '</div>',
    '<p class="tk-empty" id="tk-empty">No saved scenario yet. Change a number, name it above and press Save — it stays here the next time you open this page.</p>',
    '<div class="table-wrap tk-list-wrap tk-hide" id="tk-list-wrap">',
    '  <table class="table-mini tk-table">',
    '    <thead><tr><th>Saved scenario</th><th class="tk-num-c">Saved</th><th class="tk-num-c">Use</th></tr></thead>',
    '    <tbody id="tk-list"></tbody>',
    '  </table>',
    '</div>',
    '<div class="tk-block">',
    '  <h3 class="tk-h3">A vs B — what changing a number does</h3>',
    '  <div class="tk-row">',
    '    <label class="tk-lbl" for="tk-ab-src">Compare A</label>',
    '    <select class="tk-in" id="tk-ab-src"></select>',
    '    <button class="btn btn--ghost btn--sm" type="button" id="tk-ab-run">Compare with now</button>',
    '  </div>',
    '  <div id="tk-ab-out"></div>',
    '</div>',
    '<div class="tk-block">',
    '  <h3 class="tk-h3">Goal seek — work backwards from a target</h3>',
    '  <p class="tk-sub2">Type the result you want and pick the input to move. The tool searches that input\'s range for the value that gets there, then you can apply it.</p>',
    '  <div class="tk-row">',
    '    <label class="tk-lbl" for="tk-goal-metric">Get</label>',
    '    <select class="tk-in" id="tk-goal-metric"></select>',
    '    <label class="tk-lbl" for="tk-goal-target">to</label>',
    '    <input class="tk-in tk-num" id="tk-goal-target" type="text" inputmode="decimal" autocomplete="off" aria-label="Target value">',
    '  </div>',
    '  <div class="tk-row">',
    '    <label class="tk-lbl" for="tk-goal-input">by changing</label>',
    '    <select class="tk-in" id="tk-goal-input"></select>',
    '    <button class="btn btn--accent btn--sm" type="button" id="tk-goal-run">Find the number</button>',
    '  </div>',
    '  <div id="tk-goal-out"></div>',
    '</div>',
    '<div class="tk-row tk-actions" id="tk-actions"></div>',
    '<p class="tk-msg" id="tk-msg" role="status" aria-live="polite"></p>'
  ].join("\n");

  function buildPanel() {
    injectCSS();
    panel = document.createElement("section");
    panel.className = "tk-panel";
    panel.id = "tk-panel";
    panel.setAttribute("aria-label", "Saved scenarios, A/B compare and goal seek");
    panel.innerHTML = PANEL_HTML;

    // actions: only what the page does not already give the visitor
    var acts = [];
    if (!document.getElementById("copy-share") && !document.getElementById("copy-link")) {
      acts.push('<button class="btn btn--ghost btn--sm" type="button" id="tk-share">Copy link with these numbers</button>');
    }
    acts.push('<button class="btn btn--ghost btn--sm" type="button" id="tk-csv">Download CSV</button>');
    if (!document.getElementById("copy-summary") && HOOK && typeof HOOK.summary === "function") {
      acts.push('<button class="btn btn--ghost btn--sm" type="button" id="tk-md">Copy summary</button>');
    }
    panel.querySelector("#tk-actions").innerHTML = acts.join("");
    if (!acts.length) panel.querySelector("#tk-actions").className += " tk-hide";

    // insert before the page's own toolbar (.btn-row with copy-share / dl-csv / copy-summary)
    var btn = document.getElementById("copy-share") || document.getElementById("copy-csv") ||
              document.getElementById("dl-csv") || document.getElementById("copy-summary");
    var anchor = btn && btn.closest ? btn.closest(".btn-row") : null;
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(panel, anchor);
    else out.appendChild(panel);

    $("tk-save").addEventListener("click", onSave);
    $("tk-name").addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); onSave(); } });
    $("tk-list").addEventListener("click", onListClick);
    $("tk-ab-run").addEventListener("click", runCompare);
    $("tk-goal-run").addEventListener("click", runGoal);
    $("tk-goal-metric").addEventListener("change", function () { fillTarget(true); });
    $("tk-goal-out").addEventListener("click", function (e) {
      var t = e.target;
      if (!t) return;
      if (t.id === "tk-goal-apply" && pendingApply) {
        busy = true;
        setValue(pendingApply.el, pendingApply.value, true);
        busy = false;
        scheduleSave();
        msg("Applied — " + labelOf(pendingApply.el) + " is now " + pendingApply.text + ".");
        pendingApply = null;
      } else if (t.getAttribute && t.getAttribute("data-lever")) {
        var sel = $("tk-goal-input");
        if (sel) { sel.value = t.getAttribute("data-lever"); runGoal(); }
      }
    });
    if ($("tk-resume-btn")) $("tk-resume-btn").addEventListener("click", function () {
      if (!pendingLast) return;
      busy = true; applyState(pendingLast.values); busy = false;
      $("tk-resume").className = "tk-resume tk-hide";
      scheduleSave();
      msg("Restored your numbers from " + fmtWhen(pendingLast.at) + ".");
    });
    if ($("tk-resume-no")) $("tk-resume-no").addEventListener("click", function () {
      $("tk-resume").className = "tk-resume tk-hide";
      ssSet(K_SESS, "1");
    });
    if ($("tk-share")) $("tk-share").addEventListener("click", function () {
      copyText(buildShareUrl(getState()), "Link copied — it carries every number on this page.");
    });
    if ($("tk-csv")) $("tk-csv").addEventListener("click", function () {
      try {
        var csv = "";
        if (HOOK && typeof HOOK.csv === "function") {
          try { csv = HOOK.csv(); } catch (e1) { csv = ""; }
          if (typeof csv !== "string" || csv.length < 4) csv = "";
        }
        if (!csv) csv = genericCsv();
        var ok = download(SLUG + ".csv", "\ufeff" + csv, "text/csv;charset=utf-8");
        msg(ok ? "CSV downloaded — " + SLUG + ".csv opens in Excel or Google Sheets." : "Download blocked by this browser — use the Copy CSV button on the page.", !ok);
      } catch (e) { msg("CSV export failed in this browser.", true); }
    });
    if ($("tk-md")) $("tk-md").addEventListener("click", function () {
      try { copyText(HOOK.summary(), "Summary copied — paste it into Slack, Notion or an email."); }
      catch (e) { msg("Summary export failed in this browser.", true); }
    });
  }

  // ------------------------------------------------------------------ scenario list
  function renderList() {
    var list = loadList(), tb = $("tk-list"), wrap = $("tk-list-wrap"), empty = $("tk-empty");
    if (!list.length) {
      wrap.className = "table-wrap tk-list-wrap tk-hide";
      empty.className = "tk-empty";
      return;
    }
    empty.className = "tk-empty tk-hide";
    wrap.className = "table-wrap tk-list-wrap";
    var html = "";
    for (var i = 0; i < list.length; i++) {
      var s = list[i];
      html += '<tr data-i="' + i + '">' +
        '<td class="tk-name">' + esc(s.name) + '</td>' +
        '<td class="tk-num-c">' + esc(fmtWhen(s.at)) + '</td>' +
        '<td class="tk-acts">' +
          '<button class="tk-act" type="button" data-act="load" data-i="' + i + '">Load</button>' +
          '<button class="tk-act" type="button" data-act="cmp" data-i="' + i + '">A/B</button>' +
          '<button class="tk-act" type="button" data-act="link" data-i="' + i + '">Link</button>' +
          '<button class="tk-act tk-act--del" type="button" data-act="del" data-i="' + i + '">Delete</button>' +
        '</td></tr>';
    }
    tb.innerHTML = html;
  }
  function onSave() {
    var list = loadList();
    var name = txt($("tk-name").value);
    if (!name) name = "Scenario " + (list.length + 1);
    if (name.length > 48) name = name.slice(0, 48);
    var now = new Date().toISOString();
    var entry = { id: newId(), name: name, at: now, values: getState() };
    var replaced = false;
    for (var i = 0; i < list.length; i++) {
      if (String(list[i].name).toLowerCase() === name.toLowerCase()) {
        entry.id = list[i].id;
        list[i] = entry;
        replaced = true;
        break;
      }
    }
    if (!replaced) {
      list.unshift(entry);
      if (list.length > MAX_SCEN) list = list.slice(0, MAX_SCEN);
    }
    if (!persist(list)) { msg("This browser is blocking local storage — the scenario could not be saved here. Use the share link instead.", true); return; }
    $("tk-name").value = "";
    renderList();
    buildAbSources();
    msg((replaced ? "Updated " : "Saved ") + "“" + name + "” — it stays in this browser and is here on your next visit.");
  }
  function onListClick(e) {
    var t = e.target;
    if (!t || !t.getAttribute) return;
    var act = t.getAttribute("data-act");
    if (!act) return;
    var i = parseInt(t.getAttribute("data-i"), 10);
    var list = loadList(), s = list[i];
    if (!s) return;
    if (act === "load") {
      busy = true; applyState(s.values); busy = false;
      scheduleSave();
      $("tk-name").value = s.name;
      msg("Loaded “" + s.name + "” into the calculator.");
    } else if (act === "cmp") {
      var sel = $("tk-ab-src");
      sel.value = "scn:" + i;
      runCompare();
      var host = $("tk-ab-out");
      if (host && host.scrollIntoView) { try { host.scrollIntoView({ block: "nearest" }); } catch (err) {} }
    } else if (act === "link") {
      copyText(buildShareUrl(s.values), "Link copied — it opens “" + s.name + "” with every number filled in.");
    } else if (act === "del") {
      list.splice(i, 1);
      persist(list);
      renderList();
      buildAbSources();
      msg("Deleted “" + s.name + "” from this browser.");
    }
  }

  // ------------------------------------------------------------------ A/B compare
  function buildAbSources() {
    var sel = $("tk-ab-src");
    if (!sel) return;
    var prev = sel.value;
    var list = loadList();
    var html = "";
    for (var i = 0; i < list.length; i++) {
      html += '<option value="scn:' + i + '">Saved · ' + esc(list[i].name) + '</option>';
    }
    var presets = document.querySelectorAll(".preset[data-preset]");
    for (var p = 0; p < presets.length; p++) {
      var key = presets[p].getAttribute("data-preset");
      var label = txt(presets[p].textContent);
      if (label.length > 44) label = label.slice(0, 43) + "…";
      html += '<option value="preset:' + esc(key) + '">Preset · ' + esc(label) + '</option>';
    }
    if (!html) html = '<option value="">Save a scenario first</option>';
    sel.innerHTML = html;
    var ok = false;
    for (var k = 0; k < sel.options.length; k++) if (sel.options[k].value === prev) ok = true;
    if (ok) sel.value = prev;
  }
  function changedInputs(aState, nowState) {
    var L = [];
    for (var i = 0; i < fields.length; i++) {
      var el = fields[i];
      if (aState[el.id] === undefined) continue;
      if (String(aState[el.id]) !== String(nowState[el.id])) {
        L.push(labelOf(el) + " " + aState[el.id] + " → " + nowState[el.id]);
      }
    }
    return L;
  }
  function runCompare() {
    var sel = $("tk-ab-src"), host = $("tk-ab-out");
    if (!sel || !sel.value) { msg("Save a scenario or pick a preset to compare.", true); return; }
    var value = sel.value, aName = "", aState = null;
    var nowState = getState(), nowCap = capture();   // what the visitor has on screen right now
    busy = true;
    try {
      if (value.indexOf("scn:") === 0) {
        var s = loadList()[parseInt(value.slice(4), 10)];
        if (!s) { busy = false; return; }
        aName = "Saved · " + s.name;
        applyState(s.values);
        aState = getState();
      } else if (value.indexOf("preset:") === 0) {
        var key = value.slice(7);
        var btn = null, btns = document.querySelectorAll(".preset[data-preset]");
        for (var i = 0; i < btns.length; i++) if (btns[i].getAttribute("data-preset") === key) btn = btns[i];
        if (!btn) { busy = false; msg("That preset is not on this page.", true); return; }
        aName = "Preset · " + txt(btn.textContent).slice(0, 44);
        btn.click();
        aState = getState();
      }
    } finally { busy = false; }
    var aCap = capture();
    busy = true; applyState(nowState); busy = false;   // put the visitor's own numbers back
    lastA = { name: aName, state: aState, cap: aCap };

    var rows = "";
    for (var j = 0; j < nowCap.stats.length; j++) {
      var a = aCap.stats[j], b = nowCap.stats[j];
      if (!a) continue;
      var dHtml = "—", cls = "";
      if (a.num && b.num && a.num.unit === b.num.unit && a.num.money === b.num.money) {
        var d = fmtDelta(a.num, b.num);
        cls = d.dir > 0 ? "tk-delta-up" : (d.dir < 0 ? "tk-delta-dn" : "tk-delta-0");
        dHtml = '<span class="' + cls + '">' + esc(d.text) + '</span>';
      }
      rows += "<tr><td>" + esc(b.label) + '</td><td class="tk-num-c">' + esc(a.raw) + '</td><td class="tk-num-c">' + esc(b.raw) + '</td><td class="tk-num-c">' + dHtml + "</td></tr>";
    }
    // gates row
    var gd = "—";
    if (aCap.gatePass !== null && nowCap.gatePass !== null) {
      var diff = nowCap.gatePass - aCap.gatePass;
      gd = diff === 0 ? "0" : (diff > 0 ? "+" + diff : "−" + Math.abs(diff));
      gd = '<span class="' + (diff > 0 ? "tk-delta-up" : (diff < 0 ? "tk-delta-dn" : "tk-delta-0")) + '">' + esc(gd) + "</span>";
    }
    rows += "<tr><td><b>Five gates</b></td><td class=\"tk-num-c\">" + esc(gatesShort(aCap)) + '</td><td class="tk-num-c">' + esc(gatesShort(nowCap)) + '</td><td class="tk-num-c">' + gd + "</td></tr>";

    var changed = changedInputs(aState, nowState);
    var note = "";
    if (changed.length) {
      if (changed.length > 8) changed = changed.slice(0, 8).concat(["… " + (changed.length - 8) + " more"]);
      note = '<p class="tk-note"><b>Inputs changed:</b> ' + esc(changed.join(" · ")) + "</p>";
    } else {
      note = '<p class="tk-note">A and Now have the same inputs — change one number to see its delta.</p>';
    }
    host.innerHTML =
      '<div class="table-wrap tk-ab-wrap"><table class="table-mini tk-table">' +
      '<thead><tr><th>Metric</th><th class="tk-num-c">A</th><th class="tk-num-c">Now (B)</th><th class="tk-num-c">Δ B − A</th></tr></thead>' +
      "<tbody>" + rows + "</tbody></table></div>" + note +
      '<div class="tk-row" style="margin:6px 0 0"><button class="tk-act" style="margin:0" type="button" id="tk-ab-load">Load A into the calculator</button></div>' +
      '<p class="tk-note">A = ' + esc(aName) + ".</p>";
    var loadBtn = $("tk-ab-load");
    if (loadBtn) loadBtn.addEventListener("click", function () {
      if (!lastA) return;
      busy = true; applyState(lastA.state); busy = false;
      scheduleSave();
      msg("Loaded A (" + lastA.name + ") into the calculator.");
    });
  }

  // ------------------------------------------------------------------ goal seek
  function numericFields() {
    var a = [];
    for (var i = 0; i < fields.length; i++) {
      var el = fields[i];
      if (((el.getAttribute("type") || "").toLowerCase()) === "number") a.push(el);
    }
    return a;
  }
  function buildGoalOptions() {
    var cap = capture(), mSel = $("tk-goal-metric"), iSel = $("tk-goal-input");
    if (!mSel || !iSel) return;
    var prevM = mSel.value;
    var opts = "";
    for (var i = 0; i < cap.stats.length; i++) {
      if (cap.stats[i].num) opts += '<option value="' + i + '">' + esc(cap.stats[i].label) + '</option>';
    }
    mSel.innerHTML = opts || '<option value="">No numeric result</option>';
    if (prevM && mSel.querySelector('option[value="' + prevM + '"]')) mSel.value = prevM;
    else {
      // default: the profit / net result when the page has one
      var pick = -1;
      for (var a = 0; a < cap.stats.length && pick < 0; a++) if (cap.stats[a].num && /(operating|net)\s+profit|profit\s+(a|per)\s+month|monthly\s+(net\s+)?profit/i.test(cap.stats[a].label)) pick = a;
      for (var b = 0; b < cap.stats.length && pick < 0; b++) if (cap.stats[b].num && /profit/i.test(cap.stats[b].label) && !/margin/i.test(cap.stats[b].label)) pick = b;
      for (var c = 0; c < cap.stats.length && pick < 0; c++) if (cap.stats[c].num) pick = c;
      if (pick >= 0) mSel.value = String(pick);
    }
    var nf = numericFields();
    var prevI = iSel.value;
    var io = "";
    for (var f = 0; f < nf.length; f++) io += '<option value="' + esc(nf[f].id) + '">' + esc(labelOf(nf[f])) + '</option>';
    iSel.innerHTML = io || '<option value="">No numeric input</option>';
    if (prevI && iSel.querySelector('option[value="' + prevI + '"]')) iSel.value = prevI;
    else {
      var pickI = "";
      for (var g = 0; g < nf.length && !pickI; g++) if (/rate|price|avg|average|check|order value|aov|fee|commission|spend|budget|rent/i.test(labelOf(nf[g]))) pickI = nf[g].id;
      if (!pickI && nf.length) pickI = nf[0].id;
      if (pickI) iSel.value = pickI;
    }
    fillTarget(false);
  }
  function fillTarget(force) {
    var mSel = $("tk-goal-metric"), tEl = $("tk-goal-target");
    if (!mSel || !tEl) return;
    if (!force && tEl.value) return;
    var cap = capture(), st = cap.stats[parseInt(mSel.value, 10)];
    if (!st || !st.num || !isFinite(st.num.v)) { tEl.value = ""; return; }
    var v = st.num.v, t;
    if (v < 0) t = 0;
    else if (v >= 1000) t = Math.ceil(v * 1.15 / 100) * 100;
    else if (v >= 100) t = Math.ceil(v * 1.15 / 10) * 10;
    else if (v >= 1) t = Math.round(v * 1.2 * 10) / 10;
    else t = Math.round((v * 1.2 + 0.01) * 100) / 100;
    tEl.value = String(t);
  }
  function snapTo(v, base, step) {
    if (!(step > 0)) return v;
    var outv = base + Math.round((v - base) / step) * step;
    return Number(outv.toFixed(6));
  }
  function runGoal() {
    var host = $("tk-goal-out");
    var mSel = $("tk-goal-metric"), iSel = $("tk-goal-input"), tEl = $("tk-goal-target");
    if (!host || !mSel || !iSel) return;
    var metricIdx = parseInt(mSel.value, 10);
    var fieldEl = document.getElementById(iSel.value);
    var tParse = parseNum(tEl.value);
    var capNow = capture();
    var sample = capNow.stats[metricIdx];
    if (!fieldEl || !sample || !sample.num) { host.innerHTML = '<p class="tk-res">This result or input cannot be solved here — pick another one.</p>'; return; }
    if (!tParse) { msg("Type a numeric target first, e.g. 6000 or 20%.", true); return; }
    var target = tParse.v;
    var curSample = sample.num;
    if (Math.abs(curSample.v - target) < 1e-9) {
      host.innerHTML = '<p class="tk-res">' + esc(sample.label) + " is already <b>" + esc(sample.raw) + "</b> — that is your target.</p>";
      return;
    }
    // bounds and step from the input's own attributes
    var origStr = String(fieldEl.value), origNum = parseFloat(origStr);
    var lo = parseFloat(fieldEl.getAttribute("min")); if (!isFinite(lo)) lo = 0;
    var hi = parseFloat(fieldEl.getAttribute("max"));
    if (!isFinite(hi)) hi = (isFinite(origNum) && origNum > 0) ? origNum * 5 : 1000;
    if (hi <= lo) return;
    var stepAttr = fieldEl.getAttribute("step");
    var step = parseFloat(stepAttr);
    if (!isFinite(step) || step <= 0) step = 0.01;
    if (step >= 1) step = Math.round(step);
    var base = lo;
    var valEl = statValueNode(statNodes()[metricIdx] || out);

    function evaluate(v) {
      fieldEl.value = String(v);
      fire(fieldEl);
      var nodes = statNodes();
      var node = nodes[metricIdx];
      var p = node ? parseNum(txt(statValueNode(node).textContent)) : null;
      return p ? p.v : NaN;
    }

    var origF = NaN;
    busy = true;
    try {
      // 1) sample the input's own range on its step grid: evenly over [min, max], plus a
      //    geometric ladder around the current value so a steep, local curve (price, rate)
      //    is never missed by a coarse uniform grid
      var cands = [], N = 32, i, v, k;
      for (i = 0; i <= N; i++) cands.push(lo + (hi - lo) * i / N);
      if (isFinite(origNum) && origNum > 0) {
        for (k = 1; k <= 16; k++) {
          cands.push(origNum * Math.pow(1.15, k));
          cands.push(origNum / Math.pow(1.15, k));
          cands.push(origNum + step * k);
          cands.push(origNum - step * k);
        }
      }
      cands.sort(function (a, b) { return a - b; });
      var pts = [], lastV = null;
      for (i = 0; i < cands.length; i++) {
        v = snapTo(cands[i], base, step);
        if (v < lo - 1e-9 || v > hi + 1e-9) continue;
        if (lastV !== null && v === lastV) continue;
        lastV = v;
        pts.push({ v: v, f: evaluate(v) });
      }
      if (isFinite(origNum)) origF = evaluate(origNum);
      // 2) bracket the target nearest the current value, then bisect
      var bracket = null, best = null, bestGap = Infinity;
      for (i = 0; i < pts.length; i++) {
        var pf = pts[i].f;
        if (isFinite(pf)) {
          var gap = Math.abs(pf - target);
          if (gap < bestGap) { bestGap = gap; best = pts[i]; }
          if (pts[i].v === pts[i].v && i + 1 < pts.length && isFinite(pts[i + 1].f)) {
            var g1 = pf - target, g2 = pts[i + 1].f - target;
            if (g1 === 0) { bracket = { a: pts[i], b: pts[i] }; break; }
            if (g1 * g2 <= 0) {
              var mid = (pts[i].v + pts[i + 1].v) / 2;
              var dist = Math.abs(mid - (isFinite(origNum) ? origNum : mid));
              if (!bracket || dist < bracket.dist) bracket = { a: pts[i], b: pts[i + 1], dist: dist };
            }
          }
        }
      }
      var answer = null;
      if (bracket) {
        var av = bracket.a.v, af = bracket.a.f, bv = bracket.b.v, bf = bracket.b.f;
        if (bracket.a === bracket.b) { answer = { v: bracket.a.v, f: bracket.a.f }; }
        else {
          for (var it = 0; it < 40; it++) {
            var mv = snapTo((av + bv) / 2, base, step);
            if (mv === av || mv === bv) break;
            var mf = evaluate(mv);
            if (!isFinite(mf)) break;
            if ((af - target) * (mf - target) <= 0) { bv = mv; bf = mf; } else { av = mv; af = mf; }
          }
          // pick the side of the bracket that REACHES the target, walking one step at a time
          var rising = bf >= af;
          var curBelow = origF < target;
          var candidates = [av, bv];
          var pick = null, pickF = NaN;
          for (i = 0; i < candidates.length; i++) {
            var cv = candidates[i], cf = evaluate(cv);
            if (!isFinite(cf)) continue;
            var reach = curBelow ? (cf >= target - 1e-9) : (cf <= target + 1e-9);
            if (reach && (pick === null || Math.abs(cv - (isFinite(origNum) ? origNum : cv)) < Math.abs(pick - (isFinite(origNum) ? origNum : cv)))) { pick = cv; pickF = cf; }
          }
          if (pick === null) {
            // nudge outward up to 6 steps
            var dir = curBelow ? (rising ? 1 : -1) : (rising ? -1 : 1);
            var probe = (curBelow ? Math.max(av, bv) : Math.min(av, bv));
            for (var k = 1; k <= 6 && pick === null; k++) {
              var nv = snapTo(probe + dir * step * k, base, step);
              if (nv < lo - 1e-9 || nv > hi + 1e-9) break;
              var nf2 = evaluate(nv);
              if (!isFinite(nf2)) continue;
              var reach2 = curBelow ? (nf2 >= target - 1e-9) : (nf2 <= target + 1e-9);
              if (reach2) { pick = nv; pickF = nf2; }
            }
          }
          if (pick !== null) answer = { v: pick, f: pickF };
        }
      }
      // 3) restore the inputs exactly as the visitor had them
      fieldEl.value = origStr; fire(fieldEl);
      busy = false;

      if (answer) {
        var ansTxt = fmtStep(answer.v, step);
        pendingApply = { el: fieldEl, value: String(answer.v), text: ansTxt };
        host.innerHTML =
          '<p class="tk-res">Set <b>' + esc(labelOf(fieldEl)) + '</b> to <b>' + esc(ansTxt) + '</b> → <b>' + esc(sample.label) + '</b> becomes <b>' + esc(fmtMetric(answer.f, curSample)) + '</b>. Against your current <b>' + esc(sample.raw) + '</b>, that is the value ' + (curBelow ? "that reaches" : "that comes down to") + ' a target of <b>' + esc(fmtMetric(target, curSample)) + '</b>.</p>' +
          '<div class="tk-row"><button class="btn btn--accent btn--sm" type="button" id="tk-goal-apply">Apply ' + esc(ansTxt) + '</button></div>' +
          '<p class="tk-note">Solved by moving ' + esc(labelOf(fieldEl)) + ' inside its own range (' + esc(fmtStep(lo, step)) + ' – ' + esc(fmtStep(hi, step)) + ', step ' + esc(step) + '). Click Apply to put it in the calculator.</p>';
      } else {
        var bestTxt = best ? fmtMetric(best.f, curSample) + " at " + fmtStep(best.v, step) : "—";
        pendingApply = null;
        // which other numeric inputs actually move this result? probe one step each
        var levers = [];
        busy = true;
        try {
          var nf = numericFields();
          for (var q = 0; q < nf.length && levers.length < 12; q++) {
            var le = nf[q];
            if (le === fieldEl || le.id === fieldEl.id) continue;
            var lv = parseFloat(le.value); if (!isFinite(lv)) continue;
            var lstep = parseFloat(le.getAttribute("step")); if (!isFinite(lstep) || lstep <= 0) lstep = 0.01;
            if (lstep >= 1) lstep = Math.round(lstep);
            var lmin = parseFloat(le.getAttribute("min")); var lmax = parseFloat(le.getAttribute("max"));
            var nv = lv + lstep;
            if (isFinite(lmax) && nv > lmax) nv = lv - lstep;
            if (isFinite(lmin) && nv < lmin) continue;
            var saved = le.value;
            le.value = String(nv); fire(le);
            var node2 = statNodes()[metricIdx];
            var pp = node2 ? parseNum(txt(statValueNode(node2).textContent)) : null;
            le.value = saved; fire(le);
            if (!pp || !isFinite(origF)) continue;
            var dd = pp.v - origF;
            if (Math.abs(dd) > 1e-9) levers.push({ el: le, delta: dd, at: pp.v, step: lstep });
          }
        } catch (e3) {}
        busy = false;
        levers.sort(function (a, b) { return Math.abs(b.delta) - Math.abs(a.delta); });
        var levHtml = "";
        for (var z = 0; z < levers.length && z < 3; z++) {
          var L = levers[z];
          var dl = fmtDelta(curSample, { v: L.at, money: curSample.money, unit: curSample.unit, dec: curSample.dec });
          levHtml += '<div class="tk-row" style="margin:4px 0 0"><button class="tk-act" style="margin:0" type="button" data-lever="' + esc(L.el.id) + '">Try ' + esc(labelOf(L.el)) + '</button><span class="tk-note" style="margin:0">one step (' + esc(fmtStep(L.step, L.step)) + ') moves it ' + esc(dl.text) + ' → ' + esc(fmtMetric(L.at, curSample)) + '</span></div>';
        }
        host.innerHTML =
          '<p class="tk-res">No value of <b>' + esc(labelOf(fieldEl)) + '</b> between ' + esc(fmtStep(lo, step)) + ' and ' + esc(fmtStep(hi, step)) + ' gets <b>' + esc(sample.label) + '</b> to ' + esc(fmtMetric(target, curSample)) + '. The closest it gets is <b>' + esc(bestTxt) + '</b>.</p>' +
          (levHtml ? '<p class="tk-note">This input does not move the result enough. These do — click one to solve with it:</p>' + levHtml : '<p class="tk-note">None of the inputs on this page moves that result on its own — try another result or target.</p>');
      }
    } catch (e) {
      busy = false;
      try { fieldEl.value = origStr; fire(fieldEl); } catch (e2) {}
      msg("Goal seek could not finish on this input.", true);
    }
  }

  // ------------------------------------------------------------------ last visit
  function readLast() {
    try { var o = JSON.parse(lsGet(K_LAST) || "null"); if (o && o.values) return o; } catch (e) {}
    return null;
  }
  function saveLast() { if (busy) return; lsSet(K_LAST, JSON.stringify({ at: new Date().toISOString(), values: getState() })); }
  function scheduleSave() { if (busy) return; if (saveTimer) clearTimeout(saveTimer); saveTimer = setTimeout(saveLast, 500); }

  function hydrate() {
    var tk = readTkParam();
    if (tk) {
      busy = true; applyState(tk); busy = false;
      scheduleSave();
      return;
    }
    // A page that hydrated from a shared link (?id=value) or writes its own state into the
    // URL has already set the inputs; the banner below only offers the last visit when it
    // differs from what is on screen, so it never fights the link that was opened.
    var last = readLast();
    if (!last || !last.values || ssGet(K_SESS)) return;
    if (sameState(last.values, getState())) return;  // same as the numbers on screen
    pendingLast = last;
    var n = 0;
    for (var i = 0; i < fields.length; i++) if (last.values[fields[i].id] !== undefined && String(last.values[fields[i].id]) !== String(getState()[fields[i].id])) n++;
    if (!n) return;
    $("tk-resume-txt").textContent = "Welcome back — on " + fmtWhen(last.at) + " you had " + n + " different number" + (n === 1 ? "" : "s") + " on this calculator.";
    $("tk-resume").className = "tk-resume";
  }

  // ------------------------------------------------------------------ boot
  function boot() {
    root = document.getElementById("calculator");
    if (!root) return;
    out = root.querySelector(".calc-out");
    if (!out) return;
    fields = collectFields();
    if (!fields.length) return;
    if (!statNodes().length) return;                // not a live calculator
    buildPanel();
    renderList();
    buildAbSources();
    buildGoalOptions();
    for (var i = 0; i < fields.length; i++) {
      fields[i].addEventListener("input", scheduleSave);
      fields[i].addEventListener("change", scheduleSave);
    }
    hydrate();

    window.__madaeToolkit = {
      version: "2026-12-31", slug: SLUG,
      fields: function () { return fields.map(function (el) { return el.id; }); },
      getState: getState, applyState: applyState, capture: capture,
      scenarios: loadList, shareUrl: function (v) { return buildShareUrl(v || getState()); },
      compare: runCompare, goal: runGoal
    };
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
