# MG5 Shapes & Equal Shares — round 1 fixes (2026-12-04)

Applied: `round-1-merged.md` (from `round-1-curriculum.md` SHC1-nn and `round-1-english.md` SHE1-nn) with Mr. Lee's 4 decisions.
Paths are relative to `src/pages/math-levels/MG5/ShapesAndEqualSharesLab/` unless they start with `src/` or `shared/` (= `src/pages/math-levels/shared/`).

**Summary:** 14 Majors fixed (SHC1-01…07, SHE1-01, -05, -06, -14, -20, -21, -22). 32 Minors / Polish fixed. 1 kept as is by decision (SHC1-24). Rule proposals left for wrap-up. Nothing committed.

## Mr. Lee's decisions

| # | Decision | Done |
|---|---|---|
| 1 | SHC1-01 Key Idea hidden on Test tabs, all labs; reword U1/U3 Key Ideas to the method | `shared/styles/lab-base.css:423` `.lab-base .unit:has(.unit-test) > .key-idea { display: none; }` (every shell renders `.unit > aside.key-idea`; `UnitTestView` renders `.unit-test`, results included). Module Tests have no Key Idea box already. U1 Key Idea `units/ClassifyingShapesByAttributes.tsx` (last block: "Count the sides and the angles. The count tells the name, not the look. Start at the dot. Go around once. Count the faces of a cube in pairs." — no shape-count list, no "A cube has 6 faces."). U3 Key Idea `units/EqualSharesOfCirclesAndRectangles.tsx:639` "…Count the equal shares to name them." Glossary entry updated (`src/pages/admin-glossary/glossaryData.ts:89-91`). |
| 2 | SHC1-14 Yes/No twins random, this lab only | Lab's own Check data, no shared change: U1 Q2 `units/ClassifyingShapesByAttributes.tsx:150` (`twinYes`; Yes twin = pentagon pointing in, No twin = hexagon pointing in); U2 Q2 `units/PartitioningRectangles.tsx:84-85` (No twin = uneven columns [0.17, 0.33, 0.22, 0.28], with "Now the column lines move…" follow-up); U3 Q2/Q3 `units/EqualSharesOfCirclesAndRectangles.tsx:108-117` (`yes2`, `yes3`). |
| 3 | SHC1-18 shorten Unit 3 first Watch example | `diagrams/scenes3.tsx:297-327` Thirds of a circle is 5 steps (cut / apart / lay / thirds / whole), was 8. Look-here and show-it indexes re-pointed by name (`th.at.thirds`, `LOOK.apart`, `LOOK.wholeCount`). **Measured** first-visit wait in Edge (sound off, slow pace, 820×1180): Check unlocked at **~40 s** (was ~68 s). Screenshot `r1-u3-watch-first-unlocked.png`. |
| 4 | English word calls | "lopsided" explained once: `diagrams/scenes1.tsx:362` "It looks lopsided. Lopsided means not even." + new step `:366` "It still has 4 angles. It is a quadrilateral too." · "blue parts": `units/EqualSharesOfCirclesAndRectangles.tsx:221`, Watch `diagrams/scenes3.tsx:366` says "parts" until "It fits. Same size. They are halves." · "from one angle to the other": `diagrams/scenes3.tsx:362` · words-only "Add the rows" asks one total step `units/PartitioningRectangles.tsx:566` "How many squares in all? Add the rows." (picture draws ask "How many rows?" half the time, `:541`) · "cut into" kept only where it names the cut (`diagrams/scenes3.tsx:445, 457`). |

## Every finding

