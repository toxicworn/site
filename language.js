/* Shared by the documentation and standalone pages. */
(() => {
  "use strict";
  const key = "cortex-docs:language";
  const requested = new URLSearchParams(location.search).get("lang");
  const supported = value => value === "ru" || value === "en";
  let saved;
  try {
    saved = localStorage.getItem(key);
  } catch {
    // The URL also carries explicit choices when storage is disabled.
  }
  const browser = navigator.language || navigator.languages?.[0] || "en";
  const language = supported(requested) ? requested : supported(saved) ? saved :
    (/^ru(?:-|$)/i.test(browser) ? "ru" : "en");
  document.documentElement.lang = language;

  if (language === "en") {
    document.querySelectorAll("[data-en]").forEach(node => {
      node.textContent = node.dataset.en;
    });
    document.querySelectorAll("[data-en-aria]").forEach(node => {
      node.setAttribute("aria-label", node.dataset.enAria);
    });
    const schema = document.querySelector('script[type="application/ld+json"]');
    if (schema) {
      const list = JSON.parse(schema.textContent);
      const labels = document.querySelectorAll(".breadcrumbs li");
      list.itemListElement.forEach((entry, i) => {
        entry.name = labels[i].textContent.trim();
      });
      schema.textContent = JSON.stringify(list);
    }
  }

  if (supported(requested)) {
    document.querySelectorAll('a[href^="index.html"], a[href^="thanks.html"]').forEach(link => {
      const url = new URL(link.href);
      url.searchParams.set("lang", language);
      link.href = url.href;
    });
  }

  const toggle = document.querySelector(".switch-lang");
  const next = language === "en" ? "ru" : "en";
  toggle.lang = next;
  toggle.textContent = next.toUpperCase();
  toggle.setAttribute("aria-label", next === "ru" ? "Русский" : "English");
  toggle.addEventListener("click", () => {
    const url = new URL(location.href);
    url.searchParams.set("lang", next);
    try {
      localStorage.setItem(key, next);
    } catch {
      // Navigation still works with the language parameter alone.
    }
    location.assign(url.href);
  });
})();
