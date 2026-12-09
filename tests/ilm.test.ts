import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

/* lib/ilm.ts against the list the client forwarded (2026-11-29): every Telegram post and every
   playlist in it is on the page, once, and nothing else is. Read as text: lib/ilm.ts imports
   lib/lectures.ts, which node cannot load without its bundler. */

const src = fs.readFileSync(new URL('../src/lib/ilm.ts', import.meta.url), 'utf8');
const lectures = fs.readFileSync(new URL('../src/lib/lectures.ts', import.meta.url), 'utf8');

const SENT_TELEGRAM = ['63306', '768', '63218', '63242', '63288', '63239', '63234', '63085', '63223', '74874', '63294'];
const SENT_PLAYLISTS = [
  'PLpbPDEjELZxg8DcVFA8FHW-q9zmX4R6cw',
  'PLpbPDEjELZxh8gJ-1TqbyIzoRjpZTkEhn',
  'PLpbPDEjELZxgueJsvmKiTVZPlxzjF0hj5',
  'PLpbPDEjELZxgrt3dE4JytK7uUL5M41JiL',
  'PLpbPDEjELZxgxs1WlqOCUMrDbimAtld6v',
  'PLpbPDEjELZxj6_pfFXkJm9qmuA2CjrAm7',
  'PLpbPDEjELZxj_1rrKVOYpbSgqcsP9WIL0',
  'PLpbPDEjELZxh_rZj6hGOjaI6gDidj9w33',
];

test('every Telegram post the client sent is on the page, once', () => {
  const posts = [...src.matchAll(/tg\('(\d+)'/g)].map((m) => m[1]);
  assert.deepEqual([...posts].sort(), [...SENT_TELEGRAM].sort());
});

test('every playlist the client sent is on the page, once', () => {
  const lists = [...src.matchAll(/yt\('(PL[\w-]+)'/g)].map((m) => m[1]);
  assert.deepEqual([...lists].sort(), [...SENT_PLAYLISTS].sort());
});

/* The seven lesson series link straight to their own playlists (lib/lectures.ts), not to the lectures page. */
const SERIES_ON_PAGE = ['quran', 'brief', 'riyad', 'bulugh', 'sira', 'companions', 'hisn'];

test('each lesson series of the lectures page is on the page, once, as its own playlist', () => {
  const keys = [...src.matchAll(/series\('(\w+)'\)/g)].map((m) => m[1]);
  assert.deepEqual([...keys].sort(), [...SERIES_ON_PAGE].sort());
  for (const k of keys) assert.match(lectures, new RegExp(`\\b${k}: \\{[^}]*pl: 'PL[\\w-]+'`), k);
  assert.ok(!src.includes('/lectures#'), 'no text links to the lectures page any more');
});

test('no tracking parameters ride along on the links', () => {
  assert.ok(!src.includes('si='));
});

test('each text has an id of its own', () => {
  const ids = [...src.matchAll(/\bid: '([\w-]+)'/g)].map((m) => m[1]);
  assert.equal(new Set(ids).size, ids.length, `repeated: ${ids.filter((x, i) => ids.indexOf(x) !== i)}`);
});
