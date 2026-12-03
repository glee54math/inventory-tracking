# MK4 Shapes: Explore moving pictures, English review, round 1

- **Lab:** MK4 Shapes (`MK4/ShapesLab`, shell `MK4_ShapesLab.tsx`)
- **Round:** animation round 1 (new Explore "Watch" pictures, built 2026-12-02; see `anim-round-0-build.md`)
- **Date:** 2026-12-02
- **Grade assessed:** Kindergarten (non-readers, iPad, audio-first). There is no grade file below K, so every
  line is judged as heard, against `grade-K.md` (spoken sentence 8 words or fewer, one idea, no pronoun that
  points back to an earlier sentence, no two-clause sentences).
- **Scope:** the spoken captions in `diagrams/MovingPictures.tsx`; the new `say` lines under each Watch picture
  (read by the speaker and "Read all", and used as the Look-here key line); the new CFU "Look here" lines that
  now open the Watch pictures; the "Now you try." heading and the older Explore text under it. The diff changed
  no CFU prompt, feedback, Practice or Test text, and the shell only gained `watchFirst` (no text), so those
  were not re-reviewed.
- **Approved text:** Mr. Lee approved the mockup captions (`AllLabs_ExploreAnimations/mockups/mk3-mk4/project/Main.dc.html`,
  MK4 section): Unit 4 "2 triangles." / "Slide one in." / "Slide the other in." / "2 triangles make a square.";
  Unit 3 "Count the sides." / "1." … "4 sides." / "Count the corners." / "1." … "4 corners."; Unit 1 "A triangle."
  / "Turn it." / "Still a triangle." / "Make it big." / "Make it small."; Unit 2 "A cube. It is solid." / "Look at
  one face." / "Lift it off." / "The face is a square." / "It is flat." / "The cube is solid." The builder swapped
  the shapes so no CFU answer is shown (report § "Decisions beyond the mockup"). Findings that would change
  approved wording are marked **Needs the user's decision**.

## How the captions were simulated

`StepSay` speaks `spokenCaption(text, prev)` (`shared/anim/voice.tsx:95`): a count that grows by one number is
spoken as the new number only, and "X: 1" is spoken "X. 1.". A caption the same as the one before it is not
spoken again (`voice.tsx:167`). In a pair, the left picture talks first; then the right one starts over and
talks. I ran `spokenCaption` in a scratch script on the count sequences. What a student hears:

| Picture | Spoken, step by step |
|---|---|
| Unit 1, left (hexagon) | "A hexagon." · "Turn it." · "Still a hexagon." · "Make it big." · "Still a hexagon." · "Make it small." · "Still a hexagon." |
| Unit 1, right (ball) | "The ball is above the box." · "The ball is below the box." · "The ball is beside the box." · "The ball is in front of the box. It hides part of the box." · "The ball is behind the box. The box hides part of the ball." · "The words tell where the ball is." |
| Unit 2, left (cube) | "A cube. You can pick it up." · "Look at one face." · "Lift it off." · "The face is a square." · "It is like a drawing." |
| Unit 2, right (can) | "A can." · "Press it on the paper." · "Lift it up." · "A circle!" · "It is like a drawing." |
| Unit 3, left (hexagon) | "Count the sides." · **"Count the sides. 1."** · "2." … "6." · "6 sides." · "Count the corners." · **"Count the corners. 1."** · "2." … "6." · "6 corners." |
| Unit 3, right (circle) | "Watch the dot go around." · "Is there a corner?" · *(silent for 3 more quarter turns: same caption)* · "It is round all the way." |
| Unit 4, left (2 triangles) | "2 triangles." · "Slide one in." · "Turn it. Slide it in." · "2 triangles make a rectangle." |
| Unit 4, right (4 squares) | "4 squares." · "Count the squares. 1." · "2." · "3." · "4." · "4 squares make a square." |

Every caption is 8 words or fewer per sentence and present tense. Counts say only the newest number. Shape
and position words all come from the grade-K list (*hexagon, triangle, rectangle, square, circle, cube; above,
below, beside, in front of, behind*). The one word off the list is *face* (E1-01).

## 1. Verdict

**Needs fixes before it's done: 3 Majors, all in Unit 2.** The Unit 2 cube picture brings back *face*, a word
this lab dropped on purpose in round 1 (it says "front"). Its key line says "A solid has flat faces," which is
false for a sphere. And neither Unit 2 picture ever says *flat* or *solid*, the unit's two answer words. The
approved mockup did say them. Units 1, 3 and 4 are clean K English with small fixes: two pronouns that point
back, "4 squares make a square", and a doubled "Count the sides" in the voice.

