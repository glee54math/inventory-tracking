# MG8 Angles & Protractor: English review, round 1

- **Lab:** MG8 Angles & Protractor (`AnglesAndProtractorLab`), rebuilt 2026-12-17 (round 0)
- **Round:** 1 (full review) · **Date:** 2026-12-17 · **Reviewer:** math-lab-english-checker
- **Grade assessed:** 4th (`grade-4.md`); text read alone checked against 3rd (`grade-3.md`). Read-aloud is on; any age; alone on an iPad.
- **Read:** shell `MG8/MG8_AnglesAndProtractorLab.tsx`, `apKit.tsx`, `diagrams/u1–u4Scenes.tsx`, `diagrams/ProtractorTool.tsx`, all 4 units, their Tests, the Module Test. `*Old.tsx` files were skipped (not listed).
- **How:** `english-check.cjs --grade 4` on the new files (631 strings, 0 over 18 words, 19 flags, all read). Every Practice kind run 400 times and every Test / Module Test question 300 / 200 times through Vite SSR (scratch script), with one printout for each sentence pattern. Headless Edge (port 9353): wrong-answer walks on Unit 1 Check Q1 and Unit 4 Check Q1–Q2 with the voice recorded, and Practice "Turns" and "Stories" opened 4 times each. Screenshots: `screenshots/round-1/e-*.png`.

## 1. Verdict

