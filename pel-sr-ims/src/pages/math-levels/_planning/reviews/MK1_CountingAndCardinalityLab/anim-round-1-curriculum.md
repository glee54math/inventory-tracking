# MK1 Counting and Cardinality: Explore moving pictures, curriculum review round 1

- **Lab:** MK1 Counting and Cardinality (all 4 units), Explore "Watch" carousels + color / rows-of-5 changes
- **Round:** anim round 1 (first review of the moving pictures), 2026-12-02
- **Grade band assessed:** K–1 (Kindergarten first-timers, non-readers, iPad, audio-first; captions spoken, counts say only the newest number)
- **Scope:** the new carousels (`diagrams/MovingPictures.tsx`), their placement in each unit's Explore, the "Watch first" gate, the Unit 4 color and chunk-by-5 changes, shared `NumeralTrace.tsx` and the `Equation` sign labels. Practice / Test logic was not re-reviewed except where these changes touch it.
- **Assumed:** the approved mockup (`AllLabs_ExploreAnimations/mockups/mk1/project/Main.dc.html`) sets the look, text and colors; the builder's report (`anim-round-0-build.md`) lists its deliberate changes.
- **Type check:** `npx tsc --noEmit -p tsconfig.app.json` from `pel-sr-ims`: passes, no errors.
- **Not done:** no browser run, no sound heard. Layout and timing findings are worked out from the code.

## 1. Verdict

**Ready after fixes.** Units 2–4 have strong pictures that match the mockup and teach the unit's main idea. The biggest gap is **Unit 1**: its picture only counts on inside one ten-frame up to 10. The Check asks about 29 → 30, counting by tens and 38 → 41, and "Watch first" now makes students watch this picture before the Check opens.

## 2. Top 5 changes

1. **Unit 1: add a "new ten" example and a "count by tens" example** to the carousel (C1-02). Right now the picture doesn't show any idea that 4 of the 5 Check parts test.
2. **Decide on "Look here" pointers for MK1's Checks now** (C1-01). The carousels give each Check part a place to point to. MK2 added its pointers in its animation review.
3. **Unit 4: let Group B win in one example, and say FEWER** (C1-09). Both examples have Group A with more, so a guesser learns "tap Group A."
4. **Unit 3: move the counters when the voice says "Move them."** and count them again once (C1-07, C1-08). That way the student sees the move and then hears "Still 9."
5. **Unit 4: use the same row names and extras look in the carousel, Practice and Test** (C1-10, C1-11, C1-14).

## 3. Scorecard (new Explore pictures)

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Counting On | **Weak**: only 1–10; K.CC.1 (to 100, by tens) not shown | Strong | **Weak**: picture doesn't teach the Check's ideas; no pointers | OK (unchanged) | Strong (ten-frame, start not recounted) | Strong | OK (unchanged) | OK |
| 2 Writing Numerals | Strong (7 and the teen 14) | Strong | OK (no pointers) | OK | Strong; "4" is written bottom-up | Strong | OK | OK |
| 3 How Many? | Strong (K.CC.4a/b, 5) | Strong | OK (no pointers) | OK | OK: the move lands on "Still 9", not recounted | Strong | OK | OK |
| 4 Comparing | OK: "equal" and "fewer" not shown | Strong (names colored) | OK (no pointers) | OK | OK: A always has more; row names differ from Practice | Strong | OK | OK (one dot 8 px past the edge when stopped) |

## 4. All findings

### Across all units

**C1-01 · Major · Layer 3 · Needs Mr. Lee's decision — MK1's Checks have no "Look here" pointers**
- *Who it hurts:* the guesser and the behind 2nd grader. After two misses on a Check part, they get the "show it" picture. They never get sent back to the carousel that teaches the idea.
- *Evidence:* MK1's Checks use the shared `KCheck` with no `look` prop. Unit 1 uses MK1's own `CountOnCheck` (`units/KCheck.tsx`), which has no pointer support at all. None of the four carousels has a `spot`. `LAB_STATUS.md` line 38: MK1's review workflow is "Not started." MK2 (line 39) added 25 pointers during its animation review. The checker rule (Layer 3, "Every CFU part points to Explore") flags every part without a pointer. That is about 23 parts in MK1 (Unit 1: 5, Unit 2: 5, Unit 3: 6, Unit 4: 7).
- *Things to fix first if pointers go in:*
  - Unit 3's try-it starts at 8 counters (`HowManyCardinality.tsx` line 161), the same as the answer to Check questions 4 and 6 (8).
  - Unit 4's try-it starts at Group B = 4 (`ComparingGroupsAndNumerals.tsx` line 263), and its sentence says "Group B has 4", the answer to Check question 2.
  - Unit 1's carousel has nothing to point to for 29 → 30 or counting by tens until C1-02 is done.
