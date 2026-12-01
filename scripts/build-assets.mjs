// Builds the animated SVGs for the profile README in the portfolio's look:
// ink black, crimson, Anton + Instrument Serif + Epilogue + JetBrains Mono.
// Run: node scripts/build-assets.mjs
import { writeFileSync, mkdirSync } from "node:fs";
import { C, cardFrame, esc, fontFaces, img, monoWidth, nameStops, wrap } from "./lib.mjs";

mkdirSync("assets", { recursive: true });
const SITE = "youssef-mohamed-dev.vercel.app";
const ease = "cubic-bezier(.16,1,.3,1)";

/* ---------------- Header ---------------- */
function header() {
  const W = 1280;
  const H = 500;
  // perspective floor like the hero: lines run to a vanishing point behind the portrait
  const vx = 930;
  const floorY = 330;
  const floor =
    Array.from({ length: 17 }, (_, i) => {
      const x = -400 + i * 130;
      return `<line x1="${vx + (x - vx) * 0.08}" y1="${floorY}" x2="${x}" y2="${H}"/>`;
    }).join("") +
    [0.08, 0.2, 0.38, 0.62, 1].map((t) => `<line x1="0" x2="${W}" y1="${floorY + (H - floorY) * t}" y2="${floorY + (H - floorY) * t}"/>`).join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Hi, I'm Youssef Mohamed. I build the systems businesses run on.">
<defs>
<style>${fontFaces}
@keyframes rise{from{transform:translateY(112%)}to{transform:none}}
@keyframes fade{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes wipe{from{clip-path:inset(-20% 100% -20% 0)}to{clip-path:inset(-20% 0 -20% 0)}}
@keyframes up{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:none}}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.25}}
@keyframes breathe{0%,100%{opacity:.75}50%{opacity:1}}
.name{animation:rise 1.3s ${ease} .15s both}
.sig{animation:wipe 1.1s ease-in-out 1s both}
.f1{animation:fade .9s ${ease} .5s both}
.f2{animation:fade .9s ${ease} 1.3s both}
.f3{animation:fade .9s ${ease} 1.5s both}
.me{animation:up 1.4s ${ease} .35s both}
.dot{animation:pulse 2s ease-in-out infinite}
.halo{animation:breathe 4s ease-in-out infinite}
</style>
<linearGradient id="nm" x1="0" y1="0" x2="0" y2="1">${nameStops}</linearGradient>
<radialGradient id="g1" cx="0.73" cy="0.62" r="0.42"><stop offset="0" stop-color="${C.accent}" stop-opacity="0.42"/><stop offset="1" stop-color="${C.accent}" stop-opacity="0"/></radialGradient>
<radialGradient id="g2" cx="0.5" cy="1.08" r="0.6"><stop offset="0" stop-color="${C.deep}" stop-opacity="0.45"/><stop offset="1" stop-color="${C.deep}" stop-opacity="0"/></radialGradient>
<linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity="1"/></linearGradient>
<mask id="floorMask"><rect y="${floorY}" width="${W}" height="${H - floorY}" fill="url(#fl)"/></mask>
<pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#ffebe4" fill-opacity="0.08"/></pattern>
<linearGradient id="dm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="0.7" stop-color="#000"/></linearGradient>
<mask id="dotsMask"><rect width="${W}" height="${H}" fill="url(#dm)"/></mask>
<clipPath id="nameClip"><rect x="0" y="134" width="${W}" height="158"/></clipPath>
<clipPath id="card"><rect width="${W}" height="${H}" rx="28"/></clipPath>
<linearGradient id="bd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.accent}" stop-opacity="0.8"/><stop offset="0.5" stop-color="${C.accent}" stop-opacity="0.1"/><stop offset="1" stop-color="${C.accent}" stop-opacity="0.5"/></linearGradient>
</defs>
<g clip-path="url(#card)">
  <rect width="${W}" height="${H}" fill="${C.ink}"/>
  <rect width="${W}" height="${H}" fill="url(#dots)" mask="url(#dotsMask)"/>
  <rect class="halo" width="${W}" height="${H}" fill="url(#g1)"/>
  <rect width="${W}" height="${H}" fill="url(#g2)"/>
  <g stroke="#ff786e" stroke-opacity="0.16" stroke-width="1" mask="url(#floorMask)">${floor}</g>

  <!-- the portrait, standing on the floor like the site's hero -->
  <image class="me" href="${img("avatar.webp")}" x="${vx - 135}" y="${H - 480}" width="270" height="520" preserveAspectRatio="xMidYMax meet"/>

  <!-- left: name and line -->
  <g class="f1">
    <circle class="dot" cx="78" cy="62" r="5" fill="${C.accent}"/>
    <text x="94" y="67" class="m" font-size="14" letter-spacing="3.5" fill="${C.silver2}">FULL-STACK DEVELOPER  ·  NETWORK &amp; CYBERSECURITY</text>
  </g>
  <text x="74" y="124" class="s f1" font-size="52" fill="${C.accent}">Hi, I&#8217;m</text>
  <g clip-path="url(#nameClip)">
    <text class="a name" x="68" y="284" font-size="196" textLength="640" lengthAdjust="spacingAndGlyphs" fill="url(#nm)">YOUSSEF</text>
  </g>
  <text class="s sig" x="400" y="336" font-size="78" fill="${C.accent}">Mohamed</text>
  <text x="74" y="392" class="e f2" font-size="24" fill="${C.silver}">I build the systems businesses run on.</text>
  <g class="f3">
    <rect x="74" y="420" width="${monoWidth(SITE, 14) + 56}" height="38" rx="19" fill="${C.accent}"/>
    <text x="96" y="444" class="m" font-size="14" fill="#fff">${SITE}  &#8599;</text>
    <text x="${74 + monoWidth(SITE, 14) + 80}" y="444" class="m" font-size="13" letter-spacing="2.5" fill="${C.muted}">CAIRO · REMOTE · OPEN TO WORK</text>
  </g>
  <rect x="0.75" y="0.75" width="${W - 1.5}" height="${H - 1.5}" rx="27.5" fill="none" stroke="url(#bd)" stroke-width="1.5"/>