**Not ready: 1 Blocker and 7 Major findings.** Sentences are short and plain (0 of 631 over the limit), but some generated text is false or broken. The biggest problem: a Unit 1 Practice story says the minute hand "turns the short way" when the answer is a three-quarter turn (12 → 9, 9 → 6). A student who reads carefully answers 90 and is marked wrong. The Unit 4 stories also have broken grammar ("How many degrees has it open in all?"), on the Unit Test and Module Test too.

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / home | Strong (0%) | Strong | OK ("Mixed", hero gives a Check answer) | n/a | Strong | Strong |
| Unit 1 Angles Are Turns | Strong (0%) | Weak (false story, prompt doesn't match its story, "more than the black ray") | OK (three names for the 1° idea) | Weak | Weak ("1 degrees", "1 over 360") | Strong |
| Unit 2 Measure with a Protractor | Strong (0%) | OK | OK ("neither", "the trap") | n/a | OK | OK (Compare ways story is 4 sentences + 4 steps) |
| Unit 3 Draw an Angle | Strong (0%) | OK (steps out of order) | OK | n/a | OK ("a 80° angle", "N degrees angle") | Strong |
| Unit 4 Add & Find | Strong (0%) | Weak (story grammar) | OK | Weak (story pool) | Strong | Strong |
| Module Test | Strong (0%) | Weak (it uses the Unit 4 story and the "You drew" item) | OK | Weak | OK | Strong |

## 3. Findings

### All units / shell

**E1-01 · Major · Needs Mr. Lee's decision.** "Right!" as praise in a lab about right angles.
- **Where:** `units/MeasureWithAProtractor.tsx:187` (Check Q4), `:271`, `:292`; `units/AnglesAreTurns.tsx:464`, `:494`; `units/DrawAnAngle.tsx:159`, `:291`, `:337`, `:365`; `units/AddAndFindAngles.tsx:136`, `:333`. It shows up in roughly 1 of 2 acute-or-obtuse steps (every obtuse one) and every right "No" on a claim.
- **Text:** "Right! Jo is not right. Read the numbers whose 0 is on the black ray." / "Right! It is more than a right angle." / "Right! 145° is more than 90°."
- **Breaks:** grade-4.md → Watch for ("Right" angle vs. right side vs. correct answer); traps §1 (right); this lab's own vocabulary.md note ("we write 'Is Kai right?' only for claims").
- **The problem:** "Right! It is more than a right angle." uses "right" in two meanings in one breath. "Right! Jo is not right." sounds like it contradicts itself. The house rule ("Right!" for a right No) clashes with this lab's main word.
- **Rewrite (proposed):** in angle labs, praise for a right pick is "Yes!" ("Yes! 145° is more than 90°.", "Yes! It is more than a right angle."). For a right No on a claim: "Yes, you are right. Jo is wrong. Read the numbers whose 0 is on the black ray." Keep "Is Jo right?" as the claim question. Grade scope: grades 4–5 angle labs (MG8 Lines, MG8 Angles & Protractor, later geometry).

**E1-02 · Major.** The voice says "1 degrees", "1 over 360" and "N degrees angle".
- **Where:** Unit 1 Check Q1 follow-up `units/AnglesAreTurns.tsx:190`, `:198`, `:201` (heard: "1 degrees is 1 over 360 of a full turn."). The Watch says the same fact as "1 degree is 1 three-hundred-sixtieth of a full turn" (`:66`). Key Idea `:553` ("1 degree, 1 degrees"); "Each one is 1°." / "Each small mark is 1°." (`units/MeasureWithAProtractor.tsx:254`, `diagrams/ProtractorTool.tsx:196`); oneDegree k = 1 "How many 1° angles fill a quarter turn?" (`:526`, Test Q7 `AnglesAreTurnsTest.tsx:93`); every "a ${m}° angle" (about 20 templates, listed under E1-03).
- **Breaks:** traps §8 (symbols the voice must say); grade-4.md → Math words (degree is new this year, so the voice must model it correctly).
- **Recorded in Edge:** after tapping 1/360 the voice said `"1 degrees is 1 over 360 of a full turn."`.
- **Rewrite:** a shared fix in `mathSpeech.ts`: "1°" → "1 degree", and "N° " before a noun → "N degree" ("a 35 degree angle"). Until then, add `data-tts-say` / `speak` here. For the fraction, keep the Watch's words: `speak: "Yes! 1 degree is 1 three-hundred-sixtieth of a full turn."`. The choice buttons are spoken "1 over 360" / "one hundredth" / "1 over 90", so give them `data-tts-say` too ("1 three-hundred-sixtieth", "1 hundredth", "1 ninetieth").

**E1-03 · Minor.** "a" before a number said with a vowel sound: "Is a 85° angle acute or obtuse?", "Draw a 80° angle.", "a 18° angle", "a 11°".
- **Where:** `units/AnglesAreTurns.tsx:462`; `AnglesAreTurnsTest.tsx:112` (Test Q10, Module Q5); `units/MeasureWithAProtractor.tsx:290`; `units/DrawAnAngle.tsx:235, 244, 264, 291, 327, 337, 345, 365, 370, 388`; `DrawAnAngleTest.tsx:30, 32, 33, 54, 73, 98`; `diagrams/u3Scenes.tsx:39`. It happens whenever the number is 8, 11, 18 or 80–89 (about 1 draw in 15).
- **Breaks:** checklist → Also check (a/an fits the noun).
- **Rewrite:** a helper `aN(m)` → "an" for 8, 11, 18, 80–89 (and 800s): "Is an 85° angle acute or obtuse?", "Draw an 80° angle."

**E1-04 · Minor.** "the trap" in student text.
- **Where:** `units/MeasureWithAProtractor.tsx:350` wrap-up "The 110 on the other numbers is the trap."; `units/DrawAnAngle.tsx:371` explain "160. That is the trap: those numbers start at the other end."
- **Breaks:** grade-4.md → Math words (a teacher's word, not taught); english-learners.md (one word per idea).
- **Rewrite:** "The 110 on the other numbers is not the angle." / "160. Those numbers start at the other end, so 160 is not the angle."

**E1-05 · Minor.** The lab home's big title states Unit 1 Check Q1's answer.
- **Where:** `MG8_AnglesAndProtractorLab.tsx:102`: `<h1>A quarter turn is 90°</h1>`. Check Q1: "A full turn is 360°. A quarter turn is ☐°."
- **Breaks:** checklist §3 Giveaways (a title).
- **Rewrite:** "Angles are turns" or "How big is a turn?".

**E1-06 · Minor (shared shell; suggest Skip for this lab, decide for all labs).** "Only Mixed problems give stars."
- **Where:** `MG8_AnglesAndProtractorLab.tsx:130` and the Practice note under the tabs.
- **Breaks:** traps §1 ("mixed" = mixed number in 4–5). There are no mixed numbers in this lab, so the risk here is low. It's the same in every lab.

**E1-07 · Polish.** One name for the black ray: "Those numbers do not start at our ray." (`diagrams/u2Scenes.tsx:113`); "That is why you count from the 0 on your ray." (`units/DrawAnAngle.tsx:135`). → "…at the black ray." / "…from the 0 on the black ray."

### Unit 1: Angles Are Turns

**E1-08 · Blocker.** The story says "the short way" for a three-quarter turn.
- **Where:** `units/AnglesAreTurns.tsx:395`, Practice "Turns", words-only draws. Seen in Edge: "The minute hand turns from 9 to 6. It turns the short way, like a clock." The answer is 270. The short way from 9 to 6 is 90°. This happens in 1 of every 3 minute-hand stories (q = 3). For q = 2 "the short way" means nothing, since both ways are a half turn.
- **Breaks:** checklist §3 Text vs. picture / Giveaways (a sentence that is false at some values); traps §3 (the words point the wrong way).
- **Rewrite:** the Test's wording (`AnglesAreTurnsTest.tsx:40`): "The minute hand turns from 9 to 6, the way a clock turns." Better for both: "The minute hand goes from 9 to 6. It turns forward, the way clock hands go."

**E1-09 · Major.** The prompt doesn't match its story, and the other mix gives the answer away.
- **Where:** `units/AnglesAreTurns.tsx:386` (prompt picked by its own coin) and `:393–396` (story picked by another coin). Words-only draws can show:
  - story "An angle is a half turn." + prompt "How many degrees did the minute hand turn?" (there is no minute hand);
  - story "The minute hand turns from 12 to 6…" + prompt "How many degrees is a half turn?" (the prompt names the turn the student should work out from the clock).
- **How often:** about 1 Turns draw in 4.
- **Breaks:** checklist → Also check ("a Practice title asks what its story asks"); §3 Giveaways ("a prompt that names the thing it asks about").
- **Rewrite:** tie the prompt to the story: minute-hand story → "How many degrees did the minute hand turn?"; "An angle is a half turn." → "How many degrees is it?".

**E1-10 · Major.** "An angle is 20° more than the black ray."
- **Where:** `units/AnglesAreTurns.tsx:445` (Practice "In between", words-only, L = 0: about 1 draw in 6). Hint `:446`: "It starts at the black ray, 0°."
- **Breaks:** grade-4.md → Grammar (a ray is not an amount); traps §4 (comparison language needs two amounts).
- **Rewrite:** "The violet ray turns 20° from the black ray. How many degrees is the angle?" (Out of my lane: the answer is the number in the question; see §5.)

**E1-11 · Major.** Three names for the 1° idea; the standard's term is never linked.
- **Where:** Watch: "tiny turn" (`:64–65`), "one-degree turns" (`:67–68`). Check Q4 `:271`: "An angle turns through 125 one-degree angles. It measures ☐°." Also nudge `:275`, praise `:278`, and the caption in `tFrames` `:344` ("It turns through 125 one-degree angles"). Practice tab "One-degree turns" asks about "5° angles". vocabulary.md says "one-degree angle" is taught in the Watch, but no Watch line says it.
- **Breaks:** README idea 5 / english-learners.md (one word per idea in a unit); checklist §3 Untaught words. 4.MD.5b's term is "one-degree angle", so it should be taught, once.
- **Rewrite:** add one Watch line after "Each tiny turn is 1 degree.": "A 1° turn makes a one-degree angle." Check Q4: "An angle is made of 125 one-degree angles. How many degrees is it? ☐°" (an angle doesn't "turn through angles"). Caption: "The violet ray turns through 125 one-degree angles: 125°." Update vocabulary.md.

**E1-12 · Minor.** "Angle A's rays get 3 times as long."
- **Where:** `:502` (Practice "Ray length").
- **Breaks:** traps §8 (no 's on a capital letter or a number; the voice reads "A's" unreliably).
- **Rewrite:** "The rays of Angle A get 3 times as long. Now Angle A is ☐°."

**E1-13 · Minor.** A hint starts with a lowercase letter: "a quarter turn is 90°. Add 55 more."
- **Where:** `:446`.
- **Rewrite:** capitalize the first letter (the code does this at `:527`): "A quarter turn is 90°. Add 55 more."

**E1-14 · Minor.** "90 = 90." as an explain line for a quarter turn.
- **Where:** `:388` (Practice Turns, q = 1); `AnglesAreTurnsTest.tsx:30` (Test Q1 review, Module Q1).
- **Rewrite:** when q = 1: "A quarter turn is 90°."

**E1-15 · Minor.** "How many degrees apart are they?" right after "Do not look at how far apart the tips are."
- **Where:** `:497`; `AnglesAreTurnsTest.tsx:78` (Test Q5, Module Q3).
- **Breaks:** checklist → "A taught cue keeps its words" (the lab uses "apart" for the trap it warns against).
- **Rewrite:** "Angle A is 60°. Angle B is 105°. How many more degrees is the bigger angle? (Type 0 if they are the same.)"

**E1-16 · Polish.** "Which is true?" with phrases that aren't sentences as choices ("between 0° and 90°"). `:437`. → "Which is true about this angle?" (the Test already says "…about this turn?").

### Unit 2: Measure with a Protractor

**E1-17 · Minor.** "Neither ray is on a 0."
- **Where:** `units/MeasureWithAProtractor.tsx:412` (Compare ways story); `diagrams/u2Scenes.tsx:147`, `:173`; `MeasureWithAProtractorTest.tsx:76` (Test Q8, Module Q10); tab label "Neither ray on 0 (two ways)" `:52`.
- **Breaks:** grade-4.md → Grammar (neither/nor is 5th; keep negatives rare); traps §6.5.
- **Rewrite:** "The black ray is not on a 0." (that is the fact that matters). Tab: "Black ray not on 0 (two ways)".

**E1-18 · Minor.** The reason after a wrong "Yes" points at a picture that isn't on screen.
- **Where:** `:185` (Check Q4, Yes/No has no picture): "Look at an angle with its black ray on the left. Which 0 is on it?"
- **Breaks:** checklist → "Lead-ins name only what is on screen".
- **Rewrite:** "Think of an angle with its black ray on the left. Is the 0 on that ray blue?"

**E1-19 · Minor (also Unit 4).** Compare ways reasons: one wrong reason is true and one right reason is false.
- **Where:** `:367–382` and `units/AddAndFindAngles.tsx:275–291`.
  - Unit 2 Way 2's wrong reason "I count up from 0." is true: reading the black ray at 30 is counting up from 0.
  - Unit 4 Count up's right reason "I add two small jumps." is false when the second jump is 80 ("From 40 to 120 is tens").
  - "I write just one number sentence." brings in a new name for "equation".
  - The reasons are "I …" sentences. Checklist → Preference buttons says "It …".
- **Breaks:** checklist §3 False distractors; Preference buttons; english-learners.md (synonyms).
- **Rewrite:** Unit 2 Way 2 wrong reason: "I turn the protractor." Unit 4 Count up right reason: "It jumps to a ten first, so the numbers are easy." Subtract right reason: "It is one equation."

**E1-20 · Polish.** "That is the other numbers' reading. Compare with 90." `:312` → "That is the reading on the other numbers. Compare with 90."

**E1-21 · Polish.** A ° sign after a number that is "not the angle": "The orange numbers show ☐ at the violet ray." with a ° box (`:343`); "What do the blue numbers show at the violet ray? ☐°" (`MeasureWithAProtractorTest.tsx:97`). Drop the ° suffix there (Unit 3's pick-a-dot step already does).

### Unit 3: Draw an Angle

**E1-22 · Major.** For a straight angle, the hint says to line the violet ray up with the black ray.
- **Where:** `units/DrawAnAngle.tsx:240` (hint) and `diagrams/ProtractorTool.tsx:194` (wrong-draw reason): "Line the violet ray up with the black ray." / "Turn the violet ray until it lines up with the black ray." Every 180° by-eye draw (about 1 benchmark problem in 4).
- **Breaks:** checklist §3 Text vs. picture. Laid on top of the black ray, the violet ray makes 0°; the student who follows the words exactly is wrong.
- **Rewrite:** "A straight angle is a straight line. Turn the violet ray to point the other way from the black ray." / "Your angle is not a straight line yet. Turn the violet ray until the two rays make one straight line."

**E1-23 · Minor.** The steps are told out of order: "Draw a 100° angle. Turn the violet ray by its big dot after you put the protractor on. Then tap Check."
- **Where:** `:235`; `DrawAnAngleTest.tsx:30` (Test Q3); `diagrams/u3Scenes.tsx:169` (Check Q3).
- **Breaks:** traps §3 (word order isn't the order you do it).
- **Rewrite:** "Draw a 100° angle. First put the protractor on. Then turn the violet ray by its big dot. Then tap Check."

**E1-24 · Minor.** A bare letter in praise: "Yes! B is a square corner."
- **Where:** `:180` (Check Q4).
- **Breaks:** checklist → Picture buttons ("in sentences say 'Picture A', never a bare 'A'").
- **Rewrite:** "Yes! Angle B is a square corner."

**E1-25 · Polish.** Show me "Watch: turn the ray until it fits." (`:242`) → "Watch: turn the violet ray until it makes a square corner." / "…a straight line."

**E1-26 · Polish.** "You drew a 47° angle. How many more degrees…" on a words-only item where nothing was drawn (`:291`; `DrawAnAngleTest.tsx:98`, Test Q9, Module Q15) → "An angle is 47°. How many more degrees would make a straight angle? ☐°"

**E1-27 · Polish.** "Dot A makes 130°." (`:366`; `DrawAnAngleTest.tsx:74`) → "Dot A makes a 130° angle."

### Unit 4: Add Angles and Find Missing Angles

**E1-28 · Major.** Story grammar is broken, and it is on the Tests.
- **Where:** `units/AddAndFindAngles.tsx:384–401` (Practice "Stories"); `AddAndFindAnglesTest.tsx:87–105` (Test Q9, Q10; Module Q20). The door shows up in 1 of every 3 stories. Seen in Edge:
  - "A door opens 59°. Then it opens 80° more. How many degrees has it **open** in all? Call it n."
  - "A door opens 152° in all. It has **open** 79° so far. How many more degrees will it **turn**?"
  - All pool items use the present perfect ("has it turned") and "opens … in all" as a finished event before "so far".
- **Breaks:** checklist → "Story pools carry their preposition / stored verb"; grade-4.md → Grammar (perfect tenses: keep rare, 5th); traps §5 / §9 ("in all").
- **Rewrite:** store the verb forms with the pool (`opens / open / opened`), past tense and in time order:
  - Add: "A door opens 59°. Then it opens 80° more. How many degrees did it open? Call it n."
  - Missing: "A door opens 152° in two turns. The first turn is 79°. How many degrees is the second turn? Call it n." (sprinkler / fan: "turns … in two turns").

**E1-29 · Minor.** Setting: "A fan turns 17°." A fan spins all the way around. The idea is the swinging head, and a child pictures the blades.
- **Where:** `:387`; `AddAndFindAnglesTest.tsx:90`.
- **Breaks:** traps §7 (background knowledge).
- **Rewrite:** "A desk fan turns its head 17°." or swap it for "A spinner arrow turns 17°."

**E1-30 · Minor.** n is used before the words name it.
- **Where:** Check Q4 `:157`: "This is a right angle. One part is 28°. What is n?". Compare ways story `:314`: "The whole angle is 120°. One part is 35°. Find n both ways."
- **Breaks:** traps §2 / grade-4.md Watch for ("the story names it first").
- **Rewrite:** "This is a right angle. One part is 28°. The other part is n. What is n? ☐°" / "…One part is 35°. The other part is n. Find n both ways."

**E1-31 · Minor.** A Look here line plays a Watch example with other numbers, without saying so.
- **Where:** `:28`, `LOOK.add` ("Look here. Add the parts to get the whole."). Heard in Edge after typing 10 for 35 + 45: "That subtracts. … Add the parts: 30 plus 45 is 75. The whole is 75 degrees." The student then hears "75" for a question whose answer is 80. Same pattern for `LOOK.missing` (50 + n = 120 for 60 + n = 150).
- **Breaks:** english-learners.md → "Name the example a pointer is about".
- **Rewrite:** "Look here. In this example, add the two parts to get the whole." / "Look here. In this example, write part + n = whole."

**E1-32 · Minor.** An equation inside a sentence: "Now it is open 25 + 40 = 65°."
- **Where:** `diagrams/u4Scenes.tsx:100` (Watch "A story").
- **Breaks:** traps §8 (an equation in its own sentence).
- **Rewrite:** "25 + 40 = 65. Now the door is open 65°."

**E1-33 · Polish.** "From 40 to 120 is tens." (`:300`) → "From 40 to 120, count by tens."

**E1-34 · Polish.** "A door is shut. Seen from above, it lies on the black ray." (`diagrams/u4Scenes.tsx:97`) → "Look down at a shut door from above. It lies on the black ray."

## 4. What's working well

- Length is excellent: 0 of 631 strings over 18 words. The median longest sentence is 6–7 words.
- The wrong-scale reasons are specific and short ("120 is on the orange numbers. They start at the other end. Count from the 0 on the black ray."). They also say the same thing everywhere.
- The ° sign is spoken as "degrees" through `speak` on nearly every Watch frame. The ☐ is "the blank", the letter is n ("Call it n."), and there is one checker name per unit.
- No "difference", no "per", no keyword teaching, no em dashes. Wrong-answer lines never state the answer box's number.
- Unit 2's "Count up from it: tens, then the small marks" uses the same words in the Watch, hints, Key Idea and Test review.

## 5. Out of my lane (for the curriculum checker)

- Unit 1 "In between", words-only, L = 0: the angle asked for is the number in the question (`AnglesAreTurns.tsx:445`).
- Unit 1 Test Q10 / Module Q5 asks "How far is 125° from a right angle?". Unit 1 Practice never asks it for an obtuse angle; only Check Q4 does, in other words.
- Unit 3 benchmark "Half of a straight angle is ☐°. Is it a right angle?" is always Yes (`DrawAnAngle.tsx:298`).
- Unit 1 Check Q1: the 2nd miss (25) showed only the reason; I saw no Look here or Show me step (Edge walk).
- In Edge, each first-miss reason was spoken twice in a row (Unit 1 Q1, Unit 4 Q1–Q2). It may be the recording stub, but it's worth a check with the real voice.

## 6. Guideline gaps (proposed text; not edited)

- **grade-4.md → Watch for:** "In angle labs (MG8 Lines, MG8 Angles & Protractor, grades 4–5) praise never starts with 'Right!'; use 'Yes!'. A right No on a claim: 'Yes, you are right. Jo is wrong.'" (if Mr. Lee picks E1-01).
- **math-language-traps.md §8:** "1° is said '1 degree'; 'N° angle' is said 'N degree angle'; a fraction with no fraction word (1/360) gets a `data-tts-say` ('1 three-hundred-sixtieth'). Fix in `mathSpeech.ts`." (MG8 Angles E1-02; all grades.)
- **checklist.md → Also check:** "A clock story names the direction as 'the way clock hands go', never 'the short way' (false for a three-quarter turn)." (E1-08; grades 3–5.) "A story pool stores each verb form it uses (opens / open / opened); print every template with every pool item." (E1-28; all grades.) "A by-eye straight-angle hint says 'point the other way … one straight line', never 'line it up with'." (E1-22; grades 4–5.)

## 7. What I could not check

- Real iOS / iPad voices (speech was recorded through a stub; the "1 degrees" and "1 over 360" readings come from `speakableText` and the recording).
- Real finger drags on the protractor and draw tool.
- Every Check question in the browser. I walked Unit 1 Q1 and Unit 4 Q1–Q2; the rest were read in code.
- Every Watch step spoken aloud (read in code, `speak` overrides checked).