- *Options:*
  - **A (recommended):** add pointers now, as MK2 did. Units 2–4 point at their carousel examples (`spot`, plus `lookFrom` / `moreSpots` so the play reaches the line within about 5 s). Add a `look` option to MK1's `CountOnCheck`. Do Unit 1 together with C1-02. Note that a `look` moves "show it" to the 3rd miss.
  - **B:** leave the pointers for MK1's full review, and list them as owed in LAB_STATUS.

**C1-03 · Minor · Layer 2 — Units 1–3 color their words only in the carousel**
- *Evidence:* the carousels color words: Unit 1 has the start blue, new numbers orange and 10 violet; Units 2–3 have "9 in all" and "7" in violet. The Checks and Practice in Units 1–3 are plain. The rule "Color a unit everywhere or nowhere" (`math-lab-builder.md` line 344) and the rule "Uncolored means still owed" both apply. The builder's report says Units 1–3 were "left plain," but the LAB_STATUS row doesn't list them as owing color.
- *Fix:* either color the start and next numbers in Unit 1's Check and Practice lines (the pictures already use blue for the start and orange for the "?" box), and color "in all" numbers violet in Units 2–3, or add "Units 1–3 owe colored words" to the MK1 row of LAB_STATUS.

### Unit 1: Counting On and Counting Forward

**C1-02 · Major · Layers 1, 3 · Needs Mr. Lee's decision (the approved mockup had only the ten-frame) — the carousel doesn't teach what the Check checks**
- *Who it hurts:* the first-timer. "Watch first" makes them watch "Start at 6 … 10! Every box is full." The first Check question is then "What comes after 29?", which nothing they just watched showed. The behind 2nd grader who says "twenty-ten" also gets no picture of the new ten starting.
- *Evidence:* the Check (`CountingOnAndForward.tsx` lines 53–96) asks:
  - 29 → 30
  - after 20, by ones, then by tens (30)
  - 49 → 50
  - start at 38, count on 3 (39, 40, 41)

  The carousel (lines 115–125) shows only start 6 and start 3, counting on to 10 in one ten-frame. K.CC.1 ("count to 100 by ones and by tens") is not shown at all. The builder's report says so too: the "count by tens 10 → 50" and "27 … 31 new ten" examples were not built.