## 2. Scorecard

The script (`scripts/english-check.cjs --grade K`) found 18 strings in `MovingPictures.tsx` and flagged none.
Over the whole lab it flagged 12, all older text already handled in rounds 1–3. Caption and say-line lengths
were also counted by hand: 0 of 41 sentences over 8 words.

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Unit 1 Watch (turn/size, ball) | Strong (0% over) | OK (pronoun back-reference; "where" clause) | Strong | n/a | Strong | OK |
| Unit 2 Watch (cube face, can stamp) | Strong (0% over) | OK | **Weak** (*face*; false "solid has flat faces"; no *flat* / *solid*; *can* two ways) | n/a | OK | OK (cube→square and can→circle now shown twice) |
| Unit 3 Watch (hexagon walk, circle) | Strong (0% over) | OK ("It is round" after "the dot") | Strong | n/a | OK (doubled "Count the sides/corners") | Strong |
| Unit 4 Watch (triangles, squares) | Strong (0% over) | Strong | OK ("squares make a square"; join / fit / put together) | n/a | Strong | Strong |
| New CFU Look-here lines | Strong (0% over) | Strong | Strong | n/a | Strong | Strong |
| Older Now-you-try text | Strong (older, 0–5% over) | Strong | OK (press vs. trace for the can) | n/a | Strong | OK |
| Shell | no text change | | | | | |

## 3. All findings

### Unit 2: Flat or Solid

#### E1-01 · Major · *face* comes back, against this lab's one-word rule (Needs the user's decision)
- **Where:** `diagrams/MovingPictures.tsx:323` caption "Look at one face."; `:328` "The face is a square.";
  `units/FlatOrSolid.tsx:255` say line "A solid has flat faces. A face is like a drawing."; `vocabulary.md`
  new row for U2 Watch, left.
  App path: MK4 → Unit 2 Flat or Solid → Explore → Watch, left picture.
- **Breaks:** grade-K.md → Math words (*face* is not on the K list); traps §1 (everyday *face* = a person's
  face); checklist §3 Synonyms; lab `vocabulary.md` → "Words this lab avoids on purpose": *face* → *front*
  (E1-21, E1-24, round 1). The Now-you-try line right below says "Look at the front of the cube. It is a
  square." and the Practice step asks "Look at the front of the cube. What shape is it?" So the same part has
  two names on one screen.
- **Why the decision:** the approved mockup said "Look at one face." / "The face is a square." The lab's own
  rule (also user-approved) says *front*.
- **Rewrite (recommended):** "Look at the front." / "Lift it off." / "The front is a square." Say line: see
  E1-02. Update the vocabulary row.

#### E1-02 · Major · "A solid has flat faces." is false for some solids
- **Where:** `units/FlatOrSolid.tsx:255` (say line under the cube; read by Read all).
- **Text:** "A solid has flat faces. A face is like a drawing."
- **Breaks:** builder → no statements about *every* shape that are only true of the one drawn (MK4 round 1
  E1 finding on "A triangle's sides are not the same"); grade-K.md → Math words (*face*; *solid* as a noun:
  the lab says "solid shape"). A sphere is a solid with no flat part, and this unit teaches the sphere as
  "round all over".
- **Rewrite:** "A cube is solid. Its front is flat, like a drawing." (4 + 7 words.)

#### E1-03 · Major · Neither Unit 2 picture says *flat* or *solid*
- **Where:** `diagrams/MovingPictures.tsx:311–332` (cube) and `:353–360` (can). Captions: "A cube. You can pick
  it up." / … / "It is like a drawing." and "A can." / … / "A circle!" / "It is like a drawing."
