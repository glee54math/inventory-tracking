# MG7 Quadrilaterals & Equal Parts: English check, round 2 (re-review)

- **Lab:** MG7 Quadrilaterals & Equal Parts (display title changed in round 1; code names are unchanged: `MG7/MG7_QuadrilateralsAndPartitioningLab.tsx`, `MG7/QuadrilateralsAndPartitioningLab/`).
- **Round:** 2, re-review. **Date:** 2026-12-06. **Reviewer:** math-lab-english-checker.
- **Grade assessed:** 3rd (3.G.1, 3.G.2). Text a student reads alone was checked against **grade-2.md** (12 words). Spoken text was checked against grade-3.md (15 words).
- **Setup:** read aloud is on. iPad keyboard, no number pad (decision 14).
- **Inputs:**
  - `round-1-merged.md` and `round-1-fixes.md` (47 Fixed, 2 Skipped)
  - my `round-1-english.md`
  - `decisions-2026-12-06.md`
  - `screenshots/round-1/`
  - `vocabulary.md`
  - Mr. Lee's standing rules (MEMORY.md)
- **How I checked:** I re-read every lab file in full. No git diff was possible because the lab folder is untracked, so every line counts as "changed".
- **Mr. Lee is away.** Items that need a call are marked **Lead's call**.

## 0. Status of round 1's English fixes

| ID | Was | Status | Notes |
|---|---|---|---|
| E1-01 | Praise after Yes / No gave the follow-up's number | **Fixed** | Every Yes / No explain and Check praise now says only the decision ("Yes! It is a rectangle." / "Right! Not every rhombus is a rectangle."). Checked in all 3 units and both Checks. |
| E1-02 | Story changed with the answer | **Fixed** | "Look at the corners." for both answers (`AttributesOfQuadrilaterals.tsx:456`). |
| E1-03 | "sides the same length as side 1" | **Fixed** | "A long rectangle has 2 long sides. How many short sides does it have?" (:636, :641). |
| E1-04 | Look-here line said "2 sides" | **Fixed** | "Look here. This shape points in. It still has 4 sides." (:24). |
| E1-05 | "Square corner" never taught | **Fixed** | `scenes1.tsx:229-238`: "This card has a square corner. It looks like the corner of a page." then "We call it the corner checker." |
| E1-06 | "best name" | **Fixed** | "What is it?" with `NAMES` ("a square", "a rectangle only", "a rhombus only", "none of the 3 kinds"), in Practice and both Tests. |
| E1-07 | "lopsided quadrilateral" in a Test follow-up | **Fixed, but caused a new problem** | "Lopsided" is gone. Its replacement, "How many square corners must a quadrilateral have?" (answer 0), is a new Major: see **E2-32**. |
| E1-08 | Test rings question had no rings | **Fixed** | The rings are shown. The choices name the rings in the Check, Practice and Test. |
| E1-09 | "not the look" | **Fixed** | "not how it looks" everywhere. |
| E1-10 | "Is every one?" | **Fixed** | "Every one?", with a full question in the story. |
| E1-11 | angle / corner mixed | **Fixed** | "corner" plus one bridge line ("Each corner is also called an angle."). |
| E1-12 | "side 1 / side 2" | **Fixed** | Both captions changed. One Look-here line was missed: see **E2-35**. |
| E1-13 | Vague "that" | **Fixed** | |
| E1-14 | "The 3 kinds" never shown | **Fixed** | `scenes2.tsx:57`: "The 3 kinds: a square, a rectangle, a rhombus." |
| E1-15 | "It is just turned" for a rhombus | **Fixed** | Now said only for turned rectangles and squares (`DrawingNonExamples.tsx:461`). |
| E1-16 | "top and bottom" for sides | **Fixed** | |
| E1-17 | Long negative phrase; question not last | **Fixed** | |
| E1-18 | Now-you-try feedback not read aloud | **Fixed** | `role="alert"` on the QuadDraw and CutTry lines. |
| E1-19 | Unit 2 title; "move a dot" | **Fixed** | |
| E1-20 | "This whole …" heard as "This hole" | **Fixed** | Every line listed is fixed. Other sentences that start with "The whole has …" remain: see **E2-37** (Minor). |
| E1-21 | "the same" without saying what | **Fixed** | Every line listed is fixed. One more in the Watch: see **E2-34**. |
| E1-22 | Diagnose lines with broken grammar | **Fixed** | |
| E1-23 | Echo question | **Fixed** | |
| E1-24 | "Here is this shape, cut into parts" | **Fixed** | "Here is a rectangle in parts." |
| E1-25 | Passive in Check Q3 | **Fixed** | |
| E1-26 | "Unit fraction" never taught | **Fixed** | `scenes3.tsx:224-228`. It is stacked on screen and spoken "one fourth". |
| E1-27 | Title and long Key Idea | **Fixed** | |
| E1-28 | "Lay 3 copies" | **Fixed** | Hint: "Make 3 parts like the blue one. Count on by 3." |
| E1-29 | Home text; "kind" for problems | **Fixed** | |
| E1-30 | Lab title | **Fixed** | Shell and `levelSubsections.ts:162` both say "Quadrilaterals & Equal Parts" (the lead made the line change). |
| E1-31 | `vocabulary.md` out of date | **Fixed** | One row is now inaccurate: it says "must have" is taught in Check Q4, but Check Q4 never says "must" (part of E2-32). |

