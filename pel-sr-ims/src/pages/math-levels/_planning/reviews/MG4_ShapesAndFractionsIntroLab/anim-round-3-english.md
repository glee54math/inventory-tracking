# MG4 Shapes and Fractions — English check, anim round 3 (final re-review, 2026-12-02)

- **Reviewer:** math-lab-english-checker (Claude, while Mr. Lee was away). Read-only; no code changed.
- **Scope:** every English item from `anim-round-2-english.md` that `anim-round-2-merged.md` marked Fix, checked
  against the code. Also every new or changed student line from `anim-round-2-fixes.md`, from both reviewers:
  - the "Half circles" tab, including "4 of these make a circle too."
  - the circle "Same pieces" problems, including "Is each part a half circle?"
  - the build step named by its sides ("Build a shape with 3 straight sides.")
  - the "A house" tab and its Look here spots
  - Sam's positive right claims and the "What makes it?" near-miss reasons
  - one form of "2 long sides and 2 short sides", and "We also say 4 quarters."
  - "One pizza has 4 parts." and the Towers prompts
  - the new Unit 2 and Unit 3 Test wording

  I skimmed the rest of the lab.
- **Grade assessed:** 1st (1st-grade first-timers + behind 2nd graders, iPad, audio-first, captions spoken).
  Read-alone text was checked against grade-K.md. Spoken limit 10 words, read-alone 8.
- **Files:**
  - `MG4/MG4_ShapesAndFractionsIntroLab.tsx`
  - `MG4/ShapesAndFractionsIntroLab/` (units + diagrams)
  - `shared/anim/ShapePlayers.tsx`
  - `_planning/Grade-1/ShapesAndFractionsIntroLab/vocabulary.md`
- **Script:** `node scripts/english-check.cjs --grade 1 <shell> <lab folder> shared/anim/ShapePlayers.tsx --all`.
  - It found 457 strings and flagged 33.
  - Over the length limit:
    - task 0%
    - after-answer 0%
    - screen 4%: 1 string, the shell's hero and path text joined into one (a false alarm, as in round 2)
    - other 1%: the rectangle build sentence, E3-49
  - Other flags, all judged OK:
    - *whole* ×14: taught, with the whole ringed
    - *is turned* / *is closed* ×10: describing words for a state the child can see (judged in round 2, E1-23)
    - "1 points" / "1 are" plurals ×6: false alarms, since n is never 1
    - "A N on a N" ×1: the sandbox line, with real values "A cone on a cube."
- **Voice:**
  - I ran the new captions through a copy of `spokenCaption` (`shared/anim/voice.tsx:95`).
  - I read the questions by the `speakableText` rules (each "?" is a pause, quotes are dropped).
  - Results are in "Spoken captions" below. Not heard on a real iPad.

---

## 0. Status of round 2's English fixes

| ID | Was | Status | Note |
|---|---|---|---|
| E2-37 | Major | **Fixed** | `DefiningAttributes.tsx:365-382`: each near-miss has its own true reason. No oval, no trapezoid, and no "This one is not." The reasons are "One side is not straight. It is not a triangle." / "It has a gap. It is not closed. It is not a triangle." / "It has straight sides. A circle has no straight sides." / "It has 2 long sides and 2 short sides. It is not a square." / "It has 3 straight sides. A rectangle has 4." The No wrap-up is "{reason} Look at the sides, not the color." (small elision: E3-51). |
| E2-38 | Major | **Fixed** | `PartitioningShapes.tsx:367,370`: title "Same size?", story "Look at this square." Neither says the count. "Are they halves?" comes only after the typed count. |
| E2-39 | Minor | **Fixed** | "Look at this rectangle. Its parts are all the same shape." / "What shape are the parts?" (`ComposingShapes.tsx:417,424`). It reads well with the half-circle case too: "Look at this circle. Its parts are all the same shape." → "Half circles". |
| E2-40 | Minor | **Fixed** | Right claims are positive in Practice (`:465,467`) and the Test (`DefiningAttributesTest.tsx:122,124,125`). "Not" is only in wrong claims, so "Yes" never means "it is not". Right claims are 2 of 7 in Practice and 3 of 8 in the Test. |
| E2-41 | Minor | **Fixed** | "Ana made the second one with 2 squares." (`ComposingShapes.tsx:123`). "One pizza has 4 parts. Look at how big each part is." / showText "One pizza has 4 parts. Its parts are smaller. A half is bigger." (`PartitioningShapes.tsx:178-179`). Test Q4 hint "Look at one part. Then look at the other part." (`ComposingShapesTest.tsx:116`). |
| E2-42 | Minor | **Fixed** | "We also say 4 quarters." in the caption (`MovingPictures.tsx:188`), carousel line (`PartitioningShapes.tsx:228`), Practice explain (`:345`) and Key Idea (`:474`). The Test Q5 fourth case keeps "We also say a quarter." No "call fourths quarters" is left (grep). |
| E2-43 | Minor | **Fixed** | Sentences say "2 long sides and 2 short sides" and "4 sides, all the same". No *length* anywhere (grep). Test Q8 is "Which shape has 4 sides, all the same?" and its hint is "Count the sides. Then look at how long they are." Short labels keep "2 long, 2 short" / "4 same sides" as agreed. Test Q1's choice label "4 straight sides, all the same." is close enough. One leftover sentence in Test Q9 is E3-54. |
| E2-44 | Minor | **Fixed** | SmallerPlayer step 8 is "Put on one more fourth. 2 fourths cover the half.", with the half ringed. Practice hint "Put a fourth on the half. Then put another fourth on it." Test hint "A fourth is smaller than a half. Count the fourths on one half." Key Idea "2 fourths cover a half." |
| E2-45 | Polish | **Fixed** | Carousel line "One rectangle, 2 ways." |
| E2-46 | Polish | **Fixed** | Step 5 is "They are halves." |
| E2-47 | Polish | **Fixed** | All 7 parts are fixed: "It has no straight sides."; circle Yes "A new size and color."; build story "Use sticks." / hint "Join ball to ball, all the way around."; "Look at the parts with a ring."; U3 Test Q7 "No. Only one has fourths. In the other, the parts are not the same size."; U2 Test Q7 "No. It is a different shape. It has 4 outside sides. The house has 5."; `DEFINING_ATTRIBUTE` deleted from `ShapeTile.tsx`. |
| E2-48 | Minor | **Fixed** (one gap) | Added: *stick*, *ball*, *house / tall house*, *half circle*, *cover*, *top / bottom*. Avoided: *length*, *ringed*, *quarter circle*. The "part 1 and part 2" row is corrected. Still missing: *pizza* (CFU 4), see E3-53. |

