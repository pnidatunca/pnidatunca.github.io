// Light that follows the pointer (mouse and trackpad only)
const spotlight = document.querySelector(".spotlight");

if (spotlight && window.matchMedia("(pointer: fine)").matches) {
  let frame = null;
  let x = 0;
  let y = 0;

  window.addEventListener(
    "pointermove",
    (event) => {
      x = event.clientX;
      y = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        spotlight.style.setProperty("--x", `${x}px`);
        spotlight.style.setProperty("--y", `${y}px`);
        frame = null;
      });
    },
    { passive: true }
  );
}

// Highlights the menu item of the section being read
const navLinks = [...document.querySelectorAll(".nav a[data-section]")];
const sections = navLinks.map((link) => document.getElementById(link.dataset.section));

function updateActiveLink() {
  const threshold = window.innerHeight * 0.35;
  let current = sections[0];

  for (const section of sections) {
    if (section.getBoundingClientRect().top <= threshold) current = section;
  }

  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  if (atBottom) current = sections[sections.length - 1];

  for (const link of navLinks) {
    const active = link.dataset.section === current.id;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  }
}

let scrollFrame = null;
window.addEventListener(
  "scroll",
  () => {
    if (scrollFrame) return;
    scrollFrame = requestAnimationFrame(() => {
      updateActiveLink();
      scrollFrame = null;
    });
  },
  { passive: true }
);
window.addEventListener("resize", updateActiveLink);
updateActiveLink();
