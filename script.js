const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
const theme = $(".theme-toggle");
function applyTheme(value) {
  document.body.dataset.theme = value;
  theme.textContent = value === "dark" ? "Light" : "Dark";
  theme.setAttribute(
    "aria-label",
    "Switch to " + (value === "dark" ? "light" : "dark") + " mode",
  );
  try {
    localStorage.setItem("theme", value);
  } catch {}
}
let saved;
try {
  saved = localStorage.getItem("theme");
} catch {}
applyTheme(saved === "light" ? "light" : "dark");
theme.addEventListener("click", () =>
  applyTheme(document.body.dataset.theme === "dark" ? "light" : "dark"),
);
const cursor = $(".cursor");
if (matchMedia("(pointer:fine)").matches) {
  document.addEventListener("mousemove", (e) => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
  });
  $$("a,button,.project").forEach((el) => {
    el.addEventListener("mouseenter", () => cursor.classList.add("active"));
    el.addEventListener("mouseleave", () => cursor.classList.remove("active"));
  });
} else cursor.hidden = true;
const menu = $(".mobile-menu"),
  toggle = $(".menu-toggle");
function setMenu(open) {
  menu.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
toggle.addEventListener("click", () =>
  setMenu(!menu.classList.contains("open")),
);
$$(".mobile-menu a").forEach((a) =>
  a.addEventListener("click", () => setMenu(false)),
);
const projects = $$(".project"),
  filters = $$(".filter");
filters.forEach((f) =>
  f.addEventListener("click", () => {
    filters.forEach((b) => {
      b.classList.toggle("active", b === f);
      b.setAttribute("aria-pressed", String(b === f));
    });
    projects.forEach((p) => {
      p.style.display =
        f.dataset.filter === "all" || p.dataset.category === f.dataset.filter
          ? ""
          : "none";
      p.classList.add("visible");
    });
  }),
);
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          observer.unobserve(e.target);
        }
      }),
    { threshold: 0.05 },
  );
  document.documentElement.classList.add("js");
  $$(".reveal").forEach((e) => observer.observe(e));
}
const modal = $(".modal"),
  close = $(".modal-close");
let previous;
function openProject(p) {
  previous = p;
  $(".modal-title").textContent = p.dataset.title;
  $(".modal-description").textContent = p.dataset.description;
  $(".modal-number").textContent = String(projects.indexOf(p) + 1).padStart(
    2,
    "0",
  );
  const img = $(".modal-image > img");
  img.src = p.dataset.image;
  img.alt = p.dataset.title;
  const extras = $(".extra-images");
  extras.replaceChildren();
  if (p.dataset.category === "web") {
    for (const file of ["chat-dm.webp", "chat-group.webp"]) {
      const i = document.createElement("img");
      i.src = "assets/" + file;
      i.alt = "Sky Bird interface — private content removed";
      extras.append(i);
    }
  }
  modal.classList.add("open");
  modal.scrollTop = 0;
  document.body.classList.add("modal-open");
  $("main").inert = true;
  $(".nav").inert = true;
  close.focus();
}
function closeModal() {
  if (!modal.classList.contains("open")) return;
  modal.classList.remove("open");
  document.body.classList.remove("modal-open");
  $("main").inert = false;
  $(".nav").inert = false;
  previous?.focus();
}
projects.forEach((p) => {
  p.addEventListener("click", () => openProject(p));
  p.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openProject(p);
    }
  });
});
close.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal();
    setMenu(false);
  }
  if (e.key === "Tab" && modal.classList.contains("open")) {
    e.preventDefault();
    close.focus();
  }
});
$("#enquiry").addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(e.target);
  const message = `Hello XSaint Studios!\nName/business: ${data.get("name")}\nService: ${data.get("service")}\nProject: ${data.get("details")}`;
  location.href =
    "https://wa.me/256754690075?text=" + encodeURIComponent(message);
});
