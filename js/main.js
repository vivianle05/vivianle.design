// Small enhancements. The site works fine without JavaScript.

// Turn on scroll fade-ins only once this script is actually running,
// so content is never hidden if the script fails to load.
document.documentElement.classList.add("js");

// Mobile menu
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");
if (toggle && links) {
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Close" : "Menu";
  });
}

// Header border once the page scrolls
const header = document.querySelector(".site-header");
if (header) {
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

// Current year in the footer
document.querySelectorAll("[data-year]").forEach((el) => {
  el.textContent = new Date().getFullYear();
});

// Fade elements in as they scroll into view
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -10% 0px" }
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
}

// Case study: highlight the section you're reading in the side menu
const tocLinks = document.querySelectorAll(".toc a");
if (tocLinks.length && "IntersectionObserver" in window) {
  const byId = new Map([...tocLinks].map((a) => [a.getAttribute("href").slice(1), a]));
  const select = (link) => tocLinks.forEach((a) => a.classList.toggle("is-active", a === link));
  let current = null; // link for the section on screen
  let jumping = 0; // timer id while a clicked link is scrolling the page, otherwise 0

  // After a click, go straight to that link and ignore the sections passed on the way
  const waitForStop = () => {
    clearTimeout(jumping);
    jumping = setTimeout(() => { jumping = 0; }, 200);
  };
  tocLinks.forEach((a) => a.addEventListener("click", () => { select(a); waitForStop(); }));
  window.addEventListener("scroll", () => { if (jumping) waitForStop(); }, { passive: true });

  // If the reader scrolls by hand mid-jump, follow them again
  ["wheel", "touchmove"].forEach((type) =>
    window.addEventListener(type, () => {
      if (!jumping) return;
      clearTimeout(jumping);
      jumping = 0;
      if (current) select(current);
    }, { passive: true })
  );

  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        current = byId.get(entry.target.id);
        if (!jumping) select(current);
      });
    },
    { rootMargin: "-30% 0px -60% 0px" }
  );
  byId.forEach((_, id) => {
    const section = document.getElementById(id);
    if (section) spy.observe(section);
  });
}
