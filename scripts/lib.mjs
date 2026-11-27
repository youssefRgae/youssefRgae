import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const font = (f) => readFileSync(join(here, "fonts", f)).toString("base64");

// Fonts are embedded so the SVGs render the same on every machine (GitHub serves them as images).
export const fontFaces = `
@font-face{font-family:'U';font-weight:800;src:url(data:font/woff;base64,${font("unbounded-800.woff")}) format('woff')}
@font-face{font-family:'M';font-weight:500;src:url(data:font/woff;base64,${font("geist-mono-500.woff")}) format('woff')}
.u{font-family:'U',sans-serif;font-weight:800}
.m{font-family:'M',ui-monospace,monospace;font-weight:500}
`;

export const C = {
  ink: "#050505",
  ink2: "#0b0b0c",
  ink3: "#131315",
  silver: "#d8dbe0",
  silver2: "#a3a7af",
  muted: "#6e717a",
  white: "#f6f7f9",
  line: "rgba(255,255,255,0.09)",
};

export const chromeStops = `
  <stop offset="0" stop-color="#ffffff"/>
  <stop offset="0.22" stop-color="#d6d9de"/>
  <stop offset="0.48" stop-color="#7d818a"/>
  <stop offset="0.62" stop-color="#f1f2f4"/>
  <stop offset="0.8" stop-color="#9a9ea6"/>
  <stop offset="1" stop-color="#e6e8eb"/>`;

export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Geist Mono advances ~0.6em per character. */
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