</g>
</svg>`;
}

/* ---------------- Typing line ---------------- */
function typing() {
  const W = 1280;
  const H = 64;
  const size = 19;
  const phrases = [
    "Custom business systems: dashboards, CRM, inventory, gym management.",
    "Fast websites in Arabic and English, built with Next.js and React.",
    "Network & cybersecurity student. Secure by design. Open to work.",
  ];
  const cycle = 15;
  const slot = cycle / phrases.length;
  let defs = "";
  let body = "";
  phrases.forEach((p, i) => {
    const w = monoWidth(p, size);
    const x0 = (W - w) / 2;
    const s = (i * slot) / cycle;
    const typed = s + (slot * 0.38) / cycle;
    const hold = s + (slot * 0.82) / cycle;
    const gone = s + (slot * 0.97) / cycle;
    const keyTimes = [0, s, typed, hold, gone, 1].map((v) => Math.min(1, v).toFixed(4)).join(";");
    defs += `<clipPath id="t${i}"><rect x="${x0}" y="0" height="${H}" width="0"><animate attributeName="width" dur="${cycle}s" repeatCount="indefinite" values="0;0;${w};${w};0;0" keyTimes="${keyTimes}"/></rect></clipPath>`;
    body += `<text x="${x0}" y="40" class="m" font-size="${size}" fill="${C.silver}" clip-path="url(#t${i})">${esc(p)}</text>`;
    body += `<rect y="22" width="3" height="24" rx="1.5" fill="${C.accent}" opacity="0"><animate attributeName="x" dur="${cycle}s" repeatCount="indefinite" values="${x0};${x0};${x0 + w + 4};${x0 + w + 4};${x0};${x0}" keyTimes="${keyTimes}"/><animate attributeName="opacity" dur="${cycle}s" repeatCount="indefinite" values="0;1;1;1;0;0" keyTimes="${keyTimes}" calcMode="discrete"/></rect>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(phrases.join(" "))}">
