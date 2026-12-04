# MG5 Extending Addition & Subtraction: round 1 fixes (2026-12-03)

- Input: `round-1-merged.md` (with `round-1-curriculum.md`, `round-1-english.md`).
- Scope: Units 2–5, the shell's Home line, and the Module Test (Units 2–5 questions come from the unit Test files). No Unit 1 file was touched. The lab and unit titles were not changed. No shared file, other lab, LAB_STATUS, glossary or rule file was edited. Nothing was committed.
- Paths below are under `pel-sr-ims/src/pages/math-levels/MG5/ExtendingAdditionAndSubtractionLab/` unless they say otherwise. Every change has a `Round 1 (ID)` comment in the code. Search for it to find each one.

## Summary

| Result | Count | IDs |
|---|---|---|
| Fixed | 46 | All 7 Majors (C1-01, C1-02, C1-03, C1-04, C1-06, E1-14/15/16/23 merged in), all Minors except E1-01 and C1-11c, all Polish except C1-16 |
| Partly | 2 | E1-01 (Home line + Practice titles done; lab/unit titles wait for Mr. Lee), C1-11 (a, b done; c skipped as agreed) |
| Not fixed (waiting) | 2 | E1-28, C1-16 (the Module Test's Unit 1 questions: Mr. Lee's Unit 1 decision) |

## Items

### Majors

| ID | Result | What changed | Where |
|---|---|---|---|
| C1-01 + E1-15 | Fixed | New `drawJudge()`. It picks the verdict first (Yes / too big / too small, ⅓ each). Then it redraws until the true sum is ≤ 999 and the claimed answer is 100–999 and is not a whole hundred. Used by Practice, the Unit 4 Test and the Module Test (the Module Test imports it). Brute force: 0 printed numbers outside 0–1000. | `logic.ts:336–352`; `units/AddSubtractWithin1000.tsx:817`; `units/AddSubtractWithin1000Test.tsx:121` |
| C1-02 | Fixed | New lab-local `wordFirst(visual, steps)`. Half the draws of every Practice bucket show words only. The picture (blocks or number line) comes in as help after a miss, a hint or Show me. Measured at 46–54% bare per bucket. | `diagrams/Moves.tsx:895`; U2 `MentalMathTenHundred.tsx:484, 548`; U3 `AddingFourTwoDigitNumbers.tsx:492, 562`; U4 `AddSubtractWithin1000.tsx:570, 796, 837`; U5 `ExplainingStrategies.tsx:489, 567, 659` |
| C1-03 + E1-23 | Fixed | **U4:** new `breakFirst` choice step (a ten / nothing / a hundred) and `enoughTens` Yes/No step. sub3 mixes break a ten (1/5), no break (2/5) and break a ten then a hundred (2/5). "Break a hundred" Practice draws are half tens-short and half enough-tens. "Zero tens" draws are half "ones short" (break a hundred first) and half "enough ones" (take the ones, then "Are there enough tens?" No). This last mix was added after the first full brute-force run, which found "Are there enough tens?" at No 70%. The place frame asks a random place (h/t/o). sub2 never takes away 0 ones. **U5:** the trade judge is "Did the amount change?" (No) ⅓ of the time. The other ⅔ is "Is 4 tens and 13 ones the same as N?" (Yes 75%, else N ± 10), so Yes/No is about 50/50 for the step. "Did the number change?" → "Did the amount change?" everywhere. Splits are under Verification. | `units/AddSubtractWithin1000.tsx:599–634, 651–790`; `logic.ts:297, 310–333`; `units/ExplainingStrategies.tsx:74, 456` |
| C1-04 | Fixed | **Test:** `whatWrongQuestion` draws the written-wrong answer (713 → "To make a new ten") or the new ten left out (73 → "To count the new ten"), half each. "To add the tens" is false for both. **Practice:** when the claim is wrong, critique adds a 4th step, "What did Mia forget?", with the same three choices. The wrong claim's line no longer names the mistake before it is asked. | `units/ExplainingStrategiesTest.tsx:154–183`; `units/ExplainingStrategies.tsx:580–660` |
| C1-06 + E1-14 + E1-16 | Fixed | New `flipOf`/`takeWhy`. The flip mistake now says "Not 7 − 2. Break a ten. Then do 12 − 7." (with zero tens: "Break a hundred, then a ten."), and the tens follow the same pattern. "flip" was removed. In the why-map, "You broke a ten. Now there are N tens." is assigned last, so 45 gets the reason that fits. Hints read "Start at 12. Take away 7." (operation order). | `units/AddSubtractWithin1000.tsx:44–80, 131, 645, 695` |

