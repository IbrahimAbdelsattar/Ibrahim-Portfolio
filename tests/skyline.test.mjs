import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fetchSkyline, loadDays, parseCalendar } from '../api/skyline.ts';
import { renderDays, renderYear, summarize } from '../src/lib/skyline.ts';

const year = count => Array.from({ length: 366 }, (_, i) => ({
  date: new Date(Date.UTC(2025, 11, 21) + i * 864e5).toISOString().slice(0, 10), count: count(i) }));
const page = days => days.map((d, i) => `<td tabindex="0" data-date="${d.date}" id="day-${i}" data-level="1"></td><tool-tip for="day-${i}" popover="manual">${
  d.count ? `${d.count.toLocaleString('en-US')} contribution${d.count === 1 ? '' : 's'}` : 'No contributions'} on that day.</tool-tip>`).join('');
const request = query => new Request(`https://example.com/api/skyline${query}`);

test('reads counts from GitHub calendar markup', () => {
  const days = [{ date: '2026-01-01', count: 0 }, { date: '2026-01-02', count: 1 }, { date: '2026-01-03', count: 1234 }];
  assert.deepEqual(parseCalendar(page(days)), days);
});

test('an empty today keeps the streak alive, an empty yesterday ends it', () => {
  assert.equal(summarize(year(i => (i > 360 && i < 365 ? 2 : 0))).streak, 4);
  assert.equal(summarize(year(i => (i === 365 ? 3 : 0))).streak, 1);
  assert.equal(summarize(year(() => 0)).streak, 0);
});

test('falls back to the mirror, then fails without caching', async () => {
  const days = year(i => i % 5);
  const mirror = async url => (String(url).includes('jogruber') ? Response.json({ contributions: days }) : new Response('', { status: 429 }));
  assert.equal((await loadDays(mirror)).source, 'mirror');
  const down = await fetchSkyline(request(''), async () => new Response('', { status: 500 }));
  assert.equal(down.status, 503);
  assert.equal(down.headers.get('cache-control'), 'no-store');
});

test('serves every variant as a script-free SVG', async () => {
  const fetcher = async () => new Response(page(year(i => (i % 3) * 7)));
  for (const view of ['year', 'days']) for (const theme of ['dark', 'light']) for (const size of ['desktop', 'mobile']) {
    const response = await fetchSkyline(request(`?view=${view}&theme=${theme}&size=${size}`), fetcher);
    const svg = await response.text();
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type'), /image\/svg\+xml/);
    assert.match(svg, /^<svg .*<\/svg>$/s);
    assert.doesNotMatch(svg, /<script|NaN|undefined|Infinity/);
  }
});

test('motion=off serves a still', async () => {
  const fetcher = async () => new Response(page(year(i => i % 9)));
  const svg = async query => (await fetchSkyline(request(query), fetcher)).text();
  assert.match(await svg('?motion=off'), /[^{]\*\{animation:none!important\}/);
  assert.match(await svg(''), /reduced-motion:reduce\)\{\*\{animation:none/);
});

test('renders a year with no activity', () => {
  for (const render of [renderYear, renderDays]) assert.doesNotMatch(render(year(() => 0)), /NaN|undefined|Infinity/);
});
