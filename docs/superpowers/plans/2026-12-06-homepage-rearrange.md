# Homepage Rearrange Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reorder and tighten `index.html` so the site reads as a professional pitch for AI & ML engineering roles.

**Architecture:** Static single page, no build step. All edits are in `index.html` (inline CSS in `<head>`, inline scripts). A node:test file parses the HTML with string/regex checks to pin structure.

**Tech Stack:** HTML/CSS/vanilla JS; Node built-in `node:test` (no deps).

**Spec:** `docs/superpowers/specs/2026-12-06-homepage-rearrange-design.md`

## Global Constraints

- No new claims or numbers. Results strip figures exactly: `97%` "stock losses cut in 90 days", `35–40+` "people led", `2×` "Dean's List", `3 years` "shipping products".
- Keep visual tokens (`--accent:#2e0bfc`, Bricolage Grotesque + Geist). No gradients, glass, emoji icons, numbered eyebrows, circle dots.
- Keep: Hello! preloader, masthead `.pod-nav` + `.save-btn`, digital card + QR, vCard save, podcast player script.
- `<section class="sec" id="writing">` opening tag must stay byte-identical, and the first `<a href="blog/posts/…">` inside it is the preview the blog CLI replaces (`scripts/blog-from-linkedin/generate-post.js:233-264`). The podcast block lives inside this section as `<div id="podcast">` (no nested `<section>`, since the CLI cuts at the first `</section>`).
- Builder's call vs spec: "How I think" shows **1** latest post (not 2) — the CLI only replaces one preview anchor; a second would go stale.

## Review Focus

1. Blog CLI still updates the homepage preview after the merge → covered by running existing `node --test scripts/blog-from-linkedin/*.test.js` plus a homepage test that runs `replaceHomepageWritingBlock` on the real file.
2. Masthead "Listen to me" (`href="#podcast"`) still lands on the player → test asserts `id="podcast"` exists inside `#writing`.
3. Narrow phones (≤430px): results strip wraps to 2×2, not overflow → CSS grid `repeat(2,1fr)` under 560px; manual check.
4. Nav anchors all resolve → test asserts every `href="#x"` in the masthead has a matching `id="x"`.
5. Hero no longer has a `data-vcard` button, but vCard script still binds the masthead/contact ones → test asserts ≥2 `data-vcard` remain on page.

---

### Task 1: Structure test

**Files:**
- Create: `scripts/homepage.test.js`

**Interfaces:**
- Consumes: `replaceHomepageWritingBlock(homepageHtml, previewHtml)` — check whether `generate-post.js` exports it; if not, add it to `module.exports` (no behaviour change).

- [ ] **Step 1: Write tests** (read `index.html` once):
  - `section order`: ids of `<section … id="…">` in order equal `['about','experience','education','skills','writing','scouting','contact']` (hero has no id; ignore it).
  - `hero facts`: hero slice contains `EMBA candidate, University of Dhaka`, `97%`, `35–40+`, `2×`, `3 years`; contains `href="#contact"` with text `Get in touch`; contains `Listen to me`; does NOT contain `data-vcard`.
  - `earlier group`: `class="xp-earlier"` exists and contains `Operations Manager`, `Advisor · Deputy Head · Unit Head`, `Campus Ambassador`, `Professional Tourist Guide`; count of `class="xp-item"` equals 2.
  - `podcast inside writing`: slice from `<section class="sec" id="writing">` to next `</section>` contains `id="podcast"` and `data-pod-list` and exactly one `href="blog/posts/`.
  - `blog CLI still works`: `replaceHomepageWritingBlock(html, '<a href="blog/posts/x.html">X</a>')` contains `blog/posts/x.html` and still contains `id="podcast"`.
  - `nav anchors resolve`: every `href="#(\w+)"` inside `<header class="masthead">…</header>` has `id="$1"` in the page.
  - `vcard kept`: `data-vcard` occurs ≥ 2 times.
- [ ] **Step 2:** `node --test scripts/homepage.test.js` → expect FAIL (section order, hero facts, earlier group, podcast inside writing).
- [ ] **Step 3: Commit** `test: pin homepage structure for rearrange`.

