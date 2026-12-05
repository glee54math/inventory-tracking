# MG6 Area & Perimeter — round 0 build (2026-12-05)

Built from `mockup/index.html` + `decisions-2026-12-05.md` (no answers.json, so every call in the
decisions file stands). Builder: math-lab-builder rules, Stage 1. Not committed.

Click path for everything below: Levels → MG6 → Area & Perimeter → a unit in the left rail →
Explore (Watch pair + tabs, Now you try, Check for Understanding) / Practice / Test. Module Test
is the last item in the rail. Screenshots: `screenshots/b0-*.png` (kept).

## What was built, per unit

All five units were rewritten (ids kept, so saved progress still lines up). Every picture is a
GeoScene step list (`diagrams/scenes1.tsx` … `scenes5.tsx`, shared kit `diagrams/apKit.tsx`), so the
Watch, the Check show-its and Practice "Show me" play the same steps. Colors (decision 5): rows
blue, top side orange, area total violet; parts green / pink (teal 3rd); perimeter orange. A thicker
line after every 5th square, no gap (decision 6). Words match the picture colors in Explore, Check
and Practice; Tests are plain words.

### Unit 1 — Cover a Shape with Squares (3.MD.5, 3.MD.6) · `units/UnderstandingAreaAsTiling.tsx`
- Watch pair: "Cover it with squares" (3 × 5: a unit square, row 1 counted, rows slide in with 5, 10, 15, no gaps) + "No gaps, no overlaps" (2 × 4 with a gap and an overlap fixed). Tabs: "Same area, new shape" (squares move, area stays), "Picture the lines" (4 × 5 from marks only).
- Now you try: "Lay a row" button covers a rectangle row by row (3 × 7, 4 × 3, 2 × 9, 5 × 5; "New rectangle"), then type the area.
- Check (Yes / No answers No, Yes):
  1. 4 rows of 4 (grid): "How many squares fit in one row?" 4 → "Add the rows: 4 + 4 + 4 + 4 = ☐" 16.
  2. 3 × 3 with a gap: pick "Are the squares laid right?" Yes / No → No → "With no gaps, how many squares cover it?" 9.
  3. 3 × 6, edge squares pink: "Mia counted only the pink edge squares. Do the middle squares count too?" Yes → area 18 (14 named).
  4. A: 2 rows of 5; B: rows 2, 2, 6: area of A 10 → area of B 10 → pick A / B / The same → The same.
- Practice buckets: grid (half words-first + "one more row"), partial (marks only), gaps (Yes / No 50/50, then count), middle (edge pink), compare (A / B / The same drawn first, a third each), shape (rows of different sizes). `randomNotch` gone (shapes are drawn once per problem).
- Test (10): small grid, one row given, gaps (Yes/No slot), words only, marks only, edge trap (choice), compare (3-way), gaps (Yes/No slot), uneven rows, big grid.

### Unit 2 — Area = Rows × Squares in a Row (3.MD.7a–b) · `units/AreaMultiplyingSideLengths.tsx`
- Watch pair: "Rows of squares" (3 × 7: the top side tells the squares in a row, the side the rows; 7, 14, 21; "3 rows of 7. We write 3 × 7.") + "Find a missing side" (area 18, top 6: add rows of 6 until 18 → 3; no ÷). Tab: "A rug: square feet" (4 × 6 feet → 24 square feet).
- Now you try: Rows stepper (2–6, starts 2) and In a row stepper (2–10, starts 6), type R × C.
- Check:
  1. 4 × 5 sides marked, nothing inside: squares in a row 5 → rows 4 → "4 rows of 5. So 4 × 5 = ☐" 20.
  2. Area 15, top 5: "How long is the side?" 3 (no longer printed in the picture) → pick "3 × 5 = 15" / "15 + 5 = 20" / "3 + 5 = 8".
  3. 4 × 7: pick "Add the sides: 4 + 7" / "Add the rows of 7" (show-it: 11 squares leave gaps) → "7 + 7 + 7 + 7 = ☐" 28.
  4. Rug 8 × 2 feet: "How many square feet does it cover?" 16 → pick "16 feet" / "16 square feet".
- Practice buckets: sides (half words-first, then "1 unit longer"), missing (half words-first; side, then the matching sentence), story (rug / garden / poster / play mat / sticker sheet; area, then "N feet" or "N square feet" 50/50), write (rows → R × C vs R + C, C × C, (R+1) × C → area). `reintroEverySolved: 20` kept.
- Test (10): sides, write (choice), missing side (picture), words area, unit word (slot), add-the-sides trap (choice), story, missing side (words), unit word (slot), big sides.

