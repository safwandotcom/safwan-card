// Pins the homepage structure from docs/superpowers/specs/2026-12-06-homepage-rearrange-design.md
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { replaceHomepageWritingBlock } = require('./blog-from-linkedin/generate-post.js');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

function slice(startMarker, endMarker) {
  const s = html.indexOf(startMarker);
  assert.notEqual(s, -1, `missing ${startMarker}`);
  const e = html.indexOf(endMarker, s);
  assert.notEqual(e, -1, `missing ${endMarker} after ${startMarker}`);
  return html.slice(s, e);
}

test('section order', () => {
  const ids = [...html.matchAll(/<section[^>]*\sid="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(ids, ['about', 'experience', 'education', 'credentials', 'skills', 'writing', 'scouting', 'contact']);
});

test('hero facts', () => {
  const hero = slice('<section class="hero">', '</section>');
  for (const s of ['EMBA candidate, University of Dhaka', '97%', '35–40+', '2×', '3 years', 'Listen to me']) {
    assert.ok(hero.includes(s), `hero missing ${s}`);
  }
  assert.match(hero, /href="#contact"[^>]*>Get in touch</);
  assert.ok(!hero.includes('data-vcard'), 'hero must not have a vCard button');
});

test('earlier group', () => {
  const earlier = slice('class="xp-earlier"', '</section>');
  for (const r of ['Operations Manager', 'Advisor · Deputy Head · Unit Head', 'Campus Ambassador', 'Professional Tourist Guide']) {
    assert.ok(earlier.includes(r), `earlier group missing ${r}`);
  }
  assert.equal((html.match(/class="xp-item[" ]/g) || []).length, 2);
});

test('podcast inside writing', () => {
  const writing = slice('<section class="sec" id="writing">', '</section>');
  assert.ok(writing.includes('id="podcast"'));
  assert.ok(writing.includes('creators.spotify.com/pod/profile/safwan64/embed/episodes/'));
  assert.equal((writing.match(/href="blog\/posts\//g) || []).length, 1);
});

test('blog CLI still updates the homepage preview', () => {
  const out = replaceHomepageWritingBlock(html, '<a href="blog/posts/x.html">X</a>');
  const writing = out.slice(out.indexOf('id="writing"'));
  assert.ok(writing.includes('blog/posts/x.html'));
  assert.ok(out.includes('id="podcast"'));
});

test('nav anchors resolve', () => {
  const head = slice('<header class="masthead">', '</header>');
  for (const m of head.matchAll(/href="#([\w-]+)"/g)) {
    if (m[1] === 'top') continue;
    assert.ok(html.includes(`id="${m[1]}"`), `no element with id="${m[1]}"`);
  }
});

test('vcard save buttons kept', () => {
  assert.ok((html.match(/data-vcard/g) || []).length >= 2);
});

test('hero claims match the rest of the page', () => {
  const hero = slice('<section class="hero">', '</section>');
  assert.ok(!hero.includes('shipping products'), 'unsupported claim');
  assert.ok(hero.includes('turning tech into results'), 'proof label should mirror About copy');
  assert.ok(hero.includes('Computer Engineering (AI), UCSI'), 'B.Eng must name UCSI');
});
