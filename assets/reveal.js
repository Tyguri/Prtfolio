(() => {
  const page = document.body;
  if (!page || page.classList.contains("page-animation") || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const targets = new Set(document.querySelectorAll(
    ".page > .intro > *, .page > .two-column > *, .page > section:not(.intro):not(.two-column):not(.commission-panel):not(.destination-grid), .page > .destination-grid > *, .page > section > .card-grid > *, .page > section.commission-panel .commission-layout > *, .page .tool-grid > .tool-card, .page.edits-future-page > *"
  ));
  if (!targets.size) return;

  targets.forEach((target) => target.setAttribute("data-motion", ""));
  page.classList.add("motion-enabled");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });

  targets.forEach((target) => observer.observe(target));
})();
