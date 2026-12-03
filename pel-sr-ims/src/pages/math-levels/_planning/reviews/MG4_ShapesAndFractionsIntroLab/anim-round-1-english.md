# MG4 Shapes and Fractions — English check, anim round 1 (2026-12-02)

- **Reviewer:** math-lab-english-checker (Claude, while Mr. Lee was away). Read-only; no code changed.
- **Scope:** the new Explore captions (side-by-side pairs + each unit's 3rd tab, the line under each
  picture, "Now you try"), the rebuilt Check for Understanding (prompts, nudges, why lines, show-it, praise,
  Look-here lines, twins, follow-up steps), the rewritten Practice and Unit Test text, the Module Test
  (it reuses Unit Test questions), shell lines and unit titles.
- **Grade assessed:** 1st (1st-grade first-timers + behind 2nd graders, iPad, audio-first). Text a student
  must read alone was checked against **grade-K.md** (next-younger). Spoken limit 10 words, read-alone 8.
- **Files:** `MG4/MG4_ShapesAndFractionsIntroLab.tsx`, `MG4/ShapesAndFractionsIntroLab/` (units + diagrams),
  `shared/anim/ShapePlayers.tsx` (ComposePlayer captions). Build report: `anim-round-0-build.md`.
- **Earlier-lab words:** `LAB_NEEDS` gives MG4 → MK4 only (MK4 → MK1). From MK4's list: *side, corner, closed,
  gap, turn, big/small, square, triangle, rectangle, circle, hexagon, cube, cone, cylinder, sphere, solid,
  flat, join, piece, build, on top*. **Not** on any earlier list: *half circle, quarter circle, square corner,
  slice, whole, length, uneven, splits, curved*. (MG3's *length* words are not assumed: MG3 isn't in `LAB_NEEDS`.)
- **Voice:** captions were run by hand through `spokenCaption` (`shared/anim/voice.tsx:95`): "Count the
  outside sides: 1" → "Count the outside sides. 1.", then only the newest number ("2.", "3.", "4.").
  KCheck reads only the question head (`KCheck.tsx:93`, `:242`); **its answer buttons are never spoken**,
  for first questions, twins and `then` follow-ups alike. Practice and Tests do read their choices
  (`StepProblem.tsx:468`, `UnitTest.tsx:150`). Not heard on a real iPad.
- **Script:** `node scripts/english-check.cjs --grade 1 <shell> <lab folder> shared/anim/ShapePlayers.tsx --all`:
  379 strings, 31 flagged; over the limit: task 1%, after-answer 3%, screen 8%, other 4%. Most flags are
  false alarms (the "1 points" plural flags: n is always 2 or 4; ShapeTile's long DEFINING_ATTRIBUTE strings
  are only screen-reader labels).

---

## 1. Verdict

