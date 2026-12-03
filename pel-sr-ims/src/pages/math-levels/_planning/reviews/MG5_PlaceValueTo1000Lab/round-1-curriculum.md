# MG5 Place Value to 1000: curriculum review, round 1

- **Lab:** MG5 Place Value to 1000 (`MG5/MG5_PlaceValueTo1000Lab.tsx`, `MG5/PlaceValueTo1000Lab/`)
- **Round:** 1 (full review), 2026-12-03
- **Reviewer:** math-lab-curriculum-design-checker
- **Grade band assessed:** 2nd–3rd (Grade-2 plan). The students are 2nd graders seeing this for the first time and older students who are behind, working alone on an iPad with read-aloud. I also used Mr. Lee's carried-over decision that the grade-2 shell has the number pad, plain feedback and normal button sizes (no `lab-early`).
- **Standards:** 2.NBT.1 (U1), 2.NBT.2 (U2, CA: includes 2s), 2.NBT.3 (U3), 2.NBT.4 (U4). For the exact wording of 2.NBT.1 and 2.NBT.4 I used the official CA CCSS text ("706 equals 7 hundreds, 0 tens, and 6 ones"; "based on meanings of the hundreds, tens, and ones digits").
- **Assumed:** The CFU questions and Explore pictures in `mockup/index.html` are approved, so I judge them only where the build departs from the mockup or a later rule applies. I did not review the Even/Odd lab.
- **Method:** I read the shell, all 4 unit files, 4 Test files, the Module Test and every diagram (`Blocks3`, `PlaceValueChart`, `SkipLine`, `MovingPictures`, `FramePlayer`, `pvColors`, `logic.ts`). I traced every generator and help path by hand. I did not run the lab in a browser this round (see section 8).

---

## 1. Verdict

**Ready after fixes.** The lab teaches well. The moving pictures bundle 10 ones into a ten and 10 tens into a hundred when a count crosses a hundred. Zero places get a dashed "No tens" spot. The sign is taught by "open side faces the greater number". Every CFU idea carries forward into Practice and the Test. There are no Blockers. The biggest problem is in 3 places (two Practice types and the wording of place questions) where a student can earn credit without doing the thinking, or where a careful student is marked wrong. One example is "How many ones are in 340?" with the answer 0, even though Unit 1 teaches that 14 tens = 140.

## 2. Top 5 changes (ranked)

1. **C1-01: Ask about places with the standard's frame, not "How many tens are in 456?"** Unit 1 teaches that 14 tens = 140. Under that same idea, 340 has 34 tens and 340 ones, yet the Tests mark 4 and 0 as right. Use "340 = 3 hundreds, 4 tens and ☐ ones" or "What digit is in the tens place?". This needs Mr. Lee's decision because MG1 uses the same wording.
2. **C1-03: Give the Unit 4 "Is it right?" Practice type a typed step.** Right now it is Yes/No and then a sign tap, so a guesser earns a clean solve 1 time in 6, and it is a required bucket.
3. **C1-02: In Unit 2's "Is the count right?" type, stop printing the answer.** When the count is right, the story shows "198, 199, 200" and then asks "What comes after 199?", so the student can copy 200.
4. **C1-04: The Unit 2 Check Q4 first-miss nudge counts all the way to the answer** ("Count on 5 from 33: 34, 35, 36, 37, 38."). Stop the count before the answer.
5. **C1-07 / C1-08: Make the Test match Practice.** The Unit 2 Test asks "by 100s from 347", which is never practiced. Unit 4's "words or parts" compare almost always differs in the hundreds, so the tens and ones trap is lost.

## 3. Scorecard

| Unit | 1 Standards | 2 Audience | 3 Learning arc | 4 Getting unstuck | 5 Pictures | 6 Math accuracy | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Hundreds, Tens, Ones | Strong | Strong | Strong | Strong | Strong (flats used before the bundling tab: C1-12) | **Weak**: "how many ones are in 340?" = 0 (C1-01) | OK | Not run |
| 2 Counting | Strong (goal omits 2s, C1-06) | Strong | OK (100s from an off start tested, not practiced: C1-07) | OK (Q4 nudge gives the answer: C1-04) | Strong | Strong | **Weak**: checkCount answer printed (C1-02) | Not run |
| 3 Three ways | OK ("expanded form" never named: C1-09) | Strong | Strong | Strong | Strong | OK (C1-01 in Q2 "How many tens are in 506?") | OK | Not run |
| 4 Comparing | Strong | Strong | OK (C1-08) | Strong | Strong | OK (C1-01) | **Weak**: claim has no typed step (C1-03); place counts are color copies (C1-10) | Not run |
| Shell | — | OK ("Your path" text: C1-05) | Strong (CFU gates everyone, latch, Watch first) | Strong (Try one like it, side doors closed) | — | — | Strong (recordSolve / StarOutcome, no hard-coded ⭐) | Not run |