| ID | Sev | Status | Where (file:line) |
|---|---|---|---|
| SHC1-01 | Major | Done (decision 1) | see above |
| SHC1-02 | Major | Done. "Two rules" story is "Here are shapes A, B and C." (`units/ClassifyingShapesByAttributes.tsx:752`); step 1 "Count shape X. How many angles?" (`:762`); rule number printed only at step 2. Brute: typed answer printed earlier 0%. | |
| SHC1-03 | Major | Done. "Same size?" story "Look at the parts of this rectangle." (`units/PartitioningRectangles.tsx:643`); Yes/No 48.6/51.4. | |
| SHC1-04 | Major | Done. Cut family picked first, then equal/not-equal version (`diagrams/scenes3.tsx:655 makeWhole`, `:677 makeTwoWays`); the uneven square is left 49.5%. Brute per family 47–51% Yes. | |
| SHC1-05 / SHE1-20 | Major | Done. New Look-here set `units/EqualSharesOfCirclesAndRectangles.tsx:41` (apart, wholeCount, name, ssCount, ntCount, notThirds…); no line says an answer; Q4 points at "Pull them apart" step. U1 lopsided Look here `units/ClassifyingShapesByAttributes.tsx:42` "Look here. Count the angles, not the look." | |
| SHC1-06 / SHE1-05 | Major | Done. U1 Q3 why A "Count the angles of shape A. A quadrilateral has 4." (`units/ClassifyingShapesByAttributes.tsx:262`); follow-up asks "Count shape A. How many angles?" (`:274`). | |
| SHE1-06 / -14 / -21 | Major | Done. Twin wrong lines: U1 "Count the angles. The angle that points in counts too."; U2 "Lay one part on the next one. Look for a gap." (`units/PartitioningRectangles.tsx:145, 157, 179`); U3 "Look for a gap." | |
| SHC1-07 | Major | Done. `diagrams/DotGridDraw.tsx:40 drawCheck` rejects 3-in-a-line, crossing, and touching (a corner on another side / overlapping sides); lines `:65-67`. Brute: 200,000 random dot sets, 0 disagreements with an independent simple-polygon check. Edge on touch: the reviewer's pinched 19,3,31,28,17 → "The sides touch. Tap Start over and try other dots." (`r1-u1-dotgrid-sides-touch.png`). | |
| SHE1-01 | Major | Done (shared). `shared/tts/mathSpeech.ts:182` AFTER_LETTER adds have, had, was, were, follows, looks, fits, makes, gets, goes, shows. "Shape A have/follows/has" → "ay"; "A pencil on an inch ruler." unchanged. | |
| SHE1-22 | Major | Done. "How many halves make the whole circle?" (`units/EqualSharesOfCirclesAndRectanglesTest.tsx:53-57`, used by the Module Test). | |
| SHC1-08 / SHE1-18 | Minor | Done (decision 4). `units/PartitioningRectangles.tsx:566`. | |
| SHC1-09 / SHE1-02 (cube) | Minor | Done. Lit faces `pick([0,0,2,4])` (`units/ClassifyingShapesByAttributes.tsx:649`); "N faces have numbers. How many more faces? Count on." Typed answer 6: 50% (was 100%). 3 removed (3 lit printed the answer 3). Test half: `units/ClassifyingShapesByAttributesTest.tsx:80`. | |
| SHC1-10 | Minor | Done. "Which is bigger?" / "Which is smaller?" variant (`units/EqualSharesOfCirclesAndRectangles.tsx:557, 567`); answers ~1/3 each. Test too (`…Test.tsx:63`). | |
| SHC1-11 | Minor | Done with SHC1-04 (triangle and grid cuts appear in Yes and No). | |
| SHC1-12 | Minor | Done. Rows ≠ row size (`units/PartitioningRectangles.tsx:695`; Test same). Brute: trap = answer 0. | |
| SHC1-13a | Minor | Done. Practice "Name the shape" draws a shape with an angle that points in ~30% for 4+ angles (`units/ClassifyingShapesByAttributes.tsx:470`, `diagrams/ses.tsx:149 dentAt`). | |
| SHC1-13b | Minor | Done. "Add the rows" picture draws ask "How many rows?" half the time with row numbers (`units/PartitioningRectangles.tsx:541, 579, 598`; `diagrams/scenes2.tsx:246` new `hintRows`/`rowsAsk`/`rowCount` frames). | |
| SHC1-14 | Minor | Done (decision 2). | |
| SHC1-15 / SHE1-29 | Minor | Done. U2 move Look here line "parts"; U3 Q2 → `ntCount`, Q3 → `ssCount` ("Count the parts of one square"). | |
| SHC1-16 | Minor | Done. "These 3 dots are in a line. Tap Start over." + violet ring on the middle dot (`diagrams/DotGridDraw.tsx:127`; `r1-u1-dotgrid-line-ring.png`). | |
| SHC1-17 | Minor | Done. "Same size?" avoids the last total (`units/PartitioningRectangles.tsx:626 lastUnevenTotal`), R 2–4 × C 3–5. | |
| SHC1-18 | Minor | Done (decision 3). | |
| SHC1-19 | Minor | Done. "2 halves make the whole square." (`diagrams/scenes3.tsx:388`), "4 fourths make the whole rectangle." (`:457`). | |
| SHC1-20 | Polish | Done. Q1 hexagon corners pushed out (`units/ClassifyingShapesByAttributes.tsx:87-95`). | |
| SHC1-21 | Polish | Done (shared, opt-in). `shared/components/KCheck.tsx:40` `RightReplay` context, provided at `:270`, `replaying` at `:664`; `diagrams/ses.tsx:180` GeoShow reads it (page reading removed). Other labs: nothing reads the context, so no change. Edge: right answer to U1 Check Q1 → picture StepPlay `pace="quick"` within 0.3 s, follow-up at 2.3 s (`r1-u1-check-right-replay.png`). | |
| SHC1-22 | Polish | Done. `diagrams/ses.tsx:269 yesNoSlots`; U1 Test Q4/Q9, U2 Test Q5/Q7, U3 Test Q4/Q5/Q9/Q10, Module Q3/Q7/Q12/Q15 (`units/ModuleTest.tsx:16`). Brute 1,500 sittings each: every slot ~50/50, Yes count ≠ No count in 0 sittings. | |
| SHC1-23 | Polish | Done. Now you try picker is big `choice` buttons "3 angles"…"6 angles"; "n of target" counter moved under the grid (`diagrams/DotGridDraw.tsx:146`). | |
| SHC1-24 | Polish | Kept: LAB_NEEDS stays MG4 only (merged list). | |
| SHC1-25 / SHE1-28 | Polish | Done (decision 4). | |
| SHE1-02 | Minor | Done. "This rectangle has 8 parts…" (`diagrams/scenes2.tsx:93`), "This circle has equal shares." (`units/EqualSharesOfCirclesAndRectangles.tsx:132`), "Look at the parts of this …", "have numbers". | |
| SHE1-03 | Minor | Done. "Two squares. They are the same size." (`units/EqualSharesOfCirclesAndRectangles.tsx:515`, `diagrams/scenes3.tsx:355`), "Three rectangles, all the same size." (`:445`). | |
| SHE1-04 | Polish | Done. Retry reasons are statements ("Look for a gap."). | |
| SHE1-07 | Minor | Done. "dent" removed from all student text; labels "points in"; why "Count the sides where it points in. Go around once." (`units/ClassifyingShapesByAttributes.tsx:216`). | |
| SHE1-08 | Minor | Done. "Which face makes a pair with the top face?" (`:716`), hint "A pair is on the other side of the cube. Look there." | |
| SHE1-09 | Minor | Done (`:42`). | |
| SHE1-10 | Minor | Done. Story "Name it. Then draw it." (`:615`); hints/Show me say "Tap". | |
| SHE1-11 | Minor | Done (decision 4). | |
| SHE1-12 | Polish | Done. "How many angles does a {claim} have? Look at your count." (`:568`). | |
| SHE1-13 | Polish | Done with SHC1-23; line "Now you try. Pick how many angles. Then tap that many dots." | |
| SHE1-15 | Minor | Done. "Move the column lines so the parts are the same size." (`diagrams/scenes2.tsx:102`). | |
| SHE1-16 | Minor | Done. "That is before the new row. Add {per} more." (`units/PartitioningRectangles.tsx:741`). | |
| SHE1-17 | Minor | Done. 1-row praise "Yes! 3 squares in each row." (`:109`). | |
| SHE1-19 | Polish | Done. "You counted the rows. Count the squares in one row." (`:613`). | |
| SHE1-23 | Minor | Done (decision 4). | |
| SHE1-24 | Minor | Done. Q3 twin why shortened (look at the second square). | |
| SHE1-25 | Minor | Done. "Lay a third on a half. Which one covers more?" (`units/EqualSharesOfCirclesAndRectangles.tsx:292`). | |
| SHE1-26 | Minor | Done. "You counted the halves. Count the thirds." (`:274`); Practice `:592`. | |
| SHE1-27 | Minor | Done. "That cut makes 4 equal shares. Find 3 equal shares." (`:374`). | |
| SHE1-30 | Polish | Done. "Which is bigger: a half or a third?" colored (`:282`). | |
| SHE1-31 | Polish | Done. "Both squares have 2 equal shares. Both are halves." (`:240`); "The parts look different, but they are the same size." (`:535`). | |
| SHE1-32 | Polish | Done. "Lay one … on the next one. Does it fit?" (`diagrams/scenes3.tsx:261`). | |
| SHE1-33 | Polish | Done. "What is each share?" (`units/EqualSharesOfCirclesAndRectangles.tsx:143`, Practice, Test). | |
| SHE1-34 | Minor | Done. `_planning/Grade-2/ShapesAndEqualSharesLab/vocabulary.md` rewritten for round 1. | |

