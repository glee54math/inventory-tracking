# MG2 Unit 7 "Adding Ones to a Number": step round 3 fixes (final polish, 2026-12-04)

- **Fixer:** math-lab-fixer (Claude). Not committed.
- **Inputs:** `step-round-3-english.md` (M7E3-01, -02, -03) and `step-round-3-curriculum.md` (M7C3-01, -02, -04). M7C3-03 was left for Mr. Lee (not touched).

## 1. Summary

**6 Fixed**, 0 Partly fixed, 0 Needs decision, 0 Not fixed. M7C3-03 (which button glows after a Pause while the Check is locked) is with Mr. Lee.

## 2. Items

| ID | Status | What changed | Where |
|---|---|---|---|
| M7E3-01 | Fixed | Check 5 show line: "… 58 + 2 = 60. **60 and** 2 more is 62." Vocabulary row 159 updated. | `MG2/.../units/AddingTwoDigitOneDigit.tsx:229`; `_planning/Grade-1/AdditionAndSubtractionWithin20Lab/vocabulary.md:159` |
| M7E3-02 | Fixed | Named messages for typing the part that fills now keep "of the N": Check 2b "6 of the 9 fill the ten. Count the rest."; Practice Fill-the-ten step 2 `` `${take} of the ${n.add} fills/fill the ten. Count the rest.` `` (same as the hint). | `AddingTwoDigitOneDigit.tsx:149`, `:509` |
| M7E3-03 | Fixed | `capTones` gets `case "together"`: a whole ten first ("The 5 go in.") colors the number added orange; "Put the ones together." (ones > 0) stays plain. | `MG2/.../diagrams/BaseTenBlocks.tsx:1141-1144` |
| M7C3-01 | Fixed | `StepCarousel` now registers `useWatchFirstResume`: a tap on the locked Check with nothing playing plays the paused picture on from its step, voice back on, opening pass back on (so its end opens the Check and the pass goes on). Nothing else in the file changed. | `shared/anim/StepFramePlayer.tsx:7`, `:476-494` |
| M7C3-02 | Fixed | Both players remember the picture that last played (`lastPlayed` ref, set in an effect on `walks`). The resume plays that picture if it is in the open view/tab, else the view's first picture. | `StepFramePlayer.tsx:478-490`; `shared/anim/StepListPlayer.tsx:539-554` |
| M7C3-04 | Fixed | Header comment lists `useWatchFirstActive()` / `useWatchFirstResume(fn)` under "Source:" and says the Gate's tap calls a registered resume. | `shared/anim/watchFirst.tsx:23-31` |

Difference from the reviewer's suggested code (M7C3-02): instead of "the example whose step is past 0 and not at the end", the resume uses the example that last played. That also picks the right picture when it was paused on its step 1, which the step test would miss. Same intent.

## 3. Changed files

- **Shared:** `shared/anim/StepFramePlayer.tsx` (`StepCarousel` only; used by MG5 Extending Units 1–4 and MG5 Place Value Units 3–4), `shared/anim/StepListPlayer.tsx` (`StepListCarousel`; MG2 Unit 7 only), `shared/anim/watchFirst.tsx` (comment only).
- **MG2:** `units/AddingTwoDigitOneDigit.tsx`, `diagrams/BaseTenBlocks.tsx`, `_planning/Grade-1/AdditionAndSubtractionWithin20Lab/vocabulary.md`.
- Not touched: `ExploreCarousel.tsx`, other labs' unit files.

The new resume in `StepCarousel` only runs from a tap on the locked Check (`WatchFirstGate.remind`), only when nothing is playing, and only with reduced motion off. Before this change MG5's tap did nothing but say the note and scroll; it still does both.

## 4. New or changed student text

- `AddingTwoDigitOneDigit.tsx:229` "Watch: keep 58 whole. 2 of the 4 fill the ten. 58 + 2 = 60. 60 and 2 more is 62."
- `:149` "6 of the 9 fill the ten. Count the rest."
- `:509` e.g. "5 of the 9 fill the ten. Count the rest." / "1 of the 9 fills the ten. Count the rest." / "4 of the 5 fill the ten. Count the rest."
- No new words; color only for "The 5 go in." / "The 1 goes in." (Ones-first, a whole ten first).

## 5. Verification

| Check | Result |
|---|---|
| `npx tsc --noEmit -p tsconfig.app.json` | Pass (0 errors) |
| `npx eslint` on the 5 changed code files | Pass (0 errors; only the existing react-refresh warnings) |
| `npx vite build` | Pass (only the usual chunk-size warning) |
| `node scripts/english-check.cjs --grade 1` on the unit | Pass: only the 6 approved *whole* flags |
| Browser, MG5 Extending `units[2]` (Add and Take Away to 1000) Explore, first visit, headless Edge 1280×1000, harness with `ExploreArea watchFirst` and a `WatchFirstGate` stand-in (harness deleted) | `sr3-mg5-ext-u4-open-1280.png`: the left example (256 + 137) plays on its own (Pause showing, step 2 of 7), Check locked. `sr3-mg5-ext-u4-resume-1280.png`: the right example (352 − 127) was played then paused, the locked Check tapped; 1.5 s later the **right** one plays again (Pause ✓, purple border), Check still locked. Confirms M7C3-01 and M7C3-02 in `StepCarousel`. |

Screenshots are in `step-screenshots/`. Headless speech never ends, so steps wait the 6 s `whenIdle` cap; this changes nothing shown.

Not run: the Unit 7 (`StepListCarousel`) resume in a browser; the change there is the same one line as in `StepCarousel` and type-checks.

## 6. Noticed, not fixed

- None new.