<defs><style>${fontFaces}</style>${defs}</defs>
${body}
</svg>`;
}

/* ---------------- Section titles, like "Things I've shipped" ---------------- */
function title(file, a, b, label) {
  const W = 1280;
  const H = 120;
  return [
    file,
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(`${a} ${b}`)}">
<defs><style>${fontFaces}
@keyframes rise{from{transform:translateY(110%)}to{transform:none}}
@keyframes grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}
.t{animation:rise 1s ${ease} both}
.r{transform-origin:0 0;animation:grow 1.4s ${ease} .2s both}
</style><clipPath id="c"><rect y="20" width="${W}" height="84"/></clipPath></defs>
<text x="4" y="22" class="m" font-size="13" letter-spacing="3" fill="${C.accent}">${esc(label)}</text>
<g clip-path="url(#c)"><text class="t" x="0" y="96"><tspan class="a" font-size="72" fill="${C.white}">${esc(a)} </tspan><tspan class="s" font-size="78" fill="${C.accent}">${esc(b)}</tspan></text></g>
<rect class="r" x="4" y="114" width="${W - 8}" height="1" fill="${C.accent}" fill-opacity="0.45"/>
</svg>`,
  ];
}

/* ---------------- Project cards ---------------- */
function card({ index, kind, name, line, stack, shot, shotH }) {
  const W = 640;
  const H = 504;
  const sx = 28;
  const sy = 28;
  const sw = W - 56;
  const sh = 250;
  const lines = wrap(line, 58).slice(0, 2);
  let chipsX = 32;
  const chips = stack
    .map((t) => {
      const w = monoWidth(t, 11) + 22;
      const g = `<rect x="${chipsX}" y="${H - 52}" width="${w}" height="26" rx="13" fill="none" stroke="#ffebe4" stroke-opacity="0.16"/><text x="${chipsX + 11}" y="${H - 34.5}" class="m" font-size="11" fill="${C.silver2}">${esc(t)}</text>`;
      chipsX += w + 8;
      return chipsX < W - 24 ? g : "";
    })
    .join("");
  const ih = (sw * shotH) / 560;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(name)}: ${esc(line)}">
