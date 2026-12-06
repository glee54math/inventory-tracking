# MG6 Area & Perimeter: Mr. Lee's rule-page answers applied (2026-12-05)

- **Source:** `_planning/reviews/AllLabs_RuleProposals_2026-12-05/answers.json`. Q2 (skip count first, then ×), Q4 (every Yes/No gets a follow-up, MG6+), Q6 ("Right!" when the answer is No), AP1 (any cut that makes two rectangles is right).
- **Scope:** this lab only. Paths below are relative to `src/pages/math-levels/MG6/AreaAndPerimeterLab/`. Line numbers are after the change.
- **Not touched:** shared files, other labs, md rule files, LAB_STATUS, the glossary. No shared change was needed: the Tests use the new shared `TestQuestion.followUp`, and the shared `keyed()` from `shared/engine/noRepeat.ts` (import only).
- **Not committed.** No screenshots deleted.

## 1. Summary

| Decision | Status |
|---|---|
| Q2: skip count first, then name × once | Done: the Unit 2 Watch, Check, Now you try, Practice, Key Idea and Test explanations. The Unit 3–5 wording now says "Skip count by Ns". Sizes are limited so skip counting stays easy. |
| Q4: a follow-up after every Yes/No | Done. 2 new Check follow-ups and 2 new Test follow-ups. The Module Test gets them through the shared question makers. Every other Yes/No already went on to a typed step. |
| Q6: "Right!" when the answer is No | Checked: all 3 No-answer Checks already start "Right!". No change was needed. |
| AP1: any cut is right | Still true. Choose the cut was not changed. |

## 2. Q2: skip count first, then ×

**The rule in code.** `diagrams/apKit.tsx:75` `skipOk(rows, per)` allows:
- rows of 2–5 or 10, any number of rows;
- rows of 6–9 only up to 3 rows (7, 14, 21).

`apKit.tsx:81` `cornerOk` is looser: it also allows rows of 6. It is used only for the "corner is missing" big rectangle (see §5).

### The Watch picture
`diagrams/scenes2.tsx` `sidesFrames` is used by the Unit 2 Watch "Rows of squares", the rug tab, the Checks and Practice. In its "add" step:
- each row lights up violet when its count appears (`:112`);
- the caption is "Skip count the rows by 7s: 7, 14, 21." (`:117`), and the work line is "7, 14, 21";
- then comes the existing step "3 rows of 7. We write 3 × 7.", then "3 × 7 = 21".

So the order is: before (rows) → action (skip count) → after (name it with ×). The rows go back to blue for the hint pictures (`:136`). The voice reads "7s" as "sevens" (shared `mathSpeech`).

Other picture captions changed:
- `scenes2.tsx:185` "Gaps!" fill: "Skip count the rows by 7s: …"
- `:233` missing side: "Skip count by 6s until you reach 24: …"
- `scenes3.tsx:88` "Skip counting by 7s is hard. Break the 7 apart."
- `scenes3.tsx:139,151` "Green: 3 rows of 5. Skip count by 5s: 5, 10, 15."
- `scenes4.tsx:258,277` the same for the L shapes.

### Unit 2 (`units/AreaMultiplyingSideLengths.tsx`)
- **Look here** (`:30,32`): "Look here. Skip count the rows, one row at a time." / "Look here. Skip count until you reach the area."
- **Check Q1, step 3** (`:120`): "Skip count the rows by 5s: 5, 10, 15, ☐."
  - Answer **20**.
  - Praise: "Yes! 4 rows of 5 is 20. We write 4 × 5 = 20."
  - Look here moves to the skip-count stop. That Watch stop shows 7, 14, 21, never 20.
- **Check Q2:** the nudge is "Skip count by 5s until you reach 15."
- **Check Q3:** the option is now "Skip count the rows by 7s" (`:184`). Then "Skip count the rows by 7s: 7, 14, 21, ☐." (`:199`).
  - Answer **28**.
  - Show: "7, 14, 21, 28. 4 rows of 7. We write 4 × 7 = 28."
- **Check Q4** (rug): the nudge is "Skip count the rows by 8s." The show line is "8, 16. 2 rows of 8. We write 2 × 8 = 16."
- **Now you try:**
  - The question is "R rows of C. Skip count the rows by Cs. What is the area?" (`:326`).
  - A right answer gets "Yes! 6, 12. 2 rows of 6. We write 2 × 6 = 12.", and each row's count shows beside it (`:318`).
- **Practice:**
  - `size()` (`:395`) keeps skipOk. 4 rows come only as rows of 5 or 10; 5–6 rows come only as rows of 10.
  - `lead()` (`:403`) means a hint never prints the answer (2 rows of 6: "6, …").
  - **Side lengths (picture):** step 3 is "Skip count the rows by Cs. What is the area?" (it was "R × C = ☐").
  - **Side lengths (words):** the hint and Show me skip count. "1 unit longer" also draws an easy size.
  - **Missing side / Square units:** "Skip count by Cs until you reach A."
  - **Write it with ×** (`:718`): reordered. Rows → "Skip count the rows by Cs. What is the area?" → "R rows of C. How do we write it with ×?". × now comes after the skip count.
