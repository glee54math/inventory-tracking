# MK4 Shapes Lab: Explore moving pictures, curriculum re-review (round 2)

- **Lab:** MK4 Shapes (`MK4/MK4_ShapesLab.tsx`, `MK4/ShapesLab/`)
- **Round:** 2 (re-review of the animation round-1 fixes)
- **Date:** 2026-12-02
- **Band assessed:** K–1 (Kindergarten first-timers who can't read, iPad, audio-first; captions are spoken)
- **Inputs:** `anim-round-1-merged.md` (Mr. Lee's decisions: "front"; keep the cube and can, fixed, with
  no Look here on them; color the parts only, Unit 2 one blue and plain, shape names plain),
  `anim-round-1-fixes.md`, my `anim-round-1-curriculum.md`.
- **Type check:** `npx tsc --noEmit -p tsconfig.app.json` exit 0.
- **Not seen on screen:** no Playwright here. Picture checks were done from the code by working out the
  coordinates (shown below).
- **Shared code:** the fixer changed only MK4 files (`Shape2D.tsx` and `ComposeShapes.tsx` are MK4's own
  diagrams; `ShapeCountable` is used only in MK4). No other lab is affected.

## 0. Status of last round's fixes

| ID(s) | What | Status | Evidence |
|---|---|---|---|
| C1-01 | The stamp leaves a true circle | **Fixed** | `MovingPictures.tsx:473–487`: the mark (rx 38, ry 10) moves by (153, −89) to (278, 86), the center of the face-on card (232–324 × 40–132), and scales to rx 34 × ry 34, a true circle inside the card. "A circle!" plays only at that step (`:462–464`). The can's own ends stay ellipses. |
| C1-02 | One blue: lifted front and stamp | **Fixed** | Lifted front `:442` and mark `:480` are `palette.a`, the cube's and the can's blue. A paper card shows "flat". The violet ring on "Look at the front." is a pointer, not a part color. |
| C1-03, E1-03 | Say "solid" and "flat" | **Fixed** | `:429` "A cube. It is solid." … "It is flat, like a drawing."; `:464` "A can. It is solid." … "A circle!" "It is flat, like a drawing." |
| E1-01 | "front", not "face" | **Fixed** | `:429`; tab "The front" (`FlatOrSolid.tsx` WatchFlat). |
| E1-02 | Replace the false rule | **Fixed** | `FlatOrSolid.tsx` WatchFlat say: "A cube is solid. Its front is flat, like a drawing." |
| E1 "can" | No "You can…" next to "A can." | **Fixed** | Cube line no longer says "You can pick it up"; stamp say "Press a can on paper. Lift it. See the flat shape?" |
| C1-09 | Long triangles start inside the picture | **Fixed** | `:95, :137–141`: each piece turns about its own box center. Turned, each long triangle is 76 × 156. At (240, 100) and (322, 100) they cover x 202–278 and 284–360, y 22–178, inside 364 × 200. The 4 squares cover x 227–345, y 22–150. |
| (color) C1-06, C1-08, C1-13 | Color the parts only | **Fixed, but caused new problems** | Done in the Watch, CFUs and Practice of Units 1, 3, 4. Unit 2 is one blue with plain words. Three places now draw a part in a color its word doesn't have: see **C2-01, C2-02, C2-03**. |
| C1-04 | A tilted rectangle | **Fixed** | `:317–335`: rectangle 110 × 56, turned 45°, grows (1.2) and shrinks (0.6) still turned. At its biggest it spans 30–170, inside 200. Not a Q1 choice (square / triangle). Q3's count (3 squares) is unchanged, and the Watch backs up Q3's "The long one is a rectangle." |
| C1-05 | "Behind": the ball shows | **Fixed** | Behind spot (83, 79), r 24, box 80–140 × 76–136: a band about 21 units wide shows on the left and top (about a third of the ball). One ball element slides. See the polish note C2-04. |
| C1-07 | The circle dot glides | **Fixed** | `:281–305`: one linear 360° turn per step (`lap` = the step's wait), violet, two laps, no stops. Reduced motion turns it off. |
| E1-09 | First count says "1." | **Fixed** | `:227`. |
| C1-10, E1-06 | Small squares, the count found not given | **Fixed** | `:98–126`: "Small squares." → "Count the small squares: 1 … 4" → "The small squares join." → "4 small squares make a big square." Triangles start "Triangles." |
| C1-11 | Count the outside | **Fixed** | After "The triangles join." the 4 outside sides light orange one at a time with numbers, then "2 triangles make a rectangle." Names no Q2 choice. |
| C1-12, E1-07 | "Turn it. Slide it in." | **Fixed** | `:105`. |
| E1-08 | One joining word | **Fixed** | "join" in the Watch, the say lines and the Look-here lines. |
| Polish | Key line, vocabulary | **Fixed** | `vocabulary.md` rows updated; LAB_STATUS MK4 row updated. |

**Totals:** 16 Fixed · 0 Not fixed · 1 Fixed but caused new problems (the color pass → C2-01 to C2-03).

## 1. Verdict

**Ready for students.** Every round-1 finding is fixed, and the four moving-picture pairs now teach the
right K.G ideas with no CFU answer shown at any Look-here spot. What's left is small: the color pass
colored the words "sides" orange and "corners" violet, but three pictures still light sides or
corners in other colors (Unit 4's counted sticks, Unit 3's line-up rows, and the plain words beside
Unit 1's tap-the-square).

Counts (new this round): **Blocker 0 · Major 0 · Minor 3 · Polish 2.**

## 2. Top changes

1. **C2-01** Unit 4: a counted stick lights violet (the corners' color) while the words say "side"
   in orange. Light counted sticks orange, and stop drawing Practice sticks violet.
2. **C2-02** Unit 3: the line-up rows color each shape's sticks blue or orange, and the corner dots
   blue or orange. Make every stick orange and every corner dot violet.
3. **C2-03** Unit 1: color "sides" and "corners" in the tap-the-square lines, where students first
   meet the words.

## 3. Scorecard (changed parts only)

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Naming & positions | Strong | OK: the tap-the-square words are not colored (C2-03) | Strong | OK (unchanged) | Strong | Strong | OK (unchanged) | OK |
| 2 Flat or solid | Strong | Strong | Strong | OK (unchanged) | Strong: a true face-on circle, one blue | Strong | OK (unchanged) | OK |
| 3 Sides & corners | Strong | OK | Strong | OK | OK: the rows aren't orange/violet (C2-02) | Strong | OK (unchanged) | OK |
| 4 Building & combining | Strong | OK | Strong | OK | OK: the counted sticks are violet (C2-01) | Strong | OK (unchanged) | OK |

## 4. All findings

### Unit 4: Building and Combining Shapes

**C2-01 · Minor · Layers 2, 5: A counted stick lights violet, but "side" is orange (and violet means corners)**
- *Where:* MK4 → Unit 4 → Explore → Check, Q1 "How many sticks make a triangle?" Miss it twice
  and the show-it plays. Also Q5 (the cube's ball) and Practice "Build with sticks" Show me.
- *Who it hurts:* the first-timer after a miss. The nudge "Each stick is one side. Count the sides."
  shows "side(s)" in orange (`BuildingAndCombiningShapes.tsx:112–114`, via `cfu`). The show-it
  then lights each stick **violet** (`StickBuilder.tsx` JoinBoard: `stroke={k < shown ? palette.c : color}`,
  about line 91). Everywhere else in MK4, violet now means a corner. In the same Check, Q2's show-it
  lights the square's sides **orange** (`ShapeCountable`, `Shape2D.tsx:333`). Q5's lit sticks at the
  ball are violet too (`CubeFrameBuilder.tsx:89`), next to "It is a corner." in violet.
- Practice still picks the stick and piece color from blue, orange **and violet**
  (`BuildingAndCombiningShapes.tsx:532`, `pick(["a","b","c"])`). `partTones` then colors "sticks"
  violet, the same as "corners". Unit 3 dropped violet for exactly this reason (its C1-08 fix).
- *How often:* every Q1 / Q5 show-it, every Practice stick-count Show me, and about a third of Unit 4
  Practice problems.
- *Fix:* in MK4, a counted stick lights **orange** (it is a side): JoinBoard's count-along color, and
  CubeFramePreview's `sticksShown` color, become `palette.b`. Keep the ringed or lit **ball** violet
  (it is the corner). For the cube's lit sticks at Q5, orange sticks plus a violet ball would match "3
  sticks meet there. It is a corner." In Unit 4 Practice, draw sticks blue (`tone` "a") so an orange
  lit stick shows against them. Compose pieces may stay blue or orange: pick from `["a","b"]` only.

### Unit 3: Sides and Corners

**C2-02 · Minor · Layers 2, 5: The line-up rows color by shape, not by part**
- *Where:* (1) MK4 → Unit 3 → Explore → "Now look at two shapes" → pick two shapes with different
  counts. The rows under "Line up the sides. See the extra ones." are drawn one blue, one orange
  (`SidesAndCorners.tsx:368`). (2) Practice → "Two shapes", step 2 "Look at the rows. How many
  extra?" (`:571`): both rows are in the problem's color (blue or orange). When it asks about
  **corners** (`dots`), the corner dots are blue or **orange**, the sides' color. (3) Practice →
  "Are all the sides the same?" help: the side sticks are in the problem's color, sometimes blue (`:465`).
- *Who it hurts:* the behind 2nd grader who matches colors. The words now say "sides" in orange and
  "corners" in violet, and the shapes above count sides in orange and corners in violet. The rows then
  show one shape's sides blue, or show corners as orange dots. The per-shape color is also no longer
  tied to anything: `ShapeCountable` draws plain ink outlines now, so a blue row and an orange row
  don't match a blue and an orange shape.
- *How often:* every Explore compare with different counts, and every "Two shapes" Practice step 2
  (half of them about corners).
- *Fix (the fixer noted this as left for review):* in `SideRows`, draw every stick `palette.b` and
  every dot `palette.c`. Draw the small row shape (`RowIcon`) in ink: it already says which row is
  which. In `SideSticks`, draw the sticks `palette.b` (Explore already passes `tone="b"`, so only
  Practice changes). The `tone` props can stay for callers, as `ShapeCountable` did.

### Unit 1: Naming Shapes and Positions

**C2-03 · Minor · Layer 2: The tap-the-square lines are plain, but the picture is colored**
- *Where:* MK4 → Unit 1 → Explore → "Sides are straight. Corners are where sides meet." with two squares
  to tap. `NamingShapesAndPositions.tsx:239, 245, 251`: "Tap each side." / "A square has 4 sides." /
  "Tap each corner." / "It has 4 corners." are not wrapped in `bb()`. Tapping now lights the sides
  orange with orange numbers and the corners violet with violet numbers (`Shape2D.tsx:333, 357`).
  The next Explore line ("A square's 4 sides are all the same.", `:417`) and every Practice corner step
  *are* colored.
- *Who it hurts:* every student. This is where the lab first teaches the words "side" and "corner".
  Here, more than anywhere, the color tie between word and part does its job. This also breaks "color a
  unit everywhere or nowhere".
- *Fix:* wrap those four lines and the heading line in `bb(...)`.

**C2-04 · Polish · Layer 5: Going "behind", the ball slides through the box**
- *Where:* Unit 1 → Explore → Watch, right picture, the step from "in front of" (126, 122) to "behind"
  (83, 79) (`MovingPictures.tsx:343–350, 399–403`). The covering box copy appears at once, so the ball
  goes under the box, vanishes in the middle (ball 48 wide, box 60), and comes out peeking at the top
  left. The end picture is right, and that is the teaching moment, so this is polish.
- *Fix (optional):* slide the ball out to the left of the box first (x ≈ 40, still in front), then to
  the behind spot. Or let the covering box fade in over about 0.4 s as the ball moves.

### Whole lab

**C2-05 · Polish · Layer 5: Corner numbers are ink in some pictures, violet in others**
- `ShapeCountable` now numbers corners violet (`Shape2D.tsx:357`). `ShapeGlyph`'s count-along still
  numbers them in ink (`:262`). Students see this in Unit 1 Practice "How many corners?" Show me and in
  the real-object corner step.
- *Fix:* number the `ShapeGlyph` corners `palette.c` too.

## 5. Checks asked for this round (no finding)

- **Unit 1 tap-the-square and Unit 4 Q2 show-it in orange.** Neither gives a hint. Unit 1's CFU never
  asks about sides (Q1 turn, Q2/Q3 counts of shapes, Q4/Q5 positions). Q4 Q2's show-it plays only after
  the 2nd miss, so its orange sides are the answer being shown, and they now **match** the Watch's
  orange outside count, which the Look here points to. The only clash is C2-01 (Q1's violet sticks in
  the same Check). Note: in Unit 1 the box is also orange, but the tap-the-square is an ink outline,
  so the sides and the box are never on screen together.
- **Unit 4's right picture ending "4 small squares make a big square."** I don't count this as a
  finding. Q2's Look here plays only the **left** example with the voice. The right side keeps moving
  quietly (`ExploreCarousel.tsx:162–165`), so a non-reader doesn't hear "square" then. The pieces
  differ (squares, not triangles), so the line can't be copied as Q2's reasoning. Naming the made shape
  is the point of K.G.6. Q3's Look here does open the right side, and its count (4) isn't Q3's answer (3).
- **Unit 1 tilted rectangle vs the CFU.** No conflict. It isn't Q1's square or the twin's triangle. A
  110 × 56 rectangle tilted 45° can't be mistaken for Q3's small turned square (a diamond). "Still a
  rectangle" backs up Q3's "The long one is a rectangle."
- **The face-on circle.** Verified (table above). The oval shows only at "Lift it up.", and nothing
  names it then. "A circle!" plays as the mark becomes round on the face-on card. The morph takes 0.9 s,
  about as long as the spoken words.

## 6. Persona walkthrough highlights

- **First-timer, Unit 2:** "A cube. It is solid." → the front lifts onto a paper card, still blue →
  "It is flat, like a drawing." → beside it the can presses, and a round blue circle sits on a card:
  "A circle!" "It is flat, like a drawing." In the Check, Q3 "How many flat shapes?" now uses a word
  they heard tied to a picture. Works.
- **Guesser, Unit 4 Q1:** taps 4, then 2. The show-it lights the sticks violet while the voice says
  "one stick for each side". In Q2 a minute later, the sides light orange. The colors don't help here
  (C2-01). The counting still teaches, so this is minor.
- **Behind 2nd grader, Unit 3 Practice "Two shapes" (corners):** sees the violet "corners" and violet
  dots in the shapes. Step 2's rows then show the corners as orange dots, the color they just learned
  means sides (C2-02).

## 7. What's working well

- The Unit 2 pair is now the clearest flat/solid picture in the lab: one color, the words "solid" and
  "flat", a true circle, and a paper card that means "flat".
- The Unit 4 triangles example now models Q2's own method (count the outside), and the squares example
  makes the student count before hearing the total.
- The circle glide and the hexagon walk now agree with the CFU show-its (violet dot, orange sides,
  violet corners).
- The Look-here wiring is unchanged and still never lands on a CFU answer.

## 8. Rule gaps (proposed for `math-lab-builder.md`)

1. Source: MK4 anim C2-01/C2-02. Scope: all labs that color parts. "**A part color is one color in
   every picture.** When a lab colors a part word (sides orange, corners violet), every picture that
   lights, numbers or lays out that part uses that color, including count-along highlights, line-up
   rows and stick builders. Grep each diagram's highlight color when the color pass is done."

## 9. What I could not check

- The pictures on screen and the real timing (no Playwright here). C2-04 is worked out from the
  coordinates.
- Real iPad Safari behavior of the CSS `transform` on the stamp's `<ellipse>` with `transform-box:
  fill-box`.
- Caption wording (the English checker owns it).
