# MG8 Multiplicative Comparison & Word Problems: round 2 fixes (2026-12-12)

Source: `round-2-merged.md`. Every finding in `round-2-curriculum.md` and `round-2-english.md` is a Fix with its proposed change, plus the merged choices.
Paths are relative to `src/pages/math-levels/MG8/MultiplicativeComparisonAndWordProblemsLab/` unless they start with `src/` or `MG8_`.

## Summary
- **Fixed:** all 16 curriculum findings (C2-01 to C2-16, plus C1-12, which was only partly fixed) and all 19 English findings (E2-33 to E2-51).
  - E2-41 is covered by C2-01: the sentence it flagged is gone.
- **Changed on purpose (reasons are in the table):**
  - C2-09 uses 44 ÷ 5, not 49 ÷ 5.
  - C2-04 uses a 10 / 70 / 20 mix, not 40 / 40 / 20.
- **Not committed.** The old unlinked unit files and `units/ModuleTestOld.tsx` are kept.
- **No shared files edited.** I did not touch the other agent's files (`MG8/OneDigitDivisionLab/`, `DivisionLadder.tsx`, the shared engine or `StepLines`).
- **Found during checks and fixed:**
  - The about-right check's picture was an empty box.
  - The Unit 1 Test Q4 and Q7 answers were lopsided.
  - A rare about-right draw printed the check's answer in the story.
  - All three are in the table.
- **Checks:**
  - `tsc` is clean.
  - The brute-force checks pass (see Verification).
- **Needs decision:** none. One shortcut is listed under Noticed, not fixed.

## Item table