- **Key Idea** (`:820`): "Skip count the rows, one row at a time. Count by the squares in a row. Then write it with ×. Rows go first: rows × squares in a row. Area is in square units."
- **The unit title stays** "Area = Rows × Squares in a Row".

### Unit 2 Test (`units/AreaMultiplyingSideLengthsTest.tsx`)
- Every size keeps skipOk (`:17`).
- The big one (`:45`) is 4 rows of 5 or 10, or 5–6 rows of 10.
- Missing sides use `missingSize` (`:29`): the side is drawn evenly first. Without this, side 2 came up 45% of the time.
- Every explanation skip counts first: "3 rows of 7. Skip count by 7s: 7, 14, 21. 3 × 7 = 21."

### Units 3–5
- All "Add the rows (of N)" and "That adds the sides. Add the rows." lines became "Skip count by Ns" or "Skip count the rows". This covers the Check nudges and reasons, Practice hints, Show me, and the Now you try reasons:
  - Unit 3 `AreaDistributiveProperty.tsx`
  - Unit 4 `CompositeRectilinearAreas.tsx:99–324, 558, 874–1031`
  - Unit 5 `Perimeter.tsx:135, 223, 242, 600–606, 804–811`
- **Unit 3 Cut after 5** hint (`:552`): it no longer prints the answer for 2 rows ("5, …"). Before, it showed "5, 10" when the answer was 10, in 20% of draws.
- **Sizes limited with skipOk:**
  - Unit 3 How many rows? (`:817`) and Two cuts (`:954`), and U3 Test Two cuts (`:131`) and Cut anywhere (`:194`): the pink part.
  - Unit 5 Area or perimeter? (`Perimeter.tsx:580`) and its Test story (`PerimeterTest.tsx:57`).
  - Same fence pairs (`scenes5.tsx:393`; every perimeter still has 2 or more pairs).
- **Corner is missing** big rectangle: `cornerOk` (`CompositeRectilinearAreas.tsx:930`, `CompositeRectilinearAreasTest.tsx:151`, through the new `ok` option on `cleanL`, `scenes4.tsx:108`).
- **Unit 1 is unchanged.** It still adds rows ("Add the rows: 4, 8, 12"). See §6.

## 3. Q4: Yes/No follow-ups

| Where | Yes/No question | Follow-up (typed) | Answer |
|---|---|---|---|
| U3 Check Q3 (`AreaDistributiveProperty.tsx:249`) **new** | "Do the two cuts make the same area?" (Yes) | "The whole rectangle is 5 rows of 6. Skip count by 6s: 6, 12, 18, 24, ☐." | **30** |
| U5 Check Q4 (`Perimeter.tsx:266`) **new** | "Same perimeter. Do they have the same area?" (No) | "B covers more. How many more square units? 24 − 21 = ☐." | **3** |
| U1 Test `gapsQuestion` (`UnderstandingAreaAsTilingTest.tsx:82`) **new**; also Module Q2 | "Do the squares cover it with no gaps and no overlaps?" | "With no gaps and no overlaps, how many squares cover the rectangle?" | R × C (6–24) |
| U3 Test `checkSplitQuestion` (`AreaDistributivePropertyTest.tsx:114`) **new**; also Module Q12 | "Ana cut R rows of C after 5. Is the pink part right?" | "What is the area of Ana's whole rectangle?" | R × C (21–54) |
| U1 Check Q2, Q3; U3 Check Q4; U1 Practice "No gaps"; U3 Practice "Is the cut right?" | (already had one) | typed area / "Fix it. 3 rows of 2 = ☐" / whole area | unchanged |

- **Help ladder on the new Check follow-ups.** Each has a nudge, named reasons, a show-it and a Look here:
  - U3: the reasons are 24 "That is 4 rows. Count the 5th row.", 11 "adds the sides", 36 "That is 6 rows". The show-it plays the Unit 2 skip-count picture for 5 rows of 6. Look here goes to "Another cut".
  - U5: the reasons are 45 "Take away. Do not add: 24 − 21." and 24 "24 is B. Take away A". Look here goes to "Same fence".
- **Test follow-ups** read the same after a Yes or a No and don't say which was right. They ask the fact that decides part 1:
  - the squares a rectangle needs (U1);
  - the whole rectangle, all R rows (U3).
- **A sitting never shows the same rectangle twice.** The new `rectKey` (U1, `:15`) and `wholeKey` (U3, `:25`) use the shared `keyed()`, so the engine redraws a question when its rectangle is a repeat. The lab's own size rules are kept.
- **Q6:** U1 Q2, U3 Q4 and U5 Q4 (the No answers) all say "Right! …".

