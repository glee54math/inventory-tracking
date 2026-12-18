# MG8 Angles & Protractor: English review, round 2 (re-review)

- **Lab:** MG8 Angles & Protractor (`AnglesAndProtractorLab`), after the round 1 fixes (`round-1-fixes.md`)
- **Round:** 2 (re-review) · **Date:** 2026-12-17 · **Reviewer:** math-lab-english-checker
- **Grade assessed:** 4th (`grade-4.md`). Text read alone was also checked against 3rd (`grade-3.md`). Read-aloud is on; any age; alone on an iPad.
- **Read:** `round-1-merged.md`, `round-1-fixes.md`, the shell, `apKit.tsx`, `diagrams/u1–u4Scenes.tsx`, `diagrams/ProtractorTool.tsx`, all 4 units, their Tests, the Module Test, `vocabulary.md`, and the round 1 edits to `shared/tts/mathSpeech.ts`. `*Old.tsx` files were skipped.
- **How:**
  - `english-check.cjs --grade 4` on the new files: 686 strings, 0 over 18 words. It raised 22 flags, and all of them are false positives ("is split / is cut / is slanted", "N numbers" placeholders).
  - Every Practice kind was run 300 times, and every Unit Test and the Module Test were each drawn 300 times, through Vite SSR (scratch script). I printed each sentence pattern with up to 3 real examples, ran each one through `speakableText()`, and read what the voice would say.
  - Headless Edge (port 9353, voice stub): Unit 1 Check Q1–Q4 with a wrong and then a right answer on every box, Unit 4 Check Q1–Q2 the same way, and Unit 1 Practice "In between".
  - Screenshots are in `screenshots/round-2/e2-*.png`.
- **Not re-raised:** E1-01 ("Right!" for a right No in a right-angle lab) is waiting for Mr. Lee. E1-06 was skipped.

## 0. Status of last round's English fixes

| ID | Status | What I checked |
|---|---|---|
| E1-01 | Waiting for Mr. Lee | Not re-raised. The rewording is in: "Do you agree with Jo/Mia/Sam?" everywhere, and no "Right! … right angle" in 300 draws of each kind. |
| E1-02 | **Fixed** | Voice (`speakableText` and the Edge stub) says "1 degree is one three-hundred-sixtieth of a full turn.", "a 35 degree angle", "the 180 degree line", "How many 1 degree angles…", "Each small mark is 1 degree." The choice buttons 1/360, 1/100 and 1/90 say "one three-hundred-sixtieth", "one hundredth" and "one ninetieth". Other numbers still say "degrees" ("125 degrees is more than 90 degrees"). ☐° is "blank degrees". |
| E1-03 | **Fixed** | Over 300 draws per kind: "an 80°", "an 18°", "an 85°", "An 89° angle." There were 0 a/an slips. |
| E1-04 | **Fixed** | "The 110 on the other numbers is not the angle." / "Those numbers start at the other end, so 160 is not the angle." |
| E1-05 | **Fixed** | The home title is "Angles are turns". |
| E1-06 | Skip | As decided. |
| E1-07 | **Fixed** | No "your ray" / "our ray" left. |
| E1-08 | **Fixed** | "The minute hand turns from 9 to 6, the way a clock turns." (Practice and Test). |
| E1-09 | **Fixed** | A clock story asks about the minute hand. "An angle is a half turn." asks "How many degrees is it?" |
| E1-10 | **Fixed, but caused a new problem** | "more than the black ray" is gone. The rebuilt picture way of "In between" prints the angle's size in a praise line above the step that asks for it: **E2-35**. |
| E1-11 | **Fixed** | There is one name, "one-degree angle", taught in the Watch ("A 1° turn makes a one-degree angle."). "Tiny turn" names only the cut of the full turn. |
| E1-12 | **Fixed** | "The rays of Angle A get 3 times as long." |
| E1-13 | **Fixed** | "A quarter turn is 90°. Add 75 more." |
| E1-14 | **Fixed** | "A quarter turn is 90°." |
| E1-15 | **Fixed** | Small leftover: the explain line for equal angles still says "0° apart" (E2-46). |
| E1-16 | **Fixed** | Practice says "…about this angle?". The Test still says "…about this turn?" (E2-46, Polish). |
| E1-17 | **Fixed** | "The black ray is not on a 0." The Test says "not on 0" (E2-46, Polish). |
| E1-18 | **Fixed** | |
| E1-19 | **Fixed** | Every reason is an "It …" sentence. Over 300 draws, each true reason is true and each false reason is false. |
| E1-20 | **Fixed** | |
| E1-21 | **Fixed** | |
| E1-22 | **Fixed** | "…make one straight line" in both the hint and the miss line. |
| E1-23 | **Fixed** | Small leftover: the slanted Practice story and prompt both say to put the protractor on first (E2-46). |
| E1-24 | **Fixed** | |
| E1-25 | **Fixed** | |
| E1-26 | **Fixed** | |
| E1-27 | **Fixed** | |
| E1-28 | **Fixed** | Grammar is right: "A door opens 79°. Then it opens 15° more. How many degrees did it open? Call it n." The question can still be read as the second move, and the door opens up to 160°: **E2-38** (Minor). |
| E1-29 | **Fixed** | "A spinner arrow turns …" |
| E1-30 | **Fixed** | "The other part is n." always comes before n is used. |
| E1-31 | **Fixed** (text) | The Look here lines say "In this example, …". On the skip-then-miss path, though, the student hears the Watch step itself and not this line: **E2-40** (shared). |
| E1-32 | **Fixed** | |
| E1-33 | **Fixed** | |
| E1-34 | **Fixed** | |

