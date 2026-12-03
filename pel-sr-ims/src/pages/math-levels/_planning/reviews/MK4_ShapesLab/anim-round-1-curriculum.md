# MK4 Shapes Lab: Explore moving pictures, curriculum review (round 1)

- **Lab:** MK4 Shapes (`MK4/MK4_ShapesLab.tsx`, `MK4/ShapesLab/`)
- **Round:** 1 (animation review; the new "Watch" pictures in all 4 units)
- **Date:** 2026-12-02
- **Band assessed:** K–1 (Kindergarten first-timers who can't read, iPad, audio-first; captions are spoken)
- **Standards:** K.G.1–6
- **Scope and assumptions:** I reviewed only what this build changed: `diagrams/MovingPictures.tsx`,
  the `Watch…` carousels and the moved "Look here" pointers in the 4 unit files, and the shell's
  "Watch first" key. I checked each picture against the approved mockup (`AllLabs_ExploreAnimations/mockups/mk3-mk4/project/Main.dc.html`, MK4 section)
  and against the unit's existing CFU, show-its and earlier review decisions. Practice, Tests and
  the help ladder were not changed and were not re-walked.
- **Type check:** `npx tsc --noEmit -p tsconfig.app.json` exit 0.
- **Not seen on screen:** Playwright isn't installed here, so every picture finding comes from
  the code and from working out the drawing's coordinates by hand (shown in each finding).

## 1. Verdict

**Ready after fixes.** The four Watch pairs teach the right K.G ideas, and the pointers are wired
carefully so no "Look here" gives away a CFU answer. The biggest problem is Unit 2's can stamp: it
leaves an **oval** and the voice says "A circle!". That brings back the oval-for-circle mix-up
that review C3-03 fixed in the same unit.

Counts: **Blocker 0 · Major 4 · Minor 7 · Polish 2**, plus 1 decision for Mr. Lee (Unit 2's examples).

## 2. Top 5 changes

1. **C1-01** Unit 2: the stamp must leave a true circle (face-on on paper), not an oval.
2. **C1-09** Unit 4: the two long triangles start partly outside the picture. One tip is cut
   off, so for about 3 s it looks like a 4-sided piece.
3. **C1-03** Unit 2: say "solid" and "flat" in the moving picture (the mockup did). The CFU's
   Q2–Q4 need those words.
4. **C1-02** Unit 2: keep the face and the stamp the same color as the cube and the can. The
   orange "flat" color teaches a color cue that the CFU's blue circle (Q4) then contradicts.
5. **C1-11 / C1-10** Unit 4: count the outside of the 2-triangle shape the way the Q2 show-it
   does, and say "small squares" in the 4-squares example.

## 3. Scorecard (the Watch pictures only)

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Naming & positions | Strong | OK | Strong | OK (unchanged) | OK: the turned hexagon is a weak orientation example; the "behind" ball barely shows | Strong | OK (unchanged) | OK |
| 2 Flat or solid | Strong | **Weak**: "flat"/"solid" are never said | OK | OK (unchanged) | **Weak**: an oval is called a circle; the color changes from solid to flat | **Weak**: oval = "circle" | OK (unchanged) | OK |
| 3 Sides & corners | Strong | Strong | Strong | OK | OK: the circle dot stops 4 times; the side color differs from the CFU's | Strong | OK (unchanged) | OK |
| 4 Building & combining | Strong | OK | OK: Q2's help counts the outside, the Watch doesn't | OK | **Weak**: a triangle tip is cut off at the start | Strong | OK (unchanged) | OK |

## 4. All findings

### Unit 2: Flat or Solid

**C1-01 · Major · Layers 5, 6 — The can stamp leaves an oval, and the voice says "A circle!"**
- *Who it hurts:* the first-timer. In a shapes lab, they hear "circle" while looking at a flat,
  squashed oval. Ovals and circles are the classic K.G.2 mix-up.
- *Evidence:* `MovingPictures.tsx:367` draws the mark as `<ellipse … rx={38} ry={10}>` on a tilted
  sheet of paper (`:366`). Step 3 says `A <circle>!` (`:360`). The unit already decided against
  this. `FlatOrSolid.tsx:349` says "The 3D can shows its end as an oval, so the end is traced on
  paper beside it (review C3-03)". `CanEndTraced` (`RealObjects.tsx:300–317`) draws the traced end
  as a true circle on a face-on paper card.
- *Fix:* after "Lift it up.", show the mark face-on as a round circle. Either the oval mark
  slides up off the tilted paper onto a face-on paper card (the `OnPaper` / `CanEndTraced` card
  look) and becomes a true `<circle>`, or the whole paper turns to face the student. Then say "A
  circle!". Keep the can's own ends as ellipses (that is the normal way to draw a solid can).

**C1-02 · Major · Layers 2, 5 — The flat face and the stamp change color (blue → orange)**
- *Who it hurts:* the guesser and the first-timer. The Watch teaches "orange = flat, blue =
  solid". Every CFU question then draws all its shapes in one blue (the unit's review C1-08: "All
  the shapes in one question are one color", so color is never the cue). Q4's flat circle is blue,
  the Watch's "solid" color, which is exactly the trap Q4 tests.
- *Evidence:* the cube and can are `palette.a` (`:338–340`, `:370–372`). The lifted face is
  `palette.b` (`:343`) and the stamp mark is `palette.b` (`:367`). `FlatOrSolid.tsx:18–22`
  (C1-08), and the CFU draws everything `tone="a"` (`:128–220`). This also breaks the builder rule
  "colors that change between start and result" (Models paint one concept…). The mockup did draw
  the face orange. I'm flagging it because it conflicts with the unit's own earlier review decision
  (C1-08, November). The mockup didn't account for that decision.
- *Fix:* draw the lifted face and the stamp mark in `palette.a` (the cube's / can's color), and
  show "flat" with the paper card (as `OnPaper` does in the rest of Unit 2). Color the words
  "square" and "circle" `tone="a"` to match, or leave them plain.

**C1-03 · Major · Layers 2, 3 — The moving pictures never say "solid" or "flat"**
- *Who it hurts:* the first-timer who can't read. "Watch first" makes them watch the cube. They
  hear "You can pick it up" and "It is like a drawing", but never the words the CFU uses: Q2 "How
  many solid shapes?", Q3 "How many flat shapes?", Q4 "Is it flat or solid?" with Flat / Solid
  buttons. The words are only in the small `say` lines under the pictures (`FlatOrSolid.tsx:254,
  260`), which aren't spoken while the pictures play.
- *Evidence:* the `FacePlayer` captions (`MovingPictures.tsx:317–332`) and the `StampPlayer`
  captions (`:360`) have no "flat" or "solid". The approved mockup's captions were "A cube. It is
  solid." … "It is flat." "The cube is solid." with "solid cube, flat face" on screen (`Main.dc.html:176–177`).
  The build report's "Decisions beyond the mockup" doesn't mention dropping them.
- *Fix:* FacePlayer: "A cube. It is solid. You can pick it up." → … → "The face is a square." →
  "It is flat, like a drawing." StampPlayer: "A can. It is solid." … "A circle!" → "It is flat,
  like a drawing." (The static Explore already shows "Circle. Flat (2D)." when the circle is
  picked, so this tells Q4 nothing new; see the decision below.)

**Decision for Mr. Lee (the builder's open question): keep the cube/square and can/circle, or
switch to a cone?**
- *Where:* MK4 → Unit 2 Flat or Solid → Explore → Watch (left "A face", right "A stamp").
  CFU Q1's twin (shown after one wrong tap) asks "The square or the cube?". Q4 asks "This circle is
  round. Is it flat or solid?" (`FlatOrSolid.tsx:143–154, 182–210`).
- **My recommendation: keep the cube and the can (option A), with no "Look here" pointed at them,
  as built.**
  1. Students already see both ideas in the approved static Explore under the Watch ("Look at the
     front of the cube. It is a square." and "Trace the end of the can. You get a circle.",
     `FlatOrSolid.tsx:337–353`). The earlier review deliberately kept the CFU pointers off those
     pairs (`:275`, "Never a CFU answer: not the circle/sphere or square/cube pairs"). The Watch
     just makes that existing idea move, and the build follows the same rule.
  2. **The cone swap doesn't solve it.** A cone's base also lifts off as a circle, so it would
     still show Q4's shape. It would also lose the can ↔ cylinder link that Q5's help uses ("like
     a can. It is a cylinder.").
  3. The stamp is the clearest Kindergarten picture for the round-but-flat trap (a circle looks
     like a ball). Removing it to protect Q4 would weaken the teaching more than it protects the
     check. Q4 still makes the student apply the idea to a new picture (a blue circle with no
     paper), and its twin (a hexagon) is a different shape.
- *Options:* **A** keep as built (recommended; do C1-01 to C1-03). **B** keep both, and point Q4's
  2nd-miss "Look here" at the stamp ("Look here. Press. Lift. Is it flat?"). That is the strongest
  help, but it shows Q4's own shape. **C** cone + a stamped triangle-faced block. Not recommended:
  the cone still shows a circle, the triangle-faced block isn't a K.G.2 solid, and it changes the
  approved mockup.
- *Do the substitutions elsewhere still teach the mockup's idea?* Yes (see Units 1, 3, 4 below),
  with the fixes listed there.

### Unit 1: Naming Shapes and Positions

**C1-04 · Minor · Layers 3, 5 — A turned hexagon barely confronts the "turned = new shape" mix-up**
- *Who it hurts:* the first-timer. A hexagon turned 30° still looks almost the same, so the picture
  never shows the case that fools Kindergartners: a tilted square that looks like a "diamond" (CFU
  Q1). The hexagon is also the least familiar K shape, and this is the lab's first moving picture.
- *Evidence:* `MovingPictures.tsx:235` (`turn = 30`), `:245` (the hexagon). The mockup turned a
  triangle 90° (`Main.dc.html:159–164`). The triangle was rightly avoided because it is Q1's twin.
- *Did the substitution keep the idea?* Partly. It shows "turned, big, small: still the same
  name", but the turn is too small to look like a new shape.
- *Fix:* use a **rectangle** turned about 45° (tilted like Q1's square). It is neither Q1's square
  nor its twin's triangle: "A rectangle." → "Turn it." → "Still a rectangle." … Then grow and shrink
  as now. Q3 ("How many squares?") has a flat rectangle as a distractor. Seeing a rectangle stay a
  rectangle helps that trap without giving its count (3). If the hexagon stays, turn it by 90°
  (pointed top → flat top) and keep it turned while it grows and shrinks.

**C1-05 · Minor · Layer 5 — "Behind": only a thin strip of the ball shows**
- *Who it hurts:* the first-timer listening to "The box hides part of the ball." They may see no
  ball at all.
- *Evidence:* `spotXY("behind")` = (96.5, 92.5) with radius 24 behind a box from 80 to 140
  (`MovingPictures.tsx:256–263`). The ball sticks out only 7.5 units on the left and top, about 8
  px at the 220 px picture width. Also, the ball is drawn in a different place in the SVG for
  "behind" (`:296` vs `:298`), so React makes a new one: it jumps from in front to behind instead
  of sliding.
- *Fix:* put the "behind" spot about 0.9 × half up-left (about 1/3 of the ball shows), the same
  idea as the CFU's `PositionScene` behind picture. To make the move smooth, keep one ball element
  and draw a copy of the box over it for "behind" (or slide it to the side first, then behind).

**C1-06 · Polish · Layer 2 — The position words are violet, but nothing in the picture is violet**
- *Evidence:* `:275` `<Toned tone="c">`. The ball is blue (`palette.a`), the box orange (`palette.b`).
- *Fix:* color "ball" blue and "box" orange in the captions, and make the position word bold, not
  colored (the colored-words rule: words take their picture part's color). Do it in the color pass
  (C1-13).

### Unit 3: Sides and Corners

**C1-07 · Minor · Layer 5 — The circle's dot stops at 4 points while asking "Is there a corner?"**
- *Who it hurts:* the first-timer. Four evenly spaced stops on a circle, paired with "Is there a
  corner?", can look like 4 corners. That is the opposite of Q3's answer (0).
- *Evidence:* `CircleWalkPlayer` turns 90° per step (`:209, 216`). The CFU show-it dot glides
  around without stopping and is violet (`Shape2D.tsx:268–271`). The Watch dot is ink.
- *Fix:* one smooth glide around the circle (one full turn over about 4 beats, then a second),
  violet like the CFU's trace dot. Caption "Is there a corner?" during the glide, then "It is round
  all the way."

**C1-08 · Minor · Layer 5 — The sides are orange in the Watch but blue in the Check and the "tap to count" spot**
- *Who it hurts:* a student told "Look here" from Q1. They see orange sides in the Watch, and then
  the Q1 show-it lights the sides blue. Practice picks a random color for the shape, including
  violet, which is the corners' color.
- *Evidence:* WalkPlayer sides = `palette.b` (`MovingPictures.tsx:139`). `ShapeCountable` lights
  sides in the shape's own tone (`Shape2D.tsx:365`), and the CFU uses `tone="a"`
  (`SidesAndCorners.tsx:97`). Practice: `pick(["a","b","c"])` (`SidesAndCorners.tsx:410`).
  Corners are violet everywhere (good).
- *Fix (with the color pass):* make "a lit side" orange everywhere in Unit 3. `ShapeCountable`
  lights sides `palette.b` whatever the shape's tone, and Practice stops drawing the shape violet
  (pick only a or b). Then color "sides" orange and "corners" violet in the Watch, the CFU and
  Practice.

### Unit 4: Building and Combining Shapes

**C1-09 · Major · Layer 5 — The two long triangles start partly outside the picture (a tip is cut off)**
- *Who it hurts:* every student, for the first ~3.6 s ("2 triangles." then "Slide one in."). A
  triangle with its tip cut off looks 4-sided, in a lab that teaches counting sides.
- *Evidence (worked out from the code):* `trianglesToRectangle` pieces are 156 × 76
  (`ComposeShapes.tsx:62`). Each is turned ±90° (`MovingPictures.tsx:68`), so it is 76 wide ×
  156 tall. It is placed so its *centroid*, not its box center, lands on (285, 55) and (285, 150)
  (`:67, :102–105`). Piece 1's corners end at y = −10 (top side lost). Piece 2's tip ends at y =
  215 in a picture 200 tall (`viewBox 0 0 360 200`, `:98`). Inline SVG cuts off whatever falls
  outside it. The 4-squares example and the 2-triangles-square sizes fit.
- *Fix:* place each piece's start by its turned bounding-box center and check all its corners fall
  inside the picture. For the two long triangles, put them side by side (box centers about (250,
  100) and (335, 100)), and widen the viewBox to about 380 (or shrink the pieces' start scale).
  Re-check the 2-piece column for the square recipe if it's ever used.

**C1-10 · Minor · Layers 3, 5 — "4 squares make a square": the count is said first, and "squares" means two things**
- *Who it hurts:* the first-timer sent there by Q3's "Look here. Count each small square." The
  picture has 5 squares (4 small, 1 big outline). The first caption already says "4 squares." before
  any counting (`:71–78`), so the count is given, not found.
- *Fix:* first caption "Small squares." (no number). Count with "Count the small squares: 1, 2, 3,
  4". End with "4 small squares make a big square." (keep the "4" blue and "big square" violet).
  Apply the same pattern to the triangles: "Triangles." first, not "2 triangles.".

**C1-11 · Minor · Layer 3 — Q2's help counts the outside sides; the Watch it points to doesn't**
- *Who it hurts:* the guesser who taps "Triangle" for Q2 (two triangles must make a triangle). The
  nudge says "Count the outside sides" and the show-it counts the outside 1–4
  (`BuildingAndCombiningShapes.tsx:113–122`). The "Look here" Watch only says "2 triangles make a
  rectangle." It never shows how to tell the new shape (the "Explore counts like the Check" rule).
- *Fix:* add a step after the outline closes. The outline's 4 sides light up one at a time,
  "Count the outside: 1, 2, 3, 4.", then "2 triangles make a rectangle." This doesn't name a Q2
  choice (the choices are square / triangle / circle).
- *Does the substitution (a rectangle instead of the mockup's square) still teach the idea?* Yes.
  It shows small pieces turning and fitting into a new, bigger shape (K.G.6), and it avoids Q2's
  answer. Its contrast with Q2 (the same two kinds of pieces making a square) is useful: the shape
  you make depends on the pieces' sizes.

**C1-12 · Polish · Layer 5 — The first triangle also turns, but the caption only says "Slide one in."**
- *Evidence:* `turnOf(0) = 90` (`:68`), caption `:82–86`. (The mockup did the same.)
- *Fix:* both captions "Turn it. Slide it in.", or start the first piece unturned.

### Whole lab

**C1-13 · Minor · Layer 2 — The color pass is now owed (and isn't listed as owed)**
- *Evidence:* the Watch captions color shape words (`Toned` in `MovingPictures.tsx`). No other
  Explore, CFU or Practice line in MK4 uses `QA`/`QB`/`QC`/`Toned` (grep of `units/*.tsx`). The
  "Color a unit everywhere or nowhere" rule is now broken in all 4 units. LAB_STATUS's MK4 row
  doesn't say colors are owed ("Uncolored means still owed").
- *What should be colored (proposal):*
  - **Unit 1:** "ball" and "box" in their picture colors in the Watch, CFU Q4/Q5 and Practice
    position items. Shape names in the shape's color. Position words bold, not colored.
  - **Unit 2:** shapes are all one color on purpose (C1-08). Either color nothing (and drop the
    Watch's `Toned`), or color every shape name `tone="a"` to match. **Needs Mr. Lee's decision.**
    Coloring flat vs solid differently would undo C1-08.
  - **Unit 3:** sides orange, corners violet, numbers in the same colors, everywhere (C1-08).
  - **Unit 4:** the pieces' word ("triangles", "squares") and count in the piece color, and the
    made shape's name violet (it matches the violet closed outline). Do this in the CFU Q2/Q3 lines
    and the Practice compose prompts. Sticks and clay balls take their picture colors.
- *Fix:* add "Colors owed (Watch only)" to MK4's LAB_STATUS notes now. Schedule the pass with the
  decisions above.

## 5. Persona walkthrough highlights

- **First-timer, Unit 2:** watches the cube: "A cube. You can pick it up." … "It is like a
  drawing." Then the right picture's can comes down, and an orange oval appears with "A circle!".
  In the CFU, Q3 asks "How many flat shapes?". This student never heard "flat" tied to the
  picture, and the shapes are now all blue, the color the Watch used for solid things (C1-01, C1-02,
  C1-03).
- **Guesser, Unit 4 Q2:** taps "Triangle", then "Circle". "Look here. Watch the pieces fit."
  scrolls to the Watch. The triangles slide in, but nothing counts the outside the way the nudge
  said, so the guesser taps the last button, "Square", without learning why (C1-11).
- **Behind 2nd grader, Unit 3:** sent to the hexagon by "Look here. Count each side once." This
  works well: the dot walks, each side is numbered once, and the side numbers clear before the
  corners are counted. This is the strongest Watch in the lab.

## 6. What's working well

- Every substitution was chosen so no Watch shows a CFU answer (hexagon ≠ Q1/Q2, circle says no
  count, rectangle ≠ Q2, 4 ≠ Q3's 3, the position walk ends on a line with no choice in it). Each
  one still teaches the mockup's idea.
- The Look-here starts (`lookFrom` 1 / 8 / 3) reach their spot within about 2 s.
- Unit 3's hexagon walk is a model K demo: the dot shows where counting started, each side is
  numbered once, the side numbers clear before the corners, and corners are violet as in the CFU.
- Unit 1's "in front of / behind" captions give the real cue ("It hides part of the box" / "The
  box hides part of the ball"), the same cue as the CFU show-it.
- Reduced motion is handled by the kit and the `mk4-mv` CSS; captions use `StepSay`, so each new
  line is spoken once.

## 7. Rule gaps (proposed for `math-lab-builder.md`)

1. Source: MK4 anim C1-01. Scope: K–2 (shape labs). "**A picture that names a flat shape shows it
   face-on.** When a caption or voice names a circle, square or other flat shape, draw that shape
   flat and true (a circle as a circle), never in perspective as an oval or a slanted shape. Solids
   may keep their ellipse ends."
2. Source: MK4 anim C1-09. Scope: all animated labs. "**Moving pieces start inside the picture.**
   Place a moving piece by its turned bounding box, and check every corner of every piece at its
   start and end spot falls inside the viewBox."
3. Source: MK4 anim C1-02. Scope: all labs. "**A Watch picture keeps the unit's color decisions.**
   If a unit draws its compared kinds in one color on purpose (MK4 Unit 2: flat and solid), its
   moving pictures do too. A part keeps its color from start to result."
4. Source: MK4 anim C1-07. Scope: K–1. "**A dot tracing a round shape glides without stopping.**
   Stops are only for corners and sides."

## 8. What I could not check

- The pictures on screen (no Playwright here). C1-05 and C1-09 are worked out from the
  coordinates and should be confirmed with a screenshot at 820 × 1180.
- Spoken timing (whether the left/right voice turns line up with each caption) and real iPad
  Safari behavior of `transform-box: fill-box` on SVG groups.
- The English wording of the captions (owned by the English checker).