**Round 2 findings: 12 Fixed · 0 Not fixed · 0 Fixed, but caused a new problem.**
(Two curriculum fixes added new text with small problems: E3-49 from C2-40 and E3-50 from C2-47.)

---

## 1. Verdict

**Ready.** Every round-2 English item is fixed, and the new half-circle and house tabs are short, mirror the
pictures, and use only taught words.

**New findings: Blocker 0 · Major 0 · Minor 2 · Polish 4 (6).** The two Minors:
- **E3-49:** the rectangle build sentence is 11 words.
- **E3-50:** the tall-house Check's "Look here" says "A square and a triangle join." The question's answer is a
  rectangle and a triangle.

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| U1 Explore + Check | Strong (0 over) | Strong | Strong | n/a | Strong | Strong |
| U1 Practice + Test | OK (1 over: the rectangle build, 11 words) | Strong (near-miss reasons are true; claims are positive when right) | Strong (one form of each side rule) | OK | OK (quotes are dropped when spoken; "Sam says:" carries it) | Strong |
| U2 Explore + Check | Strong (0 over) | OK (Check 2's Look here names a square) | Strong (*half circle* taught by picture first) | n/a | Strong | OK (5 Watch examples + 2 sandboxes) |
| U2 Practice + Test | Strong (0 over) | Strong | Strong | OK | Strong | Strong |
| U3 Explore + Check | Strong (0 over; longest caption 11 words in 2 sentences) | Strong | Strong (*cover* now shown) | n/a | Strong | OK (10 steps in the "More parts" tab) |
| U3 Practice + Test | Strong (0 over) | Strong | Strong | OK | Strong | Strong |
| Module Test | Strong | Strong | Strong | OK | OK | OK |
| Shell | Strong (hero lines 4–6 words) | Strong | Strong | n/a | Strong | Strong |

---

## 3. All findings (new, round 3)

### Unit 1 — What Makes a Shape

**E3-49 · Minor · The rectangle build sentence is 11 words, and it is the first thing heard**
- **Where:** `units/DefiningAttributes.tsx:587-590` (`BUILD_BY_SIDES`), used in the step prompt at `:614`
  (`${BUILD_BY_SIDES[target]} Close it all the way around.`).
- **The text:** "Build a shape with 2 long sides and 2 short sides. Close it all the way around."
  - The first sentence is 11 words. Its main verb and object ("Build a shape") come before 8 words of
    description, so the child has to hold the whole rule in mind.
  - The other two are fine in length ("Build a shape with 3 straight sides." 7 words, "…4 sides, all the same."
    9 words). They should match the rectangle's form, though.
- **Breaks:** grade-1.md Sentence length (10 words spoken); english-learners.md (one pattern per idea).
- **Rewrite:** split the rule from the action, the same way for all three:
  - "Build a shape. It has 3 straight sides. Close it all the way around."
  - "Build a shape. It has 4 sides, all the same. Close it all the way around."
  - "Build a shape. It has 2 long sides and 2 short sides. Close it all the way around."

  ("It has 2 long sides and 2 short sides." is 9 words, the form the rest of the lab uses.)

**E3-54 · Polish · Test Q9's square explain has a third sentence that is hard and odd**
- **Where:** `units/DefiningAttributesTest.tsx:368` (Q9, Mia wants a rectangle and draws a square).
- **The text:** "This is a square. Its 4 sides are all the same. None are long or short."
  - *None* + plural is a grade-2 pattern.
  - "None are long or short" is odd logic (the sides are some length). It also adds a third way to say the
    square rule.
- **Breaks:** grade-1.md Grammar (pronoun *none*); english-learners.md (one pattern per idea).
- **Rewrite:** "This is a square. It has 4 sides, all the same." Also make the matching choice label
  (`:355`) "It has 4 sides, all the same."

### Unit 2 — Build Shapes

**E3-50 · Minor · Check 2's "Look here" names a square, but the tall house is a rectangle and a triangle**
- **Where:** `units/ComposingShapes.tsx:105` (`look={LOOK.house}` on Check 2), with `LOOK.house.say` at `:60`.
- **The text:**
  - The question is "Which two shapes make this tall house? A rectangle and a triangle? 2 rectangles? Or 2
    triangles?"
  - On the 2nd miss the voice says "Look here. A square and a triangle join." The Watch tab then shows the
    square house.
  - A child who just missed twice hears a pair that is not one of the 3 buttons, said with *square* where the
    answer needs *rectangle*.
  - Check 1, about the square house, is fine with this line.
- **Breaks:** checklist §3 Text vs. answer choices; builder "Look here" rule (point at what to look at, don't
  add a new name).
- **Rewrite:** give Check 2 its own look line, for the same house tab:
  - "Look here. Two different shapes join. Look at the top. Look at the bottom."
  - Each sentence is 4 words or fewer, and it uses the same words as the wrong-answer reasons ("Look at the top
    part. It has 3 sides.").
  - Keep `LOOK.house` as it is for Check 1.

**E3-52 · Polish · The 4-part circle is said 3 ways, and its "No" reason is indirect**
- **Where:**
  - Caption "4 of these make a circle too." (`diagrams/MovingPictures.tsx:615`)
  - Practice explain "4 parts make this circle." (`units/ComposingShapes.tsx:462`)
  - Practice wrap-up "4 of these parts make a circle. 2 half circles make a circle too." (`:476`)
  - The "Is each part a half circle?" explain "No. 4 parts make this circle. 2 half circles make a circle."
    (`:470`)
- **Judgment:**
  - The caption works. "Now 4 parts." just before it gives *these* its noun, and the parts are numbered as it
    is said.
  - "Is each part a half circle?" is a fine grade-1 question: 6 words, all taught, the same frame as Unit 3's
    "Is each part a half or a fourth?"
  - But the explain never says *why* the answer is No. It states two facts and leaves the child to compare
    them.
- **Breaks:** english-learners.md (same sentence pattern every time); builder "the explain says why".
- **Rewrite:**
  - Caption: "4 of these parts make a circle too." This matches the wrap-up word for word.
  - Explain: "No. Each part is smaller than a half circle. 4 parts make this circle." This reuses the showMe's
    own sentence.

### Shell / all units

**E3-51 · Polish · A number left without its noun after a two-part reason**
- **Where:**
  - `units/DefiningAttributes.tsx:381`: "It has 3 straight sides. A rectangle has 4." This is the near-miss
    reason, said in Show me, the explain and the wrap-up.
  - `units/ComposingShapesTest.tsx:219`: "It has 4 outside sides. The house has 5." (or "The tall house has
    5.")
- **Why:** "has 4." with no noun is an elision, the same family as round 2's "This one is not." It's easy to
  hear, but an English learner has to supply *sides*, and here the noun costs only one or two words.
- **Breaks:** traps §6 (word left out).
- **Rewrite:** "It has 3 straight sides. A rectangle has 4 sides." / "It has 4 outside sides. The house has 5
  outside sides."

**E3-53 · Polish · Vocabulary list: one word still missing**
- **Where:** `_planning/Grade-1/ShapesAndFractionsIntroLab/vocabulary.md`.
- **Add:**
  - *pizza*: CFU 4 setting, "Two pizzas, the same size." A picture word. Note it as a picture word, not a math
    word.
  - The circle "Same pieces" follow-up "Is each part a half circle?" (answer No), in the *half circle* row.
- **Update, if E3-49 and E3-52 are taken:** the *build* row ("Build a shape. It has 3 straight sides.") and the
  half-circle caption.

**Tally (new):** Minor: E3-49, E3-50. Polish: E3-51, E3-52, E3-53, E3-54.

---

## Spoken captions (simulated with `spokenCaption`; "|" = next step)

- **U2 tab "A house":** A square and a triangle. | The square slides in. | The triangle goes on top. | They join.
  A house. | Count the outside sides. | 1. | 2. | 3. | 4. | 5. | 5 outside sides.
- **U2 tab "Half circles":** A half circle. | Another half circle. | They slide together. | 2 half circles make a
  circle. | Now 4 parts. | They slide together. | 4 of these make a circle too.
- **U3 tab "More parts":** Two squares. Same size. | Cut this one into 2. | 2 equal parts. Halves. | Cut this one
  into 4. | 4 equal parts. Fourths. | 4 fourths make the whole square. We also say 4 quarters. | Put a fourth on
  a half. | The fourth is smaller. | Put on one more fourth. 2 fourths cover the half. | More parts make smaller
  parts.
- **U3 left "Halves":** A square. | Cut it down the middle. | Pull the parts apart. | Put one part on the other
  part. | They match. 2 equal parts. | They are halves. | Each part is half of the square. | 2 halves make the
  whole square.

All of these read well by ear:
- The longest caption is 11 words in two sentences, each under the limit.
- Counts are spoken one number at a time (the house tab uses the `speak` prop).
- "They slide together." is said twice in the half-circle tab, with other steps between. That's fine: it
  marks the same action for the 2-part and the 4-part circle.

Questions read by the `speakableText` rules:
- "Is each part a half circle?" → a question pause, no "question mark".
- "Build a shape with 2 long sides and 2 short sides. Close it all the way around." is clear but long (E3-49).
- "Sam says: "This is a circle. It is round." Is Sam right?" → "Sam says. This is a circle. It is round. Is
  Sam right?" Since right claims are now positive, losing the quotes no longer hides a negative.

## 4. What's working well
- **The near-miss reasons are now true and short.** Each says the one thing that is different ("It has a gap.
  It is not closed."), so the explain gives the reason a child can check in the picture.
- **The half-circle tab teaches the new word before it's used.** *Half circle* is said with one piece on
  screen, then two. The 4-part piece is shown and counted but never named, so *quarter circle* never appears.
  Every later question ("What shape are the parts?" → "Half circles") uses only the word the tab taught.
- **The house tab mirrors the triangles tab**: join, then count the outside sides, said one number at a time.
- **Towers:** "Some solids make this tower." → "How many solids make this tower?" → "Which solid is on top?" The
  story doesn't give the count, and every word (*solid*, *top*, *tower*) is taught in the Watch tab.
- **"Same size?"** gives nothing away now. "Look at this square." → "How many parts?" → "Are they halves?"
- **"We also say 4 quarters."** is one sentence, said the same way in all four places.
- **Generated grammar**, read with real values: no a/an, plural or helper-verb slips. Examples: "How many half
  circles make it?", "How many parts make this circle?", "3 solids make the tower. A cube is on top.", "You
  built a square with 4 sticks. It has 4 straight sides."

## 5. Out of my lane (for the curriculum checker)
- **The 4-part circle's Yes/No** ("Is each part a half circle?") is always **No** (`ComposingShapes.tsx:465-474`).
  A child can learn "4-part circle → No" without looking.
- **"Same pieces" for 2 squares** (rect-from-squares) can offer "Rectangles" as a wrong choice. The pool is
  `PIECE_CHOICES` minus the right piece (`ComposingShapes.tsx:430`). But a square is a rectangle (the lab's own
  C1-06 rule), so that choice is not really wrong.
- **The "Half circles" tab** shows the numbers 1–4 all at once on the last step. It has no count-along like the
  house tab.
- **Towers:** the count step's Show me says "Count them: 1, 2, 3." but writes no numbers on the picture.
  `SolidTower`'s aria-label is "a tower of 2 solids" even for 3-solid towers (`SolidIcon.tsx:108`).
- **Unit 2 Explore** now has 5 Watch examples plus 2 sandboxes before the Check. That's a lot for a
  first-timer; consider whether the tower tab can sit beside the solid sandbox.

## 6. Guideline gaps (proposed; not edited)
- **checklist.md §3 Look here**, add: "A Look here's spoken line must not name a shape or number that
  contradicts the question's choices. When one Watch spot serves two questions, give each question its own
  line (from MG4, 2026-12-02; all grades)."
- **math-language-traps.md §6**, add to the elision note proposed in round 2: "Also 'A rectangle has 4.' Say
  the noun again after a number when it costs one or two words (from MG4, 2026-12-02; K–2)."

## 7. What I could not check
- Real iPad speech: how "half circle" and "4 quarters" sound, and the turn-taking with 5 Watch examples.
- Real students.
- I read the generators by template with real pool values, and didn't run them. The fixer's 1,000-draw
  simulation (`anim-round-2-fixes.md`, Checks) covers answer variety and layout.
