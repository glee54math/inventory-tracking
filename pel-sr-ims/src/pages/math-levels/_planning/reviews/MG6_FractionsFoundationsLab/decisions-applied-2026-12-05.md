# MG6 Fractions Foundations: Mr. Lee's rule-page answers applied (2026-12-05)

- **Source:** `_planning/reviews/AllLabs_RuleProposals_2026-12-05/answers.json`. These were applied to this lab only: FF2 note, Q4 (Yes / No follow-ups), Q6 ("Right!" for a right No), and FF1/FF3/FF4 (already rules; the new text follows them).
- **Paths** are relative to `src/pages/math-levels/MG6/FractionsFoundationsLab/`. Line numbers are after the changes.
- **Not touched:** shared files, other labs, md rule files, LAB_STATUS and the glossary. Nothing is committed.

## 1. Summary

- **FF2 note (Sam's "Now you try"):** done. The "Two new fractions" draws now come from a shuffled bag of >, < and =.
  - Measured over 10,000 draws: **> 33.3%, < 33.3%, = 33.3%**.
  - The same draw never came up twice in a row (0 times).
  - Practice and Test sign picks were already balanced, so they are unchanged. Measured over 10,000 draws:
    - Same bottom number: = 34.0, < 33.3, > 32.7.
    - Same top number: < 34.0, = 33.9, > 32.1.
    - Sam's sign has no "=" by design: < 50.8, > 49.2.
- **Q4 (follow-ups):** every Yes / No question now has a follow-up asked right after it, in every Check, Practice kind, Unit Test and the Module Test. **Each follow-up is a typed number.** Three items were reordered so the Yes / No comes first and the deciding count follows it, which is Mr. Lee's own example pattern ("Is 2/4 = 4/8? → How many eighths…?"):
  - Unit 4 Check Q1 and Q2;
  - Unit 4 Practice "Same or not?";
  - Unit 5 Practice "Sam says…".
  
  Before this change the count came first, so a follow-up would have asked the same count twice.
- **Q6 ("Right!" not "Yes!"):** fixed 4 right-"No" praise lines. A search of every Check praise in the lab found no other "Yes!" on a "No" answer. Practice explains already start with "No." on a No answer.
- **FF1 / FF3 / FF4:** the new text never says "top bar" or "bottom bar", never uses a bare "more parts", and finds equivalents only by cutting again ("Cut each third in half…"), never with a ×2 rule.

## 2. Changes, with file:line

| What | Where |
|---|---|
| Sam's Now you try: `TRY_PAIRS` (7 pairs, halves to eighths) and `tryDraws()`, a bag of >, <, =. "=" is the same fraction twice ("Lay 1 part on the other: it fits"), as Practice's "Same top number" does. New right and wrong lines handle =, < and >. | `units/ComparingFractions.tsx:286-372` |
| Unit 5 Check Q3 is now 1 sixth vs 1 half on a small bar in halves (76 px), so 1 sixth looks bigger. Thirds and halves have no whole-number cover count. New typed follow-up, then the sign. Praise is "Right!". | `units/ComparingFractions.tsx:70, 186-246` |
| Unit 5 Practice "Sam says…": Is Sam right? → cover count (typed) → sign. The Yes / No asks on the first picture; a wrong tap plays the stretch. | `units/ComparingFractions.tsx:621-660` |
| Unit 4 Check Q1 and Q2 now start with the Yes / No (PickCheck), followed by the count. Q3 gets a 3rd step (typed). Q2 praise is "Right!". | `units/EquivalentFractions.tsx:82-232` |
| Unit 4 Practice "Same or not?": the Yes / No comes first, then "Cut each … How many … make …?". The No explain is now "No. The ends do not match." (it used to print the count). | `units/EquivalentFractions.tsx:397-430` |
| Unit 4 Practice "Same point?": new step 3 (typed). | `units/EquivalentFractions.tsx:515, 552-572` |
| New picture frame `down` (opt-in `down: true`): the second point's hops go away, a violet line goes down from the first point, and the hops on the second line are counted. The Watch doesn't use it. | `diagrams/scenes4.tsx:113-161` |
| Unit 1 Check Q2: follow-up added, praise is "Right!", and the Yes / No nudge no longer says "1 of 3 equal parts". Q4: follow-up added. | `units/WhatAFractionIs.tsx:162-188, 266-280` |
| Unit 1 Practice "Equal parts?": step 3 (typed). The Yes / No hint no longer gives the answer. | `units/WhatAFractionIs.tsx:670-700` |
| Unit 2 Check Q4: follow-up added. The Yes / No show line drops "3 thirds make 1". | `units/FractionsOnANumberLine.tsx:261-285` |
| Unit 2 Practice "Past 1?": step 4 (typed). | `units/FractionsOnANumberLine.tsx:612-628` |
| Unit 3 Check Q2: follow-up added. Step 2's help no longer says "4 fourths fill 1 bar". Q3 (already had a typed follow-up): praise is "Right!". | `units/FractionsEqualToWholeNumbers.tsx:174-219, 236` |
| Unit 3 Practice "A whole number?": no change. It already asks a typed step right after the Yes / No. | — |
| Test `followUp` on all 6 Yes / No makers. The Module Test gets them through its imports. | `WhatAFractionIsTest.tsx:85`, `FractionsOnANumberLineTest.tsx:59`, `FractionsEqualToWholeNumbersTest.tsx:87`, `EquivalentFractionsTest.tsx:139, 157`, `ComparingFractionsTest.tsx:105` |
| Check typed counts after the changes: | Comments at the top of each Check |

Check typed counts:

| Unit | Typed answers |
|---|---|
| Unit 1 | 9 of 12 |
| Unit 2 | 10 of 11 |
| Unit 3 | 9 of 11 |
| Unit 4 | 5 of 9 |
| Unit 5 | 5 of 10 |

Every unit is at 40% or more.

## 3. Every new follow-up (answer in brackets)

**Checks**
- **U1 Q2:** "Is the blue part 1 third?" No → "1 third is 1 of how many equal parts?" [3]
- **U1 Q4:** "Is it still 2 fourths?" Yes → "Each blue part is 1 of how many equal parts?" [4]
- **U2 Q4:** "Is 4/3 more than 1?" Yes → "How many thirds make 1?" [3]
- **U3 Q2:** "Are 8/4 and 2 at the same point on the line?" Yes → "How many fourths make 1?" [4]
- **U3 Q3:** "Is 7/6 a whole number?" No → "How many more sixths make 2 wholes?" [5] (this follow-up was already there)
- **U4 Q1:** "Cut each half into 4 equal parts. Is 1/2 the same amount as 4/8?" Yes → "How many eighths make 1/2?" [4]
- **U4 Q2:** "Are 2/3 and 3/6 equivalent?" No → "Cut each third in half. How many sixths make 2/3?" [4]
- **U4 Q3:** "Is 3/6 the same point as 1/2?" Yes → "How many sixths make 1/2?" [3]
- **U5 Q3:** "Sam says 1/6 is bigger than 1/2. Is he right?" No → "On the same whole, how many sixths cover 1 half?" [3], then the sign [<].

**Practice**
- **U1 "Equal parts?":** "1 {third} is 1 of how many equal parts?" [d].
- **U2 "Past 1?":** "How many {sixths} make 1?" [d].
- **U3 "A whole number?":** unchanged. "n/d = ?" [k], or "How many more {d-ths} fill the last bar?"
- **U4 "Same or not?":** "Cut each {d-th} {in half / into k equal parts}. How many {D-ths} make n/d?" [nk].
- **U4 "Same point?":** "How many {D-ths} make n/d?" [nk].
- **U5 "Sam says…":** "On the same whole, how many {b-ths} cover 1 {a-th}?" [b ÷ a].

**Tests** (each asks the fact that decides part 1, and makes sense after either answer):
- **U1:** "1 {third} is 1 of how many equal parts?" [d]
- **U2:** "How many {thirds} make 1?" [d]
- **U3:** "How many bars are all blue?" [the number of full bars, 0 to 3]
- **U4 bars:** "Cut each {d-th} {cut}. How many {D-ths} make n/d?" [nk]. Draws across two cuts use "in half".
- **U4 lines:** "How many {D-ths} make n/d?" [nk]
- **U5:** "On the same whole, how many {b-ths} cover 1 {a-th}?" [b ÷ a]

## 4. Measured (esbuild bundle + node)

**Practice:** 10,000 draws per kind, with visuals rendered at every help state for 60 draws per kind.
- 0 render errors and 0 NaN/undefined.
- Every Yes / No has a follow-up (0 missing).
- Yes / No splits are 49–51%.

Follow-up typed answers:

| Kind | Highest answer share |
|---|---|
| U1 | 25.7% (4) |
| U2 | 25.7% (2) |
| U3 | 36.3% (2) |
| U4 "Same or not?" | 39.5% (4) |
| U4 "Same point?" | 37.4% (4) |
| U5 "Sam says…" | 39.5% (2) |

**Tests:** 2,000 sittings each, using the shared `drawDistinct`.

| Test | Repeats | Sittings not exactly half Yes | Highest follow-up answer | Highest part-1 typed slot |
|---|---|---|---|---|
| U1 | 0 | 0 | 26.1% (2) | 34.3% |
| U2 | 0 | 0 | 33.4% (6) | 31.2% |
| U3 | 0 | 0 | **40.8% (2)** | 36.9% |
| U4 | 0 | 0 | 38.3% (2) | 36.5% |
| U5 | 0 | 0 | **41.0% (2)** | 33.9% |
| Module | 0 | 0 | 30.6% (2) | 35.4% |

The two bolded follow-ups are at about 40%, the same borderline as before:
- **U3 (40.8%):** it comes from the shared `wholeOrNotDraw`.
- **U5 (41.0%):** it comes from the shared `samDraw`, whose cover "2" was set at 40% in round 1.

**Do follow-ups give part 1 away?**
- No follow-up prompt contains Yes, No, right or not.
- For each follow-up wording, the share of Yes was 45–55%, with two exceptions in U4 "Same or not?":
  - "Cut each third in half…": 32% Yes;
  - "Cut each fourth in half…": 63% Yes.
  
  These follow the bottom numbers that are already in the part-1 question (the cross-cut pair lists), so they add no new clue.

**Answers printed before they're asked:**
- 0 for every kind except U4 "Same point?" Yes draws.
- In those draws the follow-up answer is in the problem itself ("Is 6/8 the same point as 3/4?" → "How many eighths make 3/4?" [6]). This is the same as Mr. Lee's example, so it is accepted.
- Help text that used to state a follow-up answer was trimmed: U1 Q2 nudge, U1 Practice Yes / No hint, U2 Q4 show line, U3 Q2 step-2 help, U4 Practice No explain, and the U4 Q3 praise.

## 5. Verification

| Check | Result |
|---|---|
| `npx tsc --noEmit -p tsconfig.app.json` | 0 errors |
| `npx eslint` on the lab folder | 0 errors; 64 warnings, all the old `react-refresh/only-export-components` kind |
| `npx vite build` (scratch out-dir, deleted) | Passes in 33 s, with only the old chunk-size and dynamic-import warnings |
| `node scripts/english-check.cjs --grade 3` (changed files) | 500 strings, **0% over the length limit**. The only flags are the accepted kinds ("whole", "left over", "in all", "Same or not?", possible plurals). No new later-grade words. |

**Screenshots:** headless Edge (Playwright `channel: msedge`), touch on, through a temporary harness on Vite port 9957, with 0 page errors. Files are in `screenshots/`:
- `d1f-check-u4q1-followup-{820x1180,1180x820}.png`: Yes is picked, "Yes! Same amount, more parts." shows, and "How many eighths make ½?" is asked under it.
- `d1f-practice-sam-followup-*.png`: "Is Sam right?" is answered No, and step 2 "On the same whole, how many sixths cover 1 half?" is open.
- `d1f-test-sam-followup-*.png`: part 1 is shown answered ("Your answer: Yes"), the follow-up is under it, and the buttons read "← Back" and "Next question".
- `d1f-nowtry-sign-*.png`: an "=" draw (½ ☐ ½) after "Lay it on", with "Yes! The parts are the same size. 1 half is equal to 1 half."

**Housekeeping:** the harness (`ffd1f-harness.html`, `src/ffd1f-harness.tsx`) and the scratch scripts are deleted. Vite on 9957 and Edge are stopped, and no screenshots were deleted.

## 6. Noticed, not changed

- **Shared engine:** in Tests, part 1 can be changed with "← Back" after part 2 is seen. That is fine here, because no follow-up gives part 1 away.
- **Vocabulary:** `vocabulary.md` was not updated. No new taught word was added; "make" and "cover" are existing phrases.
- **Sam Practice layout (`d1f-practice-sam-followup-1180x820.png`):** after a right "No", the picture shows "the same whole" (the stretch), while the story still says "A big bar and a small bar". This is the intended help picture, but a reviewer may want to look at it.