### Unit 3 — Split a Rectangle to Find Area (3.MD.7c) · `units/AreaDistributiveProperty.tsx`
- Title per decision 3; "distributive" appears nowhere on screen (file name kept).
- Watch pair: "Break the 7 apart" (6 × 7: "Adding 7s is hard. Break the 7 apart." → cut after 5 → both parts keep all 6 rows → green 30, pink 12 → 42) + "Another cut" (6 × 7 cut after 3: 18 + 24 = 42). Tab: "Two rectangles joined" (green 5 rows of 2 + pink 3 rows of 4 = 22).
- Now you try: tap one of the 6 dashed lines on 4 × 7, then type green, pink, whole ("Try another cut. It makes 28 too.").
- Check (Yes / No answers Yes, No):
  1. 3 × 8 cut after 5: green 15 → pink 9 (3 / 6 named) → "15 + 9 = ☐" 24.
  2. 4 × 9 cut after 5, pink side "?": "How many rows is the pink part?" 4 (9, 3, 5 named) → pink 4 rows of 4 = 16.
  3. 5 × 6 cut two ways (5 + 1, 3 + 3): Cut 1 25 + 5 = 30 → Cut 2 15 + 15 = 30 → "Do the two cuts make the same area?" Yes.
  4. Leo's 3 × 7 cut, pink drawn 2 rows: pick "Is his pink part right?" No → "3 rows of 2 = ☐" 6 → "15 + 6 = ☐" 21.
- Practice buckets: split5 (cut after 5, half words-first: green, pink, whole), rowsTall (the pink side "?": rows, then pink), checkSplit (another student's cut, pink part right or one row short 50/50, then the whole), twoCuts (typed only: Cut 1 total, Cut 2's pink part; Cut 2 is never in the middle or after 5). Key Idea states the method only.
- Test (10): split total, left part, check split (Yes/No slot), words part, pink rows, match "R×5 + R×(C−5)" (choice; wrong: one pink row, the two tops), two cuts (typed), check split (slot), words total, big split. `cutAnywhereQuestion` is used in the Module Test.

### Unit 4 — Area of Shapes Made of Rectangles (3.MD.7d) · `units/CompositeRectilinearAreas.tsx`
- New title "Area of Shapes Made of Rectangles" (the old one was "Composite and Rectilinear Areas"); id kept. Area only (decision 2).
- Watch pair: "Cut the L" (green 4 wide × 5 tall = 20, pink 3 × 3 = 9 by its own side → 29) + "A side with no number" (bottom 8, green top 5 slides down, 8 − 5 = 3 → 30 + 6 = 36). Tabs: "Take away the corner" (the same L: fill the corner, 5 rows of 7 = 35, red slash, 35 − 6 = 29) and "Stairs" (8 + 6 + 4 = 18, teal 3rd part). Explore never opens on a Check shape.
- Now you try: an L (3 wide × 5 tall + 4 wide × 2 tall); tap "Cut down" or "Cut across", type each part and the whole (23 both ways), "Now try the other cut."
- Check:
  1. L green 3 × 4, pink 4 wide × 2 tall: green 12 → pink 8 (16 named: the green side) → 20.
  2. L bottom 9, green top 4, pink top "?": width 5 (9, 4, 13 named) → 2 rows of 5 = 10 → 24 + 10 = 34.
  3. L green 2 wide × 5 tall, pink 4 wide × 3 tall: pink rows 3 (5 named) → 12 → 10 + 12 = 22.
  4. 4 × 6 with a 2 × 2 corner missing (corner filled in): pick "Add the corner" / "Take the corner away" → 24 → corner 4 → 24 − 4 = 20.
