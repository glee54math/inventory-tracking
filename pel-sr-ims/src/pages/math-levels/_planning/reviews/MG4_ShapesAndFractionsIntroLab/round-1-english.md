# MG4 Shapes and Fractions Intro — English check, round 1 (full lab, 2026-12-03)

- **Reviewer:** math-lab-english-checker (Claude). I only read the code. I changed none of it.
- **Lab:** MG4 Shapes and Fractions Intro (`MG4/MG4_ShapesAndFractionsIntroLab.tsx` + `MG4/ShapesAndFractionsIntroLab/`).
  - I also read the shared pieces that have student text: `shared/anim/ShapePlayers.tsx`, `shared/anim/ComposeShapes.tsx`, `shared/components/KCheck.tsx`, `shared/anim/watchFirst.tsx` and `MK4/ShapesLab/diagrams/StickBuilder.tsx`.
- **Grade assessed:** 1st grade (1.G.1–1.G.3).
  - Audience: K/1st graders seeing this for the first time, plus 2nd graders who are behind. They work alone on an iPad, most can't read yet, and the voice carries the lab.
  - Text a child might read alone was checked against **grade-K.md**. Limits: 10 words spoken, 8 words read alone.
- **Earlier history (context only):** the 3-round animation and Check review (`anim-round-1..3-*.md`, `anim-summary.md`). I kept to the decisions made there and didn't reopen them: "part", "We also say 4 quarters.", positive right claims for Sam, "outside sides", pizza, "4 sides, all the same", the 3-sentence build prompt, and the 4-part circle never named.
- **Scripted pass:** `node scripts/english-check.cjs --grade 1 <shell> <lab folder> --all`.
  - It found 470 strings and flagged 35.
  - Strings over the length limit:
    - task 0 of 166
    - after-answer 0 of 83
    - other 0 of 195
    - screen 1 of 26: the shell's hero and path text, read as one string. That is a false alarm.
  - Other flags, all judged OK:
    - *whole* ×14: taught with the whole shape ringed, so the context is clear.
    - *is turned* / *is closed* ×13: describing a state the child can see, not passive voice. This was judged in the anim rounds.
    - "1 points" / "1 are" ×6: false alarms, because n is always 2 or more.
    - "A N on a N" ×1: real values read "A cone on a cube."
- **Real values:** I bundled the three units with esbuild (scratchpad `mg4e1/sim.tsx`). I printed every Practice and Test sentence from 3,000 runs of each generator: 606 different lines, all read. I also ran 20,000 sittings of Unit 1 Test Q7 to count E1-01.

---

## 1. Verdict

**Not ready: 1 Blocker and 2 Majors.**
- **The Blocker (E1-01):** Unit 1 Test Q7 asks "Which one is a square?" (or circle, or the 2-long-2-short shape) when no shape of that kind is on screen. The right button is an open or bent triangle. This happens in **12% of Q7s** (20,000 runs), and Q7 is also in the Module Test.
- **The Majors:**
  - E1-02: the Unit 1 Check teaches "3 straight sides make a triangle." Practice then marks an open 3-sided shape as not a triangle.
  - E1-03: the Unit 1 Sort "Show me" asks a non-reader to read the words under each shape.

Everything else is short, uses taught words, and reads well aloud. Sentence length is the best of any MG lab so far (0% over).

