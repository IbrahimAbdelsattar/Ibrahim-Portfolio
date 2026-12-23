/**
 * Live, animated 3D contribution art for the GitHub profile README.
 * READMEs run no JavaScript, so geometry is projected here and all motion is CSS inside the SVG.
 */
import { GLYPHS } from "./skylineGlyphs.ts";

export interface Day { date: string; count: number }
export interface SkylineOptions { theme?: "dark" | "light"; mobile?: boolean; still?: boolean; now?: Date }

const PALETTES = {
  dark: { bg0: "#091B31", bg1: "#0F2A4B", line: "#244873", ink: "#E7F0FA", body: "#A9C4E0", mute: "#7BA4D0",
    side: "#123A69", ramp: ["#14304F", "#25507F", "#3F74AE", "#7BA4D0", "#E7F0FA"], sig: "#FFB46A", sigL: "#B8722F", sigR: "#E0924A" },
  light: { bg0: "#F6FAFE", bg1: "#E3EDF8", line: "#C3D6EA", ink: "#0D2440", body: "#38587C", mute: "#4A73A3",
    side: "#3E6AA0", ramp: ["#D8E5F3", "#A9C5E3", "#7BA4D0", "#2E5E99", "#0D2440"], sig: "#E8752B", sigL: "#A94C12", sigR: "#CB5F1C" },
};
type Palette = typeof PALETTES.dark;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const r1 = (v: number) => String(Math.round(v * 10) / 10 + 0);
const plural = (n: number, word: string) => `${word}${n === 1 ? "" : "s"}`;
const mix = (a: string, b: string, k: number) => "#" + [1, 3, 5].map(i =>
  Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, "0")).join("");

export function summarize(days: Day[]) {
  const total = days.reduce((sum, d) => sum + d.count, 0);
  let run = 0, longest = 0;
  for (const d of days) { run = d.count ? run + 1 : 0; longest = Math.max(longest, run); }
  // An empty today does not break a streak until the day is over.
  let i = days.length - 1, streak = 0;
  if (i >= 0 && !days[i].count) i--;
  while (i >= 0 && days[i].count) { streak++; i--; }
  const best = days.reduce((a, b) => (b.count > a.count ? b : a), days[0]);
  return { total, longest, streak, best, today: days[days.length - 1].count,
    week: days.slice(-7).reduce((sum, d) => sum + d.count, 0) };
}

/** Text as outlined glyphs; each glyph is defined once and reused. */
class Type {
  private used = new Map<string, string>();
  width(weight: number, s: string, size: number) {
    return [...s].reduce((w, c) => w + GLYPHS[weight][c][0], 0) * size / 1000;
  }
  text(weight: number, s: string, size: number, x: number, y: number, fill: string, anchor: "start" | "middle" | "end" = "start") {
    const start = x - this.width(weight, s, size) * { start: 0, middle: .5, end: 1 }[anchor];
    let at = 0, uses = "";
    for (const c of s) {
      const [advance, d] = GLYPHS[weight][c], id = `g${weight}-${c.charCodeAt(0)}`;
      if (d) { this.used.set(id, d); uses += `<use href="#${id}" x="${at}"/>`; }
      at += advance;
    }
    const k = size / 1000;
    return `<g fill="${fill}" transform="translate(${r1(start)} ${r1(y)}) scale(${k} ${-k})">${uses}</g>`;
  }
  defs() { return [...this.used].map(([id, d]) => `<path id="${id}" d="${d}"/>`).join(""); }
}

/** Orthographic camera: the vertical axis stays vertical, so a bar can grow with a plain scaleY. */
function camera(theta: number, elevation: number, cx: number, cy: number) {
  const t = theta * Math.PI / 180, e = elevation * Math.PI / 180;
  const ct = Math.cos(t), st = Math.sin(t), se = Math.sin(e);
  const at = (x: number, y: number) => [cx + x * ct - y * st, cy + (x * st + y * ct) * se];
  return { at, block(size: number) {
    const L = [size * ct, size * st * se], R = [size * st, -size * ct * se];
    return { css: `.L{transform:matrix(${r3(L[0])},${r3(L[1])},0,-1,${r3(-L[0])},${r3(-L[1])})}.R{transform:matrix(${r3(R[0])},${r3(R[1])},0,-1,0,0)}`,
      top: `M0 0L${r1(-L[0])} ${r1(-L[1])}L${r1(R[0] - L[0])} ${r1(R[1] - L[1])}L${r1(R[0])} ${r1(R[1])}Z`,
      centre: [(R[0] - L[0]) / 2, (R[1] - L[1]) / 2] };
  } };
}
const r3 = (v: number) => String(Math.round(v * 1000) / 1000);

