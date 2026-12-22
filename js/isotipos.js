/* =========================================================
   ADOVVE — 10 propuestas de isotipo (versión 3, minimalistas)
   Cada función recibe: m = color principal, a = color de acento, u = id único
   Lienzo 200 × 200, sin fondo (no es ícono de app: es marca inmobiliaria)
   ========================================================= */
const ISOTIPOS = [
  {
    id: "w-casa", t: "La W es la <em>casa</em>", tag: "Usa la W",
    d: "La W de ADOVVE tal cual: su pico central es el techo y debajo aparece la puerta. Mantiene la letra y la vuelve hogar.",
    svg: (m, a) => `<path d="M34 62 L67 146 L100 84 L133 146 L166 62" fill="none" stroke="${m}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M92 146 V124 a8 8 0 0 1 16 0 V146 Z" fill="${a}"/>`,
  },
  {
    id: "techo-w", t: "Techo sobre la <em>W</em>", tag: "Usa la W",
    d: "Un techo a dos aguas protege a la W de ADOVVE: la marca vive bajo un mismo techo. Muy claro como inmobiliaria y conserva la letra.",
    svg: (m, a) => `<path d="M30 100 L100 42 L170 100" fill="none" stroke="${m}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M62 114 L81 158 L100 124 L119 158 L138 114" fill="none" stroke="${a}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>`,
  },
  {
    id: "m-techos", t: "M de <em>techos</em>", tag: "W invertida",
    d: "La W volteada forma dos casas unidas (una M). Debajo, una línea naranja: el terreno. Casas + terrenos en un trazo.",
    svg: (m, a) => `<path d="M36 140 V96 L68 64 L100 96 L132 64 L164 96 V140" fill="none" stroke="${m}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M92 140 V120 a8 8 0 0 1 16 0 V140 Z" fill="${m}"/>
      <path d="M24 160 H176" stroke="${a}" stroke-width="9" stroke-linecap="round"/>`,
  },
  {
    id: "casas-fila", t: "Casas en <em>fila</em>", tag: "W invertida",
    d: "Dos casas sólidas, una detrás de otra, forman la M. En dos tonos se lee como fraccionamiento: comunidad y crecimiento.",
    svg: (m, a, u) => `<g transform="translate(10,-4)">
      <mask id="${u}b"><rect x="-50" y="-50" width="300" height="300" fill="white"/><polygon points="30,100 65,65 100,100 100,148 30,148" fill="black" stroke="black" stroke-width="30" stroke-linejoin="round"/></mask>
      <mask id="${u}f"><rect x="-50" y="-50" width="300" height="300" fill="white"/><path d="M57 160 V127 a8 8 0 0 1 16 0 V160 Z" fill="black"/></mask>
      <polygon points="80,100 115,65 150,100 150,148 80,148" fill="${a}" stroke="${a}" stroke-width="10" stroke-linejoin="round" mask="url(#${u}b)"/>
      <polygon points="30,100 65,65 100,100 100,148 30,148" fill="${m}" stroke="${m}" stroke-width="10" stroke-linejoin="round" mask="url(#${u}f)"/></g>`,
  },
  {
    id: "a-casa", t: "La A es la <em>casa</em>", tag: "Usa la A",
    d: "La A de ADOVVE como una casa sólida de techo alto; su hueco interior es la puerta en naranja. Fuerte, simple y memorable.",
    svg: (m, a) => `<polygon points="100,46 158,152 42,152" fill="${m}" stroke="${m}" stroke-width="12" stroke-linejoin="round"/>
      <path d="M86 158 V128 a14 14 0 0 1 28 0 V158 Z" fill="${a}"/>`,
  },
  {
    id: "llave", t: "Casa <em>llave</em>", tag: "Entrega de llaves",
    d: "El contorno de una casa se convierte en la cabeza de una llave. Habla del momento más importante: recibir las llaves de tu hogar.",
    svg: (m, a) => `<g transform="translate(-6,0)">
      <path d="M40 140 V100 L75 65 L110 100 V140 Z" fill="none" stroke="${m}" stroke-width="13" stroke-linejoin="round"/>
      <circle cx="75" cy="106" r="8" fill="${a}"/><rect x="72" y="108" width="6" height="16" rx="2" fill="${a}"/>
      <path d="M116 122 H170 M152 122 V140 M168 122 V134" fill="none" stroke="${a}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></g>`,
  },
  {
    id: "terreno", t: "Casa y <em>terreno</em>", tag: "Casas + terrenos",
    d: "Un techo sobre tres líneas de horizonte: la tierra, los lotes, los niveles. Comunica casas, terrenos y desarrollos en una sola idea.",
    svg: (m, a) => `<path d="M52 100 L100 56 L148 100" fill="none" stroke="${m}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M58 122 H142 M44 142 H156 M30 162 H170" fill="none" stroke="${a}" stroke-width="10" stroke-linecap="round"/>`,
  },
  {
    id: "casa-depa", t: "Casa y <em>departamento</em>", tag: "Casas + deptos",
    d: "Una casa y un edificio juntos: deja claro que vendes casas y departamentos. Geométrico, sólido y muy de desarrolladora.",
    svg: (m, a) => `<g transform="translate(8,0)">
      <rect x="98" y="44" width="46" height="112" rx="4" fill="${m}"/>
      <g fill="#00000000"></g>
      ${[60, 80, 100, 120].map((y) => `<rect x="108" y="${y}" width="9" height="10" rx="1.5" fill="${a}"/><rect x="125" y="${y}" width="9" height="10" rx="1.5" fill="${a}"/>`).join("")}
      <polygon points="36,106 64,80 90,106 90,156 36,156" fill="${a}" stroke="${a}" stroke-width="6" stroke-linejoin="round"/></g>`,
  },
  {
    id: "pin", t: "Pin de <em>hogar</em>", tag: "Ubicación",
    d: "Un pin de mapa con una casa dentro: 'aquí está tu hogar'. Ideal para anuncios, Google Maps y portales inmobiliarios.",
    svg: (m, a) => `<path d="M100 166 C100 166 54 120 54 88 a46 46 0 0 1 92 0 C146 120 100 166 100 166 Z" fill="none" stroke="${m}" stroke-width="12" stroke-linejoin="round"/>
      <path d="M78 96 L100 74 L122 96 V118 H78 Z" fill="${a}" stroke="${a}" stroke-width="4" stroke-linejoin="round"/>`,
  },
  {
    id: "arco", t: "Techo y <em>arco</em>", tag: "Usa la O",
    d: "Un techo y, debajo, un arco: la O de ADOVVE convertida en la puerta de entrada. Elegante y arquitectónico, con sensación premium.",
    svg: (m, a) => `<path d="M38 96 L100 44 L162 96" fill="none" stroke="${m}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M72 162 V122 a28 28 0 0 1 56 0 V162" fill="none" stroke="${a}" stroke-width="16" stroke-linecap="round"/>`,
  },
];

let __uid = 0;
function isotipoSVG(item, m, a, size = 200, extra = "") {
  const u = "iso" + (++__uid);
  return `<svg viewBox="0 0 200 200" width="${size}" height="${size}" aria-hidden="true" ${extra}>${item.svg(m, a, u)}</svg>`;
}