<defs>
<style>${fontFaces}
@keyframes pan{0%,12%{transform:translateY(0)}50%,62%{transform:translateY(-${Math.max(0, ih - sh + 26).toFixed(0)}px)}100%{transform:translateY(0)}}
.pan{animation:pan 12s ease-in-out infinite}
</style>
<clipPath id="win"><rect x="${sx}" y="${sy + 26}" width="${sw}" height="${sh - 26}" rx="0"/></clipPath>
<linearGradient id="shade" x1="0" y1="0" x2="0" y2="1"><stop offset="0.6" stop-color="${C.ink2}" stop-opacity="0"/><stop offset="1" stop-color="${C.ink2}" stop-opacity="0.85"/></linearGradient>
<linearGradient id="nm" x1="0" y1="0" x2="0" y2="1">${nameStops}</linearGradient>
${cardFrame(W, H, { cx: 0.5, cy: 0.35 })}
<!-- browser window with the real screenshot, slowly scrolling -->
<rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="12" fill="${C.ink}" stroke="#ffebe4" stroke-opacity="0.12"/>
<circle cx="${sx + 16}" cy="${sy + 13}" r="4" fill="${C.accent}"/><circle cx="${sx + 30}" cy="${sy + 13}" r="4" fill="#ffebe4" fill-opacity="0.18"/><circle cx="${sx + 44}" cy="${sy + 13}" r="4" fill="#ffebe4" fill-opacity="0.18"/>
<g clip-path="url(#win)"><image class="pan" href="${img(shot)}" x="${sx}" y="${sy + 26}" width="${sw}" height="${ih.toFixed(0)}" preserveAspectRatio="xMidYMin slice"/>
<rect x="${sx}" y="${sy + 26}" width="${sw}" height="${sh - 26}" fill="url(#shade)"/></g>
<text x="32" y="${sy + sh + 46}" class="m" font-size="13" fill="${C.accent}">${esc(index)}</text>
<text x="60" y="${sy + sh + 46}" class="m" font-size="12" letter-spacing="2" fill="${C.muted}">${esc(kind.toUpperCase())}</text>
<text x="30" y="${sy + sh + 96}" class="a" font-size="44" fill="url(#nm)">${esc(name.toUpperCase())}</text>
${lines.map((l, i) => `<text x="32" y="${sy + sh + 126 + i * 22}" class="e" font-size="15" fill="${C.silver2}">${esc(l)}</text>`).join("")}
${chips}
</svg>`;
}

/* ---------------- Experience & education ---------------- */
function experience() {
  const W = 1280;
  const H = 640;
  const jobs = [
    { when: "AUG 2025", role: "Cybersecurity & Network Trainee", org: "Mideast Communication Systems (MCS)", note: "Routing & switching, firewalls, Kali Linux, Nmap, Wireshark." },
    { when: "JUL 2025", role: "IT & Network Trainee", org: "PETROJET", note: "Network monitoring and security, domain servers, access control." },
    { when: "2025", role: "Ambassador Program", org: "Elsewedy University of Technology", note: "Representing the university to new students." },
    { when: "2024 — NOW", role: "Branch Coordinator", org: "Google Developer Student Club, SUTech", note: "Organising the developer community on campus." },
    { when: "2024 — NOW", role: "Vice President, Trips Committee", org: "SU TECH Student Union", note: "Planning and running university trips." },
  ];
  const x0 = 64;
  const top = 128;
  const step = 96;
  const rows = jobs
    .map((e, i) => {
      const y = top + i * step;
      return `<g style="animation:fade .8s ${ease} ${0.2 + i * 0.12}s both">
<circle cx="${x0 + 6}" cy="${y - 5}" r="6" fill="${i < 2 ? C.accent : C.ink2}" stroke="${C.accent}" stroke-width="2"/>
<text x="${x0 + 30}" y="${y}" class="m" font-size="12" letter-spacing="2" fill="${C.accent}">${esc(e.when)}</text>
<text x="${x0 + 30}" y="${y + 32}" class="a" font-size="26" fill="${C.white}">${esc(e.role.toUpperCase())}</text>
<text x="${x0 + 30}" y="${y + 56}" class="e" font-size="15" fill="${C.silver}">${esc(e.org)}<tspan fill="${C.muted}">  ·  ${esc(e.note)}</tspan></text>
</g>`;
    })
    .join("\n");
  const rx = 860;
  const block = (label, y, items, d) =>
    `<g style="animation:fade .8s ${ease} ${d}s both"><text x="${rx}" y="${y}" class="m" font-size="12" letter-spacing="2.5" fill="${C.accent}">${label}</text>` +
    items
      .map((it, i) => `<text x="${rx}" y="${y + 32 + i * 52}" class="e" font-size="15.5" fill="${C.white}">${esc(it[0])}</text><text x="${rx}" y="${y + 53 + i * 52}" class="e" font-size="13" fill="${C.silver2}">${esc(it[1])}</text>`)
      .join("") +
    `</g>`;
  const railEnd = top + (jobs.length - 1) * step;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Experience, education and certifications">
<defs>
<style>${fontFaces}
@keyframes fade{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes draw{from{transform:scaleY(0)}to{transform:scaleY(1)}}
@keyframes ride{from{transform:translateY(0)}to{transform:translateY(${railEnd - top + 10}px)}}
.rail{transform-origin:0 ${top - 10}px;animation:draw 2s ${ease} both}
.tip{animation:ride 2s ${ease} both}
</style>
${cardFrame(W, H, { cx: 0.05, cy: 0 })}
<text x="${x0}" y="70" class="m" font-size="12" letter-spacing="2.5" fill="${C.muted}">EXPERIENCE  ·  WHERE I&#8217;VE WORKED</text>
<line x1="${x0 + 6}" x2="${x0 + 6}" y1="${top - 10}" y2="${railEnd}" stroke="#ffebe4" stroke-opacity="0.12" stroke-width="2"/>
<line class="rail" x1="${x0 + 6}" x2="${x0 + 6}" y1="${top - 10}" y2="${railEnd}" stroke="${C.accent}" stroke-width="2"/>
<circle class="tip" cx="${x0 + 6}" cy="${top - 10}" r="5" fill="${C.accent}"><animate attributeName="r" values="5;8;5" dur="2s" repeatCount="indefinite"/></circle>
${rows}
<line x1="${rx - 44}" x2="${rx - 44}" y1="56" y2="${H - 56}" stroke="#ffebe4" stroke-opacity="0.08"/>
${block("EDUCATION", 70, [
  ["BTech Computer Science — Network & Cybersecurity", "Elsewedy University of Technology · 2024–2028"],
  ["Dual-degree certificate", "Amity University Dubai"],
], 0.5)}
${block("CERTIFICATES", 262, [
  ["Cybersecurity Training Program", "Sprints · 2025"],
  ["ESB: Entrepreneurship & Small Business", "Certiport (Pearson VUE) · 2025"],
], 0.7)}
${block("HIGHLIGHTS", 454, [
  ["ARIIF 2025 national finalist", "Team lead, SU Robo"],
  ["NASA Space Apps Cairo 2026", "Faddanko, satellite data for farmers"],
], 0.9)}
</svg>`;
}