function fills(p: Palette) {
  return p.ramp.map((c, i) => `.c${i}{fill:${c}}.l${i}{fill:${mix(c, p.side, .5)}}.r${i}{fill:${mix(c, p.side, .26)}}`).join("")
    + `.c5{fill:${p.sig}}.l5{fill:${p.sigL}}.r5{fill:${p.sigR}}`;
}

function bar(x: number, y: number, h: number, level: number, delay = "") {
  const H = r1(h);
  return `<g transform="translate(${r1(x)} ${r1(y)})"${delay}><g class="L"><rect class="s l${level}" width="1" height="${H}"/></g>`
    + `<g class="R"><rect class="s r${level}" width="1" height="${H}"/></g><use href="#top" class="t c${level}" style="--h:${H}px"/></g>`;
}

/** The pulsing marker that stands on today's bar. */
function beacon(p: Palette, x: number, y: number, h: number, size: number) {
  return `<g transform="translate(${r1(x)} ${r1(y)})" fill="none" stroke="${p.sig}"><ellipse class="ring" rx="${size}" ry="${r1(size * .53)}" stroke-width="1.6"/>`
    + `<ellipse class="ring late" rx="${size}" ry="${r1(size * .53)}" stroke-width="1.6"/>`
    + `<path class="beam" d="M0 ${r1(-h)}V${r1(-h - 34)}" stroke-width="2" stroke-linecap="round"/><circle class="tip" cy="${r1(-h - 38)}" r="4" fill="${p.sig}" stroke="none"/></g>`;
}
const BEACON_CSS = "@keyframes ring{0%{transform:scale(.5);opacity:1}100%{transform:scale(3);opacity:0}}@keyframes tip{50%{opacity:.35}}"
  + ".ring{animation:ring 2.8s ease-out infinite}.late{animation-delay:1.4s}.tip{animation:tip 1.4s ease-in-out infinite}";
// Browsers do not pass the reduced-motion setting into <img>, so the README asks for a still by URL.
const STILL_CSS = "*{animation:none!important}.ring{opacity:.5}";