---

## 4. All findings

### All units / shell

**C1-01: Major. "How many tens / ones are in N?" is wrong for a lab that teaches regrouping. Needs the user's decision.**
- **Who it hurts:** The careful student who learned Unit 1's "Tens make hundreds" (14 tens = 140), on the Test, where there is no picture to tell them which meaning is wanted. The persona with a gap is also taught a habit that breaks in 3.NBT and 4.NBT ("How many tens in 340?" = 34).
- **Evidence:**
  - `HundredsTensOnesTest.tsx` `tensInQuestion`: "How many tens are in 342?" → 4. `onesZeroQuestion`: "How many ones are in 340?" → **0**. Both are also in the Module Test.
  - `ReadingWritingNumbers.tsx:134` asks "How many tens are in 506?" → 0. That is builder departure 4.
  - `ComparingNumbers.tsx:139,152,185,198` and `placeCountStep` (line 440) ask "How many hundreds/tens are in …".
  - Unit 1 itself teaches "14 tens … What number is it? 140" (CFU Q4, regroup bucket). So 340 *has* 34 tens and 340 ones.
  - The official 2.NBT.1 text uses the frame "706 equals 7 hundreds, 0 tens, and 6 ones."
  - MG1 uses the same loose wording for 2-digit numbers (`TensAndOnes.tsx:61,117`). This lab is the first one that also teaches more-than-9 tens.
- **Fix:**
  - Tests (no picture): "340 = 3 hundreds, 4 tens and ☐ ones." or "In 340, what digit is in the ones place?"
  - Practice/CFU with blocks: "How many sticks (tens) are next to 456?" or "456 = 4 hundreds, ☐ tens and 6 ones."
  - U3 Q2 step 3: "506 = 5 hundreds, ☐ tens and 6 ones." (answer 0).
  - **Options for Mr. Lee:** (a) reword in MG5 only (recommended; MG5 teaches regrouping); (b) also reword MG1 the next time it is touched; (c) keep the loose wording as an accepted grade 1–2 convention.
- **Layer:** 6.

### Unit 1: Hundreds, Tens, and Ones

**C1-12: Minor. Flats are used in Build 342 before the student sees that 10 tens make one.**
- **Who:** A first-timer coming from MG1, where 100 was a "big group" of 10 sticks. The Watch pair (Build 342 | Build 304) plays first and drops in green squares captioned "100. 200. 300." The bundling is only on the 3rd tab ("10 tens make 100"). The Watch-first gate only waits for the first example.
- **Evidence:**
  - `MovingPictures.tsx:128` (`buildFrames`: the flats appear with only a running-total caption).
  - `HundredsTensOnes.tsx:265–296` (tab order).
- **Fix:** Pick one.
  - Give the first flat frame of `buildFrames` the caption "A big square is 10 tens. 100." when h ≥ 1. This is cheapest and keeps the pair.
  - Or make "10 tens make 100" the first carousel example. That needs Mr. Lee's OK because it changes the approved pair.
- **Layer:** 3/5.

**C1-13: Polish. The Test's "N tens is what number?" has only 2 choices when N = 20.**
- **Evidence:** `HundredsTensOnesTest.tsx` `tensToNumberQuestion`. When T = 20 the "misplaced" choice (200) equals the answer and is filtered out. This happens 1 time in 19.
- **Fix:** When L = 0, use H×10 (for example 20 → "20") plus `T*100` (2000 → choose "2000") or `H*100 + 10` as the second distractor.
- **Layer:** 6.

### Unit 2: Counting and Skip-Counting to 1000

