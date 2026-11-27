// Draws assets/stats.svg from the GitHub GraphQL API. Runs daily in Actions (see .github/workflows/stats.yml).
// Local run: GH_TOKEN=$(gh auth token) node scripts/stats.mjs
import { writeFileSync } from "node:fs";
import { C, chromeStops, esc, fontFaces } from "./lib.mjs";

const login = process.env.PROFILE_LOGIN || "youssefRgae";
const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
if (!token) throw new Error("Set GITHUB_TOKEN or GH_TOKEN");

const query = `query($login:String!){
  user(login:$login){
    contributionsCollection{ contributionCalendar{ totalContributions weeks{ contributionDays{ contributionCount date } } } }
    repositories(ownerAffiliations:OWNER, privacy:PUBLIC, isFork:false, first:100){
      totalCount
      nodes{ stargazerCount languages(first:10, orderBy:{field:SIZE, direction:DESC}){ edges{ size node{ name } } } }
    }
  }
}`;

const res = await fetch("https://api.github.com/graphql", {
  method: "POST",
  headers: { Authorization: `bearer ${token}`, "Content-Type": "application/json", "User-Agent": "profile-stats" },
  body: JSON.stringify({ query, variables: { login } }),
});
const json = await res.json();
if (json.errors) throw new Error(JSON.stringify(json.errors));
const u = json.data.user;

const cal = u.contributionsCollection.contributionCalendar;
const days = cal.weeks.flatMap((w) => w.contributionDays);
const total = cal.totalContributions;

// Streaks
let longest = 0;
let run = 0;
for (const d of days) {
  run = d.contributionCount > 0 ? run + 1 : 0;
  longest = Math.max(longest, run);
}
let current = 0;
for (let i = days.length - 1; i >= 0; i--) {
  if (days[i].contributionCount > 0) current++;
  else if (i === days.length - 1) continue; // today may still be empty
  else break;
}

// Languages by bytes across public repos
const bytes = new Map();
let stars = 0;
for (const r of u.repositories.nodes) {
  stars += r.stargazerCount;
  for (const e of r.languages.edges) bytes.set(e.node.name, (bytes.get(e.node.name) || 0) + e.size);
}
const sum = [...bytes.values()].reduce((a, b) => a + b, 0) || 1;
const langs = [...bytes.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([n, b]) => ({ n, p: b / sum }));

// ---- Draw ----
const W = 1280;
const H = 260;
const fmt = (n) => n.toLocaleString("en-US");
// Streaks and contribution totals are logged but not drawn: the public calendar undercounts private work.
const big = [
  { v: fmt(u.repositories.totalCount), l: "Public repos" },
  { v: fmt(bytes.size), l: "Languages" },
  { v: "6", l: "Systems built" },
  { v: "2", l: "Competition finals" },
];

const langX = 760;
let acc = 0;
const langBar = langs
  .map((l, i) => {
    const w = (W - 36 - langX) * l.p;
    const shade = ["#f6f7f9", "#c9ccd2", "#a3a7af", "#7d818a", "#55585f"][i];
    const g = `<rect x="${(langX + acc).toFixed(1)}" y="84" width="${Math.max(0, w - 2).toFixed(1)}" height="10" rx="5" fill="${shade}"/>`;
    acc += w;
    return g;
  })
  .join("");
const langRows = langs
  .map((l, i) => {
    const shade = ["#f6f7f9", "#c9ccd2", "#a3a7af", "#7d818a", "#55585f"][i];
    const y = 128 + i * 26;
    return `<circle cx="${langX + 5}" cy="${y - 4}" r="4" fill="${shade}"/><text x="${langX + 18}" y="${y}" class="m" font-size="13" fill="${C.silver}">${esc(l.n)}</text><text x="${W - 36}" y="${y}" text-anchor="end" class="m" font-size="13" fill="${C.muted}">${(l.p * 100).toFixed(1)}%</text>`;
  })
  .join("");

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${fmt(total)} contributions in the last year, longest streak ${longest} days">
<defs>
<style>${fontFaces}</style>
<linearGradient id="chrome" x1="0" y1="0" x2="0" y2="1">${chromeStops}</linearGradient>
<linearGradient id="chromeH" x1="0" y1="0" x2="1" y2="1">${chromeStops}</linearGradient>
<radialGradient id="glow" cx="0.2" cy="0" r="0.8"><stop offset="0" stop-color="#fff" stop-opacity="0.08"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
</defs>
<rect width="${W}" height="${H}" rx="22" fill="${C.ink2}"/>
<rect width="${W}" height="${H}" rx="22" fill="url(#glow)"/>
<rect x="0.75" y="0.75" width="${W - 1.5}" height="${H - 1.5}" rx="21.5" fill="none" stroke="url(#chromeH)" stroke-opacity="0.45" stroke-width="1.5"/>
<text x="36" y="52" class="m" font-size="12" letter-spacing="2.5" fill="${C.muted}">AT A GLANCE  ·  UPDATED DAILY</text>
${big
  .map(
    (b, i) =>
      `<text x="${36 + i * 175}" y="132" class="u" font-size="40" fill="url(#chrome)">${b.v}</text><text x="${36 + i * 175}" y="160" class="m" font-size="11" letter-spacing="0.6" fill="${C.muted}">${esc(b.l.toUpperCase())}</text>`,
  )
  .join("")}
<text x="${langX}" y="52" class="m" font-size="12" letter-spacing="2.5" fill="${C.muted}">TOP LANGUAGES · PUBLIC REPOS</text>
${langBar}
${langRows}
<text x="36" y="${H - 44}" class="m" font-size="13" fill="${C.silver2}">Currently building: Eduverse CRM (React 19, Express 5, PostgreSQL)</text>
</svg>`;

writeFileSync("assets/stats.svg", svg);
console.log({ total, current, longest, repos: u.repositories.totalCount, stars, langs: langs.map((l) => l.n) });
