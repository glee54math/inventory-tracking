# MG5 Even/Odd & Arrays: curriculum review, round 2 (re-review)

- **Lab:** MG5 Even/Odd & Arrays (`MG5/MG5_EvenOddAndArraysLab.tsx`, `MG5/EvenOddAndArraysLab/`)
- **Round:** 2 (re-review of the round-1 fixes)
- **Date:** 2026-12-03
- **Reviewer:** math-lab-curriculum-design-checker
- **Band assessed:** 2nd–3rd (Grade-2 plan). Audience: 2nd graders seeing this for the first time, plus older students who are behind, working alone on an iPad with read-aloud.
- **Standards:** 2.OA.3 (Units 1–2) and 2.OA.4 (Units 3–4), from the condensed reference. No finding depends on exact wording.
- **Inputs:** `round-1-merged.md` (41 Fix, 4 Skip; [away] items count as approved), `round-1-fixes.md`, `round-1-curriculum.md`, `look-2026-12-03.md`, the shell, all 4 units, all 4 Tests, the Module Test, `diagrams/Frames.tsx`, and the follow-up picture logic in `shared/components/KCheck.tsx`. I left the Place Value to 1000 lab alone.
- **Method:** I read the code. I also wrote a throwaway script that copies the exact layout math from `Frames.tsx` (`scatterPos`, `pairX`, `pairedPos`) and measures how close counters get in the "Make a pair" picture for every n from 2 to 20 and every tap. I looked at the fixer's picture sheet (`scratchpad/mg5eo-r1-pics.png`). The app needs a login, so I did not run it live.
- **Shared code:** the fixer changed no shared files (confirmed: only MG5 Even/Odd files appear in the change list), so I did not check other labs.

---

## 0. Status of last round's fixes

**Curriculum items (C1-xx)**

| ID | Status | Evidence / note |
|---|---|---|
| C1-01 Make a pair + lined-up Practice rows [away] | **Fixed, but caused 2 new problems** | `MakePairs` in `DeterminingOddAndEven.tsx:295-332`; `linesPos` in `Frames.tsx:182`. Check 1 now uses 10 counters (`:56`). New problems: **C2-01** (counters overlap in the Make a pair picture) and **C2-02** (Practice no longer has rows of 5, but the Test and Checks 2 and 4 still do). |
| C1-02 No-picture Practice draws | Fixed | U2 `evenSplitProblem` `:411-432`, `canSplitProblem` `:583-609`; U3 `largerArrayProblem` `:467-487`; U4 `byProblem` `words` `:455`. Each gives words only about 1 time in 3, and the picture comes back as help. |
| C1-03 Practice Show me stops at the step | Fixed | U1 `:381`; U4 Lee `:629`, Build `:546`; U3 Turn it `:583-584`. (A similar spot that round 1 missed: **C2-05**.) |
| C1-04 Check show-its stop at the step | Fixed | U1 `:65-67`; U2 `splitShow` `:48-51`; U1 Check 3 twin has no ring (`:161`). |
| C1-05 Wrong-answer lines that said the answer | Fixed | U1 `:92`, `:121`; U2 `:248`, `:261`; U4 `:263-267`. |
| C1-06 U3 Check 3 finds both totals; Yes/No questions [away] | **Partly fixed (accepted), and caused a new problem** | The Check now has 7 steps (`RectangularArraysFindingTotal.tsx:179-250`). Twins on the Yes/No follow-ups are missing; that was accepted. New problem: in the Test, the two Yes/No answers are the same every time (**C2-03**). |
| C1-07 Turn it shows the adding | Fixed | `turnFrames` `Frames.tsx:691-760`; I checked it on the picture sheet, and nothing overlaps. |
| C1-08 Fix-it hint matches the two-row picture | Fixed | `EvenNumbersAsEqualAddends.tsx:518`. |
| C1-09 Rows and columns adds both ways | Fixed | `RectangularArraysFindingTotal.tsx:542-552`; the rows are outlined in blue on that step (`:522`). |
| C1-10 Number of addends typed before the boxes | Fixed | `ArraysAsEqualAddendEquations.tsx:466-487`; the named mistake is at `:486`. |
| C1-11 "Add 4 for each row" in place of "skip count by 3s/4s" | Fixed | `addEach` in U3 `:43-59` and U4 `:399-411`. The Explore captions still say "Skip count by 4s", which Mr. Lee's decision 3 allows. |
| C1-12 2 × 2 replaced | Fixed | U3 `:392-397`; Test `:23-28`. |
| C1-13 No "1 rows" / "1 pairs" | Fixed | Steppers start at 2; `nWord` `Frames.tsx:215`. |
| C1-14 U3 Check 1 changed to 4 rows of 2 | **Fixed, but caused a new problem** | The Look-here clash is gone, but the Unit 3 "Now you try" now opens on 2 rows of 4, which is the same flipped-role clash (**C2-04**). |
| C1-15 "6 + 6 is a double." | Fixed | `Frames.tsx:469`; key line in `EvenNumbersAsEqualAddends.tsx:307`. |
| C1-16 Play the show-it on a right answer | Skip | Not touched, as decided. |