### Minors

| ID | Result | What changed | Where |
|---|---|---|---|
| C1-05 | Fixed | `drawSub2` and `drawSub3` never draw 0 ones in the number taken away. `enoughOnes` says "No ones" when the first number has 0 ones. | `logic.ts:297`; `units/AddSubtractWithin1000.tsx:591` |
| C1-07 | Fixed | Check Q3 (403 − 158): the show-it is a still picture of this step, with the empty tens spot ringed on a wrong answer or Show me. It no longer plays "Break a hundred". | `units/AddSubtractWithin1000.tsx:251` |
| C1-08 | Fixed | Estimate Practice: a 1st miss or the hint rings the dot only. A 2nd miss or Show me lights the hundred. | `units/AddSubtractWithin1000.tsx:875` |
| C1-09 | Fixed | U2 − 10 / − 100 Practice and the claim problem ring the piece that will go (the last stick or flat) on the before picture. The picture moves to the after state only at Show me or when done. | `units/MentalMathTenHundred.tsx:386–400, 553` |
| C1-10 + E1-17 | Fixed | U2 Check Q2 follow-up is now 500 − 10 (not 300 − 10, whose 290 was on screen). U5 Check Q3 order: 35 + 49 → "Do they have the same total?" → 49 + 35. U5 Practice order follows the same order (sum → judge → sum). U4 Check Q3 and the zero-tens place frame no longer say "No tens to break" before that step. Brute force checks that no later answer is printed earlier (results below). | `units/MentalMathTenHundred.tsx:128`; `units/ExplainingStrategies.tsx:164, 503`; `units/AddSubtractWithin1000.tsx:257, 282, 725` |
| C1-11 (a) | Fixed | U2 Watch has a new "900 + 100" tab ("10 hundreds make 1000"). The Now you try stepper goes to 1000, and its + buttons stop there. | `units/MentalMathTenHundred.tsx:257, 328` |
| C1-11 (b) | Fixed | U4 Watch has a new "Too big?" tab: 178 + 409, Ben got 887. Three claim frames ("Is 887 close to 600?" → "No… It is too big." → "178 + 409 = 587. That is close to 600."). | `units/AddSubtractWithin1000.tsx:30, 398`; `diagrams/Moves.tsx` `aboutFrames(…, claim)` |
| C1-11 (c) | Skipped (agreed) | No take-away "why" in U5. Noted for Mr. Lee (2.NBT.9 says addition and subtraction). | none |
| C1-12 | Fixed | New `onesFactHint`/`onesFactWhy`. Over 10: "Keep 7 whole. Fill its ten. Then add the rest." The near-miss reason is "7 + 3 is 10. Then 3 more." Used in U3, U4 and U5 Check + Practice ones steps. | `logic.ts:29–48`; `units/AddingFourTwoDigitNumbers.tsx:91, 416`; `units/AddSubtractWithin1000.tsx:190, 521`; `units/ExplainingStrategies.tsx:111, 609` |
| E1-02 | Fixed | "side by side" is gone from student text. Feedback now says "You wrote 7, then 13: 713." | U3 `:458`, U4 `:563`, U5 `:415, :624` and the Check whys |
| E1-03 | Fixed | When the answer is No, the praise starts "Right! …" (e.g. "Right! Only 2 ones…", "Right! Mia did not make a new ten. It is 83."). | `units/AddSubtractWithin1000.tsx:226`; `units/ExplainingStrategies.tsx:82` |
| E1-04 | Fixed | `vocabulary.md` updated: *digit* is known from Place Value; new "avoids" rows (side by side, flip, in his head, dashed, "Did the number change?", "Which ones make 10?"); *subtract* note; the new-tens frame matches Practice. | `_planning/Grade-2/ExtendingAdditionAndSubtractionLab/vocabulary.md` |
| E1-05 | Fixed | "in his head" → "{name} finds n ± d." | `units/MentalMathTenHundred.tsx:560` |
| E1-09 | Fixed | "Look at the ones. Which two make 10?". *Ones* is always a place, never a pronoun (Check Q4, Practice findTen, Test). | `units/AddingFourTwoDigitNumbers.tsx:35, 548`; `units/AddingFourTwoDigitNumbersTest.tsx:106` |
| E1-10 | Fixed | The new-tens line is true at every value. "20 ones make 2 new tens"; for 1 left: "1 one is still left. Make another ten." | `units/AddingFourTwoDigitNumbers.tsx:436` |
| E1-11 | Fixed | Explore key lines: U3 Watch "…22 ones make 2 new tens and 2 ones. 40 + 22 = 62."; U4 Watch add ends "300 + 80 + 13 = 393"; key ideas rewritten (U2, U4). | `units/AddingFourTwoDigitNumbers.tsx:297`; `units/AddSubtractWithin1000.tsx:364` |
| E1-12 | Fixed | Singular/plural helpers (`onesW`, `tensW`, `hundredsW`) everywhere a count is generated. The brute force found the "1 tens" in the tens-flip line, now fixed. | throughout; `units/AddingFourTwoDigitNumbersTest.tsx:67` |
| E1-18 | Fixed | "Does it make sense?" names who: "Ana adds 312 + 279 and gets 891. Does it make sense?" | `units/AddSubtractWithin1000.tsx:330, 853` |
| E1-19 | Fixed | "How many ones does 62 have?" → "62 = 6 tens and ☐ ones." (Place Value's frame). | `units/AddSubtractWithin1000Test.tsx:78` |
| E1-20 | Fixed | Estimate wording without hidden relative clauses: "Look at the dot. Which hundred is it close to?"; Test: "a + b. Each number is close to a hundred. Add those hundreds. About how much?" | `units/AddSubtractWithin1000.tsx:38`; `units/AddSubtractWithin1000Test.tsx:109` |
| E1-24 | Fixed | Practice title "Same total?" (true for every draw; half are not a swap). | `units/ExplainingStrategies.tsx:569` |
| E1-25 | Fixed | "Sam's way" lines are about the example, not a "when" rule: "The ones made 15. Did Sam's way still work?"; twin "Can Sam add 16 + 21 + 32 his way too?" | `units/ExplainingStrategies.tsx:246` |
| E1-01 | Partly | Home line: "…Add and take away to 1000. See why it works." U2 Practice titles and problem-type label: "Add or take away 10 or 100". U4 Practice: "Take away within 100 / 1000", type label "Take away". **Lab and unit titles unchanged (wait for Mr. Lee).** | `MG5/MG5_ExtendingAdditionAndSubtractionLab.tsx:89`; `units/MentalMathTenHundred.tsx:604`; `units/AddSubtractWithin1000.tsx:799, 889` |
| E1-28 + C1-16 | Not fixed (wait) | Module Test Unit 1 questions untouched. | `units/ModuleTest.tsx` |

### Polish

| ID | Result | What changed | Where |
|---|---|---|---|
| C1-13 | Fixed | U3 `drawMany` spreads the tens wider and never draws a ones sum equal to a number on screen (also findTen). The "many ones" draws skip 22/33 (the frame would print its own answer). `drawSub2`/`drawSub3` skip a = 2b. The ones left are never 0 or equal to the ones taken away (A.o = B.o or 2·B.o). The zero-tens frame skips equal hundreds/ones digits (202). | `logic.ts:209–261, 297, 321–324` |
| C1-14 | Fixed | `tensAfterBreakQuestion` deleted. Stray `screenshots$1.png` deleted. The new-tens step uses the Check frame "23 ones make ☐ new tens and 3 ones." in Practice and the Test. | `units/AddSubtractWithin1000Test.tsx:91`; `units/AddingFourTwoDigitNumbers.tsx:429`; `units/AddingFourTwoDigitNumbersTest.tsx:60–67` |
| C1-15 | Fixed | U4 Now you try: switching to Take away moves the first number up to 120; switching to Add caps it at 989. | `units/AddSubtractWithin1000.tsx:433` |
| E1-06 | Fixed | "1 less hundred" → say the count ("Now there are 4 hundreds."). | `units/MentalMathTenHundred.tsx:434` |
| E1-07 | Fixed | "How many tens?" (could mean 48) and "that place" reworded; showMe is direction-specific. | `units/MentalMathTenHundred.tsx:200, 432, 470, 597` |
| E1-08 | Fixed | Two Test hints made specific: "Look at the number you add or take away." and "Are there 10 tens now?" / "Are there any tens?" | `units/MentalMathTenHundredTest.tsx` |
| E1-13 | Fixed | "50 and 8 more ones."; title `Add ${n} numbers`; goal "Add 2, 3 or 4 numbers like 38." | `units/AddingFourTwoDigitNumbers.tsx:450, 495, 593` |
| E1-21 | Fixed | No "(2-digit)"; Now you try labels "Add" / "Take away" (not "+ Add"). | `units/AddSubtractWithin1000.tsx:439, 799` |
| E1-22 | Fixed | "empty spot", not "dashed"; "Put 300, 70 and 8 together."; "No ones"; "take away in a place". | `units/AddSubtractWithin1000.tsx:546, 591, 722, 897, 903`; Test `:36` |
| E1-26 | Fixed | "Do they have the same total?" (two sums), in Practice and the Test. | `units/ExplainingStrategies.tsx:535`; `units/ExplainingStrategiesTest.tsx:99` |
| E1-27 | Fixed | "Mia writes 46 + 38 = 714. Is she right?" (says what Mia wrote). | `diagrams/Moves.tsx:276`; `units/ExplainingStrategies.tsx:296` |

## Decisions I made (please check)

1. **The Unit 2 problem-type label now says "take away"** ("Add or take away 10 or 100"), the same as the Practice titles. The unit's own title still says *subtract* and waits for Mr. Lee.
   Where: Unit 2 → Practice → the problem-type chip. `units/MentalMathTenHundred.tsx:604`.
2. **Unit 5 "Same total?" order: first sum → "Do they have the same total?" → second sum** (Check Q3 and Practice). The old order asked the second sum right after the first, so the answer was just copied. Now the student says the total stays the same before typing it. The second sum still equals the first by design: that is what the student is using.
   Where: Unit 5 → Check Q3 (35 + 49), and Practice "Same total?". `units/ExplainingStrategies.tsx:164, 503`.
3. **"What do you break first?" is never asked when only the tens are short.** In 482 − 191 a student could defend "a hundred" as the first thing broken. So sub3 mixes break a ten / no break / both, and the tens-short-only problems ask "Are there enough tens?" instead. In the zero-tens bucket, the enough-ones draws (405 − 132) skip "break first" for the same reason.
   Where: Unit 4 → Practice → Take away. `units/AddSubtractWithin1000.tsx:651–700`.
4. **The Unit 5 "What did Mia forget?" step uses the two addition mistakes only.** These are: wrote 713 → "To make a new ten"; wrote 73 → "To count the new ten". The take-away flip was not added, because the take-away "why" (C1-11c) was skipped.
   Where: Unit 5 → Practice → "Is she right?" problems when she is wrong. `units/ExplainingStrategies.tsx:580`.
5. **Words only first, half the time, in every Practice bucket** (not only the buckets that have a no-picture Test kind). That keeps each bucket matching its Test, and the picture still comes as help. This is lab-local (`wordFirst`); see "To move to shared later".
6. **The Unit 2 "Is he right?" claim no longer uses the glued mistake** (e.g. 1002 for 902 + 100). It printed 4-digit numbers over 1000. The wrong claim is now the other place (± 10 ↔ ± 100).
   Where: Unit 2 → Practice → claim problems. `units/MentalMathTenHundred.tsx:542`.
7. **Deleted `screenshots$1.png`** from the review folder, as the merged list said.
8. **The Unit 4 goal reads "Find about how much two numbers make."** The words "a sum" were flagged by the English check as a homophone, so they were reworded.
9. **Unit 5 trade judge mix:** ⅓ "Did the amount change?" (always No: a trade never changes the amount), ⅔ "Is … the same as N?" (Yes 75%). Together the step's Yes/No is about 50/50. A single question type can't vary "Did the amount change?" honestly.

## To move to shared later

- `wordFirst(visual, steps)` (`diagrams/Moves.tsx:895`): a Practice "words first, picture as help" switch. Belongs in `shared/engine` beside `pointing()`. While the picture is held back, the visual box shows an empty dashed frame (see `screenshots/r1-u4-practice-wordfirst-820.png`). A shared version should hide the box until help is asked for.
- `onesFactHint` / `onesFactWhy` (`logic.ts:29–48`): the MG2 make-a-ten hint for any one-digit pair. Useful in every lab that adds ones.
- `flipOf` / `takeWhy` (`units/AddSubtractWithin1000.tsx:44–80`): take-away mistake reasons, including the why-map collision order (C1-06 rule proposal 3).
- Carried from round 0: `StillFrame`, `ShowPlay`, `planVisual`, the `pv()` place-colored text helper and the `onesW`/`tensW`/`hundredsW` plural helpers.

## Verification

- `npx tsc --noEmit -p tsconfig.app.json`: 0 errors (run after the last edit).
- `npx eslint` on the lab folder + shell: 0 errors, 40 warnings (all pre-existing kinds: unused disable directive, hooks deps).
- `npx vite build`: passes.
- **Brute force** (esbuild bundle + `renderToStaticMarkup`; every Practice bucket, every unit Test and the Module Test; 1000 draws each (re-run after every draw change; last full run 1000, final check 300)). Results:
  - **Numbers out of range:** 0. No printed number is outside 0–1000.
  - **Forbidden words** (carry, borrow, regroup, column, round, flip): 0 in Units 2–5. The only hit is the Module Test's Unit 1 question q3 ("First subtract 2 to reach the ten below…"). It is out of scope (E1-28).
  - **Repeated prompts in a Test sitting:** 0 in the Unit 2, 4 and 5 Tests and the Module Test. In the Unit 3 Test, 1 sitting in 1000 had two questions with the same printed prompt: a chance repeat of a small random draw.
  - **Answer shown before it is asked:** no real leak in Units 2–5. Every flag was checked and is one of these:
    - A title or label number, e.g. "10" in "Add or take away 10 or 100".
    - A number-line end label.
    - Digits of two labels run together by the text scrape.
    - An answer equal to a number in the problem: 200 − 100 = 100; the ones sum 10 or tens sum 100 printed as a place name.
    - A take-away ones answer (1–9) matching a digit in another label.
    - The student's own earlier correct answer in "Same total?" (decision 2).
    - The Module Test q3 items are Unit 1 (out of scope).
  - **Decision-step splits** (right answer share):

| Decision step (Practice, pooled over the unit's buckets) | Split |
|---|---|
| U2 "Is he right?" (claim) | Yes 49 / No 51 |
| U2 "Which place changes?" | tens 50 / hundreds 50 (each bucket is one place; the Test mixes them 48/52) |
| U4 "Are there enough ones?" | Yes 53 / No 47 |
| U4 "Are there enough tens?" | Yes 44 / No 56 (sub3 60/40, break-a-hundred 42/58, zero-tens enough-ones draws always No) |
| U4 "What do you break first?" | a ten 42 / nothing 26 / a hundred 32 (sub3: a ten 60, nothing 40) |
| U4 "Does it make sense?" | Yes 34 / too small 30 / too big 36 (Test 32/33/35) |
| U5 trade judge (both question kinds) | Yes about 49 / No about 51 ("Did the amount change?" always No, ⅓; "Is … the same as N?" Yes 73, ⅔) |
| U5 "Do they have the same total?" | Yes 50 / No 50 |
| U5 "Is she right?" | Yes 51 / No 49 |
| U5 "What did she forget?" | make a new ten 51 / count the new ten 49 (Test 50/50) |
| Words only at first (every Practice bucket) | 46–54% |

- **Headless Edge screenshots** (one per call, in `screenshots/`). All checked:
  - `r1-u2-minus-ring-820.png`: − 10 rings the going stick on the before picture.
  - `r1-u2-explore-tabs-1024.png`: the 900 + 100 tab.
  - `r1-u4-explore-tabs-1024.png`: the "Too big?" tab.
  - `r1-u4-toobig-frames-820.png`: the claim frames.
  - `r1-u4-estimate-help-820.png`: the dot ringed after a 1st miss.
  - `r1-u4-check-q3-show-820.png`: the still with the empty tens spot ringed.
  - `r1-u4-practice-wordfirst-820.png`: words first; shows the empty dashed box.
  - `r1-u4-practice-sub3-820.png`: break first.
  - `r1-u5-order-judge-820.png`: both pictures for "Do they have the same total?".
- The temporary harness files were deleted.

## Noticed, not fixed

- **Module Test Unit 1 items** (q3/q4) print their answers in the prompt ("2 + 8 = 10. What is 10 − 8?") and use "subtract". They wait on Mr. Lee's Unit 1 decision (E1-28, C1-16).
- **Low-risk coincidence:** a ones sum of 10, or a tens sum of 100, can match a place name or a value printed elsewhere. (The take-away case, ones left = ones taken, was fixed in the last pass.)
- **U4 "both" take-aways:** the "tens now" answer can equal the "ones now" the student typed two steps earlier (821 − 124: 11 ones, then 11 tens). Both are "N and 10 more", so it is the student's own answer, not a leak. Left as is.
- **The empty dashed visual box** shows when a word-first Practice problem holds the picture back. Hiding it needs a shared change.
- **The help ladder was not walked in the browser with spoken-text logging.** The shared engine is unchanged, and the lab's hint/showMe/diagnose text was checked by the brute force.
- **The Unit 5 Test `orderSame`** can draw a changed number a2 that is a multiple of 10 (e.g. 30). It is harmless, but it differs from Practice.

## For Mr. Lee

- E1-01: the lab and unit titles still say *subtract* (the English report's §6 item 5 proposes teaching "Take away is also called subtract" first).
- E1-28 + C1-16: the Module Test's Unit 1 questions (drop / recall-only / keep).
- C1-11c: no take-away "why" in Unit 5 (2.NBT.9 names both).
- Rule proposals: curriculum §7 (4 sentences) and English §6 (5 sentences). They are not added to any rule file.