### Task 2: Hero

**Files:** Modify `index.html` hero (`<!-- HERO -->` block, ~lines 401–433) + CSS near `.hero-actions` (line ~167).

- [ ] Add after `.hero-role`: `<p class="hero-cred">B.Eng Computer Engineering (AI) · EMBA candidate, University of Dhaka</p>` (muted, .9rem).
- [ ] Remove the chips row; its facts move to `.hero-cred` (append ` · Dhaka, Bangladesh · Remote`) and Education (IEM already there). Keep `.hero-sub`.
- [ ] Add `<dl class="proof">` with 4 `<div><dt>97%</dt><dd>stock losses cut in 90 days</dd></div>` etc. CSS: 4-col grid, `border-top:1px solid var(--ink)`, `dt` display font 800 `clamp(1.5rem,1.2rem+1.2vw,2rem)` in `--ink`, `dd` `.8rem` `--muted`; under 560px `repeat(2,1fr)`.
- [ ] Buttons: `<a class="btn btn-solid" href="#contact">Get in touch</a>` + existing `.btn-pod` "Listen to me". Delete hero `data-vcard` button and "See what I've done".
- [ ] Run tests → `hero facts` PASS. Commit `feat: hero credentials line, proof strip, single CTA`.

### Task 3: Experience

**Files:** Modify `index.html` experience section (~455–549) + CSS near `.xp-note`.

- [ ] Order full items: PreCognise, then Data Science & AI Intern. Sec-lede → `Building AI products now - with a track record of leading teams and moving numbers.`
- [ ] Replace the other 4 `xp-item`s + `.xp-note` with `<div class="xp-earlier"><h3>Earlier: leadership &amp; operations</h3>` and one `<div class="xe">` per role: existing `.co` element (keep the logo `<img>`), `.role`, `.when`, and one `<p>` line:
  - Operations Manager — "Cut stock losses by <b>97%</b> in 90 days across 12,500+ products - about RM 60,000 saved a quarter."
  - Advisor · Deputy Head · Unit Head — "Led student-ambassador teams of <b>35–40+ people</b>; lifted prospect conversion 15%."
  - Campus Ambassador — "Grew student use of JobStreet's job-matching platform on campus."
  - Professional Tourist Guide — "<b>5-star rating</b> guiding 100+ visitors from 20+ countries, in three languages."
  - Then the existing "Earlier: Banquet Assistant…" note text as a final muted line.
- [ ] CSS `.xe`: grid `minmax(0,13rem) 1fr`, row border `var(--line)`, collapse to 1 col ≤700px.
- [ ] Run tests → `earlier group` PASS. Commit `feat: condense non-AI roles into earlier group`.

### Task 4: Reorder, How I think, Scouting, nav

**Files:** Modify `index.html` sections Skills/Education/Scouting/Writing/Podcast + masthead nav.

- [ ] Move the EDUCATION block to directly after EXPERIENCE (before SKILLS).
- [ ] Merge: keep `<section class="sec" id="writing">`, heading `How I think`, lede `Notes and conversations on building with AI.` Inside `.think` 2-col grid (1 col ≤820px): left = "Latest writing" `h3` + the existing preview anchor + "All writing →" link; right = `<div id="podcast">` with `h3.pod-h` (icon + "Listen to me") and the `data-pod-list` container. Delete the old standalone PODCAST section. Move the block to directly after SKILLS.
- [ ] Scouting after How I think; cut to the existing lede sentence + jamboree list (drop the second paragraph).
- [ ] Masthead nav: About · Experience · Education · Skills · Writing (`blog/index.html`) · Contact (keep `.pod-nav`, `.save-btn`).
- [ ] Run `node --test scripts/homepage.test.js` and `node --test scripts/blog-from-linkedin/*.test.js` → all PASS. Commit `feat: reorder homepage, merge writing + podcast into How I think`.

### Task 5: Final check

- [ ] Both test commands pass; `node --check` on extracted inline scripts (preloader, podcast) passes.
- [ ] Update `docs/superpowers/specs/2026-12-06-homepage-rearrange-design.md` "Builder's calls" with the 1-post deviation.
- [ ] Do NOT push; ask the user.