**English and out-of-lane items** (spot-checked for whether the change landed; the English checker judges the wording)

| ID | Status |
|---|---|
| E1-01 "twos / fives" spoken | Fixed (`Ns` span, `Frames.tsx:331-343`; used in every Check and Practice line I read). Test hints still say "Skip count by 3s", but Test hints are never shown. |
| E1-33 *equation* taught | Fixed (`eqWord` frame, key idea, goal) |
| E1-34 Picture buttons read the letter only | Fixed (U4 `:585-597`; Test `:65-74`) |
| E1-02 / E1-30 "picture A / picture B" | Fixed |
| E1-03 vocabulary.md rewritten | Fixed (file present in the board format) |
| E1-04, 05, 08, 09, 10, 11, 12, 14, 16, 18/23, 19, 20, 21/36, 22, 25, 26, 27, 35, 37, 38 | Fixed (each string found at the line the fixer lists) |
| C1-04 out-of-lane (U2 Check 3 show-it, U1 Check 3 twin) | Fixed |
| U1 Test: "Sam had 13 counters in pairs…" no longer says odd/even | Fixed (`DeterminingOddAndEvenTest.tsx:112-123`) |
| E1-06, U2 nudge, Test hints | Skip, not touched |

**Totals:** all 41 Fix rows of the merged list checked. **40 are Fixed. 1 is Partly fixed (C1-06; the missing twins were accepted). 0 are Not fixed.** Three fixes caused new problems: C1-01 (two new problems), C1-06 and C1-14.

---

## 1. Verdict

**Ready after fixes.** Every round-1 item landed, and the big ideas are now hands-on and carried through. But three fixes opened new holes:
- **C2-01:** the new "Make a pair" picture hides counters under the pairs for many numbers.
- **C2-02:** Unit 1 Practice no longer shows rows of 5, but 6–7 of the 10 Unit 1 Test questions still do.
- **C2-03:** the two new Unit 3 Test questions always have the same answers (Yes, then No).

## 2. Top 5 changes

1. **C2-01:** Fix the Make a pair picture, so loose counters never sit on or inside a made pair.
2. **C2-02:** Bring rows of 5 back into Unit 1 Practice, so the Test's main picture has been practiced.
3. **C2-03:** Vary the answers to "same total?" and "look the same?" on the Test (and add them to Practice).
4. **C2-04:** Change the Unit 3 "Now you try" starting array, so it doesn't show Check 1's answer in the flipped role.
5. **C2-05:** Stop the Unit 2 "Can it split?" Show me at the step being asked.

## 3. Scorecard (changed parts weighed most)

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Odd or Even | Strong | OK | **Weak**: Practice dropped the rows of 5 the Test uses (C2-02) | Strong | **Weak**: Make a pair hides counters (C2-01) | Strong | OK | Not run |
| 2 Equal Addends | Strong | OK | Strong (C1-02 fixed) | OK (C2-05) | Strong | Strong | OK | Not run |
| 3 Array totals | Strong | OK | Strong | OK | OK (C2-04) | Strong | **Weak**: two Test answers never change (C2-03) | Not run (C2-06) |
| 4 Array equations | Strong | OK | Strong (C1-10 fixed) | Strong | Strong | Strong | Strong | Not run |

## 4. All findings

### Unit 1: Odd or Even