## 4. Verification

**Static checks**
- **Type check:** `npx tsc --noEmit -p tsconfig.app.json`: **0 errors**.
- **eslint** on the lab: **0 errors**, 40 warnings. All are the existing `react-refresh/only-export-components` kind; the +1 is from the new `skipOk`/`cornerOk` exports in `apKit.tsx`.
- **Build:** `npx vite build` (to a scratch outDir): **built**. The only warnings are the existing chunk-size ones.
- **Test imports:** no `*Test.tsx` imports a unit file.
- **English:** `english-check.cjs --grade 3`: **0% over the limit** in every kind. The flags are 17 "whole" (+1: "Ana's whole rectangle") and the same 3 false "1 points" flags.

**Brute force** (esbuild bundle + node; 3,000 sittings per Test, 10,000 draws per Practice bucket)

| Check | Result |
|---|---|
| Repeated question in a sitting | **0** in every Test and the Module Test |
| Yes/No without a follow-up | **0** |
| Follow-ups drawn | 6,000 per Test with Yes/No; answer printed in part 1 or its own prompt: **0** |
| Yes/No half Yes | U1 and U3 Tests: 0 sittings off. Slot Yes shares are 49–51%. In the Module, the 4 two-way slots are 2 Yes/No and 2 unit picks, so the Yes/No pair alone is off in 994 of 3,000 sittings. That is as before; each slot is about 50%. |
| Top answer per slot | All ≤ 36.1% except the two-way slots, which are about 50%. Follow-up tops: 25.8% (U1) and 9.7% (U3). U2 missing side is now 25.5% / 26.0% (it was 45.5% / 43.2% before `missingSize`). |
| Printed number = answer | Only the by-design read-off slots: U3 Q5 and Module Q11 (rows tall), U4 Q3 and Module Q17 (own side). Also U5 Q3 and Module Q23, where the picture's alt label says "a shape with 4 sides" and the missing side is 4. That is an alt label only and was there before. |
| Practice | Skip-count hints that print the answer: **0** (Cut after 5 was 2,033 before the fix). Skip counts that are not easy: 0, except Corner, where 48% are rows of 6 (allowed by cornerOk). Top answers: Corner 27.0% / 31.0% / 10.5%; Write it with × step 1 is 35.5%; everything else is ≤ 35.6%. |

**Screenshots** (headless Edge; a temporary harness page; transitions turned off in the harness so the end state shows). In `screenshots/`:
- `d1f-u2-watch-skipcount-820.png` and `-1180x820.png`: the rows lit violet with 7, 14, 21, then the "write" step, and the Unit 2 Watch pair.
- `d1f-u3-check-q3-followup-820.png` and `-1180x820.png`: Yes ✓, then "Skip count by 6s: 6, 12, 18, 24, ☐" beside the 5-rows-of-6 picture.
- `d1f-u5-check-q4-followup-820.png` and `-1180x820.png`: "Right! Not the same area.", then "24 − 21 = ☐".
- `d1f-u3-practice-checksplit-followup-820.png` and `-1180x820.png`: No ✓, then "With all 3 rows, what is the whole area?"
- `d1f-u1-test-gaps-followup-820.png` and `-1180x820.png`: part 1 answered, then "how many squares cover the rectangle?"
- `d1f-u3-test-checksplit-followup-820.png` and `-1180x820.png`: "What is the area of Ana's whole rectangle?"

The harness, vite and headless Edge were stopped and removed afterward. Not checked: the voice or a real iPad.

## 5. Calls I made (Mr. Lee away; easy to undo)
1. **The skipOk limit** (rows of 6–9 only up to 3 rows) is my reading of "rows of 2, 3, 4, 5, 10 are easiest". Because of it, Unit 2 now has mostly 2–3 rows, and 4–6 rows only with rows of 5 or 10.
2. **Corner is missing** uses the looser cornerOk (also rows of 6). With skipOk alone one answer came up 51% of the time.
3. **Unit 1** keeps "Add the rows" (repeated addition, no ×). Skip counting is named from Unit 2 on.
4. **The U5 follow-up answer is 3, and A's side is also 3** (printed). The prompt gives "24 − 21 = ☐", so the 3 can't be copied by mistake.
5. **Only real Yes/No buttons got follow-ups.** The two-way unit picks ("16 feet / 16 square feet") and "add or take away" were left as they are.

## 6. Noticed, not fixed
- **A picture can flash the old colors.** When one Check picture replaces another with the same piece names, the pieces fade from the old colors (seen in headless Edge). This is shared `StillFrame` reuse, not new.
- **Choose the cut** can still make parts like 6 rows of 7 when the student picks a cut that is not after 5. The student chose it, and AP1 says any cut is right.
- **Unit 4 "across" cuts** can make a pink part up to 9 wide (for example 3 rows of 9). The sizes were left as they are.
