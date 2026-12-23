/* ═══════════════════════════════════════════════════════════════
   BASELINE FAMILY CHURCH BASSONIA: main script
   AutoWeb Solutions · 2026
═══════════════════════════════════════════════════════════════ */

(function () {
  "use strict";

  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ── Phone menu ────────────────────────────────────────────── */
  const burger = document.getElementById("burger");
  const menu = document.getElementById("menu");

  function setMenu(open) {
    menu.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
  }

  if (burger && menu) {
    burger.addEventListener("click", function () {
      setMenu(!menu.classList.contains("is-open"));
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("is-open")) {
        setMenu(false);
        burger.focus();
      }
    });
    window.matchMedia("(min-width: 1061px)").addEventListener("change", function () {
      setMenu(false);
    });
  }

  /* ── Scroll reveals ────────────────────────────────────────── */
  const reveals = document.querySelectorAll("[data-reveal], .mline");

  function reveal(el) {
    if (el.classList.contains("is-in")) return;
    el.classList.add("is-in");
    /* Once it has arrived, hand the element back to its own hover styles */
    setTimeout(function () { el.removeAttribute("data-reveal"); }, 2400);
  }

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        reveal(entry.target);
        io.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.05 });
    reveals.forEach(function (el) { io.observe(el); });

    /* The last blocks on a page can never pass the 12% line */
    window.addEventListener("scroll", function () {
      const left = document.documentElement.scrollHeight - window.scrollY - window.innerHeight;
      if (left > 40) return;
      reveals.forEach(function (el) {
        if (el.getBoundingClientRect().top < window.innerHeight) reveal(el);
      });
    }, { passive: true });
  } else {
    reveals.forEach(reveal);
  }

  /* ── Ministry cards: the next one slides over the last ─────── */
  const stack = document.querySelector("[data-stack]");

  if (stack) {
    const cards = Array.from(stack.querySelectorAll(".mcard"));
    const header = document.querySelector(".header");
    const ruler = document.createElement("div");
    ruler.style.cssText = "position:fixed;top:0;height:100lvh;visibility:hidden;pointer-events:none";
    document.body.appendChild(ruler);
    let queued = false;

    /* A card taller than the screen scrolls to its end before it waits */
    function measure() {
      const step = parseFloat(getComputedStyle(stack).getPropertyValue("--step")) || 0;
      const screen = ruler.offsetHeight || window.innerHeight;
      cards.forEach(function (card, i) {
        const rest = header.offsetHeight + i * step;
        card.style.setProperty("--pin", Math.min(rest, screen - card.offsetHeight) + "px");
      });
      paint();
    }

    function paint() {
      queued = false;
      if (calm.matches) return;
      const boxes = cards.map(function (card) { return card.getBoundingClientRect(); });
      let depth = 0;
      for (let i = cards.length - 1; i >= 0; i--) {
        let covered = 0;
        if (i < cards.length - 1) {
          covered = (boxes[i].bottom - boxes[i + 1].top) / Math.min(boxes[i].height, window.innerHeight);
          covered = Math.max(0, Math.min(1, covered));
        }
        depth += covered;
        cards[i].style.setProperty("--shrink", (1 - depth * 0.025).toFixed(4));
        cards[i].style.setProperty("--shade", (covered * 0.5).toFixed(3));
        cards[i].dataset.covered = covered > 0.5 ? "yes" : "no";
      }
    }

    function queue() {
      if (queued) return;
      queued = true;
      requestAnimationFrame(paint);
    }

    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", measure);
    calm.addEventListener("change", measure);
    if ("ResizeObserver" in window) {
      const ro = new ResizeObserver(measure);
      cards.forEach(function (card) { ro.observe(card); });
    }
    measure();

    /* Tabbing into a card that is covered brings it back on top */
    stack.addEventListener("focusin", function (e) {
      const card = e.target.closest(".mcard");
      if (card && card.dataset.covered === "yes" && e.target.matches(":focus-visible")) {
        card.previousElementSibling.scrollIntoView();
      }
    });
  }

  /* ── Sermons: play on the page, load YouTube only on click ─── */
  document.querySelectorAll("[data-video]").forEach(function (link) {
    link.addEventListener("click", function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      const screen = link.querySelector(".sermon__screen");
      if (!screen || screen.querySelector("iframe")) return;
      e.preventDefault();
      const player = document.createElement("iframe");
      player.src = "https://www.youtube-nocookie.com/embed/" + link.dataset.video + "?autoplay=1&rel=0";
      player.title = link.dataset.title;
      player.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      player.allowFullscreen = true;
      player.referrerPolicy = "strict-origin-when-cross-origin";
      screen.appendChild(player);
    });
  });

  /* ── Forms: not connected yet (see README, "Before launch") ── */
  document.querySelectorAll("form[data-demo]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      form.querySelector(".form__status").textContent =
        "This is a demo, so nothing was sent. The form will work once the church confirms where messages must go.";
    });
  });
})();
