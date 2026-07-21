// ---------------------------------------------
// Mobile nav toggle
// ---------------------------------------------
const navToggle = document.getElementById("navToggle");
const navMobile = document.getElementById("navMobile");

navToggle.addEventListener("click", () => {
  navMobile.classList.toggle("open");
});

navMobile.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navMobile.classList.remove("open"));
});

// ---------------------------------------------
// Typewriter — SQL query resolving into the hero
// ---------------------------------------------
const query = "SELECT insight FROM data WHERE noise = false;";
const typewriterEl = document.getElementById("typewriter");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (typewriterEl) {
  if (prefersReducedMotion) {
    typewriterEl.textContent = query;
  } else {
    let i = 0;
    const type = () => {
      if (i <= query.length) {
        typewriterEl.textContent = query.slice(0, i);
        i++;
        setTimeout(type, 34);
      }
    };
    setTimeout(type, 400);
  }
}

// ---------------------------------------------
// Scroll reveal
// ---------------------------------------------
const revealTargets = document.querySelectorAll(".section, .hero");

if (prefersReducedMotion) {
  revealTargets.forEach((el) => el.classList.add("visible"));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealTargets.forEach((el) => observer.observe(el));
}