function frame(w: number, h: number, p: Palette, type: Type, title: string, desc: string, css: string, body: string, defs: string, still: boolean) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-labelledby="a b"><title id="a">${title}</title><desc id="b">${desc}</desc>`
    + `<style>${fills(p)}${css}${BEACON_CSS}${still ? STILL_CSS : `@media(prefers-reduced-motion:reduce){${STILL_CSS}}`}</style><defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="${p.bg0}"/><stop offset="1" stop-color="${p.bg1}"/></linearGradient>`
    + `<linearGradient id="fade" x2="0" y2="1"><stop offset=".72" stop-color="${p.bg0}"/><stop offset="1" stop-color="${p.bg0}" stop-opacity="0"/></linearGradient>`
    + `<clipPath id="clip"><rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="15"/></clipPath>${defs}${type.defs()}</defs>`
    + `<rect x=".5" y=".5" width="${w - 1}" height="${h - 1}" rx="16" fill="url(#bg)" stroke="${p.line}"/>${body}</svg>`;
}

function updated(now: Date) {
  const f = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Cairo", day: "numeric", month: "numeric", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
  const part = Object.fromEntries(f.formatToParts(now).map(x => [x.type, x.value]));
  return `Live, updated ${Number(part.day)} ${MONTHS[Number(part.month) - 1]} at ${part.hour}:${part.minute} Cairo time`;
}

function levels(days: Day[]) {
  const active = days.map(d => d.count).filter(Boolean).sort((a, b) => a - b);
  const q = (f: number) => active[Math.min(active.length - 1, Math.floor(active.length * f))] ?? 1;
  const cuts = [q(.35), q(.7), q(.93)], peak = q(.985);
  return { level: (c: number) => (c ? 1 + cuts.filter(k => c > k).length : 0),
    height: (c: number, max: number) => (c ? 5 + max * Math.min(1.12, c / peak) ** .72 : 0) };
}

/** The whole year: the camera follows the build week by week, then pulls back to show today. */
export function renderYear(days: Day[], { theme = "dark", mobile = false, still = false, now = new Date() }: SkylineOptions = {}) {
  const p = PALETTES[theme], type = new Type(), sum = summarize(days), scale = levels(days);
  const T = 20, SWEEP = 9;
  const [W, H, step, zoom, focus] = mobile ? [400, 440, 11.6, 1.3, [200, 312]] : [880, 470, 14.4, 1.5, [450, 345]];
  const cam = mobile ? camera(24, 34, 66, 246) : camera(17, 32, 74, 222);
  const size = step - 2.4, block = cam.block(size);
  const lead = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  const allWeeks = Math.ceil((days.length + lead) / 7), cut = mobile ? allWeeks - 26 : 0, weeks = allWeeks - cut;

  const columns: string[] = Array.from({ length: weeks }, () => "");
  const cumulative: number[] = Array(weeks).fill(0);
  let floor = "", running = 0, month = "", marker = "", labels = "";
  days.forEach((d, i) => {
    running += d.count;
    const w = Math.floor((i + lead) / 7) - cut, wd = (i + lead) % 7;
    if (w < 0) return;
    cumulative[w] = running;
    const [x, y] = cam.at(w * step + size, wd * step + size), last = i === days.length - 1;
    floor += `<use href="#top" x="${r1(x)}" y="${r1(y)}"/>`;
    if (d.count) columns[w] += bar(x, y, scale.height(d.count, mobile ? 78 : 96), last ? 5 : scale.level(d.count));
    if (last) marker = beacon(p, x + block.centre[0], y + block.centre[1], scale.height(d.count, mobile ? 78 : 96), 8);
    if (d.date.slice(0, 7) !== month && Number(d.date.slice(8)) <= 7) {
      month = d.date.slice(0, 7);
      const [lx, ly] = cam.at(w * step, 7 * step + 9);
      if (w < weeks - 1) labels += type.text(400, MONTHS[Number(month.slice(5)) - 1], 12, lx - 4, ly + 9, p.mute);
    }
  });

  const at = (w: number) => {
    const [x, y] = cam.at(w * step, 3.5 * step);
    return `translate(${r1(focus[0] - zoom * x)}px,${r1(focus[1] - zoom * y)}px) scale(${zoom})`;
  };
  const pct = (s: number) => r3(s / T * 100);
  const css = block.css
    + `@keyframes s{0%{transform:scaleY(0);animation-timing-function:ease-out}3%{transform:scaleY(1.14)}4.4%,96%{transform:scaleY(1)}100%{transform:scaleY(0)}}`
    + `@keyframes t{0%{transform:translateY(0);animation-timing-function:ease-out}3%{transform:translateY(calc(var(--h)*-1.14))}4.4%,96%{transform:translateY(calc(var(--h)*-1))}100%{transform:translateY(0)}}`
    + `.t{transform:translateY(calc(var(--h)*-1))}.s,.t{animation-duration:${T}s;animation-iteration-count:infinite;animation-fill-mode:backwards;animation-delay:inherit}.s{animation-name:s}.t{animation-name:t}.w g{animation-delay:inherit}`
    + `@keyframes cam{0%{transform:${at(0)}}${pct(SWEEP)}%{transform:${at(weeks - 1)};animation-timing-function:ease-in-out}${pct(SWEEP + 2.2)}%,93%{transform:none;animation-timing-function:ease-in-out}100%{transform:${at(0)}}}`
    + `.cam{animation:cam ${T}s linear infinite}`
    + `@keyframes n{0%{opacity:1}${pct(SWEEP / weeks)}%,100%{opacity:0}}.n{opacity:0;animation:n ${T}s step-end infinite}`
    + `@keyframes f{0%{opacity:0}${pct(SWEEP)}%,100%{opacity:1}}.f{animation:f ${T}s step-end infinite}`;

  const size1 = mobile ? 42 : 56, nx = mobile ? 24 : 38, ny = mobile ? 58 : 80;
  const counter = cumulative.map((c, w) => `<g class="n" style="animation-delay:${r3(w * SWEEP / weeks)}s">${type.text(700, c.toLocaleString("en-US"), size1, nx, ny, p.ink)}</g>`).join("")
    + `<g class="f">${type.text(700, sum.total.toLocaleString("en-US"), size1, nx, ny, p.ink)}</g>`;
  const facts: [string, string, string][] = [
    sum.today ? [String(sum.today), "today", p.sig] : [String(sum.week), "in 7 days", p.sig],
    [String(sum.streak), `${plural(sum.streak, "day")} in a row`, p.ink],
    [String(sum.longest), "longest streak", p.ink],
    [String(sum.best.count), `best, ${Number(sum.best.date.slice(8))} ${MONTHS[Number(sum.best.date.slice(5, 7)) - 1]}`, p.ink]];
  const stats = facts.slice(0, mobile ? 3 : 4).map(([value, label, colour], i) => {
    const x = mobile ? 25 + i * 122 : 404 + i * 116, y = mobile ? 122 : 74;
    return type.text(600, value, mobile ? 21 : 26, x, y, colour) + type.text(400, label, mobile ? 12 : 13, x, y + (mobile ? 18 : 24), p.body);
  }).join("");
  const head = counter + type.text(400, "contributions in the last year", mobile ? 13 : 15.5, nx + 1, ny + (mobile ? 22 : 27), p.body) + stats;
  const foot = `<circle class="tip" cx="${nx + 5}" cy="${H - 26}" r="4" fill="${p.sig}"/>` + type.text(400, updated(now), 12.5, nx + 17, H - 21.5, p.mute);
  const scene = `<g clip-path="url(#clip)"><g class="cam"><g class="c0">${floor}</g>`
    + columns.map((c, w) => (c ? `<g class="w" style="animation-delay:${r3(w * SWEEP / weeks)}s">${c}</g>` : "")).join("")
    + `${labels}${marker}</g><rect x="1" y="1" width="${W - 2}" height="${mobile ? 172 : 140}" fill="url(#fade)"/></g>`;
  return frame(W, H, p, type, "Contributions in the last year",
    `${sum.total.toLocaleString("en-US")} contributions in the last year. ${sum.today} today, current streak ${sum.streak} ${plural(sum.streak, "day")}, longest streak ${sum.longest}.`,
    css, scene + head + foot, `<path id="top" d="${block.top}"/>`, still);
}

/** The last two weeks, one block per day, ending on today. */
export function renderDays(days: Day[], { theme = "dark", mobile = false, still = false, now = new Date() }: SkylineOptions = {}) {
  const p = PALETTES[theme], type = new Type(), sum = summarize(days), scale = levels(days);
  const shown = days.slice(mobile ? -9 : -14);
  const [W, H, gap, x0, base] = mobile ? [400, 308, 39.5, 48, 236] : [880, 204, 41, 312, 160];
  const block = camera(38, 30, 0, 0).block(mobile ? 21 : 22);
  const css = block.css
    + "@keyframes s{0%{transform:scaleY(0)}70%{transform:scaleY(1.12)}100%{transform:scaleY(1)}}"
    + "@keyframes t{0%{transform:translateY(0)}70%{transform:translateY(calc(var(--h)*-1.12))}100%{transform:translateY(calc(var(--h)*-1))}}"
    + "@keyframes hop{0%,14%,100%{transform:translateY(0)}6%{transform:translateY(-11px)}}"
    + ".t{transform:translateY(calc(var(--h)*-1))}.w,.w g,.w use,.w rect{animation-delay:inherit}"
    + ".s{animation:s .9s ease-out backwards;animation-delay:inherit}.t{animation:t .9s ease-out backwards;animation-delay:inherit}"
    + ".h{animation:hop 6s ease-in-out infinite}@keyframes v{0%{opacity:0}}.v{animation:v .4s ease-out backwards}";
  let body = "";
  shown.forEach((d, i) => {
    const x = x0 + i * gap, last = i === shown.length - 1, h = scale.height(d.count, mobile ? 74 : 78);
    const cx = x + block.centre[0], delay = r3(i * .11);
    const label = last ? "Today" : WEEKDAYS[new Date(`${d.date}T00:00:00Z`).getUTCDay()].slice(0, mobile ? 1 : 3);
    body += type.text(last ? 600 : 400, label, 11.5, cx, base + 25, last ? p.sig : p.mute, "middle")
      + `<use href="#top" class="c0" x="${r1(x)}" y="${base}"/>`
      + `<g class="h" style="animation-delay:${r3(1.6 + i * .11)}s"><g class="w" style="animation-delay:${delay}s">${d.count ? bar(x, base, h, last ? 5 : scale.level(d.count)) : ""}</g>`
      + (d.count && !last ? `<g class="v" style="animation-delay:${r3(i * .11 + .7)}s">${type.text(600, String(d.count), 11.5, cx, base + block.centre[1] * 2 - h - 5, p.body, "middle")}</g>` : "") + "</g>";
    if (last) body += beacon(p, cx, base + block.centre[1], h, 13);
  });
  const big = sum.today || sum.week, nx = mobile ? 24 : 38;
  const caption = sum.today ? `${plural(sum.today, "contribution")} today` : "contributions in 7 days";
  const run = sum.streak > 1 ? `${sum.streak} days in a row` : `${sum.week} this week`;
  const head = type.text(700, String(big), mobile ? 42 : 56, nx, mobile ? 58 : 82, p.sig)
    + type.text(600, caption, mobile ? 13 : 15.5, nx + 1, mobile ? 82 : 110, p.ink)
    + (mobile ? type.text(400, run, 13, W - 24, 82, p.body, "end") : type.text(400, run, 14, nx + 1, 134, p.body))
    + `<circle class="tip" cx="${nx + 5}" cy="${H - 24}" r="4" fill="${p.sig}"/>` + type.text(400, updated(now).replace("Live, updated ", "Live, "), 11.5, nx + 16, H - 20, p.mute);
  return frame(W, H, p, type, "The last two weeks",
    `${sum.today} ${plural(sum.today, "contribution")} today, ${sum.week} in the last 7 days, current streak ${sum.streak} ${plural(sum.streak, "day")}.`,
    css, body + head, `<path id="top" d="${block.top}"/>`, still);
}