The new captions are short, plain and well paced, and the side-by-side pairs read well by ear ("2 equal
parts. Halves." beside "Not the same size. Not halves."). Sentence length is strong everywhere (about 2%
over). The trouble is a handful of **question designs**, not long sentences. There's **one Blocker**: Unit 2
Check 2 asks "Which two shapes make this door?", but its 3 answer buttons are never spoken, and the right
one says *half circle*, a word the lab never teaches. **Eleven Majors** follow:
- Check and Test prompts that say the answer ("Is it still a rectangle?", "the same rectangle… Is it the
  same rectangle?", "4 equal parts. Are both fourths?").
- *NOT* questions, and rule questions with no picture.
- *quarter circle* and *square corners*, used but never taught.
- "Shape 1 / Shape 2" labels that aren't on screen.
- Silent "a half / a fourth" follow-up buttons.
- A Practice step that calls a same-kind shape "a new shape".

**Counts: Blocker 1 · Major 11 · Minor 19 · Polish 5 (36 findings).**

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| U1 What Makes a Shape: Explore + Check | Strong (0 over) | OK (questions as retry reasons) | Weak (*square corners*, bent / curved / not straight) | n/a | OK | Strong |
| U1 Practice + Test | Strong (Test 2 of ~25 over) | Weak (*NOT* ×3, "Why is it not right?") | Weak (*square corners*, "Shape 1/2" not on screen, "a new shape") | OK (Sam / Mia one-step claims) | OK | OK |
| U2 Build Shapes: Explore + Check | Strong (0 over) | OK | Weak (*half circle* untaught, unspoken buttons) | n/a | Weak (Q2 buttons not spoken) | Strong |
| U2 Practice + Test | Strong (1 over) | OK (passive "can be made") | Weak (*quarter circle*, *splits*, "Two quarter-circles" vs "2 quarter circles") | Weak (Q6/Q7 are rule questions, no picture) | OK | OK |
| U3 Halves and Fourths: Explore + Check | Strong (0 over) | OK (passive "is cut into") | OK (*slice* breaks "part"; three forms of "More parts…") | n/a | Weak (follow-up buttons not spoken; "Each part is a…?") | Strong |
| U3 Practice + Test | Strong (0 over) | OK | OK (*a whole* untaught distractor) | Weak (Q9 "Why…" with no picture; Q7 says the answer) | OK | OK |
| Module Test | Strong | inherits U1 Q4/Q5/Q7, U2 Q6, U3 Q7 | inherits | inherits | OK | OK |
| Shell | Strong (hero lines 4–6 words) | Strong | OK (*Fractions*, *Module*; "Click") | n/a | OK | Strong |

---

## 3. All findings

### Unit 2 — Build Shapes (`units/ComposingShapes.tsx`, `units/ComposingShapesTest.tsx`)

**E1-01 · Blocker · Check 2's answers are never spoken, and the right one uses an untaught word**
- **Where:** `ComposingShapes.tsx:153-165` (CFU Q2). Prompt "Which two shapes make this door?"; buttons
  "A rectangle and a half circle" / "2 rectangles" / "A square and a triangle".
- KCheck speaks the prompt only. A non-reader hears a question with no choices, then sees three
  5–6-word buttons. The right one depends on *half circle*: no caption, picture line or earlier lab says
  it (the sandbox shows a "Half-circle" tab label, never spoken with a picture). A child who sees "a box
  with a round top" and knows the math can't answer.
- **Breaks:** checklist §3 Voice ("Word-only answer buttons must be spoken", MK3); checklist §3 Untaught
  words; MG3 round-1 E1-01.
- **Rewrite:**
  - (1) Teach the word in Explore. Add one line under the sandbox when "Door" or "Half-circle" is picked,
    or (better) a caption in the Squares example's place. For example, in the "Now you try" line:
    "A half circle is round on one side." (8 words).
  - (2) Speak the choices in the prompt, in button order: "Which two shapes make this door? A rectangle
    and a half circle? 2 rectangles? Or a square and a triangle?"
  - (3) If (2) is too long by ear, cut to two buttons with a twin: "Is the top a half circle or a
    triangle?" (the door's top) and keep the rectangle as given.

**E1-02 · Major · Check 3's follow-up says the answer in the question**
- **Where:** `ComposingShapes.tsx:183` "Ana makes the same rectangle from 2 squares. Is it the same rectangle?" (Yes).
- The prompt tells the student "the same rectangle", then asks whether it is the same rectangle.
- **Breaks:** checklist §3 Giveaways ("A prompt that names the thing it asks about", MK4).
- **Rewrite:** "Ana makes a rectangle from 2 squares. Is it the same as this one?"
  - It's better with Ana's 2-square rectangle drawn beside the 4-triangle one, as a `then` picture: "Ana
    made this one with 2 squares. Is it the same rectangle?"
  - showText `:191` "It is made a new way." (passive) → "Ana made it a new way."

**E1-03 · Major · Needs the user's decision · *quarter circle* (and *half circle*) in Practice, Test and the sandbox**
- **Where:**
  - `CompositeShape.tsx:49-56` COMPOSITE_PIECES_LABEL: "Two half-circles", "Two quarter-circles". These are
    Test answers, unchanged, in U2 Test Q1, Q3, Q5 (`ComposingShapesTest.tsx:39, 84, 127`) and in the
    sandbox praise `ComposingShapes.tsx:357`.
  - Practice `piecesWord` gives "2 quarter circles" (`:419`), PIECE_SINGULAR "a quarter circle" (`:47`).
  - U2 Test Q2: "a quarter-circle" (`ComposingShapesTest.tsx:21`).
  - Sandbox tab "Half-circle" (`:36`).
- Neither word is taught with a picture. *Quarter* is the word the lab dropped from Unit 3 so that the
  fraction word is only *fourth*. A student meets "quarter circle" in Unit 2, then learns that 4 equal parts
  are "fourths" in Unit 3, with no link. Grade-1.md lists *half-circle, quarter-circle* as 1.G.2 words, so
  they're allowed once taught.
- **Breaks:** checklist §3 Untaught words; english-learners.md (one word per idea across the lab); the
  Test text is still the old hyphenated "Two …" form (build report §6), unlike Practice's "2 … circles".
- **Rewrite (pick one):**
  - (a) **Teach both words in Unit 2** with a picture line: "A half circle. Round on one side." and "A quarter
    circle. Like a pizza slice." Use "2 quarter circles" (no hyphen, numeral) in Practice, Test and the
    sandbox, and add both to the vocabulary list.
  - (b) **Drop the half-circle-from-quarter-circles shape** from Unit 2's student pool. Keep *half circle*
    (taught as in E1-01) and avoid *quarter* in the whole lab.
  - Recommended: (b). It keeps "fourth" the only fraction word, and Unit 2 still has 5 made shapes.
  - Either way, change COMPOSITE_PIECES_LABEL to "2 squares", "2 half circles"… so Test matches Practice.

**E1-04 · Major · Test Q6 and Q7 are rule questions with no picture**
- **Where:**
  - Q6 `ComposingShapesTest.tsx:141-143`: "Can you make the same shape in two ways?" (always Yes). Its hint
    is "A rectangle can be made from 2 squares. Can it be made from triangles too?" (passive ×2).
  - Q7 `:158-160`: "You turn a shape. Is it a new shape?" (always No).
  - Module Test uses Q6.
- **Breaks:** grade-1.md → Grammar "Not yet: True or false statements about a rule … Ask about one new
  example instead"; builder K–1 band ("Check the idea with a picture").
- **Rewrite:**
  - Q6 with a picture of a 2-square rectangle beside a 4-triangle rectangle: "Look at both. Are they the
    same rectangle?" (Yes; the twin pair could be a square beside a rectangle, answer No).
  - Q7 with a house shape and the same house turned: "This one is turned. Is it the same shape?"
  - Hint: "2 squares make a rectangle. Can triangles make one too?"

**E1-05 · Minor · Practice wording: one title with two meanings, *splits*, "Take it apart"**
- **Where:**
  - Title "What makes this shape?" (`:430`, `:463`). Unit 1's Practice uses the same title (`DefiningAttributes.tsx:342`) to mean "which attribute".
  - Hint "Look at the line inside. It splits the shape." (`:438`, `:471`): *splits* isn't taught.
  - Story "Someone made this door. Take it apart." with "What shapes did they use?" (`:499, :504`): an
    instruction the child can't carry out, and *they* points back to *someone*.
- **Breaks:** english-learners.md (phrasal verbs; one phrase per idea); checklist §3 Loaded questions
  ("Don't tell the child to do what the picture has already done", K–1).
- **Rewrite:**
  - Titles: "Find the 2 shapes".
  - Hint: "Look at the line inside. It shows the 2 parts."
  - Story: "Sam made this door with 2 shapes." Prompt: "Which shapes did Sam use?"

**E1-06 · Minor · "2 small squares make a big rectangle."**
- **Where:** `shared/anim/ShapePlayers.tsx:84, :113-115` (`made = big ${big}` for square pieces), heard as the
  Squares example's last caption. The line under the picture (`ComposingShapes.tsx:261`) and the Key Idea
  (`:587`) say "2 squares make a rectangle."
- *Big* has nothing to compare against, and the spoken line and the written line differ.
- **Breaks:** checklist §3 Text vs. picture; english-learners.md (same sentence pattern every time).
- **Rewrite:** "2 small squares make a rectangle." Add a recipe flag so MK4's "4 small squares make a big
  square." (a true big square) stays as is.

**E1-07 · Polish · Small Unit 2 wording**
- CFU Q4 says "Which **shape** is on top" (`:201`), while Practice and Test say "Which **solid** is on top?". Use *solid*
  (MK4's word): "Look at this tower. Which solid is on top: the cone or the cylinder?"
- LOOK.ways `:67` "A rectangle can be made from squares." (passive) → "Look here. Squares make a rectangle."
- LOOK.tower `:68` "Watch which one comes down on top." → "Look here. Watch the top one come down."
- Sandbox line `:371` "Stack two solids. Pick the bottom one. Pick the top one." is three actions. Use "Pick
  the bottom solid. Then pick the top one." (*stack* is only in the title).
- Key Idea `:588` (11 w) "You can make the same shape in more than one way." → "You can make a shape in 2 ways."

### Unit 1 — What Makes a Shape (`units/DefiningAttributes.tsx`, `units/DefiningAttributesTest.tsx`)

**E1-08 · Major · "Is it still a rectangle / square?" names the answer (CFU Q1 follow-up, Test Q5)**
- **Where:**
  - CFU Q1 `DefiningAttributes.tsx:100` "This **rectangle** is turned. How many straight sides does it
    have?", then follow-up `:117` "It is turned. Is it **still a rectangle**?" (Yes).
  - Test Q5 `DefiningAttributesTest.tsx:158` "This square got bigger and turned. Is it still a square?"
    (Yes; also in the Module Test).
- The prompt has already called the shape a rectangle, and *still* tells the child the answer is Yes. This
  is the MK4 pattern ("This triangle got turned. Is it a square now?").
- **Breaks:** checklist §3 Giveaways (MK4, all grades: "Search every unit Test and the Module Test for this").
- **Rewrite:**
  - Q1: "This shape is turned. How many straight sides does it have?"
  - Follow-up, with options "A rectangle" / "A new shape": "It is turned. Is it a rectangle or a new shape?"
    (the MK4 wording).
  - Test Q5, with options "A square" / "A new shape" (or "A square" / "A rectangle" / "A triangle"): "The
    small shape got bigger and turned. What shape is it now?"

**E1-09 · Major · *Square corners* is never taught, and the answer depends on it**
- **Where:**
  - SHORT_ATTRIBUTE square: "4 straight sides, all the same. 4 square corners."; rectangle: "4 straight sides.
    4 square corners." (`DefiningAttributes.tsx:22-23`, `DefiningAttributesTest.tsx:19-20`). These are the
    right answers in Practice "What makes it a square?" and Test Q1, and a choice in Test Q4.
  - CFU Q1 follow-up showText `:125` "It still has 4 straight sides and square corners."
- A 1st grader hears *square* as a shape name. "A rectangle has 4 square corners" sounds like "a rectangle
  has squares". Nothing in Explore draws a square corner.
- **Breaks:** checklist §3 Untaught words; traps §1 (an everyday/shape word with a new math meaning).
- **Rewrite (Needs the user's decision):**
  - (a) Drop corners from the answers: square "4 straight sides, all the same."; rectangle "4 straight
    sides. 2 long, 2 short."
  - (b) Teach it: a Unit 1 caption with a small square drawn in a rectangle's corner: "This is a square
    corner." Then keep the answers.
  - Recommended: (a). Shorter, and 1.G.1 doesn't need square corners.
  - showText becomes "It still has 4 straight sides. Still a rectangle."

**E1-10 · Major · Practice step 2 calls a same-kind shape "a new shape"**
- **Where:** `DefiningAttributes.tsx:379` "Here is a new shape. New size, new color, new turn. Is it a triangle too?" (Yes).
- "A new shape" is the exact wrong idea this unit fights (MK4's wrong choice was "a new shape"). The
  prompt says it is a new shape, then asks whether it's the same kind.
- **Breaks:** traps §1 (double meaning: *shape* = drawing vs. *shape* = kind); checklist §3 Giveaways (reversed).
- **Rewrite:** "Look at the second one. New size, new color, new turn. Is it a triangle too?"

**E1-11 · Major · *NOT* questions (Practice and Test)**
- **Where:**
  - Practice sort step 2 `DefiningAttributes.tsx:493`: "Which one is NOT a triangle? Pick one."
  - Test Q4 `DefiningAttributesTest.tsx:131`: "All 3 are true. Which one does NOT make it a square?"
  - Test Q7 `:238`: "Which one is NOT a circle?" (also Module Test).
  - Test Q9 `:311`: "Mia wants a rectangle: 2 long sides and 2 short sides. She drew this square. Why is it not right?" (3 sentences, colon, *why … not*).
- **Breaks:** grade-1.md → Grammar "Not yet: negatives in questions ('Which is NOT…')"; traps §6.5.
- **Rewrite:**
  - Sort / Q7: ask for the other kind by name: "Which one is a square?" (the odd one's kind; the letter is still the answer).
  - Q4 (keeps the idea, positive): "This square can change one thing. It stays a square. Which one?"
    Choices: "Its color" / "Its sides" / "Its corners". Or replace Q4 with a second color example.
  - Q9: "Mia wants a rectangle. She draws this square. What is wrong?" Choices stay ("All 4 sides are the
    same." / "It is red." / "It is turned."). Something is always wrong here, so the question isn't loaded.

**E1-12 · Major · Test Q2 names "Shape 1" and "Shape 2", which aren't on screen**
- **Where:** `DefiningAttributesTest.tsx:66-82`. The labels "Shape 1" / "Shape 2" are only `aria-label`s
  (`ShapeTile.tsx:112-114`). The prompt is "Look at Shape 1 and Shape 2. Which is true?", with choices "Only
  Shape 1 is a square." / "Only Shape 2 is a square."
- The child can't tell which picture is 1. "Which is true?" plus *only* adds logic words on top.
- **Breaks:** checklist §3 Text vs. picture and Number of items named; grade-1.md Grammar (true/false logic).
- **Rewrite:** "Look at both shapes. Which ones are squares?" Choices: "Both" / "Only the small one" / "Only the big one".

**E1-13 · Major · Test Q10 is a rule question with no picture**
- **Where:** `DefiningAttributesTest.tsx:329` "Two shapes are not the same color. Can they be the same shape?" (always Yes).
- **Breaks:** grade-1.md → Grammar (rule true/false, "ask about one new example instead").
- **Rewrite:** show a red and a blue triangle, different sizes: "One is red. One is blue. Are they the same shape?"
  For the Yes/No balance, sometimes show a red triangle beside a blue square.

**E1-14 · Minor · Three words for one idea: *bends / bent / curved* (+ *not straight*)**
- **Where:**
  - Explore: "One side bends." "This side is not straight." (`MovingPictures.tsx:338, :342`).
  - CFU Q3 why `:180`: "One has a bent side."; showText `:181`: "The bent one has a **curved** side."
  - Practice `:421`: "This one has a bent side."
- **Breaks:** english-learners.md (one word per idea).
- **Rewrite:** use *bent* + *not straight* only. Q3 showText: "The open one is not closed. The bent one has a
  side that is not straight. 2 triangles." Or shorter: "One is not closed. One has a bent side. 2 triangles."

**E1-15 · Minor · Check 3's why for 3 gives the count away**
- **Where:** `:180` why 3: "One of them is not closed. One has a bent side." (4 shapes − 2 = the answer).
- **Breaks:** builder "A wrong-answer message must not state the answer" (here it's one subtraction away).
- **Rewrite:** "Count again. Check each shape for 3 straight sides." (nudge-style; the Look here does the rest).

**E1-16 · Minor · "Now you try" line asks for three actions; the goal is abstract**
- **Where:**
  - `:305` "Change the size, the turn, and the color. It is still a triangle."
  - Goal `:579` (11 w): "Find what makes a shape that shape: its sides and corners. Color, size, and turn do not."
- **Breaks:** grade-1.md Limits (1 action at once); traps §6 (colon list, "do not" with the verb left out).
- **Rewrite:**
  - Now you try: "Make it big or small. Turn it. Pick a color. It is still a triangle."
  - Goal: "Sides and corners make a shape. Color, size, and turn do not."

**E1-17 · Minor · Sam calls a turned circle "turned"**
- **Where:** Practice `:403` and Test Q3 `DefiningAttributesTest.tsx:106`, when `kind` is circle: "This is
  not a circle. It is red, and it is turned." A turned circle looks exactly the same.
- **Breaks:** checklist §3 Text vs. picture.
- **Rewrite:** for circles say only the color: "This is not a circle. It is red." (or leave circle out of these two pools).

**E1-18 · Minor · Test Q1 answer wording differs from Practice (*It's*, *exact*)**
- **Where:** `DefiningAttributesTest.tsx:50` "It's red." / "It's this exact size." Practice (`:375`) says "It is red." / "It is this size."
- **Breaks:** english-learners.md (same pattern every time); *exact* is a later word.
- **Rewrite:** "It is red." / "It is this size."

### Unit 3 — Halves and Fourths (`units/PartitioningShapes.tsx`, `units/PartitioningShapesTest.tsx`, `diagrams/MovingPictures.tsx`)

**E1-19 · Major · Check follow-ups "Each part is a…?": the buttons are never spoken, and the voice says "a?"**
- **Where:** CFU Q1 `PartitioningShapes.tsx:59` and Q3 `:121`: "2 equal parts. Each part is a…?" with buttons
  "a half" / "a fourth". These are KCheck `then` steps, so the buttons are silent.
- Spoken: "2 equal parts. Each part is a?" `mathSpeech.ts` has no ellipsis rule, and a lone final "a" may
  be said "ay".
- **Breaks:** checklist §3 Voice (word-only buttons must be spoken); traps §8 (text the voice must say).
- **Rewrite:** "Is each part a half or a fourth?" (8 words; the choices are spoken in button order). Q3 the same.

**E1-20 · Minor · *slice* in Check 4 breaks the lab's one word, *part***
- **Where:**
  - Q4 `:139` "Two pizzas. Same size. Which slice is bigger: a half, a fourth, or the same?"
  - why `:158` "Look at one slice from each pizza."
  - showText `:159` "The pizza cut into 4 has smaller slices." (a reduced relative clause).
- *The same* isn't a slice, so the question doesn't fit its third choice.
- **Breaks:** english-learners.md (one word per idea; the vocabulary list says "part" everywhere); grade-1.md
  Grammar (relative clauses).
- **Rewrite:**
  - Prompt: "Two pizzas, the same size. Which part is bigger: a half or a fourth? Or are they the same?"
  - why "same": "Look at one part from each pizza."
  - why "fourth": see E1-24.
  - showText: "This pizza has 4 parts. Its parts are smaller. A half is bigger."

**E1-21 · Minor · Judgment: "More parts. Smaller parts." Use one form, with a verb**
- **Where:** three forms in one unit:
  - caption "More parts. Smaller parts." (`MovingPictures.tsx:167`);
  - "More parts, smaller parts." (carousel line `:208`, CFU praise `:160`, wrapUp `:430`);
  - "More parts make smaller parts." (Key Idea `:447`, Practice "Why?" answer `:426`, Test Q9 answer).
- The Test answer must be matched to a caption that said it differently. Two verbless fragments also don't
  say how the two ideas connect.
- **Breaks:** english-learners.md (same sentence pattern every time).
- **Rewrite:** "More parts make smaller parts." everywhere (5 words). Optional: right after it, "A fourth is
  smaller than a half." (the Key Idea's second line).

**E1-22 · Minor · *Lay* and *Put* for the same move**
- **Where:**
  - Captions say "Put the orange part on the blue part." and "Put a fourth on a half." (`MovingPictures.tsx:100, :160`).
  - LOOK.match `:32` says "Lay one part on the other. Do they match?"
  - The line under the left example `:192` says "Lay one part on the other."
- **Breaks:** english-learners.md (one word per idea); *lay/lie* is a hard verb for ELs.
- **Rewrite:** "Look here. Put one part on the other. Do they match?" and "Cut the square down the middle. Put one part on the other. They match. Halves."

**E1-23 · Minor · Passive "is cut into" (and "can be made") as the frame for most questions**
- **Where:**
  - CFU Q1 `:48`, Q2 `:77`, twin `:92`, Q3 `:110` ("This circle is cut into equal parts.").
  - Practice stories `:304`, `:345`, `:407` ("One is cut into halves. One is cut into fourths.").
  - Test hint `PartitioningShapesTest.tsx:200`; Unit 1 "This rectangle is turned." (`DefiningAttributes.tsx:100`).
- These are short and the picture shows the cut, so they're Minor, but grade-1.md lists passive as "not yet".
- **Rewrite:**
  - "This circle has equal parts. How many parts?"
  - "This circle has 2 parts. Are they halves? Yes or no?"
  - "Two squares, the same size. One has halves. One has fourths."
  - Practice: "This square has 2 parts."
- (*Is turned* can stay; it reads as a describing word.)

**E1-24 · Minor · Retry reasons written as questions (KCheck, all units)**
- **Where:**
  - U3 Q2 why `:85` "Not yet. Are the 2 parts the same size?"; twin `:100` "Look again. Are the 2 parts the
    same size?"; Q4 why `:158` "4 is more parts. Are the parts bigger or smaller?" (also ungrammatical).
  - U1 Q2 `:143` "Not yet. Is every side straight?"; Q3 `:179-180` "Check each one. 3 straight sides? Closed?",
    "Look again. Is every one closed? Is every side straight?"
  - U2 Q2 `:162` "Look at the top part. Is it straight?"; Q3 follow-up `:189` "Look at the outside. Is it
    the same size and shape?"
- **Breaks:** checklist §3 Retry reasons (from MK3; K–1 KCheck: a question here sounds like a second question
  right before the retry question / twin).
- **Rewrite:**
  - "Not yet. Look at the size of each part."
  - "Look again. Look at how big each part is."
  - "This pizza has more parts. Look at how big each part is."
  - "Not yet. Look at each side."
  - U1 Q3 nudge and why 4: "Check each one. Count the straight sides. Look for a gap."
  - "Look at the top part. It is round."
  - "Look at the outside. It is the same."

**E1-25 · Minor · "Not the same size" when only some parts differ; "biggest / smallest" when they're equal**
- **Where:**
  - 4-part unequal circles use fractions `[a, b, a, …]`, so two parts match (`PartitioningShapes.tsx:338`,
    `PartitioningShapesTest.tsx:132, :216`), yet the text says "They are not the same size." / "One part is
    bigger." (`:357-358, :369`).
  - The Explore line `:278` says the same at the "Not the same" setting.
  - The same-size hint `:356` "Look at the biggest part. Look at the smallest part." is loaded when the parts
    are equal (1 in 3), and uses superlatives for 2 parts.
- **Breaks:** checklist §3 Text vs. picture and Loaded questions (hints too, MK4).
- **Rewrite:**
  - "They are not all the same size."
  - Hint: "Look at how big each part is."
  - showMe (unequal): "Some parts are bigger. They are not all the same size."

**E1-26 · Minor · *a whole* is a wrong choice nobody taught**
- **Where:** Practice `:324` (["a half", "a whole"] / ["a fourth", "a whole"]); Test Q2 `PartitioningShapesTest.tsx:50`, Q5 `:115`.
- Also "Each part is…?" / "Each one is…?" (Practice `:319`; U2 Practice `ComposingShapes.tsx:447`;
  Tests `PartitioningShapesTest.tsx:45, :110`, `ComposingShapesTest.tsx:59`) — the voice says "Each part
  is?" (the choices are then read, so this is Minor here).
- **Breaks:** checklist §3 Untaught words (*whole* is also a homophone of *hole*, traps §2).
- **Rewrite:** prompt "Is each part a half or a fourth?" with the two choices only. Or teach *whole* (see E1-31) and keep it.

**E1-27 · Minor · *uneven* on the Explore slider**
- **Where:** `:267` Stepper label "How uneven" (10–40).
- *Uneven* hides *even*, a 2nd-grade math word (traps §1), and isn't taught. The number shown means nothing to a 1st grader.
- **Rewrite:** "Move the cut" (and, out of lane, hide the number).

**E1-28 · Minor · Small Unit 3 caption and line wording**
- Caption `MovingPictures.tsx:93` "Cut it. This cut is not in the middle." uses *cut* as a verb and a noun
  in one breath. → "Cut it. Not in the middle." (5 words; the pair's left says "Cut it down the middle.").
- Right example, steps 4–5 (`:103, :107`): "They do not match. Not the same size." then "Not the same size.
  Not halves." says "not the same size" twice in a row. → step 4 "They do not match." / step 5 "Not the same
  size. They are not halves." (also E1-33).
- Carousel line `:208` "Two same squares. Halves and fourths. …" is ungrammatical. → "Two squares, the same
  size. Halves and fourths. A fourth is smaller than a half. More parts make smaller parts."
- Test Q8 `:181` and Q9 `:199` "Same size shapes." → "Two shapes, the same size."

**E1-29 · Major · Test Q7 says the answer; Q9 is a "why" rule question with no picture**
- **Where:**
  - Q7 `PartitioningShapesTest.tsx:160` "Two squares. Each one has 4 equal parts. Are both fourths?" (answer
    "Yes. Both have 4 equal parts."). Wrong choice "No. Only one is fourths." (singular verb with *fourths*).
    Also in the Module Test.
  - Q9 `:199` "Same size shapes. Why is a fourth smaller than a half?" has `visual: null`. The prompt also
    states Q8's answer, and its wrong choice "4 is more than 2. So a fourth is bigger." contradicts the prompt,
    so reading alone rules it out.
- **Breaks:** checklist §3 Giveaways; grade-1.md Grammar (rule questions; "ask about one new example").
- **Rewrite:**
  - Q7: "Two squares. Each one has 4 parts. Are both cut into fourths?" Choices "Yes. Both have 4 equal parts."
    / "No. Only one has fourths."
  - Q9 (Needs the user's decision): give it Q8's picture pair and ask "The fourths pizza has more parts. Are
    its parts bigger or smaller?" (Smaller / Bigger / The same). Or drop "why" items from the 1st-grade Test.

**E1-30 · Polish · Test Q10 "Which is true?" with fragment choices**
- **Where:** `:220-225` "This shape has 4 parts. Which is true?" with choices "Not fourths. The parts are not the same size." / "Fourths. There are 4 parts." / "Halves."
- **Rewrite:** "This shape has 4 parts. Are they fourths?" Choices "No. They are not all the same size." /
  "Yes. There are 4 parts." / "They are halves."

**E1-31 · Minor · Needs the user's decision · *half of / fourth of / whole* (the standard's own phrases)**
- 1.G.3 asks students to "use the phrases *half of, fourth of*" and to "describe the whole as two of, or
  four of the shares". The lab says *halves, fourths, a half, a fourth*, never *half of / fourth of*, and
  *whole* only as an untaught distractor (E1-26). The singular "a half" is also never tied to "halves" in
  Explore: the first "a half" is in "Put a fourth on a half." The CFU then asks "Is each part a half…?"
- **Suggested captions:**
  - Left step 5: "2 equal parts. Each part is half of the square." (9 words).
  - Tab step 4: "4 equal parts. Each part is a fourth of the square." (10 words).
  - Optional: "2 halves make the whole square." (6 words).
  - Then *whole* is taught and E1-26 can keep "a whole".

### All units / shell

**E1-32 · Minor · Color words that don't match the fills**
- **Where:**
  - "Make it red." (`MovingPictures.tsx:290`): the fill is `#f6c8c8`, a pale pink.
  - U1 CFU Q4 (`DefiningAttributes.tsx:190-196`): "it is red" / "It is red" under the same pink triangle.
  - "Put the **orange** part on the **blue** part." (`MovingPictures.tsx:100`): the parts use the *soft* fills
    (`--qa-soft #d9e9fb`, `--qb-soft #fbe3d4`), a very pale blue and a pale peach. The word "orange" is
    colored, but the part isn't clearly orange.
- **Breaks:** builder "Color words in a story name the colors on screen" (user requirement).
- **Rewrite:**
  - Either fill the triangle with the lab's red `#d64545` (SHAPE_COLORS[0]), or say "Make it pink." / "it is pink".
  - For U1 Q4, better to avoid naming the color: "What makes it a triangle? Its 3 straight sides, its color,
    or its size?" with options "3 straight sides" / "Its color" / "Its size".
  - For the parts, use the full `--qa` / `--qb` at about 50% for the two parts, or say "Put one part on the
    other." (with the color tones kept on "part").

**E1-33 · Polish · Judgment on the short captions "Still a triangle." and "Not halves."**
- Both read fine by ear as the end of a pair (left "Halves." / right "Not halves."; "Still a triangle." /
  "Not a triangle."). For English learners a subject helps, and the CFU and MK4 use full sentences ("It is
  still a {shape}!").
- **Rewrite (last caption only):** "It is still a triangle." · "They are not halves." Keep "Not halves" and
  "Still a triangle" as the tab labels.

**E1-34 · Minor · The vocabulary list is out of format and missing words**
- **Where:** `_planning/Grade-1/ShapesAndFractionsIntroLab/vocabulary.md` (one flat table).
- It's missing the header (level, standards, "assumes known from: MK4, MK1"), the `## Unit N: Title`
  sections the All Levels board reads, `## Shell / all units`, `## Words this lab avoids on purpose` (*quarter,
  piece, Quick Check, compose, true/false*) and `## Findings`.
- Words used but not listed: *half circle, quarter circle* (E1-03), *square corners* (E1-09), *slice*
  (E1-20), *a whole* (E1-26), *tower, solid* (from MK4), *Sam / Mia / Ana*. Also "Check for Understanding"
  is a button name, not a taught word.
- **Breaks:** builder → Vocabulary list format.
- **Rewrite:** regenerate in MK4's format (see `Grade-K/ShapesLab/vocabulary.md`) after this round's fixes.

### Judgment calls asked for (summary)

| Question | Judgment |
|---|---|
| *part* vs *piece* | Keep **part** everywhere in MG4 (fits 1.G.3's "equal shares" talk, and MG4 uses it for both made shapes and cut shapes). Remove *slice* (E1-20). MK4's *piece* for building blocks is a different lab; no clash on screen. Add *piece* to "Words this lab avoids". |
| Dropping *quarter* | Agree for Unit 3: one fraction word (*fourth*). *Quarter* is also a coin (2nd grade) and *quarter past* (time). But then Unit 2's *quarter circle* must go or be taught (E1-03). |
| *halves / fourths / half of / fourth of* | *halves / fourths* + *a half / a fourth* are right and well taught. Add *half of / fourth of the square* once each in a caption (the standard's phrases) and tie "halves" to "a half" (E1-31). |
| *closed* | Keep. It's taught in MK4 ("Closed means no gap.") and shown here with the opening corner. Optional Polish: "One corner opens. There is a gap." to reuse MK4's word. |
| "Still a triangle." | Fine; prefer "It is still a triangle." for the last caption (E1-33). The problem is *still* inside a Yes/No question (E1-08). |
| "Not halves." | Fine as a pair-mirror caption and tab label; prefer "They are not halves." as the spoken last line (E1-33). |
| "More parts. Smaller parts." | Change to "More parts make smaller parts." everywhere (E1-21). |
| "Check for Understanding" button | Keep. It's the shared name the builder requires in every lab, it shows only after the check is passed (the gate itself says "Show what you know!"), and the footer calls it "the Check". *Understanding* is hard to read, but nothing depends on reading it. No change. |
| Unit titles | "What Makes a Shape", "Build Shapes", "Halves and Fourths" don't give an answer away (U3's title names both follow-up choices, so it doesn't favor one) and use taught words. OK. Note: MK4 Unit 4 is also "Build Shapes" (Polish; fine for a child). |

**E1-35 · Polish · Shell lines**
- `:456` "Click again to clear all stars": iPad → "Tap again to clear all stars" (MK4's wording).
- Hero `:88` "What makes a shape. Build new shapes. Cut shapes into equal parts." The first line is a
  fragment read with falling tone. → "Learn what makes a shape. Build new shapes. Cut shapes into equal parts."
- Lab name "Shapes and Fractions" (`:87`, `:421`): *fraction* is a 3rd-grade word, but it's the lab's name
  and the hero h1 isn't read aloud. No change.

**E1-36 · Polish · "Yes!" as praise after the right answer "No"**
- U3 Q2 `:87` "Yes! Not the same size. Not halves."; U1 Q2 `:145` "Yes! One side is not straight. Not a triangle."
- A child who tapped **No** hears "Yes!… Not…". → "Right! They are not halves." / "Right! One side is not straight."

**Tally (36 IDs):**
- **Blocker:** E1-01.
- **Major:** E1-02, 03, 04, 08, 09, 10, 11, 12, 13, 19, 29.
- **Minor:** E1-05, 06, 14, 15, 16, 17, 18, 20, 21, 22, 23, 24, 25, 26, 27, 28, 31, 32, 34.
- **Polish:** E1-07, 30, 33, 35, 36.

---

## 4. What's working well
- **Captions are short and plain.** No caption is over 7 words. One idea per step, present tense, and a
  picture moving with every line. Asking "Count the sides." and then counting "1." "2." "3." with only the
  newest number spoken works well by ear.
- **The side-by-side pairs are true mirrors** ("A square." / "A square."; "They match." / "They do not
  match."), so the contrast carries the idea with almost no new English.
- **Equal is tied to match:** "They match. 2 equal parts." is a good way to bring in *equal*.
- **Word problems are 1-step and grade-1 safe** (Sam / Mia claims, "Which solid is on top?"), with names
  that are easy to decode and pronouns that match.
- **Practice and Test read their choices aloud.** Generated text is grammatical at every value (no
  singular/plural, a/an or helper-verb slips; checked by template, since n is only 2 or 4 and shape names
  start with consonants).
- No *quarter* or *piece* in Unit 3, no *compose / decompose / attribute*, and no true/false labels.

## 5. Out of my lane (for the curriculum checker)
- U2 Practice "2 different shapes" step 2 "Are the 2 shapes the same?" is **always No** (`ComposingShapes.tsx:480-485`).
- Several Test answers never change: U1 Q5 and Q10 (Yes), U2 Q6 (Yes), Q7 (No), U3 Q7 (Yes).
- U2 sandbox uses HTML drag-and-drop (`draggable` / `onDrop`), which doesn't fire for touch on iPad Safari.
- U3 SmallerPlayer draws the left square as two halves before "Cut this one into 2" (`MovingPictures.tsx:174-176`).
- U3 colors change meaning: blue / orange are the two parts of one cut in the pair, but halves / fourths in the tab.
- U1 "Turn" stepper shows 0–345 (degrees). U3 "How uneven" shows 10–40.
- U2 Test Q10 rectangle-from-2-squares: the long sides are each made of 2 square sides, so a child may
  count 6 "outside sides" (answer 4). Explore never counts the outside of the squares example.

## 6. Guideline gaps (proposed; not edited)
- **checklist.md §3 Voice row**, add: "This includes KCheck `then` follow-up steps: their buttons are not
  spoken either, so the step's prompt names its choices ('Is each part a half or a fourth?') (from MG4,
  2026-12-02; K–1)."
- **math-language-traps.md §8**, add: "No ellipsis questions ('Each part is a…?'). The voice drops the '…'
  and says 'Each part is a?'. Ask a full question that names the choices (from MG4, 2026-12-02; all grades)."
- **checklist.md §3 Giveaways**, add: "'Is it **still** a ___?' gives the answer as much as naming it does:
  *still* tells the child it was and is. Ask 'Is it a ___ or a new shape?' (from MG4, 2026-12-02; all grades)."
- **grade-1.md → Watch for**, add: "**'Square corner'** puts a shape name inside a corner word ('a rectangle
  has 4 square corners'). Teach it with a picture or leave it out (from MG4, 2026-12-02; grades 1–2)."

## 7. What I could not check
- Real iPad speech, especially how "a…?" and "half-circle" (hyphen) are said, and whether the pair's two
  voices take turns as designed.
- Real students.
- Generators were read by template, not run. The build report's 20,000-draw run covers answer variety;
  every template has only n = 2 or 4 and consonant-initial shape names, so the plural and a/an checks are
  complete by reading.