**C1-02: Major. "Is the count right?" (checkCount) prints the typed answer when the count is right.**
- **Who:** The guesser in Practice, Mixed mode. In half of these problems the story is "Sam counts by 1s: 198, 199, 200." The typed step then asks "What comes after 199?", and 200 is in the story. A clean solve needs a 50% Yes/No guess plus copying, and this is a required bucket.
- **Evidence:** `CountingAndSkipCounting.tsx:400–436`: `shown = right ? seq : …`, the story prints `shown`, and step 2's answer is `seq[2]`.
- **Fix:** Make the typed step continue *past* the shown numbers: "What comes next after 200?" (answer `seq[2] + step`; for the wrong case, "after 200" too, which they must first fix). Or ask "What comes after {seq[2]}?" in both cases. Keep the "1100" diagnose on a wrong-case answer.
- **Layer:** 7.

**C1-04: Minor. The Check Q4 nudge gives the answer on the first miss.**
- **Who:** The guesser at the gate. They type anything, hear "Count on 5 from 33: 34, 35, 36, 37, 38.", type 38, and pass. The follow-up step does the same ("…39, 40, 41, 42, 43").
- **Evidence:** `CountingAndSkipCounting.tsx:168` and `:179`.
- **Fix:** Nudge with "Count on 5 from 33. Put up 5 fingers. 34, 35 …" (stop after 2 numbers), or "Start at 33. Say 5 more numbers." The full count stays in `showText` (the 3rd miss).
- **Layer:** 4.

**C1-06: Minor. The unit goal leaves out counting by 2s.**
- **Evidence:** `CountingAndSkipCounting.tsx:452` "Count to 1000 by 1s. Skip-count by 5s, 10s and 100s." CA 2.NBT.2 includes 2s, and the skip2 bucket and Test question exist.
- **Fix:** "Count to 1000 by 1s. Skip-count by 2s, 5s, 10s and 100s." (Use `BySkip` if the goal is spoken through it.)
- **Layer:** 1.

**C1-07: Minor. The Test asks "by 100s from 347", which Practice never asks.**
- **Evidence:**
  - `CountingAndSkipCountingTest.tsx` `skip100ChoiceQuestion` (start 111–599, not a hundred).
  - Practice `skip100` always starts at a hundred (`pickStartStep`, line 315), and `offsetStart` uses only 5 or 10 (line 317).
  - The only exposure is the Now-you-try sandbox.
- **Fix:** Add 100 to `offsetStart`'s step pool (start 101–599, not a multiple of 100, ending ≤ 999). Its hint: "Count on 100. Only the hundreds change." It is a good place-value idea (it sets up 2.NBT.8).
- **Layer:** 3.

**C1-15: Polish. The Now-you-try "Start at" stepper moves by 1 over 0–996.**
- Getting from 594 to 47 takes hundreds of taps. Let the stepper move by the skip amount, or add a few preset starts (47, 195, 290, 594).
- **Layer:** 8.

**C1-14: Polish. The Module Test's by-100s question is always the same** ("700, 800, 900, ☐" → 1000), so retakes are memorizable. Randomize the start (300–700) and keep the end ≤ 1000.
- **Layer:** 7.

### Unit 3: Reading and Writing Numbers Three Ways

**C1-09: Minor. "Expanded form" is never named. Needs the user's decision.**
- **Evidence:** 2.NBT.3 and the plan both say "expanded form". The lab says "parts" everywhere (`ReadingWritingNumbers.tsx:104,408,524`). That is easier for 2nd graders, but students will meet "expanded form" in class and on state tests.
- **Fix (recommended):** Name it once with the picture: in the 253 example's caption and the Key Idea, "253 = 200 + 50 + 3. This is the parts way, called expanded form." Then keep "parts" in questions. Add it to vocabulary.md. **Options:** (a) introduce the term once (recommended); (b) keep "parts" only.
- **Layer:** 1/2.

(Writing number *names* is checked by picking among 3 word choices, not by typing words. For an iPad 2nd grader that is a sound trade-off, so I do not list it as a finding.)

### Unit 4: Comparing Three-Digit Numbers

**C1-03: Major. The "Is it right?" (claim) Practice type has no typed step.**
- **Who:** The guesser. The steps are a Yes/No pick and then a 3-sign tap, so a pure guess gives a clean solve 1 time in 6. It is in `requiredBuckets`, so stars can be earned this way. The builder rule says every Practice problem type needs a typed-number step.
- **Evidence:** `ComparingNumbers.tsx:580–621` (`steps: [choice(Yes/No), signStep]`).
- **Fix:** Put a typed step before the Yes/No: "How many hundreds does 398 have? … 412?" (reuse `placeCountStep` for the deciding place, worded per C1-01). Or add one after: "Which number is greater? Type it." A count of the deciding place is better because it makes the student find the place that decides.
- **Layer:** 7.

