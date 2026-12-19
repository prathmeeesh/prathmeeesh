#!/usr/bin/env node
// Renders assets/generated/*.svg from public GitHub data: the contribution
// calendar of the last year, streaks, and the language mix of public,
// non-fork repositories. Nothing is estimated: no data, no numbers.
//
//   GITHUB_TOKEN=... PROFILE_LOGIN=prathmeeesh node scripts/generate-profile-assets.mjs
//   node scripts/generate-profile-assets.mjs --placeholder
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";

const OUT_DIR = fileURLToPath(new URL("../assets/generated/", import.meta.url));
const FONT = `"Segoe UI", -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif`;
const MONO = `"SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace`;

export const THEMES = {
  dark: {
    bg: "#0b1020", panel: "#111a33", border: "#22305a", text: "#e6edf7", muted: "#93a3c0",
    accent: "#22d3ee", accent2: "#a78bfa",
    levels: ["#17213f", "#0e4a63", "#0b7490", "#06b6d4", "#67e8f9"]
  },
  light: {
    bg: "#f7f9fc", panel: "#ffffff", border: "#d6deec", text: "#0f172a", muted: "#4b5873",
    accent: "#0e7490", accent2: "#6d28d9",
    levels: ["#e6ecf5", "#a5e4f0", "#4cc3dc", "#0e7490", "#134e5e"]
  }
};

const LEVEL = { NONE: 0, FIRST_QUARTILE: 1, SECOND_QUARTILE: 2, THIRD_QUARTILE: 3, FOURTH_QUARTILE: 4 };
const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const fmt = (n) => Number(n).toLocaleString("en-GB");

const QUERY = `query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount contributionLevel } }
      }
    }
    repositories(first: 100, ownerAffiliations: OWNER, privacy: PUBLIC, isFork: false) {
      totalCount
      nodes { languages(first: 10, orderBy: { field: SIZE, direction: DESC }) { edges { size node { name color } } } }
    }
  }
}`;

export async function fetchProfile(login, token) {
  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `bearer ${token}`, "Content-Type": "application/json", "User-Agent": "profile-assets" },
    body: JSON.stringify({ query: QUERY, variables: { login } })
  });
  if (!response.ok) throw new Error(`GitHub GraphQL returned ${response.status}`);
  const body = await response.json();
  if (body.errors?.length || !body.data?.user) throw new Error(`GitHub GraphQL error: ${body.errors?.[0]?.message ?? "no user"}`);
  return summarise(body.data.user);
}

export function summarise(user) {
  const calendar = user.contributionsCollection.contributionCalendar;
  const weeks = calendar.weeks.map((week) =>
    week.contributionDays.map((day) => ({ date: day.date, count: day.contributionCount, level: LEVEL[day.contributionLevel] ?? 0 }))
  );
  const days = weeks.flat();
  let longest = 0;
  let run = 0;
  for (const day of days) {
    run = day.count > 0 ? run + 1 : 0;
    longest = Math.max(longest, run);
  }
  // Today may have no contributions yet, so the current streak may end yesterday.
  let index = days.length - 1;
  if (index >= 0 && days[index].count === 0) index -= 1;
  let current = 0;
  while (index >= 0 && days[index].count > 0) {
    current += 1;
    index -= 1;
  }
  const bytes = new Map();
  for (const repo of user.repositories.nodes) {
    for (const edge of repo.languages.edges) {
      const entry = bytes.get(edge.node.name) ?? { name: edge.node.name, color: edge.node.color ?? "#8b949e", size: 0 };
      entry.size += edge.size;
      bytes.set(edge.node.name, entry);
    }
  }
  const languages = [...bytes.values()].sort((a, b) => b.size - a.size);
  const totalBytes = languages.reduce((sum, item) => sum + item.size, 0);
  const top = languages.slice(0, 6).map((item) => ({ ...item, share: totalBytes ? item.size / totalBytes : 0 }));
  const rest = languages.slice(6).reduce((sum, item) => sum + item.size, 0);
  if (rest > 0) top.push({ name: "Other", color: "#8b949e", size: rest, share: rest / totalBytes });
  return {
    total: calendar.totalContributions,
    weeks,
    activeDays: days.filter((day) => day.count > 0).length,
    current,
    longest,
    repositories: user.repositories.totalCount,
    languages: top
  };
}