**C2-01 · Major · new problem from C1-01: in "Make a pair", loose counters sit on top of the pairs, or inside their outlines**
- **Layers:** 5 Pictures, 3 Arc
- **Who it hurts:** the first-timer and the behind student in Explore "Now you try". This is the only place where the student pairs counters themselves.
- **Evidence:**
  - `madePairsFrame` (`Frames.tsx:243-246`) leaves the counters that aren't paired yet at their mixed-up spots (`scatterPos`, anywhere from y 24 to 156). The made pairs slide to the center band (y 62 and 94, `TOP`/`BOT`), and the soft pair outlines are drawn under every counter.
  - My script copies the exact layout code. It measured the closest gap between a loose counter and a paired counter (counters are 22 px across, so a gap under 22 overlaps):
    - n = 14: 4 px after taps 1–3
    - n = 16: 3 px after taps 3–7
    - n = 18: 2 px after taps 2–6
    - n = 8: 7 px after taps 1–3
  - At those gaps a loose counter is almost completely hidden behind a paired one. The picture then looks like it has one counter fewer, or a pair outline seems to hold 3 counters.
  - n from 7 to 20 overlaps at almost every tap. Only n = 2–6, 9 (early taps) and the default of 6 are clean.
  - The voice ("Pairs: 3.") stays right, but the picture the student is pairing from is wrong. That breaks "count what's left over" exactly where the lab now teaches it. The fixer's picture sheet only showed n = 9, which happens to be clean.
- **Fix:**
  - In `madePairsFrame`, keep made pairs and loose counters in separate areas. One way: a "pairs" strip across the top (pair columns at about y 30 and 62) and the loose counters mixed up only in the lower area. Use `scatterPos` on a 7 × 3 grid placed below y ≈ 100, and give the frame a taller height (about 220) for this picture only.
  - Then rerun a script check: for n = 2–20 and every tap k, no loose counter is within 26 px of a paired counter, and none is inside a pair outline.
  - Optional: give `pairUpFrames(…, "scatter")` the same separation for the Explore 9 example and the Check 1 show-it. There, overlaps (about 14–19 px) only show while the counters are moving, so it is less important.

**C2-02 · Major · new problem from C1-01: Practice no longer shows rows of 5, but the Unit 1 Test and Checks 2 and 4 do**
- **Layers:** 3 Arc ("nothing tested that wasn't shown"), 8 (Test pictures match Practice)
- **Who it hurts:** the procedure-follower. In Practice the counters stand in two lined-up rows (`linesPos`), so they learn "count the columns, and look for the one that sticks out". Then the Test draws rows of 5.
  - For 13 counters in rows of 5 (5 / 5 / 3), "count the columns" gives 5, not 6.
  - For 8 counters (5 / 3), the short second row looks like counters "sticking out", so even looks odd.
- **Evidence:**
  - Practice: `from = bucket === "scattered" ? "scatter" : "lines"` (`DeterminingOddAndEven.tsx:371`). No Practice draw uses rows of 5 any more.
  - Unit 1 Test: `counters(n, "rows")` (rows of 5) in smallPairs, smallLeftover, smallClassify, largerPairs, largerClassify and largerLeftover, plus half of miaClaim (`DeterminingOddAndEvenTest.tsx:22-132`). That is 6–7 of 10 questions, with a pass mark of 9.
  - The Module Test uses 3 of these.
  - Check 2 and Check 4 also still use rows of 5 (`:66-67`), as the fixer noted (Noticed 3).
  - The merged decision said "Test pictures unchanged". The mismatch comes from changing only the Practice side.
- **Fix (pick one; the main session can decide while Mr. Lee is away):**
  - **(a) Recommended.** Keep the two lined-up rows for the small buckets. For the larger buckets (largerEven, largerOdd), draw rows of 5 about half the time. Show me already animates rows of 5 into pairs (`pairUpFrames(n, seed, "rows")`), and the paired help picture is the same. The student then practices pairing across rows before the Test, which was the point of C1-01. The Test and Checks 2 and 4 stay as they are.
  - **(b)** Change the Test's and Checks 2 and 4's `"rows"` pictures to `"lines"`, to match Practice. This is simpler, but on the Test the odd counter visibly sticks out before any pairing. The left-over and odd/even questions then become "look for the lone one", and pairing across rows is never assessed.