**C1-08: Minor. "Words or parts" compare (formCompare) is almost always decided by the hundreds.**
- **Evidence:** `ComparingNumbers.tsx:527–533`. `a` is a random number and `b` comes from an *unrelated* pair, so the hundreds differ about 8 times in 9 and the "same hundreds, look at the tens" case nearly never happens. The Test's `formCompareWordQuestion` does build a real pair.
- **Fix:** `const [x, y] = pick([pairDiffHundreds, pairDiffTens, pairDiffOnes])(); a = x; b = y;` (randomly swap which one is in words).
- **Layer:** 6/7.

**C1-10: Minor. In the place-count Practice types the typed steps are color copies, so the sign is the only real decision.**
- **Evidence:** `placeCountStep` asks "How many **tens** are in 456?" with "tens" in blue and the 5 in 456 drawn blue (`Digits`). A guesser matches the color and then has a 1-in-3 sign guess. This follows Mr. Lee's color rule (Practice colors words), so it is not wrong. It just makes the typed step weak evidence.
- **Fix (pick one):** Leave the digits of the two numbers plain in the *prompt* line (keep them colored in the picture and the story). Or replace the second count with "Which number is greater? Type it." followed by the sign. **Needs the user's decision** if it touches the color rule.
- **Layer:** 7.

**C1-16: Polish (latent).** `compareFrames` (`MovingPictures.tsx:452`) has no "look at the ones" frame and no "equal" frame. Today it is only called with pairs decided by the hundreds or tens, so nothing is wrong on screen. If a later fix uses it for a ones pair, it would say "4 tens. 4 tens." and then show the sign. Add the ones and equal branches before reusing it.
- **Layer:** 5.

**C1-17: Polish. Two-button follow-up picks can be passed by trying both.**
- U4 Q2 "Is Mia right?" and U4 Q4 "Read it: 421 is ___ 412" are 2-button `then` steps.
- They follow real typed work, so this is acceptable (as in MG1 Unit 4 and MG2 Unit 5). If tightened, give "Read it" 3 buttons (greater than / less than / equal to).
- **Layer:** 7.

### Shell / all units

**C1-05: Minor. The "Your path" text misstates the star rule.**
- **Evidence:** `MG5_PlaceValueTo1000Lab.tsx:115` "Solve each kind of problem with no help. You get a star." Stars need 2 clean solves per kind, in Mixed only.
- **Fix:** Use the builder's copy, adapted for grade 2: "Solve each kind of problem 2 times with no help. Only Mixed problems give stars."
- **Layer:** 7.

**C1-11: Minor. The lab has no `vocabulary.md`.**
- **Evidence:** `_planning/Grade-2/PlaceValueTo1000Lab/` holds only `plan.md`. The builder rule requires the list. `ExtendingAdditionAndSubtractionLab` needs this lab (`LAB_NEEDS`), so its builder will look for it.
- **Fix:** Write it with these words: big square / hundred, stick / ten, cube / one, digit, place, worth, "No tens", parts (and expanded form per C1-09), number names, skip-count / count by, greater than, less than, equal to, open side, point. Note which MG1 words are reused.
- **Layer:** 1.

**C1-18: Polish. Violet has several jobs. Needs the user's decision.**
- Mr. Lee's decision 1 says violet is "only for pieces that move or bundle". Violet also draws:
  - the help rings,
  - the comparison signs,
  - the "What number is it?" answer boxes (tone `c`),
  - the "Start at" stepper,
  - the hop arcs.
- MG1 also uses violet for hops and rings, so these are consistent with earlier labs. The whole-number answer box is the one most likely to read as "this number moved".
- **Recommendation:** Keep violet for rings and hops (the MG1 convention). Consider a neutral answer box for "What number is it?" if the shared `KCheck`/`NumberStep` allow no tone.
- **Layer:** 2/5.

---

## 4b. The builder's 11 departures ("needs Mr. Lee's OK"): are they sound?

