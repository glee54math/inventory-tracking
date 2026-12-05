# MG6 Area & Perimeter: round 1 fixes (2026-12-05)

- **Fixer:** math-lab-fixer (general-purpose agent following `pel-sr-ims/.claude/agents/math-lab-fixer.md`).
- **Fix list:** `round-1-merged.md`. Mr. Lee was away, so every lead call in it counts as approved. Text comes from `round-1-curriculum.md` (C1) and `round-1-english.md` (E1) unless a call said otherwise.
- **Paths:** relative to `src/pages/math-levels/MG6/AreaAndPerimeterLab/` unless shown in full. `scenesN` means `diagrams/scenesN.tsx`. Line numbers are after the fixes.
- **Shared files:** none edited. Everything is in this lab's folder, plus the shell's two one-line fixes and this lab's own planning files. `shared/anim/GeoCheck.tsx` is only imported (`GeoPlay`, `geoSteps`). Nothing was logged in `MG6_COORDINATION.md` because no shared file was touched.
- **Already fixed by the lead (not redone):** E1-01 (× spoken "times" in `shared/tts/mathSpeech.ts`).

## Lead calls applied

| Call | What I did |
|---|---|
| **M1:** Look here says how to find the answer; Explore never ends on a Check answer | **Look here lines:**<br>• U1 `covered` / `same` (`units/UnderstandingAreaAsTiling.tsx:26`, `:28`)<br>• U2 `add` (`units/AreaMultiplyingSideLengths.tsx:26`)<br>• U3 `other` "Count the area of each cut." (`units/AreaDistributiveProperty.tsx:30`)<br>• U4 `corner` "Watch the corner." (`units/CompositeRectilinearAreas.tsx:29`)<br>• U5 `fence` "Count the fence, then count the squares inside." (`units/Perimeter.tsx:27`)<br><br>**Numbers moved:**<br>• U1 Check Q4 is now 14 = 14.<br>• The U2 missing-side Watch is now 24 with a top of 4 (6 rows), and Check Q1 uses 4 rows of 5.<br>• The U4 Watch L now has a pink side of 2; Check Q3 asks for 3. |
| **M2:** no unit before the unit pick | U2 Check Q4 and its follow-up; U2 story bucket; U5 Check Q1 (`bare` walk frames, praise "Yes! 24.", `units/Perimeter.tsx:75`, `:99`); U5 Check Q2 prompts; U5 areaOrPerim (`bare` area/perimeter frames, `scenes5` `WalkOpts.bare`). Test story prompts no longer name "square meters". |
| **M3:** redraw when a printed number equals the answer; report 0% | **Redraw rules:**<br>• `cleanL` in `scenes4` (U4 Practice and Test)<br>• the U3 redraws: a cut after 5 always uses 7–9 in a row; the `rowsTall` loop; the `twoCuts` filter<br>• Test `leftPart` / `cutAnywhere` loops<br>• U5 `polySides`<br><br>**New `greenDone` still frames** (`scenes3`, `scenes4`): the pink part is never asked over the green running totals.<br><br>**Check numbers chosen by hand:** U3 Q2 is (4, 8, 5); U4 Q3 is {2, 6, 5, 3}.<br><br>**Brute force:** 0% (see Verification). |
| **M4:** no-picture Practice for the no-picture Test kinds | **U2 story bucket:** half the draws are words-first on every step.<br>**U5 areaOrPerim:** half the draws are words-first; the picture comes only as help. |
| **M5:** choose the cut in Unit 3 | New Practice bucket **Choose the cut** (`chooseCut`, `units/AreaDistributiveProperty.tsx:614`):<br>• The student taps a dashed line (`diagrams/CutPick.tsx` `RectCutPick`).<br>• Right: after 5, or after Cn − 5. Any other cut gives "That cut makes rows of 3 and rows of 4. Cut so one part has rows of 5." and stays on the step, with the help ladder (Show me plays the cut after 5).<br>• Then: the green part, the pink part and the whole, all from the student's own cut.<br>• Added to `SPLIT_BUCKETS` / `requiredBuckets` / `problems`. |
| **M6:** pick the cut in Unit 4; rewrite the corner story | **cutL picture draws** (half of the bucket, `units/CompositeRectilinearAreas.tsx:615`):<br>• Step 1 is an ungraded "Tap a dashed line" (`LCutPick`, no Show hint; either cut is right).<br>• The parts and the whole come from that cut. `lFrames` gained an `across` cut, with each part's own sides shown and the caption "Cut across. Green: 5 − 2 = 3 rows. Pink: 4 + 3 = 7 in each row."<br>• Afterward, the other cut plays once, and the wrap-up gives both number sentences ("Both ways make N square units").<br><br>**Corner bucket:**<br>• Renamed "A corner is missing".<br>• Story: "This shape is 5 rows of 7 with a corner missing. We fill in the corner."<br>• The last step never prints "−". The typed version reads "The big rectangle is 35. The corner is 9. What is the area of the shape?"; the hint is "Is the corner part of the shape?". |
| **M7:** two-button rule | **New `playOnMiss`** (`diagrams/apKit.tsx`): a wrong tap keeps the question, gives ✗, plays that step's show-it at once, and the student answers again.<br>**Used on:**<br>• U1 "No gaps" (`units/UnderstandingAreaAsTiling.tsx:611`)<br>• U3 "Is the cut right?" (`units/AreaDistributiveProperty.tsx:829`)<br>• the U2 story unit pick<br>• the U5 areaOrPerim unit pick (that show-it uses the frames with units) |
| **M8:** a picture and the help ladder for "one more row" / "1 unit longer" | **New scenes** with the added row or column in violet, and `showMe` + `showMeHoldMs` on each step:<br>• `moreRowFrames` (`scenes1`): U1 grid step 2, `units/UnderstandingAreaAsTiling.tsx:454–470`.<br>• `moreColFrames` (`scenes2`): U2 sides step 2, `units/AreaMultiplyingSideLengths.tsx:391–403`. |
| **M9:** "the side marked ?" | **Now "the side with the question mark"** in the U2 and U5 Tests and Practice; in U4 it is "the top with the question mark".<br>No bare " ?" is left in any text: `speakableText` never says "what number" (brute force). |
| **M10:** long / wide (lead call: English checker's rule) | • **Unit 2:** the generators never make long < wide (`size()` gives Cn > R in Practice and Test). The rug Watch teaches it: "6 feet long: the top. 4 feet wide: the side." (`scenes2` `teachLW`).<br>• **Unit 4:** asks "How long is the pink part's top?" (Check Q2 `:149`, Practice `:820`), and the Watch says "The pink part's top is 3."<br>• **Tests:** "wide" is gone from the U3 and U4 Test words and labels. |
| **M11:** no "by", no "cut off" | **U4 Check Q4** (`:273`): "This shape is 4 rows of 6 with a corner missing. We fill in the corner. Do we add the corner or take it away?"<br>**Also changed:** the Practice story, the Test `cornerTotal` / `cornerSentence` words and labels, and the U5 Check / Test aria labels ("7 long and 3 wide"). |
| **M12:** E1-05 to E1-08 | • **E1-05:** the U5 Test unit item reads "… A fence goes around it. How long is the fence?" / "… Grass covers it. How much space does the grass cover?"<br>• **E1-06:** "How long is the fence? Pick the right words." / "How much space does the rug cover? Pick the right words." (U5 Check Q1, Practice; U2 Check Q4: "How much floor does the rug cover? Pick the right words.")<br>• **E1-07:** the U3 Test reads "A rectangle is 4 rows of 8. Cut it after 5. What is the area of the part on the right?"<br>• **E1-08:** the U2 side item reads "A rug covers 21 square feet. One side is 7 feet. How long is the other side?" (3 feet / 3 square feet), in Practice and Test. |
| **M13:** the Show me caption names the drawn student | `splitFrames` takes `name` (`scenes3`), and the caption is now "{name} cut … Look at the pink part." with no pronoun. The Practice name is passed in; the Test passes "Ana". |
| **M14:** U4 Check Q2 box color | The found top (`pTopN`) is now orange like every top, matching the orange answer box. The praise and the Watch caption use orange too (`scenes4`, `units/CompositeRectilinearAreas.tsx:160`). |

## Findings → fixes

### Unit 1 (`units/UnderstandingAreaAsTiling.tsx`, `scenes1`)
- **C1-01 (Major):** Fixed. Look-here lines say how to look (`:26`, `:28`). Check Q4 is now A = 2 rows of 7 and B = rows of 2, 6, 6 (14 and 14, "The same"), so no Watch frame shows its answer.
- **C1-02 (Minor):** Fixed. `TRY_RECTS` (`:286`) is now [3, 7], [4, 3], [3, 8], [5, 5], with no Check rectangle. The last running total stays hidden until the student types it.
- **C1-03 (Major):** Fixed. The gaps bucket uses `playOnMiss` (`:611`): a wrong Yes/No plays ask → fits (or ask → fix). The prompt is "Do the squares cover it with no gaps and no overlaps?". The diagnose depends on the kind.
- **C1-04 (Major):** Fixed. The "one more row" step has its own picture and the full ladder (`:454–470`, `moreRowFrames`). Screenshot `r1f-u1-onemorerow-*.png`.
- **C1-05 (Minor):** Fixed. `rowsWhy` (`:709`) diagnoses "one row" and "the two sides added" on both compare area steps.
- **E1-10:** Fixed (`:171`).
- **E1-11:** Fixed: "Which has more area, or are they the same?" (Check `:257`, Practice, Test, `scenes1` caption).
- **E1-12:** Fixed: "Lay one more row of N.", "This rectangle has only a few marks.", "Squares cover every space inside.", "This space has no square.".
- **E1-13:** Fixed: the fix caption depends on the kind; the "moved in" diagnose is only for gaps.
- **E1-14:** Fixed: "Row 1 has 1 square".
- **E1-15:** Fixed: "What is the area in square units?".
- **E1-16:** Fixed: "Two squares cover the same space."; shell "twice".
- **E1-27:** Fixed (Check, Practice, Test).
- **E1-31:** Fixed (Key Idea).

### Unit 2 (`units/AreaMultiplyingSideLengths.tsx`, `scenes2`)
- **C1-06 (Major):** Fixed.
  - The missing-side Watch is now `missingSideFrames(24, 4)`.
  - Check Q1 asks for one row with a 4 × 5 picture, and its show-it caption is about one row (C1-29).
  - Look here `add` says how to look.
- **C1-07 (Major):** Fixed. Q4 asks "How much space does it cover?". The show-it runs one → add with no unit, and so do the nudge and showText. The follow-up asks "How much floor does the rug cover? Pick the right words." (`:233`).
- **C1-08 (Major):** Fixed. `storyProblem` was rewritten (`:591`):
  - **askSide** (half the draws): the story gives the area and one side; the student types the other side, then picks "R feet / R square feet".
  - **area**: "How much space does it cover?", then the pick.
  - No prompt, explain or show-it says the unit before the pick.
- **C1-09 (Major):** Fixed. The story bucket is words-first on half of its draws (M4).
- **C1-10 (Major):** Fixed (M8).
- **C1-28 (Minor):** Fixed. In missing and write, every wrong choice also uses the picture's numbers (`:514`, `:702`).
- **C1-29 (Minor):** Fixed.
- **E1-02:** Fixed (Test `missingSideQuestion`).
- **E1-03:** Fixed (M10).
- **E1-08:** Fixed (Practice and Test).
- **E1-17:** Fixed: the Key Idea now states the method, not a Practice answer (`:788`).
- **E1-28:** Fixed: "Which number sentence matches the squares?" (Test).

### Unit 3 (`units/AreaDistributiveProperty.tsx`, `scenes3`, `units/AreaDistributivePropertyTest.tsx`)
- **C1-11 (Major):** Fixed (`:30`).
- **C1-12 (Major):** Fixed. Q2 is `splitFrames(4, 8, 5)` (`:79`). Its pink top is 3; the follow-up is "4 rows of 3" = 12.
- **C1-13 (Major):** Fixed. `rowsTall` (`:744`) and the Test redraw while cut = R, Cn − cut = R or Cn = R, and also when the pink area equals a printed side. The brute force gives 0% (by-design "read the side" answers left out, see Verification).
- **C1-14 (Major):** Fixed (M5, `chooseCut`).
- **C1-15 (Major):** Fixed (M7).
- **C1-30 (Minor):** Fixed. The labels are neutral in Practice, the Test and Check Q4.
- **C1-31 (Minor):** Fixed. split5's picture draws add the pick "Which number sentence adds the two parts?" (gA + pA, against gA + pw and 5 + pw) before the typed whole.
- **C1-32 (Minor):** Noted in `_planning/Grade-3/AreaAndPerimeterLab/plan.md` (Unit 3 buckets). "Joined" stays a Watch tab; Unit 4 practices it.
- **E1-07:** Fixed.
- **E1-09:** Fixed.
- **E1-18:** Fixed: "What is the area of the green part?" everywhere (Check, Now you try, Practice).
- **E1-19:** Fixed.
- **E1-20:** Fixed: every "= ☐ What …" and "= ? What …" is now "= ☐. What …"; Practice uses ☐.
- **E1-21:** Fixed: "We cut this rectangle after N. The pink part's side has a question mark."; "Every square is still there.".
- **E1-22:** Fixed: "Here is one rectangle, R rows of Cn. We cut it two ways."
- **E1-28:** Fixed: "Which number sentence adds the two parts?".
- **Extra:**
  - twoCuts never uses cut 2 = Cn − 5 (the mirror of cut 1). The pink answer never equals R or Cn.
  - The Watch "joined" caption is no longer passive ("Two rectangles make this shape.").

### Unit 4 (`units/CompositeRectilinearAreas.tsx`, `scenes4`, `units/CompositeRectilinearAreasTest.tsx`)
- **C1-16 (Major):** Fixed.
  - The Watch L and corner are {4, 5, 3, 2}, with a pink side of 2.
  - Look here `corner` says "Look here. Watch the corner."
  - The tab and the bucket are "A corner is missing".
  - The corner story no longer says add or take away.
- **C1-17 (Major):** Fixed.
  - `cleanL` redraws when an asked answer equals a printed side.
  - ownSide also redraws when pw = ph, gw = ph or pink area = green area.
  - noNumber redraws when pw equals a printed side.
- **C1-18 (Major):** Fixed (M6). Across cuts appear whenever the student picks them.
- **C1-19 (Minor):** Fixed.
  - New Practice bucket **Stairs** (`stairs`, `:985`): green, pink, "the part on the right", then the whole.
  - New Test item `stairsQuestion`, in place of the U4 Test's `pinkPartQuestion` and the Module Test's plain L total.
- **C1-33 (Minor):** Fixed. Check Q3 is {2, 6, 5, 3}: 3, 15, 27 (`:75`).
- **E1-04:** Fixed (M11).
- **E1-19:** Fixed: the Watch caption is "How many rows does pink have? Look at its own side: 2."
- **E1-21:** Fixed: "We cut the shape." / "We cut this shape."
- **E1-23:** Fixed: the Test says "the green part" / "the pink part".
- **E1-28:** Fixed: "Which number sentence finds the area of the shape?".
- **Extra:**
  - The plain U4 Test L stays 3–4 rows tall and the big one 5–6, so one sitting never shows the same shape twice (the brute force found 1.2% before).
  - The stairs aria labels are shorter.

### Unit 5 (`units/Perimeter.tsx`, `scenes5`, `units/PerimeterTest.tsx`)
- **C1-21 (Major):** Fixed (`:27`).
- **C1-22 (Major):** Fixed (M2, E1-06).
- **C1-23 (Major):** Fixed. areaOrPerim is words-first on half of its draws.
- **C1-24 (Minor):** Fixed. `polySides` (Practice `:441`, Test) only makes shapes that can exist (each side is shorter than the rest put together). The missing side never equals a printed side.
- **C1-25 (Minor, the 820 pair picture size):** Not done. Decision 12 bars short unit labels ("8 m"), and stacking the pair at narrow widths is a shared StepCarousel change. Left for the lead or Mr. Lee.
- **C1-34 (Minor):** Fixed. Walk around draws a 4- or 5-sided shape (all sides known) a third of the time (`walkPolyProblem`, `:453`; `missingPerimFrames(sides, -1)`).
- **C1-35 (Minor):** Fixed. Practice goes to 10 long.
- **C1-36 (Polish):** Fixed. Area never equals the perimeter in areaOrPerim or in the Test story/unit items.
- **C1-30b:** Fixed: "the side with the question mark".
- **E1-05:** Fixed.
- **E1-06:** Fixed.
- **E1-24:** Fixed: "14 is the sides you know. Take 14 away from 20." in Check and Practice. "Left" is only a place now.
- **E1-25:** Fixed (`:215`).
- **E1-26:** Fixed (`:737`).
- **E1-29:** Fixed (goal, `:864`).
- **E1-30:** Fixed (`scenes5` hint).
- **E1-32:** Fixed (Practice hints, Test explain).
- **Extra:** sameFence never draws a rectangle 1 row tall (`fencePair`), and asks "Which has more area, or are they the same?".

### Shell and Tests
- **C1-26 (Polish):** Fixed: the comment now says "Decision 8" (`MG6/MG6_AreaAndPerimeterLab.tsx:304`).
- **E1-16 (shell):** Fixed: "Solve each kind of problem twice with no help." (`:121`).
- **C1-27 (Minor, shared):** Not fixed here. The shared "Turn on sound" banner covers the bottom of the screen; it shows in every `r1f-*` screenshot. Reported for the shared-shell owner.
- **C1-37 (Polish):** No change beyond C1-09 and C1-23. The Module Test stays at 25 questions, pass 23 (`moduleStars`).

### Vocabulary and plan
- `_planning/Grade-3/AreaAndPerimeterLab/vocabulary.md`:
  - every changed word is marked *(r1)*: long / wide, "Pick the right words", "A corner is missing", "the side with the question mark", "Take … away from …", "Every square is still there", cut down / across, choose the cut;
  - new avoided words: "by", "cut off", "2 times", "How do we say";
  - a note that "distance" is only the title word;
  - "edge" is still first said in Check 3, with the pink edge squares (E1-10 note).
- `plan.md`: the C1-32 note.

## Verification

**Static checks**
- **Type check:** `npx tsc --noEmit -p tsconfig.app.json` gives **0 errors** across the whole app, so none from the other MG6 labs either at the time it ran.
- **eslint** on `MG6/AreaAndPerimeterLab` and the shell: **0 errors**. The 39 warnings are all the existing kinds: react-refresh "only export components" warnings, plus 1 unused disable comment in the shell.
- **Build:** `npx vite build`, written to a scratch `--outDir` so the shared `dist/`, which other agents may be using, was not touched: **built**.
- **English check:** `node scripts/english-check.cjs --grade 3` on the lab and the shell finds 738 strings.
  - **Over the length limit:** 0% for task, after-answer and screen text.
  - **Fixed from what it flagged:** the stairs aria labels (too long) and the passive Watch caption "Two rectangles are joined."
  - **Left as they are:**
    - 14 "whole" homophone notes (a taught word, always said over a picture, as in round 0);
    - 3 false "1 points" plurals (the shapes always have 4–5 sides).

**Brute force**
How it ran: vite `ssrLoadModule`. Each Practice bucket was drawn 2000 times. Choose-the-cut and Pick-the-cut were played through their tap: a wrong cut first, then a right cut or a random one. Each Unit Test and the Module Test was sat 1500 times.
- **Repeated questions per sitting:**
  - 0 in the U1, U2, U3 and U5 Tests and the Module Test.
  - The U4 Test shows 15 of 1500 "repeats". These are 2 different L shapes with the same printed numbers and the same total (for example, 3 rows of 5 + 2 rows of 2 and 5 rows of 2 + 3 rows of 3, both 19). They are not the same question.
  - Since this round, the plain L is 3–4 rows tall and the big one is 5–6, so a real repeat can't happen. The same goes for the U5 plain (3–6 long) and big (7–10 long) walks.
- **Yes/No split:**
  - Practice: U1 gaps 51.8% Yes; U3 checkSplit 49.5% Yes.
  - Tests: every two-way slot is 50.0% (`yesNoSlots`) in all Unit Tests and the Module Test, including the unit-word items.
- **A picture number equals the asked answer: 0%** in every Practice bucket, every Unit Test and the Module Test.
  - Left out on purpose: steps whose skill is reading a side label ("How many rows does the pink part have?", "How many squares fit in each row?"), and answers equal to an earlier answer in the same problem.
  - Before this round: the U3 rows-tall answer was printed in 36% of Practice draws and 33% of Test draws; U4 was at 19% and 27% (C1-13, C1-17).
- **Unit word before the unit pick: 0** in the texts and on the picture at the pick (U2 story, U5 areaOrPerim, the U2 and U5 Test unit items).
- **Answer printed before it is asked: 0** (story, earlier prompts and earlier explains).
- **"Try one like it" draws the same problem: 0** (`makeUnlike`, 300 per bucket).
- **`speakableText()`:** run on every story, prompt, hint, Show me, explain, choice, wrap-up, frame caption and wrong-cut reason. Nothing says "what number" or a raw × / ÷.

**Screenshots** (kept, in `screenshots/`):
- **U3 choose-the-cut:**
  - before the tap: `r1f-u3-choosecut-820`, `-1180x820`, `-1366x768`;
  - a wrong cut, red line plus hint: `r1f-u3-choosecut-wrongcut-820`;
  - a right cut, then "What is the area of the green part?": `r1f-u3-choosecut-after-820`.
- **U4 pick-the-cut:**
  - before the tap: `r1f-u4-pickcut-820`, `-1180x820`, `-1366x768`;
  - after "Cut across", with each part's own sides shown: `r1f-u4-pickcut-across-820`.
- **Two-button wrong tap:** the same question stays, ✗ shows, and the show-it plays.
  - U1 gaps: `r1f-u1-gaps-wrongtap-820`, `-1180x820`;
  - U3 checkSplit: `r1f-u3-checksplit-wrongtap-820`;
  - U5 unit pick (the show-it with units): `r1f-u5-unitpick-wrong-820`.
- **"One more row" with its picture** (the new row in violet, after a miss): `r1f-u1-onemorerow-820`, `-1366x768`. The U2 "1 unit longer" version: `r1f-u2-onemorecol-820`.
- **U5 unit pick:**
  - before: the picture reads "Area: 15 / Perimeter: 16" with no unit; `r1f-u5-unitpick-before-820`, `-1180x820`;
  - after: `r1f-u5-unitpick-after-820`, `-1366x768`.
- **Seen in the shots:**
  - The shared "Turn on sound" banner covers the bottom of every screen (C1-27).
  - On a wrong cut in Choose the cut, the picture box above the story is empty: the step has no `visual` until the cut is right, and the shared engine shows the Look-here frame anyway. It is harmless, but the lead may want `visual` to show the plain rectangle there.

## New rule ideas (for the lead; I did not edit rule files)

1. **Ask the next part over a still "done" frame** (source: MG6 Area & Perimeter, U3/U4 round 1; scope: all grades with running-total pictures). When a part's area is asked right after another part was counted, use a still frame that shows that part's total but not its running totals. "5, 10, 15, 20, 25" beside the green part showed the pink answer (20) in 1 of 5 draws.
2. **A pick that changes the steps uses getter steps, with both plans built first** (source: MG6 Area & Perimeter `chooseCut` / `cutL`, after MG2 Unit 7; scope: all labs). After the pick, "Try one like it", `problemKey` and the brute force all see the same steps. Show the other way once afterward when both ways are right.
3. **Unit picks: no "N unit" anywhere before the pick, including picture labels and show-it captions** (source: MG6 Area & Perimeter U2/U5; scope: grades 2–5, labs with unit words). Draw the picture with `bare` totals, and use the unit frames only for the wrong-pick show-it.
4. **Test sittings that use one generator twice need ranges that don't overlap** (source: MG6 Area & Perimeter U4/U5 Tests; scope: all labs). A "plain" and a "big" draw from the same generator repeated a question in about 1% of sittings.