const cards = [
  {
    file: "card-surobo.svg",
    index: "01",
    kind: "Robotics · Team lead",
    name: "SU Robo",
    shot: "surobo.webp",
    shotH: 350,
    line: "A campus delivery robot: order from an app, it drives across campus and opens only for the buyer's face.",
    stack: ["ESP32", "React Native", "Node.js", "Socket.IO", "ArcFace"],
  },
  {
    file: "card-faddanko.svg",
    index: "02",
    kind: "AgriTech · Data",
    name: "Faddanko",
    shot: "faddanko.webp",
    shotH: 350,
    line: "Satellite climate data and the FAO-56 water model, turned into irrigation advice for Egyptian farmers.",
    stack: ["NASA Earthdata", "Node.js", "PostgreSQL", "Python", "PWA"],
  },
  {
    file: "card-delivereats.svg",
    index: "03",
    kind: "Marketplace · Real-time",
    name: "DeliverEats",
    shot: "delivereats.webp",
    shotH: 296,
    line: "Multi-restaurant delivery: strict order state machine, rider dispatch by distance, surge pricing, split payments.",
    stack: ["Laravel 11", "Redis", "Pusher"],
  },
  {
    file: "card-clients.svg",
    index: "04",
    kind: "Client work · Business systems",
    name: "4K Gym & more",
    shot: "gym.webp",
    shotH: 299,
    line: "Gym management, sales & inventory, field service with a reps' app, and an education CRM, for real businesses.",
    stack: ["Next.js", "React", "Express", "PostgreSQL", "Expo"],
  },
];

const titles = [title("title-work.svg", "THINGS I'VE", "shipped", "SELECTED WORK"), title("title-tools.svg", "TOOLS I", "ship with", "STACK")];

writeFileSync("assets/header.svg", header());
writeFileSync("assets/typing.svg", typing());
writeFileSync("assets/experience.svg", experience());
for (const [f, svg] of titles) writeFileSync(`assets/${f}`, svg);
for (const c of cards) writeFileSync(`assets/${c.file}`, card(c));
console.log("built header, typing, experience, titles and", cards.length, "cards");
