// Carousel: arrow buttons, counter, and arrow keys
document.querySelectorAll(".carousel").forEach((carousel) => {
  const track = carousel.querySelector(".carousel-track");
  const slides = [...track.children];
  const prev = carousel.querySelector("[data-prev]");
  const next = carousel.querySelector("[data-next]");
  const count = carousel.querySelector(".carousel-count");
  const current = () => Math.round(track.scrollLeft / track.clientWidth);
  const go = (i) => track.scrollTo({ left: Math.max(0, Math.min(slides.length - 1, i)) * track.clientWidth });
  const update = () => {
    const i = current();
    if (count) count.textContent = `${i + 1} / ${slides.length}`;
    prev.disabled = i === 0;
    next.disabled = i === slides.length - 1;
    slides.forEach((s, n) => s.setAttribute("aria-hidden", String(n !== i)));
  };
  prev.addEventListener("click", () => go(current() - 1));
  next.addEventListener("click", () => go(current() + 1));
  track.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); go(current() - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); go(current() + 1); }
  });
  track.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
  update();
});

// Scroll story: change the image as the pinned section scrolls past
document.querySelectorAll(".scrolly").forEach((section) => {
  const frames = [...section.querySelectorAll(".scrolly-stage > *")];
  const notes = [...section.querySelectorAll("[data-note]")];
  const dots = [...section.querySelectorAll(".scrolly-dots li")];
  const live = section.querySelector(".scrolly-note");
  let shown = -1;
  const update = () => {
    const rect = section.getBoundingClientRect();
    const travel = rect.height - window.innerHeight;
    const progress = travel > 0 ? Math.min(Math.max(-rect.top / travel, 0), 0.9999) : 0;
    const i = Math.floor(progress * frames.length);
    if (i === shown) return;
    shown = i;
    frames.forEach((f, n) => f.classList.toggle("is-active", n === i));
    dots.forEach((d, n) => d.classList.toggle("is-active", n === i));
    if (live && notes[i]) live.textContent = notes[i].dataset.note;
  };
  window.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
  window.addEventListener("resize", update);
  update();
});