| ID | Status | Change | Where |
|---|---|---|---|
| C2-01 (Major) + E2-41 | Fixed | **Unit 1 right claim.** After a right claim, the follow-up asks "(k + 1) times as many as 3 is ☐." A right claim uses k from 3 to 8, so it never asks "10 times as many". The picture gets its own last frame: one dashed block more and a bracket. Its caption reads: "8 times as many: one more block of 3. 21 + 3 = 24." Show me plays from the end frame to that frame. | `TimesAsMany.tsx:341-410` `claimTimesProblem`; `diagrams/mcScenes.tsx:336-355` (`plusOne`, `at.plus`) |
| C2-01 / C2-10 | Fixed | **Unit 1 Test.** The claim follow-ups ask "(k + 1) times as many" after a right claim and "k times as many" after a wrong one. The product is never over 225. Q7 used to be "k more than", which no Unit 1 bucket teaches. It is now a second other-reading item. The two other-reading slots use different one amounts: 3–6, and 7, 8, 9, 11 or 12. The one amount is picked evenly. | `TimesAsManyTest.tsx:49-91` |
| E2-33 (Major) + E2-37 | Fixed | **Wrong-answer lines.** A wrong-answer line no longer tells the student that the number they typed is the next box's answer. It says what this box asks. This covers Unit 1 Check Q1/Q2 and Practice timesStory step 1, Unit 2 Check Q2/Q3 and the statements step, and Unit 4 Check Q2. Examples: "This asks how many times. Count by 3s." and "One team is not full. Count only the full teams." | `TimesAsMany.tsx`, `TimesOrMore.tsx`, `RemaindersInStories.tsx:106` |
| C2-03 | Fixed | **No printed computation in about right.** In Practice, the check after a right claim is asked in story words, for example "Now check. How many crayons are in the 4 boxes?" (`partAsk` for each story). In Check Q4 it is "How many dollars do the 4 kids pay, without the bus?", and the wrong answer 84 gets "That is the total with the bus. Leave out the bus." The packs picture no longer prints "4 × 48, take away 17". On the Test, the student types the estimate first ("First, estimate. Round 32 and 21 to the nearest ten. Do not round the 4."), then answers "Is 107 about right?" (Yes/No). | `msStories.tsx:142`; `MultistepStories.tsx:135, 437`; `MultistepStoriesTest.tsx:56-78`; `mcScenes.tsx:769` |
| C2-04 | Fixed, changed on purpose | **Unit 2 Test wrong claims.** The wrong claim is picked first: k + 1 or k − 1 70% of the time, the short length 20%, the difference 10%. "A 1-digit claim is right" now works 57.4% of the time (it was 98.8%). The reviewer's 40 / 40 / 20 mix still let that shortcut work about 75% of the time. | `TimesOrMoreTest.tsx:106-149` `wrongLengthClaim` |
| C2-08 (C1-12 partly fixed) | Fixed | **About-right slips.** The slip kind is picked first, 25% each: no ×, sign, place, stopped after step 1. The + or − story follows from the slip. Measured: 25.0 / 24.9 / 25.3 / 24.9%. Claims are above the estimate 45.6% of the time, and + stories are 54.0%. | `mcLogic.ts:166-200` `drawAbout` |
| C2-02 | Fixed | **Compare ways.** Way 2 Step 1 asks on a new `boxSums` frame. Every box shows its sum, and Way 1's total is hidden. The kind caption reads "All the pencils: 4 × 12 = …". | `mcScenes.tsx:1078`; `MultistepStories.tsx:362` |
| C2-05 + C2-06 | Fixed | **Picture choices.** The Unit 2 Check Q1 and twins pictures have no "4 blocks" / "4 more" tag; the tag comes back on the solved picture. A wrong twins tap plays Story A's bar being built, from the one amount to the blocks. | `TimesOrMore.tsx:51, 440, 470`; `mcScenes.tsx:353` (`noTag`) |
| C2-07 | Fixed | **Boxes width.** The boxes shrink as k grows. Measured widths: k3 334 px, k6 616 px, k7 616 px, k8 612 px. With the rail showing, the picture sits at 354–966 px inside a panel of 303–1080 px (1133×744), with no sideways scroll. | `mcScenes.tsx:1016` |
| C2-09 + C2-15 | Fixed, changed on purpose | **Unit 4 Check Q4.** It is now 44 cookies in bags of 5: 8 full, 9 needed, 4 left over. None of these is a Q1 answer (6, 7, 2). I did not use 49 ÷ 5 because its answer 10 is a skip-count label on the bags, which the drawRem rule bans. `drawRem` now leaves out 44 ÷ 5 and 26 ÷ 4 (C2-15). | `RemaindersInStories.tsx:50, 173-211`; `mcLogic.ts:243` |
| C2-11 | Fixed | **Number line.** While the student rounds, only 0 is labeled; the tick numbers appear with the estimate. The line's end comes from the exact answer and the claim. A tick label is never a later answer: 0 of 4,500 draws. | `mcScenes.tsx:1202-1225`; `mcLogic.ts:193` |
| C2-12 | Fixed | **Unit 3 Test Q9.** It is now a share-first story with only the answer box (`shareAnswerQ`), no longer a second three-steps story. | `MultistepStoriesTest.tsx:79-90, 121` |
| C2-13 | Fixed | **Take-away slash.** On a share take-away, the "?" sits above the block, so the red slash never covers it. | `mcScenes.tsx:871` |
| C2-14 + E2-48 | Fixed | **Mixed title.** The Mixed title is "Problem". | `MG8_MultiplicativeComparisonAndWordProblemsLab.tsx:220` |
| C2-16 | Fixed | **One-frame Show me.** These Show me animations now play two or more frames: readEq step 3 (first reading → turned), sentToEq step 2 (equation → total), and the multFirst Answer lines (share → answer; product → answer). | `TimesAsMany.tsx:325, 464`; `MultistepStories.tsx:264, 275` |
| E2-34 | Fixed | **"1 more egg"** at 1. The line reads "12 − 11 = 1. 1 more egg." | `RemaindersInStories.tsx:313` |
| E2-35 | Fixed | **"The 1 child left over needs a table too."** The noun is repeated, so the line never says "It". | `RemaindersInStories.tsx:304` |
| E2-36 | Fixed | **"Which question?" Show me.** It is right at 1 and ends "Pick the question about …", with no quoted question. | `RemaindersInStories.tsx:384` |
| E2-37 | Fixed | **"Do not round the k."** It replaces "Keep the 4." | `MultistepStoriesTest.tsx` |
| E2-38 | Fixed | **Unit 4 Key Idea.** It reads "The things left over need one more group." | `RemaindersInStories.tsx` keyIdea |
| E2-39 | Fixed | **"multiplication fact"** replaces "× fact" and "times fact". A + story says "It does not multiply." | `TimesOrMore.tsx`, `RemaindersInStories.tsx`, `MultistepStories.tsx` |
| E2-40 | Fixed | **"equal parts of p"** replaces "blocks of p" in the smaller-amount reply. | `TimesOrMore.tsx` |
| E2-42 | Fixed | **Unit 2 goal.** "Know how they are different from more-than stories." | `TimesOrMore.tsx` goal |
| E2-43 | Fixed | **Captions.** "Share 90 equally into 5 parts." and "Cross them out at the end." | `mcScenes.tsx` shareChangeFrames, packsFrames |
| E2-44 | Fixed | **Skip counts.** They end with "and so on." | `TimesOrMore.tsx`, `RemaindersInStories.tsx` |
| E2-45 | Fixed | **Holder spot.** Shirts, cards and pencils get "a spot". | `mcLogic.ts` HOLDERS |
| E2-46 | Fixed | **Lay caption.** It reads "… feet long." | `mcScenes.tsx` layAlongFrames |
| E2-47 | Fixed | **Length reply.** "This asks how many times. Count by 8s." It replaces "how much more". | `TimesOrMore.tsx` |
| E2-49 | Fixed | **Dollar question.** "How many dollars more does the book cost?" (Practice, Check and Test). | `TimesOrMore.tsx`, `TimesOrMoreTest.tsx:61` |
| E2-50 | Fixed | **Row label.** The Unit 1 Check Q4 first row says "Start", not "one". | `mcScenes.tsx:494` |
| E2-51 | Fixed | **Test review line.** The whichQ review line is now the question plus its answer in words. | `RemaindersInStoriesTest.tsx:79` |
| (found) | Fixed | **Empty check picture.** The about-right check (step 3) asked on the packs start frame, which is empty. It now asks on the groups frame (k blocks of e, no total), and Show me adds them up. | `MultistepStories.tsx:448` |
| (found) | Fixed | **Check answer printed in the story.** The about-right check after a right claim asks k × e. In about 1 of 1,500 draws, k × e was also the story's added number (3 × 13 = 39, "finds 39 more"). `drawAbout` now skips those draws. | `mcLogic.ts:196` |
| (found) | Fixed | **Lopsided Test answers.** In Unit 1 Test Q4 and Q7, Explore-shown pairs made 4 and 11 the answer about a third of the time. The one amount is now picked evenly; the top answer is 26% in Q4 and 28% in Q7. | `TimesAsManyTest.tsx:49-62` |

