# MG5 Place Value to 1000: Units 1–2 step player, round 2 fixes (last round, 2026-12-04)

Source list: `u12-round-2-merged.md` (from `u12-round-2-curriculum.md` and `u12-round-2-english.md`). Nothing is committed.

## 1. Summary

All items on the list are **Fixed**: Mr. Lee's "Faster picture" decision (U12C2-01 / U12E2-12), U12E2-11, U12E2-19, U12C2-02, U12C2-03, and the Polish items U12E2-13 to -18. The 3 "Not fixed: for Mr. Lee" items were left alone, as the list says. The shared changes are narrow. Place Value Units 3–4 and MG5 Extending were re-checked in the browser.

**Shared timing, measured (Unit 2 Q1, 3rd miss, no voice):** the picture now reaches "400!" at **9.5 s at Fast** (was about 11.5 s) and **10.7 s at Normal** (was about 13.6 s by the app's model). The show line takes about 8 s at Fast and 10 s at Normal, so the gap is now about 0.7 s at Normal and about 1.5 s at Fast. It was 3–4 s.

## 2. Items

| ID | Status | What changed | Where |
|---|---|---|---|
| U12C2-01 / U12E2-12 (Mr. Lee: "Faster picture") | Fixed (shared) | A silent show-it (`pace="show"`, no voice) now holds 300 ms after each step, with a 1000 ms minimum per step. Before, it was 900 ms and 1600 ms. `stepsMs` (MG5 Extending's Practice Show me `showMs`) uses the same new numbers, so the "Got it" wait shrinks with the picture. `readStep` gets an optional minimum (default 1600), so MG2's `StepListPlayer` calls are unchanged. No student text changed. | `shared/anim/StepFramePlayer.tsx:38-46` (constants), `:83-86` (`stepsMs`), `:146, :172` (`readStep` min), `:270-284` |
| U12E2-11 | Fixed | The Sam and Mia show lines now have one sentence per picture step: "Watch: 199 and 1 more. 10 ones make a ten. 10 tens make a new hundred. Not 1100." / "… 200!" (Mia: 599 / 5100 / 600!). "Not 1100." / "Not 5100." are kept, since they still fit after the last step (that show-it stops at "10 tens make a new hundred."). | `units/CountingAndSkipCounting.tsx:108, :122, :132, :146` |
| U12E2-19 | Fixed | `vocabulary.md`: place row now quotes Check Q2 (758) "The 5 is in the tens place."; tens-make-hundreds ref → `HundredsTensOnes.tsx:237–253`; count-by ref → `CountingAndSkipCounting.tsx:48` `countPrompt`; the "a new hundred" row has the new Look-here lines and the Sam/Mia show line pattern; header notes this round. | `_planning/Grade-2/PlaceValueTo1000Lab/vocabulary.md:4, 17, 22, 30, 32` |
| U12C2-02 | Fixed (shared) | When an early "Look here!" button first appears (or a new spot is added), it scrolls into view (`block: "nearest"`, smooth unless reduced motion) 500 ms later, after the wrong-answer line and the picture have settled. A scroll margin of 124 px keeps it above the read-aloud bar. The scroll margin is inline, on the wrapper only (not a button look), because `lab-base.css` was outside this round's allowed files. Moving it into `.cfu-look-here-early` later would be a 1-line change. | `shared/components/CfuPointers.tsx:1, 108-121, 131` |
| U12C2-03 | Fixed (shared) | A Look here shows the step before (cued) only when the target step adds, removes, moves, resizes, recolors or slashes a piece (new `hasMotion`). A step that only moves rings or changes a label is shown and read in place. "The 4 is worth 40." now rings the sticks at once. A step that moves pieces still cues: the 299 → 300 push was checked in the browser. | `StepFramePlayer.tsx:89-109` (`hasMotion`), `:570-582` |
| U12E2-13 | Fixed | Q3 follow-up show → "Watch: 500 and 1 more ten. 510." | `CountingAndSkipCounting.tsx:174` |
| U12E2-14 | Fixed | Colors only. Check Q2 `why` and show have 5 and 50 in tens blue. The follow-up nudge and `why` have 7 in hundreds green, and the show has 7 and 700. In `buildFrames`, "Count on from **300** by 10s" (green), "Count on from **340**" (`Digits`), and step 5's number (`Digits`). | `units/HundredsTensOnes.tsx:167-168, 181-183`; `diagrams/MovingPictures.tsx:284, 301, 308-318` |
| U12E2-15 | Fixed | `LOOK.oneMore` → "Look here. Watch 1 new cube come in." | `CountingAndSkipCounting.tsx:44` |
| U12E2-16 | Fixed | `LOOK.crossOne` → "Look here. 299 has 9 tens. 1 more cube makes 10 tens."; `LOOK.crossTens` → "Look here. 290 has 9 sticks. 1 more makes 10 sticks." | `CountingAndSkipCounting.tsx:38-39` |
| U12E2-17 | Fixed | Check Q1 (461) gets a `why` for 10: "A big square is 10 tens. How many big squares?" | `HundredsTensOnes.tsx:100` |
| U12E2-18 | Fixed | Q1 praise → "Yes! 400 comes after 399." | `CountingAndSkipCounting.tsx:75` |
| "Try one like it" (standing rule) | Already present | No shell change. | — |

## 3. Changed files

- `src/pages/math-levels/shared/anim/StepFramePlayer.tsx` (**shared**). Show-it timing affects every `ShowPlay` / `StepPlay pace="show"`: MG5 Place Value Units 1–4 Check show-its and MG5 Extending Check show-its plus Practice Show me (`Moves.tsx` `ShowPlay` / `showMs`). The Look-here cue rule affects every `StepCarousel`: MG5 PV Units 1–4 and MG5 Extending. MG2's `StepListPlayer` imports `HOLD_MS` and `readStep` only, and both behave as before for it.
- `src/pages/math-levels/shared/components/CfuPointers.tsx` (**shared**). The early `StuckBox` scroll affects every lab whose CFU uses `<StuckBox early />` (all `KCheck` labs: MK1–MK4, MG1–MG5 early Checks). The non-early `StuckBox` is unchanged.
- `src/pages/math-levels/MG5/PlaceValueTo1000Lab/diagrams/MovingPictures.tsx`
- `src/pages/math-levels/MG5/PlaceValueTo1000Lab/units/HundredsTensOnes.tsx`
- `src/pages/math-levels/MG5/PlaceValueTo1000Lab/units/CountingAndSkipCounting.tsx`
- `src/pages/math-levels/_planning/Grade-2/PlaceValueTo1000Lab/vocabulary.md`

Not touched: MG2, `StepListPlayer.tsx`, `lab-base.css`, other labs.

## 4. New or rewritten student text

Unit 2 Check:
- Q1 praise: "Yes! 400 comes after 399."
- Q2 Sam show: "Watch: 199 and 1 more. 10 ones make a ten. 10 tens make a new hundred. Not 1100."
- Q2 Mia show: "Watch: 599 and 1 more. 10 ones make a ten. 10 tens make a new hundred. Not 5100."
- "What comes after 199?" show: "Watch: 199 and 1 more. 10 ones make a ten. 10 tens make a new hundred. 200!"
- "What comes after 599?" show: "Watch: 599 and 1 more. 10 ones make a ten. 10 tens make a new hundred. 600!"
- Q3 follow-up show: "Watch: 500 and 1 more ten. 510."
- Look here: "Look here. 299 has 9 tens. 1 more cube makes 10 tens." / "Look here. 290 has 9 sticks. 1 more makes 10 sticks." / "Look here. Watch 1 new cube come in."

Unit 1 Check Q1 `why` for 10: "A big square is 10 tens. How many big squares?"

Colors only (no word changes): Unit 1 Check Q2 feedback, and Build steps 3–5.

## 5. Verification

| Check | Result |
|---|---|
| `npx tsc --noEmit -p tsconfig.app.json` | Pass (exit 0), also re-run after the last change |
| `npx eslint` on the 5 changed code files | 0 errors (only the usual fast-refresh warnings) |
| `npx vite build` | Pass (only the existing large-chunk warning), also re-run after the last change |
| Test import check | No Test file imports `MovingPictures` / `pvColors`. No generator touched, so no brute-force run was needed |
| `node scripts/english-check.cjs --grade 2` (3 lab files) | 162 strings, 0% over 12 words. The same 8 old false "fixed preposition" flags |
| Unit 2 Q1 show-it (3100 × 3), headless Edge, no voice | **Fast:** steps at 0.1 / 1.4 / 3.7 / 6.4 / **9.5 s "400!"** (with the line `399 + 1 = 400`). **Normal:** 0.1 / 1.4 / 4.1 / 7.1 / **10.7 s**. Screenshots `r2-u2q1-show-400-{fast,normal}-1280.png`: 4 big squares, all 5 steps listed |
| Look here button vs read-aloud bar | **375×667:** button 478–543, bar 556–651. It is clear (same in 3 repeat runs, and on Unit 1 Q2 758). **820×1180:** 992–1056 vs bar 1112. **1280×900:** 712–776 vs bar 832. Screenshots `r2-u2q1-lookbtn-{375,820,1280}.png`, `r2-u1-q2-lookbtn-{375,1280}.png` |
| Look here into "The 4 is worth 40." (U12C2-03) | The list shows step 7, and the sticks are ringed at once (no cue on the big squares). `r2-u1-q2-look-worth-inplace-{1280,375}.png` |
| Look here into a moving step still cues | Unit 2 Q1 Look here → "10 tens make a new hundred.": 22 pieces held still (`transition: none`) during the cue, then released, so the push plays forward. Headless speech never reports "done", so the cue ran to the 6 s idle cap, as the curriculum checker noted |
| MG5 Extending Show me fits its hold | `addFrames([358, 467])` 9-step show-it: picture ends at 38.7 s at Normal vs `showMs` 40.2 s, and 32.9 s at Fast vs 34.1 s. The picture finishes before "Got it" opens, as before. `r2-ext-show-end-{normal,fast}.png` |
| One example at a time + watch-first guard (Fast, `watchFirst` on) | PV Unit 3, PV Unit 4, Extending Unit 1 and Extending Unit 2: **at most 1 playing at any time**. A tap outside while locked keeps it playing, Pause stops it, and a tap on the locked Check resumes it (all 4). PV Unit 4: pair → "Which way it points" → back to pair, then idle. Extending Unit 2: pair → "Find a ten first" → back to pair, then idle. PV Unit 3 and Extending Unit 1 hit my 240 s cap (4 runs at once in one headless Edge). Extending Unit 1 had moved on from the pair to its first extra tab by then. The pass back to the pair was not seen in this run for those two; it was seen in round 1, and the chain code is unchanged |

The harness (`u12r2harness.html` / `.tsx` at the pel-sr-ims root) is deleted. The dev server (port 5288) is stopped. Headless Edge (port 9666, scratch profile) is closed and the profile is deleted.

## 6. Noticed, not fixed

- **Fast speed still lags a little:** "400!" lands about 1.5 s after the Fast voice. Normal is within about 0.7 s. The per-step estimate (430 ms/word ÷ rate + 400 ms) is what remains. Option (b) (the show-it reads its own steps) would close it fully if Mr. Lee wants that later.
- **The Look-here scroll can be pushed down afterwards** if the Watch above is still playing and its step list grows (the scroll happens once, 0.5 s after the button appears). I saw this once in about 6 runs at 375 (the button ended at 548–613, partly under the bar). A ResizeObserver re-scroll would cover it, but it is more than this item asked for.
- The early `StuckBox` scroll margin is inline. Moving it into `.cfu-look-here-early` in `lab-base.css` would match the "styles in lab-base.css" rule.
- Rule proposals (curriculum §8, English §6) are for wrap-up, with picture pages.
