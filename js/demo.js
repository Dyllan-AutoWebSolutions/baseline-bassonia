/* ═══════════════════════════════════════════════════════════════
   DEMO ONLY: switch the heartbeat line between red and colour.
   Remove before launch (see README, "Before launch").
   Share a version directly: index.html?line=colour or ?line=red
═══════════════════════════════════════════════════════════════ */

(function () {
  "use strict";

  const root = document.documentElement;
  const asked = new URLSearchParams(location.search).get("line");

  function read() {
    try { return localStorage.getItem("demo-line"); } catch (e) { return null; }
  }
  function save(value) {
    try { localStorage.setItem("demo-line", value); } catch (e) { /* private mode */ }
  }

  const start = asked === "red" || asked === "colour" ? asked : read();
  root.dataset.line = start === "colour" ? "colour" : "red";
  if (asked) save(root.dataset.line);

  document.addEventListener("DOMContentLoaded", function () {
    const bar = document.createElement("div");
    bar.className = "demo";
    bar.setAttribute("role", "group");
    bar.setAttribute("aria-label", "Demo: heartbeat line colour");
    bar.innerHTML =
      '<span>Heartbeat line</span>' +
      '<button type="button" data-line-set="red">Red</button>' +
      '<button type="button" data-line-set="colour">Colour</button>';
    document.body.appendChild(bar);

    const buttons = bar.querySelectorAll("button");
    function show() {
      buttons.forEach(function (b) {
        b.setAttribute("aria-pressed", String(b.dataset.lineSet === root.dataset.line));
      });
    }
    bar.addEventListener("click", function (e) {
      const button = e.target.closest("button");
      if (!button) return;
      root.dataset.line = button.dataset.lineSet;
      save(root.dataset.line);
      show();
    });
    show();
  });
})();
