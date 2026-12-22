/* =========================================================
   ADOVVE HOMES — JavaScript principal
   Edita CONFIG con los datos reales de la empresa.
   ========================================================= */
const CONFIG = {
  whatsapp: "520000000000",            // ← número con lada país, sin + ni espacios
  telefono: "+52 000 000 0000",
  email: "contacto@adovve.mx",
  direccion: "Oficina de ventas · Ciudad, Estado",
  redes: { facebook: "#", instagram: "#", tiktok: "#", youtube: "#" },
};

const ICONS = {
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"/></svg>',
  bed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="2"/></svg>',
  bath: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-3zM6 12V6a2 2 0 0 1 4 0M7 19l-1 2M17 19l1 2"/></svg>',
  car: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="8" cy="14" r=".6"/><circle cx="16" cy="14" r=".6"/></svg>',
  area: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5M4 4l6 6M20 4l-6 6M4 20l6-6M20 20l-6-6"/></svg>',
  fb: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8V6.5c0-.7.5-1 1-1h2V2h-3c-3 0-4 2-4 4.2V8H8v3.5h2V22h4V11.5h2.7L17 8h-3z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  tt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-1.8-2.5V9.8a5.7 5.7 0 1 0 4.9 5.6V9.1a7.4 7.4 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.2-1.6z"/></svg>',
  yt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3L10 15z"/></svg>',
};

/* Isotipo v2 "Casas en fila": la VV invertida = M = dos casas. Archivos en assets/logo/v2 */
const LOGO_MARK = `<img class="logo-mark" src="assets/logo/v2/2-casas-en-fila-naranja.svg" alt="" width="42" height="42">`;
const LOGO = `<a href="index.html" class="logo" aria-label="ADOVVE Homes, inicio">${LOGO_MARK}<span class="logo-text"><span class="logo-word">ADO<b>VV</b>E</span><span class="logo-sub">HOMES</span></span></a>`;

