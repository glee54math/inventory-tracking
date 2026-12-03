# MK4 Shapes: Explore moving pictures, English review, round 2 (re-review)

- **Lab:** MK4 Shapes (`MK4/ShapesLab`, shell `MK4_ShapesLab.tsx`)
- **Round:** animation round 2. Checks the round 1 fixes (`anim-round-1-merged.md`, `anim-round-1-fixes.md`)
  and every new or changed line from both reviewers' fixes.
- **Date:** 2026-12-02
- **Grade assessed:** Kindergarten (non-readers, iPad, audio-first). There is no grade below K, so every line is
  judged as heard, against `grade-K.md`: a spoken sentence of 8 words or fewer, one idea, no pronoun that points
  back to an earlier sentence.
- **Scope:** `diagrams/MovingPictures.tsx` (all six players); the Watch `say` lines and the CFU "Look here" lines
  in all four unit files; the new colored words (`bb()` Unit 1, `sc()` Unit 3, `partTones()` / `cfu()` Unit 4) in
  Explore, CFU and Practice; `Shape2D.tsx` (number colors); `vocabulary.md`. Shared kit read: `shared/anim/voice.tsx`
  (`spokenCaption`, the "same caption is not said again" rule), `timing.ts` (`list` = "1, 2, 3"),
  `ExploreCarousel.tsx` (pair tabs are hidden with 2 examples, so the tab labels "The front" / "A stamp" etc. are
  never seen or heard), `colorWords.tsx` (`wordTones` colors whole words only; speech is not changed).

## How the captions were simulated

I copied `spokenCaption` and `StepSay`'s rule (a caption the same as the one just shown is not spoken) into a
scratch script and ran every caption sequence step by step, as the code builds it. In a pair, the left picture
talks first, then the right one.

| Picture | What a student hears, step by step |
|---|---|
| U1 left (rectangle) | "A rectangle." · "Turn it." · "Still a rectangle." · "Make it big." · "Still a rectangle." · "Make it small." · "Still a rectangle." |
| U1 right (ball) | "The ball is above the box." · "… below …" · "… beside …" · "The ball is in front of the box. The ball hides part of the box." · "The ball is behind the box. The box hides part of the ball." · "Where is the ball now? You say it." |
| U2 left (cube) | "A cube. It is solid." · "Look at the front." · "Lift it off." · "The front is a square." · "It is flat, like a drawing." |
| U2 right (can) | "A can. It is solid." · "Press it on the paper." · "Lift it up." · "A circle!" · "It is flat, like a drawing." |
| U3 left (hexagon) | "Count the sides." · "1." · "2." … "6." · "6 sides." · "Count the corners." · "1." · "2." … "6." · "6 corners." |
| U3 right (circle) | "Watch the dot go around." · "Is there a corner?" · *(2nd lap: same caption, silent)* · "The circle is round all the way." |
| U4 left (2 triangles) | "Triangles." · "Turn it. Slide it in." · ***(2nd triangle: same caption, silent)*** · "The triangles join." · "Count the outside. 1." · "2." · "3." · "4." · "2 triangles make a rectangle." |
| U4 right (4 squares) | "Small squares." · "Count the small squares. 1." · "2." · "3." · "4." · "The small squares join." · "4 small squares make a big square." |

Pair hand-offs: U1 "Still a rectangle." → "The ball is above the box."; U2 "It is flat, like a drawing." → "A can. It
is solid."; U3 "6 corners." → "Watch the dot go around."; U4 "2 triangles make a rectangle." → "Small squares."
None of them run together into a wrong meaning, but the U2 hand-off puts "It is flat" right next to "It is solid"
about different things (E2-16).