## Changed files

Lab: `diagrams/ses.tsx`, `diagrams/DotGridDraw.tsx`, `diagrams/scenes1.tsx`, `diagrams/scenes2.tsx`, `diagrams/scenes3.tsx`, `units/ClassifyingShapesByAttributes.tsx`, `units/ClassifyingShapesByAttributesTest.tsx`, `units/PartitioningRectangles.tsx`, `units/PartitioningRectanglesTest.tsx`, `units/EqualSharesOfCirclesAndRectangles.tsx`, `units/EqualSharesOfCirclesAndRectanglesTest.tsx`, `units/ModuleTest.tsx`.
Docs: `_planning/Grade-2/ShapesAndEqualSharesLab/vocabulary.md`, `src/pages/admin-glossary/glossaryData.ts` (Key Idea, Letter A entries).
**Shared (affects other labs):**
- `shared/styles/lab-base.css:423` — Key Idea hidden while a Unit Test is open, **all labs** (the one intended change). Checked in Edge on this lab and MG5 Measurement (`r1-ses-keyidea-*.png`, `r1-mm-keyidea-*.png`): Explore/Practice show it, Test hides it, back to Explore shows it.
- `shared/tts/mathSpeech.ts:182` — more verbs after a capital letter A read "ay" (all labs; only lines with "A have/had/was/were/follows/looks/fits/makes/gets/goes/shows").
- `shared/components/KCheck.tsx` — additive: `RightReplay` context, `StepView.replay`, `StepTwin.look`. No other lab reads them; behavior unchanged elsewhere.