const IMG = (id, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

/* ---------- Componentes compartidos ---------- */
function renderShell() {
  const solid = document.body.dataset.nav === "solid" ? " solid" : "";
  const nav = document.querySelector("[data-include=nav]");
  if (nav) nav.outerHTML = `
  <a class="skip-link" href="#main">Saltar al contenido</a>
  <header class="nav${solid}" id="nav">
    <div class="container nav-inner">
      ${LOGO}
      <ul class="nav-links">
        <li class="has-drop">
          <button class="nav-drop-btn" aria-expanded="false">Desarrollos ${ICONS.chevron}</button>
          <div class="dropdown" role="menu">
            <a class="drop-card" href="terram.html" role="menuitem"><img src="${IMG("1600596542815-ffad4c1539a9", 600)}" alt="" loading="lazy"><strong>TERRAM</strong><span>Residencial · Casas desde $2.9M</span></a>
            <a class="drop-card" href="novara.html" role="menuitem"><img src="${IMG("1613490493576-7fde63acd811", 600)}" alt="" loading="lazy"><strong>NOVARA</strong><span>Residencial · Casas desde $3.6M</span></a>
          </div>
        </li>
        <li><a href="index.html#nosotros">Nosotros</a></li>
        <li><a href="index.html#credito">Crédito</a></li>
        <li><a href="index.html#proceso">Proceso</a></li>
      </ul>
      <div class="nav-cta">
        <a href="#contacto" class="btn btn-primary btn-sm">Agendar visita ${ICONS.arrow}</a>
        <button class="nav-toggle" aria-label="Abrir menú"><span></span><span></span><span></span></button>
      </div>
    </div>
  </header>
  <nav class="mobile-menu grain" aria-label="Menú móvil">
    <a href="terram.html">Terram</a>
    <a href="novara.html">Novara</a>
    <a href="index.html#nosotros">Nosotros</a>
    <a href="index.html#credito">Crédito</a>
    <a href="index.html#proceso">Proceso</a>
    <a href="#contacto" class="btn btn-primary">Agendar visita ${ICONS.arrow}</a>
  </nav>`;

  const foot = document.querySelector("[data-include=footer]");
  if (foot) foot.outerHTML = `
  <footer class="footer bg-onyx grain">
    <div class="container">
      <div class="footer-grid">
        <div>
          ${LOGO}
          <p class="brand-p">Desarrollamos hogares premium con diseño contemporáneo, materiales de primera y un proceso de compra claro, de principio a fin.</p>
          <div class="socials">
            <a href="${CONFIG.redes.facebook}" aria-label="Facebook">${ICONS.fb}</a>
            <a href="${CONFIG.redes.instagram}" aria-label="Instagram">${ICONS.ig}</a>
            <a href="${CONFIG.redes.tiktok}" aria-label="TikTok">${ICONS.tt}</a>
            <a href="${CONFIG.redes.youtube}" aria-label="YouTube">${ICONS.yt}</a>
          </div>
        </div>
        <div>
          <h4>Desarrollos</h4>
          <ul><li><a href="terram.html">Terram</a></li><li><a href="novara.html">Novara</a></li><li><a href="index.html#desarrollos">Próximamente</a></li></ul>
        </div>
        <div>
          <h4>ADOVVE</h4>
          <ul><li><a href="index.html#nosotros">Nosotros</a></li><li><a href="index.html#credito">Tipos de crédito</a></li><li><a href="index.html#proceso">Proceso de compra</a></li><li><a href="marca.html">Manual de marca</a></li></ul>
        </div>
        <div>
          <h4>Contacto</h4>
          <ul>
            <li><a href="https://wa.me/${CONFIG.whatsapp}" target="_blank" rel="noopener">WhatsApp ${CONFIG.telefono}</a></li>
            <li><a href="mailto:${CONFIG.email}">${CONFIG.email}</a></li>
            <li>${CONFIG.direccion}</li>
          </ul>
        </div>
      </div>
      <div class="footer-big" aria-hidden="true">ADO<b>VV</b>E</div>
      <div class="footer-bottom">
        <span>© ${new Date().getFullYear()} ADOVVE Homes. Todos los derechos reservados.</span>
        <nav><a href="#">Aviso de privacidad</a><a href="#">Términos y condiciones</a><a href="#">Aviso de no discriminación</a></nav>
      </div>
    </div>
  </footer>
  <a class="wa-float" href="https://wa.me/${CONFIG.whatsapp}" target="_blank" rel="noopener" aria-label="Escríbenos por WhatsApp">${ICONS.wa}</a>`;

  document.querySelectorAll("[data-icon]").forEach((el) => el.insertAdjacentHTML("beforeend", ICONS[el.dataset.icon] || ""));
}

/* ---------- Navegación ---------- */
function initNav() {
  const nav = document.getElementById("nav");
  if (!nav) return;
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const toggle = nav.querySelector(".nav-toggle");
  toggle.addEventListener("click", () => {
    const open = document.body.classList.toggle("nav-open");
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  });
  document.querySelectorAll(".mobile-menu a").forEach((a) => a.addEventListener("click", () => document.body.classList.remove("nav-open")));

  const drop = nav.querySelector(".has-drop");
  const btn = drop.querySelector(".nav-drop-btn");
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = drop.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });
  document.addEventListener("click", () => drop.classList.remove("open"));
}

/* ---------- Animaciones al hacer scroll ---------- */
function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) return els.forEach((el) => el.classList.add("in"));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  els.forEach((el) => io.observe(el));
}

/* ---------- Contadores ---------- */
function initCounters() {
  const els = document.querySelectorAll("[data-count]");
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target, end = +el.dataset.count, suffix = el.dataset.suffix || "";
      const t0 = performance.now(), dur = 1600;
      const tick = (t) => {
        const p = Math.min((t - t0) / dur, 1), v = Math.round(end * (1 - Math.pow(1 - p, 3)));
        el.textContent = v + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      io.unobserve(el);
    });
  }, { threshold: 0.5 });
  els.forEach((el) => io.observe(el));
}

/* ---------- Slider de testimonios ---------- */
function initSlider() {
  const track = document.querySelector(".testi-track");
  if (!track) return;
  const step = () => track.querySelector(".testi").offsetWidth + 20;
  document.querySelector("[data-slide=prev]")?.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: "smooth" }));
  document.querySelector("[data-slide=next]")?.addEventListener("click", () => track.scrollBy({ left: step(), behavior: "smooth" }));
}

/* ---------- Buscador del hero ---------- */
function initSearch() {
  const form = document.getElementById("search");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const dev = form.querySelector("[name=desarrollo]").value;
    const credito = form.querySelector("[name=credito]").value;
    if (dev) location.href = `${dev}.html${credito ? "?credito=" + credito : ""}#modelos`;
    else document.getElementById("desarrollos").scrollIntoView({ behavior: "smooth" });
  });
}

