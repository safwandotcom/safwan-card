# Homepage rearrange — design (short)

## Intent
Make safwandotcom.xyz read as a professional, high-impact site for **AI & ML
engineering roles**. Readers: recruiters (skim, seconds), employers / hiring
managers (read deeper), academicians (check credentials). The EMBA and
leadership/operations record support the AI/ML story ("an engineer who
understands the business"); they are not a second career pitch.

## Goals / non-goals / anti-goals
- Goals: strongest proof visible in the first screen; less scrolling to reach
  credentials; one clear contact path; writing + podcast presented as "how I think".
- Non-goals: new visual style, new colors/fonts, a projects section (slot only, later).
- Anti-goals: invented claims or numbers; AI-slop tells (see design memory);
  losing anything the user asked to keep (Hello! preloader, Listen to me
  buttons, digital card + QR, vCard save).

## Approaches
- **A. Reorder + tighten, same look** — CHOSEN by user.
- B. A + AI projects section — deferred until user supplies project details.
- C. Full visual redesign — rejected: user asked for arrangement, not a new look.

## Design (A)
New section order on `index.html`:

1. **Hero** — keep name, title "AI & Product Engineer @ PreCognise", availability
   pill. Add line: "B.Eng Computer Engineering (AI) · EMBA candidate, University
   of Dhaka". Add a **4-figure results strip** using only numbers already on the
   site: 97% stock losses cut (90 days) · 35–40+ people led · 2× Dean's List ·
   3 years shipping (from About copy). Buttons: **Get in touch** (solid, → #contact)
   + **Listen to me**. Hero "Save my card" button removed (masthead + contact
   card keep it).
2. **About** — kept, tightened to the existing two short paragraphs + facts.
3. **Experience** — PreCognise and Data Science & AI Intern stay in full.
   Operations Manager, Advisor/Deputy/Unit Head, Campus Ambassador, Tourist
   Guide collapse into an **"Earlier: leadership & operations"** group: each one
   line (role · org · dates) + its single strongest result.
4. **Education & credentials** — moved up, directly after Experience (was after
   Skills) so academicians reach it fast; B.Eng (AI) + EMBA + IEM + awards
   unchanged in content.
5. **Skills** — AI & ML row first (already), rows otherwise kept; "Working with
   people" stays last.
6. **How I think** — one section combining Latest writing (top 2 posts) and the
   podcast player side by side (stacked on mobile). Masthead "Listen to me" still
   jumps to the podcast block (`#podcast` id kept).
7. **Beyond the desk** — Scouting, shortened to one line + the jamboree list.
8. **Contact** — unchanged.

Nav links updated to match the new order. Existing dot removals + Listen to me
changes ship with this.

## Builder's calls (Claude)
Exact copy trims, results-strip styling (plain figures, no icons/gradients),
which single result each collapsed role keeps, responsive layout of "How I think".
- How I think shows **1** latest post, not 2: the blog-from-LinkedIn CLI replaces only one homepage preview, so a second would go stale.
- Hero chips row removed; its facts moved into the credentials line (location) and Education (IEM).