function frame(t, width, height, title, desc, body, style = "") {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="title desc">
<title id="title">${esc(title)}</title>
<desc id="desc">${esc(desc)}</desc>
<style>
text { font-family: ${FONT}; }
.mono { font-family: ${MONO}; }
${style}
</style>
<rect x="0.5" y="0.5" width="${width - 1}" height="${height - 1}" rx="14" fill="${t.bg}" stroke="${t.border}"/>
${body}
</svg>
`;
}

// The signature graphic: each of the year's most active weeks becomes a packet
// that leaves its column of the contribution grid and travels to deployment.
export function renderPipeline(data, t) {
  const width = 960;
  const height = 270;
  const cell = 11;
  const gap = 3;
  const weeks = data?.weeks ?? Array.from({ length: 53 }, () => Array.from({ length: 7 }, () => ({ level: 0, count: 0 })));
  const gridWidth = weeks.length * (cell + gap) - gap;
  const x0 = Math.round((width - gridWidth) / 2);
  const y0 = 60;
  const trackY = 196;
  const stages = [
    { x: 96, label: "Source" },
    { x: 356, label: "Build" },
    { x: 616, label: "Test" },
    { x: 876, label: "Deploy" }
  ];
  const cells = [];
  const busiest = [];
  weeks.forEach((week, w) => {
    let best = null;
    week.forEach((day, d) => {
      const x = x0 + w * (cell + gap);
      const y = y0 + d * (cell + gap);
      cells.push(`<rect x="${x}" y="${y}" width="${cell}" height="${cell}" rx="2.5" fill="${t.levels[day.level]}"/>`);
      if (day.count > 0 && (!best || day.count > best.count)) best = { x: x + cell / 2, y: y + cell / 2, count: day.count };
    });
    const total = week.reduce((sum, day) => sum + day.count, 0);
    if (best && total > 0) busiest.push({ ...best, total });
  });
  const packets = busiest.sort((a, b) => b.total - a.total).slice(0, 10).sort((a, b) => a.x - b.x);
  const duration = 7;
  const keyframes = [];
  const marks = [];
  packets.forEach((p, i) => {
    const dx = (stages[3].x - p.x).toFixed(1);
    const dy = (trackY - p.y).toFixed(1);
    keyframes.push(`@keyframes p${i} { 0% { transform: translate(0px, 0px); opacity: 0; } 6% { opacity: 1; } 28% { transform: translate(0px, ${dy}px); } 90% { transform: translate(${dx}px, ${dy}px); opacity: 1; } 100% { transform: translate(${dx}px, ${dy}px); opacity: 0; } }
.p${i} { animation: p${i} ${duration}s cubic-bezier(.45,.05,.35,1) ${(-(i * duration) / Math.max(packets.length, 1)).toFixed(2)}s infinite; }`);
    marks.push(`<circle cx="${p.x}" cy="${p.y}" r="7" fill="none" stroke="${t.accent}" stroke-opacity="0.55" stroke-width="1.5"/>`);
    marks.push(`<circle class="pk p${i}" cx="${p.x}" cy="${p.y}" r="4" fill="${i % 2 ? t.accent2 : t.accent}"/>`);
  });
  const stageNodes = stages.map((s, i) => `<g>
<circle cx="${s.x}" cy="${trackY}" r="${i === 3 ? 10 : 7}" fill="${t.panel}" stroke="${i === 3 ? t.accent2 : t.accent}" stroke-width="2"/>
<text x="${s.x}" y="${trackY + 30}" text-anchor="middle" font-size="13" fill="${t.muted}" class="mono">${s.label}</text>
</g>`).join("\n");
  const summary = data
    ? `${fmt(data.total)} contributions in the last year`
    : "Contribution data appears after the Profile assets workflow runs";
  const note = data
    ? `Each packet is one of the ${packets.length} most active weeks, leaving its column of the year.`
    : "No numbers are shown until real data has been fetched.";
  const body = `<text x="32" y="38" font-size="17" font-weight="600" fill="${t.text}">Contribution pipeline</text>
<text x="${width - 32}" y="38" font-size="13" text-anchor="end" fill="${t.muted}">${esc(summary)}</text>
${cells.join("\n")}
<defs><linearGradient id="track" gradientUnits="userSpaceOnUse" x1="${stages[0].x}" y1="0" x2="${stages[3].x}" y2="0"><stop offset="0" stop-color="${t.accent}"/><stop offset="1" stop-color="${t.accent2}"/></linearGradient></defs>
<line x1="${stages[0].x}" y1="${trackY}" x2="${stages[3].x}" y2="${trackY}" stroke="url(#track)" stroke-width="3" stroke-linecap="round" stroke-opacity="0.8"/>
${stageNodes}
${marks.join("\n")}
<text x="32" y="${height - 14}" font-size="12" fill="${t.muted}">${esc(note)}</text>`;
  const style = `${keyframes.join("\n")}
@media (prefers-reduced-motion: reduce) { .pk { animation: none; } }`;
  const desc = data
    ? `${summary}. Current streak ${data.current} days, longest ${data.longest} days. The most active weeks are highlighted and travel from source to deployment.`
    : summary;
  return frame(t, width, height, "Contribution pipeline", desc, body, style);
}

export function renderStats(data, t) {
  const width = 960;
  const height = 196;
  const tiles = [
    ["Contributions, last year", data ? fmt(data.total) : "—"],
    ["Current streak", data ? `${data.current} ${data.current === 1 ? "day" : "days"}` : "—"],
    ["Longest streak", data ? `${data.longest} ${data.longest === 1 ? "day" : "days"}` : "—"],
    ["Public repositories", data ? fmt(data.repositories) : "—"]
  ];
  const tileWidth = 212;
  const tileGap = 16;
  const tx0 = 32;
  const tileSvg = tiles.map(([label, value], i) => {
    const x = tx0 + i * (tileWidth + tileGap);
    return `<rect x="${x}" y="24" width="${tileWidth}" height="76" rx="10" fill="${t.panel}" stroke="${t.border}"/>
<text x="${x + 16}" y="58" font-size="24" font-weight="650" fill="${t.text}">${esc(value)}</text>
<text x="${x + 16}" y="84" font-size="12.5" fill="${t.muted}">${esc(label)}</text>`;
  }).join("\n");
  let bar = "";
  let legend = "";
  const barX = 32;
  const barW = width - 64;
  if (data?.languages.length) {
    let x = barX;
    const parts = [];
    data.languages.forEach((lang, i) => {
      const w = i === data.languages.length - 1 ? barX + barW - x : Math.max(2, lang.share * barW);
      parts.push(`<rect x="${x.toFixed(1)}" y="128" width="${Math.max(0, w - 2).toFixed(1)}" height="10" rx="3" fill="${lang.color}"/>`);
      x += w;
    });
    bar = parts.join("\n");
    let lx = barX;
    legend = data.languages.map((lang) => {
      const label = `${lang.name} ${(lang.share * 100).toFixed(1)}%`;
      const item = `<circle cx="${lx + 5}" cy="164" r="5" fill="${lang.color}"/><text x="${lx + 16}" y="168" font-size="12.5" fill="${t.text}">${esc(label)}</text>`;
      lx += 30 + label.length * 6.6;
      return item;
    }).join("\n");
  } else {
    bar = `<rect x="${barX}" y="128" width="${barW}" height="10" rx="3" fill="${t.levels[0]}"/>`;
    legend = `<text x="${barX}" y="168" font-size="12.5" fill="${t.muted}">Language mix of public repositories appears after the Profile assets workflow runs.</text>`;
  }
  const body = `${tileSvg}
<text x="${barX}" y="120" font-size="12.5" fill="${t.muted}">Languages by code size, public non-fork repositories</text>
${bar}
${legend}`;
  const desc = data
    ? `${fmt(data.total)} contributions in the last year; current streak ${data.current} days; longest streak ${data.longest} days; ${data.repositories} public repositories. Languages: ${data.languages.map((l) => `${l.name} ${(l.share * 100).toFixed(1)}%`).join(", ")}.`
    : "Statistics appear after the Profile assets workflow runs.";
  return frame(t, width, height, "GitHub activity summary", desc, body);
}

export function writeAll(data) {
  mkdirSync(OUT_DIR, { recursive: true });
  for (const [name, theme] of Object.entries(THEMES)) {
    writeFileSync(`${OUT_DIR}pipeline-${name}.svg`, renderPipeline(data, theme));
    writeFileSync(`${OUT_DIR}stats-${name}.svg`, renderStats(data, theme));
  }
}

async function main() {
  if (process.argv.includes("--placeholder")) {
    writeAll(null);
    return;
  }
  const token = process.env.GITHUB_TOKEN;
  const login = process.env.PROFILE_LOGIN;
  if (!token || !login) throw new Error("GITHUB_TOKEN and PROFILE_LOGIN are required");
  writeAll(await fetchProfile(login, token));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    console.error(error.message);
    process.exit(1);
  });
}
