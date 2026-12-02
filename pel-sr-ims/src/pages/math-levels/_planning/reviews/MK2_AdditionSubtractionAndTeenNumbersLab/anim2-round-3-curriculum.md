# MK2 Addition, Subtraction and Teen Numbers: new Explore moving pictures (Units 2, 3, 5), curriculum review round 3 (final)

- **Lab:** MK2 Addition, Subtraction and Teen Numbers (`MK2/AdditionSubtractionAndTeenNumbersLab`)
- **Round:** 3, re-review (final round of the "anim2" pass)
- **Date:** 2026-12-02
- **Grade band assessed:** K–1 (Kindergarten first-timers who can't read, iPad, audio-first; captions are spoken; all adding counts on)
- **Inputs:** `anim2-round-2-merged.md` (with Mr. Lee's Check 4 "how many more" request), `anim2-round-2-fixes.md`, `anim2-round-2-curriculum.md`
- **Type check:** `npx tsc --noEmit -p tsconfig.app.json` from `pel-sr-ims`: exit 0, no errors.
- **Not done:** no browser run (nothing seen or heard). Timings are worked out from the code (1 s per count at normal speed).

## 0. Status of last round's fixes

| ID | What was asked | Status | Evidence |
|---|---|---|---|
| Request: Check 4 step | After the right pick, typed "Mia has how many more than Theo?" → 2, on the right | **Fixed** | `units/WordProblemsWithin10.tsx:71-89` (`howManyMore`), `:182`. Nudge, the three reasons (5 / 3 / 8), show text, praise and Look here are exactly as agreed. |
| Request: picture | Lined up (ask), extras ringed (wrong), counted 1, 2 (show), numbered (done) | **Fixed** | `ExtrasRows`, `:58-68`: ask = no ring, no numbers; wrong = rings from Theo's length on, no numbers; show = count-along one a second; done = numbered. Both rows are `alignLeft`, so they pair one under one (`ObjectGroup.tsx:39-43`). |
| Request: twin | Ana 8 / Leo 2 → 6 with its own step | **Fixed** | `:183-197`; `twin.then` is used when the twin is on screen (`KCheck.tsx:224`). Reasons keyed 8 / 2 / 10, none equal 6. |
| Request: Explore compare | "Who has more?" ends by counting the extras: "Count the extras. 1." "2." "3." "Zoe has 3 more." | **Fixed** | `diagrams/StoryPlayers.tsx:311-411`. Step 5 rings the extras ("Look at the extras. Zoe has more."), steps 6-8 number the extras 1-3 (pair numbers clear), step 9 "Zoe has 3 more." Spoken: newest number only after the first (`:409`). Key line `:260`. |
| Request: Look here reaches the count in ~5 s | `moreSpots` with `lookFrom` | **Fixed** | `u2-extras` → `compareExtrasStep(7, 4)` = step 5 (`:259`). After the "Look here. Count the extras." line and the scroll: 0.9 s lead-in, the ring at once, "1" about 2.4 s later. So the ring is on screen about 1 s after the line and the count starts about 3.5 s after it (about 5–5.5 s after the tap). |
| Request: shared `moreSpots` | Opt-in, others unchanged | **Fixed, no side effects** | `shared/anim/ExploreCarousel.tsx:113-123, 181`. The `spot` lookup runs first, exactly as before; `moreSpots` is only searched when no `spot` matches. With no `moreSpots` the `reduce` returns `body` itself, so no extra wrapper element. Only user: `WordProblemsWithin10.tsx:259`. MG1 (4 units) and MK2 Units 1, 3, 4, 5, 6 use no `moreSpots`; their `lookFrom` (MK2 U3 `:202`, U6 `:151`) still comes from the matched `spot`. MG2 doesn't use `ExploreCarousel`. |
| C2-01 | Missing part: ring orange during Show me, message for the total, "on your fingers" | **Fixed** | `ringB={done < 2}` (`:561`); hint `:575`; `diagnose` `:582` (only runs after the right-answer check, `StepProblem.tsx:247-250`, so a = b can't misfire). |
| C2-02 | U5 take-away example 3 − 1 = 2 | **Fixed** | `FastFactsWithin5.tsx:193-196` |
| C2-03 | U5 "Now you try" take away 3 − 2 | **Fixed** | `FastFactsWithin5.tsx:157-159` (inline comment updated; the line above still says "not the answer to a Check that points to it", which is still true) |
| C2-04 | Total violet in the lines under the join pictures | **Fixed** | `JT` (`WordProblemsWithin10.tsx:26, 237, 251`; `FastFactsWithin5.tsx:186`) |
| C2-05 + E2-08 | Key Idea covers add, take away, who has more | **Fixed** | `:694-698` |
| Two colors before frame | Orange starts inside the box | **Fixed** | `StoryPlayers.tsx:198` |
| E2-09 to E2-13 | Wording | **Fixed** | `StoryPlayers.tsx:127`; `WordProblemsWithin10.tsx:157, 578`; `DecomposingNumbers.tsx:33, 209` |

**Totals:** 13 Fixed, 0 Not fixed, 0 caused a new problem.

## 1. Verdict

**Ready for students.** The new "how many more" step is honest (lined-up rows, nothing numbered until the student has missed three times or answered), its help ladder is the full Kindergarten one, and "Look here" now lands on an Explore example that actually counts the extras. The shared carousel change is opt-in and leaves every other lab and unit as it was.

**Counts (new findings):** Blocker 0 · Major 0 · Minor 0 · Polish 3

## 2. Top changes (all optional)

1. **C3-02:** Keep "how many more" alive in Practice without a new graded step: let the "Who has more?" wrap-up say "Mia has 2 more." (Mr. Lee's call.)
2. **C3-01:** No change, just noting: 2 is not another Check answer, but it is a given number in Check 1 ("She gets **2 more**.") above on the same screen.
3. **C3-03:** One ring style for extras across Explore, Check and Practice (older, low priority).

## 3. Scorecard (changed parts only)

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 2 Story problems | Strong ("how many more" is a labeled K stretch, 1.OA.1) | Strong | Strong (shown in Explore before the Check asks it) | Strong | Strong | Strong | n/a (CFU step; no stars) | Not checked |
| 3 Break apart | Strong | Strong | Strong | Strong | Strong | Strong | n/a | Not checked |
| 5 Fast facts | Strong | Strong | Strong (take away now counts 2 dots) | Strong | Strong | Strong | n/a | Not checked |

## 4. The new "how many more" step, checked one by one

**Honest pictures.** Ask: Mia's 5 over Theo's 3, lined up from the left, no rings, no numbers. The student has to see and count the 2 extras. Wrong (1st and 2nd miss): the 2 extras get violet rings and the whole picture gets the "look" ring, still no numbers. Show (3rd miss): the extras are numbered 1, 2, one a second, with "Count the extras: 1, 2." Done: numbered. The answer box is blue, Mia's color, and the extras are Mia's blue dots. No total or answer numeral appears early.

**Help ladder** (`KCheck.tsx:417-437`, with `look`, so "show it" is on the 3rd miss):

| Try | Mia 5 / Theo 3 | What happens |
|---|---|---|
| Types 5 | "That is all of Mia's. Count just the extras." + rings | Names the slip (counting the whole row) |
| Types 3 | "That is Theo's. Count Mia's extras." + rings | Names the slip (counting the pairs / the other row) |
| Types 8 | "Don't add. Count the extras." | Names the slip (adding) |
| Anything else | "Look at the extras. Count them." | Points at the ringed dots |
| 2nd miss | Big "Look here!" → Explore "Who has more?" from the ring: "Look at the extras. Zoe has more." → "Count the extras. 1." "2." "3." → "Zoe has 3 more." (held) | Same skill, different numbers (3, not 2) |
| 3rd miss | Count-along 1, 2 on the extras | Then the student types 2 |

No dead end: the guesser who quits after two misses gets the talking "Look here" at the second.

**Twin (Ana 8 / Leo 2 → 6).** Used only after a wrong first pick. Its reasons: 8 / 2 / 10, none equal 6. On the 8-dot row the 6 extras cross the 5-gap (3, 4, 5 | 6, 7, 8), which is fine and still countable. The Explore example's 3 is neither 2 nor 6.

**Duplicate answers on the screen.** No other Check answer is 2 or 6 (5, 4, 7). The Explore key line under the example shows 3. But: answered Checks stay on screen above (`CheckSequence`, `KCheck.tsx:657-661`), so Check 1's "She gets **2 more**." and Check 2's "He eats 2" are still there; "6" is in Check 2 ("Sam has 6 crackers") and the Explore "6 birds", "6 are blue" and the "Now you try" default Zoe 6. None of them is shown as an answer to "how many more". See C3-01.

**Arc.** Explore shows it (carousel ends "Zoe has 3 more"; Key Idea "line them up, look at the extras") → Check step asks it → Look here returns to that example → optional Practice "Challenge: how many more?" (`:641-685`), whose Show me is the same "Count the extras: 1, 2, …" → not in the Unit or Module Test (Mr. Lee's D1). Nothing is asked that wasn't shown.

## 5. The fixer's note: Practice "Who has more?" never asks "how many more"

**Judgment: OK as it is.** Reasons:
- The note is not quite right: Practice does have it, in the optional "Challenge: how many more?" problem type (`WordProblemsWithin10.tsx:641-685, 704`). Only the starred "Who has more?" bucket doesn't ask it. That split is Mr. Lee's D1 (how many more = optional, no stars, no Tests), and it fits the standards: K.OA.2 doesn't include compare stories; "how many more" is 1.OA.1.
- The student does not meet it cold in the Check: the Explore carousel plays it on every pass, and the Check step can't be failed (nudge → Look here → show it → type). It works as "finish the problem", not as a gate on a skill they lack.
- Adding a graded "how many more" step to the starred bucket would undo D1 (and change star credit and the Test plan). Not recommended.
- A small, ungraded way to keep the idea in Practice is C3-02.

## 6. All findings

### Unit 2: Story Problems

**C3-01 · Polish · Layer 3 / 7 (answer seen on screen)**
- **Who it hurts:** possibly the guesser who copies a number he saw; low risk.
- **Where:** Explore → Check for Understanding, question 4's "Mia has how many more than Theo?" step. Questions 1–3 stay open above it. Check 1's story "Jen has 3 stickers. She gets **2 more**." (`WordProblemsWithin10.tsx:106`) has the same words and number as the answer "Mia has 2 more." Explore's "More come" line ("6 birds. 2 more come.", `:237`) too, when that tab is showing. Happens every time, but it's above the fold and the 2 extras are right there to count.
- **Fix:** none recommended. If Mr. Lee wants zero overlap: make Mia/Theo 6 / 3 (3 extras) — but 3 is the Explore example's answer, so the Explore would have to move to Zoe 8 / Ben 4 (4 extras, = Check 2's answer). 5 / 3 is the best choice available; keep it.

**C3-02 · Polish · Layer 3 (carry forward)** — *Mr. Lee's decision*
- **Where:** Practice → Story Problems → "Who has more?" (`compareDifference`), wrap-up `:631` "Mia has more." Every solve.
- **Problem:** the starred bucket never mentions how many more, so after the Check most students only meet it again if they open the Challenge.
- **Options:** (A) keep as is (D1); (B) **recommended:** the wrap-up says it too, ungraded: "Mia has more. Mia has 2 more." (with `CompareRows ringExtras` on at the end, if not already), so the picture and words keep repeating the idea without a new step, star or Test change.

**C3-03 · Polish · Layer 5 (one model)** — older, not from this round
- **Where:** extras look different in three places: Explore draws one violet band around all the extras (`StoryPlayers.tsx:390-405`); the Check rings each extra dot (`ObjectGroup.tsx:156-158`); Practice uses `CompareRows`. Same color, so a K student will likely still connect them.
- **Fix:** later, when the compare pictures are merged (the fixer's "noticed" note), use one style for "the extras". Fine to Skip now.

### Units 3 and 5
No new findings.

## 7. Persona walkthrough highlights

- **First-timer, Check 4:** taps Mia (right). On the right she hears "Mia has how many more than Theo?" She types 5. "That is all of Mia's. Count just the extras." and the 2 extra dots get rings. She types 3: second miss, the big "Look here!" plays Zoe and Ben from the ringed extras, "Count the extras. 1. 2. 3. Zoe has 3 more." She comes back, counts the 2 ringed dots, types 2. "Yes! Mia has 2 more."
- **Guesser:** taps Theo first. The twin replaces the question (Ana 8 / Leo 2); he taps Ana, types 8 ("That is all of Ana's…"), then 10 ("Don't add. Count the extras."), gets "Look here", then the count-along 1 to 6 on the 3rd miss. He can't pass without the 6 being counted in front of him.
- **Behind 2nd grader:** counts the extras once in the Explore carousel, sees the same rings in the Check, types 2 at once.

## 8. What's working well

- The step finishes the problem the way Mr. Lee asked, and each wrong answer that a K student actually gives (whole row, other row, the sum) gets its own short reason.
- The Look-here start step comes from the picture's own numbers (`compareExtrasStep`), so it stays right if the example's numbers change.
- `moreSpots` is opt-in and safe: same lookup order, no extra DOM for anyone else.
- The Explore example, Check show-it and Challenge Show me all say "Count the extras: 1, 2, …".
- Docs updated: vocabulary row for "how many more", LAB_STATUS MK2 row, glossary levels.

## 9. Rule gaps (proposed for `math-lab-builder.md`)

1. **From C3-01 (MK2 anim2; K–2, where earlier CFU questions stay on screen):** "When choosing a CFU answer, also check the givens of the questions still on screen above it (not only their answers); avoid one whose story has the same number and words as the answer ('She gets 2 more' above 'Mia has 2 more')." *K–2 only, or all grades?*

## 10. What I could not check

- Nothing seen or heard in a browser: the Check 4 layout with the step column on the right at iPad portrait (left 420 px + column 260 px; it wraps under if narrower), the extras count timing, the nested "Look here" outline and arrow inside the carousel.
- Real iPad speech speed (the "~5 s" assumes normal speed; slow speed adds about 1 s).
- No real students.