- **Breaks:** grade-K.md → Math words ("teach with a picture"; *flat, solid* are this unit's words); README
  idea 5 (say the math word with the picture, the same way every time). The unit's buttons and prompts all say
  "Flat (2D)" / "Solid (3D)". The pictures teach the meaning ("like a drawing", "pick it up") but never say the
  word that goes with it, so the child must make the link alone. The approved mockup did say them ("A cube. It
  is solid." / "It is flat." / "The cube is solid."); the build swapped them out.
- **Rewrite:** use the lab's existing pairing, "It is flat, like a drawing." (MK4 explain line, already
  taught):
  - Cube: "A cube. It is solid." / "Look at the front." / "Lift it off." / "The front is a square." / "It is
    flat, like a drawing."
  - Can: "A can." / "Press it on the paper." / "Lift it up." / "A circle!" / "It is flat, like a drawing."
  - The can's last line now says *flat* about a circle, which is close to CFU Q4 ("This circle is round. Is it
    flat or solid?"). The build report already asks Mr. Lee about the circle example. Decide both together.

#### E1-04 · Minor · *can* means two things across the pair
- **Where:** `MovingPictures.tsx:320` "A cube. You can pick it up." (left) and `:360` "A can." (right). In a
  pair, these play one after the other.
- **Breaks:** traps §2 (words that sound the same; the voice can't tell them apart); english-learners.md.
- **Rewrite:** "A cube. It is solid." (E1-03's rewrite removes it.) Keep "You can pick it up." only where no
  *can* object is near (the older Now-you-try line is fine).

#### E1-05 · Minor · "It leaves a flat shape." (*leaves* = goes away)
- **Where:** `units/FlatOrSolid.tsx:261` (say line under the can).
- **Text:** "Press a can on paper. It leaves a flat shape."
- **Breaks:** traps §1 (everyday meaning first: to a 5-year-old, *leaves* means "goes away" or tree leaves);
  grade-K.md → pronoun *It*. On the same screen the older line gets the same circle by *tracing* ("Trace the
  end. You get a circle.") so there are two verbs for one idea.
- **Rewrite:** "Press a can on paper. Lift it. See the flat shape?" (Optional, Polish: in the older line, "You
  get a circle" could stay; the two pictures are different actions, so no change is needed there.)

### Unit 4: Build Shapes

#### E1-06 · Minor · "4 squares make a square." (the part and the whole have the same name)
- **Where:** `MovingPictures.tsx:88–93` (last caption, right picture), `:72–78` "4 squares."; say line
  `BuildingAndCombiningShapes.tsx:282`.
- **Breaks:** grade-K.md → one idea, said plainly; checklist "Picture tags vs. answer words": the CFU Q3 hint
  and the new Look-here line both say "small square" ("Count each small square inside.", "Look here. Count
  each small square."), but the picture it opens never does. This line isn't in the approved mockup (the
  builder's choice), so no decision is needed.
- **Rewrite:** "4 small squares." / "Count the squares: 1 …" (keep) / "4 small squares make a big square."
  (7 words). Say line: "Four small squares join. Count each one."

#### E1-07 · Minor · "Slide one in." but the first piece turns too
- **Where:** `MovingPictures.tsx:68` (`turnOf`: piece 1 starts at 90°, piece 2 at −90°) with the caption
  `:83` "Slide one in."; piece 2 gets "Turn it. Slide it in."
- **Breaks:** checklist "Text vs. picture" (the words must match what moves).
- **Rewrite:** either start piece 1 unturned (then "Slide one in." is true, and the mockup's order is kept),
  or caption both steps "Turn it. Slide it in."

#### E1-08 · Minor · Four words for one action in Unit 4
- **Where:** say lines `BuildingAndCombiningShapes.tsx:274` "Two triangles fit together." and `:282` "Four
  squares fit together."; Look-here `:47` "Watch the pieces fit."; older Look-here `:43` "Put the pieces
  together."; CFU Q2 prompt `:112` "Two triangles join." The vocabulary list names *join* as the taught word.
- **Breaks:** README idea 5 and english-learners.md (one word per idea in a unit).
- **Rewrite:** use *join*: "Two triangles join. They make a big shape." / "Four small squares join. Count each
  one." / "Look here. Watch the pieces join." (*Fit* in "It does not fit. Tap Turn." is a different idea and
  can stay.)

### Unit 3: Sides and Corners

#### E1-09 · Minor · The voice says "Count the sides" twice in a row
- **Where:** `MovingPictures.tsx:141–144` and `:149–152`. Heard: "Count the sides." then "Count the sides.
  1." (and the same for corners). Checked by running `spokenCaption` on the sequence.
- **Breaks:** grade-K.md → screen load (say only what is new; the kit's own rule E2-16).
- **Rewrite:** at the first count step pass `speak="1."` to `StepSay` (the prop exists), or let step 0 show
  "Count the sides: " with no number. The mockup spoke "Count the sides." / "1." / "2." That is the approved
  sound.

#### E1-10 · Minor · "It is round all the way." can point at the dot
- **Where:** `MovingPictures.tsx:210` (captions "Watch the dot go around." / "Is there a corner?" / "It is round
  all the way."); say line `SidesAndCorners.tsx:223` "A dot goes around the circle. It is round all the way.";
  older Now-you-try line `SidesAndCorners.tsx:301` (same words).
- **Breaks:** grade-K.md → Grammar (no pronoun that points back to an earlier sentence). The nearest noun is
  "the dot", which is round too.
- **Rewrite:** "The circle is round all the way." (6 words) in all three places. The CFU line "A circle is round
  all the way." already names it.

#### E1-11 · Polish · "It counts each side once." (the dot doesn't count)
- **Where:** say line `SidesAndCorners.tsx:216` "A dot walks around. It counts each side once. Then each corner."
- **Breaks:** grade-K.md → pronoun back-reference; "Then each corner." has no verb.
- **Rewrite:** "A dot walks around. Count each side once. Then count each corner."

### Unit 1: Name It. Where Is It?

#### E1-12 · Minor · "It hides part of the box."
- **Where:** `MovingPictures.tsx:280`. Heard: "The ball is in front of the box. It hides part of the box."
- **Breaks:** grade-K.md → Grammar (pronoun that points back). The Now-you-try line below says "The ball hides
  part of the box." (`NamingShapesAndPositions.tsx:429`), so the two don't match either.
- **Rewrite:** "The ball is in front of the box. The ball hides part of the box." (Two sentences, 8 + 7 words.)

#### E1-13 · Minor · "The words tell where the ball is."
- **Where:** `MovingPictures.tsx:278` (last caption, right picture); say line `NamingShapesAndPositions.tsx:290`
  "The ball moves. The words tell where it is."
- **Breaks:** grade-K.md → Grammar (two clauses in one sentence: "tell" + "where the ball is"); "the words"
  points at text a K child can't read and at words heard several steps ago.
- **Rewrite (still names no position, as the build needs):** caption "Where is the ball now? You say it."
  (the ball sits behind the box at the end); say line "The ball moves. Where is it now?"

### All units

#### E1-14 · Polish · Vocabulary list: new words missing, and *face* not flagged
- **Where:** `_planning/Grade-K/ShapesLab/vocabulary.md`, new section "Explore moving pictures".
- **What:** the rows list the phrases but not the new words: *slide (in)*, *lift (off/up)*, *press*, *paper*,
  *dot*, *fit together*. And the U2 row lists "Look at one face." while the same file's avoided-words table
  says *face* → *front*. After E1-01 / E1-08, update the rows and add *slide, lift, press, dot* to Units 1–4's
  tables.

## 4. What's working well

- Every caption is 8 words or fewer, present tense, one idea. Counts say only the newest number.
- The shape and position words are all on the grade-K list, and the position picture uses the same five words
  and the same "hides part of" lines as the Now-you-try scene and the CFU.
- The captions repeat the Now-you-try controls ("Turn it." matches the "Turn it" button; "Make it big / small"
  matches the size picker). So the imperatives in a watch-only picture read as "this is what you'll do next".
- "Is there a corner?" over the circle follows the loaded-question rule (from MK4, 2026-11-26), and the circle
  never says a corner count.
- The new CFU Look-here lines are short and point at the picture ("Look here. Count each corner once.",
  "Look here. Watch the ball move."). None states an answer.
- The "Now you try." heading is a clear spoken hand-off. The older text under it is unchanged and still
  clean.

## 5. Out of my lane

- Unit 2: the cube→square and can→circle pictures overlap CFU Q1's twin and Q4. The build report already
  asks for a decision. With the Watch pictures, Unit 2's Explore now shows both pairs twice (Watch + the older
  still pictures).
- Unit 4: the Q2 Look-here opens 2 triangles → a rectangle while Q2 asks about 2 triangles → a square. That's
  probably the right teaching, but the curriculum checker should confirm it helps on a 2nd miss.

## 6. Guideline gaps

- **grade-K.md → Watch for** (proposed, from MK4 anim, 2026-12-02; K–1): "A moving picture's caption must say
  the unit's answer word, not only its meaning: 'It is flat, like a drawing.', not just 'It is like a
  drawing.'"
- **checklist.md → Check each sentence, Voice** (proposed, from MK4 anim, 2026-12-02; all animated labs): "A
  count caption that starts with the same words as the caption before it ('Count the sides.' → 'Count the
  sides: 1') is spoken twice. Give the first count step `speak="1."`."

## 7. What I could not check

- Real iOS speech: timing of the pair hand-off, and whether "beside" and "behind" are clear back to back.
- Whether a K child reads the hexagon side numbers as side labels or counts. That's a picture question.
- Reduced-motion: only the last caption is spoken. I didn't check whether each last caption works alone (Unit 1
  right's last line, "The words tell…", doesn't; E1-13's rewrite does).
