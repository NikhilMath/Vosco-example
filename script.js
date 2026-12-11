document.documentElement.classList.remove("no-js");

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Nav background once the page scrolls
const nav = document.querySelector(".nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Mobile menu
const toggle = document.querySelector(".menu-toggle");
const links = document.getElementById("nav-links");
const setMenu = (open) => {
  links.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
};
toggle.addEventListener("click", () => setMenu(!links.classList.contains("open")));
links.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });

// Open / closed status, in the shop's own time zone (Logan, Utah)
(function openStatus() {
  const hours = { 0: null, 1: [9, 19], 2: [9, 19], 3: [9, 19], 4: [9, 19], 5: [9, 19], 6: [9, 17] };
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Denver", weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (t) => parts.find((p) => p.type === t).value;
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  const now = Number(get("hour")) + Number(get("minute")) / 60;
  const fmt = (h) => (h > 12 ? `${h - 12} pm` : `${h} am`);

  const today = hours[day];
  const el = document.getElementById("open-status");
  if (today && now >= today[0] && now < today[1]) {
    el.textContent = `Open now · until ${fmt(today[1])}`;
    el.classList.add("open");
  } else {
    let d = day, label = "";
    if (today && now < today[0]) {
      label = `today at ${fmt(today[0])}`;
    } else {
      for (let i = 1; i <= 7; i++) {
        d = (day + i) % 7;
        if (hours[d]) { label = `${i === 1 ? "tomorrow" : ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][d]} at ${fmt(hours[d][0])}`; break; }
      }
    }
    el.textContent = `Closed · opens ${label}`;
    el.classList.add("closed");
  }

  document.querySelectorAll("#hours tr").forEach((row) => {
    if (row.dataset.days.split(",").map(Number).includes(day)) row.classList.add("today");
  });
})();

// Gallery
const BASE = "https://img1.wsimg.com/isteam/ip/9cce2a00-6965-47c5-9766-1b004aaeb468/";
const photos = [
  "IMG-7028.jpg", "IMG-6958.jpg", "044E718D-B983-40F4-8007-2C00B70517EB.jpg", "6518CA46-3049-465D-B20E-652BFBF9057F.jpg",
  "IMG-1032.jpg", "IMG-1458.jpg", "66976352361--98F92B42-4B91-4936-9734-77267BD13.jpg", "IMG-7021.jpg",
  "IMG-1463.jpg", "IMG-7030.jpg", "IMG-7027.jpg", "IMG-1452.jpg",
  "IMG-1455.jpg", "IMG-1460.jpg", "IMG-1453.jpg", "IMG-1466.jpg",
  "IMG-1461.jpg", "IMG-1464.jpg", "IMG-1465.jpg", "IMG-1337.jpg", "IMG-1578.jpg",
];
const grid = document.getElementById("gallery-grid");
photos.forEach((file, i) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.setAttribute("aria-label", `Open photo ${i + 1} of ${photos.length}`);
  const img = document.createElement("img");
  img.src = `${BASE}${file}/:/rs=w:600`;
  img.alt = `Haircut by Vosco's Barbershop, photo ${i + 1}`;
  img.loading = "lazy";
  img.addEventListener("error", () => btn.remove());
  btn.appendChild(img);
  btn.addEventListener("click", () => openLightbox(i));
  grid.appendChild(btn);
});

// Lightbox
const lb = document.getElementById("lightbox");
const lbImg = lb.querySelector("img");
let current = 0;
const show = (i) => {
  current = (i + photos.length) % photos.length;
  lbImg.src = `${BASE}${photos[current]}/:/rs=w:1400`;
  lbImg.alt = `Haircut photo ${current + 1} of ${photos.length}`;
};
function openLightbox(i) { show(i); lb.showModal(); }
lb.querySelector(".lb-close").addEventListener("click", () => lb.close());
lb.querySelector(".lb-prev").addEventListener("click", () => show(current - 1));
lb.querySelector(".lb-next").addEventListener("click", () => show(current + 1));
lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
lb.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") show(current - 1);
  if (e.key === "ArrowRight") show(current + 1);
});

// Fade sections in on scroll
const items = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) { entry.target.classList.add("visible"); io.unobserve(entry.target); }
    }
  }, { threshold: 0.12 });
  items.forEach((el) => io.observe(el));
} else {
  items.forEach((el) => el.classList.add("visible"));
}