**Counts: Blocker 1 · Major 2 · Minor 12 · Polish 9 (24).**

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell (home, tabs, practice bar) | Strong (0 over) | Strong | OK ("Module Test", "Problem type" are shared labels) | n/a | Strong | Strong |
| U1 Explore + Check | Strong (0 over) | Strong | OK (Check Q4's rule leaves out "closed": E1-02) | n/a | Strong | OK (Turn stepper shows 0–345: E1-08) |
| U1 Practice | Strong (0 over) | OK ("Turned, it is still…": E1-06) | OK (*edge*: E1-07) | n/a | OK (letters A–E: E1-09) | Weak (Sort Show me needs reading: E1-03) |
| U1 Test | Strong (0 over) | OK (Q2 "Which ones", Q4 "can change one thing… Which one?": E1-04, E1-05) | OK ("Its turn": E1-04) | n/a | OK | **Weak (Q7 names a shape that isn't there: E1-01)** |
| U2 Explore + Check | Strong (0 over) | Strong | Strong | n/a | Strong | OK (5 Watch examples + 2 sandboxes; already noted in anim round 3) |
| U2 Practice | Strong (0 over) | OK ("No." + a sentence that sounds like yes: E1-11) | OK (*piece* / *part* in one problem: E1-10) | n/a | Strong | Strong |
| U2 Test | Strong (0 over) | OK (Q7 "This one": E1-12) | Strong | n/a | Strong | Strong |
| U3 Explore + Check | Strong (0 over) | OK ("not all the same size" for 2 parts: E1-13) | Strong | n/a | Strong | OK (10-step "More parts" tab) |
| U3 Practice | Strong (0 over) | OK | Strong | n/a | Strong | OK ("the whole shape" with 2 shapes on screen: E1-14) |
| U3 Test | Strong (0 over) | OK (Q7 "cut into": E1-15) | Strong | n/a | Strong | OK |
| Module Test | Strong | OK | Strong | n/a | OK | **Weak (pulls in Unit 1 Q7: E1-01)** |

No word problems (stories with an operation) in this lab, so that column is n/a. Settings (Sam, Mia, Ana, a house, a tower, pizzas) are all familiar.

---

## 3. All findings

### Unit 1 — What Makes a Shape

**E1-01 · Blocker · Test Q7 asks for a shape that is not on screen (12% of Q7s; Module Test too)**
- **Where:**
  - `units/DefiningAttributesTest.tsx:251` (`firstKind = tri && !twoOdd ? nearMiss : otherKind`)
  - `:281-299` (`sortOddOneOutQuestion`: prompt, answer and explain all use `s.otherKind` and `s.otherAt`)
  - Used in the Unit 1 Test (`:427`) and the Module Test (`units/ModuleTest.tsx:30`).
- **What happens:**
  - The round-3 change to `sortPieces` (C3-52) puts an **open or bent triangle** at `otherAt` when the target is triangles and there is only one odd shape.
  - Q7 still asks for `otherKind` there:
    - Prompt: "Which one is a square?" (or circle, or "Which one has 2 long sides and 2 short sides?")
    - Shown: 4 triangles + 1 open triangle. No square at all.
    - "Right" answer: the letter of the open triangle.
    - Explain: "Shape D is a square." This is false.
  - Real run: `Which one is a circle? answer D, explain "Shape D is a circle."` with no circle drawn. **12.4% of 20,000 Q7s.**
  - A child who knows the shapes can't get this right except by luck. The explain line then teaches that an open triangle is a square or circle.
- **Breaks:** checklist §3 "Text vs. picture" and "Counting what's on screen"; agent Blocker definition (the wording makes a correct-math student get it wrong).
- **Rewrite:** make the question name what is really there.
  - In `sortOddOneOutQuestion`, when the target is triangles and there is one odd shape, ask about the open or bent one by what it lacks. This uses the same positive form as the rest of the Test:
    - open: **"Which one has a gap?"** Explain: "Shape D has a gap. It is not closed."
    - bent: **"Which one has a bent side?"** Explain: "Shape D has a bent side."
  - Or have `sortPieces` return the real kind at `otherAt`, and build Q7's prompt from that.
  - Either way, add a check to the reviewers' sim: the kind named in the prompt is drawn at the answer's letter.

**E1-02 · Major · The Check teaches "3 straight sides make a triangle"; Practice then says an open 3-sided shape is not one**
- **Where:**
  - CFU Q4 `units/DefiningAttributes.tsx:207` (prompt), `:211` (button "3 straight sides"), `:217` (show: "Color and size do not matter. 3 straight sides make a triangle."), `:218` (praise "Yes! 3 straight sides make a triangle.")
  - Test Q1 `units/DefiningAttributesTest.tsx:20` (`SHORT_ATTRIBUTE.triangle` = "It has 3 straight sides.", the answer button and explain for "What makes it a triangle?")
- **The problem:**
  - The last thing the Check says is a rule: 3 straight sides **make** a triangle.
  - Two minutes later, Practice "Is that right?" shows an open shape (`:463`): Sam says "This is a triangle. It has 3 sides."
    - The shape has 3 straight sides, so a child who follows the Check's rule taps **Yes**.
    - The lab marks it wrong: "It has a gap. It is not closed."
  - The same open shape is in Test Q3 and the Q6 sort.
  - The lab's own key idea says both parts ("A triangle has 3 straight sides. It is closed."). The Check and Test Q1 drop the second part.
- **Breaks:** checklist §3 "Text vs. picture" / false statements; builder rule that help and praise must be true at every value.
- **Rewrite** (keep the 3 buttons; "closed" is already taught in the Watch tab):
  - CFU Q4 prompt: "What makes it a triangle: 3 straight sides, its color, or its size?" No change.
  - Show: **"Color and size do not matter. 3 straight sides, closed. That makes a triangle."**
  - Praise: **"Yes! 3 straight sides, closed. It is a triangle."**
  - Test Q1 triangle answer and explain: **"3 straight sides. It is closed."** This is a bit longer than the two wrong buttons; if the curriculum checker objects, "It has 3 straight sides, closed." works too.

**E1-03 · Major · Sort "Show me" asks a non-reader to read the words under each shape**
- **Where:** `units/DefiningAttributes.tsx:562` (Sort, step 1 Show me), with the labels from `SIDE_LABEL` and `labelOf` (`:23-31`, `:348`).
- **The text:**
  - Spoken: "Look at the words under each shape. Squares have 4 sides, all the same."
  - On screen under the 5 shapes: "4 same sides", "2 long, 2 short", "3 sides", "no sides", "not closed", "a bent side".
- **The problem:**
  - Show me is the last help rung. In the K–1 band it must work by picture and voice. These labels are never spoken.
  - The square-or-rectangle sort hinges on telling "4 same sides" from "2 long, 2 short" in print. A child who could do that would not need Show me.
- **Breaks:** grade-K.md "What they can read" (assume no independent reading); builder Audience (K–1: "Almost all visual and spoken… the help steers them back to the picture").
- **Rewrite:** say the fact and count the shapes aloud. Show me is allowed to show the answer.
  - **"Squares have 4 sides, all the same. Count the squares: A, C, D. 3 squares."** Build the letters from the target slots, and ring each one as it is said if the picture can.
  - Keep the labels as a picture aid, but don't tell the child to read them.

**E1-04 · Minor · Test Q4: "This square can change one thing… Which one?" and "Its turn"**
- **Where:** `units/DefiningAttributesTest.tsx:161` (choices "Its color" / "Its size" / "Its turn" vs "Its sides" / "Its corners"), `:172` (prompt), `:174` (explain "Its turn can change.").
- **The problems:**
  - "This square can change one thing. It stays a square. Which one?" says only one thing can change, but the lab has just taught that three can. "Which one?" also points back two sentences.
  - "Its turn" means whose go it is in a game ("It's my turn!"), and it sounds just like that by ear. The lab says *turn* as a verb ("Turn it", "It is turned") everywhere else.
- **Breaks:** traps §1 (an everyday word with a different math meaning), §6.6 (a pronoun pointing back two sentences); grade-1.md Grammar.
- **Rewrite:**
  - Prompt: **"What can change? It is still a square."** That is 4 + 5 words, with the question first.
  - Choices: **"The color" / "The size" / "How it is turned"**, against **"The sides" / "The corners"**.
  - Explain: **"The color can change. The sides stay the same. It is still a square."** For the turn case: "It can be turned. The sides stay the same…"

**E1-05 · Minor · Test Q2 "Which ones are triangles?" when the answer can be one shape**
- **Where:** `units/DefiningAttributesTest.tsx:101` (choices `:105-106`: "Both" / "Only the small one" / "Only the big one").
- **The problem:** "Which ones" is plural, so it tells the child the answer is more than one. In half the questions the answer is "Only the small one."
- **Breaks:** checklist §3 "Loaded questions".
- **Rewrite:** **"Look at both shapes. Find the triangles."**, with choices **"Both are triangles"** / **"Only the small one"** / **"Only the big one"**.

**E1-06 · Minor · "Turned, it is still a triangle." (a phrase before the subject)**
- **Where:** `units/DefiningAttributes.tsx:470` (Sam's right claim: explain, Show me and wrap-up) and `units/DefiningAttributesTest.tsx:128`.
- **Breaks:** grade-1.md Grammar ("Not yet": anything before the subject; a 1st grader hears "Turned" as an order).
- **Rewrite:** **"It has 3 straight sides. It is turned. It is still a triangle."**

**E1-07 · Minor · Hint uses "edge", which MK4 dropped on purpose**
- **Where:** `units/DefiningAttributes.tsx:423` and `:504` (circle hint "Look at the edge. Is any part straight?").
- **The problem:** MK4's vocabulary list puts *edge* under "avoided". The lab's own list doesn't have it.
- **Breaks:** checklist §3 "Untaught words".
- **Rewrite:** **"Go all the way around. Is any part straight?"**

**E1-08 · Minor · Explore steppers show numbers that mean nothing to a 1st grader (Turn 0–345, Move the cut 10–40)**
- **Where:** `units/DefiningAttributes.tsx:300` (Stepper "Turn", 0–345 by 15) and `units/PartitioningShapes.tsx:288` (Stepper "Move the cut", 10–40). Each value is shown, and "Read all" speaks it.
- **The problem:**
  - "Turn 345" is a 3-digit number past 1st-grade counting (1.NBT.1 goes to 120), and it is a degree measure the child can't use.
  - "Move the cut 30" is a hidden percent.
  - The voice reads both aloud as if they mattered.
- **Breaks:** grade-1.md Math words ("Not yet" / general rule); checklist §5 (screen load).
- **Rewrite (needs a small control change):**
  - Show a plain step count (Turn 0–23, or 1–8 at 45° steps), or replace the stepper with a **"Turn it"** button.
  - For the cut, use **"Move the cut"** with ◀ ▶ buttons and no number.
  - If the numbers stay, mark the `<output>` `data-tts-skip`.

**E1-09 · Minor · The letters A–E may be read as the word "a" (unchecked on iPad)**
- **Where:** `units/DefiningAttributes.tsx:545` ("Look at shapes A to E."), `:572`, `:578` ("Shape A is a circle."); `units/DefiningAttributesTest.tsx:294`, `:348`; the letter buttons.
- **The problem:**
  - `mathSpeech.ts` has no rule for a lone capital letter. Many voices say "Shape A is…" as "Shape uh is…".
  - A non-reader who hears "Shape uh" can't match it to the letter under the picture.
- **Breaks:** traps §8 (text the voice must say).
- **Rewrite:** give letter labels and lines a spoken form: `data-tts-say` "Shape ay", or a `mathSpeech` rule (a lone capital A–E after "Shape" or on a button → its letter name). Check it on an iPad.

**E1-16 · Polish · Test Q9 "Mia wants 2 long sides and 2 short sides."**
- **Where:** `units/DefiningAttributesTest.tsx:374`.
- **The problem:** she wants a shape, not sides.
- **Rewrite:** **"Mia wants a shape with 2 long sides and 2 short sides. She draws this. What is wrong?"** That is 10 + 3 + 3 words. Do the same for "…a shape with 4 sides, all the same."

### Unit 2 — Build Shapes

**E1-10 · Minor · "Same pieces" / "Mixed pieces" titles over stories that say "parts"**
- **Where:** `units/ComposingShapes.tsx:417` and `:459` (title "Same pieces"), `:494` ("Mixed pieces"), `:656-657` (Practice type labels).
- **The problem:**
  - The title says *pieces*. The story and question say *parts*: "Its parts are all the same shape. What shape are the parts?"
  - The lab's vocabulary list says MG4 uses *part*, and *piece* is MK4's word. Two words for one idea in one problem.
- **Breaks:** english-learners.md (one word per idea); vocabulary.md "Words this lab avoids".
- **Rewrite:** titles and labels **"Same parts"** and **"Different parts"**. "Different" also avoids *mixed*, which already names the shell's "Mixed" practice mode on the same bar.

**E1-11 · Minor · "Can these 2 shapes make it?" — "No." followed by a sentence that sounds like yes**
- **Where:**
  - Practice `units/ComposingShapes.tsx:569` (Show me) and `:570` (explain)
  - Test Q5 `units/ComposingShapesTest.tsx:160`
  - Test Q4 explain `:120` ("No. A square and a triangle.")
- **Real lines:**
  - "No. 2 squares make the rectangle." The loose pieces were a square and a circle, so the child hears "No" and then "squares make the rectangle."
  - The Show me in the No case is "2 squares make the rectangle." with no "No" at all.
  - "No. 2 rectangles make the square." The loose pieces were a rectangle and a triangle.
- **Breaks:** grade-1.md Feedback (a few words, one idea); checklist §3 "Switches" (say which part you mean).
- **Rewrite:** name the shapes on screen first, then the pair that works:
  - **"No. These 2 do not fit. 2 squares make the rectangle."**
  - Show me in the No case: **"These 2 do not fit. 2 squares make the rectangle."**
  - The Yes case stays as it is.
  - Test Q4 No: **"No. A square and a triangle. They are not the same."**
- The Test Q5 hint, "Can they fill it with no gaps?", repeats the yes/no question as a hint. A statement is better: **"Put them on the shape. Look for gaps."**

**E1-12 · Minor · Test Q7 "This one is turned." Which one?**
- **Where:** `units/ComposingShapesTest.tsx:220`.
- **The problem:** there are two pictures and nothing points at the turned one. A listener can't tell what "this one" means.
- **Rewrite:** **"Look at both. One is turned. Are they the same shape?"** Explain (Yes): "Yes. It is only turned. It is the same shape." No change.

**E1-17 · Polish · "two" and "2" mixed in one problem**
- **Where:**
  - `units/ComposingShapes.tsx:496` ("2 shapes make it.") then `:510` ("Which two shapes make this house?")
  - Test `units/ComposingShapesTest.tsx:51` and `:96` ("Which two shapes") vs `:271` ("Which 2 solids")
  - CFU Q2 `:95`
- **Rewrite:** use the numeral in every one: **"Which 2 shapes make this house?"** (The voice says it the same way; the eye sees one form.)

**E1-18 · Polish · CFU Q3 retry reason "Each square part has 2 triangles."**
- **Where:** `units/ComposingShapes.tsx:119`.
- **The problem:** "square part" is a noun phrase, and the picture has no squares drawn.
- **Rewrite:** **"Count again. There are more than 2."** This is the same form as Unit 3's retry reasons.

### Unit 3 — Halves and Fourths

**E1-13 · Minor · "not all the same size" and "Some parts are bigger" said about 2 parts**
- **Where:**
  - Explore caption `units/PartitioningShapes.tsx:299` (2 unequal parts: "2 parts. They are not all the same size. They are not halves.")
  - Practice Show me `:390` ("Some parts are bigger. They are not all the same size.")
  - Practice wrap-up `:398`
- **The problem:** with 2 parts, "all" and "some parts" don't fit. Only one part is bigger. The CFU already says it right: "One part is bigger. They are not the same size."
- **Breaks:** grade-1.md Grammar; checklist §3 "Number of items named".
- **Rewrite:** switch on the count.
  - 2 parts: **"One part is bigger. They are not the same size."**
  - 4 parts: keep "Some parts are bigger. They are not all the same size."

**E1-14 · Minor · "Count the parts of the whole shape" with 2 shapes on screen**
- **Where:**
  - Practice compare hint `units/PartitioningShapes.tsx:456`
  - Test Q9 hints `units/PartitioningShapesTest.tsx:248`: "Count the parts of the whole square." and "A fourth is smaller than a half. Count the fourths on one half."
- **The problem:**
  - The halves square and the fourths square are side by side. "The whole shape" doesn't say which one.
  - "Count the fourths on one half" asks the child to imagine the fourths moved onto the other square.
- **Rewrite:**
  - Halves: **"Look at the shape with halves. Count its parts."**
  - Fourths: **"Look at the shape with fourths. Count its parts."**
  - Cover (Test): **"Look at the fourths. How many fill one half of that square?"** If that is too close to a giveaway for a Test, use the Practice hint: "Put a fourth on the half. Then put one more fourth on it."

**E1-15 · Minor · Test Q7 "Are both cut into fourths?" (passive, against E1-23)**
- **Where:** `units/PartitioningShapesTest.tsx:197`.
- **The problem:** the anim review (E1-23) changed "is cut into" to "has" for this lab. This prompt still uses the passive.
- **Rewrite:** **"Two squares. Each one has 4 parts. Do both have fourths?"**

**E1-19 · Polish · "Put on one more fourth" and "put another fourth on it"**
- **Where:** `diagrams/MovingPictures.tsx:200` (caption) and `units/PartitioningShapes.tsx:456` (hint).
- **The problem:**
  - *Put on* is a phrasal verb ("put on a coat").
  - "on it" could mean on the half or on the first fourth.
- **Rewrite:**
  - Caption: **"Put one more fourth on the half. 2 fourths cover the half."**
  - Hint: **"Put a fourth on the half. Put one more fourth on the half."**

**E1-20 · Polish · "No. Halves are the same size. These are not."**
- **Where:** `units/PartitioningShapes.tsx:391`.
- **The problem:** "These are not" leaves out the words it means.
- **Rewrite:** **"No. These parts are not the same size."**

**E1-21 · Polish · A "Look here" line ends in a question**
- **Where:** `units/PartitioningShapes.tsx:50` (`LOOK.match.say`: "Look here. Put one part on the other. Do they match?").
- **The problem:** this plays right before a retry, like the retry reasons that were changed to statements (E1-24 of the anim round).
- **Rewrite:** **"Look here. Put one part on the other. See if they match."** Shorter: "Look here. Put one part on the other."

**E1-22 · Polish · "Two pizzas" over two plain circles**
- **Where:** CFU Q4 `units/PartitioningShapes.tsx:159` and `:178-179`. The picture is `ShapePartition shape="circle"`, with no crust or toppings.
- **The problem:** a K–1 child trusts the picture (builder: color and story words name what is on screen). It is a small step, and pizza was accepted as a setting.
- **Rewrite:** either draw a thin crust ring on these two circles, or say **"Two circles, the same size."**, as Practice does.

**E1-23 · Polish · "Pull the parts apart." colors *parts* blue, but the parts are blue and orange**
- **Where:** `diagrams/MovingPictures.tsx:102`.
- **Breaks:** memory "Color match": part words match the picture's colors.
- **Rewrite:** "Pull the 2 parts apart." in plain ink, or color the word in both tones. The next line already does this ("Put one **part** on the other **part**.").

### Vocabulary list

**E1-24 · Polish · `vocabulary.md` is a little behind**
- **Where:** `_planning/Grade-1/ShapesAndFractionsIntroLab/vocabulary.md`.
- **What's out of date:**
  - *pizza* is listed as taught in Practice, but CFU Q4 uses it first (`PartitioningShapes.tsx:159`).
  - *edge* is used in a hint (E1-07) but isn't listed as used or avoided.
  - The letter labels A–E (Sort, Test Q7, Q8) aren't listed.
  - *Its turn* (E1-04) isn't listed.
- **Rewrite:** the fixer updates the list with these fixes. Add *edge* to "Words this lab avoids" (used instead: "go all the way around").

---

## 4. What's working well

- **Length:** 0% of task, feedback and screen sentences are over 10 words. The median longest sentence is 5 words. The voice never has to carry a long sentence.
- **One form per idea** holds almost everywhere: "4 sides, all the same", "2 long sides and 2 short sides", "outside sides", "More parts make smaller parts.", "We also say 4 quarters."
- **No giveaways:** titles name no answers. The Yes/No buttons in Unit 3 use the same two labels in both cases. Right claims never hide a "not".
- **Plurals and articles** are right for every generated value (checked across 606 real lines): "a cube", "2 half circles", "3 solids".
- **Moving-picture captions** are 1–6 words, each said as the picture changes, and the counts end on the answer ("1. 2. 3. 3 straight sides.").
- **Check questions** say their choices aloud, and the retry reasons are statements.

## 5. Out of my lane (for the curriculum checker)

- E1-01 is also a generator bug. `sortPieces` and `sortOddOneOutQuestion` disagree about what sits at `otherAt`. The C3-52 change wasn't checked against Q7.
- Unit 3 CFU Q3 ("How many parts?", 4 fourths) uses `LOOK.match`. That Look here plays the halves match example, not a fourths count. Q1 uses `LOOK.cut`, which fits better.
- Unit 1 Practice "Sort the shapes" has no sorting action: it is a count, then a pick.
- Unit 2 Explore is still long before the Check: 5 Watch examples plus 2 sandboxes (noted in anim round 3).

## 6. Guideline gaps (proposed; I did not edit these files)

1. **checklist.md, §3 table, new row "Help that needs reading"**
   - Proposed text: "In K–1, a hint or Show me must not ask the child to read printed labels ('Look at the words under each shape'). Say the fact aloud, or show it by picture and count. (from MG4 Unit 1 Sort, 2026-12-03; K–1)"
   - Scope: K–1. Should it also cover 2nd grade?
2. **checklist.md, §3 "Switches" row, add**
   - Proposed text: "After a Yes/No about shapes or numbers on screen, a 'No' line names what is on screen first, then what works ('No. These 2 do not fit. 2 squares make it.'), so 'No.' is never followed by a sentence that sounds like yes. (from MG4 Unit 2, 2026-12-03; all grades)"
3. **grade-1.md and grade-K.md "Watch for", new bullet**
   - Proposed text: "Numbers on Explore controls must be ones the child can read and use. Don't show or speak degree turns (0–345) or hidden percents; use steps, or a button with no number. (from MG4, 2026-12-03; K–2)"
4. **checklist.md, §3 "Text vs. picture" row, add**
   - Proposed text: "A rule said as 'X makes a Y' must name every part the lab teaches ('3 straight sides, closed'). Otherwise a later non-example (an open 3-sided shape) contradicts it. (from MG4 Unit 1, 2026-12-03; all grades)"
5. **math-language-traps.md §8, new bullet**
   - Proposed text: "A lone capital letter used as a label ('Shape A', a button 'A') may be spoken as the word 'a'. Give it a spoken form ('ay'). (from MG4, 2026-12-03; all grades)"
   - This needs an iPad check first.

## 7. What I could not check

- **Real iOS speech:** I didn't hear the letter labels (E1-09), the "outside sides" lines or the captions on an iPad.
- **No browser or screenshots:** I didn't check where the labels and numbers sit, or how the 5-tab Unit 2 Watch looks at iPad size.
- **The KCheck runtime:** I read the order of nudge, retry reasons and Look here from the code, not by tapping through.
- **Real students.**
