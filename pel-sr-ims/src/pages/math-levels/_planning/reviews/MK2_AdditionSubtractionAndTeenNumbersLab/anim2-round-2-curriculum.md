# MK2 Addition, Subtraction and Teen Numbers: new Explore moving pictures (Units 2, 3, 5), curriculum review round 2

- **Lab:** MK2 Addition, Subtraction and Teen Numbers (`MK2/AdditionSubtractionAndTeenNumbersLab`)
- **Round:** 2 (re-review of the "anim2" pass: carousels in Units 2, 3 and 5)
- **Date:** 2026-12-02
- **Grade band assessed:** K–1 (Kindergarten first-timers who can't read, iPad, audio-first; captions are spoken)
- **Inputs:** `anim2-round-1-merged.md` (Mr. Lee's decisions 1 and 2), `anim2-round-1-fixes.md`, `anim2-round-1-curriculum.md`
- **Assumed:** all MK2 adding counts on (Mr. Lee); take away counts what is left. The merged list chose count on for Unit 2 "Missing part" (C1-02).
- **Type check:** `npx tsc --noEmit -p tsconfig.app.json` from `pel-sr-ims`: exit 0, no errors.
- **Not done:** no browser run (no screenshots, nothing heard). Findings come from the code. No shared code changed in the round 1 fixes (`StoryPlayers.tsx` is MK2-only; nothing in `shared/` is newer than the fix report), so no other lab needed a check.

## 0. Status of last round's fixes

| ID | What was asked | Status | Evidence |
|---|---|---|---|
| C1-01 (decision 1) | Unit 2 "Two colors" counts on everywhere; new moving example | **Fixed** | Check 3 "4 are blue. 3 are orange." show-it counts on 5, 6, 7 with the 4 marked (`WordProblemsWithin10.tsx:105-116`); Look here "Start at the blue dots. Count on." (`:41`); carousel "Two colors" 6 + 3 (`:196-202`, `StoryPlayers.tsx:124-126`); try-it numbers the orange on from the blue (`:313`); Practice picture, hint and Show me count on (`:465-477`); Test hint "Start at {a}. Count on." (`WordProblemsWithin10Test.tsx:73`, also used by the Module Test); Key Idea (`:638`). No "count both colors" / "count them all" left in Unit 2. |
| E1-02 (decision 2) | Who has more: rows start apart, slide into line | **Fixed** | `CompareStepPlayer` (`StoryPlayers.tsx:326-337`): before Play, Ben's 4 dots stretch as far as Zoe's 7; on "Line them up." they slide under Zoe's. After a normal play it returns to the spread look, so the trap is seen again. |
| E1-01 + C1-07 | Pair counts say only the number; "Line them up." once | **Fixed** | `StoryPlayers.tsx:388` |
| E1-03 | More come Look-here starts at "2 more come." | **Fixed** | `lookFrom: 2` (`WordProblemsWithin10.tsx:185`). The orange dots fade in and slide in together on that step; still reads as "they come in". |
| E1-04 | U5 Look here "Count the dots left." | **Fixed** | `FastFactsWithin5.tsx:42` |
| C1-02 | Missing part hint and Show me count one way (count on) | **Fixed, small new problem (C2-01)** | Hint "Start at {a}. Count on to {total}.", Show me "Start at {a}. Count on: … That is {b} orange." (`:520-524`). See C2-01: the count ends on the total, not the answer. |
| C1-03 | Colored captions | **Fixed** | `StoryPlayers.tsx:109-139, 225-239, 340-355`. Small mismatch with the line under the picture: C2-04. |
| C1-04 | Rows of 5 | **Fixed** | `chunk()` in all three players (`StoryPlayers.tsx:47-48, 167, 254, 280, 325`). 6 + 3: 5 blue, gap, 1 blue + 3 orange; Unit 3's 8: 5, gap, 2 in the left tray; Zoe's 7: 5, gap, 2 (Ben's lined-up row uses the same gap, so pairs stay one under one). |
| C1-05 | LAB_STATUS wording | **Fixed** | `LAB_STATUS.md:39` "Partial: carousels in all 6 units, Units 2, 3, 5 in review … Still pictures only: U2 Missing part, U3 two parts / Same parts, U5 Same two / Missing number." Accurate. |
| C1-06 | U3 Check 1 Look-here spot counts the other part | **Fixed** (the closest change, as the merged list allowed) | `u3-split` now numbers the orange dots 1…n and says "Count the orange dots. 9 is 2 and 7." (`DecomposingNumbers.tsx:266-273`), the same way Check 1's show-it counts. Not the Check's answer (3). |
| C1-08 | U5 take-away example outside the Check's fact families | **Fixed, small new problem (C2-02)** | 3 − 2 = 1 (`FastFactsWithin5.tsx:190-191`). It now leaves only one dot to count. |
| E1-05, E1-06, E1-07 | Lines and aria label | **Fixed** | "Many ways make 8!" (`StoryPlayers.tsx:239`); key lines in play order (`FastFactsWithin5.tsx:182, 190`, `WordProblemsWithin10.tsx:186, 193, 200`); aria/before captions use dot/dots (`StoryPlayers.tsx:49, 128, 179`). |

**Totals:** 12 Fixed, 2 Fixed with a small new problem, 0 Not fixed.

## 1. Verdict

**Ready after two small fixes.** Both of Mr. Lee's decisions are in and consistent: every "Two colors" screen in Unit 2 (Check, Look here, carousel, try-it, Practice, Test hint, Key Idea) now starts at the blue and counts on, and "Who has more?" opens with Ben's row stretched as long as Zoe's before it lines up. The biggest remaining thing is in "Missing part": counting on puts the total, not the answer, on the last dot, so a K student who copies the last number types the wrong one.

**Counts (new findings):** Blocker 0 · Major 0 · Minor 2 · Polish 3

## 2. Top changes

1. **C2-01:** In Unit 2 "Missing part", ring the orange dots while the Show me says "That is 4 orange.", give typing the total its own message, and put "on your fingers" back into the hint before a try.
2. **C2-02:** Make Unit 5's take-away example 3 − 1 = 2, so "Count the dots left" counts more than one dot (still outside every Check fact family); open "Now you try" take away on 3 − 2.
3. **C2-04:** Color the total the same way in the caption and the line under the picture.
4. **C2-05:** Add a take-away / who-has-more half to the Unit 2 Key Idea.

## 3. Scorecard (changed parts only)

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 2 Story problems | Strong | Strong | Strong (Two colors now taught, checked, practiced and tested the same way) | OK: Missing part count-on ends on the total (C2-01) | Strong (spread → line up; rows of 5) | Strong | n/a (unchanged) | Not checked |
| 3 Break apart | Strong | Strong | Strong (Check 1 spot now counts the other part) | Strong | Strong | Strong | n/a | Not checked |
| 5 Fast facts | Strong | Strong | OK: take-away example counts one dot (C2-02) | OK | Strong | Strong | n/a | Not checked |

## 4. Look-here and Check links (changed rows)

| Check | Look-here line | Lands on | Reaches it | Shows the Check's answer? |
|---|---|---|---|---|
| U2-1 Jen 3 + 2 | Start at the blue dots. Count on. | More come, from "2 more come." | ~1 s, then the ring ~1.5 s later | No (6 + 2 = 8) |
| U2-3 marbles 4 + 3 | Start at the blue dots. Count on. | **Two colors** carousel (was the still try-it): "6 blue. 3 orange." → ring "Start at 6. Count on." → 7, 8, 9 | ring at ~3 s | No (6 + 3 = 9) |
| U2-4 Mia / Theo | Line them up. | Who has more? "Zoe has 7. Ben has 4." (spread) → "Line them up." (slides) | ~2–3 s | No |
| U3-1 7 is 4 and ? | Count the other part. | try-it, orange dots numbered 1…7, "Count the orange dots. 9 is 2 and 7." | at once | No (3) |
| U5-2 take away 5 − 2 / 4 − 1 | Count the dots left. | Take away 3 − 2: "3 dots." "Take away 2." "Count the dots left. 1." | ~4 s | No, but only one dot is counted (C2-02) |

## 5. All findings

### Unit 2: Story Problems

**C2-01 · Minor · Layer 4 / 6 · from the C1-02 fix**
- **Who it hurts:** the guesser and the first-timer in Practice "Missing part" ("7 crayons. 3 are blue. The rest are orange. How many are orange?").
- **Problem:**
  1. The Show me counts on from the blue, so the orange dots get the labels 4, 5, 6, 7 (`WordProblemsWithin10.tsx:508`, `countAlong { from: a, base: a, items: b, markStart }`). The last number on screen is 7, the total; the answer is 4, heard only at the end ("That is 4 orange."). A K student who copies the last number types 7. The Explore try-it does the same (`:322-325`: dots 4…7, the 4 only inside "7 − 3 = 4").
  2. The hint before a try is "Start at 3. Count on to 7." (`:520`). At that point the picture is still the "?" box (`unknownB`, `:511`), so there are no dots to count on. Round 1's hint said "on your fingers", which was the student's only way to keep track of how many numbers they said; the fix dropped it.
  3. Units 3 and 5 count the orange dots 1, 2, 3 for the same "whole and one part" question (`DecomposingNumbers.tsx:53-55, 71-72`; `FastFactsWithin5.tsx:131-137`). Unit 4's count-on to 10 handles the same risk by saying the answer last and ringing the counted dots (`PartsPlayers.tsx:153-156`, MK2 anim C2-02/C2-09).
- **Fix (no plan change):**
  - In the `putTogetherAddend` visual, keep the orange dots ringed during Show me (`ringB={done < 2}` instead of `!help?.showMe && done < 2`), so "That is 4 orange" points at the ringed group, like Unit 4.
  - Give the number step a wrong-answer message for the total (`diagnose`: answer = total → "That is all of them. How many are orange?").
  - Hint: "Start at {a}. Count on to {total} on your fingers. How many fingers?" (wording to the English checker).
  - In the try-it line, say the answer as its own sentence after the count: "Start at 3. Count on to 7. That is 4 orange. 7 − 3 = 4."
- **Optional, needs Mr. Lee's decision:** switch Unit 2 "Missing part" to "Count the orange dots: 1, 2, 3, 4." to match Units 3 and 5. (Round 1 recommended this; the merged list chose count on, which matches Unit 4. Either is defensible; the fixes above make count on safe.)

**C2-04 · Polish · Layer 2 (color-matched words)**
- The new captions color the total violet ("6 + 2 = **8**", "**8** is 7 and 1", `StoryPlayers.tsx:111, 139, 227`), matching the Equation above them. The carousel's line under the picture uses the unit helpers, which leave the total plain (`WordProblemsWithin10.tsx:24, 186, 200`; `DecomposingNumbers.tsx:24, 203`). The same "6 + 3 = 9" shows two ways on one screen.
- **Fix:** color the total violet in the carousel `say` lines (add `[total, "c"]` to those `seqTones` calls), or leave captions' totals plain. Violet everywhere in the moving pictures matches the Equation; that is the smaller change.

**C2-05 · Polish · Layer 3 (Key Idea)**
- The Key Idea now speaks only to adding: "More come, or two colors? Start at the blue. Count on." (`:638`). Half the unit is "Some go" and "Who has more?". It isn't false (it's an if), but a student who hears only this gets no rule for the other two. 
- **Fix:** add one short line each: "Some go? Count what is left. Who has more? Line them up." (wording to the English checker).

### Unit 3: Break Numbers Apart
No new findings. The `u3-split` spot now counts the other part the way Check 1 does, and its default (9 is 2 and 7) doesn't show Check 1's answer.

### Unit 5: Fast Facts

**C2-02 · Minor · Layer 3 / 5 · from the C1-08 fix**
- **Problem:** the take-away example is now 3 − 2 = 1 (`FastFactsWithin5.tsx:190-191`). The count step is "Count the dots left: 1", so the step that Check 2's "Look here. Count the dots left." lands on counts a single dot. Check 2 asks the student to count 3 left (5 − 2, then 4 − 1). One dot barely shows what counting what's left looks like.
- **Who it hurts:** the first-timer who missed Check 2 twice and is sent here; she sees the dots fly out but hardly any counting.
- **Fix:** use **3 − 1 = 2** in the carousel (`total={3} take={1}`, line "3 dots. Take away 1. 3 − 1 = 2."). Its fact family {1, 2, 3} is outside every Check fact in both rounds (3 + 1, 5 − 2, 2 + 2, 1 + ☐ = 5 / 2 + 3, 4 − 1, 1 + 1, 4 + ☐ = 5). Checked: every other take-away within 5 without 0 falls in one of those families, so 3 − 1 and 3 − 2 are the only two choices.

**C2-03 · Polish · Layer 3 (the noticed leftover)**
- "Now you try" take away opens on 4 − 3 = 1 (`START.sub`, `FastFactsWithin5.tsx:157`), in the same fact family as the second Check round's 4 − 1. **Judgment:** low risk. That try-it is not a Look-here target any more (take away's spot moved to the carousel, `:164`), the second Check round only comes back after 20 solves, and reading 4 − 1 = 3 off a picture of 4 − 3 takes a reverse step a K student is unlikely to make. Still, the code's own comment ("Each mode opens on numbers that are not the answer to a Check that points to it") is now out of date, and the fix is one line.
- **Fix:** open take away on 3 − 2 (`sub: { a: 3, b: 2 }`) if the carousel becomes 3 − 1 (C2-02), or on 3 − 1 if the carousel stays 3 − 2. Update the comment to "outside every Check fact family". Fine to Skip if Mr. Lee prefers.

## 6. Persona walkthrough highlights

- **Behind 2nd grader, Unit 2 Check 3:** he counts all the marbles, 1 to 7, and gets 7. On a miss instead, the nudge says "Start at the 4 blue marbles. Count on.", the show-it marks the 4 and counts 5, 6, 7, and "Look here" plays "6 blue. 3 orange. Start at 6. Count on." Every place now models the same efficient way (C1-01 closed).
- **First-timer, Unit 2 Who has more?:** she taps the tab and sees Ben's 4 dots stretched as far as Zoe's 7, hears "Zoe has 7. Ben has 4.", then "Line them up." and Ben's dots slide under Zoe's, the pairs light 1–4, and Zoe's extras are ringed. That is exactly the length trap, shown and undone.
- **Guesser, Unit 2 Practice Missing part:** types a number fast, misses, the orange dots appear; on the second miss Show me counts "4, 5, 6, 7" on the orange dots, and 7 is the last number he sees. He types 7 (C2-01).

## 7. What's working well

- One `JoinStoryPlayer` now covers "More come", "Two colors" (`together`) and the Unit 5 fact with the same ring, start label and count-on numbers as the Checks' show-its.
- Blue is the start in every Unit 2 adding screen, Check 3 included; the colors in the words match the dots.
- The spread → line-up compare reuses the MG2 Unit 4 idea, so students meet the same picture again later; the glossary entry was updated.
- Chunk by 5 is applied in a way that keeps compared rows aligned (both rows use the same `xAt`).
- The Test and Module Test "Two colors" hints changed with Practice, so nothing in the Test teaches a different way.

## 8. Rule gaps (proposed for `math-lab-builder.md`)

1. **From C2-01 (MK2 anim2; K–2):** "When counting on finds a missing part, the count's last number is the total, not the answer: ring the counted part, say 'That is N' last, and give typing the total its own message." Scope: K–2 missing-part and make-10 counting. *K–2 only, or any grade that counts on to find a part?*
2. **From C2-02 (MK2 anim2; K–1):** "A take-away example that a 'Count the dots left' Look-here points to leaves at least 2 dots to count." Scope: K–1 take-away carousels.

## 9. What I could not check

- Nothing seen in a browser or heard: the spread-to-line slide, the orange dots fading in while sliding on the "More come" Look-here play, speech timing of the compare before line, and the 8-dot Unit 3 picture width at iPad portrait (now about 634 px wide with the two chunk gaps; it scrolls sideways if the carousel is narrower).
- No real students or real iPad speech.
- Practice, Tests and Mastery outside the changed steps were not re-reviewed.
