# Side-by-side retrofit review: MK2 and MG1 (curriculum design check)

- **What was reviewed:** the change in `side-by-side-retrofit-MK2-MG1.md`: MK2 (Addition, Subtraction and Teen Numbers, all 6 units) and MG1 (Place Value to 120, all 4 units) Explore carousels moved to `ExploreCarousel layout="pair"`.
- **Date:** 2026-12-02. **Round:** focused review of one change (IDs `C1-xx`).
- **Grade band assessed:** K–1 (MK2 = Kindergarten, MG1 = grade 1): picture and voice carry everything; non-readers; iPad portrait.
- **Rule checked against:** `.claude/agents/math-lab-builder.md` "Side-by-side examples" (Mr. Lee 2026-12-02), "Watch first", and the CFU pointer rules.
- **How I checked:** code reading only: the 10 unit files, `shared/anim/ExploreCarousel.tsx`, `shared/anim/player.tsx`, and the players each pair draws (MK2 `diagrams/StoryPlayers.tsx`, `diagrams/MovingPictures.tsx`, `shared/anim/PartsPlayers.tsx`, `shared/anim/Join.tsx`; MG1 `diagrams/MovingPictures.tsx`, `diagrams/HundredChart.tsx`). For every CFU question I compared its answer with everything both sides of the pair show: the moving picture, its captions, and the line under it. Nothing was seen on screen or heard.
- **Assumed:** a pair column on an 820 px iPad is about 320–330 px wide inside. This estimate comes from the MK3 animation review (`MK3_MeasurementAndClassifyingLab/anim-round-1-curriculum.md:85`). The carousel gives each side `flex: 1 1 300px` (`ExploreCarousel.tsx:388`).
- **Type check:** `npx tsc --noEmit -p tsconfig.app.json` passes (exit 0, no output).

## 1. Verdict

**Ready after two fixes.** The pairs are well chosen, and every "Look here" still lands on the right side or tab. None of them shows its own question's answer. "Watch first" still opens. The problem is two MK2 pictures with a fixed pixel width that is about twice a pair column. In Unit 3 (8 split into two parts) and Unit 2 ("More come"), the part of the picture that matters would be cut off at the column's edge. That part is the dot that moves across, or the birds that arrive and get counted on. Both are "Look here" targets.

## 2. Top changes, ranked

1. **C1-01 (Major):** MK2 Unit 3: make the 8-dot "move one dot" picture fit its column.
2. **C1-02 (Major):** MK2 Unit 2: make the "More come" picture fit its column.
3. **C1-03 (Minor):** MK2 Unit 4: "Start at 1" was the only small-start example, so it was not a true repeat. Bring it back, or swap it in.
4. **C1-04 (Minor, needs your decision):** while one side plays for a "Look here", pause the other side so it doesn't show a number that equals the Check's answer.
5. **C1-06 (Minor, unverified):** screenshot every pair at the 5 usual sizes. Several pictures wrap inside their column.

## 3. Scorecard (only the parts this change touches)

