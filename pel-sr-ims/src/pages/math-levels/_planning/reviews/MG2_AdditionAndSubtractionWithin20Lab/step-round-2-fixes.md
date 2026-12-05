# MG2 Unit 7 "Adding Ones to a Number": step round 2 fixes (2026-12-04)

Fixer (Stage 5) for `step-round-2-merged.md`. Nothing committed.

## 1. Summary

**8 of 8 Fix items fixed.** 0 partly fixed, 0 needs decision, 0 not fixed. The lead's
M7C2-02 change (no glow on Pause, `shared/engine/tryMe.ts`) was spot-checked in screenshots
and works: no glow while 34 + 5 plays, and the glow comes back on ▶️ Play once it is paused.

## 2. Items

| # | ID | Status | What changed | Where |
|---|---|---|---|---|
| 1 | M7C2-01 (Major) | Fixed | New hooks `useWatchFirstActive()` and `useWatchFirstResume(fn)` in `watchFirst.tsx` (additive; the context also carries `registerResume` / `resume`). `StepListCarousel`'s outside-tap handler returns early while the Check is locked, so a 🔊, "Read all", the note or the page no longer pauses, quiets, or ends the opening pass, and a tap in the first 0.6 s no longer cancels the first play. A tap on the locked Check ("Watch the picture first.") now also starts the open tab's first picture again from its step when nothing is playing (and resumes the opening pass; a `noPass` tab such as "Your numbers" resumes as "tab" only). MG5's `StepCarousel` got only the same lock guard in its tap handler; nothing else there changed. | `shared/anim/watchFirst.tsx:29-38, 84-100, 140-161, 166-173`; `shared/anim/StepListPlayer.tsx:466-468, 512-522, 538-552`; `shared/anim/StepFramePlayer.tsx:435-436, 459-465` |
| 2 | M7C2-03 | Fixed | The `sayKey` effect reads the voice setting from a ref (`speakRef`) and its deps are `[sayKey, playing, id, k]`. A tap outside during the "Look here" line (which quiets the voice) no longer cancels the wait: the cued step still acts itself out when the line ends (read aloud only if the voice is still on). | `StepListPlayer.tsx:146-149, 234-254` |
| 3 | M7C2-04 (Polish) | Fixed | Comments updated in the unit's Explore header and the `StepListCarousel` doc comment; glossary "Step-by-step player" sentence and the "Watch first" entry updated to the new tap rule. | `AddingTwoDigitOneDigit.tsx:244-253`; `StepListPlayer.tsx:430-441`; `admin-glossary/glossaryData.ts:236, 254` |
| 4 | M7E2-01 | Fixed | "The 10 make a new ten." → "10 ones make a new ten." in the Explore Ones-first slide step, the Check 3b prompt and the Practice Ones-first step 2 prompt (rest-0 form now matches too). | `BaseTenBlocks.tsx:555-556`; `AddingTwoDigitOneDigit.tsx:182, 577` |
| 5 | M7E2-02 | Fixed | 34 + 5 note → "`${add}` is not enough to fill the ten. Both ways are the same here: add the ones." | `AddingTwoDigitOneDigit.tsx:294` |
| 6 | M7E2-03 | Fixed | Check 5 show line → "Watch: keep 58 whole. 2 of the 4 fill the ten. 58 + 2 = 60. 2 more is 62." | `AddingTwoDigitOneDigit.tsx:229` |
| 7 | M7E2-04 | Fixed | Practice Fill-the-ten step 2 Show me → "9 is 5 and 4. 5 of the 9 fill the ten. 4 are the rest." (fills/fill and is/are kept). | `AddingTwoDigitOneDigit.tsx:505` |
| 8 | M7E2-06 / -07 (Polish) | Fixed | E2-06: a whole ten first (30 + 5, 30 + 1) the `onesAll` step now says only "No new ten this time." (the step before already says "The 5 go in."). E2-07: vocabulary rows 153 (new wording), 154 ("new stick" also in the CFU Q3 show line; kept/changed is with Mr. Lee, E2-05), 156 (E2-06), new row for the 34 + 5 note, and row 158 (Practice Show me, CFU Q5 show line). | `BaseTenBlocks.tsx:570-571`; `_planning/Grade-1/AdditionAndSubtractionWithin20Lab/vocabulary.md:153-159` |

Not touched (for Mr. Lee): M7E2-05 "new stick" vs. "new ten"; all of `step-round-1-merged.md` "Not fixed".

## 3. Changed files