- *Fix:* add two examples to the Unit 1 carousel using the unit's own `TenGroups` picture (same model as the Check):
  - **"Start at 27":** 28, 29, then the 30th dot opens a new frame. The new frame blinks with the caption "30! A new ten.", then 31.
  - **"Count by tens":** one whole frame fills per step, "10." "20." … "50."

  Keep "Start at 6" first (it's the gentlest, and it is the one Watch first waits for). If Mr. Lee is at the keyboard, show a quick mockup first. If not, build from the existing MK2/MG1 ten-frame players.

**C1-04 · Polish · Layer 5 — the "10" changes color at the end**
- *Evidence:* `MovingPictures.tsx` line 108 draws the caption "10! Every box is full." with 10 in violet. The 10th dot and the number trail's 10 stay orange (lines 130, 141).
- *Fix:* when the frame is full, ring the whole frame violet, like a "10!" badge, so the violet word has a violet thing to point to. Or leave the caption's 10 plain, as the mockup did.

### Unit 2: Writing and Matching Numerals

**C1-05 · Minor · Layer 5 — the numeral 4 writes itself from the bottom up**
- *Evidence:* `shared/anim/NumeralTrace.tsx` line 21: `4: "M40 92 L40 8 L6 66 L56 66"`. It starts at the bottom of the down-stroke and goes up, the opposite of how K handwriting is taught (start at the top). Unit 2's "14" example shows this to every student. The other digits start at the top.
- *Fix:* start the 4 at the top, using two parts in one path so the dash still draws in order: `"M30 8 L6 66 L56 66 M42 8 L42 92"` ("down and across, then down").

**C1-06 · Polish · Layer 5 — small color changes from the mockup**
- *Evidence:* the counter being counted gets a violet ring (`MovingPictures.tsx` line 207); the mockup used a light blue ring. The written 7 is blue, but the caption's "7" is violet (mockup: blue numeral, violet number below, so this matches it).
- *Fix (optional):* use a soft ring in the counters' own color (blue, and orange for the ones in 14) while counting. Violet would then only appear for "how many."

What works: "14" ties the blue first ten to the blue "1" and the orange 4 extras to the orange "4". This matches Practice's "Show me" ("ten and 4 more. We write a 1, then a 4").

### Unit 3: How Many?

**C1-07 · Minor · Layer 5 — the counters move on "Still 9.", not on "Move them."**
- *Evidence:* `MovingPictures.tsx` line 242: the layout stays "line" up to step `allAt + 1`, which is the "Move them." step, and stays "circle" through `allAt + 3`, the second "Move them." step. So the student hears "Move them." while nothing moves. The slide then happens under "Still 9.", which mixes the action and the result. In the mockup, the counters move on "Move them." and then rest on "Still 7."
- *Fix:* `layout = before || i <= allAt ? "line" : i <= allAt + 2 ? "circle" : "scatter"`.

**C1-08 · Minor · Layers 3, 5 — "Still 9" is told, not shown; the circle isn't counted around**
- *Who it hurts:* the behind 2nd grader who doesn't yet trust that moving keeps the number. The guesser on Check question 4 ("Count around the circle… stop where you started").
- *Evidence:* after the move, labels are cleared and the caption says "Still 9." (lines 281, 265). The Check's own "show it" for "We moved them!" counts again 1–6, ending "Still 6." (`HowManyCardinality.tsx` line 69). The rule "Explore counts like the Check" (`math-lab-builder.md` line 354) says these should match. The circle-counting trap (counting one twice) is never modeled.
- *Fix:* on the circle step, ring a start counter and count around once quickly (about half a beat each, saying only the newest number), ending "Still 9. Stop where you started." Leave the scatter as "Still 9." This adds about 5 s; if that makes it too long, do the count on the circle only.

**Polish note (not counted):** Watch first waits for the 9 example, about 20+ seconds with the voice. That's at the top of the 15–20 s guide. The 4 example could go first if Mr. Lee wants a shorter wait.

### Unit 4: Comparing Groups and Numerals

**Judgment: "Group A / Group B" instead of the mockup's "blue / orange": keep Group A / B.** The Check buttons, the try-it steppers and every Practice prompt name the groups that way, and colorGroups colors them, so the names already carry the color. Spoken color names would add a second naming system, and they don't help a color-blind student. This needs no fix, but tell Mr. Lee, since he approved the mockup's text.

**C1-09 · Minor · Layers 3, 7 — Group A always has more; FEWER and "the same" are never shown**
- *Who it hurts:* the guesser. After two examples of "Group A has more," they tap Group A on Check question 5 (9 vs 10, where Group B has more). Nothing in the picture prepares students for question 1 ("the same") or question 3 ("Which has FEWER?").
- *Evidence:* the code comment (`MovingPictures.tsx` line 301) says "`a` must be bigger than `b`". Both examples are 7 vs 5 and 6 vs 3 (`ComparingGroupsAndNumerals.tsx` lines 249–258). K.CC.6 asks for "greater than, less than, or equal to."
- *Fix:*
  1. Let the player take either order. The ring and "extras" go on the longer row.
  2. Make the 2nd example 3 vs 6 (Group B has more), with captions "Group B has more." and "Group A has FEWER."
  3. Add one caption step after "has more": "**Group B** has **FEWER**." (FEWER in bold, matching the rule).
  4. Optional third example, 5 and 5: "Every one has a partner. The same."

**C1-10 · Minor · Layers 3, 8 — the carousel and Practice draw the same line-up picture with different names and extras**
- *Evidence:* the carousel's rows are labeled "Group A" / "Group B", and the extras are filled dots in a ring. Practice's "Line them up" bucket and the Test draw `MatchingRows` with "Top row" / "Bottom row". There, the extras are dotted empty circles, and the hint is "Look for the dotted circles" (`ComparingGroupsAndNumerals.tsx` lines 75, 351–360; `ComparingGroupsAndNumeralsTest.tsx` lines 44, 77, 97). "Top row" isn't colored by colorGroups either. The builder's report says Practice names the groups "Group A / B" everywhere; that is true except for this bucket.
- *Fix:* rename the rows in `MatchingRows` (Practice and Test) and the matching bucket's prompts to "Group A" / "Group B", which colorGroups then colors in Practice; the Test stays plain. Also give the carousel's extras the dotted outline Practice uses: draw them dotted until they're counted, then fill.

**C1-11 · Minor · Layer 8 — the Test's line-up picture didn't get the rows-of-5 gap**
- *Evidence:* Practice's `MatchingRows` now leaves a gap after every 5th counter (`ComparingGroupsAndNumerals.tsx` lines 63–66). The Test's own copy (`ComparingGroupsAndNumeralsTest.tsx` lines 30–60) still spaces them evenly.
- *Fix:* copy the `CH` / `cx(i)` change into the Test's `MatchingRows`.

**C1-12 · Polish · Layer 5 — the mockup's count tags at the end of each row are missing**
- *Evidence:* when the rows line up, the mockup shows a blue "6" and an orange "4" at the right end of each row. The build shows only the names at the left. The tags tie the group to its numeral, which leads into the "7 > 5" at the end (K.CC.7).
- *Fix:* once lined up, show `{a}` and `{b}` in their colors to the right of each row.

**C1-13 · Polish · Layer 8 — one scattered dot hangs 8 px below the picture**
- *Evidence:* `SCATTER_B` `[214, 104]` (`ComparingGroupsAndNumerals.tsx` line 234), with a 36 px dot, ends at 140 in a 132 px stage. The wrapper scrolls (`overflowX: auto`), so the dot may be cut off or add a tiny scrollbar in the "before" picture. That picture shows during the lead-in and whenever the carousel is stopped. This only happens in the 7 vs 5 example.
- *Fix:* change it to `[214, 92]` (or make the stage 144 tall).

**C1-14 · Minor · Layer 3 — the Check's FEWER "show it" crosses out; the carousel pairs with lines**
- *Evidence:* Check question 3: "Watch: cross out one from each group. Group B runs out first." (`cancelOut`, line 157). The carousel draws partner lines between rows. The rule "Explore counts like the Check" (`math-lab-builder.md` line 354) says these should match.
- *Fix:* the cleanest change is to line up the rows in the show-it picture with partner lines (as Practice's matching bucket does): "Watch: give each one a partner. Group B runs out first." Or add "or cross them out" to the carousel's say line.

### Shared code

- `Equation.tsx`: the new ">" / "<" labels are only used for screen readers, and only where the sign appears. No other lab uses a ">" or "<" sign term (search over `math-levels`). MG1, MG2 and MK2 are unchanged.
- `NumeralTrace.tsx`: only MK1 imports it. Its only issue is C1-05.
- The "Watch first" gate: Units 2–4 get it from `CheckSequence`. Unit 1's hand-built Check is wrapped by hand (`CountingOnAndForward.tsx` lines 46–47, 100–101). The shell key includes the student id. Correct.

### Noted for MK1's full review (pre-existing, not counted)

- Practice's "Line them up" bucket asks "How many MORE does the Top row have…?" and explains with "7 − 5 = 2." (`ComparingGroupsAndNumerals.tsx` lines 366–372). The checker's counting-lab rule says no equations and no "how many more" subtraction. The carousel's "Count the extras" sets this up without a sign, which is fine. The equation in Practice is the part to look at.

## 5. Persona walkthrough highlights

- **First-timer, Unit 1:** watches 6 → 10 fill the frame, and Watch first opens the Check. "What comes after 29?" shows 2 full frames and 9 dots. Nothing they watched showed a new frame starting. A wrong try shows "Not yet. Say 29. What comes next?"; a second miss plays the "show it" (29, 30). They get through, but they learned it from the Check, not from the Explore picture (C1-02).
- **Guesser, Unit 4:** sees "Group A has more" twice, then taps Group A on "Which group has MORE?" for 9 vs 10. The button locks, the show-it says "Count on: 9, 10. 10 is more." They are now taught only after failing (C1-09).
- **Behind 2nd grader, Unit 3:** hears "Move them." while nothing moves, then "Still 9." during the slide (C1-07). They aren't sure it's still 9, because nobody counted (C1-08). The Check's "We moved them!" then recounts, which is the right model, but it comes after the fact.

## 6. What's working well

- All four pictures run before → action → after at about 1 s per item. Captions are spoken, and only the newest number is said.
- Unit 1 never recounts the start: only the 6th dot carries "6", which is the efficient count-on.
- Unit 2's teen example ties the first ten to the "1" by color, a clean lead-in to MK2's teen numbers.
- Unit 3's "9 in all" badge stays on through the moves, so the number visibly doesn't change.
- Unit 4's partner lines, the extras ring and the chunk gap after 5 make "more" visible without counting both groups. The Check's lines are now colored throughout.
- The example numbers avoid the Check's answers in every unit. Reduced motion jumps to the after picture.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`)

1. *Shared animation kit (K–5; source: MK1 anim review, Unit 1):* "Because 'Watch first' gates the Check on the carousel, the carousel's examples together show every idea the unit's Check asks about. An idea shown only in the try-it below needs a carousel example or a 'Look here' to it."
2. *Models, counting and pointers (K–2; source: MK1 Unit 4):* "In a compare carousel, the group with more is not always the same group: at least one example has the second group bigger, and one caption says FEWER."
3. *Shared animation kit (K–2; source: MK1 Unit 2):* "A numeral that writes itself follows school writing order: every stroke starts at the top."
4. *Models, counting and pointers (K–5; source: MK1 Unit 4):* "A carousel and the Practice / Test picture of the same model use the same names and marks (row names, dotted extras)."

## 8. What I could not check

- How it looks and sounds on a real iPad (sizes, overlap with the read-aloud bar, speech timing). No browser harness was run this round, so layout findings C1-13 and C1-07 come from the code.
- Real students.
- Practice and Test help ladders, stars and retry: not changed by this build, and not re-walked.