| Unit | 2nd example has a purpose | Dropped example really a repeat | Look-here lands right (≤ ~5 s) | Nothing beside it gives a CFU answer | Fits the column (iPad) | Watch first |
|---|---|---|---|---|---|---|
| MK2 1 Putting Together / Taking Apart | Strong | n/a | Strong | Strong | OK (total box may wrap, C1-06) | Strong |
| MK2 2 Word Problems | Strong | n/a | Strong | Strong | **Weak** (C1-02) | Strong |
| MK2 3 Decomposing | OK (C1-07) | n/a | Strong | OK (C1-04) | **Weak** (C1-01) | Strong |
| MK2 4 Making Ten | Strong | **Weak** (C1-03) | Strong | OK (C1-05) | OK (C1-06) | Strong |
| MK2 5 Fast Facts | Strong | n/a | Strong | OK (C1-04) | Strong | Strong |
| MK2 6 Teen Numbers | Strong (11: just 1 one) | Strong (15 = 17's case) | Strong | Strong | OK (frames stack, C1-06) | Strong |
| MG1 1 Counting to 120 | Strong | n/a | Strong | OK (C1-05) | Strong (chart scales) | Strong |
| MG1 2 Tens and Ones | Strong (70: 0 ones) | n/a (14 kept as a tab) | Strong | OK (C1-04) | Strong | Strong |
| MG1 3 Comparing | Strong (tens vs ones decide) | n/a | Strong | Strong | Strong (scales) | Strong |
| MG1 4 Ten More, Ten Less | Strong (more vs less) | n/a | Strong | Strong | OK (blocks stack, C1-06) | Strong |

## 4. All findings

### MK2 Unit 3: Decomposing Numbers

**C1-01: Major: The 8-dot picture is about 634 px wide in a column about 320 px wide, so the dot that moves over and the orange part are off-screen.**
- **Layer:** 5 (pictures), 8 (device). **Who it hurts:** the first-timer and the guesser, during "Watch" and during "Look here" for Checks 2 and 3.
- **Evidence:** `MK2/.../diagrams/StoryPlayers.tsx:257–275`. The stage width is fixed at `2 × trayW + 26`, with `trayW = (total − 2) × 40 + 36 + 16 + chunk`. For 8, that gives `trayW` 304 and a stage 634 px wide, inside an `overflowX: auto` box. In a column about 320 px wide, only the left (blue) tray and the line fit. The right (orange) tray starts at x ≈ 330. So the hop "Move one dot." lands where the student can't see it, and the orange part disappears. That orange part is what Check 1 and Check 2 ask about ("Count the orange dots"). The "Look here" spot `u3-ways` (Checks 2 and 3, `DecomposingNumbers.tsx:202–206`) plays exactly this hop. A kindergartner won't scroll a picture sideways. Before the retrofit, this example had the full Explore width. (The 4-dot picture is 290 px and fits.) This is code arithmetic and was not seen on screen.
- **Fix:** make the stage fit its column. Preferred, shared fix: give `MoveDotPlayer` (and `JoinStoryPlayer`, `CompareStepPlayer`) a fit-to-width wrapper. A `ResizeObserver` on the outer box would set `transform: scale(min(1, boxWidth / stageW))` with `transformOrigin: left top`, and scale the box's height to match. Another option is to draw the stage in an SVG `viewBox`. Either way, the 8-dot picture shrinks to about 50% (dots about 18 px, still countable). If that is too small, make the slots tighter for totals over 6 (slot 40 → 30) and scale the rest. Check at 820×1180, 768×1024, 1180×820, 1366×768 and 375×667 that both trays and the hop are visible.

### MK2 Unit 2: Word Problems Within 10

**C1-02: Major: "More come" (6 birds + 2) is about 474 px wide, so the 2 birds that come, and the counted-on 7 and 8, are cut off.**
- **Layer:** 5, 8. **Who it hurts:** every persona, in the first spoken example and the "Look here" for Check 1 ("Start at the blue dots. Count on.").
- **Evidence:** `StoryPlayers.tsx:169–172, 180–201`. `boxW = xAt(7) + 36 + 12 = 404` and `outsideX = 430`, so the stage is 474 px wide in an `overflowX: auto` box. The 2 orange dots appear at x 430 under a "More come" tag at x 424, both off-screen in a column about 320 px wide. They then move into the box at x 310 and 356. Dot 7 is half visible and dot 8 is hidden. The "Look here" for Check 1 (`u2-addto`, `lookFrom: 2`, `WordProblemsWithin10.tsx:237–242`) starts at "2 more come." That is exactly the step whose dots are hidden, and the count-on it asks for ("7, 8") is cut off. The "Some go" side (`TakeOutPlayer` 9 − 3) wraps its boxes and fits.
- **Fix:** the same fit-to-width wrapper as C1-01, or move the "outside" start position above the box (`outsideX` → inside `boxW`, y = 0) so the stage width is `boxW` (404) and scale it. Check as in C1-01. The "Two colors" tab (`together`, 468 px) is fine at full width but should get the same wrapper so a later move into a pair doesn't break it.

### MK2 Unit 4: Making Ten

**C1-03: Minor: "Start at 1" was dropped as a repeat (1 + 9 is the turnaround of 9 + 1), but it was the only example of a small start with a big partner. That is its own Practice group and is asked in the Check.**
- **Layer:** 3 (learning arc). **Who it hurts:** the behind 2nd grader at Check 3 ("2 and how many make 10?" → 8) and in round 2's Check 1 (3 → 7). The pair shows only 5 → 5 and 9 → 1, and counting on 8 from a nearly empty frame is the longest count in the unit.
- **Evidence:** the Practice groups are `smallComplement` = start 1–3, `nearTenComplement` = 7–9 and `middleComplement` = 4–6 (`MakingTen.tsx:241–243`). The pair (`MakingTen.tsx:157–158`) now covers middle (5) and near-ten (9) only. In a ten-frame, 1 + 9 and 9 + 1 look different (1 counter and 9 empty boxes, against 9 counters and 1 empty box), so for this skill it is not a pure repeat.
- **Fix (needs your decision):** (a) make the pair 5 · 1 and drop 9. Near-ten is the easiest count, 1–3 more. Or (b) keep 5 · 9 and add "Start at 1" back as a tab labeled by its idea ("1: 9 more"). Starts 1, 5 and 9 are the only ones that are not Check starts or answers, so either keeps the "Look here" clean. I lean to (a).

**C1-05 (part): Polish:** see C1-05 below for "9 and 1 make 10." against round 2's twin question.

### Several units: what the other side shows during a "Look here"

**C1-04: Minor (needs your decision): during a "Look here" play of one side, the other side keeps moving silently. In 3 places it shows a number equal to the Check's answer at that moment.**
- **Layer:** 3, 5. **Who it hurts:** the guesser, who after 2 misses looks for a big number to copy, and the first-timer, whose attention is split between two moving pictures just when "Look here" points at one.
- **Evidence (every "Look here" that lands on a pair side, compared with the other side):**

| Unit · Check (answer) | Look-here side | Other side shows | Same as answer? |
|---|---|---|---|
| MK2 U1 Q1 (5) | left: 4 + 2 = 6 | right: 9 − 2 = 7, counts 1…7 left | count list only |
| MK2 U1 Q2 (3) | right: 9 − 2 | left: 4 + 2, counts 5, 6 | no |
| MK2 U2 Q1 (5) | left: 6 + 2 | right: 9 − 3 = 6, counts 1…6 | count list only |
| MK2 U2 Q2 (4) | right: 9 − 3 | left: 6 + 2, counts 7, 8 | no |
| MK2 U3 Q2 (3) and Q3 | left: 8 → 7 + 1, 6 + 2 | right: "4 = 1 + 3", the orange part 3 | **yes, 3 drawn as the orange part, like the Check's unknown** |
| MK2 U4 Q1–Q3 (4, 3, 8 / 7, 2, 6) | left: 5 → 5 | right: 9 + 1 = 10 | no |
| MK2 U5 Q1 (4 / 5) | left: 2 + 1 = 3 | right: 3 − 1 = 2 | no |
| MK2 U5 Q2 (3, both rounds) | right: 3 − 1 = 2 | left: "2 + 1 = 3", the total 3 in the violet box, and the line under it | **yes, as the result of a neighboring fact** |
| MK2 U6 Q1, Q3 (14, 19) | left: 17 | right: 11 | no |
| MG1 U2 Q3 (0) | right: 70 | left: 24 | no |
| MG1 U2 Q4 (60), Q5 (43) | left: 24 | right: counts 7 sticks "10 … **60**, 70" | **yes, for about 1 s, with 6 sticks on screen (Q4's picture)** |
| MG1 U3 Q2 (74), Q3 (82) | one side each | 45 > 42 / 36 < 63 | no |
| MG1 U4 Q1 (57), Q2 (2) | one side each | 46 − 10 = 36 / 46 + 10 = 56 | no |

  None of these is a "Look here" line that presents the shared number as the answer, so by the 2026-11-26 exception none is Major. Before the retrofit, the other example wasn't on screen during a "Look here", so this is new. In MK2 Unit 5, no example within 5 can avoid all of the Check's answers (they use 1–5), so changing numbers can't fix it there.
- **Fix (needs your decision; shared, affects MK1/MK3/MK4 too):**
  - (a) In `ExploreCarousel`'s `useLookHereRequest` pair branch (`ExploreCarousel.tsx:162–175`), stop the other side and show its "before" picture (`other.stop(); other.bump()`) instead of `other.play()`. Restart it when the looked-at side finishes (`onSideFinished`, lookOnce branch). This removes every row above and also focuses a non-reader on the one picture the arrow points to. The rule line "A picture waiting for its turn keeps moving silently" would get the exception "…except during a Look here, when the other picture waits at its start."
  - (b) Accept as is. These are numeric coincidences in a different fact, and the CFU only gates Practice.
  - I recommend (a).

**C1-05: Polish: some answers are now on screen all the time (they used to show only while that example's tab was current).**
- **MG1 Unit 1:** the "Past 100" side always shows the hop 97, 98, 99, **100** (Check 1's exact sequence and answer). It also shows 100 ending the row 91–100 (Check 3) and, faintly, 109 then 110 at the end of its 81–110 chart (Check 2) (`CountingTo120.tsx:247–250`; `HundredChart` dims numbers after `upTo` to 30% but still draws them). Crossing 100 is the idea the example teaches, and there is no way to show it without 99 → 100.
- **MK2 Unit 4:** the line under the right side, "9 and 1 make 10.", answers round 2's twin question "Do 9 and 1 make 10?" (`MakingTen.tsx:85`). All five pairs that make 10 are already used by round 2's questions or by the Explore pair, so there is no clean swap.
- **Fix:** none recommended. Note for the user: the Check may be answered by reading the picture beside it. That is acceptable for a gate, and Practice and the Test don't show these pictures. If you want it gone, option (a) in C1-04 doesn't help here (no "Look here" is involved); hiding the pair while the Check is open would be the only route, and it goes against "the CFU sits below the Explore picture".

### Layout in a pair column (several units)

**C1-06: Minor (Unverified): several pair pictures wrap inside their column, so each side gets taller and the parts of one picture split across lines.**
- **Layer:** 8. **Who it hurts:** the first-timer, if the "In all" box ends up under the parts and the dots fly down to it instead of across.
- **Evidence (code widths in a ~300 px inner column):**
  - MK2 U1 `JoinLoop` 4 + 2: boxes 110 + 110 + 150 plus signs and gaps is about 460 px, and `flexWrap: wrap` puts "In all" on a 2nd line (`shared/anim/Join.tsx:160–175`).
  - MK2 U4 `FillFramePlayer`: 180 + 18 + 110 plus box padding is about 310 px, so "More" may drop under the frame (`PartsPlayers.tsx:172–178`).
  - MK2 U6 `TeenBuildPlayer`: two 200-px-basis frames stack (`MovingPictures.tsx:100–105`).
  - MG1 U4 `TenMovePlayer`: chart (300 basis) and blocks (220) stack (`MG1/.../MovingPictures.tsx:223–233`).
  - MG1 charts, `ComparePlayer` and `BuildPlayer` scale with a `viewBox` and fit.
- **Fix:** screenshot each pair at the 5 usual sizes (820×1180, 768×1024, 1180×820, 1366×768, 375×667) during autoplay and during each "Look here". Where a join's total box wraps, use the players' existing `compact` sizes inside a pair (Join `compact` 80/120). For example, `ExploreCarousel` could pass `compact: true` to `render` for pair sides, and the players would honor it.

### MK2 Unit 3 (purpose of the 2nd example)

**C1-07: Polish: the "4" example's purpose isn't said.** Its different case is that a small number also has many ways, shown through every split with no zero part (3 + 1, 2 + 2, 1 + 3), including a turnaround. That is close to "the same numbers with other values". Its last caption, "Many ways make 4!", is the same as 8's. **Fix:** leave the numbers. Give the 4 a closing caption that names what is new, for example "1 and 3 is 3 and 1 turned around." (the English checker owns the words). Don't say "every way" (4 and 0 is also a way).

### Comments that no longer match (no student effect)

**C1-08: Polish:**
- `WordProblemsWithin10.tsx:215` says the carousel avoids "the Check's answers (5, 4, 7, Mia 2, Ana 6)", but "Some go" ends "6 are left" (Ana's twin answer is 6). No harm, because Ana's "Look here" goes to the "Who has more?" tab and the pair isn't on screen then. Correct the comment.
- `DecomposingNumbers.tsx:186–188` says "8 stops at 5 and 3", but `moves={2}` stops at 6 and 2. Correct the comment.

## 5. Persona walkthrough highlights

- **First-timer, MK2 Unit 3, first visit:** both pictures start. The 8-dot picture's left tray fills the column. The voice says "Move one dot." and a blue dot lifts, then slides out of view to the right. The orange dots the Check later asks about are never seen. Then Check 2 misses twice: "Look here. Move one dot over." The arrow points at the same cut-off picture (C1-01).
- **Guesser, MK2 Unit 5, Check 2 (5 − 2):** two misses. "Look here" plays 3 − 1 on the right with the voice. On the left, silently, "2 + 1 = **3**" sits in a violet box. Typing 3 is correct, without having counted the dots left (C1-04).
- **Behind 2nd grader, MK2 Unit 4, Check 3 (2 and how many make 10?):** "Look here" plays the 5 → 5 example, which counts on 5. The student must count on 8 from an almost empty frame. Before the retrofit, they could also watch 1 → 9 (C1-03).

## 6. What's working well

- Every pair's 2nd example is a real second case: join and take away, add-to and take-from, ones decide and tens decide, 10 more and 10 less, 0 ones, just 1 one, past a row end and past 100. Tabs kept for a 3rd+ example all teach a different idea: two colors, who has more, the same number, a teen's 1 ten, adding tens, taking away tens.
- Teen Numbers' 15 really was a repeat of 17. MG1 Unit 2's reorder keeps 24 as the left (Watch-first) example.
- Every `spot`, `lookFrom` and `moreSpots` is unchanged and sits on the same example. In `ExploreCarousel`, the pair branch finds a spot on either side (`spotWrap`, `:273–282`) and plays that side from its `lookFrom` with the voice (`:162–175`). A spot on a tab still uses the single player. So each "Look here" reaches its key step in the same time as before. No "Look here" side shows its own question's answer.
- "Watch first" still opens after the left side's first pass, after a "Look here" pass, or after any pass heard with the voice (`:186`). The left example is the same in all 10 units.
- A tap on the Check's "Look here" button hushes both sides first, then gives only the looked-at side the voice (`player.tsx:81–92`, then `playOnceAfterScroll` sets talk on). The other side stays silent, as the rule says.
- Type check passes.

## 7. Rule gaps (proposed lines for `math-lab-builder.md`, "Side-by-side examples"; source: this review, MK2/MG1 retrofit; scope: all animated labs)

1. "A picture that goes in a pair must fit a column about 300 px wide (820 px iPad portrait): draw it in a `viewBox` or wrap it in a fit-to-width box. A fixed-pixel stage wider than the column is cut off (MK2 Unit 3's 8 dots, 634 px)."
2. "In a pair, both pictures and both lines under them are on screen the whole time. Check every Check answer against both sides, not only against the side a Look here plays."
3. (If C1-04 option (a) is chosen) "During a Look here, the other picture waits at its start, silent, until the looked-at picture finishes."
4. "Before dropping an example as a repeat, check the unit's Practice groups: an example that is the only one for a group (e.g. a small start in Making Ten) is a different case."

## 8. What I could not check

- Nothing was seen on screen or heard. The column width (~320 px at 820) is an estimate from the MK3 review, and C1-01, C1-02 and C1-06 are code arithmetic. Screenshots at the 5 sizes would confirm them.
- Real timing of "Look here" to the key step on an iPad, and whether two moving pictures plus a Check distract real kindergartners.
- MK1, MK3 and MK4 pairs were not re-checked for C1-04 or the width issue; the same checks apply to them.

**Counts:** Blocker 0 · Major 2 (C1-01, C1-02) · Minor 3 (C1-03, C1-04, C1-06) · Polish 3 (C1-05, C1-07, C1-08).

---
## Decisions (Claude, 2026-12-02, while Mr. Lee was away — please check)
- **C1-01, C1-02 → Fix:** shared fit-to-width wrapper (scale a pair side's picture to its column); use players' compact sizes where they exist (C1-06).
- **C1-03 → pair 5 · 1** (keeps the small-start case Practice and Check 3 use); 9 dropped as the repeat instead.
- **C1-04 → Fix, as an exception to "both move":** during a Look here, the other side stops at its start picture and restarts when the pointed-at side finishes. Reason: the silent side showed a Check answer at the Look-here moment in 3 places, and no number choice avoids it in MK2 Unit 5. Easy to undo if Mr. Lee prefers both moving.
- **C1-05 → accept** (no clean swap). **C1-07, C1-08 → Fix.**

## Fixes (Claude fixer, 2026-12-02, while Mr. Lee was away — please check)

| ID | Status | Change |
|---|---|---|
| C1-01 | Fixed | New shared `FitWidth` (shared/anim/FitWidth.tsx, exported from index.ts): a fixed-size stage scales down (never up) to its column and keeps the scaled height. `MoveDotPlayer` (8 → 634 px stage) now uses it instead of a sideways-scrolling box (`MK2/.../diagrams/StoryPlayers.tsx`). |
| C1-02 | Fixed | Same wrapper on `JoinStoryPlayer` ("More come", 474 px) and `CompareStepPlayer`, so the 2 arriving birds and the counted-on 7, 8 stay in view. Text (number sentence, captions, "Ways so far") stays full size outside the scaled stage. |
| C1-03 | Fixed | MK2 Unit 4 pair is now 5 · 1 ("1 and 9 make 10."); 9 dropped as the repeat (`MakingTen.tsx:157–158`; header comment updated). |
| C1-04 | Fixed | `ExploreCarousel` pair Look here: the other side stops at its start (before) picture while the looked-at side plays, then starts moving again quietly when it finishes. A side's own Play or the pair tab clears the wait. Affects every pair (MK1, MK2, MK3, MK4, MG1). Comment + builder rule updated. |
| C1-05 | Accepted | No change (decision). |
| C1-06 | Partly fixed | The carousel now passes `compact: true` to a pair side's render; `JoinLoop` (MK2 U1) already honors it (80/120 boxes). `FillFramePlayer` (shared PartsPlayers, out of this fixer's scope), `TeenBuildPlayer` and MG1 `TenMovePlayer` still stack inside the column (readable, unverified on screen). Needs the 5-size screenshot pass. |
| C1-07 | Fixed | The "4" example now ends "1 and 3 is 3 and 1, turned around." (new optional `closing` on `MoveDotPlayer`); its line under the picture matches. |
| C1-08 | Fixed | Comments corrected (`WordProblemsWithin10.tsx` answer list; `DecomposingNumbers.tsx` "8 stops at 6 and 2"). |
| Rules | Added | 4 lines under "Side-by-side examples" in `math-lab-builder.md`, tagged pending Mr. Lee's OK. |

Checks: `npx tsc --noEmit -p tsconfig.app.json` exit 0; eslint on changed files 0 errors (18 existing warnings); `vite build` passes. Not seen on screen or heard.