Look-here starts (each line is spoken first, then the picture from its start step): U3 Q1 "Look here. Count each
side once." → "1." … ; U3 Q2 "Look here. Count each corner once." → "Count the corners." → "1." … (`CORNERS_FROM = 8`
is the right step); U3 Q3 "Look here. Is there a corner?" → "Watch the dot go around." …; U4 Q3 "Look here. Count
each small square." → "Count the small squares. 1." …; U4 Q2 "Look here. Watch the pieces join." → "Triangles." …;
U1 Q4 "Look here. Is part of it hidden?" → "The ball is in front of the box. The ball hides part of the box." …; U1
Q2 → "Make it big." … All make sense from where they start.

## 0. Status of last round's English findings

| ID | Sev | Status | What it says now |
|---|---|---|---|
| E1-01 *face* | Major | **Fixed** | "Look at the front." / "The front is a square." No *face* in any student text. |
| E1-02 false rule | Major | **Fixed** | Say line "A cube is solid. Its front is flat, like a drawing." (4 + 7 words, true). |
| E1-03 no *flat* / *solid* | Major | **Fixed** | Both pictures say "It is solid." and "It is flat, like a drawing." (My round 1 wording; see E2-16 for a one-word tidy-up.) |
| E1-04 *can* two ways | Minor | **Fixed** | "You can pick it up." is gone from the cube picture. |
| E1-05 "It leaves" | Minor | **Fixed** | "Press a can on paper. Lift it. See the flat shape?" |
| E1-06 "squares make a square" | Minor | **Fixed** | "Small squares." … "4 small squares make a big square." The count is found, not given first. |
| E1-07 "Slide one in" vs. turn | Minor | **Fixed, but caused a new problem** | Both steps say "Turn it. Slide it in.", so the voice skips the 2nd one, and "it" follows "Triangles." (E2-15). |
| E1-08 four words for join | Minor | **Fixed** | *join* in the Watch, say lines and Look-here lines. One older key line still says "Put shapes together." (E2-20, Polish). |
| E1-09 doubled "Count the sides" | Minor | **Fixed** | Heard: "Count the sides." then "1." (same for corners). |
| E1-10 "It is round" | Minor | **Fixed** | "The circle is round all the way." in the caption, say line and Now-you-try line. |
| E1-11 "It counts each side" | Polish | **Fixed** | "A dot walks around. Count each side once. Then count each corner." |
| E1-12 "It hides part" | Minor | **Fixed** | "The ball is in front of the box. The ball hides part of the box." |
| E1-13 "The words tell where" | Minor | **Fixed** | "Where is the ball now? You say it." Say line "The ball moves. Where is it now?" Works alone with reduced motion. |
| E1-14 vocabulary list | Polish | **Fixed** | `vocabulary.md` has the new rows and a words row (*slide, turn, lift, press, paper, dot, join, outside*). |

13 Fixed, 0 Not fixed, 1 Fixed but caused a new problem.

## 1. Verdict

**Done for English: no Blocker or Major left.** Every caption is K-length, present tense and one idea, and the
voice says only the newest number. What is left is small: the second triangle slides in with no words (the
voice skips a repeated caption), "It is flat" in Unit 2 follows "It is solid" about a different thing, and
Unit 4 Practice can color the sticks violet, which is the corners' color.

## 2. Scorecard

Script (`english-check.cjs --grade K`): `MovingPictures.tsx` 18 strings, 0 flagged; whole lab 498 strings, 12
flagged, the same 12 older items handled in rounds 1–3 (none in the changed lines). Hand count of every caption
and say line: 0 of 44 sentences over 8 words.

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Unit 1 Watch (rectangle, ball) | Strong (0%) | Strong | Strong | n/a | Strong | OK (2 sentences on in-front/behind steps, each short) |
| Unit 1 colored words (CFU, Practice) | Strong | Strong | Strong | n/a | n/a | Strong (E2-19 Polish) |
| Unit 2 Watch (cube, can) | Strong (0%) | OK ("It" for two things, E2-16) | Strong (*front, flat, solid*) | n/a | Strong | Strong |
| Unit 3 Watch (hexagon, circle) | Strong (0%) | Strong | Strong | n/a | Strong | Strong |
| Unit 3 colored words | Strong | Strong | Strong | n/a | n/a | Strong |
| Unit 4 Watch (triangles, squares) | Strong (0%) | OK ("it" after "Triangles.", E2-15) | OK ("the outside", E2-17) | n/a | OK (2nd piece silent) | Strong |
| Unit 4 colored words | Strong | Strong | Strong | n/a | n/a | OK (violet sticks, E2-18) |
| CFU Look-here lines | Strong | Strong | Strong | n/a | Strong | Strong |
| Shell | no text change (`watchFirst` key only) | | | | | |

