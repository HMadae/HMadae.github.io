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
 *   7. Carry my numbers — hand the shared economic inputs to the next calculator (?tk_carry=)
 *   8. Printable A vs B Scenario Comparison Report (@media print, only while a comparison is open)
 *   9. One quiet next-step note to a matching Madae Studio kit after Save / Goal seek / A vs B
 *  10. Wave 4 — 14 more shared concepts cover the last 18 tools (utilization, occupancy, hourly rate,
 *      loaded cost, pay rate, payroll load, rent, overhead, days open, commission, sales & marketing,
 *      average ticket, creative cost, target CPA) and the note's kit link is tagged with
 *      utm_source=toolkit_note&utm_medium=web&utm_campaign=madae_tools&utm_content=<save|goal|ab>
 *  11. Wave 5 — "Print saved scenarios": 2+ saved scenarios side by side with Now as a print/PDF matrix
 *      plus the inputs that differ, with a "Page X of Y" @page footer while a report is on; and a plain
 *      "Next tool →" link for the 6 calculators whose neighbours share no value (no carry, no claim)
 *  12. Wave 6 — Export JSON / Import JSON for saved scenarios (a file to move them between browsers or
 *      send to a colleague; validated, deduplicated and safely merged) and a quiet relative percent on
 *      every A/B delta ("+$2.40 (+4.3%)") on screen, in the summary/CSV and in the print report
 *  13. Wave 7 — one-step Undo: the numbers as they were right before a saved-scenario Load, a preset,
 *      a goal-seek Apply, carried numbers (?tk_carry=), a last-visit restore, an A/B "Load A" or an
 *      Import are kept in memory (one slot) and an inline Undo row appears only while that snapshot
 *      exists; "Export matrix CSV" (Now + up to 8 saved scenarios in one table, UTF-8 BOM, formula-
 *      injection safe, changed inputs included) and a plain-text "Copy summary" (Five gates + the
 *      key metric deltas, for Slack / Notion / email) at 2+ saved scenarios; and Recent-tool
 *      tracking (madae.tk.v1.recent, last 5) for the /tools/ hub's Recent chips
 *  14. Wave 8 — multi-step Undo (up to 5): the same snapshots stack LIFO in memory; the button reads
 *      "Undo" with one snapshot and "Undo (N)" with two or more, the note names the action behind the
 *      next click, every click restores one step, the row hides at 0 and a 6th snapshot drops the oldest
 *  15. Wave 9 — inline Rename & Duplicate on every saved scenario row (empty, duplicate, 48-character and
 *      markup names guarded; the 12-scenario cap holds) and "Copy A vs B": a plain-text A → B summary of
 *      the results that moved (delta and relative %) plus the inputs that changed, for Slack or email
 *  16. Wave 10 — "with B" in A vs B: B is Now by default and can be any saved scenario or preset, so two saved
 *      scenarios compare directly; the table, deltas, Copy A vs B, Copy A/B summary, CSV and print report carry
 *      the real A and B names. Saved-list Sort (Newest / Name / Oldest) and a name filter show at 4+ scenarios;
 *      Rename, Duplicate and Delete keep the list as it was on the same 5-step Undo stack
 *  17. Wave 11 — A is remembered by its scenario id too (localStorage, like B): picking a saved scenario for
 *      Compare A keeps it through saves, deletes and renames of other rows, and a revisit lands on the same A and B
 *      picks; a deleted pick falls back (A to the first saved scenario, B to Now). The saved-list Sort and Filter
 *      stay per tool in this browser (Clear filter clears the stored text). "Save comparison" keeps the open A vs B
 *      (names, picks, key deltas, time) in a compact Recent comparisons list — max 8, load or delete, hidden at 0
 *  18. Wave 12 — an open A vs B comparison is rebuilt on the next visit: abpick carries "open" (true after a
 *      comparison, false after Clear comparison), and the picks a scenario delete changed follow the same
 *      fallback as before. Every saved comparison in Recent comparisons takes a one-line note (max 80
 *      characters, inline add / edit, empty removes it, kept when the same pair is saved again). Export JSON /
 *      Import JSON carry the Recent comparisons in the same file and merge them (newer entry of a pair wins,
 *      newest first, max 8); a backup without comparisons imports exactly as before
 *  19. Wave 13 — the note saved with a comparison in Recent comparisons rides along with the open A vs B: Copy A vs B,
 *      Copy A/B summary, the printable A vs B report and the A/B CSV each add one "Note: <note>" line when the open
 *      pair has a saved note (no note = the output is exactly as before; CSV through the formula-injection escape,
 *      print through esc()). "Swap A ↔ B" flips two saved scenarios in one click — the two ids swap in the selects
 *      and in abpick and the table is rebuilt at once; the button is hidden unless A and B are two different saved
 *      scenarios (a preset A or Now on B cannot swap). Recent comparisons gets a compact "Filter comparisons…" input
 *      + Clear at 4+ saved comparisons: it filters by the A/B names and the note text as you type, says so at 0
 *      matches, hides and clears itself at 3 or fewer, keeps the query out of HTML and never touches the Undo stack
 *  20. Wave 14 — the saved note also shows on screen: when the open A vs B pair has a note in Recent comparisons, one
 *      "Note: <note>" line sits right under the table's meta line (A = … . B = … .), set through textContent, hidden
 *      when there is no note, and updated at once when the note is edited or removed. The Recent comparisons filter
 *      text is kept per tool (madae.tk.v1.<slug>.abq) so a revisit lands on the same filter — Clear and 3 or fewer
 *      comparisons drop it, corrupt and over-48-character values are cleaned. "Save midpoint" appears beside
 *      Swap A ↔ B when A and B are two different saved scenarios with at least one numeric input apart: a click saves
 *      half way between them (each numeric input (A+B)/2 rounded to its own step or decimals, text / select /
 *      checkbox from B, name "Mid: <A> / <B>" cut at 48 and numbered when taken, 12-scenario cap, Undo stack)
 *  21. Wave 15 — "Save midpoint" now also spans a preset on A and a saved scenario on B: the preset's inputs are read
 *      off the page (its button clicked once, the visitor's numbers and highlighted preset put back in the same
 *      tick) and A is named as the A/B table names it ("Preset · <name>"); a preset on B, B = Now and a preset with
 *      the same numbers stay hidden. The Recent comparisons filter also matches the saved delta summary — metric
 *      labels, change values and the Five gates delta. "Save preset as scenario" stands in the Compare row while
 *      Compare A holds a preset: one click saves its inputs as a saved scenario "Preset: <name>" (48 cut, numbered
 *      when taken, 12-scenario cap, same 5-step Undo stack)
 *  22. Wave 16 — Compare puts the visitor's preset highlight (is-on) back in the same tick, so a compared preset never
 *      stays lit as if it were the visitor's own pick. "Save midpoint" also spans B = Now (the numbers on screen) and a
 *      preset on B: either side may be a saved scenario or a preset and B may be Now, as long as A and B are not the
 *      same pick and at least one numeric input differs (B's text / select / checkbox / extra ride along, the name is
 *      "Mid: <A> / <B>" 48 cut and numbered when taken, 12-scenario cap, 5-step Undo stack, screen untouched; the
 *      button follows the numbers on screen while B = Now). Recent
 *      comparisons gets a compact "Copy all comparisons" button while two or more rows are shown: one click copies the
 *      rows on screen (the filter applied) as a Markdown table Pair | Delta summary | Note | Date, with pipes escaped
 *      and line breaks flattened, plain text only and the Undo stack untouched
 *  23. Wave 17 — every saved row in Recent comparisons takes a compact "Copy" button: one saved comparison as clean
 *      plain text ("A → B", the delta summary, a "Note: <note>" line when it has one, then the saved time), plain text
 *      only and the list, screen numbers and Undo stack untouched. "Export CSV" sits beside "Copy all comparisons" while
 *      two or more rows are on screen and downloads the rows on screen (the filter applied) as a UTF-8 BOM CSV —
 *      <slug>-comparisons.csv, columns Pair,Delta summary,Note,Date, every cell through xlCell (formula injection
 *      escape) and quoted for commas / quotes / line breaks. A preset highlight (is-on) clears the moment the visitor
 *      edits a field (input / change on an input, select or textarea), while the toolkit's own changes run under busy
 *      and leave the highlight alone
 *  24. Wave 18 — Recent comparisons gets its own "Export JSON" / "Import JSON": only the saved comparisons (abhist)
 *      travel and the saved scenarios are never touched. Export writes <slug>-comparisons.json (kind
 *      "saved-comparisons", every saved comparison whatever the filter shows); Import merges through
 *      abCleanHistItem / abMergeHist (newer entry of a pair wins, 8 kept) and also accepts this tool's full backup
 *      (saved-scenarios) and the hub's all-calculators backup (all-saved-scenarios); the full Import JSON accepts
 *      the comparisons-only file too. A preset highlight (is-on) now also clears when the toolkit itself puts
 *      other numbers on screen — scenario Load, Load A, Undo, Resume last visit, carry / carry reset, Goal apply
 *      and a ?tk= link — while Compare / abReadPreset still put the visitor's highlight back in the same tick.
 *      Recent comparisons adds a compact "Clear all" at two or more saved comparisons: a click opens the inline
 *      "Confirm clear?" / "Cancel" in the header (no window.confirm), the confirm removes every saved comparison
 *      (stored filter text dropped, an open table's Note: line hidden at once, saved scenarios and the 5-step
 *      Undo stack untouched)
 *  25. Wave 19 — Recent comparisons gets a tickable selection at two or more saved comparisons: every row takes a
 *      small checkbox and, while one or more rows are ticked, the header shows compact "Export selected" /
 *      "Delete selected" buttons. Export selected writes <slug>-comparisons-selected.json (the same
 *      saved-comparisons JSON shape, only the ticked rows in saved-list order, so the Import JSON takes it back);
 *      Delete selected opens an inline "Confirm delete (N)?" / "Cancel" and only the confirm removes the ticked
 *      comparisons (saved scenarios and the 5-step Undo stack untouched). Ticks are kept by the row's index in the
 *      saved list (data-ci), so a filter never shifts which comparison is ticked, and a filter change, Clear,
 *      Clear all, Save comparison, Import, a row action or a note edit clears the selection. An open comparison
 *      table with B = Now (bPick.t === "now") adds "Save Now as scenario": one click saves the numbers on screen as
 *      a new saved scenario "Now YYYY-MM-DD" (local date, " (2)" when the name is taken, 48 cut, 12-scenario cap,
 *      same 5-step Undo stack); a saved scenario or a preset on B keeps the button hidden
 *  26. Wave 20 — the saved scenario list takes the same tickable selection at two or more saved scenarios: every row
 *      gets a small checkbox and, while one or more rows are ticked, a compact bar above the table shows "Export
 *      selected" / "Delete selected". Export selected writes <slug>-scenarios-selected.json (kind saved-scenarios, only
 *      the ticked rows in saved-list order, so Import JSON takes it back); Delete selected opens an inline "Confirm
 *      delete (N)?" / "Cancel" and only the confirm removes the ticked scenarios on the same 5-step Undo stack (Undo
 *      brings them back). Ticks are kept by the row's index in the saved list (data-i), so a filter or a Sort never
 *      shifts which scenario is ticked; a filter change, Sort, Clear filter, Save, Import, a row action, Rename,
 *      Duplicate or Undo clears the selection. An open comparison table with a preset on A and Now on B
 *      (aPick.t === "preset" && bPick.t === "now") adds "Save pair as scenarios": one click saves both the preset A
 *      "Preset: <name>" and the numbers on screen "Now YYYY-MM-DD" as two saved scenarios (numbered " (2)" when taken,
 *      48 cut, one 5-step Undo snapshot, needs 2 free slots — a clear error and no change otherwise)
 *  27. Wave 21 — the saved scenario list gains a compact "Select all" checkbox in its header (2+ saved scenarios):
 *      one click ticks or clears only the rows on screen (Sort + name filter applied), a partly ticked list shows
 *      the indeterminate state, and a filter, Sort, re-render, row tick or Undo keeps it in step. "Save pair as
 *      scenarios" now also stands while A and B are both presets (aPick.t === "preset" && bPick.t === "preset"):
 *      one click saves "Preset: <A>" and "Preset: <B>" (numbered " (2)" when taken — the same preset twice safely
 *      numbered too — 48 cut, 2 free slots, one 5-step Undo snapshot)
 *  28. Wave 22 — Recent comparisons gains a compact "Select all" checkbox in its header (#tk-ab-hist-all) at two or
 *      more saved comparisons: one click ticks or clears only the rows on screen (the filter applied), a partly
 *      ticked list shows the indeterminate state, and a filter, Clear, Save comparison, Import, a row tick or
 *      re-render keeps it in step. The saved-scenario selection bar adds a small "Include comparisons" checkbox
 *      (unchecked by default): while ticked, Export selected also carries this calculator's saved comparisons
 *      (abhist) under "comparisons" in the same saved-scenarios JSON, which Import JSON merges back; unchecked,
 *      the export is exactly what it was
 *  29. Wave 23 — "Include comparisons" shows how many saved comparisons it will carry, right in its label:
 *      "Include comparisons (4)" for every saved comparison, "Include comparisons (2 selected)" while comparison
 *      rows are ticked in Recent comparisons (when some but not all rows are ticked, only those ride along in the JSON,
 *      in saved-list order, and the message reads "2 selected recent comparisons"), and "Include comparisons (0)"
 *      with the box disabled while nothing is saved yet. The label and ticked scope stay in step on every tick,
 *      filter, Delete selected, Clear all, Import and re-render
 *  30. Wave 24 — the saved-scenarios block carries id="tk-saved"; arriving at #tk-saved or #tk-ab-hist (the /tools/
 *      hub tile badge links there) brings that saved area smoothly into view once the toolkit has rendered, with a
 *      hidden target falling back to the other saved area and any other hash left alone. While comparison rows are
 *      ticked in Recent comparisons, the saved-scenario selection bar's "Include comparisons" checkbox is emphasised
 *      and a hint beside its label shows how many rows are ticked ("2 ticked \u00b7 not included yet" /
 *      "2 ticked \u00b7 included"); the tooltip explains the ticked-only scope and the label text stays as it was
 *

 *  31. Wave 25 — "Include comparisons" remembers its ticked state per calculator in this browser
 *      (madae.tk.v1.<slug>.incpref): ticking the box stores the choice, unticking clears it, and the next visit
 *      starts with the box ticked again while comparisons are saved (an in-page selection reset still starts
 *      unchecked, and with no stored choice the box stays unchecked). The ticked-count badge beside the label
 *      (.tk-scen-inc-hint) is styled as a compact pill so the selected comparison count and the included / not
 *      included yet state stand out, and an unchanged Recent comparisons filter text no longer drops the ticked
 *      comparison rows on an input event
 *  32. Wave 26 — Recent comparisons remembers its ticked rows for this tab (sessionStorage madae.tk.v1.<slug>.abhist_sel):
 *      every tick and Select all writes the ticked saved-list indexes, and the next load in the same tab (reload or
 *      Back) ticks those rows again so Export selected, Delete selected and the Include comparisons label pick them
 *      up at once. Clear, Delete selected, Clear all, a filter change or filter Clear, Save comparison, Import, a row
 *      action and a note edit reset the selection and the stored value with it; indexes past the saved list, wrong
 *      types and corrupt JSON are dropped and the stored copy cleaned on load
 *  33. Wave 27 — the saved-scenario list remembers its ticked rows for this tab (sessionStorage
 *      madae.tk.v1.<slug>.scen_sel): every tick and Select all writes the ticked saved-list indexes, and the next
 *      load in the same tab (reload or Back) ticks those rows again so the selection bar, Export selected, Delete
 *      selected, the header Select all (checked / indeterminate) and the Include comparisons state pick them up at
 *      once. A filter change or filter Clear, Sort, Delete selected, Clear all, Import, Load, Save, Rename,
 *      Duplicate, a row action and Undo reset the selection and the stored value with it; indexes past the saved
 *      list, wrong types and corrupt JSON are dropped and the stored copy cleaned on load
 *  34. Wave 28 — Delete selected followed by Undo puts the saved list back with a clean selection: the restored
 *      scenarios render at once, scen_sel stays cleared in sessionStorage, the selection bar closes, Select all
 *      returns unchecked / not indeterminate and Include comparisons resets. The saved-scenario selection bar also
 *      carries a quiet note beside Include comparisons (#tk-scen-inc-note) explaining that the box only adds this
 *      calculator's saved comparisons to Export selected - Delete selected removes the ticked scenarios only and
 *      leaves the saved comparisons
 *  35. Wave 29 — Delete selected now runs through the same scenSelReset() that Undo uses, so the ticked selection,
 *      the stored scen_sel, Include comparisons and the inline confirm always start clean, and the inline
 *      "Confirm delete (N)?" strip carries a quiet "Comparisons kept." note (#tk-scen-delkeep) while the Delete
 *      selected button explains the same in its title
 *  36. Wave 30 — Recent comparisons gains a compact "Noted (N)" toggle chip beside the filter bar (shown while the
 *      filter bar is visible and at least one saved comparison carries a note; hidden at zero notes). With it on,
 *      only the noted comparisons are listed — ANDed with the filter text — and the heading reads "Recent
 *      comparisons (shown of total)"; Copy all comparisons, Export CSV, Select all and the ticked selection follow
 *      the rows on screen, aria-pressed / the is-on class show the state, and a second click shows all comparisons
 *      again. Clear (the filter text) leaves it on; Clear all, the list dropping below four comparisons, or saving
 *      a comparison with no note turns it off
 *  37. Wave 31 — Recent comparisons gains a compact "Export noted" action in the filter bar, shown only while the
 *      Noted (N) toggle is on: it writes just the comparisons that carry a note as the same saved-comparisons JSON
 *      (<slug>-comparisons-noted.json), so Import JSON takes it back. The Noted (N) toggle now says in the status
 *      message what the list is showing and that Export noted saves just those rows
 *  38. Wave 32 — Recent comparisons gains a compact "Clear notes" action in the filter bar, shown while the filter bar
 *      is visible and two or more saved comparisons carry a note: a click opens an inline "Confirm clear N notes?" /
 *      "Cancel" strip (with the quiet line that the comparisons are kept) and only the confirm removes every note,
 *      leaving the comparison pairs, their times / deltas / picks and the list order untouched (Noted (N) turns off,
 *      the open table's Note: line hides)
 *  39. Wave 33 — "Clear notes" hands back one step through the same 5-step LIFO Undo: the confirm puts the notes it
 *      clears on the stack, and one Undo click writes each note back onto its own saved comparison (the pairs and
 *      their order stay). While the Noted (N) filter is on and Delete selected's inline "Confirm delete (N)?" strip
 *      is open, a quiet line says "Visible noted rows only — other comparisons are kept."
 *  40. Wave 34 — deleting saved comparisons hands back through the same 5-step LIFO Undo stack: a single row
 *      Delete, Delete selected and Clear all put the comparison list they are about to change on the stack (kind
 *      "abhist"), and one Undo click restores the comparisons as they were (pairs, notes, times, order). The undo
 *      row names the action ("Back to the saved comparisons you had before …"); the saved scenarios and the
 *      numbers on screen stay as they are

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

  // The quality-layer pages rewrite the query string on their first render (their own short
  // field params). The navigation entry still holds the URL the visitor opened, so the carried
  // payload (?tk_carry=) is read from there and is never lost to that rewrite.
  function initialSearch() {
    var live = location.search || "";
    if (/[?&]tk_carry=/.test(live)) return live;
    try {
      var e = (window.performance && performance.getEntriesByType) ? performance.getEntriesByType("navigation") : null;
      var nm = (e && e[0] && e[0].name) ? String(e[0].name) : "";
      var i = nm.indexOf("?");
      if (i >= 0) { var q = nm.slice(i).split("#")[0]; if (q.length > 1) return q; }
    } catch (err) {}
    return live;
  }
  var INIT_SEARCH = initialSearch();

  var root = null, out = null, panel = null;
  var fields = [];
  var busy = false;
  var saveTimer = null;
  var lastA = null;
  var pendingApply = null;
  var pendingLast = null;
  var lastAB = null;
  var goalSig = null;
  var ADAPTER = null;          // 2차: the two tools that are not the standard #calculator layout
  var carryInfo = null;        // set after ?tk_carry= was applied: {from, fromName, applied:[{id,before,val}], n, skipped}
  var PANEL_TEXT = {
    kicker: "Your numbers · saved scenarios · A/B · goal seek",
    h: "Save this scenario, compare two, or start from the profit you want",
    sub: "Saved in this browser only — nothing is uploaded. A link carries every number to a colleague, and the CSV opens in Excel or Google Sheets.",
    ab: "A vs B — what changing a number does",
    noun: "calculator",
    goal: true
  };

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
    // Wave 6: a quiet relative percent next to the absolute change, so the size of the move reads at a glance
    var pct = "";
    if (isFinite(a.v) && isFinite(b.v) && Math.abs(a.v) > 1e-9) {
      var p = d / Math.abs(a.v) * 100;
      if (isFinite(p) && Math.abs(p) >= 0.05) pct = " (" + (p > 0 ? "+" : "−") + (Math.abs(p) >= 100 ? Math.abs(p).toFixed(0) : Math.abs(p).toFixed(1)) + "%)";
    }
    return { text: text + pct, dir: d > 0 ? 1 : -1 };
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
    for (var i = 0; i < all.length; i++) {
      if (ADAPTER && ADAPTER.excludeField && ADAPTER.excludeField(all[i])) continue;
      if (isField(all[i])) arr.push(all[i]);
    }
    return arr;
  }
  // adapter payloads that are not plain inputs (the audit's pasted table)
  function readExtra() {
    if (!ADAPTER || !ADAPTER.readExtra) return null;
    try { return ADAPTER.readExtra(); } catch (e) { return null; }
  }
  function writeExtra(ex) {
    if (!ADAPTER || !ADAPTER.writeExtra || !ex) return false;
    try { return ADAPTER.writeExtra(ex); } catch (e) { return false; }
  }
  function labelOf(el) {
    var l = null;
    try { l = document.querySelector('label[for="' + String(el.id).replace(/"/g, '\\"') + '"]'); } catch (e) { l = null; }
    if (!l && el.closest) { try { l = el.closest("label"); } catch (e) { l = null; } }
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
    var all = (ADAPTER && ADAPTER.statNodes) ? ADAPTER.statNodes() : out.querySelectorAll(".stat"), arr = [];
    for (var i = 0; i < all.length; i++) arr.push(all[i]);
    return arr;
  }
  function statValueNode(stat) { return stat.querySelector(".v") || stat; }
  function statParts(node, i) {
    var kEl = node.querySelector(".k"), vEl = node.querySelector(".v");
    if (kEl || vEl) return { label: kEl ? txt(kEl.textContent) : "Result " + (i + 1), raw: vEl ? txt(vEl.textContent) : "" };
    // adapter cards without .k/.v (the UTM builder's .nv rows): the label is the .nk sibling above it
    var prev = node.previousElementSibling, label = "";
    if (prev && prev.className && /(^|\s)nk(\s|$)/.test(String(prev.className))) label = txt(prev.textContent);
    return { label: label || ("Result " + (i + 1)), raw: txt(node.textContent) };
  }
  function capture() {
    var els = statNodes(), stats = [];
    for (var i = 0; i < els.length; i++) {
      var sp = statParts(els[i], i);
      var label = sp.label, raw = sp.raw;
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
  function snSuffix(name) {
    name = txt(name || "");
    if (!name) return "";
    if (name.length > 48) name = name.slice(0, 48);
    return "sn=" + encodeURIComponent(name);
  }
  var shareDroppedExtra = false;
  function buildShareUrl(values, name) {
    var base = location.href.split("#")[0].split("?")[0];
    var v = values || getState();
    var sn = snSuffix(name);
    shareDroppedExtra = false;
    if (HOOK && typeof HOOK.share === "function") {
      // the 2026-12 quality-layer pages read ?<fieldId>=<value> for every input; sn is ignored by them
      var parts = [];
      for (var i = 0; i < fields.length; i++) {
        var el = fields[i];
        if (v[el.id] === undefined || v[el.id] === "") continue;
        parts.push(encodeURIComponent(el.id) + "=" + encodeURIComponent(v[el.id]));
      }
      if (sn) parts.push(sn);
      return base + (parts.length ? "?" + parts.join("&") : "");
    }
    var ex = readExtra();
    if (ex && ex.csv) {
      // adapter pages: one self-describing ?tk= payload; the pasted table rides along only when it fits in a URL
      var full = { __tk2: 1, v: v, e: { csv: ex.csv } };
      var q = "tk=" + b64url(JSON.stringify(full)) + (sn ? "&" + sn : "");
      if (base.length + q.length + 1 <= 7500) return base + "?" + q;
      shareDroppedExtra = true;
    }
    if (ex) {
      var q2 = "tk=" + b64url(JSON.stringify({ __tk2: 1, v: v })) + (sn ? "&" + sn : "");
      return base + "?" + q2;
    }
    // first-generation pages: one self-describing parameter the toolkit reads back
    return base + "?tk=" + b64url(JSON.stringify(v)) + (sn ? "&" + sn : "");
  }
  function readTkParam() {
    var m = /[?&]tk=([^&#]+)/.exec(INIT_SEARCH || "");
    if (!m) return null;
    var json = unb64url(m[1]);
    if (!json) return null;
    try {
      var o = JSON.parse(json);
      if (!o || typeof o !== "object") return null;
      if (o.__tk2) return { v: (o.v && typeof o.v === "object") ? o.v : {}, e: o.e || null };
      return { v: o, e: null };
    } catch (e) { return null; }
  }
  function readSnParam() {
    var m = /[?&]sn=([^&#]*)/.exec(INIT_SEARCH || "");
    if (!m) return "";
    var s = "";
    try { s = decodeURIComponent(m[1].replace(/\+/g, " ")); } catch (e) { s = ""; }
    s = txt(s);
    return s.length > 48 ? s.slice(0, 48) : s;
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
      ".tk-panel .tk-h{font-family:var(--serif,Georgia,serif);font-size:22px;line-height:1.16;font-weight:400;color:var(--ink,#1c1b1a);margin:4px 0 6px;text-transform:none;letter-spacing:0}",
      ".tk-sub,.tk-sub2{font-size:12px;line-height:1.55;color:var(--muted,#6e6a63);margin:0 0 10px;max-width:64ch}",
      ".tk-sub2{margin:0 0 8px}",
      ".tk-panel .tk-h3{font-family:var(--sans,inherit);font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted,#6e6a63);margin:0 0 8px;font-weight:600}",
      ".tk-block{border-top:1px solid var(--rule,#dcd9d3);padding-top:14px;margin-top:14px}",
      ".tk-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:0 0 8px;min-width:0}",
      ".tk-lbl{font-size:11.5px;color:var(--ink-soft,#3a3a40);flex:0 0 auto}",
      ".tk-in{font:inherit;font-size:13px;padding:7px 9px;border:1px solid var(--rule,#dcd9d3);background:var(--paper,#fff);color:var(--ink,#1c1b1a);border-radius:0;min-width:0;max-width:100%;flex:1 1 150px}",
      ".tk-in:focus{outline:2px solid var(--accent,#a8432a);outline-offset:-1px}",
      ".tk-num{flex:0 1 120px}",
      ".tk-ren-cell{display:flex;flex-wrap:wrap;align-items:center;gap:6px;min-width:0}",
      ".tk-ren-cell .tk-in{flex:1 1 80px;width:100%;min-width:0;max-width:100%;padding:4px 7px;font-size:12.5px}",
      ".tk-ren-cell .tk-act{margin:0}",
      ".tk-scen-tools{margin:0 0 8px}",
      ".tk-scen-tools .tk-scen-q{flex:1 1 150px}",
      ".tk-scen-tools .tk-scen-sort{flex:0 1 130px}",
      ".tk-scen-none{display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;font-size:12px;color:var(--muted,#6e6a63);margin:6px 0 2px;line-height:1.55;overflow-wrap:anywhere}",
      ".tk-scen-none .tk-act{margin:0}",
      ".tk-list-wrap,.tk-ab-wrap{margin:6px 0 2px}",
      ".tk-ab-saverow{margin:8px 0 0}",
      ".tk-ab-saverow .tk-note{margin:0}",
      ".tk-ab-hist{margin:10px 0 0;padding-top:8px;border-top:1px dotted var(--rule,#dcd9d3)}",
      ".tk-ab-hist-h{font-family:var(--sans,inherit);font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted,#6e6a63);margin:0 0 6px;font-weight:600}",
      ".tk-ab-hist-row{display:flex;flex-wrap:wrap;align-items:flex-start;gap:2px 10px;padding:6px 0;border-top:1px solid var(--rule,#dcd9d3);min-width:0}",
      ".tk-ab-hist-row:first-child{border-top:0}",
      ".tk-ab-hist-main{flex:1 1 220px;min-width:0}",
      ".tk-ab-hist-names{font-size:12.5px;color:var(--ink,#1c1b1a);line-height:1.45;overflow-wrap:anywhere;word-break:break-word}",
      ".tk-ab-hist-delta{font-size:11.5px;color:var(--muted,#6e6a63);line-height:1.5;overflow-wrap:anywhere;word-break:break-word}",
      ".tk-ab-hist-side{display:flex;flex-wrap:wrap;align-items:center;gap:2px 6px;flex:0 1 auto;min-width:0;max-width:100%}",
      ".tk-ab-hist-at{font-size:11px;color:var(--muted,#6e6a63);white-space:nowrap}",
      ".tk-ab-hist .tk-act{margin:0 0 0 4px}",
      ".tk-ab-hist-note{font-size:11.5px;color:var(--ink-soft,#3a3a40);line-height:1.5;margin:2px 0 0;overflow-wrap:anywhere;word-break:break-word}",
      ".tk-ab-hist-note .tk-act{margin:0 0 0 6px}",
      ".tk-ab-hist-note--none .tk-act{margin:0;font-size:11px}",
      ".tk-ab-hist-note--edit{display:flex;flex-wrap:wrap;align-items:center;gap:4px 6px;min-width:0;margin-top:4px}",
      ".tk-ab-hist-note--edit .tk-in{flex:1 1 140px;min-width:0;max-width:100%;padding:4px 7px;font-size:12px}",
      ".tk-ab-hist-note--edit .tk-act{margin:0}",
      ".tk-ab-hist-notetxt{color:var(--ink,#1c1b1a)}",
      ".tk-ab-hist-tools{margin:0 0 6px}",
      ".tk-ab-hist-tools .tk-in{flex:1 1 140px;min-width:0;max-width:100%;padding:4px 7px;font-size:12px}",
      ".tk-ab-hist-tools .tk-act{margin:0;flex:0 0 auto}",
      ".tk-ab-hist-noted{font:inherit;font-size:11.5px;line-height:1.3;padding:2px 8px;border:1px solid var(--rule,#dcd9d3);background:#fff;color:var(--accent,#a8432a);cursor:pointer;border-radius:0;-webkit-appearance:none;appearance:none;flex:0 0 auto;max-width:100%}",
      ".tk-ab-hist-noted:hover{border-color:var(--accent,#a8432a)}",
      ".tk-ab-hist-noted.is-on{background:var(--ink,#1c1b1a);border-color:var(--ink,#1c1b1a);color:var(--paper,#fff);font-weight:600}",
      ".tk-ab-hist-noted:focus-visible{outline:2px solid var(--accent,#a8432a);outline-offset:2px}",
      ".tk-ab-hist-exportnoted{font:inherit;font-size:11.5px;line-height:1.3;padding:2px 8px;border:1px solid var(--rule,#dcd9d3);background:#fff;color:var(--ink,#1c1b1a);cursor:pointer;border-radius:0;-webkit-appearance:none;appearance:none;flex:0 0 auto;max-width:100%}",
      ".tk-ab-hist-exportnoted:hover{border-color:var(--accent,#a8432a);color:var(--accent,#a8432a)}",
      ".tk-ab-hist-exportnoted:focus-visible{outline:2px solid var(--accent,#a8432a);outline-offset:2px}",
      ".tk-ab-hist-clearnotes{font:inherit;font-size:11.5px;line-height:1.3;padding:2px 8px;border:1px solid var(--rule,#dcd9d3);background:#fff;color:var(--ink,#1c1b1a);cursor:pointer;border-radius:0;-webkit-appearance:none;appearance:none;flex:0 0 auto;max-width:100%}",
      ".tk-ab-hist-clearnotes:hover{border-color:var(--accent,#a8432a);color:var(--accent,#a8432a)}",
      ".tk-ab-hist-clearnotes:focus-visible{outline:2px solid var(--accent,#a8432a);outline-offset:2px}",
      ".tk-ab-hist-keep{font-size:11.5px;color:var(--muted,#6e6a63);line-height:1.5;min-width:0;max-width:100%;overflow-wrap:anywhere}",
      ".tk-ab-hist-none{font-size:11.5px;color:var(--muted,#6e6a63);line-height:1.55;margin:4px 0 2px;overflow-wrap:anywhere}",
      ".tk-ab-hist-head{display:flex;flex-wrap:wrap;align-items:center;gap:2px 8px;margin:0 0 6px;min-width:0}",
      ".tk-ab-hist-head .tk-ab-hist-h{margin:0}",
      ".tk-ab-hist-head .tk-act{margin:0;flex:0 0 auto}",
      ".tk-ab-hist-confirm{display:inline-flex;flex-wrap:wrap;align-items:center;gap:2px 8px;min-width:0}",
      ".tk-ab-hist-ask{font-size:11.5px;color:var(--muted,#6e6a63);line-height:1.5}",
      ".tk-ab-hist-cb{flex:0 0 auto;width:14px;height:14px;min-height:0;margin:3px 0 0;padding:0;accent-color:var(--accent,#a8432a);cursor:pointer}",
      ".tk-ab-hist-cb:focus-visible{outline:2px solid var(--accent,#a8432a);outline-offset:2px}",
      ".tk-scen-cb{width:14px;height:14px;min-height:0;margin:0 6px 0 0;padding:0;vertical-align:-2px;accent-color:var(--accent,#a8432a);cursor:pointer}",
      ".tk-scen-cb:focus-visible{outline:2px solid var(--accent,#a8432a);outline-offset:2px}",
      ".tk-scen-all{width:14px;height:14px;min-height:0;margin:0 6px 0 0;padding:0;vertical-align:-2px;accent-color:var(--accent,#a8432a);cursor:pointer}",
      ".tk-scen-all:focus-visible{outline:2px solid var(--accent,#a8432a);outline-offset:2px}",
      ".tk-scen-all:disabled{opacity:.45;cursor:default}",
      ".tk-scen-selbar{margin:0 0 6px}",
      ".tk-scen-selbar .tk-act{margin:0}",
      ".tk-scen-incwrap{display:inline-flex;align-items:center;gap:4px;font-size:11.5px;line-height:1.4;color:var(--muted,#6e6a63);cursor:pointer;min-width:0;margin:0}",
      ".tk-scen-inc{flex:0 0 auto;width:13px;height:13px;min-height:0;margin:0;padding:0;accent-color:var(--accent,#a8432a);cursor:pointer}",
      ".tk-scen-inc:focus-visible{outline:2px solid var(--accent,#a8432a);outline-offset:2px}",
      ".tk-scen-inc:disabled{opacity:.45;cursor:default}",
      ".tk-scen-incwrap.is-hint{color:var(--accent,#a8432a);font-weight:600}",
      ".tk-scen-incwrap.is-on{color:var(--accent,#a8432a);font-weight:600}",
      ".tk-scen-inc-hint{font-size:11.5px;line-height:1.4;color:var(--accent,#a8432a);font-weight:600;min-width:0;overflow-wrap:anywhere}",
      ".tk-scen-inc-hint.is-on{color:var(--ink-soft,#3a3a40)}",
      ".tk-scen-inc-hint:not(.tk-hide){display:inline-block;max-width:100%;padding:1px 7px;border:1px solid currentColor;background:#fff;line-height:1.45}",
      ".tk-scen-inc-note{font-size:11px;line-height:1.4;color:var(--muted,#6e6a63);min-width:0;max-width:100%;overflow-wrap:anywhere}",
      ".tk-ab-hist-all{flex:0 0 auto;width:14px;height:14px;min-height:0;margin:0;padding:0;accent-color:var(--accent,#a8432a);cursor:pointer}",
      ".tk-ab-hist-all:focus-visible{outline:2px solid var(--accent,#a8432a);outline-offset:2px}",
      ".tk-ab-hist-all:disabled{opacity:.45;cursor:default}",
      ".tk-scen-confirm{display:inline-flex;flex-wrap:wrap;align-items:center;gap:2px 8px;min-width:0}",
      ".tk-scen-ask{font-size:11.5px;color:var(--muted,#6e6a63);line-height:1.5}",
      ".tk-scen-keep{font-size:11.5px;color:var(--muted,#6e6a63);line-height:1.5;font-weight:600}",
      ".tk-ab-tnote{margin:4px 0 0}",
      ".tk-table{width:100%}",
      ".tk-table td,.tk-table th{white-space:normal;vertical-align:top}",
      ".tk-table td.tk-num-c,.tk-table th.tk-num-c{text-align:right;white-space:nowrap}",
      ".tk-table th.tk-num-c.tk-ab-bh{white-space:normal;overflow-wrap:anywhere;word-break:break-word;text-align:right}",
      ".tk-table td.tk-text-c{text-align:left;white-space:normal;overflow-wrap:anywhere;word-break:break-word;min-width:0;max-width:30ch}",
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
      ".tk-delta-chg{color:var(--accent,#a8432a);white-space:nowrap;font-weight:600}",
      ".tk-shared{background:#f4f1ea;border:1px solid var(--rule,#dcd9d3);padding:8px 10px;margin:10px 0 4px;font-size:12px;line-height:1.5;color:var(--ink-soft,#3a3a40);overflow-wrap:anywhere}",
      ".tk-io{margin:8px 0 0;padding-top:2px}",
      ".tk-io .tk-note{margin:0;flex:1 1 220px;min-width:0}",
      ".tk-undo-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;border:1px solid var(--rule,#dcd9d3);background:#f4f1ea;padding:7px 10px;margin:0 0 10px;min-width:0}",
      ".tk-undo-row .tk-note{margin:0;flex:1 1 180px;min-width:0}",
      ".tk-hide{display:none !important}",
      "@media (max-width:520px){",
      ".tk-panel{padding:14px 12px 12px}",
      ".tk-panel .tk-h{font-size:19px}",
      ".tk-in{flex:1 1 100%}",
      ".tk-num{flex:1 1 100%}",
      ".tk-scen-tools .tk-in{flex:1 1 100%}",
      ".tk-table{font-size:11.5px}",
      ".tk-acts{white-space:normal}",
      ".tk-act{margin:0 0 0 4px}",
      ".tk-chip{width:100%}",
      ".tk-ab-wrap .tk-delta-up,.tk-ab-wrap .tk-delta-dn,.tk-ab-wrap .tk-delta-0{white-space:normal}",
      "}",
      ".tk-carry-banner{background:#eef4ef;border-color:#c4dccb;color:#1d3f2c}",
      ".tk-carry{margin:14px 0 2px;padding-top:12px;border-top:1px solid var(--rule,#dcd9d3)}",
      ".tk-carry-head{font-family:var(--sans,inherit);font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted,#6e6a63);margin:0 0 8px;font-weight:600}",
      ".tk-chips{display:flex;flex-wrap:wrap;gap:8px;min-width:0}",
      ".tk-chip{display:flex;flex-direction:column;gap:2px;text-decoration:none;color:var(--ink,#1c1b1a);border:1px solid var(--rule,#dcd9d3);background:var(--paper,#fff);padding:7px 10px;max-width:100%;min-width:0;line-height:1.35}",
      ".tk-chip:hover{border-color:var(--accent,#a8432a)}",
      ".tk-chip-n{font-size:12.5px;font-weight:600;color:var(--ink,#1c1b1a)}",
      ".tk-chip-v{font-size:11.5px;color:var(--muted,#6e6a63);overflow-wrap:anywhere}",
      ".tk-next{font-size:11.5px;line-height:1.55;color:var(--muted,#6e6a63);margin:10px 0 0;padding-top:8px;border-top:1px dotted var(--rule,#dcd9d3)}",
      ".tk-next a{color:var(--accent,#a8432a);text-decoration:underline;text-underline-offset:2px}",
      ".tk-next b{color:var(--ink-soft,#3a3a40);font-weight:600}",
      ".tk-print-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:8px 0 2px;padding-top:8px;border-top:1px dotted var(--rule,#dcd9d3)}",
      ".tk-print-row .tk-note{margin:0}",
      ".tk-nexttool{font-size:11.5px;line-height:1.6;color:var(--muted,#6e6a63);margin:12px 0 0;padding-top:8px;border-top:1px dotted var(--rule,#dcd9d3)}",
      ".tk-nexttool .tk-nt-k{font-family:var(--sans,inherit);font-size:11.5px;color:var(--ink-soft,#3a3a40);font-weight:600;margin-right:8px}",
      ".tk-nexttool a{color:var(--accent,#a8432a);text-decoration:underline;text-underline-offset:2px}",
      ".tk-nexttool .tk-nt-sep{color:var(--muted,#6e6a63);margin:0 6px}",
      "#tk-print-report{display:none}",
      "@media print{.tk-panel{display:none !important}",
      "#print-summary #tk-print-report.tk-on{display:block !important;font-family:var(--sans,Helvetica,Arial,sans-serif);color:#1c1b1a;font-size:9px;line-height:1.4}",
      "#print-summary.tk-ab-print > *:not(#tk-print-report),#print-summary.tk-rpt-print > *:not(#tk-print-report){display:none !important}",
      "#print-summary #tk-print-report .tkpr-k{font-size:8px;letter-spacing:.13em;text-transform:uppercase;color:#a8432a;margin:0 0 2px}",
      "#print-summary #tk-print-report .tkpr-title{font-family:var(--serif,Georgia,serif);font-size:17px;line-height:1.15;margin:0 0 2px;font-weight:400}",
      "#print-summary #tk-print-report .tkpr-meta{font-size:8.6px;color:#6e6a63;margin:0 0 8px;overflow-wrap:anywhere}",
      "#print-summary #tk-print-report table{width:100%;border-collapse:collapse;font-size:8.2px;margin:0 0 8px}",
      "#print-summary #tk-print-report thead{display:table-header-group}",
      "#print-summary #tk-print-report tr{page-break-inside:avoid}",
      "#print-summary #tk-print-report th,#print-summary #tk-print-report td{text-align:left;padding:2px 5px;border-bottom:1px solid #dcd9d3;vertical-align:top;font-size:8.2px}",
      "#print-summary #tk-print-report th{font-size:7.6px;letter-spacing:.06em;text-transform:uppercase;color:#6e6a63}",
      "#print-summary #tk-print-report .num{text-align:right;white-space:nowrap}",
      "#print-summary #tk-print-report .tkpr-h{font-size:9px;letter-spacing:.1em;text-transform:uppercase;color:#6e6a63;margin:8px 0 3px;page-break-after:avoid}",
      "#print-summary #tk-print-report .tkpr-chg{font-size:8.6px;line-height:1.5;margin:0 0 6px;overflow-wrap:anywhere}",
      "#print-summary #tk-print-report .tkpr-note{font-size:8.8px;line-height:1.5;margin:0 0 6px;overflow-wrap:anywhere}",
      "#print-summary #tk-print-report .tkpr-fine{font-size:7.8px;color:#6e6a63;line-height:1.45;margin:6px 0 0}",
      "#print-summary #tk-print-report table.tkpr-m{table-layout:fixed}",
      "#print-summary #tk-print-report table.tkpr-m th.tkpr-ml,#print-summary #tk-print-report table.tkpr-m td.tkpr-ml{text-align:left;overflow-wrap:anywhere;word-break:break-word}",
      "#print-summary #tk-print-report table.tkpr-m th.tkpr-mc{text-align:right;white-space:normal;overflow-wrap:anywhere}",
      "#print-summary #tk-print-report table.tkpr-m td.tkpr-mc{text-align:right;white-space:nowrap}",
      "#print-summary #tk-print-report table.tkpr-m th.tkpr-tc,#print-summary #tk-print-report table.tkpr-m td.tkpr-tc{text-align:left;white-space:normal;overflow-wrap:anywhere;word-break:break-word}",
      "#print-summary #tk-print-report .tkpr-more{font-size:7.8px;color:#6e6a63;margin:0 0 5px}",
      "#print-summary #tk-print-report .tkpr-fine,#print-summary #tk-print-report .tkpr-title{overflow-wrap:anywhere}",
      "#print-summary #tk-print-report.tkpr-dense table{font-size:7.1px}",
      "#print-summary #tk-print-report.tkpr-dense th,#print-summary #tk-print-report.tkpr-dense td{font-size:7.1px;padding:1.6px 3px}",
      "#print-summary #tk-print-report.tkpr-dense th{font-size:6.8px}",
      "#print-summary #tk-print-report.tkpr-dense table.tkpr-m td.tkpr-mc{white-space:normal}",
      "#print-summary #tk-print-report.tkpr-xdense table{font-size:6.4px}",
      "#print-summary #tk-print-report.tkpr-xdense th,#print-summary #tk-print-report.tkpr-xdense td{font-size:6.4px;padding:1.3px 2px}",
      "#print-summary #tk-print-report.tkpr-xdense th{font-size:6.2px}",
      "#print-summary #tk-print-report.tkpr-xdense table.tkpr-m td.tkpr-mc{white-space:normal}",
      "}"
    ].join("");
    var st = document.createElement("style");
    st.id = "tk-style"; st.type = "text/css";
    if (st.styleSheet) st.styleSheet.cssText = css;
    else st.appendChild(document.createTextNode(css));
    (document.head || document.documentElement).appendChild(st);
  }

  // ------------------------------------------------------------------ panel
  function panelHtml() {
    var T = PANEL_TEXT;
    return [
      '<div class="tk-top">',
      '  <div class="tk-kicker">' + T.kicker + '</div>',
      '  <h2 class="tk-h">' + T.h + '</h2>',
      '  <p class="tk-sub">' + T.sub + '</p>',
      '</div>',
      '<div class="tk-undo-row tk-hide" id="tk-undo-row">',
      '  <button class="btn btn--ghost btn--sm" type="button" id="tk-undo">Undo</button>',
      '  <span class="tk-note" id="tk-undo-note"></span>',
      '</div>',
      '<p class="tk-shared tk-hide" id="tk-shared"></p>',
      '<div class="tk-shared tk-carry-banner tk-hide" id="tk-carry">',
      '  <span id="tk-carry-txt"></span>',
      '  <button class="btn btn--ghost btn--sm" type="button" id="tk-carry-reset">Reset to defaults</button>',
      '  <button class="tk-act" type="button" id="tk-carry-no">Dismiss</button>',
      '</div>',
      '<div class="tk-resume tk-hide" id="tk-resume">',
      '  <span id="tk-resume-txt"></span>',
      '  <button class="btn btn--ghost btn--sm" type="button" id="tk-resume-btn">Restore my numbers</button>',
      '  <button class="tk-act" type="button" id="tk-resume-no">Dismiss</button>',
      '</div>',
      '<div class="tk-row tk-save" id="tk-saved">',
      '  <label class="tk-lbl" for="tk-name">Scenario name</label>',
      '  <input class="tk-in" id="tk-name" type="text" maxlength="48" placeholder="e.g. Base case · Price +$5 · January" autocomplete="off">',
      '  <button class="btn btn--accent btn--sm" type="button" id="tk-save">Save scenario</button>',
      '</div>',
      '<p class="tk-empty" id="tk-empty">No saved scenario yet. Change a number, name it above and press Save — it stays here the next time you open this page.</p>',
      '<div class="table-wrap tk-list-wrap tk-hide" id="tk-list-wrap">',
      '  <div class="tk-row tk-scen-tools tk-hide" id="tk-scen-tools">',
      '    <label class="tk-lbl" for="tk-scen-q">Filter</label>',
      '    <input class="tk-in tk-scen-q" id="tk-scen-q" type="text" maxlength="48" placeholder="Filter saved scenarios by name" autocomplete="off">',
      '    <label class="tk-lbl" for="tk-scen-sort">Sort</label>',
      '    <select class="tk-in tk-scen-sort" id="tk-scen-sort">',
      '      <option value="newest">Newest</option>',
      '      <option value="name">Name (A–Z)</option>',
      '      <option value="oldest">Oldest</option>',
      '    </select>',
      '  </div>',
      '  <p class="tk-note tk-hide" id="tk-scen-count"></p>',
      '  <div class="tk-row tk-scen-selbar tk-hide" id="tk-scen-selbar">',
      '    <button class="tk-act tk-ab-hist-copy" type="button" id="tk-scen-expsel">Export selected</button>',
      '    <button class="tk-act tk-act--del" type="button" id="tk-scen-delsel" title="Delete the ticked saved scenarios — saved comparisons are kept">Delete selected</button>',
      '    <label class="tk-scen-incwrap" id="tk-scen-incwrap"><input class="tk-scen-inc" id="tk-scen-inc" type="checkbox" title="Also bundle this calculator&#39;s Recent comparisons in the export"><span id="tk-scen-inc-txt">Include comparisons</span></label>',
      '    <span class="tk-scen-inc-hint tk-hide" id="tk-scen-inc-hint" aria-live="polite"></span>',
      '    <span class="tk-scen-inc-note" id="tk-scen-inc-note">Export selected only - Delete selected removes scenarios, never comparisons.</span>',
      '    <span class="tk-scen-confirm tk-hide" id="tk-scen-delconfirm"><span class="tk-scen-ask" id="tk-scen-delask"></span><span class="tk-scen-keep" id="tk-scen-delkeep">Comparisons kept.</span>',
      '    <button class="tk-act tk-act--del" type="button" id="tk-scen-delyes">Confirm delete</button>',
      '    <button class="tk-act" type="button" id="tk-scen-delno">Cancel</button></span>',
      '  </div>',
      '  <table class="table-mini tk-table" id="tk-list-table">',
      '    <thead><tr><th><input class="tk-scen-all tk-hide" id="tk-scen-all" type="checkbox" aria-label="Select all visible scenarios" title="Select all visible scenarios">Saved scenario</th><th class="tk-num-c">Saved</th><th class="tk-num-c">Use</th></tr></thead>',
      '    <tbody id="tk-list"></tbody>',
      '  </table>',
      '  <p class="tk-scen-none tk-hide" id="tk-scen-none"><span id="tk-scen-none-txt"></span><button class="tk-act" type="button" id="tk-scen-clear">Clear filter</button></p>',
      '  <div class="tk-print-row tk-hide" id="tk-print-row">',
      '    <button class="btn btn--ghost btn--sm" type="button" id="tk-print-scn">Print saved scenarios</button>',
      '    <button class="btn btn--ghost btn--sm" type="button" id="tk-scn-csv">Export matrix CSV</button>',
      '    <button class="btn btn--ghost btn--sm" type="button" id="tk-scn-copy">Copy summary</button>',
      '    <button class="tk-act tk-hide" type="button" id="tk-print-clear">Clear print report</button>',
      '    <span class="tk-note" id="tk-print-hint"></span>',
      '  </div>',
      '</div>',
      '<div class="tk-row tk-io" id="tk-io-row">',
      '  <button class="btn btn--ghost btn--sm tk-hide" type="button" id="tk-export">Export JSON</button>',
      '  <button class="btn btn--ghost btn--sm" type="button" id="tk-import">Import JSON</button>',
      '  <input class="tk-hide" id="tk-import-file" type="file" accept="application/json,.json" tabindex="-1" aria-hidden="true">',
      '  <span class="tk-note" id="tk-io-note">Back up saved scenarios to a JSON file, or bring them in from another browser or a colleague.</span>',
      '</div>',
      '<div class="tk-block">',
      '  <h3 class="tk-h3">' + T.ab + '</h3>',
      '  <div class="tk-row">',
      '    <label class="tk-lbl" for="tk-ab-src">Compare A</label>',
      '    <select class="tk-in" id="tk-ab-src"></select>',
      '    <label class="tk-lbl" for="tk-ab-bsrc">with B</label>',
      '    <select class="tk-in" id="tk-ab-bsrc"></select>',
      '    <button class="btn btn--ghost btn--sm" type="button" id="tk-ab-run">Compare with now</button>',
      '    <button class="btn btn--ghost btn--sm tk-hide" type="button" id="tk-ab-swap">Swap A ↔ B</button>',
      '    <button class="btn btn--ghost btn--sm tk-hide" type="button" id="tk-ab-mid">Save midpoint</button>',
      '    <button class="btn btn--ghost btn--sm tk-hide" type="button" id="tk-ab-psave">Save preset as scenario</button>',
      '  </div>',
      '  <div id="tk-ab-out"></div>',
      '  <div class="tk-row tk-ab-saverow tk-hide" id="tk-ab-saverow">',
      '    <button class="btn btn--ghost btn--sm" type="button" id="tk-ab-save">Save comparison</button>',
      '    <span class="tk-note">Keeps this A and B with its key deltas in this browser.</span>',
      '  </div>',
      '  <div class="tk-ab-hist tk-hide" id="tk-ab-hist">',
      '    <div class="tk-ab-hist-head">',
      '      <input class="tk-ab-hist-all tk-hide" id="tk-ab-hist-all" type="checkbox" aria-label="Select all visible comparisons" title="Select all visible comparisons">',
      '      <p class="tk-ab-hist-h" id="tk-ab-hist-h"></p>',
      '      <button class="tk-act tk-ab-hist-copy tk-hide" type="button" id="tk-ab-hist-copyall">Copy all comparisons</button>',
      '      <button class="tk-act tk-ab-hist-copy tk-hide" type="button" id="tk-ab-hist-csv">Export CSV</button>',
      '      <button class="tk-act tk-ab-hist-copy tk-hide" type="button" id="tk-ab-hist-export">Export JSON</button>',
      '      <button class="tk-act tk-ab-hist-copy tk-hide" type="button" id="tk-ab-hist-import">Import JSON</button>',
      '      <button class="tk-act tk-ab-hist-clearall tk-hide" type="button" id="tk-ab-hist-clearall">Clear all</button>',
      '      <span class="tk-ab-hist-confirm tk-hide" id="tk-ab-hist-confirm"><span class="tk-ab-hist-ask" id="tk-ab-hist-ask"></span>',
      '      <button class="tk-act tk-act--del" type="button" id="tk-ab-hist-clearyes">Confirm clear?</button>',
      '      <button class="tk-act" type="button" id="tk-ab-hist-clearno">Cancel</button></span>',
      '      <button class="tk-act tk-ab-hist-copy tk-hide" type="button" id="tk-ab-hist-expsel">Export selected</button>',
      '      <button class="tk-act tk-act--del tk-hide" type="button" id="tk-ab-hist-delsel">Delete selected</button>',
      '      <span class="tk-ab-hist-confirm tk-hide" id="tk-ab-hist-delconfirm"><span class="tk-ab-hist-ask" id="tk-ab-hist-delask"></span>',
      '      <span class="tk-ab-hist-keep tk-hide" id="tk-ab-hist-delkeep"></span>',
      '      <button class="tk-act tk-act--del" type="button" id="tk-ab-hist-delyes">Confirm delete</button>',
      '      <button class="tk-act" type="button" id="tk-ab-hist-delno">Cancel</button></span>',
      '    </div>',
      '    <input class="tk-hide" id="tk-ab-hist-import-file" type="file" accept="application/json,.json" tabindex="-1" aria-hidden="true">',
      '    <div class="tk-row tk-ab-hist-tools tk-hide" id="tk-ab-hist-tools">',
      '      <input class="tk-in tk-ab-hist-q" id="tk-ab-hist-q" type="text" maxlength="48" placeholder="Filter comparisons…" autocomplete="off" spellcheck="false" aria-label="Filter comparisons">',
      '      <button class="tk-act" type="button" id="tk-ab-hist-clear">Clear</button>',
      '      <button class="tk-ab-hist-noted tk-hide" type="button" id="tk-ab-hist-noted" aria-pressed="false" aria-label="Show only comparisons with a note" title="Show only comparisons that carry a note">Noted (0)</button>',
      '      <button class="tk-act tk-ab-hist-exportnoted tk-hide" type="button" id="tk-ab-hist-exportnoted" aria-label="Export only the noted comparisons as JSON" title="Export only comparisons that carry a note as a JSON backup">Export noted</button>',
      '      <button class="tk-act tk-ab-hist-clearnotes tk-hide" type="button" id="tk-ab-hist-clearnotes" aria-label="Clear the notes on the saved comparisons" title="Remove the note from every saved comparison — the comparisons stay">Clear notes</button>',
      '      <span class="tk-ab-hist-confirm tk-hide" id="tk-ab-hist-nclearconfirm"><span class="tk-ab-hist-ask" id="tk-ab-hist-nclearask"></span>',
      '      <button class="tk-act tk-act--del" type="button" id="tk-ab-hist-nclearyes">Confirm clear notes?</button>',
      '      <button class="tk-act" type="button" id="tk-ab-hist-nclearno">Cancel</button></span>',
      '    </div>',
      '    <p class="tk-ab-hist-none tk-hide" id="tk-ab-hist-none"></p>',
      '    <div id="tk-ab-hist-list"></div>',
      '  </div>',
      '</div>',
      '<div class="tk-block" id="tk-goal-block">',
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
      '<div class="tk-carry tk-hide" id="tk-carry-next">',
      '  <div class="tk-carry-head">Continue with these numbers →</div>',
      '  <div class="tk-chips" id="tk-chips"></div>',
      '</div>',
      '<p class="tk-nexttool tk-hide" id="tk-nexttool"></p>',
      '<p class="tk-next tk-hide" id="tk-next"></p>',
      '<p class="tk-msg" id="tk-msg" role="status" aria-live="polite"></p>'
    ].join("\n");
  }

  function buildPanel() {
    injectCSS();
    panel = document.createElement("section");
    panel.className = "tk-panel";
    panel.id = "tk-panel";
    panel.setAttribute("aria-label", "Saved scenarios, A/B compare and goal seek");
    panel.innerHTML = panelHtml();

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
    if (PANEL_TEXT.goal === false) { var gb = panel.querySelector("#tk-goal-block"); if (gb) gb.className += " tk-hide"; }

    // insert before the page's own toolbar (.btn-row with copy-share / dl-csv / copy-summary)
    var btn = (ADAPTER && ADAPTER.anchorId) ? document.getElementById(ADAPTER.anchorId) :
              (document.getElementById("copy-share") || document.getElementById("copy-csv") ||
               document.getElementById("dl-csv") || document.getElementById("copy-summary"));
    var anchor = btn && btn.closest ? btn.closest(".btn-row") : null;
    var afterHost = (ADAPTER && ADAPTER.insertAfter) ? document.getElementById(ADAPTER.insertAfter) : null;
    if (afterHost && afterHost.parentNode) afterHost.parentNode.insertBefore(panel, afterHost.nextSibling);
    else if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(panel, anchor);
    else out.appendChild(panel);

    $("tk-save").addEventListener("click", onSave);
    $("tk-name").addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); onSave(); } });
    $("tk-name").addEventListener("input", function () { renderCarry(); });
    $("tk-list").addEventListener("click", onListClick);
    $("tk-list").addEventListener("keydown", onListKey);
    $("tk-list").addEventListener("change", onScenChange);   // Wave 20: ticked scenario selection
    if ($("tk-scen-all")) $("tk-scen-all").addEventListener("change", onScenAllChange);   // Wave 21: Select all visible scenarios
    if ($("tk-export")) $("tk-export").addEventListener("click", onExport);
    if ($("tk-import")) $("tk-import").addEventListener("click", function () {
      var fi = $("tk-import-file"); if (fi) { fi.value = ""; fi.click(); }
    });
    if ($("tk-import-file")) $("tk-import-file").addEventListener("change", function () {
      var fi = $("tk-import-file"), file = fi && fi.files && fi.files[0];
      if (file) onImportFile(file);
    });
    if ($("tk-print-scn")) $("tk-print-scn").addEventListener("click", onPrintScenarios);
    if ($("tk-scn-csv")) $("tk-scn-csv").addEventListener("click", onExportMatrix);
    if ($("tk-scn-copy")) $("tk-scn-copy").addEventListener("click", onCopyScenarios);
    if ($("tk-undo")) $("tk-undo").addEventListener("click", onUndo);
    // a page preset button changes several inputs at once: keep the numbers from just before the click.
    // Capture phase runs before the page's own handler; busy=true (A/B comparing a preset) is ignored.
    document.addEventListener("click", function (e) {
      if (busy) return;
      var t = e.target, b = t && t.closest ? t.closest(".preset[data-preset]") : null;
      if (b) pushUndo("you applied the “" + txt(b.textContent).slice(0, 44) + "” preset");
      if (b) setTimeout(abMidFollowScreen, 0);   // Wave 16: after the page's own preset handler has filled the inputs
    }, true);
    if ($("tk-print-clear")) $("tk-print-clear").addEventListener("click", onPrintClear);
    $("tk-ab-run").addEventListener("click", runCompare);
    if ($("tk-ab-src")) $("tk-ab-src").addEventListener("change", onAbSrcChange);
    if ($("tk-ab-bsrc")) $("tk-ab-bsrc").addEventListener("change", onAbBsrcChange);
    if ($("tk-ab-save")) $("tk-ab-save").addEventListener("click", onSaveCompare);
    if ($("tk-ab-hist-list")) $("tk-ab-hist-list").addEventListener("click", onAbHistClick);
    if ($("tk-ab-hist-list")) $("tk-ab-hist-list").addEventListener("keydown", onAbHistKey);
    if ($("tk-ab-swap")) $("tk-ab-swap").addEventListener("click", onAbSwap);
    if ($("tk-ab-mid")) $("tk-ab-mid").addEventListener("click", onSaveMidpoint);
    if ($("tk-ab-psave")) $("tk-ab-psave").addEventListener("click", onSavePresetScn);
    if ($("tk-ab-hist-q")) $("tk-ab-hist-q").addEventListener("input", onAbHistQuery);
    if ($("tk-ab-hist-clear")) $("tk-ab-hist-clear").addEventListener("click", onAbHistClear);
    if ($("tk-ab-hist-noted")) $("tk-ab-hist-noted").addEventListener("click", onAbHistNotedToggle);   // Wave 30: Noted (N)
    if ($("tk-ab-hist-exportnoted")) $("tk-ab-hist-exportnoted").addEventListener("click", onExportNotedComps);   // Wave 31: Export noted
    if ($("tk-ab-hist-clearnotes")) $("tk-ab-hist-clearnotes").addEventListener("click", onClearNotesAsk);   // Wave 32: Clear notes
    if ($("tk-ab-hist-nclearyes")) $("tk-ab-hist-nclearyes").addEventListener("click", onClearNotesYes);
    if ($("tk-ab-hist-nclearno")) $("tk-ab-hist-nclearno").addEventListener("click", onClearNotesNo);
    if ($("tk-ab-hist-copyall")) $("tk-ab-hist-copyall").addEventListener("click", onCopyAllComparisons);
    if ($("tk-ab-hist-csv")) $("tk-ab-hist-csv").addEventListener("click", onExportComparisonsCsv);
    if ($("tk-ab-hist-export")) $("tk-ab-hist-export").addEventListener("click", onExportComparisonsJson);
    if ($("tk-ab-hist-import")) $("tk-ab-hist-import").addEventListener("click", function () {
      var fi = $("tk-ab-hist-import-file"); if (fi) { fi.value = ""; fi.click(); }
    });
    if ($("tk-ab-hist-import-file")) $("tk-ab-hist-import-file").addEventListener("change", function () {
      var fi = $("tk-ab-hist-import-file"), file = fi && fi.files && fi.files[0];
      if (file) onImportComparisonsFile(file);
    });
    if ($("tk-ab-hist-clearall")) $("tk-ab-hist-clearall").addEventListener("click", onClearAllAsk);
    if ($("tk-ab-hist-clearyes")) $("tk-ab-hist-clearyes").addEventListener("click", onClearAllYes);
    if ($("tk-ab-hist-clearno")) $("tk-ab-hist-clearno").addEventListener("click", onClearAllNo);
    if ($("tk-ab-hist-list")) $("tk-ab-hist-list").addEventListener("change", onAbHistChange);   // Wave 19: ticked selection
    if ($("tk-ab-hist-all")) $("tk-ab-hist-all").addEventListener("change", onAbHistAllChange);   // Wave 22: Select all visible comparisons
    if ($("tk-ab-hist-expsel")) $("tk-ab-hist-expsel").addEventListener("click", onExportSelectedComps);
    if ($("tk-ab-hist-delsel")) $("tk-ab-hist-delsel").addEventListener("click", onDeleteSelectedAsk);
    if ($("tk-ab-hist-delyes")) $("tk-ab-hist-delyes").addEventListener("click", onDeleteSelectedYes);
    if ($("tk-ab-hist-delno")) $("tk-ab-hist-delno").addEventListener("click", onDeleteSelectedNo);
    if ($("tk-scen-q")) $("tk-scen-q").addEventListener("input", onScenQuery);
    if ($("tk-scen-sort")) $("tk-scen-sort").addEventListener("change", onScenSort);
    if ($("tk-scen-clear")) $("tk-scen-clear").addEventListener("click", onScenClear);
    if ($("tk-scen-expsel")) $("tk-scen-expsel").addEventListener("click", onExportSelectedScns);
    if ($("tk-scen-inc")) $("tk-scen-inc").addEventListener("change", onScenIncChange);   // Wave 22: Include comparisons
    if ($("tk-scen-delsel")) $("tk-scen-delsel").addEventListener("click", onDeleteSelectedScnsAsk);
    if ($("tk-scen-delyes")) $("tk-scen-delyes").addEventListener("click", onDeleteSelectedScnsYes);
    if ($("tk-scen-delno")) $("tk-scen-delno").addEventListener("click", onDeleteSelectedScnsNo);
    $("tk-goal-run").addEventListener("click", runGoal);
    $("tk-goal-metric").addEventListener("change", function () { fillTarget(true); });
    $("tk-goal-out").addEventListener("click", function (e) {
      var t = e.target;
      if (!t) return;
      if (t.id === "tk-goal-apply" && pendingApply) {
        pushUndo("you applied the goal-seek value");
        busy = true;
        setValue(pendingApply.el, pendingApply.value, true);
        busy = false;
        abMidFollowScreen();   // Wave 16: Save midpoint follows the numbers on screen when B = Now
        clearPresetMarks();   // Wave 18: a goal-seek value is not the preset's own — the highlight comes off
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
      pushUndo("you restored your last visit");
      busy = true; applyState(pendingLast.values); writeExtra(pendingLast.extra); busy = false;
      abMidFollowScreen();   // Wave 16: Save midpoint follows the numbers on screen when B = Now
      clearPresetMarks();   // Wave 18: last visit's numbers are not the preset's own — the highlight comes off
      $("tk-resume").className = "tk-resume tk-hide";
      scheduleSave();
      msg("Restored your numbers from " + fmtWhen(pendingLast.at) + ".");
    });
    if ($("tk-resume-no")) $("tk-resume-no").addEventListener("click", function () {
      $("tk-resume").className = "tk-resume tk-hide";
      ssSet(K_SESS, "1");
    });
    if ($("tk-carry-reset")) $("tk-carry-reset").addEventListener("click", onCarryReset);
    if ($("tk-carry-no")) $("tk-carry-no").addEventListener("click", function () {
      $("tk-carry").className = "tk-shared tk-carry-banner tk-hide";
      carryInfo = null;
    });
    if ($("tk-share")) $("tk-share").addEventListener("click", function () {
      var nm = txt($("tk-name").value);
      var url = buildShareUrl(getState(), nm);
      copyText(url, "Link copied — it carries every number on this page." + (nm ? " It opens as “" + nm + "”." : "") + (shareDroppedExtra ? " The pasted table was too large for a link — send the CSV or Markdown report with it." : ""));
    });
    if ($("tk-csv")) $("tk-csv").addEventListener("click", function () {
      try {
        // adapter pages reuse their own CSV export (the audit's per-ad rows; the UTM matrix)
        if (ADAPTER && ADAPTER.csvTarget) {
          var tgt = $(ADAPTER.csvTarget);
          if (!tgt) { msg("This page has no CSV export to call.", true); return; }
          if (ADAPTER.kind === "audit") {
            var cap0 = capture(), anyNum = false;
            for (var q = 0; q < cap0.stats.length; q++) if (cap0.stats[q].num) anyNum = true;
            if (!anyNum) { msg("Nothing to download yet — paste a table and press Audit this table.", true); return; }
          }
          tgt.click();
          msg("CSV downloaded — " + (ADAPTER.csvName || SLUG + ".csv") + " opens in Excel or Google Sheets.");
          return;
        }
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
  var renaming = -1;          // Wave 9: storage index of the saved row whose name is being edited inline (-1 = none)
  var SCEN_TOOLS_MIN = 4;     // Wave 10: Sort + name filter appear once there are enough saved scenarios to need them
  var scenSort = "newest";    // Wave 10: "newest" (the list's own order) | "name" (A–Z) | "oldest" (by save time)
  var scenQuery = "";         // Wave 10: the name filter text (trimmed)
  // Wave 20: indexes (into loadList()) of the saved scenarios ticked for Export selected / Delete selected, and
  // whether the inline "Confirm delete (N)?" is open. A list change, filter or sort clears both.
  // Wave 27: the ticked rows are kept for this tab in sessionStorage (madae.tk.v1.<slug>.scen_sel) so a reload or
  // Back ticks the same rows again; an explicit reset (filter change / Clear, Sort, Delete selected, Clear all,
  // Import, Load, Save, Rename, Duplicate, a row action, Undo) clears the stored value with it.
  var K_SCENSEL = "madae.tk.v1." + SLUG + ".scen_sel";
  var scenSelRestored = false;
  var scenSel = [], scenDelAsk = false;
  function scenSelWrite() {
    try {
      if (scenSel.length) window.sessionStorage.setItem(K_SCENSEL, JSON.stringify(scenSel));
      else window.sessionStorage.removeItem(K_SCENSEL);
    } catch (e) {}
  }
  function scenSelRestore(list) {
    if (scenSelRestored) return;
    scenSelRestored = true;
    var raw = ssGet(K_SCENSEL);
    if (raw == null) return;
    var arr = null, out = [], i;
    try { arr = JSON.parse(raw); } catch (e) { arr = null; }
    if (Object.prototype.toString.call(arr) === "[object Array]") {
      for (i = 0; i < arr.length; i++) {
        var v = arr[i];
        if (typeof v === "number" && v >= 0 && v < list.length && v % 1 === 0 && out.indexOf(v) < 0) out.push(v);
      }
      out.sort(function (a, b) { return a - b; });
    }
    scenSel = list.length >= 2 ? out : [];
    scenSelWrite();   // Wave 27: the stored copy is cleaned too (stale index, wrong type, corrupt JSON, shorter list)
  }
  // Wave 22: "Include comparisons" in the selection bar — unchecked by default; while ticked, Export selected also
  // carries this calculator's saved comparisons (abhist) in the same saved-scenarios JSON.
  // Wave 25: the ticked state is remembered per calculator in this browser (madae.tk.v1.<slug>.incpref) so the next
  // visit starts with the box ticked again while comparisons are saved; unticking clears the stored choice. The
  // in-page selection reset below still puts the box back to unchecked for the rest of this visit (unchanged).
  var K_INCPREF = "madae.tk.v1." + SLUG + ".incpref";
  function loadIncPref() {
    try {
      var o = JSON.parse(lsGet(K_INCPREF) || "null");
      return !!(o && typeof o === "object" && o.inc === true);
    } catch (e) { return false; }
  }
  function saveIncPref(on) {
    if (on) lsSet(K_INCPREF, JSON.stringify({ v: 1, inc: true }));
    else { try { window.localStorage.removeItem(K_INCPREF); } catch (e) {} }
  }
  var incPrefBoot = loadIncPref();   // Wave 25: the remembered choice, applied once when the selection bar first opens this visit
  var incPrefApplied = false;
  var scenIncCmp = false;
  // Wave 11: the Sort choice and the Filter text stay per tool in this browser (madae.tk.v1.<slug>.listpref).
  var K_LISTPREF = "madae.tk.v1." + SLUG + ".listpref";
  function loadListPrefs() {
    try {
      var o = JSON.parse(lsGet(K_LISTPREF) || "null");
      if (!o || typeof o !== "object") return;
      if (o.sort === "name" || o.sort === "oldest" || o.sort === "newest") scenSort = o.sort;
      if (typeof o.q === "string") scenQuery = cleanTxt(o.q, 48);
    } catch (e) {}
  }
  function saveListPrefs() {
    var o = {};
    if (scenSort !== "newest") o.sort = scenSort;
    if (scenQuery) o.q = scenQuery;
    if (o.sort || o.q) lsSet(K_LISTPREF, JSON.stringify(o));
    else { try { window.localStorage.removeItem(K_LISTPREF); } catch (e) {} }
  }
  loadListPrefs();
  // Wave 10: the order the saved rows are drawn in. Newest is the list's own order (a new save on top, a
  // duplicate right below its original); Oldest flips by save time; Name sorts A–Z ignoring case.
  function scenOrder(list) {
    var idx = [], i;
    for (i = 0; i < list.length; i++) idx.push(i);
    if (scenSort === "name") {
      idx.sort(function (a, b) {
        var x = String(list[a].name).toLowerCase(), y = String(list[b].name).toLowerCase();
        return x < y ? -1 : (x > y ? 1 : a - b);
      });
    } else if (scenSort === "oldest") {
      idx.sort(function (a, b) { return (Date.parse(list[a].at) || 0) - (Date.parse(list[b].at) || 0) || (b - a); });
    }
    return idx;
  }
  function onScenQuery() {
    var q = $("tk-scen-q");
    scenQuery = q ? txt(q.value).slice(0, 48) : "";
    saveListPrefs();   // Wave 11: the filter text is kept for the next visit
    scenSelReset();   // Wave 20: the rows on screen changed — the ticked selection starts over
    renaming = -1;
    renderList();
  }
  function onScenSort() {
    var s = $("tk-scen-sort");
    scenSort = (s && s.value === "name") ? "name" : ((s && s.value === "oldest") ? "oldest" : "newest");
    saveListPrefs();   // Wave 11: the Sort choice is kept for the next visit
    scenSelReset();   // Wave 20: the row order changed — the ticked selection starts over
    renaming = -1;
    renderList();
  }
  function onScenClear() {
    scenQuery = "";
    saveListPrefs();   // Wave 11: Clear filter clears the stored filter text too
    scenSelReset();   // Wave 20: clearing the filter drops the ticked selection too
    renaming = -1;
    renderList();
    var q = $("tk-scen-q");
    if (q) { try { q.focus(); } catch (e) {} }
  }
  function renderList() {
    var list = loadList(), tb = $("tk-list"), wrap = $("tk-list-wrap"), empty = $("tk-empty");
    scenSelRestore(list);   // Wave 27: rows ticked earlier in this tab (reload / Back) come back ticked, stale indexes dropped
    if (!list.length) {
      renaming = -1;
      scenSelReset();   // Wave 20: nothing saved — no ticked selection and no delete confirmation stay
      updateScenSelUI();
      wrap.className = "table-wrap tk-list-wrap tk-hide";
      empty.className = "tk-empty";
      tb.innerHTML = "";
      var ex0 = $("tk-export"); if (ex0) ex0.className = "btn btn--ghost btn--sm tk-hide";
      updatePrintControls();
      return;
    }
    empty.className = "tk-empty tk-hide";
    wrap.className = "table-wrap tk-list-wrap";
    var ex1 = $("tk-export"); if (ex1) ex1.className = "btn btn--ghost btn--sm";
    // Wave 10: sort + filter only when the list is long enough; a short list stays exactly as it was
    var longList = list.length >= SCEN_TOOLS_MIN;
    if (!longList && scenQuery) { scenQuery = ""; saveListPrefs(); }   // Wave 11: 3 or fewer — the stored filter goes too
    if (list.length < 2) scenSelReset(); else scenSelClean(list);   // Wave 20: the ticked selection needs two or more saved scenarios
    var tools = $("tk-scen-tools"), qEl = $("tk-scen-q"), sEl = $("tk-scen-sort");
    var count = $("tk-scen-count"), none = $("tk-scen-none"), noneTxt = $("tk-scen-none-txt"), tbl = $("tk-list-table");
    if (tools) tools.className = "tk-row tk-scen-tools" + (longList ? "" : " tk-hide");
    if (qEl && qEl.value !== scenQuery) qEl.value = scenQuery;
    if (sEl && sEl.value !== scenSort) sEl.value = scenSort;
    var order = scenOrder(list), qLow = scenQuery.toLowerCase(), shown = 0, html = "";
    for (var k = 0; k < order.length; k++) {
      var i = order[k], s = list[i];
      if (qLow && String(s.name).toLowerCase().indexOf(qLow) < 0) continue;
      shown++;
      if (i === renaming) {
        // the row being renamed becomes one full-width editor line (input + Save / Cancel) instead of the table cells
        html += '<tr data-i="' + i + '" class="tk-ren-row"><td class="tk-name tk-name--edit" colspan="3">' +
          '<div class="tk-ren-cell">' +
            '<input class="tk-in tk-ren" id="tk-ren-input" type="text" maxlength="48" size="10" autocomplete="off" spellcheck="false" aria-label="Scenario name" value="' + esc(s.name) + '">' +
            '<button class="tk-act" type="button" data-act="ren-save" data-i="' + i + '">Save</button>' +
            '<button class="tk-act tk-act--del" type="button" data-act="ren-cancel" data-i="' + i + '">Cancel</button>' +
          '</div></td></tr>';
        continue;
      }
      html += '<tr data-i="' + i + '">' +
        '<td class="tk-name">' + (list.length >= 2 ? '<input class="tk-scen-cb" type="checkbox" data-i="' + i + '"' + (scenSel.indexOf(i) >= 0 ? ' checked' : '') + ' aria-label="Select scenario ' + (i + 1) + '">' : '') + esc(s.name) + '</td>' +
        '<td class="tk-num-c">' + esc(fmtWhen(s.at)) + '</td>' +
        '<td class="tk-acts">' +
          '<button class="tk-act" type="button" data-act="load" data-i="' + i + '">Load</button>' +
          '<button class="tk-act" type="button" data-act="cmp" data-i="' + i + '">A/B</button>' +
          '<button class="tk-act" type="button" data-act="link" data-i="' + i + '">Link</button>' +
          '<button class="tk-act" type="button" data-act="rename" data-i="' + i + '">Rename</button>' +
          '<button class="tk-act" type="button" data-act="dup" data-i="' + i + '">Duplicate</button>' +
          '<button class="tk-act tk-act--del" type="button" data-act="del" data-i="' + i + '">Delete</button>' +
        '</td></tr>';
    }
    tb.innerHTML = html;
    var filtering = longList && !!scenQuery;
    if (tbl) tbl.className = "table-mini tk-table" + (shown ? "" : " tk-hide");
    if (count) {
      count.className = "tk-note" + (filtering && shown ? "" : " tk-hide");
      count.textContent = (filtering && shown) ? "Showing " + shown + " of " + list.length + " saved scenarios." : "";
    }
    if (none) none.className = "tk-scen-none" + (filtering && !shown ? "" : " tk-hide");
    if (noneTxt) noneTxt.textContent = (filtering && !shown) ? "No saved scenario matches “" + scenQuery + "”." : "";
    var ri = $("tk-ren-input");
    if (ri) { try { ri.focus(); ri.select(); } catch (e) {} }
    updateScenSelUI();   // Wave 20: Export selected / Delete selected / the inline Confirm delete (N)?
    updatePrintControls();
  }
  // Wave 20: the saved scenario list's ticked selection — each tick is an index into the saved list itself (the row's
  // data-i), so Sort and the name filter never shift which scenario is ticked. Stale / invalid indexes are dropped.
  function scenSelClean(list) {
    list = list || loadList();
    var before = scenSel.join(",");
    var out = [];
    if (list.length < 2) { scenSel = []; scenDelAsk = false; if (before !== "") scenSelWrite(); return out; }
    for (var i = 0; i < scenSel.length; i++) {
      var v = scenSel[i];
      if (typeof v === "number" && v >= 0 && v < list.length && v % 1 === 0 && out.indexOf(v) < 0) out.push(v);
    }
    out.sort(function (a, b) { return a - b; });
    scenSel = out;
    if (!scenSel.length) scenDelAsk = false;
    if (out.join(",") !== before) scenSelWrite();   // Wave 27: a dropped tick leaves the tab's stored selection in step
    return out;
  }
  function scenSelReset() {
    scenSel = []; scenDelAsk = false; scenIncCmp = false;   // Wave 22: the bar closes — Include comparisons starts unchecked again
    scenSelWrite();   // Wave 27: an explicit reset clears the tab's stored selection too
    var cbs = document.querySelectorAll("#tk-list input.tk-scen-cb");
    for (var i = 0; i < cbs.length; i++) cbs[i].checked = false;   // a row action may skip renderList — clear the boxes on screen too
    var inc = $("tk-scen-inc"); if (inc) inc.checked = false;
  }
  function scenSelItems() {
    var list = loadList(), idx = scenSelClean(list), out = [];
    for (var i = 0; i < idx.length; i++) out.push(list[idx[i]]);
    return out;
  }
  // Wave 20: a ticked checkbox on a saved scenario row. Ticking only refreshes the selection bar (no re-render, so the
  // box keeps its focus) and closes any open inline confirmation; nothing about the selection is written to storage.
  function onScenChange(e) {
    var t = e.target;
    if (!t || !t.getAttribute || !t.classList || !t.classList.contains("tk-scen-cb")) return;
    var i = parseInt(t.getAttribute("data-i"), 10), list = loadList();
    if (isNaN(i) || i < 0 || i >= list.length) { scenSelReset(); renderList(); return; }
    renaming = -1;
    scenDelAsk = false;
    var at = scenSel.indexOf(i);
    if (t.checked && at < 0) scenSel.push(i);
    else if (!t.checked && at >= 0) scenSel.splice(at, 1);
    scenSel.sort(function (a, b) { return a - b; });
    scenSelWrite();   // Wave 27: keep the ticked rows for this tab (reload / Back)
    updateScenSelUI();
  }
  // Wave 22: "Include comparisons" in the selection bar — unchecked by default; ticking it only flips the flag the
  // next Export selected reads (no re-render, the box keeps its focus).
  function onScenIncChange(e) {
    var t = e.target;
    if (!t || t.id !== "tk-scen-inc") return;
    if (t.disabled) { t.checked = false; scenIncCmp = false; updateScenIncUI(); return; }
    scenIncCmp = !!t.checked;
    saveIncPref(scenIncCmp);   // Wave 25: remember the choice for the next visit (unticking clears it)
    updateScenIncUI();   // Wave 24: the hint beside the label flips between "not included yet" and "included"
  }
  // Wave 23: the Include comparisons label carries the saved comparison count — "(4)" for all of them,
  // "(2 selected)" while comparison rows are ticked (only those ride along), "(0)" and disabled with none saved.
  // Wave 24: while comparison rows are ticked, the label is emphasised and a hint beside it says how many are ticked
  // and whether they are included yet; the ticked-only tooltip stays and the label text itself is unchanged.
  function updateScenIncUI() {
    var inc = $("tk-scen-inc"), txt = $("tk-scen-inc-txt");
    if (!inc) return;
    var hist = loadAbHist(), total = hist.length;
    var sel = total >= 2 ? abSelClean(hist).length : 0;
    var partial = sel > 0 && sel < total;
    if (total < 1) scenIncCmp = false;
    inc.disabled = total < 1;
    inc.checked = scenIncCmp;
    if (txt) txt.textContent = total < 1 ? "Include comparisons (0)" : (partial ? "Include comparisons (" + sel + " selected)" : "Include comparisons (" + total + ")");
    var tickedTxt = sel + " ticked comparison" + (sel === 1 ? "" : "s") + " of " + total + " saved";
    if (total < 1) inc.title = "No saved comparisons yet — save a comparison in this calculator first";
    else if (partial) inc.title = scenIncCmp ? ("Bundling only the " + tickedTxt + " in the export")
      : (tickedTxt + " in Recent comparisons — tick this box to bundle only those " + sel + " in the export");
    else if (sel > 0) inc.title = scenIncCmp ? ("All " + tickedTxt + " are included in the export")
      : ("All " + tickedTxt + " are ticked in Recent comparisons — tick this box to bundle them in the export");
    else inc.title = "Also bundle this calculator's " + total + " saved comparison" + (total === 1 ? "" : "s") + " in the export";
    var hint = $("tk-scen-inc-hint"), wrap = $("tk-scen-incwrap");
    if (hint) {
      if (sel > 0) {
        hint.textContent = sel + " ticked \u00B7 " + (scenIncCmp ? "included" : "not included yet");
        hint.title = inc.title;
        hint.className = "tk-scen-inc-hint" + (scenIncCmp ? " is-on" : "");
      } else {
        hint.textContent = ""; hint.title = "";
        hint.className = "tk-scen-inc-hint tk-hide";
      }
    }
    if (wrap) wrap.className = "tk-scen-incwrap" + (sel > 0 ? (scenIncCmp ? " is-on" : " is-hint") : "");
  }
  // Wave 21: the saved-list indexes drawn on screen right now (Sort + name filter applied), in display order
  function scenVisibleIdx() {
    var list = loadList(), order = scenOrder(list), qLow = scenQuery.toLowerCase(), out = [];
    for (var k = 0; k < order.length; k++) {
      var i = order[k], s = list[i];
      if (qLow && String(s.name).toLowerCase().indexOf(qLow) < 0) continue;
      out.push(i);
    }
    return out;
  }
  // Wave 21: "Select all" in the saved scenario header — ticks or clears only the rows on screen (filter applied).
  // Ticking a partly ticked box selects every visible row; un-ticking clears the visible rows only.
  function onScenAllChange(e) {
    var t = e.target;
    if (!t || t.id !== "tk-scen-all") return;
    var list = loadList();
    if (list.length < 2) { scenSelReset(); updateScenSelUI(); return; }
    scenDelAsk = false;
    var vis = scenVisibleIdx(), i;
    if (t.checked) {
      for (i = 0; i < vis.length; i++) if (scenSel.indexOf(vis[i]) < 0) scenSel.push(vis[i]);
    } else {
      var keep = [];
      for (i = 0; i < scenSel.length; i++) if (vis.indexOf(scenSel[i]) < 0) keep.push(scenSel[i]);
      scenSel = keep;
    }
    scenSel.sort(function (a, b) { return a - b; });
    scenSelWrite();   // Wave 27: keep the ticked rows for this tab (reload / Back)
    updateScenSelUI();
  }
  function updateScenSelUI() {
    var list = loadList(), n = scenSelClean(list).length;
    var vis = scenVisibleIdx(), onVis = 0;
    for (var v = 0; v < vis.length; v++) if (scenSel.indexOf(vis[v]) >= 0) onVis++;
    var allCb = $("tk-scen-all");
    if (allCb) {
      allCb.className = "tk-scen-all" + (list.length >= 2 ? "" : " tk-hide");   // Wave 21: Select all visible
      allCb.disabled = list.length < 2 || !vis.length;
      allCb.checked = vis.length > 0 && onVis === vis.length;
      allCb.indeterminate = onVis > 0 && onVis < vis.length;
    }
    var cbs = document.querySelectorAll("#tk-list input.tk-scen-cb");
    for (var c = 0; c < cbs.length; c++) cbs[c].checked = scenSel.indexOf(parseInt(cbs[c].getAttribute("data-i"), 10)) >= 0;
    if (n >= 1 && !incPrefApplied) {
      incPrefApplied = true;
      if (incPrefBoot && loadAbHist().length >= 1) scenIncCmp = true;   // Wave 25: remembered Include comparisons choice on the first open this visit
    }
    if (n < 1) scenIncCmp = false;   // Wave 22: the bar closes — Include comparisons starts unchecked again
    updateScenIncUI();   // Wave 23: the label shows the saved comparison count (or the ticked ones) and disables at 0
    var bar = $("tk-scen-selbar"), exp = $("tk-scen-expsel"), del = $("tk-scen-delsel");
    var cfm = $("tk-scen-delconfirm"), ask = $("tk-scen-delask");
    if (bar) bar.className = "tk-row tk-scen-selbar" + (n >= 1 ? "" : " tk-hide");
    if (exp) exp.className = "tk-act tk-ab-hist-copy" + (n >= 1 ? "" : " tk-hide");
    if (del) del.className = "tk-act tk-act--del" + (n >= 1 && !scenDelAsk ? "" : " tk-hide");
    if (cfm) cfm.className = "tk-scen-confirm" + (n >= 1 && scenDelAsk ? "" : " tk-hide");
    if (ask) ask.textContent = (n >= 1 && scenDelAsk) ? "Confirm delete (" + n + ")?" : "";
  }
  // Wave 20: "Export selected" — only the ticked saved scenarios, in saved-list order, as the same saved-scenarios
  // JSON the full Export JSON writes (<slug>-scenarios-selected.json), so Import JSON takes the file back.
  function onExportSelectedScns() {
    var list = loadList(), idx = scenSelClean(list), picked = [], payload;
    if (idx.length < 1) return;   // the button is hidden — nothing ticked
    for (var i = 0; i < idx.length; i++) picked.push(list[idx[i]]);
    try {
      var fn = SLUG + "-scenarios-selected.json";
      payload = scenPayloadFor(picked);
      // Wave 22: while "Include comparisons" is ticked the same file carries this calculator's saved comparisons
      // (abhist) under "comparisons" — the shape Import JSON already merges. Unchecked, nothing is added.
      // Wave 23: when comparison rows are ticked in Recent comparisons, only those ticked rows ride along.
      var cmpN = 0, cmpSelN = 0;
      if (scenIncCmp) {
        var hist = loadAbHist(), cmps = [];
        var ticked = hist.length >= 2 ? abSelClean(hist) : [];
        if (ticked.length && ticked.length < hist.length) {
          for (var hi = 0; hi < ticked.length; hi++) cmps.push(compItemOf(hist[ticked[hi]]));
          cmpSelN = cmps.length;
        } else {
          for (var hj = 0; hj < hist.length; hj++) cmps.push(compItemOf(hist[hj]));
        }
        if (cmps.length) { payload.comparisons = cmps; cmpN = cmps.length; }
      }
      var ok = download(fn, JSON.stringify(payload, null, 2), "application/json;charset=utf-8");
      var incTxt = cmpN ? " with " + cmpN + (cmpSelN ? " selected" : "") + " recent comparison" + (cmpN === 1 ? "" : "s") : "";
      msg(ok ? "Exported " + picked.length + " selected scenario" + (picked.length === 1 ? "" : "s") + incTxt + " — " + fn + ". Import it to restore just these." : "Download blocked by this browser — nothing was exported.", !ok);
    } catch (e) { msg("Export failed in this browser.", true); }
  }
  // Wave 20: "Delete selected" — first click opens the inline "Confirm delete (N)?" / "Cancel" (no window.confirm);
  // only the confirm removes the ticked scenarios and puts the list as it was on the 5-step Undo stack.
  function onDeleteSelectedScnsAsk() {
    var list = loadList();
    if (list.length < 2 || scenSelClean(list).length < 1) return;   // the button is hidden — nothing ticked
    renaming = -1;
    scenDelAsk = true;
    renderList();
  }
  function onDeleteSelectedScnsNo() {
    if (!scenDelAsk) return;
    scenDelAsk = false;
    renderList();
  }
  function scenDeleteSelected() {
    var list = loadList(), idx = scenSelClean(list), n = idx.length;
    if (n < 1) return 0;
    scenDelAsk = false;
    var beforeDel = cloneData(list);   // Wave 20: Delete selected joins the Undo stack as one step
    for (var i = idx.length - 1; i >= 0; i--) list.splice(idx[i], 1);
    if (!persist(list)) { msg("This browser is blocking local storage — nothing was deleted.", true); renderList(); return 0; }
    pushUndoScen("you deleted " + n + " selected scenario" + (n === 1 ? "" : "s"), beforeDel);
    scenSelReset();   // Wave 29: the same clean reset Undo uses — ticks, stored scen_sel, Include comparisons and the confirm strip start over
    renaming = -1;
    renderList();
    buildAbSources();
    if (printMode === "scn") { printMode = null; lastSCN = null; renderPrintReport(); }
    msg("Deleted " + n + " selected scenario" + (n === 1 ? "" : "s") + " — Undo brings them back.");
    return n;
  }
  function onDeleteSelectedScnsYes() {
    if (!scenDelAsk) return;   // only the inline confirm deletes
    scenDeleteSelected();
  }
  // ------------------------------------------------------------------ v5: print every saved scenario side by side
  function updatePrintControls() {
    var list = loadList(), row = $("tk-print-row"), hint = $("tk-print-hint"), clr = $("tk-print-clear");
    if (!row) return;
    var enough = list.length >= 2;
    row.className = "tk-print-row" + (enough ? "" : " tk-hide");
    if (hint) hint.textContent = enough ? list.length + " saved scenarios + Now, side by side — table only." : "";
    if (clr) clr.className = printMode === "scn" ? "tk-act" : "tk-act tk-hide";
  }
  // a saved scenario changed under an open multi-scenario report: drop the stale report
  function invalidateScnReport() {
    if (printMode === "scn") { printMode = null; lastSCN = null; renderPrintReport(); }
    updatePrintControls();
  }
  function onSave() {
    renaming = -1;
    scenSelReset();   // Wave 20: saving changes the list — nothing stays ticked
    var list = loadList();
    var name = txt($("tk-name").value);
    if (!name) name = "Scenario " + (list.length + 1);
    if (name.length > 48) name = name.slice(0, 48);
    var now = new Date().toISOString();
    var entry = { id: newId(), name: name, at: now, values: getState() };
    var ex = readExtra();
    if (ex) entry.extra = ex;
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
    markRecent();
    $("tk-name").value = "";
    if (scenQuery && String(name).toLowerCase().indexOf(scenQuery.toLowerCase()) < 0) { scenQuery = ""; saveListPrefs(); }   // keep the saved row in view (Wave 11: the stored filter goes too)
    renderList();
    buildAbSources();
    if (printMode === "scn") { printMode = null; lastSCN = null; renderPrintReport(); }
    msg((replaced ? "Updated " : "Saved ") + "“" + name + "” — it stays in this browser and is here on your next visit." + (ex && ex.skipped ? " The pasted table was too large to keep in this browser, so only the economics were saved — paste the table again after Load." : ""));
    showNextAsset("save");
  }
  function onListClick(e) {
    var t = e.target;
    if (!t || !t.getAttribute) return;
    var act = t.getAttribute("data-act");
    if (!act) return;
    scenSelReset();   // Wave 20: any action on a row drops the ticked scenario selection (only ticking a box keeps it)
    updateScenSelUI();
    var i = parseInt(t.getAttribute("data-i"), 10);
    var list = loadList(), s = list[i];
    if (!s) return;
    // another action on the list while a name is being edited closes the inline editor first
    if (renaming >= 0 && act !== "rename" && act !== "ren-save" && act !== "ren-cancel") { renaming = -1; renderList(); }
    if (act === "load") {
      pushUndo("you loaded “" + s.name + "”");
      busy = true; applyState(s.values); writeExtra(s.extra); busy = false;
      abMidFollowScreen();   // Wave 16: Save midpoint follows the numbers on screen when B = Now
      clearPresetMarks();   // Wave 18: the numbers are a saved scenario's now — no preset stays highlighted (is-on)
      scheduleSave();
      $("tk-name").value = s.name;
      msg("Loaded “" + s.name + "” into the " + PANEL_TEXT.noun + ".");
    } else if (act === "cmp") {
      var sel = $("tk-ab-src"), bselCmp = $("tk-ab-bsrc");
      sel.value = "scn:" + i;
      // the row's quick A/B compares this scenario with the numbers on screen: if B already holds the same one, go back to Now
      if (bselCmp && bselCmp.value === sel.value) { bselCmp.value = "now"; syncAbRunLabel(); }
      runCompare();
      var host = $("tk-ab-out");
      if (host && host.scrollIntoView) { try { host.scrollIntoView({ block: "nearest" }); } catch (err) {} }
    } else if (act === "link") {
      copyText(buildShareUrl(s.values, s.name), "Link copied — it opens “" + s.name + "” with every number filled in." + (shareDroppedExtra ? " The pasted table was too large for a link — send the CSV or Markdown report with it." : ""));
    } else if (act === "rename") {
      renaming = i;
      renderList();
    } else if (act === "ren-cancel") {
      renaming = -1;
      renderList();
    } else if (act === "ren-save") {
      onRenameSave(i);
    } else if (act === "dup") {
      onDuplicate(i);
    } else if (act === "del") {
      renaming = -1;
      var beforeDel = cloneData(list);   // Wave 10: Delete joins the Undo stack
      list.splice(i, 1);
      var delOk = persist(list);
      if (delOk) pushUndoScen("you deleted “" + s.name + "”", beforeDel);
      renderList();
      buildAbSources();
      if (printMode === "scn") { printMode = null; lastSCN = null; renderPrintReport(); }
      msg(delOk ? "Deleted “" + s.name + "” — Undo brings it back." : "This browser is blocking local storage — nothing was deleted.", !delOk);
    }
  }

  // ------------------------------------------------------------------ v9: inline Rename & Duplicate on a saved scenario row
  function nameTaken(list, name, exceptId) {
    var low = String(name).toLowerCase();
    for (var i = 0; i < list.length; i++) {
      if (exceptId && list[i].id === exceptId) continue;
      if (String(list[i].name).toLowerCase() === low) return true;
    }
    return false;
  }
  function onListKey(e) {
    var t = e.target;
    if (!t || t.id !== "tk-ren-input") return;
    if (e.key === "Enter") { e.preventDefault(); if (renaming >= 0) onRenameSave(renaming); }
    else if (e.key === "Escape") { e.preventDefault(); renaming = -1; renderList(); }
  }
  function onRenameSave(i) {
    scenSelReset();   // Wave 20: a rename changes the list — nothing stays ticked
    var list = loadList(), s = list[i];
    if (!s) { renaming = -1; renderList(); return; }
    var inp = $("tk-ren-input");
    var name = cleanTxt(inp ? inp.value : "", 48);
    if (!name) {
      msg("Type a name for this scenario first — an empty name cannot be saved.", true);
      if (inp) { try { inp.focus(); } catch (e) {} }
      return;
    }
    if (name === s.name) {
      renaming = -1;
      renderList();
      msg("Name unchanged — still “" + s.name + "”.");
      return;
    }
    if (nameTaken(list, name, s.id)) {
      msg("You already saved a scenario called “" + name + "” — pick another name.", true);
      if (inp) { try { inp.focus(); inp.select(); } catch (e) {} }
      return;
    }
    var beforeRen = cloneData(list);   // Wave 10: Rename joins the Undo stack
    var old = s.name;
    s.name = name;
    if (!persist(list)) { s.name = old; msg("This browser is blocking local storage — the name could not be changed.", true); return; }
    pushUndoScen("you renamed “" + old + "” to “" + name + "”", beforeRen);
    renaming = -1;
    renderList();
    buildAbSources();
    if (printMode === "scn") { printMode = null; lastSCN = null; renderPrintReport(); }
    msg("Renamed “" + old + "” to “" + name + "”.");
  }
  // "Jan plan" -> "Jan plan (2)", then "(3)" … — the whole name stays inside 48 characters
  function nextCopyName(list, base) {
    var stem = cleanTxt(base, 48).replace(/\s*\(\d+\)$/, "");
    if (!stem) stem = "Scenario";
    for (var n = 2; n < 1000; n++) {
      var suf = " (" + n + ")";
      var cand = cleanTxt(stem.slice(0, 48 - suf.length) + suf, 48);
      if (!nameTaken(list, cand, null)) return cand;
    }
    return cleanTxt(stem.slice(0, 40) + " " + Date.now().toString(36), 48);
  }
  function cloneData(v) {
    try { return JSON.parse(JSON.stringify(v || {})); } catch (e) { return v || {}; }
  }
  function onDuplicate(i) {
    scenSelReset();   // Wave 20: duplicating adds a row — nothing stays ticked
    var list = loadList(), s = list[i];
    if (!s) return;
    if (list.length >= MAX_SCEN) {
      msg("You already have " + MAX_SCEN + " saved scenarios — the limit. Delete one before duplicating.", true);
      return;
    }
    var nm = nextCopyName(list, s.name);
    var beforeDup = cloneData(list);   // Wave 10: Duplicate joins the Undo stack
    var entry = { id: newId(), name: nm, at: new Date().toISOString(), values: cloneData(s.values) };
    if (s.extra) entry.extra = cloneData(s.extra);
    list.splice(i + 1, 0, entry);
    if (!persist(list)) { msg("This browser is blocking local storage — the scenario could not be duplicated here.", true); return; }
    pushUndoScen("you duplicated “" + s.name + "”", beforeDup);
    renaming = -1;
    renderList();
    buildAbSources();
    if (printMode === "scn") { printMode = null; lastSCN = null; renderPrintReport(); }
    msg("Duplicated “" + s.name + "” as “" + nm + "”.");
  }

  // ------------------------------------------------------------------ v6: back up & restore saved scenarios (JSON export / import)
  var IO_APP = "madae-toolkit", IO_KIND = "saved-scenarios", IO_VER = 1;
  var CMP_KIND = "saved-comparisons";   // Wave 18: the comparisons-only file (<slug>-comparisons.json)
  var IO_MAX_BYTES = 262144, IO_MAX_VAL = 300, IO_MAX_CSV = 120000, IO_MAX_ROWS = 100;
  function cleanTxt(s, max) {
    s = String(s == null ? "" : s).replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").replace(/^\s+|\s+$/g, "");
    return s.length > max ? s.slice(0, max) : s;
  }
  // only scalar values; strings are capped and control characters dropped. A checkbox becomes "1" / "0".
  function cleanVal(el, v) {
    if (v === null || v === undefined) return "";
    var t = typeof v;
    if (t !== "string" && t !== "number" && t !== "boolean") return null;
    if (t === "number" && !isFinite(v)) return null;
    var s = String(v).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "");
    if (s.length > IO_MAX_VAL) s = s.slice(0, IO_MAX_VAL);
    if ((el.type || "").toLowerCase() === "checkbox") return (s === "1" || s === "true") ? "1" : "0";
    if ((el.type || "").toLowerCase() === "number") {
      s = s.replace(/^\s+|\s+$/g, "");
      if (s === "") return "";
      if (!isFinite(Number(s))) return null;
      return s;
    }
    return s;
  }
  function isoOrNow(v) {
    var d = new Date(typeof v === "string" || typeof v === "number" ? v : "");
    if (isNaN(d.getTime())) return new Date().toISOString();
    return d.toISOString();
  }
  function scenRowOf(s, idx) {
    var vals = {}, v = s.values || {};
    for (var j = 0; j < fields.length; j++) {
      var el = fields[j];
      if (Object.prototype.hasOwnProperty.call(v, el.id)) {
        var cv = cleanVal(el, v[el.id]);
        if (cv !== null) vals[el.id] = cv;
      }
    }
    var e = { name: cleanTxt(s.name, 48) || ("Scenario " + (idx + 1)), at: isoOrNow(s.at), values: vals };
    if (s.extra && typeof s.extra === "object") {
      var ex = {};
      if (typeof s.extra.csv === "string" && s.extra.csv) ex.csv = s.extra.csv.slice(0, IO_MAX_CSV);
      if (s.extra.skipped) ex.skipped = true;
      if (ex.csv || ex.skipped) e.extra = ex;
    }
    return e;
  }
  function scenPayloadFor(list) {
    var rows = [];
    for (var i = 0; i < list.length; i++) rows.push(scenRowOf(list[i], i));
    return {
      app: IO_APP, kind: IO_KIND, v: IO_VER, slug: SLUG, tool: toolName(),
      exported: new Date().toISOString(), count: rows.length, scenarios: rows
    };
  }
  function exportPayload() {
    var payload = scenPayloadFor(loadList());
    // Wave 12: the Recent comparisons ride along in the same file (only when there are any, so an old backup shape stays byte-for-byte)
    var hist = loadAbHist(), cmps = [];
    for (var hi = 0; hi < hist.length; hi++) {
      var hc = hist[hi];
      cmps.push({ at: hc.at, aName: hc.aName, bName: hc.bName, bIsNow: hc.bIsNow, aPick: hc.aPick, bPick: hc.bPick,
                  deltas: hc.deltas, gate: hc.gate, note: hc.note || "" });
    }
    if (cmps.length) payload.comparisons = cmps;
    return payload;
  }
  function onExport() {
    var list = loadList();
    if (!list.length) { msg("Nothing to export yet — save a scenario first.", true); return; }
    try {
      var p = exportPayload();
      var ok = download(SLUG + "-scenarios.json", JSON.stringify(p, null, 2), "application/json;charset=utf-8");
      var cmpTxt = (p.comparisons && p.comparisons.length) ? " and " + p.comparisons.length + " recent comparison" + (p.comparisons.length === 1 ? "" : "s") : "";
      msg(ok ? "Exported " + p.count + " saved scenario" + (p.count === 1 ? "" : "s") + cmpTxt + " — " + SLUG + "-scenarios.json. Import it on another browser to restore them." : "Download blocked by this browser — nothing was exported.", !ok);
    } catch (e) { msg("Export failed in this browser.", true); }
  }
  function parseImport(text) {
    text = String(text == null ? "" : text);
    if (!text.replace(/\s+/g, "")) return { error: "That file is empty — nothing was imported." };
    if (text.length > IO_MAX_BYTES) return { error: "That file is too large to be a saved-scenario backup (limit 256 KB) — nothing was imported." };
    var o;
    try { o = JSON.parse(text); } catch (e) { return { error: "That file is not valid JSON — nothing was imported." }; }
    var rows = null, compRows = null, fromSlug = "", isArr = Object.prototype.toString.call(o) === "[object Array]";
    if (isArr) rows = o;
    else if (o && typeof o === "object") {
      // Wave 18: a comparisons-only file (<slug>-comparisons.json) is accepted here too — its comparisons merge, no scenario is touched
      if (o.kind && o.kind !== IO_KIND && o.kind !== CMP_KIND) return { error: "That JSON file is not a saved-scenario backup — nothing was imported." };
      if (Object.prototype.toString.call(o.scenarios) === "[object Array]") rows = o.scenarios;
      if (Object.prototype.toString.call(o.comparisons) === "[object Array]") compRows = o.comparisons;   // Wave 12
      if (typeof o.slug === "string") fromSlug = o.slug;
    }
    if (!rows && !(compRows && compRows.length)) return { error: "That JSON has no saved scenarios — expected a list under “scenarios”." };
    if (!rows) rows = [];
    if (fromSlug && fromSlug !== SLUG) {
      var shown = fromSlug.replace(/[^a-z0-9\-_]/gi, "").slice(0, 60) || "another page";
      return { error: "That backup was exported from a different calculator (" + shown + "). Open that calculator and import it there." };
    }
    var clean = [], rejected = 0, ignored = 0, i, j;
    for (i = 0; i < rows.length && clean.length < IO_MAX_ROWS; i++) {
      var r = rows[i];
      if (!r || typeof r !== "object" || Object.prototype.toString.call(r) === "[object Array]") { rejected++; continue; }
      var vs = r.values;
      if (!vs || typeof vs !== "object" || Object.prototype.toString.call(vs) === "[object Array]") { rejected++; continue; }
      var vals = {}, any = false, bad = false;
      for (j = 0; j < fields.length; j++) {
        var el = fields[j], id = el.id;
        if (Object.prototype.hasOwnProperty.call(vs, id)) {
          var cv = cleanVal(el, vs[id]);
          if (cv === null) { bad = true; break; }
          vals[id] = cv; any = true;
        }
      }
      if (bad) { rejected++; continue; }
      if (!any) { rejected++; continue; }
      for (var k in vs) {
        if (!Object.prototype.hasOwnProperty.call(vs, k)) continue;
        var known = false;
        for (j = 0; j < fields.length; j++) if (fields[j].id === k) { known = true; break; }
        if (!known) ignored++;
      }
      var entry = { name: cleanTxt(r.name, 48) || ("Imported scenario " + (clean.length + 1)), at: isoOrNow(r.at), values: vals };
      if (r.extra && typeof r.extra === "object" && typeof r.extra.csv === "string" && r.extra.csv) {
        entry.extra = r.extra.csv.length <= IO_MAX_CSV ? { csv: r.extra.csv } : { csv: "", skipped: true, size: r.extra.csv.length };
      }
      clean.push(entry);
    }
    // Wave 12: comparisons in the same file go through the same cleaner the list itself uses
    var comps = [], compRejected = 0;
    if (compRows) {
      for (i = 0; i < compRows.length && i < IO_MAX_ROWS; i++) {   // clean them all — the merge keeps 8 and reports the rest
        var ch = abCleanHistItem(compRows[i]);
        if (ch) comps.push(ch);
        else compRejected++;
      }
    }
    if (!clean.length && !comps.length) return { error: "No usable scenario for this calculator was found in that file — nothing was imported." };
    return { rows: clean, rejected: rejected, ignored: ignored, comparisons: comps, compRejected: compRejected };
  }
  // merge: identical name + same numbers = skipped; same name with different numbers = numbered "(2)", "(3)"…
  function importText(text) {
    var p = parseImport(text);
    if (p.error) return p;
    var list = loadList(), added = 0, skipped = 0, renamed = 0, dropped = 0;
    scenSelReset();   // Wave 20: an import changes the list — nothing stays ticked
    for (var i = p.rows.length - 1; i >= 0; i--) {
      var inc = p.rows[i];
      if (list.length >= MAX_SCEN) { dropped++; continue; }
      var dup = false, clash = false;
      for (var j = 0; j < list.length; j++) {
        if (String(list[j].name).toLowerCase() === inc.name.toLowerCase()) {
          if (sameState(list[j].values, inc.values)) { dup = true; break; }
          clash = true;
        }
      }
      if (dup) { skipped++; continue; }
      var nm = inc.name;
      if (clash) {
        for (var n = 2; n < 100; n++) {
          var cand = cleanTxt(inc.name + " (" + n + ")", 48), used = false;
          for (var q = 0; q < list.length; q++) if (String(list[q].name).toLowerCase() === cand.toLowerCase()) { used = true; break; }
          if (!used) { nm = cand; break; }
        }
        renamed++;
      }
      var e = { id: newId(), name: nm, at: inc.at, values: inc.values };
      if (inc.extra) e.extra = inc.extra;
      list.unshift(e);
      added++;
    }
    if (added) {
      if (!persist(list)) return { error: "This browser is blocking local storage — nothing was imported." };
      armUndo("your import");
      renderList();
      buildAbSources();
      if (printMode === "scn") { printMode = null; lastSCN = null; renderPrintReport(); }
    }
    // Wave 12: the file's comparisons merge into Recent comparisons (same cleaner, max 8, newer entry of a pair wins)
    var comp = null;
    if (p.comparisons && p.comparisons.length) {
      comp = abMergeHist(loadAbHist(), p.comparisons);
      comp.rejected = p.compRejected || 0;
      if (comp.added || comp.replaced) {
        if (!saveAbHist(comp.items)) return { error: "This browser is blocking local storage — nothing was imported." };
        abNoteEdit = -1;
        renderAbHist();
        updateAbTableNote();   // Wave 14: an imported note shows on an open table of the same pair
      }
    }
    return { added: added, skipped: skipped, renamed: renamed, dropped: dropped, rejected: p.rejected, ignored: p.ignored, comp: comp };
  }
  function importResultMsg(r) {
    var parts = [];
    parts.push(r.added ? "Imported " + r.added + " scenario" + (r.added === 1 ? "" : "s") : "No new scenarios");
    if (r.skipped) parts.push(r.skipped + " already saved (skipped)");
    if (r.renamed) parts.push(r.renamed + " added under a new number (same name, different numbers)");
    if (r.dropped) parts.push(r.dropped + " left out (the " + MAX_SCEN + "-scenario limit)");
    if (r.rejected) parts.push(r.rejected + " unreadable entr" + (r.rejected === 1 ? "y" : "ies") + " left out");
    var c = r.comp;
    if (c) {
      if (c.added) parts.push(c.added + " recent comparison" + (c.added === 1 ? "" : "s") + " added");
      if (c.replaced) parts.push(c.replaced + " recent comparison" + (c.replaced === 1 ? "" : "s") + " updated");
      if (c.skipped) parts.push(c.skipped + " recent comparison" + (c.skipped === 1 ? "" : "s") + " already saved (skipped)");
      if (c.capped) parts.push(c.capped + " recent comparison" + (c.capped === 1 ? "" : "s") + " left out (the " + AB_HIST_MAX + "-comparison limit)");
      if (c.rejected) parts.push(c.rejected + " unreadable comparison" + (c.rejected === 1 ? "" : "s") + " left out");
    }
    return parts.join(" · ") + ".";
  }
  function onImportFile(file) {
    if (!file) return;
    if (typeof file.size === "number" && file.size > IO_MAX_BYTES) { msg("That file is too large to be a saved-scenario backup (limit 256 KB) — nothing was imported.", true); return; }
    var fr = new FileReader();
    fr.onerror = function () { msg("Could not read that file — nothing was imported.", true); };
    fr.onload = function () {
      var res = importText(String(fr.result || ""));
      if (res.error) { msg(res.error, true); return; }
      msg(importResultMsg(res));
    };
    try { fr.readAsText(file); } catch (e2) { msg("Could not read that file — nothing was imported.", true); }
  }

  // ------------------------------------------------------------------ v8: multi-step Undo (up to 5) — back to the numbers you had before a load, preset, goal, carry or import
  var undoStack = [];         // [{ state, extra, label }] — memory only, newest last, max UNDO_MAX
  var UNDO_MAX = 5;
  var K_RECENT = "madae.tk.v1.recent";
  function sameSnap(snap) {
    if (!snap) return false;
    if (!sameState(snap.state, getState())) return false;
    var a = (snap.extra && snap.extra.csv) ? snap.extra.csv : "";
    var b0 = readExtra(), b = (b0 && b0.csv) ? b0.csv : "";
    return a === b;
  }
  function undoTop() { return undoStack.length ? undoStack[undoStack.length - 1] : null; }
  function updateUndoUI() {
    var row = $("tk-undo-row"), note = $("tk-undo-note"), btn = $("tk-undo");
    if (!row) return;
    var top = undoTop();
    if (!top) {
      row.className = "tk-undo-row tk-hide";
      if (note) note.textContent = "";
      if (btn) { btn.textContent = "Undo"; btn.setAttribute("aria-label", "Undo"); }
      return;
    }
    var n = undoStack.length;
    var what = top.kind === "scen" ? "the saved scenarios" : (top.kind === "notes" ? "the comparison notes" : (top.kind === "abhist" ? "the saved comparisons" : "the numbers"));
    var tl = top.kind === "notes" ? "Clear notes" : top.label;   // Wave 33: the notes Undo names the Clear notes action
    if (note) note.textContent = top.kind === "notes" ? "Back to the comparison notes you had before Clear notes." : ("Back to " + what + " you had before " + top.label + ".");
    if (btn) {
      btn.textContent = n > 1 ? "Undo (" + n + ")" : "Undo";
      btn.setAttribute("aria-label", "Undo — restore " + what + " you had before " + tl + (n > 1 ? " (" + n + " steps)" : ""));
    }
    row.className = "tk-undo-row";
  }
  function pushUndo(label) {
    if (busy) return;
    undoStack.push({ state: getState(), extra: readExtra(), label: label || "the last change" });
    if (undoStack.length > UNDO_MAX) undoStack.splice(0, undoStack.length - UNDO_MAX);
    updateUndoUI();
  }
  // Wave 10: Rename / Duplicate / Delete keep the saved list as it was on the same Undo stack (one LIFO stack of 5).
  // The snapshot also holds the numbers, so an Undo steps from a list change back to a Load without a gap.
  function pushUndoScen(label, scen) {
    if (busy) return;
    undoStack.push({ state: getState(), extra: readExtra(), label: label || "the last change", scen: scen || [], kind: "scen" });
    if (undoStack.length > UNDO_MAX) undoStack.splice(0, undoStack.length - UNDO_MAX);
    updateUndoUI();
  }
  // Wave 33: "Clear notes" pushes the notes it is about to wipe onto the same 5-step LIFO Undo stack — one Undo
  // click writes each note back onto its own comparison (pair key + saved time), leaving the pairs and their order
  // as they are.
  function pushUndoNotes(label, notes) {
    if (busy) return;
    undoStack.push({ state: getState(), extra: readExtra(), label: label || "the last change", notes: notes || [], kind: "notes" });
    if (undoStack.length > UNDO_MAX) undoStack.splice(0, undoStack.length - UNDO_MAX);
    updateUndoUI();
  }
  // Wave 34: deleting saved comparisons (one row Delete, Delete selected, Clear all) pushes the comparison list it
  // is about to change onto the same 5-step LIFO Undo stack — one Undo click restores the comparisons as they were
  // (pairs, notes, times and order), leaving the saved scenarios and the numbers on screen as they are.
  function pushUndoAbHist(label, hist) {
    if (busy) return;
    undoStack.push({ state: getState(), extra: readExtra(), label: label || "the last change", abhist: hist || [], kind: "abhist" });
    if (undoStack.length > UNDO_MAX) undoStack.splice(0, undoStack.length - UNDO_MAX);
    updateUndoUI();
  }
  // an Import does not change the inputs by itself: never replace a still-useful older snapshot with it
  function armUndo(label) {
    if (busy) return;
    var top = undoTop();
    if (top && !sameSnap(top)) return;
    pushUndo(label);
  }
  function onUndo() {
    var snap = undoStack.pop();
    if (!snap) return;
    scenSelReset();   // Wave 20: an Undo changes the list (or the numbers) — the ticked scenario selection starts over
    if (snap.kind === "abhist") {
      // Wave 34: put the saved comparisons back as they were before the Delete / Delete selected / Clear all
      abNoteEdit = -1;
      abClearAsk = false;
      abNotesAsk = false;
      abSelReset();
      if (!saveAbHist(cloneData(snap.abhist || []))) {
        updateUndoUI();
        msg("This browser is blocking local storage — the saved comparisons could not be restored.", true);
        return;
      }
      renderAbHist();
      if (printMode === "ab") renderPrintReport();
      updateAbTableNote();
      updateUndoUI();
      msg("Undone — the saved comparisons are back to what you had before " + snap.label + ".");
      return;
    }
    if (snap.kind === "notes") {
      // Wave 33: put the cleared notes back on their own saved comparisons (pair key + saved time identifies the
      // row), keeping the pairs and their order untouched; a comparison that is no longer saved is simply skipped
      var items = loadAbHist(), notes = snap.notes || [], restored = 0, ni, nj;
      for (ni = 0; ni < notes.length; ni++) {
        for (nj = 0; nj < items.length; nj++) {
          if (abHistNoteKey(items[nj]) === notes[ni][0] && !items[nj].note) { items[nj].note = notes[ni][1]; restored++; break; }
        }
      }
      abNoteEdit = -1;
      abNotesAsk = false;
      if (!restored || !saveAbHist(items)) {
        updateUndoUI();
        msg(restored ? "This browser is blocking local storage — the comparison notes could not be restored." : "Undone — those comparisons are no longer saved.", true);
        return;
      }
      renderAbHist();
      if (printMode === "ab") renderPrintReport();
      updateAbTableNote();
      updateUndoUI();
      msg("Undone — " + restored + " comparison note" + (restored === 1 ? "" : "s") + " back on the saved comparisons.");
      return;
    }
    if (snap.kind === "scen") {
      // Wave 10: put the saved list back as it was before the rename / duplicate / delete
      renaming = -1;
      var okList = persist(cloneData(snap.scen || []));
      // Wave 28: the list is back - start from a clean selection (no stored scen_sel, closed bar, Select all unchecked)
      scenSelReset();
      renderList();
      buildAbSources();
      if (printMode === "scn") { printMode = null; lastSCN = null; renderPrintReport(); }
      updateUndoUI();
      msg(okList ? "Undone — the saved scenarios are back to what you had before " + snap.label + "." : "This browser is blocking local storage — the saved scenarios could not be restored.", !okList);
      return;
    }
    busy = true;
    applyState(snap.state);
    writeExtra(snap.extra);
    busy = false;
    abMidFollowScreen();   // Wave 16: Save midpoint follows the numbers on screen when B = Now
    clearPresetMarks();   // Wave 18: Undo put other numbers back — the preset highlight (is-on) comes off too
    updateUndoUI();
    scheduleSave();
    renderCarry();
    msg("Undone — the numbers are back to what you had before " + snap.label + ".");
  }

  // v7: the /tools/ hub's "Recent" chips — the last 5 calculators where a number was changed or a scenario saved
  function markRecent() {
    var now = Date.now(), arr = [];
    try { arr = JSON.parse(lsGet(K_RECENT) || "[]"); } catch (e) { arr = []; }
    if (!arr || arr.length === undefined) arr = [];
    if (arr.length && arr[0] && arr[0].slug === SLUG && now - (Date.parse(arr[0].at) || 0) < 60000) return;
    var out = [{ slug: SLUG, at: new Date(now).toISOString() }];
    for (var i = 0; i < arr.length && out.length < 5; i++) {
      var t = arr[i];
      if (t && typeof t.slug === "string" && t.slug && t.slug !== SLUG && /^[a-z0-9_-]+$/i.test(t.slug)) out.push({ slug: t.slug.slice(0, 80), at: String(t.at || "") });
    }
    lsSet(K_RECENT, JSON.stringify(out));
  }

  // ------------------------------------------------------------------ v7: multi-scenario matrix CSV + plain-text summary for Slack / Notion / email
  function xlCell(v) {
    var s = String(v == null ? "" : v);
    // spreadsheet formula injection: a cell that starts with = + - @ (or a tab / carriage return) is written as text
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
    return csvCell(s);
  }
  function matrixCsv(scn) {
    scn = scn || buildMultiReport();
    if (!scn) return "";
    var cols = scn.cols.concat([scn.now]), nCols = cols.length, c, i;
    var head = ["Metric"];
    for (c = 0; c < nCols; c++) head.push(cols[c].name);
    var L = [head.map(xlCell).join(",")];
    var nStat = 0;
    for (c = 0; c < nCols; c++) nStat = Math.max(nStat, cols[c].cap.stats.length);
    for (i = 0; i < nStat; i++) {
      var label = "", cells = [];
      for (c = 0; c < nCols; c++) {
        var st = cols[c].cap.stats[i];
        if (st && !label) label = st.label;
        cells.push(st ? st.raw : "—");
      }
      if (!label) continue;
      L.push([label].concat(cells).map(xlCell).join(","));
    }
    var g = ["Five gates"];
    for (c = 0; c < nCols; c++) g.push(gatesShort(cols[c].cap));
    L.push(g.map(xlCell).join(","));
    // the inputs that differ between the columns (same rule as the printed report)
    for (i = 0; i < fields.length; i++) {
      var f = fields[i], first = null, same = true, cells2 = [];
      for (c = 0; c < nCols; c++) {
        var dv = dispFieldVal(f, cols[c].state ? cols[c].state[f.id] : undefined);
        if (c === 0) first = dv; else if (dv !== first) same = false;
        cells2.push(dv);
      }
      if (!same) L.push(["Input · " + labelOf(f)].concat(cells2).map(xlCell).join(","));
    }
    if (ADAPTER && ADAPTER.kind === "audit") {
      var nowCsv = (scn.now.extra && scn.now.extra.csv) ? scn.now.extra.csv : "", exCells = [];
      for (c = 0; c < nCols; c++) {
        var ccsv = (cols[c].extra && cols[c].extra.csv) ? cols[c].extra.csv : "";
        exCells.push(ccsv === nowCsv ? "same as Now" : "own table");
      }
      L.push(["Pasted table"].concat(exCells).map(xlCell).join(","));
    }
    return L.join("\n") + "\n";
  }
  function onExportMatrix() {
    var scn = null;
    try { scn = buildMultiReport(); } catch (e) { msg("Matrix export failed in this browser.", true); return; }
    if (!scn) { msg("Save at least two scenarios to export a matrix.", true); return; }
    var ok = download(SLUG + "-scenario-matrix.csv", "\ufeff" + matrixCsv(scn), "text/csv;charset=utf-8");
    msg(ok ? "CSV downloaded — " + SLUG + "-scenario-matrix.csv: " + scn.shown + " saved scenario" + (scn.shown === 1 ? "" : "s") + " + Now in one table." : "Download blocked by this browser — nothing was exported.", !ok);
  }
  function keyDeltas(aCap, bCap, max) {
    var all = [];
    for (var i = 0; i < bCap.stats.length; i++) {
      var a = aCap.stats[i], b = bCap.stats[i];
      if (!a || !b || !a.num || !b.num) continue;
      if (a.num.unit !== b.num.unit || a.num.money !== b.num.money) continue;
      var d = fmtDelta(a.num, b.num);
      if (!d.dir) continue;
      var rel = Math.abs(a.num.v) > 1e-9 ? Math.abs((b.num.v - a.num.v) / Math.abs(a.num.v)) * 100 : 0;
      all.push({ label: b.label, a: a.raw, b: b.raw, d: d.text, rel: rel });
    }
    all.sort(function (x, y) { return y.rel - x.rel; });
    return { top: all.slice(0, max), total: all.length };
  }
  function gatesDeltaTxt(aCap, bCap) {
    if (aCap.gatePass === null || bCap.gatePass === null) return "";
    var diff = bCap.gatePass - aCap.gatePass;
    return diff === 0 ? "0" : (diff > 0 ? "+" + diff : "−" + Math.abs(diff));
  }
  function scenarioSummaryText(scn) {
    scn = scn || buildMultiReport();
    if (!scn) return "";
    var cols = scn.cols, now = scn.now, c, i;
    var L = [];
    L.push(toolName() + " — " + scn.shown + " saved scenario" + (scn.shown === 1 ? "" : "s") + " vs Now");
    L.push(location.host + location.pathname + " · " + fmtWhen(scn.at));
    if (scn.total > scn.shown) L.push("Showing the " + scn.shown + " most recent of " + scn.total + " saved scenarios.");
    L.push("");
    var g = ["Five gates: Now " + gatesShort(now.cap)];
    for (c = 0; c < cols.length; c++) g.push(cols[c].name + " " + gatesShort(cols[c].cap) + " (" + (gatesDeltaTxt(cols[c].cap, now.cap) || "—") + " vs Now)");
    L.push(g.join(" · "));
    L.push("");
    L.push("Changes vs Now (saved → Now)");
    for (c = 0; c < cols.length; c++) {
      var col = cols[c], bits = [];
      var kd = keyDeltas(col.cap, now.cap, 4);
      for (i = 0; i < kd.top.length; i++) { var k = kd.top[i]; bits.push(k.label + " " + k.a + " → " + k.b + ", " + k.d); }
      var gd = gatesDeltaTxt(col.cap, now.cap);
      var gTxt = (gd && gd !== "0" && col.cap.gatePass !== null && now.cap.gatePass !== null) ? "Five gates " + col.cap.gatePass + " of " + col.cap.gateTotal + " → " + now.cap.gatePass + " of " + now.cap.gateTotal + " (" + gd + ")" : "";
      var other = kd.total - kd.top.length;
      var txtDiff = 0;
      for (i = 0; i < now.cap.stats.length; i++) {
        var sa = col.cap.stats[i], sb = now.cap.stats[i];
        if (!sa || !sb) continue;
        var numPair = sa.num && sb.num && sa.num.unit === sb.num.unit && sa.num.money === sb.num.money;
        if (!numPair && sa.raw !== sb.raw) txtDiff++;
      }
      var parts = [];
      if (gTxt) parts.push(gTxt);
      if (bits.length) parts.push(bits.join(" · "));
      if (other > 0) parts.push("+" + other + " more changed metric" + (other === 1 ? "" : "s"));
      if (!parts.length && txtDiff) parts.push(txtDiff + " text result" + (txtDiff === 1 ? "" : "s") + " differ");
      L.push("· " + col.name + ": " + (parts.length ? parts.join(" · ") : "no result changes"));
    }
    var diffIn = [];
    for (i = 0; i < fields.length; i++) {
      var f = fields[i], ft = null, sameAll = true, vv = [];
      for (c = 0; c < cols.length + 1; c++) {
        var cc = c < cols.length ? cols[c] : now;
        var dv = dispFieldVal(f, cc.state ? cc.state[f.id] : undefined);
        if (c === 0) ft = dv; else if (dv !== ft) sameAll = false;
        vv.push((c < cols.length ? cc.name : "Now") + " " + dv);
      }
      if (!sameAll) diffIn.push(labelOf(f) + " — " + vv.join(" · "));
    }
    if (diffIn.length) { L.push(""); L.push("Inputs that differ: " + diffIn.join(" | ")); }
    return L.join("\n");
  }
  function onCopyScenarios() {
    var scn = null;
    try { scn = buildMultiReport(); } catch (e) { msg("Summary export failed in this browser.", true); return; }
    if (!scn) { msg("Save at least two scenarios to copy a summary.", true); return; }
    copyText(scenarioSummaryText(scn), "Summary copied — paste it into Slack, Notion or an email.");
  }

  // ------------------------------------------------------------------ A/B compare
  function abSourceOptions(list) {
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
    return html;
  }
  // Wave 10: B gets the same saved scenarios and presets as A, with "Now" (the numbers on screen) first and default —
  // so two saved scenarios compare in one pick.
  // Wave 11: both A and B are remembered by scenario id (or preset key) in this browser (madae.tk.v1.<slug>.abpick),
  // so saving, deleting or renaming another row never moves either side, a rename relabels it, and a revisit lands
  // on the same two picks. If the scenario behind a pick is deleted, A falls back to the default (the first saved
  // scenario) and B to Now (the numbers on screen).
  var K_ABPICK = "madae.tk.v1." + SLUG + ".abpick";
  var abAPick = null, abBPick = null;   // {t:"scn",id} | {t:"preset",key}; B also {t:"now"}
  var abOpen = false;                   // Wave 12: a comparison was left open — rebuild the table on the next visit
  function abCleanPick(o) {
    if (!o || typeof o !== "object") return null;
    if (o.t === "now") return { t: "now" };
    if (o.t === "scn" && typeof o.id === "string" && /^[A-Za-z0-9_-]{1,64}$/.test(o.id)) return { t: "scn", id: o.id };
    if (o.t === "preset" && typeof o.key === "string" && /^[A-Za-z0-9_-]{1,64}$/.test(o.key)) return { t: "preset", key: o.key };
    return null;
  }
  function abPickKey(p) {
    if (!p) return "";
    if (p.t === "now") return "now";
    if (p.t === "scn") return "scn:" + p.id;
    if (p.t === "preset") return "preset:" + p.key;
    return "";
  }
  function abPickOfValue(v, list) {
    if (!v) return null;
    if (v === "now") return { t: "now" };
    if (v.indexOf("scn:") === 0) {
      var s = list[parseInt(v.slice(4), 10)];
      return s ? { t: "scn", id: s.id } : null;
    }
    if (v.indexOf("preset:") === 0) return { t: "preset", key: v.slice(7) };
    return null;
  }
  function abValueOfPick(p, list, allowNow) {
    if (!p) return "";
    if (p.t === "now") return allowNow ? "now" : "";
    if (p.t === "scn") {
      for (var i = 0; i < list.length; i++) if (list[i].id === p.id) return "scn:" + i;
      return "";
    }
    if (p.t === "preset") {
      var presets = document.querySelectorAll(".preset[data-preset]");
      for (var j = 0; j < presets.length; j++) if (presets[j].getAttribute("data-preset") === p.key) return "preset:" + p.key;
      return "";
    }
    return "";
  }
  function abReadPick() {
    try {
      var o = JSON.parse(lsGet(K_ABPICK) || "null");
      if (!o || typeof o !== "object" || Object.prototype.toString.call(o) === "[object Array]") return;
      abOpen = (o.open === true);   // Wave 12: only a real boolean true counts — anything else stays folded
      var a = abCleanPick(o.a);
      if (a && a.t !== "now") abAPick = a;
      var b = abCleanPick(o.b);
      if (b) abBPick = b;
    } catch (e) {}
  }
  function abSavePick() {
    var o = {};
    if (abAPick && abAPick.t !== "now") o.a = abAPick;
    if (abBPick && abBPick.t !== "now") o.b = abBPick;
    // Wave 12: "open" rides with the picks — true while a comparison is on screen, false after Clear comparison
    if (o.a || o.b || abOpen) lsSet(K_ABPICK, JSON.stringify({ v: 1, a: o.a || null, b: o.b || { t: "now" }, open: !!abOpen }));
    else { try { window.localStorage.removeItem(K_ABPICK); } catch (e) {} }
  }
  function abSyncPicksFromSelects() {
    var sel = $("tk-ab-src"), bsel = $("tk-ab-bsrc"), list = loadList();
    var ap = sel ? abPickOfValue(sel.value, list) : null;
    abAPick = (ap && ap.t !== "now") ? ap : null;
    var bp = bsel ? abPickOfValue(bsel.value, list) : null;
    abBPick = bp || { t: "now" };
    abSavePick();
  }
  function onAbSrcChange() {
    var sel = $("tk-ab-src");
    if (!sel) return;
    var p = abPickOfValue(sel.value, loadList());
    abAPick = (p && p.t !== "now") ? p : null;
    abSavePick();
    updateAbSwap();   // Wave 13: Swap A ↔ B only stands while both sides are different saved scenarios
  }
  function syncAbRunLabel() {
    var bsel = $("tk-ab-bsrc"), run = $("tk-ab-run");
    if (!bsel || !run) return;
    abBPick = abPickOfValue(bsel.value, loadList()) || { t: "now" };
    run.textContent = (bsel.value && bsel.value !== "now") ? "Compare A vs B" : "Compare with now";
    updateAbSwap();   // Wave 13: Swap A ↔ B follows the two selects (called from buildAbSources too)
  }
  function onAbBsrcChange() {
    syncAbRunLabel();
    abSavePick();
  }
  function buildAbSources() {
    var sel = $("tk-ab-src");
    if (!sel) return;
    var list = loadList();
    var html = abSourceOptions(list);
    if (!html) html = '<option value="">Save a scenario first</option>';
    sel.innerHTML = html;
    var aVal = abValueOfPick(abAPick, list, false);
    if (aVal) {
      sel.value = aVal;   // the stored A scenario is still here (its label follows a rename)
    } else {
      // no picked A yet, or the scenario it pointed at was deleted: default = the first saved scenario
      abAPick = null;
      sel.value = list.length ? "scn:0" : "";
    }
    var bsel = $("tk-ab-bsrc");
    if (bsel) {
      bsel.innerHTML = '<option value="now">Now (the numbers on screen)</option>' + abSourceOptions(list);
      var bVal = abValueOfPick(abBPick, list, true);
      if (!bVal) bVal = "now";   // the scenario B pointed at was deleted: back to Now (the numbers on screen)
      bsel.value = bVal;
      syncAbRunLabel();
    }
    abSavePick();
    updateAbSwap();
  }
  // Wave 13: "Swap A ↔ B" — shown only when both A and B are two different saved scenarios. A preset on A or Now
  // on B has no scenario id to swap, so the button stays hidden (a click can never misfire); the two ids trade
  // places in the selects and in abpick, and the open comparison is rebuilt at once, A and B the other way round.
  function abSwapReady() {
    var sel = $("tk-ab-src"), bsel = $("tk-ab-bsrc");
    if (!sel || !bsel) return false;
    var av = sel.value, bv = bsel.value;
    return av.indexOf("scn:") === 0 && bv.indexOf("scn:") === 0 && av !== bv;
  }
  function updateAbSwap() {
    var btn = $("tk-ab-swap");
    if (btn) btn.className = "btn btn--ghost btn--sm" + (abSwapReady() ? "" : " tk-hide");
    updateAbMid();   // Wave 14: Save midpoint follows the two selects as well
    updateAbPSave();   // Wave 15: Save preset as scenario stands only while Compare A is a preset
  }
  function onAbSwap() {
    var sel = $("tk-ab-src"), bsel = $("tk-ab-bsrc");
    if (!sel || !bsel || !abSwapReady()) return;
    var aVal = sel.value, bVal = bsel.value;
    sel.value = bVal;
    bsel.value = aVal;
    abSyncPicksFromSelects();   // abpick stores the swapped pair
    syncAbRunLabel();
    var before = lastAB;
    runCompare();               // the table is rebuilt at once with A and B the other way round
    if (lastAB && lastAB !== before) msg("Swapped — the comparison now reads A: " + lastAB.name + " vs B: " + lastAB.bName + ".");
  }
  // Wave 14: "Save midpoint" — shown beside Swap A ↔ B only when A and B are two different saved scenarios and at
  // least one numeric input (type=number) differs between them. One click saves a new scenario between the two:
  // every numeric input takes (A + B) / 2 rounded to that input's own step (or the values' decimals), anything else
  // (text, select, checkbox) keeps B's value. A and B stay untouched, the 12-scenario cap holds and the new scenario
  // joins the same 5-step Undo stack as Duplicate / Delete.
  // Wave 16: either side may be a saved scenario or a preset, and B may be Now (the numbers on screen). "Save
  // midpoint" stands whenever A and B are not the same pick and at least one numeric input differs — two saved
  // scenarios, a preset against a scenario, a preset against a preset, or either against Now. A preset's name is the
  // one the A/B table uses ("Preset · <name>") and its inputs are read off the page through abReadPreset (the
  // visitor's own numbers, extra and highlighted preset go back in the same tick); B = Now takes the numbers and
  // extra on screen as they are. The same pick twice, a pick that is gone and equal numbers stay hidden.
  function abPresetBtn(key) {
    var btns = document.querySelectorAll(".preset[data-preset]");
    for (var i = 0; i < btns.length; i++) if (btns[i].getAttribute("data-preset") === key) return btns[i];
    return null;
  }
  function abReadPreset(key) {
    var btn = abPresetBtn(key);
    if (!btn) return null;
    var nowState = getState(), nowExtra = readExtra(), wasBusy = busy, marks = [], all = document.querySelectorAll(".preset[data-preset]"), i;
    for (i = 0; i < all.length; i++) marks.push([all[i], all[i].className]);
    busy = true;   // quiet: no Undo snapshot for the preset, no autosave of the numbers
    try {
      btn.click();   // the page's own preset handler fills its inputs
      return { name: "Preset · " + txt(btn.textContent), values: getState(), extra: readExtra() };
    } finally {
      applyState(nowState);
      writeExtra(nowExtra);
      for (i = 0; i < marks.length; i++) marks[i][0].className = marks[i][1];   // the preset highlight stays as it was
      busy = wasBusy;
    }
  }
  function abPairScns() {
    var sel = $("tk-ab-src"), bsel = $("tk-ab-bsrc");
    if (!sel || !bsel) return null;
    var av = sel.value, bv = bsel.value;
    if (!av || !bv || av === bv) return null;
    var aIsScn = av.indexOf("scn:") === 0, aIsPreset = av.indexOf("preset:") === 0;
    var bIsNow = bv === "now", bIsScn = bv.indexOf("scn:") === 0, bIsPreset = bv.indexOf("preset:") === 0;
    if (!(aIsScn || aIsPreset) || !(bIsNow || bIsScn || bIsPreset)) return null;
    var list = loadList(), a = null, b = null, ai = -1, bi = -1, presetA = null, presetB = null;
    var nowState = bIsNow ? getState() : null, nowExtra = bIsNow ? readExtra() : null;   // B = Now: the numbers on screen, read before any preset click
    if (aIsScn) {
      ai = parseInt(av.slice(4), 10);
      a = list[ai];
      if (!a) return null;
    } else {
      presetA = av.slice(7);
      var prA = abReadPreset(presetA);
      if (!prA) return null;
      a = { name: prA.name, values: prA.values, extra: prA.extra };
    }
    if (bIsNow) {
      b = { name: "Now", values: nowState, extra: nowExtra };
    } else if (bIsScn) {
      bi = parseInt(bv.slice(4), 10);
      b = list[bi];
      if (!b || (a.id && a.id === b.id)) return null;   // gone, or the same saved scenario twice
    } else {
      presetB = bv.slice(7);
      var prB = abReadPreset(presetB);
      if (!prB) return null;
      b = { name: prB.name, values: prB.values, extra: prB.extra };
    }
    if (presetA && presetB && presetA === presetB) return null;   // the same preset twice
    return { a: a, b: b, ai: ai, bi: bi, preset: presetA, presetB: presetB };
  }
  function abMidNumEl(el) { return String(el.getAttribute("type") || "").toLowerCase() === "number"; }
  function abMidNum(v) {
    if (v === undefined || v === null) return NaN;
    var s = String(v).replace(/^\s+|\s+$/g, "");
    if (s === "") return NaN;
    var n = Number(s);
    return isFinite(n) ? n : NaN;
  }
  function abMidRound(el, v, aStr, bStr) {
    var step = parseFloat(el.getAttribute("step"));
    if (isFinite(step) && step > 0) return String(snapTo(v, 0, step));   // nearest whole step (a min like 0.01 is a validator offset, not the round grid)

    var m1 = /\.(\d+)$/.exec(String(aStr).replace(/^\s+|\s+$/g, "")), m2 = /\.(\d+)$/.exec(String(bStr).replace(/^\s+|\s+$/g, ""));
    var dec = Math.min(4, Math.max(m1 ? m1[1].length : 0, m2 ? m2[1].length : 0));
    return String(Number(v.toFixed(dec)));
  }
  function abMidBuild(s) {
    var vals = cloneData(s.b.values || {}), diff = 0, i;
    for (i = 0; i < fields.length; i++) {
      var el = fields[i];
      var bRaw = (s.b.values && s.b.values[el.id] !== undefined) ? String(s.b.values[el.id]) : "";
      var aRaw = (s.a.values && s.a.values[el.id] !== undefined) ? String(s.a.values[el.id]) : "";
      vals[el.id] = bRaw;   // text, select, checkbox and anything that is not two numbers keep B's value
      if (!abMidNumEl(el)) continue;
      var av = abMidNum(aRaw), bv = abMidNum(bRaw);
      if (!isFinite(av) || !isFinite(bv)) continue;
      vals[el.id] = abMidRound(el, (av + bv) / 2, aRaw, bRaw);
      if (Math.abs(av - bv) > 1e-9) diff++;
    }
    return { vals: vals, diff: diff };
  }
  function abMidReady() {
    var s = abPairScns();
    return !!(s && abMidBuild(s).diff >= 1);
  }
  function updateAbMid() {
    var btn = $("tk-ab-mid");
    if (!btn) return;
    btn.className = "btn btn--ghost btn--sm" + (abMidReady() ? "" : " tk-hide");
  }
  // Wave 16: with B = Now (the numbers on screen) whether Save midpoint stands depends on the numbers on the page, so it
  // follows the visitor's own edits (change) and the toolkit's Load / Undo / goal apply / hydrate. The busy guard keeps
  // it quiet while the toolkit itself is reading a preset or putting the visitor's numbers back.
  function abMidFollowScreen() {
    if (busy) return;
    var bsel = $("tk-ab-bsrc");
    if (bsel && bsel.value === "now") updateAbMid();
  }
  // Wave 17: a highlighted preset (is-on) is only honest while the numbers on screen are still that preset's own.
  // The visitor's own edit of a field (input / change) clears the highlight. While the toolkit itself changes the
  // numbers (Compare, abReadPreset) busy guards the highlight; Wave 18 clears it right after the toolkit's own
  // number changes too — scenario Load, Load A, Undo, Resume, carry / carry reset, Goal apply and a ?tk= link.
  function clearPresetMarks() {
    if (busy) return;
    var on = document.querySelectorAll(".preset.is-on");
    for (var i = 0; i < on.length; i++) on[i].classList.remove("is-on");
  }
  function onSaveMidpoint() {
    var s = abPairScns();
    if (!s) return;
    var mv = abMidBuild(s);
    if (mv.diff < 1) return;   // the button is hidden — nothing to save
    var list = loadList();
    if (list.length >= MAX_SCEN) {
      msg("You already have " + MAX_SCEN + " saved scenarios — the limit. Delete one before saving a midpoint.", true);
      return;
    }
    var base = cleanTxt("Mid: " + s.a.name + " / " + s.b.name, 48) || "Mid";
    var nm = nameTaken(list, base, null) ? nextCopyName(list, base) : base;
    var beforeMid = cloneData(list);
    var entry = { id: newId(), name: nm, at: new Date().toISOString(), values: mv.vals };
    if (s.b.extra) entry.extra = cloneData(s.b.extra);
    abSyncPicksFromSelects();   // keep A and B on the same scenarios while the new row shifts the list
    list.unshift(entry);
    if (!persist(list)) { msg("This browser is blocking local storage — the midpoint could not be saved here.", true); return; }
    pushUndoScen("you saved the midpoint “" + nm + "”", beforeMid);
    scenSelReset();   // Wave 20: the new row shifts the list — nothing stays ticked
    renaming = -1;
    renderList();
    buildAbSources();
    if (printMode === "scn") { printMode = null; lastSCN = null; renderPrintReport(); }
    msg("Saved “" + nm + "” — half way between “" + s.a.name + "” and “" + s.b.name + "”.");
  }
  // Wave 15: "Save preset as scenario" — shown in the Compare row only while Compare A holds a preset on this page.
  // One click saves that preset's inputs as a new saved scenario named "Preset: <name>" (48 cut, " (2)" when the
  // name is taken), on the same 12-scenario cap and 5-step Undo stack as Duplicate / Delete. The screen numbers,
  // the preset highlight and the A and B picks stay exactly as they were.
  function abPresetSel() {
    var sel = $("tk-ab-src");
    if (!sel || sel.value.indexOf("preset:") !== 0) return null;
    var key = sel.value.slice(7), btn = abPresetBtn(key);
    return btn ? { key: key, label: txt(btn.textContent) } : null;
  }
  function updateAbPSave() {
    var btn = $("tk-ab-psave");
    if (btn) btn.className = "btn btn--ghost btn--sm" + (abPresetSel() ? "" : " tk-hide");
  }
  function onSavePresetScn() {
    var ps = abPresetSel();
    if (!ps) return;   // hidden — nothing to save
    var list = loadList();
    if (list.length >= MAX_SCEN) {
      msg("You already have " + MAX_SCEN + " saved scenarios — the limit. Delete one before saving this preset.", true);
      return;
    }
    var pr = abReadPreset(ps.key);
    if (!pr) return;
    var base = cleanTxt("Preset: " + ps.label, 48) || "Preset";
    var nm = nameTaken(list, base, null) ? nextCopyName(list, base) : base;
    var beforePs = cloneData(list);
    var entry = { id: newId(), name: nm, at: new Date().toISOString(), values: pr.values };
    if (pr.extra) entry.extra = cloneData(pr.extra);
    abSyncPicksFromSelects();   // A stays on the preset and B on the same scenario while the new row shifts the list
    list.unshift(entry);
    if (!persist(list)) { msg("This browser is blocking local storage — the preset could not be saved here.", true); return; }
    pushUndoScen("you saved the preset “" + ps.label + "” as a scenario", beforePs);
    scenSelReset();   // Wave 20: the new row shifts the list — nothing stays ticked
    renaming = -1;
    renderList();
    buildAbSources();
    if (printMode === "scn") { printMode = null; lastSCN = null; renderPrintReport(); }
    msg("Saved “" + nm + "” — the preset is now a saved scenario.");
  }
  // Wave 19: "Save Now as scenario" — stands inside an open comparison table only while B is Now
  // (lastAB.bPick.t === "now"). One click saves the numbers on screen as a new saved scenario named "Now YYYY-MM-DD"
  // (local date; " (2)", " (3)" … when the name is taken; 48 cut), on the same 12-scenario cap and 5-step Undo stack
  // as Duplicate / Save midpoint. The screen numbers, the preset highlight and the open table stay as they were.
  function nowScnName(list) {
    var d = new Date();
    function p(n) { return n < 10 ? "0" + n : "" + n; }
    var base = cleanTxt("Now " + d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()), 48) || "Now";
    return nameTaken(list, base, null) ? nextCopyName(list, base) : base;
  }
  function onSaveNowScn() {
    if (!lastAB || !lastAB.bPick || lastAB.bPick.t !== "now") return;   // the button only stands while B is Now
    var list = loadList();
    if (list.length >= MAX_SCEN) {
      msg("You already have " + MAX_SCEN + " saved scenarios — the limit. Delete one before saving Now.", true);
      return;
    }
    var nm = nowScnName(list);
    var beforeNow = cloneData(list);
    var entry = { id: newId(), name: nm, at: new Date().toISOString(), values: getState() };
    var ex = readExtra();
    if (ex) entry.extra = cloneData(ex);
    abSyncPicksFromSelects();   // keep A and B on the same picks while the new row shifts the list
    list.unshift(entry);
    if (!persist(list)) { msg("This browser is blocking local storage — Now could not be saved here.", true); return; }
    pushUndoScen("you saved Now as “" + nm + "”", beforeNow);
    scenSelReset();   // Wave 20: the new row shifts the list — nothing stays ticked
    renaming = -1;
    renderList();
    buildAbSources();
    if (printMode === "scn") { printMode = null; lastSCN = null; renderPrintReport(); }
    msg("Saved “" + nm + "” — the numbers on screen are now a saved scenario. Pick it as B to compare again.");
  }
  // Wave 20: "Save pair as scenarios" — stands inside an open comparison table while Compare A is a preset and B is
  // Now (aPick.t === "preset" && bPick.t === "now"). Wave 21: also while A and B are both presets
  // (aPick.t === "preset" && bPick.t === "preset"). One click saves both at once: A as "Preset: <name>" and the
  // second side as "Now YYYY-MM-DD" (the numbers on screen) or "Preset: <name>" (a preset B); each " (2)", " (3)" …
  // when the name is taken — the same preset twice or a shared label is safely numbered too — 48 cut. Two free
  // scenario slots are needed (11 saved or fewer) — otherwise a clear error and nothing changes. One 5-step Undo
  // snapshot puts both names back; the screen numbers, the preset highlight and the open table stay.
  function onSavePairScns() {
    if (!lastAB || !lastAB.aPick || lastAB.aPick.t !== "preset" || !lastAB.bPick) return;   // the button only stands while A is a preset
    var bIsNow2 = lastAB.bPick.t === "now", bIsPreset2 = lastAB.bPick.t === "preset";
    if (!bIsNow2 && !bIsPreset2) return;
    var list = loadList();
    if (MAX_SCEN - list.length < 2) {
      msg("Saving the pair needs 2 free scenario slots — you have " + list.length + " of " + MAX_SCEN + " saved. Delete a scenario first.", true);
      return;
    }
    var pbtn = abPresetBtn(lastAB.aPick.key);
    if (!pbtn) return;
    var pr = abReadPreset(lastAB.aPick.key);
    if (!pr) return;
    var pBase = cleanTxt("Preset: " + txt(pbtn.textContent), 48) || "Preset";
    var pName = nameTaken(list, pBase, null) ? nextCopyName(list, pBase) : pBase;
    var takenAfterP = list.concat([{ id: "__pair", name: pName }]);   // the second name sees A's new name too
    var secondName, secondValues, secondExtra = null;
    if (bIsNow2) {
      secondName = nowScnName(takenAfterP);
      secondValues = getState();
      secondExtra = readExtra();
    } else {
      var bbtn = abPresetBtn(lastAB.bPick.key);
      if (!bbtn) return;
      var prB = abReadPreset(lastAB.bPick.key);
      if (!prB) return;
      var bBase = cleanTxt("Preset: " + txt(bbtn.textContent), 48) || "Preset";
      secondName = nameTaken(takenAfterP, bBase, null) ? nextCopyName(takenAfterP, bBase) : bBase;
      secondValues = prB.values;
      secondExtra = prB.extra || null;
    }
    var at = new Date().toISOString();
    var pEntry = { id: newId(), name: pName, at: at, values: pr.values };
    if (pr.extra) pEntry.extra = cloneData(pr.extra);
    var nEntry = { id: newId(), name: secondName, at: at, values: secondValues };
    if (secondExtra) nEntry.extra = cloneData(secondExtra);
    var beforePair = cloneData(list);
    abSyncPicksFromSelects();   // A and B stay on the same picks while the two new rows shift the list
    list.unshift(nEntry);
    list.unshift(pEntry);
    if (!persist(list)) { msg("This browser is blocking local storage — the pair could not be saved here.", true); return; }
    pushUndoScen("you saved the pair “" + pName + "” and “" + secondName + "”", beforePair);
    scenSelReset();
    renaming = -1;
    renderList();
    buildAbSources();
    if (printMode === "scn") { printMode = null; lastSCN = null; renderPrintReport(); }
    msg("Saved “" + pName + "” and “" + secondName + "” — the pair is now two saved scenarios.");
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
    var sel = $("tk-ab-src"), bsel = $("tk-ab-bsrc"), host = $("tk-ab-out");
    if (!sel || !sel.value) { msg("Save a scenario or pick a preset to compare.", true); return; }
    var value = sel.value, bValue = (bsel && bsel.value) ? bsel.value : "now";
    abSyncPicksFromSelects();   // Wave 11: the A and B picks (by id) stay in this browser
    if (bValue === value) { msg("A and B are the same — pick a different scenario for B.", true); return; }
    var aName = "", aState = null, aCap = null, aExtra = null;
    var bIsNow = (bValue === "now"), bName = "", bState = null, bCap = null, bExtra = null;
    var nowState = getState(), nowCap = capture();   // what the visitor has on screen right now
    var nowExtra = readExtra();
    if (bIsNow) { bState = nowState; bCap = nowCap; bExtra = nowExtra; }
    var missing = "";
    // put one saved scenario or preset into the page and read the page's own result cards
    function pick(v) {
      if (v.indexOf("scn:") === 0) {
        var s = loadList()[parseInt(v.slice(4), 10)];
        if (!s) return null;
        applyState(s.values); writeExtra(s.extra);
        return { name: "Saved · " + s.name, state: getState(), cap: capture(), extra: s.extra || null };
      }
      if (v.indexOf("preset:") === 0) {
        var key = v.slice(7), btn = null, btns = document.querySelectorAll(".preset[data-preset]");
        for (var i = 0; i < btns.length; i++) if (btns[i].getAttribute("data-preset") === key) btn = btns[i];
        if (!btn) return null;
        btn.click();
        return { name: "Preset · " + txt(btn.textContent).slice(0, 44), state: getState(), cap: capture(), extra: readExtra() };
      }
      return null;
    }
    // Wave 16: the visitor's preset highlight (is-on) is captured before a preset is clicked to read it, and put back
    // in the same tick below — a compared preset never stays highlighted as if it were the visitor's own pick.
    var preMarks = [], preAll = document.querySelectorAll(".preset[data-preset]");
    for (var pm = 0; pm < preAll.length; pm++) preMarks.push([preAll[pm], preAll[pm].className]);
    busy = true;
    try {
      if (value.indexOf("scn:") === 0 || value.indexOf("preset:") === 0) {
        var pa = pick(value);
        if (!pa) missing = value.indexOf("preset:") === 0 ? "That preset is not on this page." : "That saved scenario is no longer here.";
        else { aName = pa.name; aState = pa.state; aCap = pa.cap; aExtra = pa.extra; }
      }
      if (!missing && !bIsNow) {
        var pb = pick(bValue);
        if (!pb) missing = bValue.indexOf("preset:") === 0 ? "That preset is not on this page." : "That saved scenario is no longer here.";
        else { bName = pb.name; bState = pb.state; bCap = pb.cap; bExtra = pb.extra; }
      }
    } finally {
      busy = true; applyState(nowState); writeExtra(nowExtra);   // put the visitor's own numbers back
      for (var pn = 0; pn < preMarks.length; pn++) preMarks[pn][0].className = preMarks[pn][1];   // Wave 16: and the preset highlight as it was
      busy = false;
    }
    if (missing || !aCap || !bCap) { msg(missing || "Save a scenario or pick a preset to compare.", true); return; }
    lastA = { name: aName, state: aState, cap: aCap, extra: aExtra };

    var rows = "", abRows = [], movedNums = [];
    for (var j = 0; j < bCap.stats.length; j++) {
      var a = aCap.stats[j], b = bCap.stats[j];
      if (!a || !b) continue;
      var dHtml = "—", plain = "—", numeric = false;
      if (a.num && b.num && a.num.unit === b.num.unit && a.num.money === b.num.money) {
        numeric = true;
        var d = fmtDelta(a.num, b.num);
        var cls = d.dir > 0 ? "tk-delta-up" : (d.dir < 0 ? "tk-delta-dn" : "tk-delta-0");
        dHtml = '<span class="' + cls + '">' + esc(d.text) + '</span>';
        plain = d.text;
        if (d.dir) {   // Wave 11: the biggest moves are the key deltas kept with a saved comparison
          var relM = Math.abs(a.num.v) > 1e-9 ? Math.abs((b.num.v - a.num.v) / Math.abs(a.num.v)) * 100 : 0;
          movedNums.push({ label: b.label, d: d.text, rel: relM });
        }
      } else if (a.raw || b.raw) {
        // text results (the UTM builder's names and URLs): say whether the row changed instead of a meaningless delta
        var sameTxt = a.raw === b.raw;
        dHtml = '<span class="' + (sameTxt ? "tk-delta-0" : "tk-delta-chg") + '">' + (sameTxt ? "same" : "changed") + '</span>';
        plain = sameTxt ? "same" : "changed";
      }
      var cellCls = numeric ? "tk-num-c" : "tk-text-c";
      rows += "<tr><td>" + esc(b.label) + '</td><td class="' + cellCls + '">' + esc(a.raw) + '</td><td class="' + cellCls + '">' + esc(b.raw) + '</td><td class="tk-num-c">' + dHtml + "</td></tr>";
      abRows.push({ label: b.label, a: a.raw, b: b.raw, d: plain });
    }
    // gates row
    var gd = "—", gPlain = "—";
    if (aCap.gatePass !== null && bCap.gatePass !== null) {
      var diff = bCap.gatePass - aCap.gatePass;
      gPlain = diff === 0 ? "0" : (diff > 0 ? "+" + diff : "−" + Math.abs(diff));
      gd = '<span class="' + (diff > 0 ? "tk-delta-up" : (diff < 0 ? "tk-delta-dn" : "tk-delta-0")) + '">' + esc(gPlain) + "</span>";
    }
    rows += "<tr><td><b>Five gates</b></td><td class=\"tk-num-c\">" + esc(gatesShort(aCap)) + '</td><td class="tk-num-c">' + esc(gatesShort(bCap)) + '</td><td class="tk-num-c">' + gd + "</td></tr>";
    abRows.push({ label: "Five gates", a: gatesShort(aCap), b: gatesShort(bCap), d: gPlain });

    var changedAll = changedInputs(aState, bState);
    var changed = changedAll.slice();
    var note = "";
    if (changed.length) {
      if (changed.length > 8) changed = changed.slice(0, 8).concat(["… " + (changed.length - 8) + " more"]);
      note = '<p class="tk-note"><b>' + (bIsNow ? "Inputs changed:" : "Inputs changed (A → B):") + '</b> ' + esc(changed.join(" · ")) + "</p>";
    } else {
      note = '<p class="tk-note">A and ' + (bIsNow ? "Now" : "B") + " have the same inputs — change one number to see its delta.</p>";
    }
    var bCls = bIsNow ? "tk-num-c" : "tk-num-c tk-ab-bh";
    host.innerHTML =
      '<div class="table-wrap tk-ab-wrap"><table class="table-mini tk-table">' +
      '<thead><tr><th>Metric</th><th class="tk-num-c">A</th><th class="' + bCls + '">' + esc(bIsNow ? "Now (B)" : "B · " + bName) + '</th><th class="tk-num-c">Δ B − A</th></tr></thead>' +
      "<tbody>" + rows + "</tbody></table></div>" + note +
      '<div class="tk-row" style="margin:6px 0 0">' +
      '<button class="tk-act" style="margin:0" type="button" id="tk-ab-load">Load A into the ' + esc(PANEL_TEXT.noun) + '</button>' +
      (bIsNow ? '<button class="tk-act" style="margin:0" type="button" id="tk-ab-savenow">Save Now as scenario</button>' : '') +
      (value.indexOf("preset:") === 0 && (bIsNow || bValue.indexOf("preset:") === 0) ? '<button class="tk-act" style="margin:0" type="button" id="tk-ab-savepair">Save pair as scenarios</button>' : '') +
      '<button class="tk-act" style="margin:0" type="button" id="tk-ab-copy">Copy A/B summary</button>' +
      '<button class="tk-act" style="margin:0" type="button" id="tk-ab-copy-vs">Copy A vs B</button>' +
      '<button class="tk-act" style="margin:0" type="button" id="tk-ab-csv">Download A/B CSV</button>' +
      '<button class="tk-act" style="margin:0" type="button" id="tk-ab-clear">Clear comparison</button>' +
      '</div>' +
      '<p class="tk-note" id="tk-ab-names">A = ' + esc(aName) + (bIsNow ? "" : ". B = " + esc(bName)) + ".</p>" +
      '<p class="tk-note tk-ab-tnote tk-hide" id="tk-ab-tnote"></p>';
    abOpen = true; abSavePick();   // Wave 12: this comparison is open — it is rebuilt on the next visit
    movedNums.sort(function (x, y) { return y.rel - x.rel; });
    var abListNow = loadList();
    lastAB = { name: aName, bName: bName, bIsNow: bIsNow, rows: abRows, changed: changedAll, keyRows: movedNums.slice(0, 3), gate: gPlain,
               aPick: abPickOfValue(value, abListNow), bPick: bIsNow ? { t: "now" } : abPickOfValue(bValue, abListNow) };
    updateAbTableNote();   // Wave 14: the saved note of this pair right under the table's meta line
    var abSaveRow = $("tk-ab-saverow");
    if (abSaveRow) abSaveRow.className = "tk-row tk-ab-saverow";   // Wave 11: an open comparison can be saved from here

    var loadBtn = $("tk-ab-load");
    if (loadBtn) loadBtn.addEventListener("click", function () {
      if (!lastA) return;
      pushUndo("you loaded A (" + lastA.name + ")");
      busy = true; applyState(lastA.state); writeExtra(lastA.extra); busy = false;
      abMidFollowScreen();   // Wave 16: Save midpoint follows the numbers on screen when B = Now
      clearPresetMarks();   // Wave 18: the numbers are A's now — no preset stays highlighted (is-on)
      scheduleSave();
      msg("Loaded A (" + lastA.name + ") into the " + PANEL_TEXT.noun + ".");
    });
    var copyBtn = $("tk-ab-copy");
    if (copyBtn) copyBtn.addEventListener("click", function () {
      if (!lastAB) return;
      copyText(abSummary(lastAB), "A/B summary copied — paste it into Slack, Notion or an email.");
    });
    var copyVsBtn = $("tk-ab-copy-vs");
    if (copyVsBtn) copyVsBtn.addEventListener("click", function () {
      if (!lastAB) return;
      copyText(abVsText(lastAB), "A vs B copied — paste it into Slack, Notion or an email.");
    });
    var csvBtn = $("tk-ab-csv");
    if (csvBtn) csvBtn.addEventListener("click", function () {
      if (!lastAB) return;
      var ok = download(SLUG + "-ab.csv", "\ufeff" + abCsv(lastAB), "text/csv;charset=utf-8");
      msg(ok ? "CSV downloaded — " + SLUG + "-ab.csv has A, " + (lastAB.bIsNow ? "Now (B)" : "B") + " and the delta for every row." : "Download blocked by this browser.", !ok);
    });
    var clearBtn = $("tk-ab-clear");
    if (clearBtn) clearBtn.addEventListener("click", function () {
      lastAB = null; lastA = null;
      if (printMode === "ab") printMode = null;
      host.innerHTML = "";
      abOpen = false; abSavePick();   // Wave 12: cleared — the next visit starts folded, the picks stay
      var sr = $("tk-ab-saverow"); if (sr) sr.className = "tk-row tk-ab-saverow tk-hide";
      renderPrintReport();
      updatePrintControls();
      msg("Comparison cleared — printing goes back to this page's own summary.");
    });
    var saveNowBtn = $("tk-ab-savenow");
    if (saveNowBtn) saveNowBtn.addEventListener("click", onSaveNowScn);   // Wave 19: only while B is Now
    var savePairBtn = $("tk-ab-savepair");
    if (savePairBtn) savePairBtn.addEventListener("click", onSavePairScns);   // Wave 21: only while A is a preset and B is Now or a preset
    printMode = "ab";
    renderPrintReport();
    updatePrintControls();
    showNextAsset("ab");
  }

  // Wave 12: a comparison the visitor left open is rebuilt on the next visit from the remembered picks.
  // A scenario deleted since then follows the same fallback as above (A → first saved scenario, B → Now);
  // when there is nothing left to compare it stays folded and says nothing.
  function abAutoRestore() {
    if (!abOpen) return;
    var sel = $("tk-ab-src"), bsel = $("tk-ab-bsrc");
    if (!sel || !sel.value) { abOpen = false; abSavePick(); return; }
    var bVal = (bsel && bsel.value) ? bsel.value : "now";
    if (bVal === sel.value) { abOpen = false; abSavePick(); return; }
    runCompare();
  }

  function abSummary(ab) {
    var L = [];
    L.push("A vs B — " + SLUG + " (hmadae.github.io/tools/" + SLUG + ".html)");
    L.push("A: " + ab.name);
    L.push(ab.bIsNow ? "Now (B): the numbers on screen" : "B: " + ab.bName);
    L.push("");
    L.push("| Metric | A | " + (ab.bIsNow ? "Now (B)" : "B") + " | Δ B − A |");
    L.push("| --- | --- | --- | --- |");
    for (var i = 0; i < ab.rows.length; i++) {
      var r = ab.rows[i];
      L.push("| " + String(r.label).replace(/\|/g, "/") + " | " + String(r.a).replace(/\|/g, "/") + " | " + String(r.b).replace(/\|/g, "/") + " | " + String(r.d).replace(/\|/g, "/") + " |");
    }
    L.push("");
    L.push("Inputs changed: " + (ab.changed.length ? ab.changed.join("; ") : "none"));
    var sumNote = abNoteFor(ab);   // Wave 13: the saved note of this pair rides along — no note, no line
    if (sumNote) L.push("Note: " + sumNote);
    return L.join("\n");
  }
  // Wave 9: a plain-text A → B summary for Slack / email — the results that moved (delta and relative %),
  // the five-gate row when it moved, and the inputs that changed. The markdown table stays on Copy A/B summary.
  function abVsText(ab) {
    if (!ab) return "";
    var L = [];
    L.push(toolName() + " — A vs B");
    L.push("A: " + ab.name);
    L.push(ab.bIsNow ? "B: Now (the numbers on screen)" : "B: " + ab.bName);
    L.push(location.host + location.pathname);
    L.push("");
    var moved = [], steady = 0, i;
    for (i = 0; i < ab.rows.length; i++) {
      var r = ab.rows[i], d = String(r.d == null ? "" : r.d);
      if (!d || d === "0" || d === "same" || d === "—") { steady++; continue; }
      var tail = d === "changed" ? "" : " · " + d;
      moved.push("• " + r.label + ": " + r.a + " → " + r.b + tail);
    }
    L.push("Results (A → B)");
    if (moved.length) {
      var cap = 12;
      for (i = 0; i < moved.length && i < cap; i++) L.push(moved[i]);
      if (moved.length > cap) L.push("• … and " + (moved.length - cap) + " more results that moved");
      if (steady) L.push("Unchanged: " + steady + " other result" + (steady === 1 ? "" : "s"));
    } else {
      L.push("• No result changed — A and B give the same numbers.");
    }
    L.push("");
    var ch = ab.changed.slice(0, 12);
    var cTxt = ch.length ? ch.join(" · ") : "none";
    if (ab.changed.length > 12) cTxt += " · +" + (ab.changed.length - 12) + " more";
    L.push("Inputs changed (A → B): " + cTxt);
    var vsNote = abNoteFor(ab);   // Wave 13: the saved note of this pair rides along — no note, no line
    if (vsNote) L.push("Note: " + vsNote);
    return L.join("\n");
  }
  function abCsv(ab) {
    // Wave 10: with a saved scenario or preset on the B side the column names say which A and B these are
    var head = ab.bIsNow ? ["metric", "a", "now_b", "delta_b_minus_a"]
      : ["metric", "a [" + ab.name + "]", "b [" + ab.bName + "]", "delta_b_minus_a"];
    var L = [head.map(csvCell).join(",")];
    for (var i = 0; i < ab.rows.length; i++) {
      var r = ab.rows[i];
      L.push([csvCell(r.label), csvCell(r.a), csvCell(r.b), csvCell(r.d)].join(","));
    }
    // Wave 13: the saved note of this pair as one "Note: …" line, written through xlCell (the existing
    // formula-injection escape: a leading = + - @ is prefixed with ' and commas / quotes are quoted)
    var csvNote = abNoteFor(ab);
    if (csvNote) L.push(xlCell("Note: " + csvNote));
    return L.join("\n") + "\n";
  }

  // ------------------------------------------------------------------ v11: Recent comparisons — save the open A vs B and load it again
  var K_ABHIST = "madae.tk.v1." + SLUG + ".abhist";
  var AB_HIST_MAX = 8;   // per tool; a 9th save drops the oldest
  var AB_NOTE_MAX = 80;  // Wave 12: a saved comparison takes one short note, at most 80 characters
  var abNoteEdit = -1;   // index of the saved comparison whose note is being edited (-1 = none)
  // Wave 19: indexes (into loadAbHist()) of the Recent comparisons ticked for Export selected / Delete selected, and
  // whether the inline "Confirm delete (N)?" is open. Neither is stored; a list change or filter clears both.
  var abSel = [], abDelAsk = false;
  function abHistDeltaText(h) {
    var parts = [];
    for (var i = 0; i < h.deltas.length; i++) parts.push(h.deltas[i].label + " " + h.deltas[i].d);
    if (h.gate) parts.push("Five gates " + h.gate);
    return parts.length ? parts.join(" · ") : "No result changed — A and B give the same numbers.";
  }
  // every stored item is checked again on the way in: corrupt JSON or a tampered entry is dropped, never trusted
  function abCleanHistItem(h) {
    if (!h || typeof h !== "object" || Object.prototype.toString.call(h) === "[object Array]") return null;
    var aPick = abCleanPick(h.aPick), bPick = abCleanPick(h.bPick) || { t: "now" };
    if (!aPick || aPick.t === "now") return null;
    if (abPickKey(aPick) === abPickKey(bPick)) return null;   // A and B were the same — nothing to load
    var d0 = new Date(typeof h.at === "string" ? h.at : "");
    if (isNaN(d0.getTime())) return null;
    var dl = [];
    if (Object.prototype.toString.call(h.deltas) === "[object Array]") {
      for (var j = 0; j < h.deltas.length && dl.length < 3; j++) {
        var d = h.deltas[j];
        if (!d || typeof d !== "object" || Object.prototype.toString.call(d) === "[object Array]") continue;
        if (typeof d.label !== "string" || typeof d.d !== "string") continue;
        var lb = cleanTxt(d.label, 60), dt = cleanTxt(d.d, 48);
        if (lb && dt) dl.push({ label: lb, d: dt });
      }
    }
    return {
      at: d0.toISOString(),
      aName: cleanTxt(typeof h.aName === "string" ? h.aName : "", 64) || "Saved scenario",
      bName: cleanTxt(typeof h.bName === "string" ? h.bName : "", 64) || "Saved scenario",
      bIsNow: bPick.t === "now",
      aPick: aPick, bPick: bPick, deltas: dl,
      gate: typeof h.gate === "string" ? cleanTxt(h.gate, 12) : "",
      note: typeof h.note === "string" ? cleanTxt(h.note, AB_NOTE_MAX) : ""   // Wave 12: optional one-line note (80 max)
    };
  }
  function loadAbHist() {
    var out = [];
    try {
      var o = JSON.parse(lsGet(K_ABHIST) || "null");
      var rows = (o && Object.prototype.toString.call(o.items) === "[object Array]") ? o.items : null;
      if (!rows) return [];
      for (var i = 0; i < rows.length && out.length < AB_HIST_MAX; i++) {
        var h = abCleanHistItem(rows[i]);
        if (h) out.push(h);
      }
    } catch (e) { return []; }
    return out;
  }
  // Wave 12: an Import merges its comparisons into this browser's list — the same A/B pair keeps the newer
  // entry, the list is newest first and at most AB_HIST_MAX stay (anything past the cap is counted, not stored)
  // Wave 13: the note saved with this exact A vs B pair in Recent comparisons — Copy A vs B, Copy A/B summary,
  // the printable report and the A/B CSV add it as one "Note: <note>" line (no note → no line, output unchanged)
  function abNoteFor(ab) {
    if (!ab || !ab.aPick || !ab.bPick) return "";
    var key = abPickKey(ab.aPick) + "|" + abPickKey(ab.bPick), items = loadAbHist();
    for (var i = 0; i < items.length; i++) {
      if (items[i].note && (abPickKey(items[i].aPick) + "|" + abPickKey(items[i].bPick)) === key) return items[i].note;
    }
    return "";
  }
  // Wave 14: the screen A vs B table shows the saved note of the open pair on one line right under its meta line
  // (A = … . B = … .). The text goes in through textContent (never HTML), an edited or removed note updates the open
  // table at once, and with no note the line stays hidden so the table is exactly what it was.
  function updateAbTableNote() {
    var el = $("tk-ab-tnote");
    if (!el) return;
    var n = lastAB ? abNoteFor(lastAB) : "";
    if (n) { el.textContent = "Note: " + n; el.className = "tk-note tk-ab-tnote"; }
    else { el.textContent = ""; el.className = "tk-note tk-ab-tnote tk-hide"; }
  }
  function abMergeHist(local, incoming) {
    var map = {}, order = [], i;
    function when(h) { var v = Date.parse(h.at); return isNaN(v) ? 0 : v; }
    for (i = 0; i < local.length; i++) {
      var lk = abPickKey(local[i].aPick) + "|" + abPickKey(local[i].bPick);
      if (!map[lk]) { map[lk] = { h: local[i], from: false, had: true }; order.push(lk); }
    }
    var skipped = 0;
    for (i = 0; i < incoming.length; i++) {
      var inc = incoming[i], k = abPickKey(inc.aPick) + "|" + abPickKey(inc.bPick);
      if (map[k]) {
        if (when(inc) > when(map[k].h)) { map[k].h = inc; map[k].from = true; }   // the newer entry of the pair wins
        else skipped++;   // what is already here is the same or newer
      } else { map[k] = { h: inc, from: true, had: false }; order.push(k); }
    }
    var all = [];
    for (i = 0; i < order.length; i++) all.push(map[order[i]]);
    all.sort(function (a, b) { return when(b.h) - when(a.h); });
    var items = [], added = 0, replaced = 0, capped = Math.max(0, all.length - AB_HIST_MAX);
    for (i = 0; i < all.length && i < AB_HIST_MAX; i++) {
      items.push(all[i].h);
      if (all[i].from) { if (all[i].had) replaced++; else added++; }
    }
    return { items: items, added: added, replaced: replaced, skipped: skipped, capped: capped };
  }
  function saveAbHist(items) {
    if (!items || !items.length) {
      try { window.localStorage.removeItem(K_ABHIST); } catch (e) {}
      return true;
    }
    return lsSet(K_ABHIST, JSON.stringify({ v: 1, items: items.slice(0, AB_HIST_MAX) }));
  }
  function abHistEntry(ab) {
    if (!ab || !ab.aPick || !ab.bPick) return null;
    var dl = [], kr = ab.keyRows || [];
    for (var i = 0; i < kr.length && dl.length < 3; i++) {
      var lb = cleanTxt(kr[i].label, 60), dt = cleanTxt(kr[i].d, 48);
      if (lb && dt) dl.push({ label: lb, d: dt });
    }
    return {
      at: new Date().toISOString(),
      aName: cleanTxt(ab.name, 64),
      bName: ab.bIsNow ? "" : cleanTxt(ab.bName, 64),
      bIsNow: !!ab.bIsNow,
      aPick: ab.aPick, bPick: ab.bPick, deltas: dl,
      gate: (ab.gate && ab.gate !== "0" && ab.gate !== "—") ? String(ab.gate).slice(0, 12) : "",
      note: ""
    };
  }
  // Wave 13: a compact filter for Recent comparisons — shown at AB_HIST_TOOLS_MIN saved comparisons and hidden
  // again (its text dropped too) at 3 or fewer. It matches the A and B names and the note text as you type (Wave 15:
  // the stored delta summary — metric labels, change values and the Five gates delta — too); the typed text never
  // goes into HTML (the no-match line is textContent) and the Undo stack is never touched.
  var AB_HIST_TOOLS_MIN = 4;
  // Wave 14: the filter text is kept per tool in this browser (madae.tk.v1.<slug>.abq) so a revisit lands on the
  // same filter; Clear and 3 or fewer comparisons drop it, a corrupt or over-48-character value is cleaned on load
  var K_ABQ = "madae.tk.v1." + SLUG + ".abq";
  function abHistQDrop() { try { window.localStorage.removeItem(K_ABQ); } catch (e) {} }
  function abHistQSave() {
    var q = cleanTxt(abHistQuery, 48);
    if (q) lsSet(K_ABQ, JSON.stringify({ v: 1, q: q }));
    else abHistQDrop();
  }
  function abHistQLoad() {
    try {
      var raw = lsGet(K_ABQ);
      if (raw == null) return "";
      var o = JSON.parse(raw);
      if (!o || typeof o !== "object" || Object.prototype.toString.call(o) === "[object Array]" || typeof o.q !== "string") { abHistQDrop(); return ""; }
      var q = cleanTxt(o.q, 48);
      if (!q) { abHistQDrop(); return ""; }
      if (q !== o.q) lsSet(K_ABQ, JSON.stringify({ v: 1, q: q }));   // an over-48-character value is cut and the stored copy cleaned
      return q;
    } catch (e) { abHistQDrop(); return ""; }
  }
  // Wave 30: "Noted (N)" — a compact toggle beside the filter bar that narrows Recent comparisons to the saved
  // comparisons that carry a note (ANDed with the filter text). Not stored: the list dropping below the filter bar
  // threshold, every note disappearing, or saving / importing a comparison with no note turns it off again.
  var abHistNoted = false;
  // Wave 33: one saved comparison's identity for a notes Undo — its A/B pair key plus the saved time — and the
  // [key, note] pairs of the notes about to be cleared
  function abHistNoteKey(h) { return abPickKey(h.aPick) + "|" + abPickKey(h.bPick) + "|" + String(h.at || ""); }
  function abHistNotesOf(items) {
    var out = [];
    for (var i = 0; i < items.length; i++) if (items[i] && items[i].note) out.push([abHistNoteKey(items[i]), items[i].note]);
    return out;
  }
  function abHistNotedCount(items) {
    items = items || loadAbHist();
    var n = 0;
    for (var i = 0; i < items.length; i++) if (items[i] && items[i].note) n++;
    return n;
  }
  // Wave 31: the saved comparisons that carry a note (the list's own order, newest first) — what "Export noted"
  // writes out as a clean comparisons-only JSON backup while the Noted (N) toggle is on.
  function abHistNotedItems(items) {
    items = items || loadAbHist();
    var out = [];
    for (var i = 0; i < items.length; i++) if (items[i] && items[i].note) out.push(items[i]);
    return out;
  }
  var abHistQuery = abHistQLoad();
  function abHistTrim() { return String(abHistQuery).replace(/\s+/g, " ").replace(/^\s+|\s+$/g, ""); }
  function abHistFilterLow() { return abHistTrim().toLowerCase(); }
  // Wave 15: the filter matches the saved delta summary too — every stored metric label, its change value and the
  // Five gates delta (the same text the row shows) — with whitespace collapsed like the query and case ignored.
  function abHistMatches(h, qLow, notedOnly) {
    if (notedOnly && !h.note) return false;   // Wave 30: Noted (N) narrows the list to comparisons that carry a note
    if (!qLow) return true;
    var hay = String(h.aName || "") + " " + (h.bIsNow ? "now" : String(h.bName || "")) + " " + String(h.note || "");
    var dl = h.deltas || [];
    for (var i = 0; i < dl.length; i++) hay += " " + String(dl[i].label || "") + " " + String(dl[i].d || "");
    if (h.gate) hay += " Five gates " + String(h.gate);
    return hay.replace(/\s+/g, " ").toLowerCase().indexOf(qLow) >= 0;
  }
  // Wave 16: "Copy all comparisons" — the rows Recent comparisons is showing right now (the filter applied) as one
  // Markdown table Pair | Delta summary | Note | Date. Shown only while two or more rows are on screen (a hidden
  // click / API call does nothing). Every cell goes through abHistMdEsc so a pipe stays inside its cell (\|) and a
  // line break becomes a space; the text is copied as plain text (never HTML), so markup stays literal, and the
  // screen numbers, saved list and Undo stack are never touched.
  function abHistMdEsc(s) {
    return String(s == null ? "" : s).replace(/\\/g, "\\\\").replace(/\|/g, "\\|").replace(/[\r\n]+/g, " ").replace(/\s+/g, " ").replace(/^\s+|\s+$/g, "");
  }
  function abHistShownNow() {
    var items = loadAbHist(), showTools = items.length >= AB_HIST_TOOLS_MIN;
    var qLow = showTools ? abHistFilterLow() : "", out = [], notedOn = showTools && abHistNoted;   // Wave 30: the rows on screen follow Noted (N) too
    for (var i = 0; i < items.length; i++) if (abHistMatches(items[i], qLow, notedOn)) out.push(items[i]);
    return out;
  }
  function abHistTableMd(shown) {
    var L = ["| Pair | Delta summary | Note | Date |", "| --- | --- | --- | --- |"];
    for (var i = 0; i < shown.length; i++) {
      var h = shown[i], pair = String(h.aName || "") + " → " + (h.bIsNow ? "Now" : String(h.bName || ""));
      L.push("| " + abHistMdEsc(pair) + " | " + abHistMdEsc(abHistDeltaText(h)) + " | " + abHistMdEsc(h.note || "") + " | " + abHistMdEsc(fmtWhen(h.at)) + " |");
    }
    return L.join("\n");
  }
  function onCopyAllComparisons() {
    var shown = abHistShownNow();
    if (shown.length < 2) return;   // the button is hidden — nothing to copy
    copyText(abHistTableMd(shown), "Copied " + shown.length + " comparisons as a Markdown table — paste it into Notion, Slack or a doc.");
  }
  // Wave 17: one saved comparison as clean plain text for Slack, Notion or an email — "A → B", the delta summary
  // line, a "Note: <note>" line only when the comparison has a note, then the saved time. copyText writes plain text
  // (never HTML), so markup stays literal, and the saved list, screen numbers and Undo stack are never touched.
  function abHistPairName(h) {
    return String(h.aName || "") + " → " + (h.bIsNow ? "Now" : String(h.bName || ""));
  }
  function abHistRowText(h) {
    var L = [abHistPairName(h), abHistDeltaText(h)];
    if (h.note) L.push("Note: " + h.note);
    L.push(fmtWhen(h.at));
    return L.join("\n");
  }
  // Wave 17: "Export CSV" — the rows Recent comparisons is showing right now (the filter applied) as a UTF-8 BOM CSV
  // (<slug>-comparisons.csv) with the columns Pair,Delta summary,Note,Date. Every cell goes through xlCell (the
  // formula-injection escape: a leading = + - @ tab or CR gets a ' prefix) and csvCell quoting, so a comma, quote or
  // line break stays inside its cell. Shown only while two or more rows are on screen; a hidden click / API call
  // does nothing.
  function abHistCsv(shown) {
    var L = [["Pair", "Delta summary", "Note", "Date"].map(xlCell).join(",")];
    for (var i = 0; i < shown.length; i++) {
      var h = shown[i];
      L.push([abHistPairName(h), abHistDeltaText(h), h.note || "", fmtWhen(h.at)].map(xlCell).join(","));
    }
    return L.join("\n") + "\n";
  }
  function onExportComparisonsCsv() {
    var shown = abHistShownNow();
    if (shown.length < 2) return;   // the button is hidden — nothing to export
    var fn = SLUG + "-comparisons.csv";
    var ok = download(fn, "\ufeff" + abHistCsv(shown), "text/csv;charset=utf-8");
    msg(ok ? "CSV downloaded — " + fn + " has " + shown.length + " comparisons." : "Download blocked by this browser.", !ok);
  }
  // Wave 18: Recent comparisons as a standalone JSON file — only the saved comparisons (abhist), the saved
  // scenarios untouched. kind "saved-comparisons", the same comparison shape the full Export JSON carries, and
  // every saved comparison whatever the filter shows. The importer takes this file, this tool's full backup
  // (saved-scenarios, its comparisons) and the hub's all-calculators backup (all-saved-scenarios, this tool's
  // entry), cleans every entry through abCleanHistItem and merges like the full Import JSON: the newer entry of
  // a pair wins, newest first, at most AB_HIST_MAX kept.
  function compItemOf(h) {
    return { at: h.at, aName: h.aName, bName: h.bName, bIsNow: h.bIsNow, aPick: h.aPick, bPick: h.bPick,
             deltas: h.deltas, gate: h.gate, note: h.note || "" };
  }
  function compPayloadFor(hist) {
    var cmps = [];
    for (var i = 0; i < hist.length; i++) cmps.push(compItemOf(hist[i]));
    return { app: IO_APP, kind: CMP_KIND, v: IO_VER, slug: SLUG, tool: toolName(),
             exported: new Date().toISOString(), count: cmps.length, comparisons: cmps };
  }
  function compExportPayload() { return compPayloadFor(loadAbHist()); }
  // Wave 19: ticked rows — each tick is an index into the saved list itself (the row's data-ci), so a filter never
  // shifts which comparison is ticked. Stale / invalid indexes are dropped; with nothing ticked no inline ask stays.
  // Wave 26: the ticked rows are kept for this tab in sessionStorage (madae.tk.v1.<slug>.abhist_sel) so a reload or
  // Back ticks the same rows again; an explicit reset (Clear, Clear all, Delete selected, a filter change, Save
  // comparison, Import, a row action, a note edit) clears the stored value with it.
  var K_ABSEL = "madae.tk.v1." + SLUG + ".abhist_sel";
  var abSelRestored = false;
  function abSelWrite() {
    try {
      if (abSel.length) window.sessionStorage.setItem(K_ABSEL, JSON.stringify(abSel));
      else window.sessionStorage.removeItem(K_ABSEL);
    } catch (e) {}
  }
  function abSelRestore(items) {
    if (abSelRestored) return;
    abSelRestored = true;
    var raw = ssGet(K_ABSEL);
    if (raw == null) return;
    var arr = null, out = [], i;
    try { arr = JSON.parse(raw); } catch (e) { arr = null; }
    if (Object.prototype.toString.call(arr) === "[object Array]") {
      for (i = 0; i < arr.length; i++) {
        var v = arr[i];
        if (typeof v === "number" && v >= 0 && v < items.length && v % 1 === 0 && out.indexOf(v) < 0) out.push(v);
      }
      out.sort(function (a, b) { return a - b; });
    }
    abSel = out;
    abSelWrite();   // Wave 26: the stored copy is cleaned too (stale index, wrong type, corrupt JSON, shorter list)
  }
  function abSelClean(items) {
    var before = abSel.join(",");
    var out = [];
    for (var i = 0; i < abSel.length; i++) {
      var v = abSel[i];
      if (typeof v === "number" && v >= 0 && v < items.length && v % 1 === 0 && out.indexOf(v) < 0) out.push(v);
    }
    out.sort(function (a, b) { return a - b; });
    abSel = out;
    if (!abSel.length) abDelAsk = false;
    if (out.join(",") !== before) abSelWrite();   // Wave 26: a dropped tick leaves the tab's stored selection in step
    return out;
  }
  function abSelReset() { abSel = []; abDelAsk = false; abSelWrite(); }   // Wave 26: an explicit reset clears the stored selection too
  function abSelItems() {
    var items = loadAbHist(), idx = abSelClean(items), out = [];
    for (var i = 0; i < idx.length; i++) out.push(items[idx[i]]);
    return out;
  }
  // Wave 19: "Export selected" — only the ticked comparisons, in saved-list order, as the same saved-comparisons
  // JSON the full Export JSON writes (<slug>-comparisons-selected.json), so Import JSON takes the file back.
  function onExportSelectedComps() {
    var sel = abSelItems(), n = sel.length;
    if (n < 1) return;   // the button is hidden — nothing ticked
    try {
      var fn = SLUG + "-comparisons-selected.json";
      var ok = download(fn, JSON.stringify(compPayloadFor(sel), null, 2), "application/json;charset=utf-8");
      msg(ok ? "Exported " + n + " selected comparison" + (n === 1 ? "" : "s") + " — " + fn + ". Import it to restore just these." : "Download blocked by this browser — nothing was exported.", !ok);
    } catch (e) { msg("Export failed in this browser.", true); }
  }
  // Wave 19: "Delete selected" — first click opens the inline "Confirm delete (N)?" / "Cancel" (no window.confirm);
  // only the confirm removes the ticked comparisons. Saved scenarios and the 5-step Undo stack are never touched.
  function onDeleteSelectedAsk() {
    var items = loadAbHist();
    if (items.length < 2 || abSelClean(items).length < 1) return;   // the button is hidden — nothing ticked
    abClearAsk = false;   // only one inline confirmation stands at a time
    abNotesAsk = false;   // Wave 32: Delete selected's confirm closes an open Clear notes confirm
    abNoteEdit = -1;
    abDelAsk = true;
    renderAbHist();
  }
  function onDeleteSelectedNo() {
    if (!abDelAsk) return;
    abDelAsk = false;
    renderAbHist();
  }
  function onDeleteSelectedYes() {
    var items = loadAbHist(), idx = abSelClean(items), n = idx.length;
    if (!abDelAsk || n < 1) return;   // only the inline confirm deletes
    abDelAsk = false;
    abSelReset();   // Wave 26: the deleted rows go from the tab's stored selection too
    abNoteEdit = -1;
    var histBefore = cloneData(items);   // Wave 34: the list before the delete rides on the Undo stack
    for (var i = idx.length - 1; i >= 0; i--) items.splice(idx[i], 1);
    if (saveAbHist(items)) pushUndoAbHist("you deleted " + n + " selected comparison" + (n === 1 ? "" : "s"), histBefore);   // Wave 34: one Undo restores them
    renderAbHist();
    if (printMode === "ab") renderPrintReport();
    updateAbTableNote();   // a deleted note leaves the on-screen table too
    msg("Deleted " + n + " selected comparison" + (n === 1 ? "" : "s") + " — the saved scenarios are untouched.");
  }
  function onExportComparisonsJson() {
    var items = loadAbHist();
    if (!items.length) return;   // the button is hidden — nothing to export
    try {
      var fn = SLUG + "-comparisons.json";
      var ok = download(fn, JSON.stringify(compExportPayload(), null, 2), "application/json;charset=utf-8");
      msg(ok ? "Exported " + items.length + " recent comparison" + (items.length === 1 ? "" : "s") + " — " + fn + ". Import it on another browser to restore them." : "Download blocked by this browser — nothing was exported.", !ok);
    } catch (e) { msg("Export failed in this browser.", true); }
  }
  // Wave 31: "Export noted" — shown only while the Noted (N) toggle is on. Writes just the saved comparisons that
  // carry a note (the list's own order, newest first; the filter text never narrows a backup) as the same
  // saved-comparisons JSON the full Export JSON writes (<slug>-comparisons-noted.json), so Import JSON takes it
  // back. The saved list, screen numbers and Undo stack are never touched.
  function onExportNotedComps() {
    var noted = abHistNotedItems();
    if (!abHistNoted || !noted.length) return;   // the button is hidden — nothing to export
    try {
      var fn = SLUG + "-comparisons-noted.json";
      var ok = download(fn, JSON.stringify(compPayloadFor(noted), null, 2), "application/json;charset=utf-8");
      msg(ok ? "Exported " + noted.length + " noted comparison" + (noted.length === 1 ? "" : "s") + " \u2014 " + fn + ". Import it to restore just these." : "Download blocked by this browser \u2014 nothing was exported.", !ok);
    } catch (e) { msg("Export failed in this browser.", true); }
  }
  function compRowsFromFile(o) {
    var isArr = Object.prototype.toString.call(o) === "[object Array]";
    if (isArr || !o || typeof o !== "object") return { error: "That JSON file is not a comparisons backup — nothing was imported." };
    function rowsOf(v) { return Object.prototype.toString.call(v) === "[object Array]" ? v : null; }
    var kind = typeof o.kind === "string" ? o.kind : "";
    if (kind === CMP_KIND || kind === IO_KIND || (!kind && (rowsOf(o.comparisons) || rowsOf(o.items)))) {
      if (typeof o.slug === "string" && o.slug && o.slug !== SLUG) {
        var shown = o.slug.replace(/[^a-z0-9\-_]/gi, "").slice(0, 60) || "another page";
        return { error: "That backup was exported from a different calculator (" + shown + "). Open that calculator and import it there." };
      }
      var r = rowsOf(o.comparisons) || rowsOf(o.items);
      if (!r || !r.length) return { error: "That file has no recent comparisons — nothing was imported." };
      return { rows: r };
    }
    if (kind === "all-saved-scenarios") {   // the /tools/ hub's all-calculators backup: only this tool's entry counts
      var tools = rowsOf(o.tools) || [], found = null;
      for (var i = 0; i < tools.length; i++) {
        var t = tools[i];
        if (t && typeof t === "object" && t.slug === SLUG && rowsOf(t.comparisons)) { found = t.comparisons; break; }
      }
      if (!found || !found.length) return { error: "That backup has no recent comparisons for this calculator — nothing was imported." };
      return { rows: found };
    }
    return { error: "That JSON file is not a comparisons backup — nothing was imported." };
  }
  function parseCompImport(text) {
    text = String(text == null ? "" : text);
    if (!text.replace(/\s+/g, "")) return { error: "That file is empty — nothing was imported." };
    if (text.length > IO_MAX_BYTES) return { error: "That file is too large to be a comparisons backup (limit 256 KB) — nothing was imported." };
    var o;
    try { o = JSON.parse(text); } catch (e) { return { error: "That file is not valid JSON — nothing was imported." }; }
    var src = compRowsFromFile(o);
    if (src.error) return src;
    var comps = [], rejected = 0;
    for (var i = 0; i < src.rows.length && i < IO_MAX_ROWS; i++) {
      var h = abCleanHistItem(src.rows[i]);   // the same cleaner the stored list uses — only known keys are copied into a fresh object
      if (h) comps.push(h); else rejected++;
    }
    if (!comps.length) return { error: "No usable comparison was found in that file — nothing was imported." };
    return { comparisons: comps, rejected: rejected };
  }
  function importComparisonsText(text) {
    var p = parseCompImport(text);
    if (p.error) return p;
    var comp = abMergeHist(loadAbHist(), p.comparisons);
    comp.rejected = p.rejected || 0;
    if (comp.added || comp.replaced) {
      if (!saveAbHist(comp.items)) return { error: "This browser is blocking local storage — nothing was imported." };
      abNoteEdit = -1;
      abClearAsk = false;
      abNotesAsk = false;   // Wave 32: and an open Clear notes confirm
      abSelReset();   // Wave 19: imported rows shift the list — nothing stays ticked
      renderAbHist();
      updateAbTableNote();   // Wave 18: a restored note shows on the open table of the same pair, a replaced one updates it
      if (printMode === "ab") renderPrintReport();
    }
    return { added: comp.added, replaced: comp.replaced, skipped: comp.skipped, capped: comp.capped, rejected: comp.rejected };
  }
  function compImportResultMsg(r) {
    var parts = [];
    parts.push(r.added ? "Imported " + r.added + " recent comparison" + (r.added === 1 ? "" : "s") : "No new comparisons");
    if (r.replaced) parts.push(r.replaced + " updated");
    if (r.skipped) parts.push(r.skipped + " already saved (skipped)");
    if (r.capped) parts.push(r.capped + " left out (the " + AB_HIST_MAX + "-comparison limit)");
    if (r.rejected) parts.push(r.rejected + " unreadable entr" + (r.rejected === 1 ? "y" : "ies") + " left out");
    return parts.join(" · ") + ".";
  }
  function onImportComparisonsFile(file) {
    if (!file) return;
    if (typeof file.size === "number" && file.size > IO_MAX_BYTES) { msg("That file is too large to be a comparisons backup (limit 256 KB) — nothing was imported.", true); return; }
    var fr = new FileReader();
    fr.onerror = function () { msg("Could not read that file — nothing was imported.", true); };
    fr.onload = function () {
      var res = importComparisonsText(String(fr.result || ""));
      if (res.error) { msg(res.error, true); return; }
      msg(compImportResultMsg(res), false);
    };
    try { fr.readAsText(file); } catch (e2) { msg("Could not read that file — nothing was imported.", true); }
  }
  // Wave 18: "Clear all" — shown only while two or more comparisons are saved. No browser popup: one click opens an
  // inline "Confirm clear?" / "Cancel" in the header, and only that second click removes every saved comparison
  // (the stored filter text goes with them, an open table's Note: line hides at once). The saved scenarios and the
  // 5-step Undo stack are never touched.
  var abClearAsk = false;
  var abNotesAsk = false;   // Wave 32: the inline "Confirm clear N notes?" in the Recent comparisons filter bar
  function onClearAllAsk() {
    if (loadAbHist().length < 2) return;   // the button is hidden — nothing to clear
    abDelAsk = false;   // Wave 19: only one inline confirmation stands at a time
    abNotesAsk = false;   // Wave 32: Clear all's confirm closes an open Clear notes confirm
    abClearAsk = true;
    renderAbHist();
  }
  function onClearAllNo() {
    if (!abClearAsk) return;
    abClearAsk = false;
    renderAbHist();
  }
  function onClearAllYes() {
    var items = loadAbHist();
    if (items.length < 2 || !abClearAsk) return;   // only the inline confirm clears
    abClearAsk = false;
    abSelReset();   // Wave 19: no ticked selection survives a clear
    abNoteEdit = -1;
    var histBefore = cloneData(items);   // Wave 34: the cleared list rides on the Undo stack
    abHistQuery = "";
    abHistQDrop();
    abHistNoted = false;   // Wave 30: the Noted (N) chip goes with the cleared list
    if (saveAbHist([])) pushUndoAbHist("Clear all", histBefore);   // Wave 34: one Undo brings every comparison back
    renderAbHist();
    if (printMode === "ab") renderPrintReport();
    updateAbTableNote();
    msg("Cleared all " + items.length + " saved comparisons — the saved scenarios are untouched.");
  }
  // Wave 32: "Clear notes" — shown in the Recent comparisons filter bar while the filter bar is visible (4+ saved
  // comparisons) and two or more saved comparisons carry a note. First click opens an inline "Confirm clear N
  // notes?" / "Cancel" with the quiet line that the comparisons are kept; only the confirm removes every note
  // (note = ""), leaving the comparison pairs, their times / deltas / picks and the list order untouched.
  function onClearNotesAsk() {
    var items = loadAbHist(), notedN = abHistNotedCount(items);
    if (items.length < AB_HIST_TOOLS_MIN || notedN < 2) return;   // the button is hidden — nothing to clear
    abClearAsk = false; abDelAsk = false; abNoteEdit = -1;   // only one inline confirmation stands at a time
    abNotesAsk = true;
    renderAbHist();
    var yb = $("tk-ab-hist-nclearyes");
    if (yb && yb.focus) { try { yb.focus(); } catch (e) {} }
  }
  function onClearNotesNo() {
    if (!abNotesAsk) return;
    abNotesAsk = false;
    renderAbHist();
    var nbk = $("tk-ab-hist-clearnotes");
    if (nbk && nbk.focus) { try { nbk.focus(); } catch (e) {} }
  }
  function onClearNotesYes() {
    var items = loadAbHist(), notedN = abHistNotedCount(items);
    if (!abNotesAsk || items.length < AB_HIST_TOOLS_MIN || notedN < 2) return;   // only the inline confirm clears
    abNotesAsk = false;
    var notesBefore = abHistNotesOf(items);   // Wave 33: the cleared notes ride on the Undo stack so one Undo puts them back
    for (var i = 0; i < items.length; i++) if (items[i] && items[i].note) items[i].note = "";
    if (!saveAbHist(items)) { renderAbHist(); msg("This browser is blocking local storage — the notes could not be cleared.", true); return; }
    pushUndoNotes("you cleared the comparison notes", notesBefore);   // Wave 33: one-step Undo on the 5-step stack
    renderAbHist();
    if (printMode === "ab") renderPrintReport();
    updateAbTableNote();   // Wave 14: the open A vs B table's Note: line follows the cleared notes
    msg("Cleared " + notedN + " comparison notes \u2014 the comparisons are kept. Undo puts them back.");
  }
  function onAbHistQuery() {
    var q = $("tk-ab-hist-q");
    var nextAbQ = q ? String(q.value == null ? "" : q.value).slice(0, 48) : "";
    if (nextAbQ === abHistQuery) return;   // Wave 25: filter unchanged — keep the ticked comparison rows as they are
    abHistQuery = nextAbQ;
    abNoteEdit = -1;
    abSelReset();   // Wave 19: the rows on screen changed — the ticked selection starts over
    abClearAsk = false;   // Wave 18: typing in the filter closes an open inline clear confirmation
    abNotesAsk = false;   // Wave 32: and an open inline Clear notes confirmation
    abHistQSave();   // Wave 14: the filter text is kept for the next visit
    renderAbHist();
  }
  function onAbHistClear() {
    abHistQuery = "";
    abNoteEdit = -1;
    abSelReset();   // Wave 19: clearing the filter drops the ticked selection too
    abClearAsk = false;   // Wave 18: Clear (the filter) closes an open inline clear confirmation too
    abNotesAsk = false;   // Wave 32: and an open inline Clear notes confirmation
    abHistQSave();   // Wave 14: Clear drops the stored filter text too
    renderAbHist();
    var q = $("tk-ab-hist-q");
    if (q) { try { q.focus(); } catch (e) {} }
  }
  // Wave 30: the Noted (N) chip — a click flips the noted-only filter beside the filter text (ANDed with it), drops
  // the ticked rows like a filter change and repaints Recent comparisons; focus goes back to the chip.
  function onAbHistNotedToggle() {
    var total = loadAbHist().length, notedN = abHistNotedCount();
    if (notedN < 1) return;   // the chip is hidden — nothing to toggle
    abHistNoted = !abHistNoted;
    abNoteEdit = -1;
    abSelReset();   // Wave 19: the rows on screen changed — the ticked selection starts over
    abClearAsk = false;
    abNotesAsk = false;   // Wave 32: the Noted (N) chip closes an open Clear notes confirm
    abDelAsk = false;
    renderAbHist();
    // Wave 31: say plainly what the list is showing and where the noted rows can be backed up
    msg(abHistNoted ? ("Noted only \u2014 showing " + notedN + " of " + total + " comparisons. Export noted saves just these as JSON.") : ("Showing all " + total + " comparisons."));
    var nb = $("tk-ab-hist-noted");
    if (nb && nb.focus) { try { nb.focus(); } catch (e) {} }
  }
  function renderAbHist() {
    var box = $("tk-ab-hist"), listEl = $("tk-ab-hist-list"), head = $("tk-ab-hist-h");
    if (!box || !listEl) return;
    var tools = $("tk-ab-hist-tools"), qEl = $("tk-ab-hist-q"), none = $("tk-ab-hist-none"), copyAll = $("tk-ab-hist-copyall"), csvBtn = $("tk-ab-hist-csv"), notedBtn = $("tk-ab-hist-noted"), expNotedBtn = $("tk-ab-hist-exportnoted");
    var clrNotesBtn = $("tk-ab-hist-clearnotes"), ncfm = $("tk-ab-hist-nclearconfirm"), nask = $("tk-ab-hist-nclearask"), nyes = $("tk-ab-hist-nclearyes");   // Wave 32: Clear notes
    var expBtn = $("tk-ab-hist-export"), impBtn = $("tk-ab-hist-import"), clrBtn = $("tk-ab-hist-clearall"), cfm = $("tk-ab-hist-confirm"), ask = $("tk-ab-hist-ask");
    var items = loadAbHist();
    abSelRestore(items);   // Wave 26: rows ticked earlier in this tab (reload / Back) come back ticked, stale indexes dropped
    if (!items.length) {
      abNoteEdit = -1;
      abHistQuery = "";
      abHistQDrop();   // Wave 14: nothing to filter — the stored filter text goes too
      abHistNoted = false;   // Wave 30: no noted-only filter without any comparisons
      if (notedBtn) notedBtn.className = "tk-ab-hist-noted tk-hide";
      if (expNotedBtn) expNotedBtn.className = "tk-act tk-ab-hist-exportnoted tk-hide";   // Wave 31: nothing noted to export
      if (clrNotesBtn) clrNotesBtn.className = "tk-act tk-ab-hist-clearnotes tk-hide";   // Wave 32: nothing noted to clear
      if (ncfm) ncfm.className = "tk-ab-hist-confirm tk-hide";
      if (nask) nask.textContent = "";
      abNotesAsk = false;   // Wave 32: nothing saved — no inline Clear notes confirmation stays open
      box.className = "tk-ab-hist tk-hide";
      listEl.innerHTML = "";
      if (head) head.textContent = "";
      if (tools) tools.className = "tk-row tk-ab-hist-tools tk-hide";
      if (qEl) qEl.value = "";
      if (none) { none.className = "tk-ab-hist-none tk-hide"; none.textContent = ""; }
      if (copyAll) copyAll.className = "tk-act tk-ab-hist-copy tk-hide";
      if (csvBtn) csvBtn.className = "tk-act tk-ab-hist-copy tk-hide";
      abClearAsk = false;   // Wave 18: nothing saved — no inline clear confirmation stays open
      if (expBtn) expBtn.className = "tk-act tk-ab-hist-copy tk-hide";
      if (impBtn) impBtn.className = "tk-act tk-ab-hist-copy tk-hide";
      if (clrBtn) clrBtn.className = "tk-act tk-ab-hist-clearall tk-hide";
      if (cfm) cfm.className = "tk-ab-hist-confirm tk-hide";
      if (ask) ask.textContent = "";
      abSelReset();   // Wave 19: nothing saved — no ticked selection and no delete confirmation stay
      updateAbSelUI();
      return;
    }
    if (abNoteEdit >= items.length) abNoteEdit = -1;
    if (items.length < 2) { abClearAsk = false; abSelReset(); }   // Wave 18: the inline clear confirmation needs two or more saved comparisons (Wave 19: and so does the ticked selection)
    else abSelClean(items);   // Wave 19: drop any tick whose row is gone
    var showTools = items.length >= AB_HIST_TOOLS_MIN;
    if (!showTools) { if (abHistQuery) abHistQuery = ""; abHistQDrop(); }   // 3 or fewer: the filter hides, its text and stored value go with it (Wave 14)
    var notedN = abHistNotedCount(items);   // Wave 30: saved comparisons that carry a note
    if (!showTools || !notedN) abHistNoted = false;   // the chip hides with the filter bar and at zero notes
    if (!showTools || notedN < 2) abNotesAsk = false;   // Wave 32: the Clear notes confirm needs the filter bar and 2+ noted comparisons
    if (tools) tools.className = "tk-row tk-ab-hist-tools" + (showTools ? "" : " tk-hide");
    if (notedBtn) {
      notedBtn.className = "tk-ab-hist-noted" + (showTools && notedN ? "" : " tk-hide") + (abHistNoted ? " is-on" : "");
      notedBtn.textContent = "Noted (" + notedN + ")";
      notedBtn.setAttribute("aria-pressed", abHistNoted ? "true" : "false");
    }
    // Wave 31: Export noted rides beside the Noted (N) chip and shows only while that toggle is on
    if (expNotedBtn) {
      expNotedBtn.className = "tk-act tk-ab-hist-exportnoted" + ((showTools && notedN && abHistNoted) ? "" : " tk-hide");
      expNotedBtn.textContent = "Export noted";
    }
    // Wave 32: Clear notes rides in the filter bar at two or more noted comparisons; the inline Confirm clear N
    // notes? / Cancel strip (with the quiet line that the comparisons are kept) takes its place while open
    if (clrNotesBtn) clrNotesBtn.className = "tk-act tk-ab-hist-clearnotes" + ((showTools && notedN >= 2 && !abNotesAsk) ? "" : " tk-hide");
    if (ncfm) ncfm.className = "tk-ab-hist-confirm" + ((showTools && notedN >= 2 && abNotesAsk) ? "" : " tk-hide");
    if (nask) nask.textContent = (showTools && notedN >= 2 && abNotesAsk) ? ("Clear the notes on " + notedN + " comparisons? The comparisons are kept.") : "";
    if (nyes) nyes.textContent = notedN >= 2 ? ("Confirm clear " + notedN + " notes?") : "Confirm clear notes?";
    if (qEl && qEl.value !== abHistQuery) qEl.value = abHistQuery;
    var qLow = showTools ? abHistFilterLow() : "", shown = 0, html = "";
    for (var i = 0; i < items.length; i++) {
      var h = items[i], noteHtml;
      if (!abHistMatches(h, qLow, showTools && abHistNoted)) continue;   // Wave 30: Noted (N) is ANDed with the filter text
      shown++;
      if (i === abNoteEdit) {
        // Wave 12: the inline note editor — one line, at most 80 characters (Enter saves, Esc cancels)
        noteHtml = '<div class="tk-ab-hist-note tk-ab-hist-note--edit">' +
          '<input class="tk-in tk-ab-note-in" id="tk-ab-note-in" data-ci="' + i + '" type="text" maxlength="' + AB_NOTE_MAX + '" autocomplete="off" spellcheck="false" aria-label="Comparison note" placeholder="Short note — why this comparison matters (80 characters)" value="' + esc(h.note || "") + '">' +
          '<button class="tk-act" type="button" data-hact="notesave" data-ci="' + i + '">Save note</button>' +
          '<button class="tk-act tk-act--del" type="button" data-hact="notecancel" data-ci="' + i + '">Cancel</button>' +
        '</div>';
      } else if (h.note) {
        noteHtml = '<div class="tk-ab-hist-note"><span class="tk-ab-hist-notetxt">' + esc(h.note) + '</span>' +
          '<button class="tk-act" type="button" data-hact="note" data-ci="' + i + '">Edit note</button></div>';
      } else {
        noteHtml = '<div class="tk-ab-hist-note tk-ab-hist-note--none"><button class="tk-act" type="button" data-hact="note" data-ci="' + i + '">Add note</button></div>';
      }
      html += '<div class="tk-ab-hist-row" data-ci="' + i + '">' +
        (items.length >= 2 ? '<input class="tk-ab-hist-cb" type="checkbox" data-ci="' + i + '"' + (abSel.indexOf(i) >= 0 ? ' checked' : '') + ' aria-label="Select comparison ' + (i + 1) + '">' : '') +
        '<div class="tk-ab-hist-main">' +
          '<div class="tk-ab-hist-names">' + esc(h.aName) + ' <span class="tk-ab-hist-arrow">→</span> ' + esc(h.bIsNow ? "Now" : h.bName) + '</div>' +
          '<div class="tk-ab-hist-delta">' + esc(abHistDeltaText(h)) + '</div>' +
          noteHtml +
        '</div>' +
        '<div class="tk-ab-hist-side">' +
          '<span class="tk-ab-hist-at">' + esc(fmtWhen(h.at)) + '</span>' +
          '<button class="tk-act" type="button" data-hact="copy" data-ci="' + i + '">Copy</button>' +
          '<button class="tk-act" type="button" data-hact="load" data-ci="' + i + '">Load</button>' +
          '<button class="tk-act tk-act--del" type="button" data-hact="del" data-ci="' + i + '">Delete</button>' +
        '</div>' +
      '</div>';
    }
    listEl.innerHTML = html;
    if (head) head.textContent = (showTools && (qLow || abHistNoted) && shown) ? "Recent comparisons (" + shown + " of " + items.length + ")" : "Recent comparisons (" + items.length + ")";
    if (copyAll) copyAll.className = "tk-act tk-ab-hist-copy" + (shown >= 2 ? "" : " tk-hide");   // Wave 16: the rows on screen as a Markdown table, at two or more
    if (csvBtn) csvBtn.className = "tk-act tk-ab-hist-copy" + (shown >= 2 ? "" : " tk-hide");   // Wave 17: the same rows as a CSV file, at two or more
    if (expBtn) expBtn.className = "tk-act tk-ab-hist-copy";   // Wave 18: every saved comparison as <slug>-comparisons.json (the filter never narrows a backup)
    if (impBtn) impBtn.className = "tk-act tk-ab-hist-copy";   // Wave 18: merge a comparisons-only JSON (or a backup's comparisons) back in
    if (clrBtn) clrBtn.className = "tk-act tk-ab-hist-clearall" + (items.length >= 2 && !abClearAsk ? "" : " tk-hide");   // Wave 18: at two or more saved, ask first
    if (cfm) cfm.className = "tk-ab-hist-confirm" + (items.length >= 2 && abClearAsk ? "" : " tk-hide");
    if (ask) ask.textContent = (items.length >= 2 && abClearAsk) ? "Clear all " + items.length + " saved comparisons?" : "";
    var filtering = showTools && (!!qLow || abHistNoted);
    if (none) {
      none.className = "tk-ab-hist-none" + (filtering && !shown ? "" : " tk-hide");
      var noTxt = "";
      if (filtering && !shown) noTxt = abHistNoted ? (qLow ? "No noted comparison matches “" + abHistTrim() + "”." : "No saved comparison has a note yet.") : "No saved comparison matches “" + abHistTrim() + "”.";
      none.textContent = noTxt;
    }
    updateAbSelUI();   // Wave 19: Export selected / Delete selected / the inline Confirm delete (N)?
    box.className = "tk-ab-hist";
  }
  // Wave 19: a ticked checkbox in Recent comparisons. Ticking only refreshes the header buttons (no re-render, so the
  // box keeps its focus) and closes any open inline confirmation; nothing about the selection is written to storage.
  function onAbHistChange(e) {
    var t = e.target;
    if (!t || !t.getAttribute || !t.classList || !t.classList.contains("tk-ab-hist-cb")) return;
    var i = parseInt(t.getAttribute("data-ci"), 10), items = loadAbHist();
    if (isNaN(i) || i < 0 || i >= items.length) { abSelReset(); renderAbHist(); return; }
    abNoteEdit = -1;
    abClearAsk = false;   // ticking a box closes an open inline clear confirmation too
    var hadNotesAsk = abNotesAsk;   // Wave 32: and an open inline Clear notes confirmation
    abNotesAsk = false;
    abDelAsk = false;
    var at = abSel.indexOf(i);
    if (t.checked && at < 0) abSel.push(i);
    else if (!t.checked && at >= 0) abSel.splice(at, 1);
    abSel.sort(function (a, b) { return a - b; });
    abSelWrite();   // Wave 26: keep the ticked rows for this tab (reload / Back)
    if (hadNotesAsk) renderAbHist();   // Wave 32: ticking a box closes the Clear notes confirm strip in the filter bar
    else updateAbSelUI();
  }
  // Wave 22: the saved-list indexes drawn on screen right now (the filter applied), in display order
  function abVisibleIdx(items) {
    items = items || loadAbHist();
    var showTools = items.length >= AB_HIST_TOOLS_MIN;
    var qLow = showTools ? abHistFilterLow() : "", out = [], notedOn = showTools && abHistNoted;   // Wave 30: the rows on screen follow Noted (N) too
    for (var i = 0; i < items.length; i++) if (abHistMatches(items[i], qLow, notedOn)) out.push(i);
    return out;
  }
  // Wave 22: "Select all" in the Recent comparisons header — ticks or clears only the rows on screen (the filter
  // applied). Clicking a partly ticked box selects every visible row; un-ticking clears the visible rows only.
  function onAbHistAllChange(e) {
    var t = e.target;
    if (!t || t.id !== "tk-ab-hist-all") return;
    var items = loadAbHist();
    if (items.length < 2) { abSelReset(); updateAbSelUI(); return; }
    abNoteEdit = -1;
    abClearAsk = false;
    var hadNotesAsk = abNotesAsk;   // Wave 32: and an open inline Clear notes confirmation
    abNotesAsk = false;
    abDelAsk = false;
    var vis = abVisibleIdx(items), i;
    if (t.checked) {
      for (i = 0; i < vis.length; i++) if (abSel.indexOf(vis[i]) < 0) abSel.push(vis[i]);
    } else {
      var keep = [];
      for (i = 0; i < abSel.length; i++) if (vis.indexOf(abSel[i]) < 0) keep.push(abSel[i]);
      abSel = keep;
    }
    abSel.sort(function (a, b) { return a - b; });
    abSelWrite();   // Wave 26: keep the ticked rows for this tab (reload / Back)
    if (hadNotesAsk) renderAbHist();   // Wave 32: Select all closes the Clear notes confirm strip in the filter bar
    else updateAbSelUI();
  }
  function updateAbSelUI() {
    var items = loadAbHist(), n = abSelClean(items).length;
    var vis = abVisibleIdx(items), onVis = 0;
    for (var v = 0; v < vis.length; v++) if (abSel.indexOf(vis[v]) >= 0) onVis++;
    var allCb = $("tk-ab-hist-all");
    if (allCb) {
      allCb.className = "tk-ab-hist-all" + (items.length >= 2 ? "" : " tk-hide");   // Wave 22: Select all visible
      allCb.disabled = items.length < 2 || !vis.length;
      allCb.checked = vis.length > 0 && onVis === vis.length;
      allCb.indeterminate = onVis > 0 && onVis < vis.length;
    }
    var cbs = document.querySelectorAll("#tk-ab-hist-list input.tk-ab-hist-cb");
    for (var c = 0; c < cbs.length; c++) cbs[c].checked = abSel.indexOf(parseInt(cbs[c].getAttribute("data-ci"), 10)) >= 0;
    var expsel = $("tk-ab-hist-expsel"), delsel = $("tk-ab-hist-delsel");
    var dcfm = $("tk-ab-hist-delconfirm"), dask = $("tk-ab-hist-delask"), dkeep = $("tk-ab-hist-delkeep");
    if (expsel) expsel.className = "tk-act tk-ab-hist-copy" + (n >= 1 ? "" : " tk-hide");
    if (delsel) delsel.className = "tk-act tk-act--del" + (n >= 1 && !abDelAsk ? "" : " tk-hide");
    if (dcfm) dcfm.className = "tk-ab-hist-confirm" + (n >= 1 && abDelAsk ? "" : " tk-hide");
    if (dask) dask.textContent = (n >= 1 && abDelAsk) ? "Confirm delete (" + n + ")?" : "";
    // Wave 33: with the Noted (N) filter on, the Delete selected confirm says quietly that only the ticked rows on
    // screen (the noted ones) go — the comparisons it does not show stay
    var dkeepOn = n >= 1 && abDelAsk && abHistNoted;
    if (dkeep) {
      dkeep.className = "tk-ab-hist-keep" + (dkeepOn ? "" : " tk-hide");
      dkeep.textContent = dkeepOn ? "Visible noted rows only \u2014 other comparisons are kept." : "";
    }
    updateScenIncUI();   // Wave 23: the Include comparisons label follows the saved count and the ticked comparison rows
  }
  function onSaveCompare() {
    if (!lastAB) { msg("Run a comparison first — then Save comparison keeps it in Recent comparisons.", true); return; }
    var entry = abHistEntry(lastAB);
    if (!entry) { msg("This comparison cannot be saved — its A or B is no longer in this browser.", true); return; }
    abClearAsk = false;   // Wave 18: saving another comparison closes an open inline clear confirmation
    abNotesAsk = false;   // Wave 32: and an open Clear notes confirm
    abSelReset();   // Wave 19: the new row at the top shifts every index — nothing stays ticked
    var items = loadAbHist(), aKey = abPickKey(entry.aPick), bKey = abPickKey(entry.bPick), replaced = false, keptNote = "";
    for (var i = 0; i < items.length; i++) {
      if (abPickKey(items[i].aPick) === aKey && abPickKey(items[i].bPick) === bKey) { keptNote = items[i].note || ""; items.splice(i, 1); replaced = true; break; }
    }
    if (replaced && keptNote) entry.note = keptNote;   // Wave 12: updating the same pair keeps the note written for it
    abNoteEdit = -1;
    items.unshift(entry);
    if (items.length > AB_HIST_MAX) items = items.slice(0, AB_HIST_MAX);
    if (abHistQuery && !abHistMatches(entry, abHistFilterLow())) { abHistQuery = ""; abHistQDrop(); }   // Wave 13: keep the comparison just saved in view (Wave 14: drop the stored filter too)
    if (abHistNoted && !entry.note) abHistNoted = false;   // Wave 30: a comparison with no note lifts Noted (N) so the saved row stays in view
    if (!saveAbHist(items)) { msg("This browser is blocking local storage — the comparison could not be saved here.", true); return; }
    renderAbHist();
    msg((replaced ? "Updated" : "Saved") + " — " + entry.aName + (entry.bIsNow ? " vs Now" : " vs " + entry.bName) + " is in Recent comparisons.");
  }
  function onAbHistClick(e) {
    var t = e.target;
    if (!t || !t.getAttribute) return;
    var act = t.getAttribute("data-hact");
    if (!act) return;
    abClearAsk = false;   // Wave 18: any action on a saved row closes an open inline clear confirmation
    var hadNotesAsk = abNotesAsk;   // Wave 32: and an open inline Clear notes confirmation
    abNotesAsk = false;
    abSelReset();   // Wave 19: any action on a row drops the ticked selection (only ticking a box keeps it)
    if (hadNotesAsk) renderAbHist();   // Wave 32: close the Clear notes confirm strip in the filter bar
    updateAbSelUI();   // Wave 22: the header Select all and row boxes drop with it (Copy does not re-render)
    var i = parseInt(t.getAttribute("data-ci"), 10), items = loadAbHist(), h = items[i];
    if (!h) { abNoteEdit = -1; renderAbHist(); return; }
    if (act === "note") {   // Wave 12: open the inline note editor for this saved comparison
      abNoteEdit = i;
      renderAbHist();
      var ninp = $("tk-ab-note-in");
      if (ninp) { try { ninp.focus(); ninp.setSelectionRange(ninp.value.length, ninp.value.length); } catch (e2) {} }
      return;
    }
    if (act === "notesave") { onAbNoteSave(i); return; }
    if (act === "notecancel") { abNoteEdit = -1; renderAbHist(); return; }
    var bTxt = h.bIsNow ? "Now" : h.bName;
    if (act === "copy") {   // Wave 17: one saved comparison as plain text — nothing on screen or in the list changes
      copyText(abHistRowText(h), "Copied " + h.aName + " → " + bTxt + " — paste it into Slack, Notion or an email.");
      return;
    }
    if (act === "del") {
      abNoteEdit = -1;
      var histBefore = cloneData(items);   // Wave 34: the list before the delete rides on the Undo stack
      items.splice(i, 1);
      if (saveAbHist(items)) pushUndoAbHist("you deleted “" + h.aName + " → " + bTxt + "”", histBefore);   // Wave 34: one Undo brings it back
      renderAbHist();
      if (printMode === "ab") renderPrintReport();   // Wave 13: a deleted note leaves the printed report too
      updateAbTableNote();   // Wave 14: a deleted note leaves the on-screen table too
      msg("Removed — " + h.aName + " → " + bTxt + " is no longer in Recent comparisons.");
      return;
    }
    if (act !== "load") return;
    abNoteEdit = -1;
    var sel = $("tk-ab-src"), bsel = $("tk-ab-bsrc");
    if (!sel) return;
    var list = loadList(), aVal = abValueOfPick(h.aPick, list, false);
    if (!aVal) { msg("This comparison cannot be loaded — its A scenario is no longer saved in this browser.", true); return; }
    var bVal = h.bIsNow ? "now" : abValueOfPick(h.bPick, list, true), bFallback = false;
    if (!bVal) { bVal = "now"; bFallback = true; }   // B's scenario was deleted: fall back to the numbers on screen
    sel.value = aVal;
    if (bsel) bsel.value = bVal;
    abSyncPicksFromSelects();
    syncAbRunLabel();
    var before = lastAB;
    runCompare();
    if (lastAB && lastAB !== before) {
      msg("Loaded the comparison — A: " + lastAB.name + (lastAB.bIsNow ? " · B: Now." : " · B: " + lastAB.bName + ".") + (bFallback ? " B's scenario is no longer saved, so B is Now (the numbers on screen)." : ""));
    }
  }

  // Wave 12: save or clear the one-line note of a saved comparison — cleaned to 80 characters, empty removes it
  function onAbNoteSave(i) {
    var inp = $("tk-ab-note-in"), items = loadAbHist(), h = items[i];
    if (!inp || !h) { abNoteEdit = -1; renderAbHist(); return; }
    var note = cleanTxt(inp.value, AB_NOTE_MAX), before = h.note || "";
    abNoteEdit = -1;
    abClearAsk = false;   // Wave 18: saving a note closes an open inline clear confirmation
    abNotesAsk = false;   // Wave 32: and an open Clear notes confirm
    if (note === before) { renderAbHist(); return; }
    h.note = note;
    if (!saveAbHist(items)) { renderAbHist(); msg("This browser is blocking local storage — the note could not be saved.", true); return; }
    renderAbHist();
    if (printMode === "ab") renderPrintReport();   // Wave 13: the printed Note line follows the note
    updateAbTableNote();   // Wave 14: the on-screen Note line follows the note too
    msg(note ? "Note saved with this comparison: “" + note + "”." : "Note removed from this comparison.");
  }
  function onAbHistKey(e) {
    var t = e && e.target;
    if (!t || t.id !== "tk-ab-note-in") return;
    var i = parseInt(t.getAttribute("data-ci"), 10);
    if (e.key === "Enter") { e.preventDefault(); onAbNoteSave(i); }
    else if (e.key === "Escape") { e.preventDefault(); abNoteEdit = -1; renderAbHist(); }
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
      for (var d0 = 0; d0 < cap.stats.length && pick < 0; d0++) if (cap.stats[d0].num && ADAPTER && ADAPTER.kind === "audit" && /spend in cut/i.test(cap.stats[d0].label)) pick = d0;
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
    goalSig = statsSignature();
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
      showNextAsset("goal");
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
  function saveLast() {
    if (busy) return;
    var o = { at: new Date().toISOString(), values: getState() };
    var ex = readExtra();
    if (ex) o.extra = ex;
    lsSet(K_LAST, JSON.stringify(o));
    renderCarry();
  }
  function scheduleSave() { if (busy) return; markRecent(); if (saveTimer) clearTimeout(saveTimer); saveTimer = setTimeout(saveLast, 500); }

  function stripShareParams() {
    // after the link's numbers are applied, take tk/sn out of the address bar so a reload does not re-apply a stale scenario
    try {
      if (!window.history || !history.replaceState) return;
      var qs = String(location.search || "").replace(/^\?/, "");
      if (!qs) return;
      var parts = qs.split("&").filter(function (kv) {
        var k = kv.split("=")[0];
        return kv && k !== "tk" && k !== "sn" && k !== "tk_carry";
      });
      history.replaceState(null, "", location.pathname + (parts.length ? "?" + parts.join("&") : "") + (location.hash || ""));
    } catch (e) {}
  }

  function showShared(name) {
    var el = $("tk-shared");
    if (el) {
      el.textContent = "Shared scenario “" + name + "” — these numbers came from a link. Save scenario keeps them in this browser.";
      el.className = "tk-shared";
    }
    var nEl = $("tk-name");
    if (nEl && !nEl.value) nEl.value = name;
  }

  function hydrate() {
    var sn = readSnParam();
    var tk = readTkParam();
    if (tk) {
      busy = true; applyState(tk.v); writeExtra(tk.e); busy = false;
      clearPresetMarks();   // Wave 18: a shared link's numbers are not the preset's own — the page's default highlight comes off
      scheduleSave();
      if (sn) showShared(sn);
      stripShareParams();
      return;
    }
    var carry = readCarryParam();
    if (carry) {
      if (hasFieldParams()) stripShareParams();   // a shared ?field=value link outranks a carried payload
      else { applyCarry(carry); return; }
    }
    if (sn) { showShared(sn); stripShareParams(); return; }   // a shared ?id=value link (quality-layer pages hydrate themselves)
    // A page that hydrated from a shared link (?id=value) or writes its own state into the
    // URL has already set the inputs; the banner below only offers the last visit when it
    // differs from what is on screen, so it never fights the link that was opened.
    var last = readLast();
    if (!last || !last.values || ssGet(K_SESS)) return;
    var curEx = readExtra();
    var lastCsv = (last.extra && last.extra.csv) ? last.extra.csv : "";
    var curCsv = (curEx && curEx.csv) ? curEx.csv : "";
    var tableDiff = lastCsv !== curCsv;
    if (sameState(last.values, getState()) && !tableDiff) return;  // same as the numbers on screen
    pendingLast = last;
    var n = 0;
    for (var i = 0; i < fields.length; i++) if (last.values[fields[i].id] !== undefined && String(last.values[fields[i].id]) !== String(getState()[fields[i].id])) n++;
    if (!n && !tableDiff) return;
    var had = (n ? n + " different number" + (n === 1 ? "" : "s") : "") + (n && tableDiff ? " and a pasted table" : (tableDiff ? "a pasted table" : ""));
    $("tk-resume-txt").textContent = "Welcome back — on " + fmtWhen(last.at) + " you had " + had + " on this " + PANEL_TEXT.noun + ".";
    $("tk-resume").className = "tk-resume";
  }

  // ------------------------------------------------------------------ v3: carry my numbers to the next tool
  function cLabel(c) { return (CONCEPTS[c] && CONCEPTS[c][0]) || c; }
  function numText(v) {
    if (!isFinite(v)) return "—";
    var a = Math.abs(v);
    var s = (Math.abs(a - Math.round(a)) < 1e-9) ? fmtAbs(a, 0) : fmtAbs(a, 2).replace(/0+$/, "").replace(/\.$/, "");
    return (v < 0 ? "−" : "") + s;
  }
  function fmtCarry(c, raw) {
    var p = parseNum(raw);
    if (!p) return String(raw);
    var kind = (CONCEPTS[c] && CONCEPTS[c][1]) || "num";
    if (kind === "pct") return numText(p.v) + "%";
    if (kind === "x") return numText(p.v) + "×";
    if (kind === "count") return numText(p.v);
    if (kind === "count_mo") return numText(p.v) + "/mo";
    if (kind === "money_mo") return "$" + numText(p.v) + "/mo";
    if (kind === "money_hr") return "$" + numText(p.v) + "/h";
    return "$" + numText(p.v);
  }
  function carryMap() { var t = CARRY[SLUG]; return t ? t[1] : null; }
  // Wave 4: a mapping value that starts with "=" is derived from the page's own number inputs
  // (authored a/b only, e.g. "=rev0/ord0" = Revenue ÷ Purchases). Rounded to 2 decimals. Derived
  // concepts are source-only: applyCarry and renderCarry skip a derived entry on the far side.
  function derivedVal(expr) {
    var m = /^=\s*([A-Za-z0-9_-]+)\s*\/\s*([A-Za-z0-9_-]+)\s*$/.exec(expr);
    if (!m) return null;
    var a = document.getElementById(m[1]), b = document.getElementById(m[2]);
    if (!a || !b || !isField(a) || !isField(b)) return null;
    if (((a.getAttribute("type") || "").toLowerCase()) !== "number" || ((b.getAttribute("type") || "").toLowerCase()) !== "number") return null;
    var pa = parseNum(a.value), pb = parseNum(b.value);
    if (!pa || !pb || !pb.v) return null;
    var v = pa.v / pb.v;
    if (!isFinite(v)) return null;
    return Math.round(v * 100) / 100;
  }
  function currentCarry() {
    var map = carryMap(); if (!map) return null;
    var outObj = {};
    for (var c in map) {
      if (!Object.prototype.hasOwnProperty.call(map, c)) continue;
      var src = map[c];
      if (typeof src === "string" && src.charAt(0) === "=") {
        var dv = derivedVal(src);
        if (dv !== null && dv !== undefined) outObj[c] = String(dv);
        continue;
      }
      var el = document.getElementById(src);
      if (!el || !isField(el)) continue;
      if (((el.getAttribute("type") || "").toLowerCase()) !== "number") continue;
      if (!parseNum(el.value)) continue;
      outObj[c] = String(el.value);
    }
    return outObj;
  }
  function carryPayload(from, vals, only) {
    var c = {};
    for (var k in vals) if (Object.prototype.hasOwnProperty.call(vals, k) && (!only || only.indexOf(k) >= 0)) c[k] = vals[k];
    return b64url(JSON.stringify({ v: 1, from: from, c: c }));
  }
  function renderCarry() {
    var host = $("tk-chips"), wrap = $("tk-carry-next");
    if (!host || !wrap) return;
    var t = CARRY[SLUG];
    if (!t) { wrap.className = "tk-carry tk-hide"; renderNextTool(false); return; }
    var mine = currentCarry() || {};
    var sn = txt($("tk-name") ? $("tk-name").value : "");
    var html = "", nxt = t[2] || [];
    for (var i = 0; i < nxt.length; i++) {
      var ns = nxt[i], nt = CARRY[ns];
      if (!nt) continue;
      var shared = [], bits = [];
      for (var c in nt[1]) {
        if (!Object.prototype.hasOwnProperty.call(nt[1], c)) continue;
        var dstMap = nt[1][c];
        if (typeof dstMap === "string" && dstMap.charAt(0) === "=") continue;   // derived on that page — no field to fill
        if (mine[c] !== undefined) { shared.push(c); bits.push(cLabel(c) + " " + fmtCarry(c, mine[c])); }
      }
      if (!shared.length) continue;
      var shown = bits.length > 4 ? bits.slice(0, 4).join(" · ") + " +" + (bits.length - 4) + " more" : bits.join(" · ");
      var url = ns + ".html?tk_carry=" + carryPayload(SLUG, mine, shared) + (sn ? "&" + snSuffix(sn) : "");
      html += '<a class="tk-chip" data-next="' + esc(ns) + '" href="' + esc(url) + '"><span class="tk-chip-n">' + esc(nt[0]) + ' →</span><span class="tk-chip-v">' + esc(shown) + "</span></a>";
    }
    if (!html) { host.innerHTML = ""; wrap.className = "tk-carry tk-hide"; renderNextTool(false); return; }
    host.innerHTML = html;
    wrap.className = "tk-carry";
    renderNextTool(true);
  }
  // Wave 5: the 6 calculators whose neighbours share no value get a plain "Next tool →" link instead of a
  // carry chip — no ?tk_carry= payload and no claim that a number travels with it.
  function renderNextTool(chipsShown) {
    var el = $("tk-nexttool"); if (!el) return;
    if (chipsShown) { el.className = "tk-nexttool tk-hide"; el.innerHTML = ""; return; }
    var list = NEXT_TOOL[SLUG] || [], parts = [];
    for (var i = 0; i < list.length; i++) {
      var ns = list[i], nt = CARRY[ns];
      if (!nt) continue;
      parts.push('<a href="' + esc(ns + ".html") + '" data-nexttool="' + esc(ns) + '">' + esc(nt[0]) + "</a>");
    }
    if (!parts.length) { el.className = "tk-nexttool tk-hide"; el.innerHTML = ""; return; }
    el.innerHTML = '<span class="tk-nt-k">Next tool →</span>' + parts.join('<span class="tk-nt-sep">·</span>');
    el.className = "tk-nexttool";
  }
  function readCarryParam() {
    var m = /[?&]tk_carry=([^&#]+)/.exec(INIT_SEARCH || "");
    if (!m) return null;
    var json = unb64url(m[1]);
    if (!json) return null;
    try {
      var o = JSON.parse(json);
      if (!o || typeof o !== "object" || !o.c || typeof o.c !== "object") return null;
      return { from: String(o.from || ""), c: o.c };
    } catch (e) { return null; }
  }
  function hasFieldParams() {
    var qs = String(INIT_SEARCH || "").replace(/^\?/, "");
    if (!qs) return false;
    var parts = qs.split("&");
    for (var i = 0; i < parts.length; i++) {
      var k = parts[i].split("=")[0] || "";
      try { k = decodeURIComponent(k.replace(/\+/g, " ")); } catch (e) {}
      if (!k) continue;
      if (k === "tk" || k === "sn" || k === "tk_carry") continue;
      if (/^utm_/i.test(k) || /^(ref|source|fbclid|gclid)$/i.test(k)) continue;
      return true;
    }
    return false;
  }
  function applyCarry(carry) {
    var map = carryMap();
    var src = CARRY[carry.from];
    var srcName = src ? src[0] : (carry.from || "the previous calculator");
    var applied = [], bits = [], skipped = 0;
    if (map) {
      for (var c in map) {
        if (!Object.prototype.hasOwnProperty.call(map, c)) continue;
        if (carry.c[c] === undefined) continue;
        var dstId = map[c];
        if (typeof dstId === "string" && dstId.charAt(0) === "=") continue;   // derived here — nothing to set
        var el = document.getElementById(dstId);
        if (!el || !isField(el)) continue;
        if (((el.getAttribute("type") || "").toLowerCase()) !== "number") continue;
        var p = parseNum(carry.c[c]);
        if (!p) { skipped++; continue; }
        var lo = parseFloat(el.getAttribute("min")), hi = parseFloat(el.getAttribute("max"));
        if ((isFinite(lo) && p.v < lo - 1e-9) || (isFinite(hi) && p.v > hi + 1e-9)) { skipped++; continue; }
        applied.push({ id: el.id, before: String(el.value), val: String(carry.c[c]) });
        bits.push(cLabel(c) + " " + fmtCarry(c, carry.c[c]));
      }
    }
    if (!applied.length) { stripShareParams(); return; }
    pushUndo("the carried numbers from " + srcName + " arrived");
    busy = true;
    for (var i = 0; i < applied.length; i++) setValue(document.getElementById(applied[i].id), applied[i].val, true);
    busy = false;
    clearPresetMarks();   // Wave 18: carried numbers are not the preset's own — the highlight comes off
    carryInfo = { from: carry.from, fromName: srcName, applied: applied, n: applied.length, skipped: skipped };
    var banner = $("tk-carry");
    if (banner) {
      $("tk-carry-txt").textContent = "Carried " + applied.length + " number" + (applied.length === 1 ? "" : "s") + " from " + srcName + ": " + bits.join(" · ") + "." + (skipped ? " (" + skipped + " skipped — out of range here.)" : "");
      banner.className = "tk-shared tk-carry-banner";
    }
    var sn = readSnParam();
    if (sn) { var nEl = $("tk-name"); if (nEl && !nEl.value) nEl.value = sn; }
    stripShareParams();
    scheduleSave();
    renderCarry();
  }
  function onCarryReset() {
    if (!carryInfo) return;
    pushUndo("you reset to the defaults");
    busy = true;
    for (var i = 0; i < carryInfo.applied.length; i++) {
      var el = document.getElementById(carryInfo.applied[i].id);
      if (el) setValue(el, carryInfo.applied[i].before, true);
    }
    busy = false;
    clearPresetMarks();   // Wave 18: back to the numbers before the carry — no preset is claimed
    carryInfo = null;
    var banner = $("tk-carry");
    if (banner) banner.className = "tk-shared tk-carry-banner tk-hide";
    scheduleSave();
    renderCarry();
    msg("Reset to the calculator's defaults.");
  }

  // ------------------------------------------------------------------ v3/v5: printable comparison reports
  // printMode: null = the page's own print summary; "ab" = one scenario vs Now; "scn" = 2+ saved scenarios + Now
  var printMode = null;
  var lastSCN = null;
  var MAX_PRINT_COLS = 8;   // scenario columns in the multi-scenario report (the 8 most recently saved)

  function printSection() { return document.querySelector("section#print-summary"); }
  // Wave 5: the page-number footer is an @page margin box, added only while a report is on, so the page's
  // own print summary prints exactly as it did before (no report, no footer).
  function syncPageNumberCSS(on) {
    var id = "tk-page-num", st = document.getElementById(id);
    if (!on) { if (st && st.parentNode) st.parentNode.removeChild(st); return; }
    if (st) return;
    st = document.createElement("style"); st.id = id; st.type = "text/css";
    st.appendChild(document.createTextNode("@page{@bottom-center{content:\"Page \" counter(page) \" of \" counter(pages);font-family:Helvetica,Arial,sans-serif;font-size:7.5px;letter-spacing:.04em;color:#6e6a63}}"));
    (document.head || document.documentElement).appendChild(st);
  }
  function toolName() {
    var t = CARRY[SLUG], h1 = document.querySelector("h1");
    return t ? t[0] : (h1 ? txt(h1.textContent) : document.title);
  }
  function clearPrintReport() {
    var ps = printSection(); if (!ps) return;
    var el = document.getElementById("tk-print-report");
    if (el) { el.className = "tk-print-report"; el.innerHTML = ""; }
    ps.className = txt(String(ps.className || "").replace(/\btk-ab-print\b/g, "").replace(/\btk-rpt-print\b/g, ""));
    syncPageNumberCSS(false);
  }
  function dispFieldVal(el, v) {
    if (v === undefined) return "—";
    var t = (el.type || "").toLowerCase();
    if (t === "checkbox") return (String(v) === "1" || String(v) === "true") ? "On" : "Off";
    if (el.tagName && el.tagName.toLowerCase() === "select" && el.options) {
      for (var i = 0; i < el.options.length; i++) if (String(el.options[i].value) === String(v)) return txt(el.options[i].textContent) || String(v);
    }
    return String(v);
  }
  // Each saved scenario is recalculated by the page itself (put its numbers in, read the result cards,
  // then put the visitor's numbers back), so the table is the page's own maths, not a re-implementation.
  function buildMultiReport() {
    var list = loadList();
    if (list.length < 2) return null;
    var used = list.slice(0, MAX_PRINT_COLS);
    var nowState = getState(), nowCap = capture(), nowExtra = readExtra();
    var cols = [];
    busy = true;
    try {
      for (var i = 0; i < used.length; i++) {
        var s = used[i];
        applyState(s.values); writeExtra(s.extra);
        cols.push({ name: s.name, state: s.values, cap: capture(), extra: s.extra || null });
      }
    } finally { busy = false; }
    busy = true; applyState(nowState); writeExtra(nowExtra); busy = false;   // the visitor's numbers go back on screen
    lastSCN = { cols: cols, now: { name: "Now", state: nowState, cap: nowCap, extra: nowExtra }, shown: used.length, total: list.length, at: new Date().toISOString() };
    return lastSCN;
  }
  function onPrintScenarios() {
    var list = loadList();
    if (list.length < 2) { msg("Save at least two scenarios to print them side by side.", true); return; }
    buildMultiReport();
    printMode = "scn";
    renderPrintReport();
    updatePrintControls();
    try { window.print(); } catch (e) {}
  }
  function onPrintClear() {
    printMode = null; lastSCN = null;
    renderPrintReport();
    updatePrintControls();
    msg("Print report cleared — printing goes back to this page's own summary.");
  }
  function multiReportHtml(scn) {
    var cols = scn.cols.concat([scn.now]), nCols = cols.length, c, i;
    var nStat = 0;
    for (c = 0; c < nCols; c++) nStat = Math.max(nStat, cols[c].cap.stats.length);
    var cg = '<colgroup><col style="width:26%">', pct = Math.floor((74 / nCols) * 100) / 100;
    for (c = 0; c < nCols; c++) cg += '<col style="width:' + pct + '%">';
    cg += "</colgroup>";
    var colHeads = "";
    for (c = 0; c < nCols; c++) colHeads += '<th class="tkpr-mc">' + esc(cols[c].name) + "</th>";
    var body = "";
    for (i = 0; i < nStat; i++) {
      var label = "", anyNum = false;
      for (c = 0; c < nCols; c++) { var st0 = cols[c].cap.stats[i]; if (st0) { if (!label) label = st0.label; if (st0.num) anyNum = true; } }
      var scls = anyNum ? "tkpr-mc" : "tkpr-tc";
      body += '<tr><td class="tkpr-ml">' + esc(label) + "</td>";
      for (c = 0; c < nCols; c++) { var st = cols[c].cap.stats[i]; body += '<td class="' + scls + '">' + esc(st ? st.raw : "—") + "</td>"; }
      body += "</tr>";
    }
    body += '<tr><td class="tkpr-ml"><b>Five gates</b></td>';
    for (c = 0; c < nCols; c++) body += '<td class="tkpr-mc">' + esc(gatesShort(cols[c].cap)) + "</td>";
    body += "</tr>";
    // changed inputs: only the fields whose value is not the same in every column
    var diffs = [], nDiff = 0;
    for (i = 0; i < fields.length; i++) {
      var f = fields[i], first = null, same = true, cells = "";
      for (c = 0; c < nCols; c++) {
        var dv = dispFieldVal(f, cols[c].state ? cols[c].state[f.id] : undefined);
        if (c === 0) first = dv; else if (dv !== first) same = false;
        cells += '<td class="tkpr-mc">' + esc(dv) + "</td>";
      }
      if (!same) { nDiff++; diffs.push('<tr><td class="tkpr-ml">' + esc(labelOf(f)) + "</td>" + cells + "</tr>"); }
    }
    var exRow = "";
    if (ADAPTER && ADAPTER.kind === "audit") {
      var nowCsv = (scn.now.extra && scn.now.extra.csv) ? scn.now.extra.csv : "", anyEx = false, exCells = "";
      for (c = 0; c < nCols; c++) {
        var ccsv = (cols[c].extra && cols[c].extra.csv) ? cols[c].extra.csv : "";
        if (ccsv !== nowCsv) anyEx = true;
        exCells += '<td class="tkpr-mc">' + (ccsv === nowCsv ? "same as Now" : "own table") + "</td>";
      }
      if (anyEx) { nDiff++; exRow = '<tr><td class="tkpr-ml">Pasted table</td>' + exCells + "</tr>"; }
    }
    var dense = nCols >= 9 ? " tkpr-xdense" : (nCols >= 6 ? " tkpr-dense" : "");
    var url = location.host + location.pathname;
    var inTable = (diffs.length || exRow)
      ? '<table class="tkpr-m">' + cg + '<thead><tr><th class="tkpr-ml">Input</th>' + colHeads + "</tr></thead><tbody>" + diffs.join("") + exRow + "</tbody></table>"
      : '<p class="tkpr-chg">All saved scenarios and Now use the same inputs.</p>';
    return {
      dense: dense,
      html:
        '<p class="tkpr-k">Madae Studio · Multi-Scenario Comparison Report</p>' +
        '<p class="tkpr-title">' + esc(toolName()) + "</p>" +
        '<p class="tkpr-meta">' + scn.shown + " saved scenario" + (scn.shown === 1 ? "" : "s") + " + Now (the numbers on screen when this report was printed) · " + esc(fmtWhen(scn.at)) + " · " + esc(url) + "</p>" +
        (scn.total > scn.shown ? '<p class="tkpr-more">Showing the ' + scn.shown + " most recent of " + scn.total + " saved scenarios.</p>" : "") +
        '<table class="tkpr-m">' + cg + '<thead><tr><th class="tkpr-ml">Metric</th>' + colHeads + "</tr></thead><tbody>" + body + "</tbody></table>" +
        '<p class="tkpr-h">Changed inputs (' + nDiff + ")</p>" + inTable +
        '<p class="tkpr-fine">Each scenario column is this page’s own result for that saved scenario. Now = the numbers on screen at print time. Printed from ' + esc(url) + " — Clear print report to print the page’s own summary again. Madae Studio · hmadae.github.io</p>"
    };
  }
  function renderPrintReport() {
    var ps = printSection();
    if (!ps) return;
    var el = document.getElementById("tk-print-report");
    if (!el) {
      el = document.createElement("section");
      el.id = "tk-print-report";
      el.className = "tk-print-report";
      ps.appendChild(el);
    }
    var mode = printMode;
    if (mode === "ab" && !lastAB) mode = null;
    if (mode === "scn" && !lastSCN) mode = null;
    if (!mode) { clearPrintReport(); return; }
    syncPageNumberCSS(true);
    var url = location.host + location.pathname, extraCls = "", html = "";
    if (mode === "ab") {
      var rows = "";
      for (var i = 0; i < lastAB.rows.length; i++) {
        var r = lastAB.rows[i];
        rows += "<tr><td>" + esc(r.label) + '</td><td class="num">' + esc(r.a) + '</td><td class="num">' + esc(r.b) + '</td><td class="num">' + esc(r.d) + "</td></tr>";
      }
      // Wave 10: the report names the real A and B (Now when B is the numbers on screen)
      var bNow = !!lastAB.bIsNow, bHead = bNow ? "Now (B)" : "B";
      var chg = lastAB.changed && lastAB.changed.length ? esc(lastAB.changed.join(" · ")) : (bNow ? "None — A and Now (B) have the same inputs." : "None — A and B have the same inputs.");
      var metaB = bNow ? "Now (B): the numbers on screen when this report was printed" : "Scenario B: " + lastAB.bName;
      var fineB = bNow ? "B = the numbers on screen at print time." : "B = " + lastAB.bName + ".";
      var prNote = abNoteFor(lastAB);   // Wave 13: the saved note of this pair, escaped, printed as one line
      html =
        '<p class="tkpr-k">Madae Studio · Scenario Comparison Report</p>' +
        '<p class="tkpr-title">' + esc(toolName()) + "</p>" +
        '<p class="tkpr-meta">Scenario A: ' + esc(lastAB.name) + " · " + esc(metaB) + " · " + esc(fmtWhen(new Date().toISOString())) + " · " + esc(url) + "</p>" +
        (prNote ? '<p class="tkpr-note">Note: ' + esc(prNote) + "</p>" : "") +
        '<table><thead><tr><th>Metric</th><th class="num">A</th><th class="num">' + esc(bHead) + '</th><th class="num">Δ B − A</th></tr></thead><tbody>' + rows + "</tbody></table>" +
        '<p class="tkpr-h">Inputs changed (' + (lastAB.changed ? lastAB.changed.length : 0) + ")</p>" +
        '<p class="tkpr-chg">' + chg + "</p>" +
        '<p class="tkpr-fine">A = ' + esc(lastAB.name) + ". " + esc(fineB) + " Printed from " + esc(url) + " — Clear comparison to print the page’s own summary again. Madae Studio · hmadae.github.io</p>";
    } else {
      var m = multiReportHtml(lastSCN);
      html = m.html; extraCls = m.dense;
    }
    el.innerHTML = html;
    el.className = "tk-print-report tk-on" + extraCls;
    if (!/\btk-rpt-print\b/.test(ps.className)) ps.className = (String(ps.className || "") + " tk-rpt-print").replace(/^\s+/, "");
  }

  // ------------------------------------------------------------------ v3: one quiet next-step note
  var nextAssetShown = false;
  // Wave 4: attribute the quiet note — utm_source=toolkit_note, utm_medium=web, utm_campaign=madae_tools,
  // utm_content=<save|goal|ab> (the action that first revealed the note). URL builds the query, so a
  // base href that already carries a parameter keeps it instead of breaking.
  function assetHref(base, trigger) {
    try {
      var u = new URL(base, location.href);
      u.searchParams.set("utm_source", "toolkit_note");
      u.searchParams.set("utm_medium", "web");
      u.searchParams.set("utm_campaign", "madae_tools");
      u.searchParams.set("utm_content", trigger || "save");
      return u.pathname + u.search + u.hash;
    } catch (e) { return base; }
  }
  function showNextAsset(trigger) {
    var el = $("tk-next");
    if (!el) return;
    var t = CARRY[SLUG];
    var key = t ? t[3] : null;
    var a = key && ASSETS[key];
    if (!a) { el.className = "tk-next tk-hide"; return; }
    if (nextAssetShown) return;
    nextAssetShown = true;
    el.innerHTML = 'If you want this in one workbook: <a href="' + esc(assetHref(a[0], trigger)) + '" data-asset="' + esc(key) + '"><b>' + esc(a[1]) + "</b></a> — " + esc(a[2]) + " (" + esc(a[3]) + ").";
    el.className = "tk-next";
  }

  // ------------------------------------------------------------------ adapters (2차: the two tools that are not #calculator layouts)
  function detectAdapter() {
    if (document.getElementById("calculator")) return null;
    var auditEl = document.getElementById("audit"), statsEl = document.getElementById("stats");
    if (auditEl && statsEl && statsEl.querySelector(".stat")) {
      // ad-account-audit: results appear after a pasted export; the economics inputs + the pasted table are the scenario
      var MAXCSV = 120000;
      return {
        kind: "audit",
        root: auditEl,
        out: statsEl,
        stats: null,
        excludeField: function (el) { return el.id === "csv"; },
        extraEl: function () { return document.getElementById("csv"); },
        observe: function (cb) {
          if (!window.MutationObserver) return;
          try { new MutationObserver(cb).observe(statsEl, { childList: true, subtree: true, characterData: true }); } catch (e) {}
        },
        readExtra: function () {
          var ta = document.getElementById("csv");
          var v = ta ? String(ta.value || "") : "";
          if (!v) return null;
          if (v.length > MAXCSV) return { csv: "", skipped: true, size: v.length };
          return { csv: v };
        },
        writeExtra: function (ex) {
          if (!ex || typeof ex.csv !== "string" || !ex.csv) return false;
          var ta = document.getElementById("csv"); if (!ta) return false;
          ta.value = ex.csv;
          var rb = document.getElementById("run"); if (rb) { rb.click(); return true; }
          return false;
        },
        csvTarget: "dl-csv",
        csvName: "ad-account-audit.csv",
        panel: {
          kicker: "Your economics · saved scenarios · A/B · goal seek",
          h: "Save this audit setup, compare two economics settings, or solve for the order value you need",
          sub: "Saved in this browser only — the pasted export stays on this page. A link carries the economics and, when the table fits in a URL, the table too; the CSV button calls this page’s own audit export.",
          ab: "A vs B — two economics settings on the same table",
          noun: "page",
          goal: true
        }
      };
    }
    var bEl = document.getElementById("builder");
    if (bEl) {
      var bOut = bEl.querySelector(".calc-out");
      if (bOut) {
        // ad-utm-naming-builder: inputs under #builder, outputs are .nv rows (names + URLs), no .stat cards
        return {
          kind: "builder",
          root: bEl,
          out: bOut,
          statNodes: function () { return bEl.querySelectorAll(".calc-out .nv"); },
          insertAfter: "builder",
          csvTarget: "dl-csv",
          csvName: "utm-naming-matrix.csv",
          panel: {
            kicker: "Naming sets · saved scenarios · A/B · share link",
            h: "Save a naming set, compare two, or send the link to a colleague",
            sub: "Saved in this browser only — nothing is uploaded. Load a saved set, compare it with the one on screen, and the link opens this page with every field filled in.",
            ab: "A vs B — two naming sets side by side",
            noun: "page",
            goal: false
          }
        };
      }
    }
    return null;
  }

  function statsSignature() {
    var cap = capture(), s = [];
    for (var i = 0; i < cap.stats.length; i++) s.push(cap.stats[i].label + "|" + (cap.stats[i].num ? "n" : "-"));
    return s.join("~");
  }
  function refreshGoalOptions() {
    var sig = statsSignature();
    if (sig === goalSig) return;
    buildGoalOptions();
  }

  // Wave 24: the /tools/ hub tile badge links to <slug>.html#tk-saved (saved scenarios) or #tk-ab-hist (recent
  // comparisons only). Once the toolkit has rendered the saved area, scroll it smoothly into view; if the requested
  // area is hidden (nothing saved there) fall back to the other saved area. Any other hash — or a plain visit — is
  // left exactly to the browser.
  function savedHashTarget(allowNav) {
    var h = "";
    try { h = String(location.hash || ""); } catch (e) {}
    if (!h && allowNav !== false) {
      // Wave 24: the calculator page's own render() rewrites the URL without the hash before the toolkit boots —
      // the navigation entry still carries the address the visitor arrived at (#tk-saved / #tk-ab-hist).
      try {
        var ne = performance.getEntriesByType("navigation")[0];
        var ns = (ne && ne.name) ? String(ne.name) : "";
        var hi = ns.indexOf("#");
        if (hi >= 0) h = ns.slice(hi);
      } catch (e1) {}
    }
    if (h !== "#tk-saved" && h !== "#tk-ab-hist") return null;
    var el = document.getElementById(h.slice(1));
    if (!el) return null;
    function isHidden(x) { return !!(x && x.className && (" " + x.className + " ").indexOf(" tk-hide ") >= 0); }
    if (isHidden(el)) {
      var alt = document.getElementById(h === "#tk-saved" ? "tk-ab-hist" : "tk-saved");
      if (!isHidden(alt)) el = alt;
    }
    return el;
  }
  function scrollToSavedHash(allowNav) {
    var el = savedHashTarget(allowNav);
    if (!el) return false;
    try {
      if (el.scrollIntoView) el.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (e) {
      try { if (el.scrollIntoView) el.scrollIntoView(true); } catch (e2) {}
    }
    return true;
  }

  // -------------------------------------------------------------- v3 data (generated by toolkit_v3_data.py)
  // Concepts: same economic meaning and unit on every tool that carries them.
  // [label, unit kind] — money | pct | x | money_mo | count | count_mo
  var CONCEPTS = {"aov":["Order value","money"],"price":["Price","money"],"cogs_unit":["Unit cost","money"],"cac":["CAC","money"],"cpc":["CPC","money"],"margin":["Margin","pct"],"cogs_pct":["COGS","pct"],"fee_pct":["Card fee","pct"],"return_pct":["Return rate","pct"],"cvr":["CVR","pct"],"target_profit":["Target profit","pct"],"churn_mo":["Monthly churn","pct"],"food_cost":["Food cost","pct"],"roas":["ROAS","x"],"ad_spend_mo":["Ad spend","money_mo"],"orders_mo":["Orders","count_mo"],"list_size":["List size","count"],"utilization_pct":["Utilization","pct"],"occupancy_pct":["Occupancy","pct"],"labor_rate":["Hourly rate","money_hr"],"loaded_cost_hr":["Loaded cost","money_hr"],"pay_rate":["Hourly pay","money_hr"],"payroll_load_pct":["Payroll load","pct"],"rent_mo":["Rent","money_mo"],"overhead_mo":["Overhead","money_mo"],"days_open":["Days open","count"],"commission_pct":["Commission","pct"],"sales_marketing_mo":["Sales & marketing","money_mo"],"avg_ticket":["Average ticket","money"],"creative_cost":["Creative cost","money"],"target_cpa":["Target CPA","money"]};
  // One matching Madae Studio asset per domain: [href, name, one line, price]
  var ASSETS = {"profitOS":["../products/ad-profit-os.html","Ad Profit OS","a 12-tab Google Sheets profit dashboard that turns these numbers into SCALE / KEEP / CUT per campaign","$29"],"creativeAuto":["../products/creative-test-autopilot.html","Creative Test Autopilot","KILL / KEEP / SCALE per creative from your Meta export, with a fatigue swap date","$29"],"lpCro":["../products/shopify-meta-lp-cro-kit.html","Shopify & Meta LP CRO Kit","a 36-point page audit, revenue-at-stake math and a 16-test A/B backlog","$49"],"auditKit":["../products/ad-account-audit-report-kit.html","Ad Account Audit Report Kit","a 36-point Meta + Google audit, waste finder and 18-action 90-day roadmap","$69"],"teardown":["../products/competitor-ad-teardown-kit.html","Competitor Ad Teardown Kit","three competitors' Meta ads, Google creatives and Shopify products scored by days live","$39"],"retentionOS":["../products/retention-ltv-os.html","Retention & LTV Email/SMS Profit OS","nine flow verdicts, 13-week list health and cohort LTV in one workbook","$29"],"ugcOS":["../products/ugc-influencer-seeding-os.html","UGC & Influencer Seeding OS","a 60-creator pipeline, usage rights and whitelisting ROAS tracker","$29"],"reportKit":["../products/white-label-client-report-kit.html","White-Label Client Report Kit","paste exports, get a 3-page white-label report and a 5-bullet client email","$39"],"starter":["../products/ad-math-audit-starter-pack.html","Ecommerce Ad Math & Audit Starter Pack","an Excel unit-economics and ROAS tracker, an ad-test planner and a 12-block store audit","$12"],"checklist":["../free-ecommerce-growth-checklist.html","E-commerce Growth Checklist","a free 9-page product-page diagnostic — score the page before the next ad dollar","free"],"actorYT":["../tools/youtube-creator-analyzer.html","YouTube Creator Analyzer","a free Apify actor that turns thirty videos of a channel into one table","free"],"actorMeta":["../tools/meta-ad-library-analyzer.html","Meta Ad Library Analyzer","a free Apify actor that turns a competitor's live ads into a table","free"],"supportguard":["../tools/supportguard.html","SupportGuard","a free Chrome extension that drafts support escalations from the chat","free"]};
  // slug -> [display name, {concept: fieldId}, [next slugs], asset key or null]
  var CARRY = {"roas-breakeven-calculator":["ROAS & break-even calculator",{"price":"price","cogs_unit":"cogs","fee_pct":"fee","return_pct":"ret","target_profit":"target","roas":"roas"},["discount-bundle-ltv-calculator","return-rate-refund-calculator","payment-fee-chargeback-calculator"],"profitOS"],"ad-test-budget-calculator":["Ad test budget calculator",{"ad_spend_mo":"spend","aov":"aov","margin":"margin","cvr":"cvr","cpc":"cpc","creative_cost":"prod"},["meta-ads-scaling-pacing-calculator","landing-page-cro-checker","creative-win-rate-hit-rate-planner"],"creativeAuto"],"ad-account-audit":["Ad account audit",{"aov":"aov","margin":"margin","return_pct":"ret"},["ad-spend-allocation-optimizer","roas-breakeven-calculator","cpa-spike-diagnoser"],"auditKit"],"discount-bundle-ltv-calculator":["Discount, bundle & LTV:CAC calculator",{"price":"price","cogs_unit":"cogs","fee_pct":"fee","return_pct":"ret","roas":"roasnow","cac":"cac","target_profit":"target"},["retention-ltv-payback-calculator","roas-breakeven-calculator","referral-program-cac-calculator"],"profitOS"],"creative-fatigue-calculator":["Creative fatigue & frequency calculator",{"aov":"aov","margin":"margin"},["creative-hook-thumbstop-analyzer","ad-test-budget-calculator","creative-win-rate-hit-rate-planner"],"creativeAuto"],"ad-utm-naming-builder":["Ad UTM & creative naming builder",{},["attribution-discrepancy-checker","landing-page-cro-checker","roas-breakeven-calculator"],"reportKit"],"subscription-runway-calculator":["Subscription spend & runway calculator",{},["yearend-tax-2026"],null],"landing-page-cro-checker":["Landing page CRO checker",{"cvr":"cvr","aov":"aov","cpc":"cpc","margin":"margin","target_cpa":"tcpa"},["creative-hook-thumbstop-analyzer","google-ads-search-waste-negative-keyword-calculator","ad-test-budget-calculator"],"lpCro"],"attribution-discrepancy-checker":["Meta vs GA4 attribution checker",{"margin":"margin","target_profit":"target"},["incremental-lift-holdout-calculator","roas-breakeven-calculator","cpa-spike-diagnoser"],"profitOS"],"influencer-seeding-roi-calculator":["UGC & influencer seeding ROI calculator",{"cogs_unit":"cogs","cvr":"cvr","aov":"aov","margin":"gm"},["creative-hook-thumbstop-analyzer","product-sampling-trial-to-paid-cac-payback-calculator","retention-ltv-payback-calculator"],"ugcOS"],"creative-hook-thumbstop-analyzer":["Creative hook & thumbstop analyzer",{"aov":"aov","margin":"gm"},["creative-fatigue-calculator","ad-test-budget-calculator","meta-ads-scaling-pacing-calculator"],"creativeAuto"],"cpa-spike-diagnoser":["CPA spike & funnel diagnoser",{"target_cpa":"thr","aov":"=rev0/ord0","cpc":"=sp1/cl1"},["meta-ads-scaling-pacing-calculator","creative-fatigue-calculator","landing-page-cro-checker"],"creativeAuto"],"meta-ads-scaling-pacing-calculator":["Meta Ads scaling & pacing calculator",{"aov":"aov","margin":"cmr","ad_spend_mo":"mb","target_cpa":"target"},["ad-spend-allocation-optimizer","creative-hook-thumbstop-analyzer","creative-fatigue-calculator"],"profitOS"],"creative-win-rate-hit-rate-planner":["Creative win-rate & hit-rate planner",{"creative_cost":"prod"},["creative-fatigue-calculator","ad-test-budget-calculator","creative-hook-thumbstop-analyzer"],"creativeAuto"],"incremental-lift-holdout-calculator":["Incremental lift & holdout calculator",{"aov":"aov","margin":"margin"},["attribution-discrepancy-checker","meta-ads-scaling-pacing-calculator","landing-page-cro-checker"],"profitOS"],"retention-ltv-payback-calculator":["Retention, LTV & payback calculator",{"aov":"aov","margin":"margin","cac":"cac","churn_mo":"churn","list_size":"list"},["discount-bundle-ltv-calculator","email-sms-send-cadence-fatigue-calculator","referral-program-cac-calculator"],"retentionOS"],"competitor-ad-gap-calculator":["Competitor ad gap calculator",{},["creative-hook-thumbstop-analyzer","ad-account-audit","creative-win-rate-hit-rate-planner"],"teardown"],"agency-client-profit-calculator":["Agency client profit & retainer calculator",{"loaded_cost_hr":"hourlyCost"},["staffing-agency-bill-rate-pay-rate-burden-gross-margin-calculator","b2b-sdr-outbound-economics-quota-capacity-calculator","field-service-contract-rate-utilization-truck-roll-calculator"],"reportKit"],"ad-spend-allocation-optimizer":["Ad spend allocation optimizer",{"aov":"aov","margin":"marginPct","ad_spend_mo":"budget"},["meta-ads-scaling-pacing-calculator","creative-hook-thumbstop-analyzer","ad-test-budget-calculator"],"profitOS"],"free-shipping-threshold-calculator":["Free shipping threshold calculator",{"aov":"aov","margin":"marginPct","orders_mo":"orders"},["payment-fee-chargeback-calculator","return-rate-refund-calculator","discount-bundle-ltv-calculator"],"checklist"],"return-rate-refund-calculator":["Return rate & refund cost calculator",{"orders_mo":"orders","aov":"aov","margin":"marginPct","ad_spend_mo":"adSpend","return_pct":"returnRate"},["payment-fee-chargeback-calculator","inventory-cash-cycle-calculator","free-shipping-threshold-calculator"],"profitOS"],"brand-search-cannibalization-calculator":["Brand search cannibalization calculator",{"ad_spend_mo":"budget","aov":"aov","margin":"marginPct"},["google-ads-search-waste-negative-keyword-calculator","landing-page-cro-checker","attribution-discrepancy-checker"],"profitOS"],"payment-fee-chargeback-calculator":["Payment fee & chargeback calculator",{"orders_mo":"orders","aov":"aov","margin":"marginPct","fee_pct":"feePct"},["return-rate-refund-calculator","free-shipping-threshold-calculator","discount-bundle-ltv-calculator"],"profitOS"],"inventory-cash-cycle-calculator":["Inventory & cash cycle calculator",{"orders_mo":"orders","aov":"aov","cogs_pct":"cogsPct","ad_spend_mo":"adSpend"},["return-rate-refund-calculator","wholesale-net-terms-factoring-calculator","payment-fee-chargeback-calculator"],"profitOS"],"affiliate-commission-margin-calculator":["Affiliate commission & CAC calculator",{"aov":"aov","cogs_pct":"cogsPct","return_pct":"returnPct","cac":"paidCac"},["referral-program-cac-calculator","discount-bundle-ltv-calculator","payment-fee-chargeback-calculator"],"ugcOS"],"wholesale-net-terms-factoring-calculator":["Wholesale net-terms & factoring calculator",{"orders_mo":"orders","aov":"aov","cogs_pct":"cogsPct"},["inventory-cash-cycle-calculator","payment-fee-chargeback-calculator","wholesale-linesheet-distributor-margin-msrp-calculator"],"starter"],"failed-payment-recovery-dunning-calculator":["Failed payment recovery calculator",{"margin":"marginPct"},["retention-ltv-payback-calculator","sms-whatsapp-abandoned-cart-recovery-calculator","saas-usage-commit-overage-breakage-margin-calculator"],"retentionOS"],"referral-program-cac-calculator":["Referral program CAC calculator",{"aov":"aov","margin":"marginPct","cac":"paidCac"},["retention-ltv-payback-calculator","affiliate-commission-margin-calculator","discount-bundle-ltv-calculator"],"retentionOS"],"amazon-fba-fee-tacos-margin-calculator":["Amazon FBA fee & TACoS calculator",{"price":"price","cogs_unit":"cogs","orders_mo":"monthlyUnits","return_pct":"returnPct","ad_spend_mo":"ppcSpend"},["payment-fee-chargeback-calculator","packaging-dim-weight-freight-cube-calculator","return-rate-refund-calculator"],"profitOS"],"google-ads-search-waste-negative-keyword-calculator":["Google Ads search waste calculator",{"ad_spend_mo":"monthlySpend","cpc":"cpc","cvr":"cvrPct","aov":"aov","margin":"marginPct"},["landing-page-cro-checker","brand-search-cannibalization-calculator","ad-test-budget-calculator"],"auditKit"],"email-sms-send-cadence-fatigue-calculator":["Email & SMS cadence calculator",{"list_size":"listSize"},["retention-ltv-payback-calculator","sms-whatsapp-abandoned-cart-recovery-calculator","failed-payment-recovery-dunning-calculator"],"retentionOS"],"crowdfunding-preorder-fulfilment-cash-flow-calculator":["Crowdfunding fulfilment cash flow calculator",{"cogs_unit":"cogs","fee_pct":"paymentPct"},["packaging-dim-weight-freight-cube-calculator","payment-fee-chargeback-calculator","inventory-cash-cycle-calculator"],"starter"],"wholesale-linesheet-distributor-margin-msrp-calculator":["Wholesale line-sheet & MSRP calculator",{"cogs_unit":"cogs"},["retail-slotting-fee-shelf-velocity-payback-calculator","wholesale-net-terms-factoring-calculator","channel-partner-rebate-mdf-co-op-fund-roi-calculator"],"starter"],"packaging-dim-weight-freight-cube-calculator":["Packaging DIM weight & freight calculator",{"price":"price","cogs_unit":"unitCost","orders_mo":"orders"},["free-shipping-threshold-calculator","amazon-fba-fee-tacos-margin-calculator","payment-fee-chargeback-calculator"],"checklist"],"webinar-live-shopping-product-drop-funnel-calculator":["Webinar & product-drop funnel calculator",{"price":"listPrice"},["discount-bundle-ltv-calculator","roas-breakeven-calculator","landing-page-cro-checker"],"lpCro"],"podcast-youtube-sponsorship-cpm-brand-deal-calculator":["Podcast & YouTube sponsorship calculator",{"aov":"aov","cogs_unit":"cogs"},["influencer-seeding-roi-calculator","creative-hook-thumbstop-analyzer","billboard-ooh-campaign-roi-calculator"],"actorYT"],"pop-up-shop-trade-show-booth-roi-calculator":["Pop-up shop & trade-show ROI calculator",{"aov":"aov","cogs_pct":"cogsPct"},["direct-mail-catalog-postcard-drop-roi-calculator","billboard-ooh-campaign-roi-calculator","free-shipping-threshold-calculator"],"checklist"],"pod-apparel-size-curve-returns-liquidation-calculator":["Pod apparel size-curve calculator",{"price":"retailPrice","cogs_unit":"unitCost","return_pct":"returnRate"},["return-rate-refund-calculator","packaging-dim-weight-freight-cube-calculator","amazon-fba-fee-tacos-margin-calculator"],"checklist"],"support-cost-per-ticket-ai-deflection-csat-calculator":["Support cost per ticket calculator",{"orders_mo":"orders"},["return-rate-refund-calculator","loyalty-points-liability-breakage-redemption-margin-calculator","retention-ltv-payback-calculator"],"supportguard"],"loyalty-points-liability-breakage-redemption-margin-calculator":["Loyalty points liability calculator",{"orders_mo":"orders","aov":"aov","margin":"marginRate"},["discount-bundle-ltv-calculator","referral-program-cac-calculator","retention-ltv-payback-calculator"],"retentionOS"],"b2b-sdr-outbound-economics-quota-capacity-calculator":["B2B SDR outbound economics calculator",{"margin":"marginRate","days_open":"workdays"},["saas-onboarding-implementation-payback-calculator","saas-usage-commit-overage-breakage-margin-calculator","agency-client-profit-calculator"],"starter"],"sms-whatsapp-abandoned-cart-recovery-calculator":["SMS & WhatsApp cart recovery calculator",{"aov":"aov","margin":"marginRate"},["email-sms-send-cadence-fatigue-calculator","retention-ltv-payback-calculator","return-rate-refund-calculator"],"retentionOS"],"product-sampling-trial-to-paid-cac-payback-calculator":["Product sampling CAC payback calculator",{"aov":"aov","margin":"marginRate"},["influencer-seeding-roi-calculator","retention-ltv-payback-calculator","referral-program-cac-calculator"],"ugcOS"],"extended-warranty-plan-attachment-claim-reserve-calculator":["Extended warranty plan calculator",{"orders_mo":"units"},["return-rate-refund-calculator","loyalty-points-liability-breakage-redemption-margin-calculator","gift-card-breakage-redemption-liability-calculator"],"starter"],"channel-partner-rebate-mdf-co-op-fund-roi-calculator":["Channel partner rebate & MDF calculator",{"margin":"grossMargin"},["wholesale-linesheet-distributor-margin-msrp-calculator","wholesale-net-terms-factoring-calculator","agency-client-profit-calculator"],"starter"],"saas-usage-commit-overage-breakage-margin-calculator":["SaaS usage commit & overage calculator",{"fee_pct":"paymentFeeRate"},["saas-onboarding-implementation-payback-calculator","failed-payment-recovery-dunning-calculator","retention-ltv-payback-calculator"],"starter"],"direct-mail-catalog-postcard-drop-roi-calculator":["Direct-mail catalog ROI calculator",{"aov":"aov","margin":"productMargin","fee_pct":"paymentFeeRate"},["billboard-ooh-campaign-roi-calculator","pop-up-shop-trade-show-booth-roi-calculator","roas-breakeven-calculator"],"checklist"],"third-party-delivery-commission-menu-markup-profit-calculator":["Third-party delivery commission calculator",{"food_cost":"foodCostPct"},["restaurant-prime-cost-seat-turn-break-even-covers-calculator","free-shipping-threshold-calculator","payment-fee-chargeback-calculator"],"starter"],"franchise-royalty-ad-fund-franchisee-payback-calculator":["Franchise royalty & payback calculator",{"aov":"avgTicket","cogs_pct":"cogsPct","fee_pct":"cardFeePct","rent_mo":"rentMonthly","days_open":"openDays"},["restaurant-prime-cost-seat-turn-break-even-covers-calculator","payment-fee-chargeback-calculator","hair-salon-barbershop-cost-margin-calculator"],"starter"],"billboard-ooh-campaign-roi-calculator":["Billboard & OOH campaign ROI calculator",{"aov":"avgOrder","margin":"marginPct"},["direct-mail-catalog-postcard-drop-roi-calculator","pop-up-shop-trade-show-booth-roi-calculator","podcast-youtube-sponsorship-cpm-brand-deal-calculator"],"starter"],"gift-card-breakage-redemption-liability-calculator":["Gift card breakage calculator",{"margin":"marginPct","fee_pct":"payFeePct"},["loyalty-points-liability-breakage-redemption-margin-calculator","payment-fee-chargeback-calculator","discount-bundle-ltv-calculator"],"retentionOS"],"saas-onboarding-implementation-payback-calculator":["SaaS onboarding payback calculator",{"margin":"marginPct","loaded_cost_hr":"hourCost"},["b2b-sdr-outbound-economics-quota-capacity-calculator","retention-ltv-payback-calculator","saas-usage-commit-overage-breakage-margin-calculator"],"retentionOS"],"field-service-contract-rate-utilization-truck-roll-calculator":["Field service contract rate calculator",{"labor_rate":"ratePerHour","loaded_cost_hr":"techCostHour","overhead_mo":"overheadMonth","days_open":"daysMonth"},["auto-repair-shop-labor-rate-hours-sold-parts-margin-calculator","commercial-cleaning-contract-pricing-production-rate-margin-calculator","staffing-agency-bill-rate-pay-rate-burden-gross-margin-calculator"],"starter"],"trucking-cost-per-mile-deadhead-break-even-rate-calculator":["Trucking cost per mile calculator",{},["field-service-contract-rate-utilization-truck-roll-calculator","auto-repair-shop-labor-rate-hours-sold-parts-margin-calculator","vending-machine-route-product-cost-commission-margin-calculator"],"starter"],"commercial-cleaning-contract-pricing-production-rate-margin-calculator":["Commercial cleaning contract calculator",{"pay_rate":"wage","payroll_load_pct":"burdenPct","overhead_mo":"overhead"},["field-service-contract-rate-utilization-truck-roll-calculator","staffing-agency-bill-rate-pay-rate-burden-gross-margin-calculator","auto-repair-shop-labor-rate-hours-sold-parts-margin-calculator"],"starter"],"hair-salon-barbershop-cost-margin-calculator":["Hair salon & barbershop cost calculator",{"fee_pct":"cardFeePct","rent_mo":"rent","days_open":"daysOpen","avg_ticket":"haircutRate"},["day-spa-massage-studio-cost-margin-calculator","pet-grooming-boarding-salon-cost-margin-calculator","tutoring-learning-center-cost-margin-calculator"],"starter"],"tutoring-learning-center-cost-margin-calculator":["Tutoring center cost calculator",{"fee_pct":"cardFeePct","rent_mo":"rent","days_open":"daysOpen","avg_ticket":"sessionRate"},["day-spa-massage-studio-cost-margin-calculator","hair-salon-barbershop-cost-margin-calculator","pet-grooming-boarding-salon-cost-margin-calculator"],"starter"],"day-spa-massage-studio-cost-margin-calculator":["Day spa & massage studio calculator",{"fee_pct":"cardFeePct","rent_mo":"rent","days_open":"daysOpen","avg_ticket":"massageRate"},["hair-salon-barbershop-cost-margin-calculator","pet-grooming-boarding-salon-cost-margin-calculator","gym-fitness-studio-membership-churn-ltv-break-even-calculator"],"starter"],"pet-grooming-boarding-salon-cost-margin-calculator":["Pet grooming & boarding calculator",{"fee_pct":"cardFeePct","rent_mo":"rent","days_open":"daysOpen","avg_ticket":"groomTicket"},["day-spa-massage-studio-cost-margin-calculator","hair-salon-barbershop-cost-margin-calculator","tutoring-learning-center-cost-margin-calculator"],"starter"],"car-wash-tunnel-unlimited-club-cost-margin-calculator":["Car wash tunnel & club calculator",{"fee_pct":"cardFeePct","rent_mo":"rent","days_open":"daysOpen","avg_ticket":"ticket"},["laundromat-utility-cost-per-cycle-rent-margin-calculator","vending-machine-route-product-cost-commission-margin-calculator","self-storage-facility-occupancy-concessions-noi-calculator"],"starter"],"vending-machine-route-product-cost-commission-margin-calculator":["Vending machine route calculator",{"fee_pct":"cashlessFeePct","rent_mo":"routeRent","days_open":"daysOpen"},["laundromat-utility-cost-per-cycle-rent-margin-calculator","car-wash-tunnel-unlimited-club-cost-margin-calculator","self-storage-facility-occupancy-concessions-noi-calculator"],"starter"],"laundromat-utility-cost-per-cycle-rent-margin-calculator":["Laundromat cost per cycle calculator",{"fee_pct":"cardFeePct","rent_mo":"rent","days_open":"daysOpen"},["car-wash-tunnel-unlimited-club-cost-margin-calculator","vending-machine-route-product-cost-commission-margin-calculator","self-storage-facility-occupancy-concessions-noi-calculator"],"starter"],"independent-pharmacy-reimbursement-dir-fee-front-end-margin-calculator":["Pharmacy reimbursement & margin calculator",{"margin":"frontEndMarginPct","days_open":"daysOpen","overhead_mo":"overhead"},["restaurant-prime-cost-seat-turn-break-even-covers-calculator","retail-slotting-fee-shelf-velocity-payback-calculator","payment-fee-chargeback-calculator"],"starter"],"print-shop-price-per-thousand-spoilage-press-rate-margin-calculator":["Print shop price-per-1,000 calculator",{"commission_pct":"commissionPct","sales_marketing_mo":"salesMarketing","overhead_mo":"overhead"},["packaging-dim-weight-freight-cube-calculator","direct-mail-catalog-postcard-drop-roi-calculator","payment-fee-chargeback-calculator","solar-installer-price-per-watt-cost-per-watt-margin-calculator"],"starter"],"solar-installer-price-per-watt-cost-per-watt-margin-calculator":["Solar installer price-per-watt calculator",{"commission_pct":"commissionPct","sales_marketing_mo":"salesMarketing","overhead_mo":"overhead"},["auto-repair-shop-labor-rate-hours-sold-parts-margin-calculator","field-service-contract-rate-utilization-truck-roll-calculator","print-shop-price-per-thousand-spoilage-press-rate-margin-calculator"],"starter"],"staffing-agency-bill-rate-pay-rate-burden-gross-margin-calculator":["Staffing agency bill-rate calculator",{"utilization_pct":"deploymentPct","labor_rate":"billRate","pay_rate":"payRate","payroll_load_pct":"burdenPct","overhead_mo":"overhead"},["law-firm-utilization-realization-profit-per-partner-calculator","field-service-contract-rate-utilization-truck-roll-calculator","agency-client-profit-calculator"],"reportKit"],"law-firm-utilization-realization-profit-per-partner-calculator":["Law firm utilization & profit calculator",{"utilization_pct":"utilizationPct","labor_rate":"standardRate","overhead_mo":"overhead"},["staffing-agency-bill-rate-pay-rate-burden-gross-margin-calculator","dental-chair-utilization-no-show-ppo-write-off-calculator","auto-repair-shop-labor-rate-hours-sold-parts-margin-calculator"],"starter"],"gym-fitness-studio-membership-churn-ltv-break-even-calculator":["Gym & fitness studio membership calculator",{"fee_pct":"cardFeePct","churn_mo":"churnPct","rent_mo":"facilityPerMonth","payroll_load_pct":"payrollLoadPct"},["retention-ltv-payback-calculator","self-storage-facility-occupancy-concessions-noi-calculator","hair-salon-barbershop-cost-margin-calculator"],"starter"],"self-storage-facility-occupancy-concessions-noi-calculator":["Self-storage occupancy & NOI calculator",{"fee_pct":"cardFeePct","occupancy_pct":"occupiedPct","payroll_load_pct":"payrollLoadPct"},["gym-fitness-studio-membership-churn-ltv-break-even-calculator","hotel-ota-channel-mix-revpar-break-even-occupancy-calculator","car-wash-tunnel-unlimited-club-cost-margin-calculator"],"starter"],"auto-repair-shop-labor-rate-hours-sold-parts-margin-calculator":["Auto repair shop labor-rate calculator",{"utilization_pct":"hoursSoldPct","labor_rate":"postedRate","pay_rate":"techPayPerHour","payroll_load_pct":"techLoadPct","rent_mo":"rentPerMonth","days_open":"daysPerMonth"},["dental-chair-utilization-no-show-ppo-write-off-calculator","field-service-contract-rate-utilization-truck-roll-calculator","hair-salon-barbershop-cost-margin-calculator"],"starter"],"dental-chair-utilization-no-show-ppo-write-off-calculator":["Dental chair utilization calculator",{"utilization_pct":"bookedPct","rent_mo":"spacePerMonth","days_open":"daysPerMonth"},["auto-repair-shop-labor-rate-hours-sold-parts-margin-calculator","law-firm-utilization-realization-profit-per-partner-calculator","hair-salon-barbershop-cost-margin-calculator"],"starter"],"restaurant-prime-cost-seat-turn-break-even-covers-calculator":["Restaurant prime-cost & seat-turn calculator",{"fee_pct":"cardFeePct","food_cost":"foodCostPct","rent_mo":"rentMonthly","days_open":"daysMonth","avg_ticket":"avgCheck"},["third-party-delivery-commission-menu-markup-profit-calculator","franchise-royalty-ad-fund-franchisee-payback-calculator","payment-fee-chargeback-calculator"],"starter"],"hotel-ota-channel-mix-revpar-break-even-occupancy-calculator":["Hotel OTA channel-mix & RevPAR calculator",{"occupancy_pct":"occupancyPct"},["self-storage-facility-occupancy-concessions-noi-calculator","restaurant-prime-cost-seat-turn-break-even-covers-calculator","car-wash-tunnel-unlimited-club-cost-margin-calculator"],"starter"],"retail-slotting-fee-shelf-velocity-payback-calculator":["Retail slotting-fee & shelf-velocity calculator",{"cogs_unit":"cogs"},["wholesale-linesheet-distributor-margin-msrp-calculator","wholesale-net-terms-factoring-calculator","pop-up-shop-trade-show-booth-roi-calculator"],"checklist"]};
  // Wave 5: 6 calculators with no value-carry neighbour — slug -> [1-2 relevant next calculators], plain links only
  var NEXT_TOOL = {"trucking-cost-per-mile-deadhead-break-even-rate-calculator":["field-service-contract-rate-utilization-truck-roll-calculator"],"ad-utm-naming-builder":["attribution-discrepancy-checker","landing-page-cro-checker"],"competitor-ad-gap-calculator":["creative-hook-thumbstop-analyzer","creative-win-rate-hit-rate-planner"],"subscription-runway-calculator":["roas-breakeven-calculator","ad-account-audit"],"channel-partner-rebate-mdf-co-op-fund-roi-calculator":["wholesale-linesheet-distributor-margin-msrp-calculator","wholesale-net-terms-factoring-calculator"],"saas-usage-commit-overage-breakage-margin-calculator":["saas-onboarding-implementation-payback-calculator","retention-ltv-payback-calculator"]};
  var VERSION = "2027-01-02.34";

  // ------------------------------------------------------------------ boot
  function boot() {
    ADAPTER = detectAdapter();
    if (ADAPTER) {
      root = ADAPTER.root;
      out = ADAPTER.out;
      if (ADAPTER.panel) for (var ak in ADAPTER.panel) PANEL_TEXT[ak] = ADAPTER.panel[ak];
    } else {
      root = document.getElementById("calculator");
      if (!root) return;
      out = root.querySelector(".calc-out");
      if (!out) return;
    }
    fields = collectFields();
    if (!fields.length) return;
    if (!statNodes().length) return;                // not a live calculator
    buildPanel();
    renderList();
    abReadPick();
    buildAbSources();
    renderAbHist();
    buildGoalOptions();
    goalSig = statsSignature();
    for (var i = 0; i < fields.length; i++) {
      fields[i].addEventListener("input", scheduleSave);
      fields[i].addEventListener("change", scheduleSave);
      fields[i].addEventListener("input", clearPresetMarks);   // Wave 17: a manual edit clears the preset highlight (is-on)
      fields[i].addEventListener("change", clearPresetMarks);   // Wave 17: and so does picking another option or leaving the field
      fields[i].addEventListener("change", abMidFollowScreen);   // Wave 16: Save midpoint follows the numbers on screen when B = Now
    }
    if (ADAPTER && ADAPTER.extraEl) {
      var exEl = ADAPTER.extraEl();
      if (exEl) { exEl.addEventListener("input", scheduleSave); exEl.addEventListener("change", scheduleSave); exEl.addEventListener("change", abMidFollowScreen); }
    }
    if (ADAPTER && ADAPTER.observe) ADAPTER.observe(function () { if (!busy) refreshGoalOptions(); });
    hydrate();
    renderCarry();
    abAutoRestore();   // Wave 12: a comparison left open comes back with the numbers it was run on
    abMidFollowScreen();   // Wave 16: Save midpoint follows the numbers on screen when B = Now
    scrollToSavedHash();   // Wave 24: a #tk-saved / #tk-ab-hist arrival (hub tile badge) scrolls that saved area into view

    window.__madaeToolkit = {
      version: VERSION, slug: SLUG, adapter: ADAPTER ? ADAPTER.kind : null,
      fields: function () { return fields.map(function (el) { return el.id; }); },
      getState: getState, applyState: applyState, capture: capture, extra: readExtra,
      scenarios: loadList, shareUrl: function (v, n) { return buildShareUrl(v || getState(), n); },
      compare: runCompare, goal: runGoal, carry: function () { return carryInfo; },
      printMode: function () { return printMode; }, multi: function () { return lastSCN; },
      exportJSON: function () { return exportPayload(); },
      importJSON: function (t) { return importText(String(t == null ? "" : t)); },
      undo: function () { var t = undoTop(); return t ? t.label : null; },
      undoDepth: function () { return undoStack.length; },
      undoNow: onUndo,
      matrixCsv: function () { return matrixCsv(); },
      scenarioSummary: function () { return scenarioSummaryText(); },
      abVs: function () { return lastAB ? abVsText(lastAB) : ""; },
      abSummary: function () { return lastAB ? abSummary(lastAB) : ""; },
      abCsv: function () { return lastAB ? abCsv(lastAB) : ""; },
      abHist: function () { return loadAbHist(); },
      abHistMax: AB_HIST_MAX,
      abPick: function () { return { a: abAPick, b: abBPick }; },
      abOpen: function () { return abOpen; },
      abNote: function () { return lastAB ? abNoteFor(lastAB) : ""; },
      swapAB: onAbSwap,
      abHistQuery: function () { return abHistQuery; },
      abHistNoted: function () { return abHistNoted; },
      abHistNotesAsk: function () { return abNotesAsk; },   // Wave 32: the inline Clear notes confirmation is open
      abTableNote: function () { var el = $("tk-ab-tnote"); return el ? el.textContent : ""; },
      saveMidpoint: onSaveMidpoint,
      savePresetScenario: onSavePresetScn,
      saveComparison: onSaveCompare,
      copyAllComparisons: onCopyAllComparisons,
      exportComparisonsCsv: onExportComparisonsCsv,
      exportComparisonsJson: onExportComparisonsJson,
      comparisonsJson: function () { return compExportPayload(); },
      importComparisonsJson: function (t) { return importComparisonsText(String(t == null ? "" : t)); },
      selectedComparisons: function () { return abSelItems(); },
      exportSelectedComparisons: onExportSelectedComps,
      deleteSelectedComparisons: onDeleteSelectedYes,
      saveNowScenario: onSaveNowScn,
      selectedScenarios: function () { return scenSelItems(); },
      exportSelectedScenarios: onExportSelectedScns,
      deleteSelectedScenarios: scenDeleteSelected,
      savePairScenarios: onSavePairScns,
      includePref: loadIncPref
    };
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  window.addEventListener("hashchange", function () { scrollToSavedHash(false); });   // Wave 24: hub badge deep-link while on the page
})();