**Tally: 31 old findings → 30 Fixed, 0 Not fixed, 1 Fixed but caused a new problem (E1-07).**

## 1. Verdict

Round 1's fixes worked. All 31 English findings are fixed, and there is no Blocker.

There is **one new Major**, caused by the rewrite of the "Is every …?" follow-ups (C1-13 + E1-07):
- **The question:** "How many square corners **must** a quadrilateral / a rhombus have?"
- **The answer:** 0.
- **Where:** Practice, the Unit 1 Test and the Module Test. The Tests show no picture.
- **Why it is a problem:** "must have … 0" is a rule-about-a-rule sentence that no unit teaches. A student who knows that squares are rhombuses can reasonably type 4.

Everything else new is Minor or Polish wording.

## 2. Scorecard

The script ran at `--grade 3`. It found 397 strings: 0 over 15 words, and 35 flags. I read every flag:
- 20 "whole" flags: each has an object, or is "1 whole", or is a picture label.
- 7 "1 + plural" flags: N is never 1.
- 5 passive flags: adjectives ("is turned", "is slanted").
- 3 echo-question flags: they are statements.

At `--grade 2`, 3 strings are long (14–15 words):
- the home screen
- the Unit 2 goal (E2-43)
- the Unit 1 Key Idea

| Part | Length (% over 15 / over 12) | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell | Strong (0% / 1) | Strong | Strong | n/a | Strong | Strong |
| Unit 1 What Makes a Quadrilateral | Strong (0% / 1) | OK (E2-33) | Weak ("must have 0", E2-32) | Strong | Strong | Strong |
| Unit 1 Test | Strong (0%) | OK ("1 square corners", E2-36) | Weak (E2-32) | Strong | Strong | Strong |
| Unit 2 Draw One That Is None of the 3 Kinds | Strong (0% / 1) | Strong | OK (E2-34, E2-35) | Strong | Strong | Strong |
| Unit 2 Test | Strong (0%) | OK (E2-36) | Strong | Strong | Strong | Strong |
| Unit 3 Equal Areas and Unit Fractions | Strong (0%) | OK (E2-38) | Strong | Strong | OK (E2-37) | Strong |
| Unit 3 Test | Strong (0%) | Strong | Strong | Strong | Strong | Strong |
| Module Test | Strong | Inherits E2-36 | Inherits E2-32 | Strong | Strong | Strong |

## 3. All findings (new in round 2)

Severity counts: **Blocker 0 · Major 1 · Minor 6 · Polish 5** (12 new findings).

### Unit 1: What Makes a Quadrilateral

**E2-32 · Major · "How many square corners must a … have?" with the answer 0**
- **Where:**
  - Practice "Every one?": `AttributesOfQuadrilaterals.tsx:635` (rhombus), :637 and :640 (quadrilateral).
  - Unit 1 Test: `AttributesOfQuadrilateralsTest.tsx:170`, :172, :175. These have no picture and no hint.
  - Module Test: `everyQuestion`.
  - It comes up in 3 of the 8 "every" items: about 3 in 8 Practice follow-ups, and in most Test sittings (2 "every" slots).