## 3. All findings

### Unit 4: Build Shapes

#### E2-15 · Minor · "Turn it. Slide it in." twice: the 2nd triangle moves with no words, and "it" follows "Triangles."
- **Where:** `diagrams/MovingPictures.tsx:103–105` (steps 1 and 2 of the left picture).
  App path: MK4 → Unit 4 Build Shapes → Explore → Watch, left picture (also CFU Q2's Look here).
- **Text:** "Triangles." / "Turn it. Slide it in." / "Turn it. Slide it in."
- **Heard:** "Triangles." · "Turn it. Slide it in." · *(silence while the 2nd triangle turns and slides)*.
  `StepSay` does not say a caption that is the same as the one before it (`voice.tsx:167`).
- **Breaks:** grade-K.md → Grammar (a pronoun must have a clear noun: "it" after the plural "Triangles.");
  checklist → Voice (a step whose caption is a repeat is silent, so the words don't track the motion).
- **Rewrite:** step 1 "Turn one. Slide it in." (5 words); step 2 "Turn the other one. Slide it in." (7 words).
  This is close to the approved mockup ("Slide one in." / "Slide the other in.") and keeps the turn (E1-07).
  Update the `vocabulary.md` row.

#### E2-17 · Polish · "Count the outside: 1 … 4" (what is counted?)
- **Where:** `MovingPictures.tsx:117`.
- **Heard:** "Count the outside. 1." · "2." · "3." · "4."
- **Breaks:** traps §1 (to a 5-year-old, *the outside* is outdoors); checklist "Picture tags vs. answer words": the
  lit parts are orange *sides*, and CFU Q2's own wrong-answer line says "Count the outside sides." The lab's other
  "Look at the outside." lines are fine (the student looks, nothing is counted).
- **Rewrite:** "Count the outside <span orange>sides</span>: 1 … 4" (spoken "Count the outside sides. 1."), the
  word *sides* in orange like the lit sides. Same words as Q2's help.

#### E2-18 · Minor · Practice can color the sticks and pieces violet, the corners' color
- **Where:** `units/BuildingAndCombiningShapes.tsx:532` `const tone: Tone = pick(["a", "b", "c"])`, used by
  `partTones(tone)` for *sticks / pieces / triangles / squares*. In the same unit, "Each clay ball is a
  **corner**." colors *corner* violet (`:367`), and *sides* are orange.
  App path: MK4 → Unit 4 → Practice, any build or compose problem whose picture is violet.
- **What:** with a violet picture, "How many **sticks** did you use?" shows *sticks* in the corners' violet, so the
  color says "corner" while the word says "side". (With orange, sticks match *sides*: that one is fine, a stick is
  a side.) Unit 3 removed violet for the same reason (`SidesAndCorners.tsx:416`, C1-08); Unit 4 didn't.
- **Breaks:** color-matched words rule (`colorWords.tsx` header: a part's word uses that part's color, one color
  per part); README idea 5 (one cue, one meaning).
- **Rewrite:** `pick(["a", "b"] as const)` in Unit 4 Practice, as in Unit 3. (Shared with the curriculum lane:
  it is a picture color choice.)

#### E2-20 · Polish · One older line still says "Put shapes together."
- **Where:** `BuildingAndCombiningShapes.tsx:382` Explore key line "Put shapes together. Make a big shape." and the
  unit goal `:782` "Build shapes with sticks. Put shapes together."
- **Breaks:** README idea 5 (one word per idea in a unit; E1-08 chose *join*).
- **Rewrite:** "Join shapes. Make a big shape." and "Build shapes with sticks. Join shapes."

### Unit 2: Flat or Solid

#### E2-16 · Minor · "It is flat" follows "It is solid" about a different thing
- **Where:** `MovingPictures.tsx:429` (cube) and `:464` (can).
- **Heard (can):** "A can. It is solid." · "Press it on the paper." · "Lift it up." · "A circle!" · "It is flat,
  like a drawing." Three *it*s mean the can; the last *it* means the circle. In the pair, the left picture's "It
  is flat, like a drawing." (the front) is followed at once by "A can. It is solid."
- **Breaks:** grade-K.md → Grammar (no pronoun that points back to an earlier sentence). A child who keeps
  "it = the can" hears "the can is flat", the exact mix-up this unit fixes. (This was my own round 1 wording.)
- **Rewrite:** cube "The square is flat, like a drawing." (6 words); can "The circle is flat, like a drawing."
  (6 words). Mr. Lee's decision gave "The front is a square. It is flat, like a drawing." as an example ("e.g."),
  so this changes his example by one word; if he prefers to keep *It*, the can line is the one that matters most.
  Update the two `vocabulary.md` rows.

### Unit 1: Name It. Where Is It?

#### E2-19 · Polish · The position word is ball-blue in the Watch only
- **Where:** `MovingPictures.tsx:370–374` (position word bold, ball blue). In CFU and Practice, `bb()`
  (`NamingShapesAndPositions.tsx:20`) colors *ball* and *box* but leaves *above, below, beside, in front of,
  behind* plain.
- **What:** the same word looks different on two screens. Coloring it blue everywhere would be wrong: Practice
  step 2 says "The **box** is above the ball.", where the word tells where the box is.
- **Rewrite:** in the Watch keep the position word **bold** but plain color (`<strong>` without `Toned`). Then the
  rule is simple: *ball* blue, *box* orange, position words plain everywhere, bold only in the Watch.

## 4. What's working well

- All 44 caption and say-line sentences are 8 words or fewer, present tense, one idea.
- The voice says only what is new: "Count the sides." then "1.", "2." …; Look-here starts begin at a step that
  makes sense alone.
- Unit 2 now says the unit's two words with the picture ("It is solid." / "It is flat, like a drawing."), uses
  *front*, not *face*, and its say line is true for every solid.
- Unit 1's last line asks the student to say the position ("Where is the ball now? You say it.") and names no
  CFU choice; it also works alone under reduced motion.
- "The circle is round all the way." names the circle in all three places.
- Colored words: sides orange and corners violet match the lit sides and corners in Unit 3, Unit 1's corner
  steps and Unit 4's outside count; shape names stay plain; no Test file uses the color helpers.
- `vocabulary.md` is current, including the new action words.

## 5. Out of my lane

- Unit 4 Watch right ends "4 small squares make a big **square**", Q2's answer word; Q2's Look here opens only the
  left (triangles) example, so this is probably fine (fixer noted it).
- Unit 3 Explore compare and Practice `SideRows` still color sides by shape (blue / orange), not orange for all
  sides (fixer noted it).
- Unit 4 squares example: the count numbers are drawn white on blue pieces but colored blue in the caption; fine,
  just confirm it reads as "these numbers are the pieces".

## 6. Guideline gaps

- **checklist.md → Check each sentence, Voice** (proposed, from MK4 anim round 2, 2026-12-02; all animated labs):
  "Two steps in a row with the same caption: the second is silent (`StepSay` skips a repeat). If the picture does
  something new on the second step, give it its own words ('Turn one.' / 'Turn the other one.')."
- **grade-K.md → Watch for** (proposed, from MK4 anim round 2; K–1): "In a moving picture, once *it* has meant one
  thing, name the next thing ('The circle is flat.'), even if it is the last noun said."

## 7. What I could not check

- Real iOS speech and timing, including how long the silent 2nd triangle step feels (E2-15).
- How the colors look on screen (I read the code only).
- Real students.