**C2-07 · Polish: a Practice wrong-answer line that can never show (noticed by the fixer)**
- **Evidence:** Practice step 2, smallOdd with n = 3: `diagnose` returns "That is the pairs…" when v === P, and P = 1 is also the right answer (`DeterminingOddAndEven.tsx:425`). It never shows, because right answers are checked first.
- **Fix:** add `P !== left &&` to that condition.

### Unit 2: Equal Addends

**C2-05 · Minor · round 1 missed this: "Can it split?" Show me on step 1 plays past the step being asked**
- **Layer:** 4 Unstuck (same kind of issue as C1-03)
- **Evidence:**
  - The words-only version: `showing(help, 0)` plays the whole `splitFrames` with captions (`EvenNumbersAsEqualAddends.tsx:589`).
    - For an odd number it says "Pair them up. 1 is left over." That is the answer to step 2 ("How many are left over?").
    - For an even number it ends "7 and 7. The same! They are equal addends." with the filled-in equation. That is the answer to step 2 (`n = ☐ + ☐`).
  - The picture version: step 1 ("How many pairs?") Show me plays `play.slice(0, 2)`, whose 2nd frame rings the left-over counter (`:616`, ring from `splitFrames` `:421`). Step 2 asks how many are left over.
  - Show me already costs the clean solve and triggers "Try one like it", so this is Minor.
- **Fix:**
  - Words-only, `showing(help, 0)`: play `play.slice(0, 3)` with the ring removed and the frame-1 caption "Pair them up." (the same idea as `splitShow`, `:48-51`).
  - Picture version, `showing(help, 0)`: map the frames to `ring: false`.

### Unit 3: Arrays, How Many in All?

**C2-03 · Major · new problem from C1-06: the two "same total? / look the same?" Test questions have a fixed answer**
- **Layer:** 7 Mastery ("Is any choice's right answer the same every time?")
- **Who it hurts:** the guesser and the procedure-follower, on retakes. They learn "same total → Yes, look the same → No" without looking at the numbers.
- **Evidence:**
  - `sameTotalQuestion` (`RectangularArraysFindingTotalTest.tsx:99-114`) always pairs "r rows of c" with "c rows of r". So the first answer is always **Yes** and the second is always **No**.
  - It is 2 of the 10 Unit 3 Test questions (pass mark 9) and 2 of the 20 Module Test questions (pass mark 19).
  - Both questions have no picture. Practice never asks either question: Practice "Turn it" asks the two totals and "Which picture has more rows?" (`:587-595`). Only Check 3 asks them, as fixed Yes/No steps.
  - Round 0 had the same fixed answer as a 3-button choice, so this is a carried-over weakness. But the fix doubled it into two Test items.
