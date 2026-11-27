// Builds the static, animated SVGs for the profile README: header, typing line and project cards.
// Run: node scripts/build-assets.mjs
import { writeFileSync, mkdirSync } from "node:fs";
import { C, chromeStops, esc, fontFaces, monoWidth, wrap } from "./lib.mjs";

mkdirSync("assets", { recursive: true });

/* ---------------- Header ---------------- */
function header() {
  const W = 1280;
  const H = 420;
  const name = "YOUSSEF MOHAMED";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Youssef Mohamed, full-stack engineer">
<defs>
<style>${fontFaces}</style>
<linearGradient id="chrome" x1="0" y1="0" x2="0" y2="1">${chromeStops}</linearGradient>
<linearGradient id="chromeH" x1="0" y1="0" x2="1" y2="1">${chromeStops}</linearGradient>
<linearGradient id="sheen" gradientUnits="userSpaceOnUse" x1="-320" y1="0" x2="0" y2="0">
  <stop offset="0" stop-color="#fff" stop-opacity="0"/>
  <stop offset="0.5" stop-color="#fff" stop-opacity="0.95"/>
  <stop offset="1" stop-color="#fff" stop-opacity="0"/>
  <animateTransform attributeName="gradientTransform" type="translate" values="-200 0;1700 0;1700 0" keyTimes="0;0.55;1" dur="6s" repeatCount="indefinite"/>
</linearGradient>
<radialGradient id="glow" cx="0.5" cy="0.15" r="0.75">
  <stop offset="0" stop-color="#fff" stop-opacity="0.10"/>
  <stop offset="1" stop-color="#fff" stop-opacity="0"/>
</radialGradient>
<pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
  <path d="M40 0H0V40" fill="none" stroke="#fff" stroke-opacity="0.045"/>
</pattern>
<radialGradient id="fade" cx="0.5" cy="0.5" r="0.6">
  <stop offset="0" stop-color="#fff"/>
  <stop offset="1" stop-color="#000"/>
</radialGradient>
<mask id="gridMask"><rect width="${W}" height="${H}" fill="url(#fade)"/></mask>
<mask id="nameMask"><text x="${W / 2}" y="228" text-anchor="middle" class="u" font-size="84" textLength="1110" lengthAdjust="spacingAndGlyphs" fill="#fff">${name}</text></mask>
<clipPath id="card"><rect width="${W}" height="${H}" rx="28"/></clipPath>
</defs>
<g clip-path="url(#card)">
  <rect width="${W}" height="${H}" fill="${C.ink}"/>
  <rect width="${W}" height="${H}" fill="url(#grid)" mask="url(#gridMask)"/>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>

  <!-- name in chrome, with a light sweep across the letters -->
  <text x="${W / 2}" y="228" text-anchor="middle" class="u" font-size="84" textLength="1110" lengthAdjust="spacingAndGlyphs" fill="url(#chrome)">${name}</text>
  <rect width="${W}" height="${H}" fill="url(#sheen)" mask="url(#nameMask)"/>

  <text x="${W / 2}" y="292" text-anchor="middle" class="m" font-size="16" letter-spacing="4" fill="${C.silver2}">FULL-STACK DEVELOPER  ·  NETWORK &amp; CYBERSECURITY STUDENT</text>

  <!-- corners -->
  <g fill="none" stroke="#fff" stroke-opacity="0.28" stroke-width="1.5">
    <path d="M36 56V36H56"/><path d="M${W - 56} 36H${W - 36}V56"/>
    <path d="M36 ${H - 56}V${H - 36}H56"/><path d="M${W - 56} ${H - 36}H${W - 36}V${H - 56}"/>
  </g>
  <circle cx="84" cy="84" r="22" fill="none" stroke="#fff" stroke-opacity="0.3"/>
  <text x="84" y="89.5" text-anchor="middle" class="u" font-size="14" fill="${C.white}">YM</text>
  <text x="${W - 64}" y="80" text-anchor="end" class="m" font-size="13" letter-spacing="3" fill="${C.muted}">CAIRO, EGYPT</text>
  <text x="${W - 64}" y="102" text-anchor="end" class="m" font-size="13" letter-spacing="3" fill="${C.muted}">ON-SITE · HYBRID · REMOTE</text>
  <g>
    <circle cx="70" cy="${H - 78}" r="4" fill="#fff"><animate attributeName="opacity" values="1;0.25;1" dur="2s" repeatCount="indefinite"/></circle>
    <text x="84" y="${H - 73.5}" class="m" font-size="13" letter-spacing="3" fill="${C.silver2}">OPEN TO INTERNSHIPS &amp; JUNIOR ROLES</text>
  </g>
  <rect x="0.75" y="0.75" width="${W - 1.5}" height="${H - 1.5}" rx="27.5" fill="none" stroke="url(#chromeH)" stroke-opacity="0.5" stroke-width="1.5"/>
</g>
</svg>`;
}

/* ---------------- Typing line ---------------- */
function typing() {
  const W = 1280;
  const H = 64;
  const size = 20;
  const phrases = [
    "Full-stack developer: React, Next.js, Node.js, Laravel, React Native.",
    "Network & cybersecurity student at Elsewedy University of Technology.",
    "Looking for internships and junior roles. Let's talk.",
  ];
  const cycle = 15;
  const slot = cycle / phrases.length; // seconds per phrase
  let defs = "";
  let body = "";
  phrases.forEach((p, i) => {
    const w = monoWidth(p, size);
    const x0 = (W - w) / 2;
    const s = (i * slot) / cycle;
    const typed = s + (slot * 0.38) / cycle;
    const hold = s + (slot * 0.82) / cycle;
    const gone = s + (slot * 0.97) / cycle;
    const kt = [0, s, typed, hold, gone, 1].map((v) => Math.min(1, v).toFixed(4));
    // keyTimes must be non-decreasing and start at 0/end at 1
    const keyTimes = kt.join(";");
    defs += `<clipPath id="t${i}"><rect x="${x0}" y="0" height="${H}" width="0"><animate attributeName="width" dur="${cycle}s" repeatCount="indefinite" values="0;0;${w};${w};0;0" keyTimes="${keyTimes}" calcMode="linear"/></rect></clipPath>`;
    body += `<text x="${x0}" y="40" class="m" font-size="${size}" fill="${C.silver}" clip-path="url(#t${i})">${esc(p)}</text>`;
    body += `<rect y="22" width="10" height="24" fill="#fff" opacity="0"><animate attributeName="x" dur="${cycle}s" repeatCount="indefinite" values="${x0};${x0};${x0 + w + 4};${x0 + w + 4};${x0};${x0}" keyTimes="${keyTimes}"/><animate attributeName="opacity" dur="${cycle}s" repeatCount="indefinite" values="0;1;1;1;0;0" keyTimes="${keyTimes}" calcMode="discrete"/></rect>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(phrases.join(" "))}">