**Totals:** 31 Fixed, 1 Fixed but caused a new problem (E1-10), 0 Not fixed, 1 Skip, 1 waiting for Mr. Lee.

## 1. Verdict

**Almost ready: 0 Blocker and 1 Major.** The round 1 wording and voice fixes work. Sentences stay short (0 of 686 over the limit), and the voice now says degrees correctly. The Major is a giveaway in Unit 1 Practice "In between". In about 4 draws in 10, the praise line for the range step says "Yes! 140° is between 90° and 180°." That line stays on screen right above "It turns 50° past the 90° line. How many degrees is the angle?", whose answer is 140.

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / home | Strong (0%) | Strong | Strong | n/a | Strong | Strong |
| Unit 1 Angles Are Turns | Strong (0%) | Strong | Strong | OK (Test Q4 wording not practiced) | Strong | Strong (but E2-35 giveaway) |
| Unit 2 Measure with a Protractor | Strong (0%) | Strong | Strong | n/a | Strong | Strong |
| Unit 3 Draw an Angle | Strong (0%) | Strong | OK ("slanted" not said in the Watch) | n/a | OK ("dot A make" is read "dot uh make") | Strong |
| Unit 4 Add & Find | Strong (0%) | OK ("these" with no picture, "90 is n") | OK ("equation" not on the list) | OK (story question, door realism) | OK (equations said twice in the Watch) | OK (Check Q3 is 6 sentences) |
| Module Test | Strong (0%) | Strong | Strong | OK | OK (Q13 "dot A make") | Strong |

## 3. Findings (new, round 2)

### Unit 1: Angles Are Turns

