/*
 * Save a mockup's answers into answers.json next to it (Mr. Lee's request, 2026-12-04).
 *
 * In the mockup:
 *   <script src="/_kit/answers.js"></script>
 *   MockupAnswers.init({
 *     mockup: "MG5 Extending redesign",          // a name for the file
 *     collect: () => ({ ... }),                   // read every choice and note on the page
 *     apply: (answers) => { ... },                // put saved answers back on the page
 *     summary: () => "1A, 2B ...",                // optional one-line text for the bar
 *   });
 *
 * Every change saves itself (after a short pause). A copy is also kept in the
 * browser, so nothing is lost if the page is opened without the server.
 */
(function () {
  const served = location.protocol.startsWith("http");
  const target = location.pathname.replace(/[^/]*$/, "") + "answers.json";
  const key = "mockup-answers:" + location.pathname;
  let opts, timer, statusEl;

  function bar() {
    statusEl = document.getElementById("saveStatus");
    if (statusEl) return;
    const host = document.getElementById("answers") || document.body;
    statusEl = document.createElement("span");
    statusEl.id = "saveStatus";
    statusEl.style.cssText = "font-size:13px;white-space:nowrap;color:#86efac";
    host.appendChild(statusEl);
  }
  const show = (t, bad) => { if (statusEl) { statusEl.textContent = t; statusEl.style.color = bad ? "#fca5a5" : "#86efac"; } };

  async function save() {
    const answers = opts.collect();
    const data = { mockup: opts.mockup, page: location.pathname, answers, summary: opts.summary ? opts.summary() : undefined };
    try { localStorage.setItem(key, JSON.stringify(data)); } catch (e) { /* private mode */ }
    if (!served) { show("Kept in this browser only. Open the localhost link to save to the file.", true); return; }
    try {
      const r = await fetch(target, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!r.ok) throw new Error(await r.text());
      show("✓ Saved to answers.json " + new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }));
    } catch (e) {
      show("Not saved: " + e.message + " (is the mockup server running?)", true);
    }
  }

  async function load() {
    let data = null;
    if (served) { try { const r = await fetch(target, { cache: "no-store" }); if (r.ok) data = await r.json(); } catch (e) { /* none yet */ } }
    if (!data) { try { data = JSON.parse(localStorage.getItem(key) || "null"); } catch (e) { data = null; } }
    if (data && data.answers) { opts.apply(data.answers); show("Your saved answers are loaded" + (data.savedAt ? " (" + new Date(data.savedAt).toLocaleString() + ")" : "") + "."); }
    else show(served ? "Answers save automatically to answers.json." : "Open the localhost link to save to the file.", !served);
  }

  window.MockupAnswers = {
    init(o) {
      opts = o; bar(); load();
      const later = () => { clearTimeout(timer); show("Saving…"); timer = setTimeout(save, 700); };
      document.addEventListener("input", (e) => { if (!e.target.closest || !e.target.closest("[data-nosave]")) later(); });
      document.addEventListener("change", (e) => { if (!e.target.closest || !e.target.closest("[data-nosave]")) later(); });
    },
    save,
  };
})();
