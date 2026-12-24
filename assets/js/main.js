(function () {
  "use strict";
  const body = document.body;
  const nav = document.querySelector("#navmenu");
  const toggle = document.querySelector(".mobile-nav-toggle");
  const top = document.querySelector("#scroll-top");
  body.classList.add("axd-js");

  function setMenu(open, restoreFocus = false) {
    if (!toggle || !nav) return;
    body.classList.toggle("mobile-nav-active", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    const icon = toggle.querySelector("i");
    if (icon) {
      icon.classList.toggle("bi-list", !open);
      icon.classList.toggle("bi-x", open);
    }
    if (restoreFocus) toggle.focus();
  }

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = !body.classList.contains("mobile-nav-active");
      setMenu(open);
      if (open) nav.querySelector("a")?.focus();
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && body.classList.contains("mobile-nav-active")) setMenu(false, true);
    });
    document.addEventListener("click", event => {
      if (body.classList.contains("mobile-nav-active") && !nav.contains(event.target)) setMenu(false);
    });
    const desktop = window.matchMedia("(min-width: 1200px)");
    desktop.addEventListener("change", event => { if (event.matches) setMenu(false); });
    const topic = new URLSearchParams(window.location.search).get("topic");
    nav.querySelectorAll('a[href*="?topic="]').forEach(link => {
      if (topic && new URL(link.href).searchParams.get("topic") === topic) link.setAttribute("aria-current", "page");
    });
  }

  function updateScroll() {
    if (top) top.classList.toggle("active", window.scrollY > 160);
    body.classList.toggle("scrolled", window.scrollY > 30);
  }
  window.addEventListener("scroll", updateScroll, { passive: true });
  updateScroll();
  if (top) top.addEventListener("click", event => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });
})();