## Checks

- `npx tsc --noEmit -p tsconfig.app.json`: clean.
- eslint on changed files: 0 errors (warnings only: react-refresh, one unused directive not in this lab).
- `npx vite build`: OK (chunk-size warnings only).
- `node scripts/english-check.cjs --grade 2` on the lab: 48 flags, all template false alarms ("1 points"/"1 are" where N is never 1, "in all", "whole", "pair", "Equal or not?" title, shell home text glued together). 0 task/after-answer strings over length.
- Brute force (esbuild bundle of the real factories; 3,000 draws per Practice kind, 1,500 sittings per Test): typed answer printed earlier 0% in every kind; Yes/No 48.6–51.4%; see the SHC1 rows. One flag left: see Noticed below.
- speakableText: "Here are shapes ay, B and C.", "Count shape ay.", "A pencil on an inch ruler." (article kept).
- Headless Edge, 820×1180, touch: Key Idea (both labs), Unit 3 Watch-first ~40 s, dot grid touching + in-a-line, right-answer quick replay. 0 console errors. Screenshots in `screenshots/r1-*.png` (8 files). Harness deleted; Edge and vite stopped.

## Noticed, not fixed

1. Practice "Draw a shape": draws that start with the name choice have no typed number step (brute: 1,533 of 3,000). The dot drawing is the work, so it was left; round 2 can add "How many angles?" as a typed step if wanted.
2. U1 Test Q8 "What shape is each face of a cube?" is always "a square" (true for every cube; `units/ClassifyingShapesByAttributesTest.tsx:93`). Consider a pair question in that slot.
3. "same length" (Practice "Two rules", Test Q10) is never shown in a Watch (vocabulary.md Findings).
4. Now you try "Rows and Columns" can go down to 1 row/column (a 1-row rectangle is still fine math).
5. Rule proposals (curriculum §7, English additions) left for wrap-up, as the merged list says.