- `src/pages/math-levels/shared/anim/watchFirst.tsx` (**shared**, additive): every lab with Watch first. `WatchFirstGate`'s tap now also calls the registered resume; only `StepListCarousel` (MG2 Unit 7) registers one, so elsewhere it is a no-op.
- `src/pages/math-levels/shared/anim/StepListPlayer.tsx` (**shared**; only MG2 Unit 7 uses it).
- `src/pages/math-levels/shared/anim/StepFramePlayer.tsx` (**shared**: MG5 Extending all units, MG5 Place Value Units 3–4): only the lock guard in `StepCarousel`'s tap handler. Outside the lock (later visits, labs without Watch first) behavior is unchanged.
- `src/pages/math-levels/MG2/AdditionAndSubtractionWithin20Lab/units/AddingTwoDigitOneDigit.tsx`
- `src/pages/math-levels/MG2/AdditionAndSubtractionWithin20Lab/diagrams/BaseTenBlocks.tsx`
- `src/pages/admin-glossary/glossaryData.ts`
- `src/pages/math-levels/_planning/Grade-1/AdditionAndSubtractionWithin20Lab/vocabulary.md`
- Not changed: `ExploreCarousel.tsx`, other labs, `shared/engine/tryMe.ts` (the lead's change).

## 4. New or rewritten student text

| Where | Text |
|---|---|
| Explore Ones-first step 5 (`BaseTenBlocks.tsx:556`) | "13 is 10 and 3. 10 ones make a new ten." |
| Explore Ones-first `onesAll` step, a whole ten first (`BaseTenBlocks.tsx:571`) | "No new ten this time." |
| Explore note, one picture with no new ten (`AddingTwoDigitOneDigit.tsx:294`) | "5 is not enough to fill the ten. Both ways are the same here: add the ones." (adding 1: "1 is not enough to fill the ten. …") |
| Check 3b prompt (`:182`) | "12 is 10 and 2. 10 ones make a new ten. How many tens now?" |
| Check 5 show line (`:229`) | "Watch: keep 58 whole. 2 of the 4 fill the ten. 58 + 2 = 60. 2 more is 62." |
| Practice Fill the ten step 2 Show me (`:505`) | "9 is 5 and 4. 5 of the 9 fill the ten. 4 are the rest." (1 of the 9 fills / 1 is the rest) |
| Practice Ones first step 2 prompt (`:577`) | "13 is 10 and 3. 10 ones make a new ten. How many tens now?"; landing on a ten: "10 ones make a new ten. How many tens now?" |

## 5. Verification

| Check | Result |
|---|---|
| `npx tsc --noEmit -p tsconfig.app.json` | Pass (0 errors) |
| `npx eslint` on the 6 changed code files | Pass: 0 errors (26 warnings, all the existing `react-refresh/only-export-components`) |
| `npx vite build` | Pass (only the usual large-chunk warning) |
| Test import check | Unchanged (no Test file touched) |
| Generator brute force | Not rerun: no generator logic changed, only fixed strings plus "of the `${n.add}`" in one Show me (same plural logic as the hint above it) |
| `node scripts/english-check.cjs --grade 1` (unit + diagram) | 0 over the limit; 8 flags, all the approved *whole* |
| Browser (headless Edge, throwaway harness rendering Unit 7 Explore inside TtsProvider / EarlyLearnerProvider / ExploreArea watchFirst, `as20-lab lab-base lab-early`; harness deleted) | See screenshots below. Note: headless speech never ends, so steps wait the 6 s whenIdle cap after a spoken line; this slows the runs but changes nothing shown. |

Screenshots (`step-screenshots/`):
- `sr2-34-5-playing-no-glow-1280.png`: first visit, 34 + 5 playing, ⏸️ Pause shown, **no glow** (probe `glow=[]`), Check locked. New 34 + 5 note visible.
- `sr2-tap-note-keeps-playing-1280.png` and `sr2-tap-note-later-1280.png`: a page tap at 0.2 s (before the opening play), the note's 🔊 at 2.5 s and a page tap at 3.2 s. The first play still starts and keeps going (step 3 of 4 later), Check still locked, no glow.
- `sr2-pause-only-stays-paused-1280.png` (control): student taps ⏸️ Pause at 2.5 s. The picture stays paused, glow on ▶️ Play (the tryMe fix: the glow is back once it stops).
- `sr2-locked-check-tap-restarts-1280.png`: same Pause, then a tap on the locked Check at 3.5 s. The picture plays again (⏸️ Pause shown, probe `pauseBtns=1`).
- `sr2-look-tap-during-line-still-acts-1280.png`: Check open; a "Look here" to 38 + 5 Ones first step 2 with its line playing, and a page tap during the line. The step still acts itself out (frame full, "10!", 2 + 3 split), not frozen at "8 ones, empty frame".
- `sr2-captions-38-5-30-5-30-1-1280.png`: full lists. 38 + 5 step 5 "13 is 10 and 3. 10 ones make a new ten."; 30 + 5 and 30 + 1 step 3 "No new ten this time." after "The 5 go in." / "The 1 goes in."
- `sr2-mg5-ext-u4-opening-play-after-early-tap-1280.png`: MG5 Extending `units[2]` Explore, first visit, a page tap at 0.2 s. `StepCarousel`'s opening play still starts (256 + 137, step 2 of 7, Pause shown, no glow).

Not done: a screenshot sweep at all 5 sizes and the full CFU help-ladder walk (no layout or CFU logic changed, only text and tap handling).

## 6. Noticed, not fixed

- `sr2-locked-check-tap-restarts-1280.png` and `sr2-tap-note-later-1280.png`: while 34 + 5 step 1 acts out, the Keep box's "30" label is drawn very small for a moment (mid-animation). It looks like the known mid-hop label issue (M7C1-04, with Mr. Lee), not something new.
- After a resume, step 1 acts itself out again from its start (the player's "Play acts the step out" rule). This is expected but a step 2+ pause replays only that step, not the whole example.
- The optional idea in M7C2-01 part 3 (glow Play / "Press Play." after about 10 s paused) was not built. The lock-tap resume and the restored Play glow cover the trap.