- **Fix:**
  - Let `sameTotalQuestion` choose its picture B. About half the time it is the turned array (same total: Yes; look the same: No). Otherwise:
    - a different array with a different total (for example 3 rows of 4 and 2 rows of 5): same total, **No**
    - or the same array again, not turned: look the same, **Yes**
  - Word the prompts "Picture A is … Picture B is …" (drop "Turn picture A" when B isn't a turn).
  - Add the same two Yes/No steps, with the same variety, to Practice "Turn it". For example, replace "Which picture has more rows?" every other draw, so the Test form is practiced.
  - Optional: give the Test question its two grey arrays (`twoArrays`) as the picture, since Practice always has one.

**C2-04 · Minor · new problem from C1-14: the Unit 3 "Now you try" opens on Check 1's array, turned**
- **Layer:** 3 Arc (Explore defaults must not show the Check's answer)
- **Evidence:**
  - "Now you try" starts at 2 rows of 4 (`RectangularArraysFindingTotal.tsx:353-354`). It plays "2 rows. 4 in each row. … 8 in all." just above the Check.
  - Check 1 is now 4 rows of 2 and asks "How many in each row?" (answer 2) and then "How many in all?" (answer 8).
  - A student who flips rows and columns and copies the "2" is marked right, and the total 8 is on screen. This is the round-1 C1-14 issue, moved from the Look-here spot to the Now you try default.
- **Fix:** start "Now you try" at 2 rows of 3 (6) or 3 rows of 3 (9). Neither is a Check number (the Checks use 8, 20, 10, 15) and every control still works.

**C2-06 · Polish · Unverified: Check 3 now runs 7 steps in the right-hand column**
- **Layers:** 8 Device, 4 Unstuck
- **Evidence:**
  - The 7 steps are: rows in A, rows in B, in each row of B, total of A, total of B, same total?, look the same? (`:179-250`).
  - Steps 3–7 have no picture of their own, so they keep the banded two-array picture. The show-it for "How many squares are in picture A?" is text only ("5, 10."), with no rows adding up.
  - I could not see the column height at iPad portrait size.
- **Fix:**
  - Give the two total steps their own `picture`, with the rows of that array lit, so the show-it shows the adding. One way: `twoArraysFrame` with one side lit, or `arrayAddFrames(2, 5, "row", "total")` for A and `(5, 2)` for B in show mode.
  - Check the column at 820 × 1180 in the live round.
  - If it scrolls, the "in each row of B" step is the one to drop. The totals already force the student to read the rows.

### Unit 4: Arrays and Equations

No new findings. C1-03, C1-10 and C1-11 landed cleanly:
- The count step comes before the boxes, with a named mistake.
- The words-only "Add the rows" draw keeps the picture as help only.
- Lee's and Build's Show me pictures stop before the total.

## 5. Persona walkthrough highlights

- **First-timer, Unit 1 Explore "Now you try", picks 14 and taps "Make a pair" 3 times.** One mixed-up counter sits 4 px from a paired counter, so the picture seems to show 13. The student counts what's left, gets a number one too small, and doesn't trust the caption that follows. (C2-01)
- **Procedure-follower, Unit 1 Test, "Pair up the counters. How many pairs?" with 13 counters in rows of 5.** Practice always lined the counters up two by two, so they count the columns: 5. The right answer is 6. The same habit makes 8 counters (5 + 3) "look odd". Two or three misses like this fail a test whose pass mark is 9. (C2-02)
- **Guesser, Unit 3 Test, second sitting.** "Do they have the same total?" was Yes last time, and "Do they look the same?" was No. They tap both without reading and get both right again. (C2-03)

## 6. What's working well (keep)

- **The student now pairs** (Make a pair), and Check 1 starts gently with 10 counters. This answers the biggest round-1 gap. Only the picture layout needs work.
- **Words-only Practice draws** in Units 2–4 match the Test, and the picture comes back as help after a wrong try. This is exactly the self-learning rule.
- **Show-its and Show me pictures stop at the step asked** across all four units. Copy-through is gone.
- **Turn it now shows 4 + 4 + 4 = 12 and 3 + 3 + 3 + 3 = 12 under pictures A and B,** and names the difference ("Picture A has 3 rows. Picture B has 4 rows."). It is clean on the picture sheet.
- **Unit 4's count-before-boxes step** finally makes the student say how many addends there are. That is this unit's misconception, now practiced as well as tested.
- **"Add 4 for each row: 4, then 4 more …"** gives the student a move when they can't skip-count by 3s or 4s.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`; not edited)

1. **From MG5 Unit 1 (C2-01); all grades:** "When a picture moves some objects into a group and leaves the others where they were (make a pair, make a ten), the made groups and the loose objects use separate areas of the picture. Check with a script that no loose object overlaps a grouped one or sits inside a group outline, for every count and every tap."
2. **From MG5 Unit 1 (C2-02); all grades:** "When a fix changes a Practice picture layout, check every Check and Test question that draws the same objects. Each Test layout must also appear in some Practice draw of that skill."
3. **From MG5 Unit 3 (C2-03); all grades:** "A Yes/No or pick Test question must not have the same right answer every time. Vary the givens so each answer is right in some draws, and put the same question form in Practice."

## 8. What I could not check

- The running lab is behind a login, so I did not run a browser harness. Not checked:
  - Make a pair tap-and-slide timing and voice
  - number-pad placement at 5 sizes
  - the 7-step Check 3 column at iPad width (C2-06)
  - Look-here jumps
  - the "Try one like it" flow end to end
- C2-01 is measured from the layout code, not from a screenshot of the live app. The counter positions are exact copies of `Frames.tsx`.
- Real iPad speech for "twos / fives" through the `data-tts-say` span.
- Real students.

**Counts (new this round):** Blocker 0 · Major 3 · Minor 2 · Polish 2.
**Round-1 Fix items (41):** 40 Fixed · 1 Partly fixed (accepted) · 0 Not fixed · 3 fixes caused new problems (C1-01 → C2-01 and C2-02; C1-06 → C2-03; C1-14 → C2-04).