| # | Departure | Verdict |
|---|---|---|
| 1 | Green hundreds as a lab-local 4th tone (`TONE_H` cast, `--qh` vars) | **Sound.** This is the only way to carry out Mr. Lee's green/blue/orange decision without touching shared files. The cast is a type trick, but it renders `qh` / `tone-h` correctly. Move it to shared when a second lab needs hundreds. |
| 2 | U1 Q2 follow-up asks "What is the 7 worth?" (700), not "735 = 700 + ☐ + 5" | **Sound.** The original would re-ask the 30 just tapped. The praise still shows 735 = 700 + 30 + 5. |
| 3 | U3 Q1 uses 168, not 268 | **Sound.** It keeps the Look-here example (253 = 200 + …) from showing Q1's first answer. |
| 4 | U3 Q1 split into 4 typed steps; U3 Q2 adds "How many tens are in 506?" | **Sound in idea** (one item at a time, and it checks the empty place). **Reword** the added step per C1-01: "506 = 5 hundreds, ☐ tens and 6 ones." |
| 5 | U4 signs varied (>, <, <, >); "Read it" pick added | **Sound.** It stops an "always >" pattern and checks reading left to right, Mr. Lee's decision 4. The 2-button pick is acceptable as a follow-up (C1-17). |
| 6 | New Practice buckets digitWorth, checkCount, claim (all required) | **Sound in idea.** It is the "carry every CFU idea into Practice" rule. **But** claim needs a typed step (C1-03) and checkCount must not print its answer (C1-02) before they can count toward stars. |
| 7 | U2 count/skip buckets start 2–4 steps before a hundred, so the crossing is always one of the 3 asked numbers; skip100 starts at 100–600 | **Sound.** Crossing a hundred is the plan's named misconception. Side notes: (a) with h = 1, count1 starts at 96–98 (two-digit), which is harmless and shows crossing into the hundreds; (b) every problem crosses at a predictable spot, which is acceptable because the Test also starts at varied points. |
| 8 | U3 never offers "400 + 0 + 3" as a wrong answer (it is true) | **Sound, and important for math accuracy.** The 2-blank sentence for a zero place ("403 = ☐ + ☐") quietly teaches Mr. Lee's decision 3 without calling a true statement wrong. |
| 9 | 1000 only in Unit 2 Tests (by 100s to 1000) | **Sound.** It matches the plan's open question. |
| 10 | U4 Test typed share is low (2/10) | **Acceptable.** Comparing is naturally a sign decision, and the two "typed" items are effectively 2-way picks. Optional: replace one sign tap with "Write 'four hundred twelve' as a number" plus the sign in Practice (already there), or a typed "How many tens in the tens place…" item after C1-01. Not required. |
| 11 | Watch-first key `MG5PV:` (Even/Odd uses `MG5:`) | **Sound.** Without it the two MG5 labs would share the gate. |

## 4c. Mr. Lee's decisions: how the build carries them out

| Decision | Built? | Evidence |
|---|---|---|
| Green / blue / orange places, violet for moving pieces, words match (not in Tests) | Yes | `pvColors.tsx`; Tests import no color helpers and draw `plain` blocks; moving pieces are violet in `crossOneFrames` / `crossTensFrames` / `tenTensFrames`. See C1-18 for violet's other jobs. |
| Crossing a hundred shown by bundling (1s and 10s) | Yes, and well | `crossOneFrames`: the extra cube makes 10 ones, which stack into a violet stick, then 10 sticks push into a flat, giving 300. `crossTensFrames`: the same with sticks. The CFU show-it and Practice Show me reuse the same players (Explore = show-it rule met). |
| Zero places: 403 = 400 + 3, "four hundred three", "No tens" plus a dashed spot, never 400 + 0 + 3 | Yes | `threeWaysFrames` ("No tens. Nothing to add." + slot); `buildFrames` ("No tens. Write 0."); `expandedForm` drops the 0 term; the word-form trap is a choice. |
| Signs: open side faces the greater, point faces the smaller, read left to right, no alligator | Yes | `signsFrames` shows both directions (512 > 498, 347 < 372). There is no alligator anywhere. |
| U2 four tabs; 2s in Practice and Now you try | Yes | `CountingAndSkipCounting.tsx:199–243`; default sandbox by 2s from 594 (crosses 600). |
| 16 Check questions, 15 with a typed step | Yes | Matches the mockup table. |