**E2-35 · Major.** A praise line prints the next step's answer.
- **Where:** `units/AnglesAreTurns.tsx:467–471` (`range` step's explain), used before `:515` ("It turns ${k}° past the ${L}° line…"). This is Practice "In between", picture way, when the angle is past 90°. Brute force: 113 of 300 "In between" draws (38%). Screenshot: `screenshots/round-2/e2-u1-between-explain-leak.png` (Lab → Angles Are Turns → Practice → In between, tap the right range).
- **Text on screen:**
  - "✓ Which is true about this angle? between 90° and 180°. **Yes! 140° is between 90° and 180°.**"
  - Then: "2 It turns 50° past the 90° line. How many degrees is the angle? ☐°"
- **Breaks:** checklist §3 Giveaways ("A finished step's explain line stays on screen, so it must not state the next step's answer") and "Praise and explain giveaways".
- **Rewrite:** "Yes! The violet ray is between 90° and 180°." (no angle size). The story-way order (size first, then the range) can keep the current line, because there the size is already answered. Brute-force afterwards: no "In between" praise or explain line prints `m` while a later box asks for `m`.

**E2-44 · Minor.** The Test asks Practice's question in words Practice never uses.
- **Where:** `units/AnglesAreTurnsTest.tsx:70` (Unit 1 Test Q4): "An angle is 15° more than a half turn. How many degrees is the angle?" Practice "In between" (story way, `AnglesAreTurns.tsx:478`) says: "The violet ray turns a half turn from the black ray. Then it turns 15° more."
- **Breaks:** "A taught cue keeps its words" (checklist); comparison language ("X° more than a half turn", traps §4) on a Test with no hint.
- **Rewrite (Test Q4):** "An angle turns a half turn. Then it turns 15° more. How many degrees is the angle? ☐°"

### Unit 3: Draw an Angle

**E2-37 · Minor.** The voice reads the letter label A as the word "a" in "dot A make".
- **Where:** `units/DrawAnAngle.tsx:419` (Practice "Do you agree with Mia?", when Mia is wrong) and `units/DrawAnAngleTest.tsx:78` (Unit 3 Test Q6 follow-up, Module Test Q13). In the brute force, Module Q13's follow-up asked about dot A in 72 of 300 sittings (24%). Practice Pick the dot asked it in 30 of 300 draws (10%).
- **Text:** "What angle does dot A make with the black ray? ☐°"
- **Heard (`speakableText`):** "What angle does dot A make…" with the A left as a word, so the voice says "dot uh make". Every other "dot A" in the lab is spoken "dot eigh".
- **Breaks:** traps §8 (a letter label is said as a letter); checklist "Picture buttons".
- **Rewrite (lab):** "Dot A makes an angle with the black ray. How many degrees is it? ☐°" ("makes" is already a letter word). **Or (shared, narrow):** add "make" to `AFTER_LETTER` in `shared/tts/mathSpeech.ts` ("Does shape A make…" in any lab). If so, check that no other lab's spoken text changes except to improve.

**E2-41 · Minor.** "How many of these…?" with no picture.
- **Where:** `units/DrawAnAngle.tsx:324` (Practice "Right and straight", words-only "Is a 90° angle a right angle?" → Yes; 23 of 300 draws) and `units/DrawAnAngleTest.tsx:108` (Unit 3 Test Q8 follow-up, about half of sittings).
- **Text:** "How many of these make a straight angle? ☐"
- **Breaks:** checklist "Lead-ins name only what is on screen". On these screens "these" points at nothing.
- **Rewrite:** "How many right angles make a straight angle? ☐"

**E2-42 · Minor.** A wrong-answer reason names the next box's answer.
- **Where:** `units/DrawAnAngle.tsx:185`, Unit 3 Check Q4, first follow-up ("How many 90° angles make a full turn?"). Its reason for 2 is "2 make a straight angle, 180°." The next box is "A straight angle is ☐°." (answer 180).
- **Breaks:** checklist "Reasons in a multi-box question name no later answer".
- **Rewrite:** "2 right angles go only halfway around. Keep counting by 90s to 360."

### Unit 4: Add Angles and Find Missing Angles

**E2-36 · Minor.** The "wrong order" reason states this box's answer and the next box's answer.
- **Where:** `units/AddAndFindAngles.tsx:107` (Check Q2), `:163` (Check Q4), `:221` (Practice `eqStep` diagnose: Find n, Stories, a third of Compare ways… every "Write the equation" box). Screenshot: `e2-u4-q2-90isn.png`.
- **Text:** "90 is n. The first box is the part you know: 60." (Then: "Find n. ☐°", answer 90.)
- **Breaks:** checklist "Reasons in a multi-box question name no later answer … even when the student typed it"; builder rule "a wrong-answer message must not state the answer" (60 is this box's answer).
- **Rewrite:** "That number is the part you are looking for. The first box is the part you know, the one with a number on it."

**E2-38 · Minor.** The story question can be read as the second move, and a door "opens 157°".
- **Where:** `apKit.tsx:107–111` (`STORY_THINGS`); `units/AddAndFindAngles.tsx:405`, `:413`; `units/AddAndFindAnglesTest.tsx:99`, `:106` (Test Q9 and Q10, Module Q20). The door is 1 story in 3. Parts are 15°–80°, so about half the door totals are over 110°.
- **Text:**
  - "A door opens 76°. Then it opens 40° more. How many degrees did it open? Call it n." A careful reader can answer 40.
  - "A door opens 157° in two turns. The first turn is 78°."
- **Breaks:** traps §5 (the small words that make it a total are missing); traps §7 (setting: classroom doors open about 90°–110°; a door does not "turn").
- **Rewrite:**
  - Add story: "…How many degrees did it open in all? Call it n." (and "…did it turn in all?"). This is "in all" as plain English, not a taught keyword.
  - Use the door only when the total is 110° or less; otherwise use the sprinkler or spinner arrow.
  - For the door's missing-part story, say "in two pushes. The first push is 40°. How many degrees is the second push?"

**E2-39 · Minor.** The Watch says each equation twice.
- **Where:** a step's bold `work` line is read after its caption. Seen in Edge, Unit 4 "A missing part, n": "Write it: 50 plus en equals 120. 50 plus en equals 120." The same repeat happens in:
  - `diagrams/u4Scenes.tsx:40` (add), `:63` (eq), `:70` (sub), `:100` (door), `:116`, `:121`, `:128`, `:129` (three parts);
  - `diagrams/u2Scenes.tsx:169` (black ray not on 0);
  - `units/AnglesAreTurns.tsx:74` (4 quarter turns).
  - The `count` step (`u4Scenes.tsx:69`) says "…10 + 60 = 70." and then "50 plus en equals 120", out of step with what was just said.
- **Breaks:** checklist "Captions and work lines: … a word-for-word repeat is silent."
- **Rewrite:** keep the equation in one place.
  - "Write the equation." + work "50 + n = 120". This also teaches the word "equation" before every Unit 4 prompt uses it (see E2-45).
  - "Add the parts. The whole is 75°." + work "30 + 45 = 75".
  - Drop the work line from the `count` step.

**E2-43 · Minor.** Story and step run together, and Check Q3 is 6 sentences.
- **Where:** `units/AddAndFindAngles.tsx:102` and `:158` (Check Q2, Q4): "The whole angle is 150°. One part is 60°. The other part is n. Write the equation. ☐ + n = ☐", all in one paragraph. `:130` (Check Q3): "The whole is 110°. One part is 45°. The other part is n. Sam says: "Add the numbers you see. n = 155." Do you agree with Sam?"
- **Breaks:** checklist "Story, then step" (the step starts its own line); grade-4.md Limits (word problem up to 5 sentences; grade-3 read-alone about 4).
- **Rewrite:** put "Write the equation. ☐ + n = ☐" on its own line. For Q3: "The whole is 110°. One part is 45°. The other part is n." Then a new line: "Sam adds the numbers he sees. He says n = 155. Do you agree with Sam?" (no quote; the voice drops the quote marks anyway).

### All units (shared parts)

**E2-40 · Minor (shared).** On a first miss before the Watch was played, the student hears a Watch step with other numbers and no "In this example".
- **Where:** the shared skip-then-miss path (`ExploreArea` / `CfuPointers`). Seen in Edge:
  - Unit 4 Check Q2: after typing 90 + n = 150, the box "Watch this part first. Then try again." plays "Write it: 50 plus en equals 120…".
  - Unit 1 Check Q1: after typing 25, it plays "90 one-degree angles make a quarter turn. A quarter turn is 90 degrees."
  - The LOOK `say` lines fixed in E1-31 ("Look here. In this example, …") are not spoken on this path.
- **Breaks:** english-learners.md "Name the example a pointer is about".
- **Rewrite (shared, opt-in or all labs):** speak the LOOK `say` line before the Watch step on this path too, or have the banner say "Watch this example first. It has other numbers. Then try again."

**E2-47 · Minor (shared, still present from round 1 "Noticed").** First-miss reasons are spoken twice.
- **Where:** shared KCheck. Edge stub: every first-miss reason in Unit 1 Q1–Q4 and Unit 4 Q2. In Unit 4 Check Q1 and its follow-up, the praise was also spoken twice ("Yes! 35 plus 45 equals 80. The whole is 80 degrees." ×2). It may partly be the stub; check with the real voice.
- **Rewrite:** n/a (shared fix: one autoplay per feedback key).

### Polish

**E2-45 · Polish.** The vocabulary list is out of date.
- `vocabulary.md` doesn't list "equation", which every Unit 4 "Write the equation." box needs. (It is known from MG7. Teach it once in the Watch: E2-39.)
- It lists "slanted" as taught in the Watch "Draw a 120° angle", but no Watch caption says it. Only the Look here line (`DrawAnAngle.tsx:29`) and the Practice story (`:371`) do.
- **Rewrite:** in `drawFrames` for a slanted setup: "Draw a 120° angle. Here is the black ray. It is slanted." Update the list.

**E2-46 · Polish.** Small leftovers, each one line:
- "They are the same, so 0° apart." (`AnglesAreTurns.tsx:583`) → "They are the same size. The answer is 0."
- Test "Which is true about this turn?" (`AnglesAreTurnsTest.tsx:63`) → "…about this angle?" (as Practice).
- Test "The black ray is not on 0." (`MeasureWithAProtractorTest.tsx:85`) → "…not on a 0." (as the Watch).
- "Yes! Jo read it well." (`MeasureWithAProtractor.tsx:274`) → "Yes! Jo read the numbers whose 0 is on the black ray."
- The slanted Practice says to put the protractor on first twice: story "The black ray is slanted. Put the protractor on it first." + prompt "First put the protractor on." (`DrawAnAngle.tsx:371`, `:243`). Change the story to "The black ray is slanted."
- "Read the other color's number" (`DrawAnAngle.tsx:395–396`, `MeasureWithAProtractor.tsx:349`) → "Read the number in the other color."
- The draw miss line "Count up by tens, then by ones to 47." (`ProtractorTool.tsx:213`) → "…then the small marks to 47." (the taught cue).
- By eye: "Turn the violet ray back a little." when the ray starts 60° past (`ProtractorTool.tsx:209`, start at `drawStart`) → "Turn the violet ray back."
- "180 is the degrees in a half turn." (`AnglesAreTurns.tsx:613`) → "A half turn is 180°. Each angle is 30°."
- An angle under 10°: the caption "Then count the small marks: 1, 2, and on to 7." has no tens step before it (`u2Scenes.tsx:122`) → "Count the small marks: …" when there are no tens.

## 4. What's working well

- **Length:** 0 of 686 strings are over 18 words. The median longest sentence is 5–7 words.
- **Degrees:** the voice is now right everywhere I listened: "1 degree", "a 35 degree angle", "the 180 degree line", "one three-hundred-sixtieth", "blank degrees". "n" is "en". Angle A is "Angle eigh" (the shared letter-A spelling, said "ay").
- **Claims:** they read naturally ("Mia wants a 148° angle. She draws her ray to dot D. Do you agree with Mia?"). Sam's three slip reasons are each true and short ("Right! 118 + 47 = 165, not 175.").
- **Wrong-scale reasons:** they keep one wording across Watch, hints, Tests and the draw tool ("…They start at the other end. Count from the 0 on the black ray.").
- **No answer typed in another question:** in 300 sittings of every Test, no question printed a number another question asks you to type. The a/an helper covers every "a m° angle" template.

## 5. Out of my lane (for the curriculum checker)

- Unit 1 Check Q1: a first miss (25) before watching plays the Watch step "A quarter turn is 90 degrees.", which is the Check's answer (`lookFrom: exDeg.at.quarter`, `LOOK.quarter`).
- At 820 wide, the unit tab bar at the top scrolls sideways (see the screenshots); a student may not see Unit 4's tab.
- Unit 3 "Right and straight": the Yes case of "Is a k° angle a right angle?" always prints 90°, so it checks only the definition.

## 6. Guideline gaps (proposed text; not edited)

- **checklist.md → Also check → Captions and work lines** (all grades, read-aloud labs; from MG8 Angles E2-39): "A Watch step's `work` line is read aloud after its caption. A caption that already says the equation makes the voice say it twice; put the equation in one of them."
- **math-language-traps.md §8** (all grades; from MG8 Angles E2-37): "A letter label before a bare verb ('does dot A make', 'does shape A need') is read as the word 'a' unless the verb is in `AFTER_LETTER`. Print every 'dot X'/'Angle X' template with X = A and check `speakableText`."
- **math-language-traps.md §7** (grades 3–5; from MG8 Angles E2-38): "A door opens about 90°–110° and swings, it doesn't turn. Use a sprinkler or a spinner arrow for bigger turns."

## 7. What I could not check

- Real iPad voices. Speech was checked with `speakableText` and a stub; "eigh" for the letter A depends on the voice.
- Real finger drags (draw tool, protractor). Unit 2 and Unit 3 Checks were read in code, not walked.
- Practice and Checks at 1180×820 (only 820×1180 was walked).
