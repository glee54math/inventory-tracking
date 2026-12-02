# MK2 Addition, Subtraction and Teen Numbers: new Explore moving pictures (Units 2, 3, 5), curriculum review round 1

- **Lab:** MK2 Addition, Subtraction and Teen Numbers (`MK2/AdditionSubtractionAndTeenNumbersLab`)
- **Round:** 1 (the second animation pass, "anim2": the mockup-based carousels in Units 2, 3 and 5)
- **Date:** 2026-12-02
- **Grade band assessed:** K–1 (Kindergarten first-timers who can't read, iPad, audio-first; captions are spoken)
- **Scope (from the caller):** the new Explore carousels in Unit 2 (Story Problems), Unit 3 (Break Numbers Apart) and Unit 5 (Fast Facts), their Look-here links from the Check, and how they match the approved mockup
  (`_planning/reviews/AllLabs_ExploreAnimations/mockups/mk2/project/Main.dc.html`). The rest of each unit was read only where it meets the new pictures.
- **Assumed:** all MK2 adding counts on (Mr. Lee); take away counts what is left. Mockup numbers were placeholders (build report).
- **Type check:** `npx tsc --noEmit -p tsconfig.app.json` from `pel-sr-ims`: exit 0, no errors.
- **Not done:** no browser run (no screenshots, nothing heard). Findings come from the code.

## 1. Verdict

**Ready after small fixes.** The three new pictures match the approved mockup and do what the Check and "Look here" promise: "More come" counts on from a ringed start, "Move one dot" shows a number breaking apart many ways, and none of them shows a Check answer. The biggest open question is old, but this build brought it up: Unit 2's **"Two colors"** still counts all, while Unit 1 and the lab's own word list say put together counts on. Mr. Lee needs to choose which way it goes before it can get a moving example.

**Counts:** Blocker 0 · Major 1 · Minor 5 · Polish 2

## 2. Top 5 changes

1. **C1-01:** Pick one counting way for Unit 2's "Two colors" (count on like Unit 1, or count all with the reason written in the plan). If it counts on, give it a moving example with the existing `JoinStoryPlayer`, the way Unit 1 does it.
2. **C1-03:** Color the numbers and names in the new step captions, as the rest of Units 2, 3 and 5 and the Unit 6 carousel already do.
3. **C1-04:** Group the dots by 5 in the new pictures (6 + 2 and the 8-dot trays): add a wider gap after every 5th dot, so they look like the Check's rows of 5.
4. **C1-06:** In Unit 3, number the orange dots in the still "two parts" picture that Check 1's "Look here" lands on, so that spot counts the same way as the Check.
5. **C1-05:** Change the LAB_STATUS wording from "Done: moving models in all 6 units" to "carousels in all 6 units, in review", and list the ideas that still have only a still picture.

## 3. Scorecard (new pictures only)

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 2 Story problems | OK | OK | **Weak**: "Two colors" counts all, unlike Unit 1 (C1-01); "Missing part" is only a still picture | OK | OK (no grouping by 5, C1-04) | Strong | n/a (unchanged) | Not checked |
| 3 Break apart | Strong | OK | OK | OK (Check 1 Look-here spot doesn't count, C1-06) | Strong | Strong | n/a | Not checked |
| 5 Fast facts | Strong | OK | Strong | Strong | Strong | Strong | n/a | Not checked |

## 4. Does the build match the mockup?

**Yes**, apart from the planned number swaps and two small additions that both help.

| Mockup card | Build | Match |
|---|---|---|
| Unit 2 "More come" (3 + 2) | `JoinStoryPlayer` 6 + 2 (`StoryPlayers.tsx:98-169`): "6 birds." → orange dots appear outside the box under "More come" → slide in → blue ring, "Start at 6. Count on." → 7, 8 on the orange dots → "6 + 2 = 8." Blue start, orange new, violet total. | Yes. Additions: the last blue dot shows "6" while counting on, the same as the Check's show-it (`markStart`). The number sentence stays hidden until the end; in the mockup it was faint. Both are fine. |
| Unit 3 "Move one dot" (5) | `MoveDotPlayer` 8 (7+1 → 6+2 → 5+3) and 4 (3+1 → 2+2 → 1+3) (`StoryPlayers.tsx:184-243`): dashed trays, center line, the dot lifts, moves across and turns orange, "8 = 6 + 2" (violet / blue / orange), "Ways so far" list, "Many ways make 8!" | Yes. Stopping 8 at 5 + 3 keeps the Check's 4 + 4 off screen. |
| Unit 5 fact (3 + 1) | `JoinStoryPlayer fact` 2 + 1: "2 + 1 = ?" shows first and stays, the 1 slides in with the ring, "3.", the "?" becomes 3 | Yes. It reaches the answer in under 5 seconds. |
| (not in mockup) | Unit 2 "Some go" and Unit 5 "Take away" use the shared `TakeOutPlayer`; Unit 2 "Who has more?" uses the new `CompareStepPlayer` | Same look as Unit 1's take away. Fine. |

Each mockup card had its own Play button. The build puts the examples in one shared carousel (tabs, Play / Stop, "Look here"), which is what the mockup's intro text asked for.

## 5. Look-here and Check links

| Check question | Look-here line | Lands on | Reaches the named spot | Shows the Check's answer? |
|---|---|---|---|---|
| U2-1 Jen 3 + 2 | "Start at the blue dots. Count on." | More come, `lookFrom: 3` = "Start at 6. Count on." | at once (~1 s) | No (6 + 2 = 8) |
| U2-2 Sam 6 − 2 | "Count the dots left." | Some go (TakeOutPlayer has no `startAt`) | ~4–5 s (after "9 dots.", "Take away 3.") | No |
| U2-3 4 + 3 marbles | "Count both colors." | still "Two colors" picture | at once, but nothing is counted (C1-01) | No |
| U2-4 Mia / Theo | "Line them up." | Who has more?, step 0 = "Line them up." | ~1 s | No (Zoe 7 / Ben 4) |
| U3-1 7 is 4 and ? | "Count the other part." | still try-it (9 is 2 and 7) | at once, but nothing is counted (C1-06) | No |
| U3-2, U3-3 | "Move one dot over." / "There are more ways." | 8 example, `lookFrom: 1` = "Move one dot." | ~1 s | No |
| U3-4 8 same parts | "Make both parts the same." | still "Same parts" button | at once | No |
| U5-1 add | "Start at the blue dots. Count on." | Add, from step 0 | ~2–3 s | No |
| U5-2 take away | "Some go away." | Take away, from step 0 | ~3 s | No. The Round 2 Check (4 − 1) is in the same fact family as the example (4 − 3); see C1-08 |
| U5-3, U5-4 | same two / missing number | still try-its | at once | No |

## 6. All findings

### Unit 2: Story Problems

**C1-01 · Major · Layer 3 / 5 · Needs Mr. Lee's decision**
- **Who it hurts:** the behind 2nd grader who still counts all. Unit 1 and Unit 2's "More come" teach "start at the first group, count on". Then "Two colors" shows the same two-color dot picture and counts 1, 2, 3 … 7, which lets them go back to counting all.
- **Evidence:**
  - "Two colors" counts all in the Check show-it (`WordProblemsWithin10.tsx:109`, "1, 2, 3, 4, 5, 6, 7"), its "Look here" ("Count both colors.", line 41) and the Practice Show me (`:464`, "Count them all"). Its Practice picture is the same `joinPicture` the "more come" problems use, but with count on turned off (`:457` vs `:394`; `labHelp.tsx:22-26`).
  - The lab's word list says "Units 1, 2, 4, 5, 6 | Put together counts on from the first group" (`_planning/Grade-K/AdditionSubtractionAndTeenNumbersLab/vocabulary.md:15`). Unit 1 put together counts on (`PuttingTogetherAndTakingApart.tsx:46, 65-67, 209`).
  - The builder rule "One counting strategy across the lab (K–1)" says a unit that counts another way must explain why in the plan, and `plan.md` has no reason.
  - The build report's reason for having no moving example ("both count all; no shared player fits without a new count-all join") rests on this same mismatch. `JoinStoryPlayer` (without "more come") or Unit 1's `JoinLoop` would fit if it counts on.
- **Fix (options):**
  - **A (recommended, matches "all MK2 adding counts on"):** "Two colors" counts on. Change the Check 3 show-it to "Start at 4. Count on: 5, 6, 7." with `countAlong={{ from: 4, base: 4, items: 3, markStart: true }}`, and change its Look-here line and the Practice `putTogetherTotal` hint and Show me to `countOnLine`. Then add a fourth carousel example "Two colors" (for example 5 blue + 3 orange: both groups shown, ring the blue, count on 6, 7, 8, "5 + 3 = 8"). Use `JoinStoryPlayer` with a new `together` mode that skips the "more come" slide, and move the `u2-together` spot onto it.
  - **B:** keep count all for a jar with no "first" group, write that reason in `plan.md`, and leave the still picture (but number the dots 1…n so the Look-here spot counts like the Check).

**C1-02 · Minor · Layer 3 / 4**
- **Is "Missing part" with no moving example a gap?** Mostly fine. Addend-unknown is beyond K.OA.2, so the CCSS doesn't require it at K. Practice Show me teaches it, and the still try-it shows it (`:312-320`). But it has no Check, so a student can reach the Test's two missing-part questions (`WordProblemsWithin10Test.tsx:87, 101`) having seen it only as a still picture. Inside that one step the help also counts two different ways: the hint says "Start at 3. Count on to 7 on your fingers" (`:499`), the Show me counts "the orange dots: 1, 2, 3, 4" (`:500`), and the Test hint says "Count on to the number in all".
- **Who it hurts:** the guesser who skips Explore. They meet a "?" part for the first time in Practice and hear two different counting ways in one step.
- **Fix:** no new picture needed now. Make the step count one way: change the hint to "Count the orange dots." (matches Show me, Explore "Count the orange crayons." and Units 3 and 5), or change the Show me to count on from the blue. A moving example can wait for a later pass, if Mr. Lee wants one.

**C1-03 · Minor · Layer 2 (color-matched words)**
- **Problem:** the new step captions are plain text: "6 birds.", "Start at 6. Count on.", "6 + 2 = 8.", "8 is 7 and 1.", "Look at the extras. Zoe has more." (`StoryPlayers.tsx:101-117, 186-192, 265`). Everything else in Units 2, 3 and 5 colors its numbers and names, including the carousel's own `say` line under the picture. The rule "Color a unit everywhere or nowhere" lists "Explore text and carousel lines". MK2 Unit 6's carousel colors its captions (`MovingPictures.tsx:60-93`, after the earlier review's C1-11). The mockup showed plain captions, but it only showed the motion and the dot colors.
- **Fix:** let the caption builders return ReactNode, the way `MovingPictures` does:
  - Join: start number blue, new number orange. Leave the counted list plain.
  - Move dot: left part blue, right part orange.
  - Compare: "Zoe" blue, "Ben" orange.
  - Keep any `speak` text as plain strings.

**C1-04 · Minor · Layer 5 (chunk by 5)**
- **Problem:** `JoinStoryPlayer` draws 6 + 2 as 8 dots in one row, with no gap after the 5th dot (`StoryPlayers.tsx:151-161`). `MoveDotPlayer` 8 puts 7 dots in one tray row (`:228-233`). The rule "Chunk by 5" asks for rows of 5, or, for one row, a wider gap after every 5. The Check and Practice picture for the same stories, `SplitGroup`, uses rows of 5. The mockup's 3 + 2 never needed a gap, so the problem came in with the number swap.
- **Who it hurts:** the first-timer, who can't see "5 and 1 more" at a glance and counts 6 blue dots one by one before "Start at 6" makes sense.
- **Fix:** in both players, add about 12 px to the x position of every dot after the 5th (`x = 22 + j*GAP + (j >= 5 ? 12 : 0)`; widen `boxW` and the trays to fit). Keep one row so the slide-in and the move across still read left to right.

**C1-07 · Polish · Layer 4 (voice; English checker's area, noted for the merge)**
- `CompareStepPlayer` step 0 says "Line them up.", and step 1's caption "Line them up: 1" is spoken "Line them up. 1." (`voice.tsx spokenCaption`, `StoryPlayers.tsx:265`), so the same words are said twice in a row. **Fix:** give step 1 `speak="1."`, as `JoinStoryPlayer` does for its count.

### Unit 3: Break Numbers Apart

**C1-06 · Minor · Layer 3 / 4 (Explore counts like the Check)**
- **Problem:** Check 1 ("7 is 4 and how many more?") sends "Look here. Count the other part." to the still `u3-split` picture (`DecomposingNumbers.tsx:33, 266-271`). That picture just says "9 is 2 and 7", and nothing is counted. The Check's show-it counts the orange dots 1, 2, 3. The new carousel doesn't count parts either, so the unit's core question has no spot in Explore that counts the other part.
- **Fix:** give the try-it `SplitGroup` `numbered={{ from: shownA, items: shownB }}` so the orange dots carry 1…n, and change its line to "Count the orange dots. 9 is 2 and 7." That is cheap, still, and counts the same way as the Check.

Carousel: Strong. The 8 example starts at "Move one dot." on a Look-here play. The moving dot keeps its place, so only one dot moves. Stopping at 5 + 3 keeps Check 4's answer (4 + 4) hidden. The 4 example shows 2 and 2 without saying "same", so it doesn't give away Check 4.

### Unit 5: Fast Facts

**C1-08 · Polish · Layer 3**
- The Take away example is 4 − 3 = 1 (`FastFactsWithin5.tsx:174`). The second Check round asks 4 − 1 (`SETS[1].sub`, `:47`), and the picture of 4 dots splitting into 3 and 1 already holds that answer. The builder's list of facts to avoid covered turnarounds of adding facts but not the other take-away in the same family. **Fix:** use 3 − 2 = 1. No Check in either round uses 3 − 2 or 3 − 1.

The Add example (2 + 1, count on, the fact stays on screen) is Strong: it matches the Check show-it exactly and is short.

### Whole lab

**C1-05 · Minor · LAB_STATUS accuracy**
- **Is "Done: moving models in all 6 units" accurate?** Only partly. Every unit now has a carousel, but the same cell says Units 2, 3 and 5 are "build only, not reviewed yet", and elsewhere on the board "Done" means reviewed. Six Explore ideas still have only a still picture:
  - Unit 2: "Two colors" and "Missing part"
  - Unit 3: "two parts" (the `u3-split` spot) and "Same parts"
  - Unit 5: "Same two" and "Missing number"
- **Fix:** change the cell to: "Carousels in all 6 units (U1, U4, U6 reviewed 3 rounds; U2, U3, U5 from the approved mockup, review round 1, 2026-12-02). Still pictures only: U2 Two colors / Missing part, U3 two parts / Same parts, U5 Same two / Missing number." Mark it Done after the review rounds close.

## 7. Persona walkthrough highlights

- **First-timer, Unit 2:** the carousel opens on "6 birds.", the orange dots arrive under "More come" and slide in, a blue ring and the "6" on the last blue dot show where to start, and 7, 8 are spoken one at a time. "Watch first" holds the Check until this example has played. When she misses Check 1, "Look here" jumps straight to the ring ("Start at 6. Count on.") within about a second. She gets unstuck.
- **Behind 2nd grader, Unit 2:** counts on in "More come" because of the ring, then reaches Check 3 (marbles, two colors). The show-it counts 1 … 7, so he learns that counting all is fine when nothing "comes" (C1-01).
- **Guesser, Unit 3:** taps "No" on "Is there another way to make 5?". The "Look here" plays "Move one dot." at once, and the dot visibly crosses and turns orange while the sentence changes from 8 = 7 + 1 to 8 = 6 + 2. That is exactly the idea the Check tests.

## 8. What's working well

- One `JoinStoryPlayer` serves both the story ("More come") and the bare fact (Unit 5), with the same ring, start label and count-on numbers as the Check's `SplitGroup` show-it.
- `lookFrom` is used where the picture builds up (Unit 2 More come: 3; Unit 3: 1), so every Look-here reaches its named step within about 5 seconds.
- The planned number changes keep every Check answer off screen: Unit 2 avoids 5 / 4 / 7 / Mia / Ana, Unit 3 stops 8 at 5 + 3, and Unit 5 avoids 3 + 1, 2 + 3 and their turnarounds.
- The repeated "2 more come." caption (steps 1 and 2) is said once; count steps say only the new number.
- Reduced motion jumps to the after picture (`reduceJump`), and the CSS turns off the slides.
- The old `useWatch` demos and "Tap Watch first." lines are gone from Units 2, 3 and 5 (only Unit 6's count-on helper still uses `useWatch`).

## 9. Rule gaps (proposed for `math-lab-builder.md`)

1. **From C1-04 (MK2 anim2; K–2):** "When you change a mockup's numbers, re-check chunk by 5: any row of 6 or more dots in a new player gets a wider gap after every 5th dot." Scope: K–2 dot pictures. *Is this K–2 only, or all grades with dot rows?*
2. **From C1-03 (MK2 anim2; all labs):** "A new carousel player's captions use the unit's colored words (ReactNode captions); a plain-text mockup caption is not an exception." Scope: all labs that color words.
3. **From C1-08 (MK2 anim2; K–2 facts):** "Explore examples avoid every fact in the same fact family as a Check fact in any Check round (turnarounds and the other take-away), not only the exact fact." Scope: K–2 fact units. *K–2 only, or all grades?*

## 10. What I could not check

- Nothing was seen in a browser or heard. Not checked: the iPad portrait widths of the 8-dot pictures (about 460–620 px wide; both scroll sideways if needed), the moving dot's motion, and speech timing (the "Line them up." repeat and the Look-here lead line).
- No real students or real iPad speech.
- Practice, Tests and Mastery in Units 2, 3 and 5 were not re-reviewed (they did not change in this build).
