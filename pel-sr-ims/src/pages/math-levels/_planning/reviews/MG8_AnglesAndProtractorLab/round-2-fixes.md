# MG8 Angles & Protractor — Round 2 fixes

Fixer run 2026-12-17. Source: `round-2-merged.md` (with `round-2-curriculum.md`, `round-2-english.md`).
All files are in `src/pages/math-levels/MG8/` unless a path says otherwise. Nothing committed.

## Summary

- **Fixed:** all 23 Fix rows (C2-01 … C2-15, E2-35 … E2-46), except for the parts listed below that need a shared change.
- **Not fixed (shared, logged for Stage 6):** the shared em-dash fill-in line (C2-04 rest), E2-40 (skip-then-miss doesn't say the Look here line or "In this example"), E2-47 (reasons spoken twice, dev-only StrictMode, Skip per the merge).
- **Needs a decision:** none. C2-10 (keyboard) can only be tested in part without a real iPad (see the C2-10 row).

## Items

| ID | Status | Change | Where |
|---|---|---|---|
| C2-01 (+E2 note) | Fixed | New Watch step in the turn example: "A full turn is 360°. It is cut into 4 equal quarter turns." (4 quarter wedges, no 90). Check Q1 ("A quarter turn is ☐°") now looks there. Every Check part's Look here checked: none states its own answer. | units/AnglesAreTurns.tsx:30, :57 |
| C2-02 + E2-35 | Fixed | In between range praise: picture way "Yes! The violet ray is between 270° and 360°." (no size); words way keeps "m° is …" (m is already typed in box 1). | units/AnglesAreTurns.tsx:479–495 |
| C2-03 | Fixed | Check protractors are the Practice size: wrapped in `.ap-check-big`; lab CSS lifts the 520 px picture limit and puts the follow-up column under the picture. Measured 609 px (358-unit view, R 140) = **4.15 px per degree** in every Check picture, U2 Q3 tool and U3 Q1/Q4 tools, at 820×1180 and 1180×820. | MG8_AnglesAndProtractorLab_styles.css:396–405; units/MeasureWithAProtractor.tsx:239; units/DrawAnAngle.tsx:239 |
| C2-04 + E2-36 + E2-42 | Fixed (lab part) | Lab-local reasons for each named slip: `slipWhy` (tens / small marks past a ten) on U2 Check Q1–Q4; Compare-ways Way 2 + subtract diagnoses; U3 Draw-it step 2, Q2/Q3/Q6 follow-ups; U4 Three parts, Find n, stories, Add the parts. Reasons never print this box's or a later box's answer (brute force). | units/MeasureWithAProtractor.tsx:78–95, :420; units/DrawAnAngle.tsx:403; units/AddAndFindAngles.tsx:236–265, :325, :403, :446; diagrams/ProtractorTool.tsx drawWhy |
| C2-05 | Fixed | U3 Check follow-ups open steps that teach them: new 90° Watch steps "2 right angles side by side … straight angle" and "… all the way around, a full turn"; LOOK.right / obtuse / straight / full. | units/DrawAnAngle.tsx:31; diagrams/u3Scenes.tsx:72 |
| C2-06 | Fixed | Clock-story hint and Show me use the clock (from the story's number, clockwise), plus a rest-of-the-turn step for "How many more make a full turn?". | units/AnglesAreTurns.tsx:434; diagrams/u1Scenes.tsx:47–52 |
| C2-07 | Fixed | Undid the round-1 CSS that hid earlier Watch cards. New `WatchCarousel` → `HoldHeight` lays out every example's finished step list out of sight and reserves the tallest finished height from the start (+4 px for rounding). **0 px movement** below the Watch in all 4 units at both sizes, 0 hidden cards. | apKit.tsx:120–230; MG8_AnglesAndProtractorLab_styles.css:370 |
| C2-08 | Fixed | Right/straight follow-ups vary (straight 2 / full turn 4 / 270° 3 / more to a full turn 270 / 15° fill 6; 180 → 2/3/4/6). Spread ~20–25% each; t = 180 never prints its answer. | units/DrawAnAngle.tsx:339–375 |
| C2-09 | Fixed | Sam right in Find n: "Yes! Sam is right." (no box numbers). | units/AddAndFindAngles.tsx:366 |
| C2-10 | Fixed (keyboard part can't be fully tested) | Landscape Measure/Draw Practice: the one-column picture is `position: sticky; top: 0` (stays on screen beside the boxes as the page scrolls). The shell sets `data-kb-open` when `visualViewport` height < 80% of the window, and the pin turns off then so the keyboard can't trap the boxes under it. Headless: sticky at 1180×820, normal at 820×1180. Real iPad keyboard not tested. | MG8_AnglesAndProtractorLab.tsx:434–445; MG8_AnglesAndProtractorLab_styles.css:435–443 |
| C2-11 | Fixed | A protractor the student places starts flat, 40 units to the right (`placeStart`), clear of −1°/+1°. At 1180×820 and 820×1180 the +1° button's center hits the button (elementFromPoint). | diagrams/u3Scenes.tsx:117 |
| C2-12 | Fixed | Landscape one-column protractor centered in its box. | MG8_AnglesAndProtractorLab_styles.css:407 |
| C2-13 | Fixed | Jo lines: nothing before "Which numbers did Jo read?" names the color; Yes → "Yes! Jo read the numbers whose 0 is on the black ray."; No → "Right! Jo's number is not the angle." | units/MeasureWithAProtractor.tsx:288 |
| C2-14 | Fixed | U3 Check Q3 replay letters dot D (`dotLabel`); Check numbered 1–6 with no repeats. | diagrams/u3Scenes.tsx:52; units/DrawAnAngle.tsx |
| C2-15 | Fixed | Unknown third part n: dashed orange outline (not part 1's blue); the whole's label moves off any ray (`labelDir`). | diagrams/u4Scenes.tsx:23, :30; diagrams/AngleNode.tsx:51 |
| E2-37 | Fixed | "Dot A makes an angle with the black ray. How many degrees is it? ☐°" (Practice + Test). Voice now reads "Dot eigh". | units/DrawAnAngle.tsx:479; units/DrawAnAngleTest.tsx |
| E2-38 | Fixed | Stories use `storyThing(total)`: a door only when ≤ 110° in all, door "pushes"; "…did it open in all? Call it n."; missing story "in two pushes. The first push … the second push". | apKit.tsx:109; units/AddAndFindAngles.tsx:434; units/AddAndFindAnglesTest.tsx:97 |
| E2-39 | Fixed | Each equation is said once (in the work line), not in the caption too (U2 neither-way, U4 add/eq/three-part captions). The doubled "4 quarter turns" line is gone. | diagrams/u2Scenes.tsx:170; diagrams/u4Scenes.tsx:47, :71 |
| E2-40 | Not fixed (shared) | Skip-then-miss plays the Look here step but doesn't say the LOOK line or "In this example". Logged. | shared StepFramePlayer / KCheck |
| E2-41 | Fixed | No "these" where there is no picture; straight-angle question reworded. | units/DrawAnAngle.tsx:355; units/DrawAnAngleTest.tsx:108 |
| E2-43 | Fixed | U4 Check Q2/Q4: story, then "Write the equation. ☐ + n = ☐" on its own line. Q3 split into short sentences. | units/AddAndFindAngles.tsx:101 |
| E2-44 | Fixed | U1 Test Q3 "Which is true about this angle?" and Q4 "The violet ray turns … Then it turns k° more. How many degrees is the angle?" — the Practice wording. | units/AnglesAreTurnsTest.tsx |
| E2-45 | Fixed | "slanted" said in the Watch ("It is slanted.") and in the slanted story; "equation" used in the Watch caption; both on the vocabulary list. | diagrams/u3Scenes.tsx:41; Grade-4 plan vocabulary.md |
| E2-46 | Fixed | Leftovers: "Then count"/"Count" by case; "They are the same size. The answer is 0."; fill diagnoses; by-eye "Turn the violet ray more / a little more / back"; "Read the number in the other color at the violet ray." | diagrams/u2Scenes.tsx:122; units/AnglesAreTurns.tsx; diagrams/ProtractorTool.tsx |
| E2-47 | Skip | Dev-only double speech (React StrictMode), per the merge. | — |
| Tab bar (curriculum note) | Fixed | At ≤ 860 px the unit rail wraps, so all 4 units + Module Test show at 768/820. | MG8_AnglesAndProtractorLab_styles.css:424 |

## Changed files

- `MG8/MG8_AnglesAndProtractorLab.tsx`, `MG8/MG8_AnglesAndProtractorLab_styles.css`
- `MG8/AnglesAndProtractorLab/apKit.tsx`
- `MG8/AnglesAndProtractorLab/diagrams/`: `AngleNode.tsx`, `ProtractorTool.tsx`, `u1Scenes.tsx`, `u2Scenes.tsx`, `u3Scenes.tsx`, `u4Scenes.tsx`
- `MG8/AnglesAndProtractorLab/units/`: `AnglesAreTurns.tsx`, `AnglesAreTurnsTest.tsx`, `MeasureWithAProtractor.tsx`, `MeasureWithAProtractorTest.tsx`, `DrawAnAngle.tsx`, `DrawAnAngleTest.tsx`, `AddAndFindAngles.tsx`, `AddAndFindAnglesTest.tsx`
- `_planning/Grade-4/AnglesAndProtractorLab/plan.md` (Round 2 changes section), `vocabulary.md` (slanted, n, equation, push)
- `src/pages/admin-glossary/glossaryData.ts` ("iPad protractor (move, turn, draw)" entry: Check size, landscape pin, start spot, by-eye words)

## New or rewritten student text (main lines)

- U1 Watch: "A full turn is 360°. It is cut into 4 equal quarter turns." Look here: "Look here. A full turn is cut into 4 equal quarter turns."
- U1 clock: "The dashed orange turn goes on to {n}. It finishes the full turn." / "360 − m = x. It needs x° more."
- U1 In between: "Yes! The violet ray is between 270° and 360°." Wrong: "Count the quarter turns again." / "The violet ray turned much farther. Look at the whole shaded turn, not the small gap." / "The ray has not turned that far." / "The violet ray did not turn that far. Count the quarter turns." Words way: "m° is more than X°." / "m° is less than X°."
- U2: "Count the tens again." / "Count the small marks again past {ten}. Each one is 1°." / "Switch them. The first box is the black ray." / "Read the blue numbers." / Jo: "Yes! Jo read the numbers whose 0 is on the black ray." / "Right! Jo's number is not the angle."
- U3: "Put 2 right angles side by side. They make one straight line, a straight angle." / "Keep adding right angles until they go all the way around, a full turn." / "2 right angles go only halfway around. Keep counting by 90s to 360." / "Count up by tens again from 35." / "Dot A makes an angle with the black ray. How many degrees is it? ☐°" / "Turn the violet ray a little more." / "Count up by tens, then the small marks to {want}."
- U4: "Write the equation. ☐ + n = ☐" / "That number is the part you are looking for. The first box is the part you know, the one with a number on it." / "That is the part you know. n is the other part." / "Take away both parts you know, not just one." / "That adds. Take the whole away from 180." / "Yes! Sam is right." / "Add the two pushes. Now the door is open 65°."

## Verification

| Check | Result |
|---|---|
| `npx tsc --noEmit -p tsconfig.app.json` | Pass (0 errors, whole program) |
| eslint lab folder + shell | Pass (0 errors; 88 warnings, all only-export-components) |
| `node scripts/check-tab-stars.mjs` | Pass |
| english-check grade 4 | Pass: 0 over the limit; 27 flags, all false positives or accepted (passive "is cut/slanted/split", N placeholders, "whose" in the Jo line) |
| Brute force (4000 draws per Practice kind, 2000 Test sittings) | Pass: 0 Test leaks; no praise/reason/replay/Look here prints a current or later answer except by-design cases (Compare ways: both ways give the same answer; Turns q=2 explain equals the rest; a typed other-scale number echoed back — 3 in 4000 or rarer); Yes 49–51% Practice and Tests; by-eye 90 follow-ups ~20% each of 2/3/4/6/270, by-eye 180 ~25% each of 2/3/4/6; 0 a/an slips; no "Right! … right angle" |
| Protractor size | 609 px wide (358-unit view, R 140) = 4.15 px/deg in every Check picture and tool, Practice and unit Tests, at 820×1180 and 1180×820 |
| Watch: 0 px movement, all steps visible | Pass, all 4 units × 820×1180 and 1180×820 (45–60 s each): moved 0, 0 hidden cards; reserved height 2–4 px above the tallest finished view |
| Headless Edge Check walks, sound on (taps, typing, drags) | U1 (820), U2 (820 + 1180: protractor dragged onto the vertex and turned with the knob), U3 (820 + 1180: violet ray dragged, ±1°, protractor placed for Q4), U4 (820 + 1180): every wrong answer got its own reason, 2nd miss showed Look here, 3rd showed the Watch; every right answer got its praise; spoken lines match the screen. Fresh student skip-then-miss on U1 Q1 plays the no-90 step. |
| Practice walk | U1 In between (words): wrong k → "Add the 180° it turned first."; wrong range → "200° is more than 180°."; wrong rest → "That is the turn so far. How much is left?"; retry owed after help ("Try one like it.") |
| Overflow / errors | Every unit's Explore/Practice/Test at 768×1024, 820×1180, 1180×820, 1366×1024: 0 elements past the right edge, 0 console errors |

Screenshots: `screenshots/round-2-fixes/` — `r2f-u1-q1-skipmiss-820.png` (C2-01), `r2f-u2-q3-tool-820.png`, `r2f-u2-q3-placed-1180.png`, `r2f-u2-check-done-*.png`, `r2f-u2-practice-*.png` (C2-03/C2-10/C2-12), `r2f-u3-q4-start-1180.png` (C2-11), `r2f-u3-q4-done-820.png`, `r2f-u3-check-done-1180.png`, `r2f-u3-practice-1180.png`, `r2f-u4-check-done-*.png`, `r2f-u2-test-q1-*.png`, `r2f-u1-between-story-820.png`, `r2f-prac-1-1-768.png` (rail wraps), `watch-u1-1180-1.png`, `watch-u4-820-1.png` (Watch with room reserved).

## Shared causes (logged, not edited this round)

- Shared em-dash fill-in line ("—" generic wrong line) in `shared/components/StepProblem.tsx` (~:337) and the generic "Not yet. Look at the diagram" fallback: this lab now gives its own reasons everywhere it found them, but any slip without a lab reason still falls back to them.
- E2-40: skip-then-miss doesn't speak the LOOK line / "In this example" (shared KCheck/StepFramePlayer).
- E2-47: first-miss reasons are spoken twice in dev (StrictMode); not in a build.
- `PictureBox` has an inline `max-width: 520px`; this lab overrides it with CSS attribute selectors (`.ap-check-big`). A `maxWidth` prop on PictureBox/WithColumn would be cleaner.
- Shared `planVisual` words mode: a no-picture Practice draw (e.g. U1 In between words) shows an empty dashed picture box (~30 px) until the first miss (seen at 820×1180, U1 Practice → In between, words draw).

## Noticed, not fixed

- U1 Watch clock: the "ray" labels overlap the 12 and 3 numbers (was there before this round).
- The empty dashed picture box on no-picture Practice draws (shared, above).
- Voice reads "n" as "en" and "A" as "eigh" (shared speech list; sounds right).