- Practice buckets: cutL (half words-first), ownSide (pink rows, the tall side named), noNumber (width from the bottom), corner (typed: big rectangle, corner, then either the shape's area typed or a number sentence whose words change every draw — not the same button each time; the corner is always 2+ rows).
- Test (10): L total, tall part, short part's rows, missing width, words joined, corner number sentence (choice), short part, corner total, missing width total, big L.

### Unit 5 — Perimeter: the Distance Around (3.MD.8) · `units/Perimeter.tsx`
- Watch pair: "Walk around" (a card 5 × 3 centimeters: a dot walks, each side lights orange, 5, 8, 13, 16; then "A faster way: 5 + 3 = 8. That is halfway around." → 8 + 8 = 16) + "Area or perimeter?" (the same card: 15 square centimeters inside, 16 centimeters around). Tabs: "Find a missing side" (4, 6, 5, ?; perimeter 20 → 15, 20 − 15 = 5) and "Same fence, different space" (5 × 1, 4 × 2, 3 × 3 → 5, 8, 9; then 12 squares as 6 × 2 and 4 × 3 → 16, 14).
- Now you try: tap each side of a 6 × 4 centimeter card (it lights orange), then type the perimeter 20 (24 named as the area).
- Check (Yes / No answer No):
  1. Garden 9 × 3 meters: "A fence goes around the garden. 9 + 3 + 9 + 3 = ☐" 24 (12, 27 named) → pick "24 meters" / "24 square meters".
  2. Floor 7 × 4 meters: rug square meters 28 (22, 11 named) → tape meters 22 (28, 11 named).
  3. Sides 3, 7, 4, ?; perimeter 20 centimeters: "3 + 7 + 4 = ☐" 14 → "20 − 14 = ☐" 6.
  4. A 7 × 3 and B 6 × 4, both perimeter 20: area A 21 → area B 24 → "Same perimeter. Do they have the same area?" No.
- Practice buckets: walk (half words-first: top + side, then the perimeter), areaOrPerim (one story, area and perimeter in either order, then "N meters" or "N square meters" 50/50), missingSide (4 or 5 sides), rectSide (NEW, halving: "Half of 24 is ?", then the side; half words-first — the Practice group the old Test Q7 lacked), sameFence (same perimeter → which has more area, or same area → which has the longer perimeter; A or B at random, "The same" a third button). Sides up to 10. `reintroEverySolved: 20` kept. Key Idea states the method only.
- Test (10): walk (picture), unit word (slot), missing side of a shape, words perimeter, story (area or perimeter typed), rectangle's missing side (picture), same fence (A / B / The same), unit word (slot), rectangle's missing side (words), big walk.

### Module Test · `units/ModuleTest.tsx`
25 questions, 5 per unit, from each unit's Test file (none imports a unit file). Two-way slots
(gaps, unit word, check split, unit word) are 2 and 2 per sitting (`yesNoSlots(4)`). Perimeter only
in the Unit 5 part. `MODULE_TEST_TOTAL` 25, `passScore` 23 (= 5 stars; 22 = 4 stars).

### Shell · `MG6_AreaAndPerimeterLab.tsx`
Rebuilt from the MG5 Shapes shell: retry debts ("Try one like it" kept per unit, never the same
problem: `makeUnlike`), Watch first (`MG6AAP:{student}:{unit}`), the Check stays open once passed
(cfuJustPassed), PlayShowOnRight (a right Check answer replays its show-it a little faster), TtsProvider +
ReadAloud on the goal / Key Idea / panels, SpeakButton on the tabs, ReadAllButton per panel. **No
EarlyLearnerProvider** (decision 4): typed boxes use `inputMode="numeric"` and a Check button. Key Idea
hidden on Tests by lab-base.css. Home text rewritten at grade-3 level. Root class `aap-lab lab-base`.

### Styles · `MG6_AreaAndPerimeterLab_styles.css`
Palette comment rewritten (perimeter orange). Added `--qh*` (green), `--aap-pink*`, `--aap-teal*`,
`--aap-shape`, `--aap-plain`, `--aap-gridline`, `--aap-five`, `--aap-rug`, `--aap-red-text` (light +
both dark blocks), and `.aap-pink-text`, `.aap-teal-text`, `.aap-red-text`, `.aap-try`.

### Removed
`diagrams/TilingGrid.tsx`, `diagrams/PolygonOutline.tsx`, `diagrams/RectanglePieces.tsx`, `lib/grid.ts`
(no longer imported; two MG9 files mention `lib/grid.ts` in comments only).

## Bugs from the look, fixed
- U2 missing-side picture printed the answer → the side is a "?" box until answered (`missingSideFrames`).
- U1 `randomNotch` in render → every shape is built once per problem.
- U4 Explore opened on the Check's shape → Watch uses 4 × 5 + 3 × 3, Check uses other shapes.
- Same button every time: U1 compare (A / B / The same drawn first), U3 two splits (typed only), U4 subtract (typed + changing sentences), U5 notice (A or B at random); Test U1 Q8 / U3 Q9 / U4 Q10 equivalents are slots or varied sentences.
- U5 Test Q7 (width from a rectangle's perimeter) → new Practice group "A rectangle's missing side".
- U3 / U5 Key Ideas no longer print answers.

## Shared files
- NEW `shared/anim/GeoCheck.tsx` (GeoShow, GeoPlay, geoPic, geoPlan, geoSteps, still, playMs,
  yesNoSlots) — copied from MG5 Shapes' `diagrams/ses.tsx`; MG5 Shapes not touched (its copy stays).
  Logged in `MG6_COORDINATION.md` (moved to Done). Fractions Foundations imports it read-only.
- No other shared file edited. The MG5 Shapes grid scenes were NOT moved to shared/anim (left as they are).

## Verification
- `npx tsc --noEmit -p tsconfig.app.json`: 0 errors.
- eslint on the lab folder + shell: 0 errors, 37 warnings (react-refresh "only export components" in unit files, same as other labs; one unused eslint-disable in the shell at `MG6_AreaAndPerimeterLab.tsx:213`, copied from the MG5 Shapes shell).
- `node scripts/english-check.cjs --grade 3`: 26 flags left, nearly all "whole" (homophone) and passive voice; long sentences were shortened.
- Brute force (vite ssrLoadModule, 400 draws per bucket, every unit test and the Module Test), 3rd run clean:
  - no crashes; Show me works in every bucket (U1 `middle` crash fixed);
  - diagnose never fires on the right answer (fixed in rowsTall, ownSide, noNumber, areaOrPerim, missingSide, sameFence);
  - no "1 rows"; no duplicate choices; "Try one like it" repeats 0 in every bucket;
  - Yes/No balanced (gaps 52% No, checkSplit 50%, sameFence 51% B);
  - "answer appears in prompt" flags left are coincidences (e.g. "4 rows of 2 and 2 rows of 2" where the pink part is 4), not leaks;
  - Module Test: 25 questions, 23 right = 5 stars, 22 = 4 stars.
- Headless Edge on port 9961, own user-data-dir, `prefers-reduced-motion` forced so pictures are in their final state. 55 screenshots saved as `screenshots/b0-*.png`: every unit's Watch (middle + end), each tab, Check, Now you try, Practice buckets, each unit Test, the Module Test, home, plus 1180×820, 1366×768, 1920×1080 and 390×844.
- Fixed from the screenshots: Unit 5 "3 centimeters" side label was clipped on the left in the Watch pair (`diagrams/scenes5.tsx` `sideGap`); the Watch no longer plays the hint frames at its end; the L shape moved down so "29 square units" does not hit the top label.


## What's missing / open
- Unit 5 Watch "Walk around" picture is a little small in the pair at 820 wide, because the long side labels ("5 centimeters") take room. Reviewer may want labels on two lines. Click path: Unit 5 > Explore > first tab. `screenshots/b0-u5-watch-end-820.png`.
- 390×844 shots look wider than the window (title and Now you try cut off). Headless Edge has a minimum layout width near 500 px, so this is likely the tool, not the lab; check on a real phone. `screenshots/b0-u3-check-390x844.png`.
- The "Check, wrong answer" shot was not taken (the harness could not reliably type into the right box); the 1st/2nd-miss flow was checked in the brute force only.
- Unit Test slot kinds depend on question order (the brute force calling them out of order showed 100% "No" in one slot; in order they are balanced).
- Some aria-labels on tap targets are long (they read the whole cut/side); fine for read-aloud, reviewer may shorten.
- Decision 4 (one Now you try per unit): each Now you try finishes the problem (cut, then green, pink, whole; walk, then perimeter).

**Needs outside this build (not edited by the builder):**
- LAB_STATUS.md: MG6 Area & Perimeter, Stage 1 build done (round 0), review rounds next.
- glossaryData.ts: Unit 3 title is now "Split a Rectangle to Find Area" (never "distributive"); Unit 4 "Area of Shapes Made of Rectangles"; Unit 5 "Perimeter: the Distance Around"; new shared `shared/anim/GeoCheck.tsx` (picture checks used by MG6 labs); MG6 Area uses read-aloud without EarlyLearnerProvider.
- Rule files: note the MG6 exception "read-aloud on, but no EarlyLearnerProvider" (source: MG6 Area & Perimeter, grades 3+?); thicker line after every 5th square in area grids (source MG6 Area, scope to propose); "rows first: 3 rows of 7, we write 3 × 7"; no formula for rectangle perimeter.
- Vocabulary: × (times) is new to students here; also area, square unit, perimeter, row, side, corner, split/cut (see `_planning/Grade-3/AreaAndPerimeterLab/vocabulary.md`).

