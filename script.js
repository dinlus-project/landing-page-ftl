/* =========================================================
   PENGATURAN GYM FTL — ganti nilai di bawah ini
   ========================================================= */
const CONFIG = {
  // Nomor WhatsApp format internasional, tanpa "+", spasi, atau tanda "-"
  // Contoh: 6281234567890
  whatsapp: "62XXXXXXXXXXX",
  // Link Google Maps lokasi gym (Share → Copy link)
  mapsUrl: "https://maps.google.com/?q=GYM+FTL",
  // Link Instagram
  instagramUrl: "https://instagram.com/",
};

/* ---------- Link WhatsApp dengan pesan otomatis ---------- */
document.querySelectorAll("[data-wa]").forEach((el) => {
  const text = encodeURIComponent(el.dataset.wa || "Halo GYM FTL.");
  el.href = `https://wa.me/${CONFIG.whatsapp}?text=${text}`;
  el.target = "_blank";
  el.rel = "noopener";
});

/* ---------- Link Maps & Instagram ---------- */
const maps = document.getElementById("maps-link");
if (maps) maps.href = CONFIG.mapsUrl;
const ig = document.getElementById("ig-link");
if (ig) ig.href = CONFIG.instagramUrl;

/* ---------- Menu mobile ---------- */
const toggle = document.querySelector(".nav__toggle");
const links = document.querySelector(".nav__links");
if (toggle && links) {
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  links.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      links.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );
}

/* ---------- Tahun di footer ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