## Changed files (all uncommitted)
- **Lab:**
  - `diagrams/mcScenes.tsx`
  - `mcLogic.ts`
  - `msStories.tsx`
  - `units/TimesAsMany.tsx`
  - `units/TimesAsManyTest.tsx`
  - `units/TimesOrMore.tsx`
  - `units/TimesOrMoreTest.tsx`
  - `units/MultistepStories.tsx`
  - `units/MultistepStoriesTest.tsx`
  - `units/RemaindersInStories.tsx`
  - `units/RemaindersInStoriesTest.tsx`
- **Shell:** `MG8_MultiplicativeComparisonAndWordProblemsLab.tsx`
- **Planning:**
  - `_planning/Grade-4/MultiplicativeComparisonAndWordProblemsLab/plan.md`: Unit 1 claim follow-up and Test; Unit 2 Mixed title, twins and Test claims; Unit 3 Check Q3, aboutRight, Test Q6/Q7/Q9; Unit 4 Check Q4; CFU → Test map.
  - `_planning/Grade-4/MultiplicativeComparisonAndWordProblemsLab/vocabulary.md`: new "Round 2" section.

## New text (main lines)
- "8 times as many as 3 is ☐." / Show me: "8 times as many: one more block of 3. 21 + 3 = 24."
- "Now check. How many crayons are in the 4 boxes?" · "Now check. How many dollars do the 4 kids pay, without the bus?"
- Test: "… Pat says … First, estimate. Round 32 and 21 to the nearest ten. Do not round the 4. What is your estimate?" → "Is 107 about right?"
- "There are 44 cookies. 5 cookies go in each bag. Which question has the answer 9?" → "How many cookies are left over?" (4)
- "Another way: each kind first. Each box has 12 pencils and 9 pens."
- Mixed title: "Problem".