<defs><style>${fontFaces}</style>${defs}</defs>
${body}
</svg>`;
}

/* ---------------- Project cards ---------------- */
const icons = {
  robot: `<rect x="-34" y="-24" width="68" height="48" rx="10"/><rect x="-24" y="-14" width="48" height="24" rx="6"/><circle cx="-10" cy="-2" r="3" fill="#fff" stroke="none"/><circle cx="10" cy="-2" r="3" fill="#fff" stroke="none"/><circle cx="-22" cy="30" r="6"/><circle cx="22" cy="30" r="6"/>`,
  globe: `<circle r="30"/><ellipse rx="30" ry="11"/><ellipse rx="12" ry="30"/><ellipse rx="48" ry="16" transform="rotate(-18)"/><circle cx="42" cy="-14" r="4" fill="#fff" stroke="none"/>`,
  pin: `<path d="M0 34 C-14 14 -26 2 -26 -10 a26 26 0 1 1 52 0 C26 2 14 14 0 34Z"/><circle cy="-10" r="9"/><ellipse cy="40" rx="30" ry="6"/>`,
  layers: `<path d="M0 -32 L38 -14 L0 4 L-38 -14Z"/><path d="M-38 0 L0 18 L38 0"/><path d="M-38 14 L0 32 L38 14"/>`,
};

function card({ index, kind, name, badge, line, stack, icon }) {
  const W = 640;
  const H = 340;
  const lines = wrap(line, 50).slice(0, 3);
  let chipsX = 36;
  const chips = stack
    .map((t) => {
      const w = monoWidth(t, 11) + 22;
      const g = `<rect x="${chipsX}" y="${H - 58}" width="${w}" height="26" rx="13" fill="none" stroke="#fff" stroke-opacity="0.16"/><text x="${chipsX + 11}" y="${H - 40.5}" class="m" font-size="11" letter-spacing="0.5" fill="${C.silver2}">${esc(t)}</text>`;
      chipsX += w + 8;
      return chipsX < W - 30 ? g : "";
    })
    .join("");
  const badgeW = badge ? monoWidth(badge, 11) * 1.12 + 34 : 0;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(name)}: ${esc(line)}">
<defs>
<style>${fontFaces}</style>
<linearGradient id="chrome" x1="0" y1="0" x2="0" y2="1">${chromeStops}</linearGradient>
<linearGradient id="chromeH" x1="0" y1="0" x2="1" y2="1">${chromeStops}</linearGradient>
<radialGradient id="glow" cx="0.85" cy="0.1" r="0.8"><stop offset="0" stop-color="#fff" stop-opacity="0.09"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
</defs>
<rect width="${W}" height="${H}" rx="22" fill="${C.ink2}"/>
<rect width="${W}" height="${H}" rx="22" fill="url(#glow)"/>
<rect x="0.75" y="0.75" width="${W - 1.5}" height="${H - 1.5}" rx="21.5" fill="none" stroke="url(#chromeH)" stroke-opacity="0.45" stroke-width="1.5"/>
<text x="36" y="52" class="m" font-size="12" letter-spacing="2.5" fill="${C.muted}">${esc(index)}  ·  ${esc(kind.toUpperCase())}</text>
${badge ? `<rect x="36" y="70" width="${badgeW}" height="26" rx="13" fill="#fff" fill-opacity="0.06" stroke="#fff" stroke-opacity="0.25"/><circle cx="50" cy="83" r="3" fill="#fff"/><text x="60" y="87.5" class="m" font-size="11" letter-spacing="1.3" fill="${C.white}">${esc(badge.toUpperCase())}</text>` : ""}
<g transform="translate(${W - 92} 92)" fill="none" stroke="url(#chromeH)" stroke-width="2.2" stroke-linejoin="round">
  ${icons[icon]}
  <animateTransform attributeName="transform" type="translate" values="${W - 92} 92;${W - 92} 84;${W - 92} 92" dur="4s" repeatCount="indefinite"/>
</g>
<text x="34" y="${badge ? 160 : 148}" class="u" font-size="${Math.min(46, (W - 72 - 110) / (name.length * 0.98)).toFixed(1)}" fill="url(#chrome)">${esc(name.toUpperCase())}</text>
${lines.map((l, i) => `<text x="36" y="${(badge ? 198 : 186) + i * 24}" class="m" font-size="14.5" fill="${C.silver}">${esc(l)}</text>`).join("")}
${chips}
</svg>`;
}


