// ----- Dynamic year -----
document.getElementById("year").textContent = new Date().getFullYear();

// ----- Mobile menu -----
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
});

// Close menu on link click (mobile)
nav.querySelectorAll("a").forEach(a =>
    a.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
    })
);

// ----- Typewriter -----
const roles = [
    "Aspiring CSE Engineer",
    "Web Developer",
    "Problem Solver",
    "Learning AI ML "
];
const typedEl = document.getElementById("typed");
let r = 0, i = 0, deleting = false;
function typeLoop() {
    const text = roles[r];
    i += deleting ? -1 : 1;

    typedEl.textContent = text.slice(0, i);

    if (!deleting && i === text.length) { setTimeout(() => deleting = true, 900); }
    if (deleting && i === 0) { deleting = false; r = (r + 1) % roles.length; }

    const speed = deleting ? 40 : 80;
    setTimeout(typeLoop, speed);
}
typeLoop();

// ----- Scroll reveal (IntersectionObserver) -----
const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add("show");
            obs.unobserve(e.target);
        }
    });
}, { threshold: .14 });
document.querySelectorAll("[data-reveal]").forEach(el => obs.observe(el));

// ----- Back to Top -----
const toTop = document.getElementById("toTop");
window.addEventListener("scroll", () => {
    toTop.style.display = window.scrollY > 500 ? "inline-block" : "none";
});
