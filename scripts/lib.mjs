import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const b64 = (dir, f) => readFileSync(join(here, dir, f)).toString("base64");

// The portfolio's own fonts, subset to Latin and embedded, so the SVGs render the same everywhere
// (GitHub serves them as images, which cannot load web fonts from outside).
export const fontFaces = `
@font-face{font-family:'A';src:url(data:font/woff2;base64,${b64("fonts", "anton.woff2")}) format('woff2')}
@font-face{font-family:'S';font-style:italic;src:url(data:font/woff2;base64,${b64("fonts", "serif-italic.woff2")}) format('woff2')}
@font-face{font-family:'E';font-weight:500;src:url(data:font/woff2;base64,${b64("fonts", "epilogue-500.woff2")}) format('woff2')}
@font-face{font-family:'M';font-weight:500;src:url(data:font/woff2;base64,${b64("fonts", "mono-500.woff2")}) format('woff2')}
.a{font-family:'A',Impact,sans-serif}
.s{font-family:'S',Georgia,serif;font-style:italic}
.e{font-family:'E',system-ui,sans-serif;font-weight:500}
.m{font-family:'M',ui-monospace,monospace;font-weight:500}
`;

/** A small WebP from scripts/img as a data URL. */
export const img = (f) => `data:image/webp;base64,${b64("img", f)}`;

// Same tokens as the portfolio (globals.css)
export const C = {
  ink: "#0a0707",
  ink2: "#120d0c",
  ink3: "#1c1312",
  accent: "#ff3b2f",
  deep: "#b3121c",
  white: "#fbf7f4",
  silver: "#f1e9e4",
  silver2: "#b9a8a2",
  muted: "#8f7c77",
  line: "rgba(255,235,228,0.10)",
};

/** White into blush into crimson, like the giant name in the site's footer. */
export const nameStops = `
  <stop offset="0" stop-color="#ffffff"/>
  <stop offset="0.55" stop-color="#f3dcd6"/>
  <stop offset="1" stop-color="#ff7a6e"/>`;

/** Kept for stats.mjs: the card border gradient. */
export const chromeStops = `
  <stop offset="0" stop-color="#ff3b2f"/>
  <stop offset="0.5" stop-color="#ff3b2f" stop-opacity="0.15"/>
  <stop offset="1" stop-color="#ff3b2f" stop-opacity="0.5"/>`;

/** A dark card with a crimson glow and a crimson hairline border. Closes <defs>. */
export const cardFrame = (W, H, glow = { cx: 0.85, cy: 0.05 }) => `
<radialGradient id="cg" cx="${glow.cx}" cy="${glow.cy}" r="0.9"><stop offset="0" stop-color="${C.accent}" stop-opacity="0.16"/><stop offset="1" stop-color="${C.accent}" stop-opacity="0"/></radialGradient>
<linearGradient id="cb" x1="0" y1="0" x2="1" y2="1">${chromeStops}</linearGradient>
</defs>
<rect width="${W}" height="${H}" rx="22" fill="${C.ink2}"/>
<rect width="${W}" height="${H}" rx="22" fill="url(#cg)"/>
<rect x="0.75" y="0.75" width="${W - 1.5}" height="${H - 1.5}" rx="21.5" fill="none" stroke="url(#cb)" stroke-opacity="0.55" stroke-width="1.5"/>`;

export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** JetBrains Mono advances 0.6em per character. */
export const monoWidth = (text, size) => text.length * size * 0.6;

export function wrap(text, max) {
  const words = text.split(" ");
  const lines = [];
  let cur = "";
  for (const w of words) {
    if ((cur + " " + w).trim().length > max) {
      lines.push(cur.trim());
      cur = w;
    } else cur += " " + w;
  }
  if (cur.trim()) lines.push(cur.trim());
  return lines;
}