/* ---------------- Experience & education ---------------- */
function experience() {
  const W = 1280;
  const H = 600;
  const left = [
    { when: "AUG 2025", role: "Cybersecurity & Network Trainee", org: "Mideast Communication Systems (MCS)", note: "Routing & switching, firewalls, Kali Linux, Nmap, Wireshark." },
    { when: "JUL 2025", role: "IT & Network Trainee", org: "PETROJET", note: "Network monitoring and security, domain servers, access control." },
    { when: "OCT 2024 — NOW", role: "Branch Coordinator", org: "Google Developer Student Club, SUTech", note: "Organising the developer community on campus." },
    { when: "NOV 2024 — NOW", role: "Vice President, Trips Committee", org: "SU TECH Student Union", note: "Planning and running university trips." },
  ];
  const x0 = 60;
  const rows = left
    .map((e, i) => {
      const y = 150 + i * 106;
      return `<circle cx="${x0 + 6}" cy="${y - 5}" r="5" fill="${i < 2 ? "#fff" : "none"}" stroke="#fff" stroke-opacity="0.7"/>
<text x="${x0 + 28}" y="${y}" class="m" font-size="11" letter-spacing="2" fill="${C.muted}">${esc(e.when)}</text>
<text x="${x0 + 28}" y="${y + 28}" class="u" font-size="19" fill="url(#chrome)">${esc(e.role.toUpperCase())}</text>
<text x="${x0 + 28}" y="${y + 52}" class="m" font-size="13.5" fill="${C.white}">${esc(e.org)}</text>
<text x="${x0 + 28}" y="${y + 74}" class="m" font-size="12.5" fill="${C.silver2}">${esc(e.note)}</text>`;
    })
    .join("\n");
  const rx = 790;
  const block = (title, y, items) =>
    `<text x="${rx}" y="${y}" class="m" font-size="12" letter-spacing="2.5" fill="${C.muted}">${title}</text>` +
    items
      .map(
        (it, i) =>
          `<text x="${rx}" y="${y + 32 + i * 50}" class="m" font-size="14" fill="${C.white}">${esc(it[0])}</text><text x="${rx}" y="${y + 52 + i * 50}" class="m" font-size="12.5" fill="${C.silver2}">${esc(it[1])}</text>`,
      )
      .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Experience, education and certifications">
<defs>
<style>${fontFaces}</style>
<linearGradient id="chrome" x1="0" y1="0" x2="0" y2="1">${chromeStops}</linearGradient>
<linearGradient id="chromeH" x1="0" y1="0" x2="1" y2="1">${chromeStops}</linearGradient>
<radialGradient id="glow" cx="0.1" cy="0" r="0.9"><stop offset="0" stop-color="#fff" stop-opacity="0.08"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
</defs>
<rect width="${W}" height="${H}" rx="22" fill="${C.ink2}"/>
<rect width="${W}" height="${H}" rx="22" fill="url(#glow)"/>
<rect x="0.75" y="0.75" width="${W - 1.5}" height="${H - 1.5}" rx="21.5" fill="none" stroke="url(#chromeH)" stroke-opacity="0.45" stroke-width="1.5"/>
<text x="${x0}" y="80" class="m" font-size="12" letter-spacing="2.5" fill="${C.muted}">EXPERIENCE</text>
<line x1="${x0 + 6}" x2="${x0 + 6}" y1="145" y2="${150 + 3 * 106}" stroke="#fff" stroke-opacity="0.18"/>
${rows}
<line x1="${rx - 40}" x2="${rx - 40}" y1="60" y2="${H - 60}" stroke="#fff" stroke-opacity="0.08"/>
${block("EDUCATION", 80, [
  ["BTech Computer Science — Network & Cybersecurity", "Elsewedy University of Technology · 2024–2028"],
  ["Dual-degree certificate", "Amity University Dubai"],
])}
${block("CERTIFICATIONS", 270, [
  ["Cybersecurity Training Program", "Sprints · 2025"],
  ["ESB: Entrepreneurship & Small Business", "Certiport (Pearson VUE) · 2025"],
])}
${block("HIGHLIGHTS", 460, [
  ["ARIIF 2025 finalist · SU Robo team lead", "NASA Space Apps Cairo 2026 · RootRise"],
])}
</svg>`;
}

const cards = [
  {
    file: "card-surobo.svg",
    index: "01",
    kind: "Team lead · Full-stack",
    name: "SU Robo",
    badge: "ARIIF 2025 · Final list",
    icon: "robot",
    line: "Led the team that shipped an autonomous campus delivery system: mobile app, live tracking, admin dashboard, face-verified pickup.",
    stack: ["ESP32", "React Native", "Node.js", "Socket.IO", "ArcFace"],
  },
  {
    file: "card-faddanko.svg",
    index: "02",
    kind: "AgriTech · Team of 5",
    name: "RootRise",
    badge: "NASA Space Apps Cairo 2026",
    icon: "globe",
    line: "Satellite data and AI insights turned into soil, climate, crop and irrigation advice for Egyptian farmers.",
    stack: ["Node.js", "PostgreSQL", "Python", "React", "PWA"],
  },
  {
    file: "card-delivereats.svg",
    index: "03",
    kind: "Marketplace · Real-time",
    name: "DeliverEats",
    icon: "pin",
    line: "Multi-restaurant delivery: order state machine, rider dispatch by distance, surge pricing, split payments.",
    stack: ["Laravel 11", "Redis", "Pusher", "Stripe"],
  },
  {
    file: "card-clients.svg",
    index: "04",
    kind: "Client work",
    name: "Business systems",
    icon: "layers",
    line: "Sales and inventory for an AC parts distributor, field service ops with a technicians' app, and an education CRM.",
    stack: ["React", "Express", "MySQL", "PostgreSQL", "Expo"],
  },
];

writeFileSync("assets/header.svg", header());
writeFileSync("assets/typing.svg", typing());
writeFileSync("assets/experience.svg", experience());
for (const c of cards) writeFileSync(`assets/${c.file}`, card(c));
console.log("built header, typing and", cards.length, "cards");