- **Text:**
  - "How many square corners must a rhombus have?" (0)
  - "How many square corners must a quadrilateral have?" (0)
  - The fact / Show me line: "A rhombus needs 4 same-length sides. It needs 0 square corners."
- **Why:**
  - "Must have" asks about a rule, not a shape. That idea is new here, and with 0 as the answer it is a logic puzzle in English.
  - The plain reading is "How many square corners does a rhombus have?" A student who just learned "a square is a rhombus" can answer 4 and be marked wrong.
  - The question also asks about "must", while the fact line answers with "needs". That is two words for one idea.
  - "It needs 0 square corners" is not natural English. People say "It does not need any square corners."
  - `vocabulary.md` says Check Q4 teaches "must have", but Check Q4 never says "must". No Watch says it either.
- **Breaks:**
  - checklist §3, "Untaught words" and "Number of items named"
  - math-language-traps §5 (small words that carry the math)
  - english-learners (one word per idea: must / needs)
- **Rewrite (Lead's call: it changes the answer spread the curriculum checker set).**
  - **Option A (recommended):** ask the rule with a positive count. Then the 0 answers come from the shapes' own counts, which Practice and Test already ask elsewhere.
    - "How many same-length sides must a rhombus have?" (4)
    - "How many sides must a quadrilateral have?" (4)
    - Fact lines: "A rhombus must have 4 same-length sides." / "A quadrilateral must have 4 sides."
    - Use "must" in both the question and the fact.
    - The curriculum checker should confirm the 4 / 2 / 0 spread it wants.
  - **Option B (keep the 0):** teach the idea first. Add one Watch step to "A square is both" (big-ring step): "A quadrilateral needs 4 sides. It does not need square corners."
    - Then ask: "Does a quadrilateral need square corners? How many does it need?"
    - Fact: "A quadrilateral does not need any square corners: 0."
    - Fix the `vocabulary.md` row to name the real teaching step.

**E2-33 · Minor · "Every square has what a rectangle must have."**
- **Where:** `AttributesOfQuadrilaterals.tsx:676`, the Show me of each "Is every …?" Yes / No step. It is new in round 1.
- **Text:**
  - "Every square has what a rectangle must have."
  - "Not every rhombus has what a square must have."
- **Why:**
  - "has what X must have" is a *what*-clause used as a noun, which is over the grade-3 grammar limit.
  - The Show me also never says what the thing is, so it doesn't help a student who is stuck.
- **Breaks:**
  - grade-3.md Grammar (noun phrases and clauses)
  - checklist §3 (Show me shows the step)
- **Rewrite:** add a `why` line to each `EVERY` item. These keep the follow-up's number out:
  1. square / rectangle (Yes): "A rectangle must have square corners. Every square has them."
  2. square / rhombus (Yes): "A rhombus must have same-length sides. Every square has them."
  3. rectangle / quadrilateral (Yes): "A quadrilateral must have 4 sides. Every rectangle has 4 sides."
  4. rhombus / quadrilateral (Yes): "A quadrilateral must have 4 sides. Every rhombus has 4 sides."
  5. rhombus / rectangle (No): "A rectangle must have square corners. This rhombus has none."
  6. rhombus / square (No): "A square must have square corners. This rhombus has none."
  7. quadrilateral / rectangle (No): "A rectangle must have square corners. This quadrilateral has none."
  8. rectangle / square (No): "A square must have same-length sides. This rectangle has long and short sides."

  Items 5–8 say "this", because the Show me plays the picture. If E2-32 Option A changes a follow-up, check that no Show me states that follow-up's count.

**E2-34 · Minor · "The big ring" and "not the same length" in the Watch and the sort**
- **Where:**
  - `scenes1.tsx:363` (Watch "A square is both"): "This shape has no square corners. Its sides are not the same length. It goes in the big ring only."
  - `tools.tsx:100` (RingSort wrong-try line): "It has 4 sides. It goes inside the big ring."
- **Why:**
  - Since round 1 (E1-08), the choices in the Check, Practice and Test say "Quadrilaterals ring only", and the picture label says "Quadrilaterals: 4 sides". The Watch, where students learn the name, still says "the big ring".
  - "Its sides are not the same length" is the E1-21 pattern: the lopsided shape has some sides that may match. The rest of the lab now says "not all the same length".
- **Breaks:**
  - english-learners (one name per idea)
  - checklist "Picture tags vs. answer words"
  - fractions/geometry "say what is the same" (E1-21)
- **Rewrite:**
  - "This shape has no square corners. Its sides are not all the same length. It goes in the Quadrilaterals ring only."
  - "It has 4 sides. It goes inside the Quadrilaterals ring."

### Unit 2: Draw One That Is None of the 3 Kinds

**E2-35 · Minor · Look-here line still says "Lay one side on the next"**
- **Where:** `DrawingNonExamples.tsx:27` (`LOOK.changeSides.say`). It is the pointer for Check Q3 and its follow-ups.
- **Why:** the Watch caption it points at now says "Lay the side strip on the next side" (E1-12). The spoken line names a different action than the picture shows.
- **Breaks:** checklist §3, "Text vs. picture"; one name per tool.
- **Rewrite:** "Look here. Lay the side strip on the next side."

**E2-36 · Minor · "1 square corners." in Test explains**
- **Where:**
  - `DrawingNonExamplesTest.tsx:65` (leoQuestion, "rhombus" slot, Yes draws)
  - `DrawingNonExamplesTest.tsx:100` (sameSidesQuestion, No draws)
  - The same template is at `DrawingNonExamplesTest.tsx:82`, and at `AttributesOfQuadrilateralsTest.tsx:90`, :107, :120.
  - It is also in the Module Test.
- **Why:**
  - Round 1 (C1-10b) added a NONE shape with 1 square corner: `scenes2.tsx:393-398`, (0,0)(4,0)(5,3)(0,2), with its square corner at (0,0).
  - The Test explain is `${k} square corners.`, with no singular case, so a student reviewing their Test reads "1 square corners."
  - Practice already handles the singular.
- **Breaks:** builder "Generated sentences must be grammatical"; checklist (singular / plural).
- **Rewrite:** use `${k} square ${k === 1 ? "corner" : "corners"}.` in all six Test explains.

### Unit 3: Equal Areas and Unit Fractions

**E2-37 · Minor · Sentences that start "The whole has …"**
- **Where:**
  - `PartitioningEqualAreas.tsx:225`: Check Q4 showText, "Watch: lay copies: 3, 6, 9. The whole has 9 squares."
  - `PartitioningEqualAreas.tsx:228`: Check Q4 praise, "Yes! 3, 6, 9. The whole has 9 squares."
  - `scenes3.tsx:183`: Watch "Work back", "{n} parts. The whole has {total} squares."
  - `PartitioningEqualAreas.tsx:646`: Practice "Work back" wrapUp.
- **Why:** this is the same homophone as E1-20. Spoken, "The whole has 9 squares" can be heard as "The hole has 9 squares". The prompt just before it says "the whole rectangle", so the risk is lower. That is why this is Minor.
- **Breaks:** traps §2 (whole / hole).
- **Rewrite:**
  - "The whole rectangle has 9 squares."
  - "{n} parts. The whole rectangle has {total} squares." The Watch's work-back whole is always a rectangle (`stripsMap`).

**E2-38 · Minor · "Do not go by how it looks."**
- **Where:** `scenes3.tsx:341`, the new Watch step "Not thirds" (9 and 7, C1-06): "9 and 7. Not the same area. Count. Do not go by how it looks."
- **Why:**
  - "Go by" is a phrasal-verb idiom that English learners don't know.
  - "Count." alone has no object.
- **Breaks:** english-learners, "What hurts" (idioms, phrasal verbs).
- **Rewrite:** "9 and 7. Not the same area. Count the squares. Do not just look."

**E2-40 · Polish · "Are they all the same?"**
- **Where:** `PartitioningEqualAreas.tsx:558`, the Practice "Equal parts?" Yes / No hint (seen in `prac-u3-equal-wrongtap-after-820.png`).
- **Why:** it is the E1-21 pattern. Say what is the same.
- **Rewrite:** "Count the squares in each part. Does each part have the same number?"

**E2-41 · Polish · Hidden caption that can be false**
- **Where:** `scenes3.tsx:96`, the `tint` caption for parts that are not equal: "Count each part. An orange part does not have as many squares."
- **Why:**
  - Today it is never shown or spoken: Check and Practice show-its play without voice or captions, and the Watch does not use `tint`.
  - But it is false when the different part is bigger. Check Q2 has parts of 2, 2, 2 and 6, and the 6 is orange. "Not as many" means "fewer".
  - If a later change shows the caption, students will read something that contradicts the picture.
- **Rewrite:** "Count each part. The orange parts have a different number of squares."

**E2-42 · Polish · "Lay copies" next to "Make n parts like the blue one"**
- **Where:**
  - Practice "Work back" Show me: `PartitioningEqualAreas.tsx:636`, "Lay copies: 2, 4, 6, 8."
  - Check Q4 showText (:225).
  - LOOK.back (:27): "Lay copies of the part. Count on."
- **Why:** the hint now says "Make 3 parts like the blue one". The Show me right after it switches to "lay copies". "Copies" is listed in `vocabulary.md`, so this is clearer wording, not an error.
- **Rewrite:**
  - Show me: `Make ${n} parts like the blue one: ${counts}.`
  - Look here: "Look here. Make parts like the blue one. Count on."
  - The Watch caption can keep "Lay copies next to it". It is where the word is taught.

### Across units and shell

**E2-39 · Polish · "Neither?" in the naming hint**
- **Where:** `DrawingNonExamples.tsx:424` (Unit 2 nameStep hint): "Square corners? Same-length sides? Both? Neither?"
- **Why:** "neither" is a hard negative for English learners, and the answer choice says "none of the 3 kinds".
- **Rewrite:** "Square corners? Same-length sides? Both? Or none?"

**E2-43 · Polish · Unit 2 goal is 15 words**
- **Where:** `DrawingNonExamples.tsx:603`: "Draw a quadrilateral that is not a square, not a rectangle and not a rhombus." It is shown on the home path and read alone.
- **Why:** it is over the grade-2 read-alone limit (12).
- **Rewrite:** "Draw a quadrilateral that is not a square, a rectangle or a rhombus." (12 words; matches the home line.)

## 4. What's working well

- The round 1 fixes landed cleanly:
  - No Yes / No praise gives away a number.
  - "Square corner", "the 3 kinds" and "unit fraction" are each taught once, in a Watch, with a picture.
- The new naming choices ("a rectangle only", "none of the 3 kinds") are used the same way in Practice, both Tests and the Module Test. No true name is ever marked wrong.
- The new lines are short. The longest new sentence is 12 words.
- Every new story reads the same for Yes and No: "Look at the corners.", "This {shape} has {n} parts.", "Think about what each kind must have."
- Pooled names (Leo, Ana, Maya, PEOPLE) are never followed by a pronoun in generated text.

## 5. Out of my lane (for the curriculum checker)

- **"Is every rhombus a quadrilateral?"** Its follow-up asks about square corners (`AttributesOfQuadrilaterals.tsx:637`). That fact doesn't decide the question; 4 sides does. Option A in E2-32 fixes this too.
- **Show me can give away the next step.** With E2-33's rewrite, check that no "every" Show me states the follow-up's number (the honest-stars rule).

## 6. Guideline gaps (proposed text; not edited)

- **`math-language-traps.md` §5, add:**
  > "'must have' / 'needs' + a count of 0 ('How many square corners must a rhombus have?' → 0) asks about a rule, not a shape, and reads as 'does have'. Ask the rule with a positive count, or teach 'does not need' in a Watch first (from MG7 Quadrilaterals round 2, 2026-12-06; grades 2–5)."
- **`checklist.md` → Generated sentences, add:**
  > "Test `explain` templates need the same singular / plural care as Practice; re-check them whenever a shape or number list gains a new value (from MG7 Quadrilaterals round 2, 2026-12-06; all grades)."

## 7. What I could not check

- **Real iOS speech.** The new spoken lines are plain words. "1/4" is drawn with `OneOver` / stacked fractions, so it is spoken "one fourth", as in round 1. I did not run a browser harness this round.
- **Real students.**
- **Generators.** I did not re-run the brute force; the fixer ran it. I found E2-36 by reading the NONE list, and checked by hand the square-corner counts of the 3 shapes added in round 1 (1, 2 and 2).
- **Screenshots.** I looked at two round-1 shots (`prac-u3-equal-wrongtap-after-820.png`, `prac-u1-every-ask-820.png`). They match the code.