## Verification

### Static checks
- `npx tsc --noEmit -p tsconfig.app.json` is clean.
- Earlier in this round, after the main edits:
  - eslint: 0 errors.
  - english-check: 0 over-length.
  - vite build: clean.

### Brute force
3,000 draws per Practice kind; 5,000 sittings per unit Test; 10,000 Module Test sittings.

**Practice:**
- Asked number on its ask picture, lines or replies: 0 in every kind. Hint leaks: 0.
- Right-claim follow-up copies: 0 (Unit 1 0/1,479; Unit 3 0/1,544; Unit 4 0/1,478; final run after every edit).
- Yes/No balance: 49.3–51.5%.
- Show me: one-frame 0%, bad ranges 0, later answer shown 0.
- Twins: Story A is "times" 51.4% of the time.
- Unit 1 right claims: asking a difference 0; asking "(k + 1) times" 100%; over 225 0.
- Compare ways: Way 1's total on Way 2's pictures 0%.

**About right:**
- Slips: 25.0 / 24.9 / 25.3 / 24.9% (no kind over 40%).
- Tick labels on the rounding frame: 0%.
- Printed "a × b" in prompts: 0 in Practice, 0 on Tests.

**Claim shortcuts (target 40–60%):**
- Unit 2 Test, "a 1-digit claim is right": 57.7% (Module Test 58.1%).

**Tests:**
- Exact repeats: 0 in all 5 Tests.
- "R 0": 0. Grammar at 0 and 1: 0.
- Yes by slot: 49.5–51.0%.
- Unit 1 sittings with a difference follow-up: 0%.
- Unit 3 printed computation: 0%.
- drawRem draws of the Check pairs: 0.

### Screenshots
In `screenshots/round-2-fixes/`, at 820×1180 unless the name says otherwise:
- `u1-claim-right-followup-ask.png`, `u1-claim-right-followup-showme.png`: the (k + 1) follow-up; Show me ends on the dashed eighth block, 8 × 3 = 24.
- `u2-check-q1-pictures-untagged.png`, `u2-twins-ask-untagged.png`, `u2-twins-wrong-tap.png`: no tags; a wrong tap plays Story A's blocks.
- `u3-share-minus-ask.png`, `u3-share-minus-miss2.png`, `u3-share-minus-showme.png`: the "?" sits above the slashed block.
- `u3-compare-k78-way2-step1.png` and `u3-compare-k78-rail-1180x820.png` / `-1133x744.png`: 8 boxes fit (612 px).
- `u3-about-round-ask.png` (only 0 labeled), `u3-about-est-done.png` (labels with the estimate), `u3-about-right-claim-partcheck.png` (story-word check on the groups picture).
- `u4-check-q4-cookies-ask.png`, `u4-check-q4-cookies-wrong-tap.png`: "That counts only the full bags. Is it 9?"

## Noticed, not fixed
- **Unit 1 Test claim shortcut.** "The claim is a multiple of the one amount → Yes" is right 73.8% of the time.
  - Why: the wrong claims are half "added" (k + one) by design, because adding is the trap this unit teaches. Checking a multiple still takes the multiplication.
  - To break it: make more of the wrong claims "one group off".
  - Where: `mcLogic.ts:39` `wrongTimesClaim`; Unit 1 Test Q5 and Q9.
- **About-right shortcut.** "About 100 away → No" is right 73.9% of the time. This can't be avoided: being far from the estimate is the skill. Where: Unit 3 Practice "Is it about right?" and Test Q6/Q7.
- **Unit 4 Test Q3 answer 1.** "Left over" is 1 in 24% of sittings. This was already there; a remainder of 1 is the most common remainder in the draw. Where: `RemaindersInStoriesTest.tsx:25` `leftQ`.
- **Empty first picture.** Unit 3 Practice "One equation" (groups kind) starts on an empty picture (packs start frame), before the student writes the equation. It is on purpose (the picture must not give the equation), but the box looks empty. This happens on about 65% of "One equation" draws. Where: `MultistepStories.tsx:268-277`.
