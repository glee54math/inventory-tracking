# MG1 Units 4–6 — Explore redesign brief (cycle "u456")

Date: 2026-11-26. Written by Claude while the user is away (~5 hours). The user said:
"fix Units 4, 5, and 6 utilizing everything we talked about and the review workflow."
Design calls here were made by Claude using the saved rules; the user reviews afterward.

This is a NEW review cycle for MG1, scoped to Units 4–6 only. The lab already had 3 full
rounds (2026-11-17, files `round-1-*` … `round-3-*`, `summary.md`). This cycle's files
are prefixed `u456-` so nothing is overwritten.

## Scope

- Lab: MG1 Addition & Subtraction Within 20.
  - Shell: `src/pages/math-levels/MG1/MG1_AdditionAndSubtractionWithin20Lab.tsx`
  - Lab folder: `src/pages/math-levels/MG1/AdditionAndSubtractionWithin20Lab/`
  - Units in scope: `units/PutTogetherCompareWordProblems.tsx` (U4, 1.OA.1 put together / compare),
    `units/FluencyFactsWithin20.tsx` (U5, 1.OA.6 + 1.OA.2/1.OA.3),
    `units/EqualSignAndEquations.tsx` (U6, 1.OA.7 / 1.OA.8), plus their `*Test.tsx` files.
- Plan: `src/pages/math-levels/_planning/Grade-1/AdditionAndSubtractionWithin20Lab/plan.md`
  (units, buckets and standards do NOT change in this cycle).
- Grade/audience: K–1 band (1st graders seeing it for the first time + behind 2nd graders,
  alone on an iPad, mostly non-readers, audio-first). English: `.claude/reference/english-for-math/grade-1.md`.
- Out of scope: Units 1–3 (Units 2 and 3 were just redesigned and are the REFERENCE), the
  Module Test, shared engine changes unless a fix truly needs one.

## The rules to apply (all in `.claude/agents/math-lab-builder.md`)

Especially the new block **"Models paint one concept and its efficient procedure"**
(user-approved 2026-11-26). The user marked two as VERY important:
- every model animates **before → action → after**;
- models **show and emphasize the efficient strategy** (never re-count from 1).
Also: role-tagged boxes (icon + word; solid = known/kept, dashed = changes/unknown), colors stay
with their counters, one object transforms, picture acts out the caption's words in order,
equation above the diagram in the parts' colors with the same dashed "?" unknown that pops in
when found, important thing drawn bigger, K–5 core idea loops on its own + ▶️ Play / ⏹️ Stop
carousel for several cases, prefers-reduced-motion shows the after state, and starting values
that make every control work on first load (this outranks keeping CFU answers out of Explore's
defaults; just make sure no "Look here" line presents a shared number as that question's answer).
Plus the existing early-lab rules: visual scaffolding (~1 s per item, numbers on counters,
color-matched answer boxes), honest stars, help ladder, number-pad placement, stacked fractions
(n/a here), no grade references, K-friendly one-at-a-time CFU.

## Reference implementation (reuse it, don't re-invent)

- `diagrams/KeepBreakFrames.tsx` — Making Ten: Keep (solid, big frame) vs Break apart (dashed,
  small frame), counters hop into the ten on a loop, "10!" pops.
- `diagrams/StoryAnimations.tsx` — `FrogStory` (story acted out in one frame on a loop; Start box
  becomes End), `MissingPartPlayer` (tagged Start/Change/End boxes, missing one dashed and
  breathing; Play acts out the strategy then calls onFinished → carousel to next tab),
  `StoryEquation` (equation above the picture, dashed "?" until found), `Cells` (HTML ten frames
  with numbers / ✕ / ghost / dashed spots), `RoleBox`.
- `units/AddToTakeFromWordProblems.tsx` Explore — how they are wired: carousel order,
  ▶️ Play / ⏹️ Stop button, Look-here requests stop playback, components keyed by their inputs.

**Expected refactor:** move the reusable pieces (`Cells`, `RoleBox`, `StoryEquation`, the
reduced-motion check, the injected keyframes, a small "step player" hook for Play/Stop
sequences) into one shared MG1 file (e.g. `diagrams/AnimKit.tsx`) and import them from
`StoryAnimations.tsx`, `KeepBreakFrames.tsx` (if it helps) and the new Unit 4–6 pictures. Units
2–3 must look and behave exactly the same after the refactor (screenshot them before and after).

## Design decisions per unit (Claude's calls; implement these)

### Unit 4 — Put Together and Compare Stories
1. **Put together (Total missing).** Two role boxes "Part" (green) and "Part" (orange), each with
   its counters, and a "Total" box. Equation above: `6 + 7 = ?`. On a loop: the BIGGER part drops
   into the Total frame whole (labelled with its number), then the smaller part's counters hop in
   one per second, numbered by counting on (7 → "7, 8, … 13"; with 6 + 7 the 6 isn't bigger, so
   start at 7). When the frame fills to 10 say/show "10!" (same pop as Making Ten), then keep
   counting into the second frame. Colors stay. After: Total box solid, `?` → 13.
2. **"Move one over".** When the student taps Move one to orange/green, the counter visibly hops
   from one Part box to the other (before → action → after), the Total frame does not change, and
   the equation above updates (6 + 7 = 13 → 5 + 8 = 13). Caption: "The total stays the same."
3. **Part missing (total and one part known).** A ▶️ Play / ⏹️ Stop carousel with two tabs,
   "Total missing" and "Part missing", built like Unit 3's `MissingPartPlayer`. Part missing:
   equation `6 + ? = 13`; start with the total (13 counters), cross out the known part (6) one per
   second, the rest are the missing part, recolor them orange, `?` → 7. This matches the existing
   caption "Start with the total. Take away the part." Total missing tab = the count-on from #1.
4. **Compare.** Keep `CompareRows` lined up one-to-one (the standard model). Animate before →
   action → after: pairs light up / get a line joining them one pair per beat (fast, ~0.4 s each,
   or all pairs at once then the extras), then the EXTRAS pop out, each numbered 1, 2, 3 … (the
   gap). Equation above in the Say-it form: The gap → `8 − 3 = ?`; More than → `3 + ? = 8`;
   Fewer than → `8 − ? = 3`; `?` → 5 when found. Efficient strategy: count on from the smaller
   (3 … 4, 5, 6, 7, 8 = 5 more) — show that on the extras (number them by the count-on value or
   by 1..5, pick one and keep the caption consistent). The three Say-it options can become a
   Play/Stop carousel if that reads better; otherwise keep the Segmented and loop the animation.

### Unit 5 — Fast Facts to 20
1. **Within 10.** Equation above `3 + 5 = ?`. Bigger number drops in whole, smaller counts on with
   numbered counters (5 … 6, 7, 8). Adding 0: show the frame unchanged and "+ 0 keeps 5." Loop.
2. **Past 10.** Reuse `KeepBreakFrames` (Keep/Break boxes + hop) as the picture, with the two
   equation strips (`8 + 2 = 10`, `10 + 3 = 13`) and an equation above `8 + 5 = ?`.
3. **"To take away, you can add" (12 − 8).** Make it a real picture: equation `12 − 8 = ?`; start
   at 8 (green frame) and count on to 12 with numbered orange counters 1, 2, 3, 4 → "4 more.
   12 − 8 = 4." Play/loop like the others. Give it its own Look-here-able spot if a CFU needs it.
4. **Three numbers.** The two numbers that make 10 glow (role tag "Make 10"), their counters hop
   together into one ten frame ("10!"), then the third number's counters hop in and count on
   (10 … 11, 12, …). Equation above `3 + 7 + 5 = ?` with the pair underlined/highlighted. "Move the
   numbers around": the three groups visibly slide to their new places, the total stays (before →
   action → after). No pair makes 10 → add any two first, same animation without "10!".