---

## 5. Persona walkthrough highlights

1. **Guesser, Unit 2 Practice (Mixed), "Is the count right?":** They get "Mia counts by 10s: 380, 390, 400. Is Mia right?", tap Yes (right by luck), then see "What comes after 390?" with 400 already in the story. They type 400 and get a clean solve. They get both required checkCount credits this way in a few tries without ever thinking about the crossing (C1-02).
2. **Procedure-follower, Unit 4 claim:** The Unit 4 trap pairs work well. "398 vs 412" has big digits in the smaller number, and "Look at the hundreds first" plus the ring on the flats gets them unstuck. But on the claim type they can tap Yes/No and a sign with no counting at all (C1-03).
3. **Student with a gap (strong regrouping from Unit 1), Unit 1 Test:** They see "How many ones are in 340?" They just learned 14 tens = 140, so they think "340 ones" and type 340. It is marked wrong, and the explanation "340 is 3 hundreds, 4 tens and 0 ones" doesn't tell them why their reasoning failed (C1-01).

The first-timer persona is well served throughout:
- Every Check question has a picture, a "Look here" on the 2nd miss and a moving show-it on the 3rd.
- Practice rings the part being asked and counts along about 1 second per piece.
- After help, "Try one like it" is enforced with the side doors closed (`owesRetry`, the type switch disabled, a new draw when returning to the tab, debt kept in sessionStorage).

## 6. What's working well (keep it)

- **Bundling animations** are the clearest picture of 299 → 300 I have seen in these labs. They are the same in Explore, the CFU show-it and Practice Show me.
- **Named mistakes everywhere:**
  - "1100" for 200,
  - 67 for 607,
  - swapped digits,
  - the sum of digits,
  - "35 is a number we say by 5s from 0",
  - "498 has two 9s. It is still less."
- **Trap pairs in Unit 4.** The number with fewer hundreds gets the bigger tens and ones, and claims go both ways ("greater than" and "less than").
- **Pictures that hide the answer.** U3 hides the place chart while the student writes the number. U4 hides the second number's blocks until it is written. The U1 regroup picture shows "100" beside each row only after the hundreds step is done.
- **Shell integrity.** The CFU gates every student; `cfuJustPassed` latch; Watch first per student; `recordSolve` / `StarOutcome` (no hard-coded ⭐); `ExploreArea`; no lab-only button CSS; no `<select>` anywhere.
- **Math helpers are shared between pictures and grading** (`logic.ts`), so the two can't disagree.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`)

1. **From C1-02** (MG5 Unit 2; scope: all grades). *"In an 'Is this right?' problem, the story must not print the answer to a later typed step in the case where the claim is right. Ask the typed step about a number past the ones shown."* Is this grade-specific? No. I propose all grades.
2. **From C1-01** (MG5 Units 1/3/4; proposed scope: grades 2–5, any lab that teaches regrouping or more than 9 of a unit). *"Ask about one place with the standard's frame ('706 = 7 hundreds, ☐ tens and 6 ones' or 'What digit is in the tens place?'), never 'How many tens are in 706?', once the lab teaches that a number can have more than 9 tens."* Question for Mr. Lee: should this also cover K–1 (MG1's "How many ones are in 36?")? I recommend grades 2+ only, and leaving MG1 as is.
3. **From C1-07** (MG5 Unit 2; scope: all grades). *"Each Test question's kind (operation, step size, start type) must appear in a Practice bucket, not only in the Now-you-try sandbox."*

## 8. What I could not check

- **Browser walkthrough:**
  - number pad placement at the 5 screen sizes,
  - the iPad portrait layout of the pair carousels and of `TwoRows` in Unit 4,
  - whether the Look-here pointers land on the right frame within about 5 s,
  - animation pacing frame by frame.

  I traced these in code only. The builder's report also lists them as not checked, so the next round or the fixer should take screenshots.
- **Real read-aloud voice:**
  - how "1100", "☐", ">"/"<" (`data-tts-say` is set) and `BySkip` ("fives") actually sound on iPad Safari,
  - whether the voices of the two pair examples take turns.
- **Generator distributions:** I did not run a 10,000-trial script. The builder ran 400 per bucket. My findings C1-02, C1-03, C1-08 and C1-13 come from reading the generators, and each is certain from the code.
- **Real students.**
