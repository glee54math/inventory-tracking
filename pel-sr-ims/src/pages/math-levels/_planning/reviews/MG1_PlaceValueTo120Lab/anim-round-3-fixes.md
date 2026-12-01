# MG1 Place Value to 120: Explore animations, round 3 (final) fixes (2026-12-01)

## Summary
16 items in `anim-round-3-merged.md`: **15 Fixed, 1 Skipped (C3-10, accepted), 0 Needs decision, 0 Not fixed.**
This is the last round: no further review round runs. A look on a real iPad is still needed.

Verification (from `pel-sr-ims/`):
- `npx tsc --noEmit -p tsconfig.app.json`: passes (whole repo, so every KCheck user compiles).
- `npx eslint` on every changed file: 0 errors, warnings only, the same fast-refresh and unused-directive kinds as before.
- `npx vite build`: passes.
- `node scripts/english-check.cjs --grade 1` on the two changed unit files with new text: 0 flagged.
- Test import check: no `*Test.tsx` / `ModuleTest.tsx` imports `colorWords`, so Tests stay plain.
- No browser, screenshots or speech: headless screenshots are blank in this setup. Everything was checked by reading the code.

## Item table
| ID | Status | What changed | Where |
|---|---|---|---|
| C3-01 | Fixed | Taps on the read-aloud controls ("Turn on sound" banner, the toolbar's Read to me / speed / stop) no longer quiet the carousel or move the voice. Shared `KEEP_VOICE` selector. | `shared/anim/player.tsx:69`, `:84`; `shared/engine/ExploreArea.tsx:45` |
| C3-02 | Fixed | Only a real tap (`click`) quiets the carousel or moves the voice, not the start of a scroll (`pointerdown`). | `shared/anim/player.tsx:87`; `shared/engine/ExploreArea.tsx:57` |
| C3-03 | Fixed | "Take away tens": the taken sticks turn violet, not orange; "Take away 2 tens", "2 tens" in the word line, and 20 in "50 − 20 = 30" are violet. The carousel line colors "sticks" violet, 50 and 30 blue, 20 violet. | `MG1/.../diagrams/MovingPictures.tsx:262-325`; `units/TenMoreTenLess.tsx:352` |
| C3-04 | Fixed | Try-it "Tens" stepper is violet, like the hop arrow. The try-it sentence shows the start blue, the tens moved violet, and the result orange, like the chart marks. Practice hop wrap-ups color the numbers like the chart (start blue, landings orange), with "tens" and "ones" plain. | `units/TenMoreTenLess.tsx:372`, `:387`, `:485`, `:501` |
| C3-05 | Fixed | Unit 3 colors the two numbers everywhere outside the Test, with the left number blue and the right orange. This covers CFU checks 1–3 (prompts, show-it, praise), the carousel lines 36/63 and 45/42, and every Practice story, prompt, hint, Show me, explain and wrap-up. Equal numbers stay plain. Practice "Sticks and cubes" now colors the number too (orange). New helper `pvAB`. | `units/ComparingTwoDigitNumbers.tsx:23` and its uses |
| C3-06 | Fixed | Build 70: "70 = 70 + 0." colors the whole 70 violet (like the equation), the tens value 70 blue and the 0 orange, in both the caption and the tab line. The caption fix also covers 24 and 14 ("24 = 20 + 4", 24 violet). | `diagrams/MovingPictures.tsx:126`; `units/TensAndOnes.tsx:253-262` |
| C3-07 + E3-18 | Fixed | MG2 Unit 5 check 2 step 3 now reads "Before, you added 8 + 2 first. You got 14. Is the total the same this time?" It no longer says the new total, so the student compares it with their own 14 on screen. | `MG2/.../units/FluencyFactsWithin20.tsx:196` |
| E3-19 | Fixed | The hint is now "Before, you got 14. Look at your total now." | same, `:203` |
| E3-20 | Fixed | The wrong-answer line after "No" is the same sentence, with the comma ("Before, you got 14."). | same, `:204` |
| C3-08 | Fixed | Check 4's middle step ("How many are left?") has `look: LOOK.makeTen`. That Explore make-ten picture defaults to 8 + 5, so it shows "small = part + rest", not 7 = 1 + 6. | same, `:261` |
| E3-21 | Fixed | That step's nudge is now "1 went to the 9. Count the rest of the 7." | same, `:256` |
| E3-17 | Fixed | MG2 compare "more" picture: "Match them up. Start at 5." (the small row's number, colored), so the spoken "6. 7. 8." has its start. | `MG2/.../diagrams/JoinAnimations.tsx:850` |
| C3-09 | Fixed | The section glow now goes through the shared try-me glow. A `Segmented` inside `data-try-sections` joins the try-me list with the glow only (no raised look, no ✓). The open section counts as tried, including one opened by "Look here". Only one thing glows at a time, and nothing glows while a picture plays or with reduced motion. MG2 Unit 5's own effect and its `visited` state are removed. | `shared/engine/tryMe.ts:27-70`; `shared/styles/lab-base.css` (try-next rule); `FluencyFactsWithin20.tsx:326-330`, `:502` |
| C3-11 | Fixed | KCheck feedback (`nudge`, `why`, `showText`, `praise` on PickCheck, the twin, TypeCheck and follow-up steps) accepts colored text. The read-again key for a plain string is unchanged (`text|tries`), so no other lab's read-aloud changes. Colored feedback is keyed on the question's state plus tries (`feedbackKey`). MG1 Unit 2 and Unit 4 CFU feedback lines that name tens, ones, sticks or cubes are wrapped in `pv`; Unit 3's are wrapped in `pvAB`. "Look here" lines stay strings, since they are spoken only. The builder rule's "can't be colored yet" sentence is replaced. | `shared/components/KCheck.tsx:319` (+ type widenings); `MG1/.../units/TensAndOnes.tsx:60-170`; `TenMoreTenLess.tsx:113-139`, `:256-259`; `.claude/agents/math-lab-builder.md:311` |
| E3-22 | Fixed | The Take away tens caption says "1 ten is left" when 1 ten is left. | `diagrams/MovingPictures.tsx:276` |
| C3-10 | Skipped | The other looping pictures still pause while one talks. Accepted in the merged list. | — |

## Changed files
Shared files affect every lab that uses them:
- `shared/anim/player.tsx`: the carousel and MG2's Play pictures (MG1, MG2).
- `shared/engine/ExploreArea.tsx`: every lab-base lab. Only the click and toolbar handling changed; the "which picture talks" logic only matters where captions talk (MG1, MG2).
- `shared/engine/tryMe.ts` and `shared/styles/lab-base.css`: every lab-base lab. Only a lab that marks `data-try-sections` changes (MG2 Unit 5 today); other labs behave exactly as before.
- `shared/components/KCheck.tsx`: every K–5 lab with KCheck CFUs. Types are widened, and string feedback keeps its old key.

MG1:
- `MG1/PlaceValueTo120Lab/diagrams/MovingPictures.tsx`
- `units/TensAndOnes.tsx`
- `units/TenMoreTenLess.tsx`
- `units/ComparingTwoDigitNumbers.tsx`

MG2:
- `MG2/AdditionAndSubtractionWithin20Lab/units/FluencyFactsWithin20.tsx`
- `diagrams/JoinAnimations.tsx`

Docs: `.claude/agents/math-lab-builder.md`, one sentence (C3-11).

## Noticed, not fixed
- **MG2 Unit 5 glow order.** The section switch comes first on the page, so with one glow at a time, "Past 10" and then "Three numbers" glow before any button inside "Within 10". That is what Mr. Lee asked for (visit the other sections), but the "Within 10" buttons only glow after both sections are opened. Check this on screen.
- **Unit 3, equal Practice pair.** When the blocks equal the number, the numbers stay plain, because one number can't be both blue and orange. The blocks phrase is still blue.
- **Unit 4 hop step prompts** ("What is 10 more than 47?") stay plain. The chart colors the landing only once it is done, so coloring it in the prompt would give the answer away.