/* ---------- Formulario → WhatsApp ---------- */
function initForms() {
  document.querySelectorAll("form[data-wa]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(form));
      const lines = [
        `Hola ADOVVE, me interesa recibir información.`,
        d.nombre && `Nombre: ${d.nombre}`,
        d.telefono && `Teléfono: ${d.telefono}`,
        d.desarrollo && `Desarrollo: ${d.desarrollo}`,
        d.credito && `Tipo de crédito: ${d.credito}`,
        d.mensaje && `Mensaje: ${d.mensaje}`,
      ].filter(Boolean).join("\n");
      form.classList.add("sent");
      window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(lines)}`, "_blank", "noopener");
    });
  });
}

/* ---------- Galería + lightbox ---------- */
function initGallery() {
  const items = [...document.querySelectorAll(".gallery button")];
  const lb = document.querySelector(".lightbox");
  if (!items.length || !lb) return;
  const img = lb.querySelector("img"), cap = lb.querySelector(".lb-caption");
  let i = 0;
  const show = (n) => {
    i = (n + items.length) % items.length;
    img.src = items[i].dataset.full; img.alt = items[i].dataset.caption; cap.textContent = items[i].dataset.caption;
  };
  items.forEach((b, n) => b.addEventListener("click", () => { show(n); lb.classList.add("open"); document.body.style.overflow = "hidden"; }));
  const close = () => { lb.classList.remove("open"); document.body.style.overflow = ""; };
  lb.querySelector(".lb-close").onclick = close;
  lb.querySelector(".lb-prev").onclick = () => show(i - 1);
  lb.querySelector(".lb-next").onclick = () => show(i + 1);
  lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(i - 1);
    if (e.key === "ArrowRight") show(i + 1);
  });
}

/* ---------- Pestañas de modelos ---------- */
function initTabs() {
  document.querySelectorAll(".tabs").forEach((tabs) => {
    tabs.addEventListener("click", (e) => {
      const t = e.target.closest(".tab");
      if (!t) return;
      tabs.querySelectorAll(".tab").forEach((x) => x.classList.toggle("active", x === t));
      document.querySelectorAll(".model").forEach((m) => m.classList.toggle("active", m.id === t.dataset.target));
    });
  });
}

/* ---------- Sub‑navegación activa ---------- */
function initSubnav() {
  const links = [...document.querySelectorAll(".subnav a")];
  if (!links.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  links.forEach((l) => { const s = document.querySelector(l.getAttribute("href")); if (s) io.observe(s); });
}

/* ---------- Calculadora de crédito (estimación) ---------- */
function initCalc() {
  const calc = document.querySelector(".calc");
  if (!calc) return;
  const $ = (s) => calc.querySelector(s);
  const money = (n) => n.toLocaleString("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 });
  const rates = { bancario: 10.5, infonavit: 10.45, fovissste: 9.5, cofinavit: 10.8 };
  let tipo = new URLSearchParams(location.search).get("credito") || "bancario";
  if (!rates[tipo]) tipo = "bancario";

  const seg = $(".seg");
  seg.querySelectorAll("button").forEach((b) => b.classList.toggle("active", b.dataset.tipo === tipo));
  seg.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    tipo = b.dataset.tipo;
    seg.querySelectorAll("button").forEach((x) => x.classList.toggle("active", x === b));
    update();
  });

  const update = () => {
    const precio = +$("#precio").value, eng = +$("#enganche").value, anos = +$("#plazo").value;
    $("#precio-out").textContent = money(precio);
    $("#enganche-out").textContent = eng + "%";
    $("#plazo-out").textContent = anos + " años";
    const monto = precio * (1 - eng / 100);
    const r = rates[tipo] / 100 / 12, n = anos * 12;
    const pago = monto * r / (1 - Math.pow(1 + r, -n));
    $("#pago").textContent = money(pago);
    $("#r-monto").textContent = money(monto);
    $("#r-enganche").textContent = money(precio - monto);
    $("#r-tasa").textContent = rates[tipo].toFixed(2) + "% anual";
  };
  calc.querySelectorAll("input[type=range]").forEach((i) => i.addEventListener("input", update));
  update();
}

document.addEventListener("DOMContentLoaded", () => {
  renderShell();
  initNav();
  initReveal();
  initCounters();
  initSlider();
  initSearch();
  initForms();
  initGallery();
  initTabs();
  initSubnav();
  initCalc();
});