### Unit 6 — Equal Sign and Number Sentences
1. **Two sides.** Role boxes "This side" / "That side" (or Left / Right — pick the K-readable one
   and keep it everywhere), with a big `=` (or `≠`) between. Each side's two numbers combine into
   one frame by hopping (colors stay; count on from the bigger). After: both totals shown; if they
   match, the counters line up one-to-one (like CompareRows) and the `=` turns green with "Same!";
   if not, the extras on the bigger side stick out and the sign is `≠`. Equation above
   `6 + 3 = 5 + 4`.
2. **Box mode ("Find it").** Equation `6 + 3 = 5 + ?` with the dashed "?". Find it must COUNT ON:
   the 5 drops in whole, then numbered counters 1, 2, 3, 4 hop in until the sides match → `?` = 4.
   (Today `found` starts at 0 and refills from 1 — that is the re-count-from-1 pattern to remove.)
   Make Find it a ▶️ Play / ⏹️ Stop if the unit has several cases; otherwise a Play button that
   runs once and can replay.
3. True/false ideas the unit teaches (e.g. `8 = 8`, `5 + 2 = 2 + 5`, `4 + 1 = 5 + 2` false):
   if Explore has them, give each the same before → action → after picture.

## Must keep

- Every CFU's Look-here target id (`lookHereSpot(...)` ids) still exists and still lands on the
  spot that teaches that question; `useLookHereRequest` switches to the right mode/tab and STOPS
  any playback.
- Read-aloud: every student sentence still in `ReadAloud` where it was (captions). Animated
  "running count" lines may be visual only (aria-hidden), as in Unit 3.
- CFUs, Practice, Tests: only change their pictures if they contradict the new Explore model
  (e.g. same colors/roles). Don't restructure them in the redesign step; the reviewers will judge.
- Controls gray out at range ends; ranges from each other; starting values make every control
  work on first load.

## Verification expected (builder)

Type check (`npx tsc --noEmit -p tsconfig.app.json`), eslint on changed files, `npm run build`,
and browser screenshots at iPad portrait (820×1180, touch) and landscape (1180×820), plus one
narrow (560 wide), of each new picture at before / mid-action / after, at edge values (0, 10, the
max), each Look-here target, and Units 2–3 before/after the refactor. Look at every screenshot.
Save screenshots under the scratchpad path given in the prompt and list them in the report.
