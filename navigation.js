(() => {
  const pages = new Set(["home", "directory", "guide", "steps", "markings", "game", "faq"]);
  const sections = [...document.querySelectorAll("[data-page]")];
  const links = [...document.querySelectorAll("#navigation a[href^='#']")];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let currentPage = null;

  window.animateSiteIn = element => {
    if (reducedMotion.matches || !element.animate) return;
    element.getAnimations().forEach(animation => animation.cancel());
    element.animate(
      [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "translateY(0)" }],
      { duration: 280, easing: "cubic-bezier(.2,.7,.2,1)" }
    );
  };

  function pageFromHash() {
    const page = location.hash.slice(1);
    return pages.has(page) ? page : "home";
  }

  function showPage(page, replay = false) {
    if (currentPage === page && !replay) return;
    currentPage = page;
    sections.forEach(section => {
      section.hidden = section.dataset.page !== page;
      if (!section.hidden) window.animateSiteIn(section);
    });
    links.forEach(link => {
      if (link.hash === "#" + page) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    document.body.classList.add("multi-page");
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  window.openSitePage = (page, focusSelector) => {
    if (!pages.has(page)) return;
    if (location.hash !== "#" + page) location.hash = page;
    showPage(page, true);
    if (focusSelector) document.querySelector(focusSelector)?.focus();
  };

  document.addEventListener("click", event => {
    const link = event.target.closest("a[href^='#']");
    if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const page = link.hash.slice(1);
    if (page === "top") {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "instant" : "smooth" });
    } else if (pages.has(page)) {
      event.preventDefault();
      window.openSitePage(page);
    }
  });
  window.addEventListener("hashchange", () => showPage(pageFromHash()));
  showPage(pageFromHash());
})();

