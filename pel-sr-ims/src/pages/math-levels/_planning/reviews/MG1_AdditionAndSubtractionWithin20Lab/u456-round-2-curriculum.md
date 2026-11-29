# MG1 Addition & Subtraction Within 20 — cycle "u456", round 2 — curriculum re-review

- **Lab:** MG1 `AdditionAndSubtractionWithin20Lab`, Units 4–6 (Put Together and Compare Stories; Fast Facts to 20; Equal Sign and Number Sentences): Explore, CFU, Practice, Unit Test.
- **Round:** 2 of cycle u456 (re-review). Date: 2026-11-26.
- **Grade band assessed:** K–1 (1st graders seeing this for the first time + behind 2nd graders, alone on an iPad, mostly non-readers, audio-first).
- **Inputs:** `u456-round-1-merged.md` (27 Fix items, some "Decided while away" — kept as decided), `u456-round-1-fixes.md`, my round-1 report, the brief and build report, plan.md, builder rules ("Models paint one concept and its efficient procedure"), the changed files listed by the fixer.
- **Assumed:** the shell (`MG1_AdditionAndSubtractionWithin20Lab.tsx`) did not change (not in git status), so the retry lock, CFU gate, stars and Module Test were not re-driven. No `shared/` files changed, so no other lab needed a spot-check.
- **Evidence:** screenshots and `brute.json` in `C:\Users\GABRIE~1\AppData\Local\Temp\claude\9e6f54297e792395\1cdd81ad-e70f-4cd9-93ad-f04a77285df2\scratchpad\u456-review-r2-cur\`: Explore for Units 2–6 at 0 / 5 / 12 s; U4 More than, Fewer than and Part ▶️ Play frame by frame; U6 "9 = 9" and "5 + 2 = 2 + 5" presets; every CFU question in U4–U6 at ask → wrong 1 → wrong 2 + Look here → show-it (early / mid / end) → done, with speech logged; Practice wrong → wrong → Show me (3 frames) for compare bigger/smaller unknown, part missing, past-10 facts, and U6 true/false; U6 Unit Test Q1 at 820 and 375 px; U3 Change ▶️ Play. Brute force: 6,000 problems per bucket, 3,000 Test sittings per unit.

## 0. Status of round-1 fixes

| ID | Status | Check |
|---|---|---|
| C1-04 + E1-11 | **Fixed** | Test Q1 is a 3-picture choice, n 3–15 (never 6), random order; answer position varies in 3,000 sittings; hint does not name the answer (`test-u6-q1-820.png`). |
| C1-02 | **Fixed, but caused a new problem → C2-01** | No count-back over 3 anywhere (brute force). But "take away 4 or more → count on" now makes 12 − 4 count on 8 numbers (before: count back 4). |
| C1-03 | **Fixed** | Every U4–U6 CFU show-it and every checked Practice Show me plays before → action → after at ~1 s/item; "Got it" stays gray until it finishes (gray at 4 s in 5 of 6 cases; the one live case was a 2.5 s step). |
| C1-01 | **Fixed** (Explore) — Practice side → C2-02 | More than: smaller row shown, "?" row grows under it, extras count on 4, 5, 6, 7 → `3 + 5 = 8`. Fewer than: 5 extras ringed 1–5, Ben's row fills under the rest → `8 − 5 = 3` (`ex-u4-Morethan-*`, `ex-u4-Fewerthan-*`). |
| C1-05 + E1-02 | **Fixed** | Gap caption "Count the extras: 1, 2, 3, 4" matches the counter labels; "4 extras. The gap is 4." |
| C1-07 | **Fixed** | One model: the Total frame crosses out the part, the rest is counted in orange and hops to the Part box (Explore Play, CFU Q2/Q3, Practice `ptaAddendUnknown`). |
| C1-06 | **Fixed** | Read-aloud lines say the action, not the result (U4, U5, U6 checked on screen). |
| C1-08 | **Fixed** | Within 10 colored by position with a "Start" tag; past-10 subtraction help has green start, orange counted-on part. |
| C1-09 | **Fixed** | Third number blue in Explore, CFU Q1/Q2 and show-it; Total stays purple (`u5-cfu-q2-show-end.png`). |
| C1-10 | **Fixed** | U5 CFU Q5 "14 − 9 = ?": 1st miss shows 9 with dashed spots to 14; Look here lands on and plays `flu-take-add`; show-it counts up to 5. CFU is now 4 of 5 typed. |
| C1-11 | **Fixed** | Test q3–q6 Yes/No split 49.6–50.6% over 3,000 sittings. |
| C1-12 | **Fixed** | `trueFalseTrap`: 0 of 6,000 problems are choice-only; Yes 3,042 / No 2,958. |
| C1-13 | **Fixed** | Carousel Total tab is gone; "Part missing" has ▶️ Play / ⏹️ Stop. |
| C1-14 | **Fixed** | Look here on U4 Q2 (`ptc-part`) and U6 Q5 (`eq-missing`) starts playback after the scroll; U5 Q5 switches to Past 10. |
| C1-15 | **Fixed** (new problem in the picture → C2-03) | `eq-same` spot with "9 = 9" and "5 + 2 = 2 + 5"; CFU Q4's Look here goes there. |
| C1-16 + E1-13 | **Fixed** | Nothing says "does not equal"; ≠ is spoken "is not the same as". The fixer's "partly" (the line lives in the caption, not the read-aloud) is fine for learning. |
| E1-01 | Fixed | No "line them up" left in U4–U6. |
| E1-03 | Fixed | "Watch: start at 5. Count on 4: 6, 7, 8, 9." |
| E1-04 | Fixed | Test cluster uses "The rest are …" and its own names. |
| E1-05 | Fixed | Tie branch "Start at {p}. Count on {q}." |
| E1-06 | Fixed | "Part missing? Start with the total. Take away the part." |
| E1-07 | Fixed | Folded into C1-06. |
| E1-08 | Fixed | "No two make 10. Add the first two. Then add the last one." |
| E1-09 | Fixed | `CountUpTo` tag is "Start". |
| E1-10 | Fixed | "Past 10? Make a ten first. Then add the rest."; U2 unchanged. |
| E1-12 | Fixed | Tags "First side" / "Other side". |
| E1-14 | Fixed | vocabulary.md rows refreshed (match them up, count back / count on to / keep the ten, first side / other side). |
| E-out-of-lane | Fixed | `flu-within` spot wraps the picture and its line. |

**Totals:** 27 Fix items → 25 Fixed, 2 Fixed but caused a new problem (C1-02, C1-15), 0 Not fixed. C1-01's Explore half is done; its Practice half is the open question the fixer raised (C2-02).

## 1. Verdict

**Ready after small fixes.** Every round-1 Major is fixed, and Units 4–6 now teach through the same moving pictures in Explore, the CFU and Show me. One new Major: in Practice "fewer than" stories, the Show me uses a different picture (a purple take-away frame) from the Explore "Fewer than" rows built for that exact story.

## 2. Top 5 changes

1. **C2-02** — Practice compare stories with the bigger or smaller amount missing: use the Explore "More than" / "Fewer than" rows for the stuck picture and Show me (known row, "?" row, extras), not a take-away frame.
2. **C2-01** — Take-away help: count on only when the part taken away is at least half; otherwise go down to 10 first (13 − 4 = 13 − 3 − 1), which is 1.OA.6's own example. Same limit on Unit 5's "Use adding" facts.
3. **C2-03** — "9 = 9" (and CFU Q4's 8 = 8 / 7 = 7 show-it) still acts out adding; show one frame a side and no join.
4. **C2-04** — CFU pictures wrap: the Total box / "Other side" drops to a second line in the CFU card.
5. **C2-05** — U6 Look here for `eq-missing` rings the buttons, not the picture that plays.

## 3. Scorecard

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| U4 Put Together & Compare | Strong | Strong | OK | OK | **Weak** — compare-unknown Practice uses a different model from Explore (C2-02) | Strong | Strong | OK — CFU picture wraps (C2-04) |
| U5 Fast Facts | Strong | Strong | Strong | OK — long count-ups (C2-01) | Strong | Strong | Strong | OK |
| U6 Equal Sign | Strong | Strong | Strong | OK | OK — "no adding" drawn as adding (C2-03) | Strong | Strong | OK |

## 4. All findings

### Unit 4 — Put Together and Compare Stories

**C2-02 · Major · Layers 3, 5 · Practice "more than" / "fewer than" stories don't use the Explore model built for them**
- *Who it hurts:* the first-timer who can't read, on "Ivy has 14 seashells. Sam has 5 fewer than Ivy. How many does Sam have?" (`compareSmallerUnknown`, a required bucket and a Test question).
- *Evidence:*
  - Show me plays `TakeAwayHelp`: one purple "Start" frame, count back or count on, with the equation `5 − 3 = ?` in purple (`u4-prac-compareSmallerUnknown-s1-showme-b.png`; `PutTogetherCompareWordProblems.tsx:671–683`). Explore's "Fewer than", made for this story in C1-01, shows the two named rows: the bigger row's extras ringed 1–5, and the other row fills under the rest. So the student sees two different pictures for one story.
  - Noah's counters are green in the stuck picture and purple in Show me. Rule item 2 says colors stay with their quantities.
  - On 14 − 5 the Show me counts on 9 numbers ("Start at 5. Count on to 14: 6 … 14"). The Fewer than rows count only the 5 extras.
  - The 1st-miss picture for both bigger-unknown and smaller-unknown draws the unknown row in full, with no "?" (`u4-prac-compareBiggerUnknown-s1-wrong1.png`, Ivy's 9 drawn). Explore draws that row as a dashed "?" (rule item 7).
  - The fixer raised the same point (fixes §6.1).
- *Fix:* `compareSmallerUnknown`:
  - Show me `<CompareLoop rows={…} mode="fewer" run="once" scale={1} />`, `showMeHoldMs: compareMs(rows, "fewer")`.
  - Show me line: "{A} has {base}. {B} has {diff} fewer. Count {diff} extras. Match up the rest. {B} has {r}."
  - Hint: "Count {diff} extras. Match up the rest."

  Both compare-unknown buckets: the 1st-miss picture is the Explore start state, with the known row and a dashed "?" row (`CompareRows` with `shown` set to [known, 0] and `unknownRow`). Do the same for the Unit Test's smaller-unknown hint ("Count {diff} extras. Match up the rest."). Keep `takeAwayHelp` for the non-compare take-aways. *Recommendation if the user disagrees:* keep the take-away frame, but draw it in the story's colors (the bigger person's tone) with the people's names. That is weaker, because the student still sees two models.

**C2-04 · Polish · Layer 8 · CFU pictures wrap onto two lines**
- *Evidence:* in the ~520 px CFU card, U4 Q3 (6 − 5) drops the Total box below "5 + ? =" (`u4-cfu-q3-show-mid.png`). The U5 Q2 three-number Total does the same (`u5-cfu-q2-show-end.png`). The fixer saw it too (fixes §6.2). The "=" dangles at the end of line 1, so the "one object transforms" picture reads as two pictures.
- *Fix:* in the CFU, use the `compact` sizes for `PartMissingPlayer` / `ThreeNumbersPicture` / `TwoSides`, or `boxWidth` ≈ 90, so the three boxes fit in 500 px. If not, stack them on purpose, with the Total under the "=".

### Units 4–6 — take-away help

**C2-01 · Minor · Layers 4, 5 · "Count on" help counts 6–9 numbers when the part taken away is small** (caused by C1-02, from my round-1 wording)
- *Who it hurts:* the behind 2nd grader. 12 − 4: Show me now says "Start at 4. Count on to 12: 5, 6, 7, 8, 9, 10, 11, 12." That is 8 counts. Before the fix it was "count back 4". The efficient way, and 1.OA.6's own example, is to go down to ten: 12 − 2 = 10, then 2 more → 8.
- *Evidence:* `logic.ts` `takeAwayWay`: any b ≥ 4 with a − b ≤ 9 → "up". Brute force (count of 6 or more while the part taken is smaller than the count):
  - U4 `compareSmallerUnknown` 9% (563/6,000);
  - U6 `trueFalseTrap` subtract kind about 10%;
  - U5 `factsWithin20` subtraction 42% of its take-aways (1,013/2,400, e.g. "11 − 3 → 4 + ☐ … count on 8"). That branch is older code, not `takeAwayHelp`: `FluencyFactsWithin20.tsx:554–560`, and the same generator in `FluencyFactsWithin20Test.tsx:90–96`.

  Longest Show me holds are about 13–18 s.
- *Fix:*
  1. In `takeAwayWay`, use "up" only when b ≥ a − b (the numbers are close). Add a "down to ten" way for a > 10 and b > a − 10:
     - hint: "Take away {a − 10} to get to 10. Then take away {b − (a − 10)} more."
     - Show me: "{a} − {a−10} = 10. 10 − {rest} = {r}."
     - picture: `TakeAwayPlayer` crossing out the ones first, a "10!" pop, then counting back the rest (1–3 crosses for most facts; rest ≤ 9).

     Keep "back" for 1–3 and "tens" as is. Within 10, (9, 4) and (10, 4) can stay "up".
  2. In the U5 `factsWithin20` subtraction generator (Practice and Test), add `sub >= start - sub`, so "Use adding" only meets facts where counting up is short (12 − 8, 15 − 8, 13 − 9). This matches Explore's 12 − 8 and 1.OA.4's "10 − 8".
- *Needs the user's decision?* No; it applies the approved rule (item 5, "make a ten"). Tell the user, because it adds one new phrase ("get to 10") to Units 4–6 help. Unit 2 already teaches it for adding.

### Unit 6 — Equal Sign and Number Sentences

**C2-03 · Minor · Layer 5 · "No adding needed" is still drawn as adding**
- *Who it hurts:* the first-timer. The C1-15 spot says "Some need no adding. 9 is the same as 9."
- *Evidence:* the picture shows each 9 twice, in a small frame and in the big frame, and plays the join animation ("First side: 9." with the count-on label). The read-aloud line just above it still says "Add up the first side. Add up the other side." (`ex-u6-preset-a-4000.png`, `-6000.png`). CFU Q4's show-it (8 = 8 / twin 7 = 7) plays the same join (`u6-cfu-q4-show-end.png`). The fixer noted it (fixes §6.3).
- *Fix:* in `TwoSides`, when `hideZero` and both sides are a single number, draw one frame per side with no small frame and no join steps (before = the two frames, action = "=" turns green "Same!", after = "9 is the same as 9"). Under the preset, swap the line to "Some need no adding. Just look at both sides." Use the same picture for CFU Q4's show-it.

**C2-05 · Polish · Layers 3, 8 · The `eq-missing` Look here rings the buttons, not the picture**
- *Evidence:* U6 CFU Q5's Look here plays the box picture, but the orange ring and arrow sit on the "Show the fourth number / Stop" buttons below it. The new preset row ("9 = 9", "5 + 2 = 2 + 5") now sits between the picture and those buttons (`u6-cfu-q5-lookhere.png`). Same kind of issue as the fixed `flu-within` spot.
- *Fix:* wrap the Two sides picture and the box-mode controls in the `eq-missing` spot. Move the preset row below the "Hide a number in a box" controls (or into its own spot under the picture).

**C2-06 · Polish · Layer 2 · CFU Q4's Look here line names the answer**
- *Evidence:* after a miss, Q4 swaps to its twin "7 = 7. Is it true?". On the 2nd miss, Look here says "Look here. Both sides are the same." That is the Yes answer (`LOOK.same`, `EqualSignAndEquations.tsx:86`).
- *Fix:* `say: "Look here. Look at both sides."`

**C2-07 · Polish · Layer 8 · Test Q1 pictures overflow on narrow screens**
- *Evidence:* at 375 px the fixed 96 px `MiniEq` frames spill past the buttons and overlap (`test-u6-q1-375.png`). Fine at 820 (iPad). CFU Q1 uses the same `MiniEq`.
- *Fix:* `width: min(96px, 28vw)` on the frame wrappers, or stack the two frames above "=" under 480 px.

## 5. Persona walkthrough highlights

- **Non-reader, U4 Practice "Sam has 5 fewer than Ivy (14)":** gets it wrong twice and taps Show me. Instead of the rows they met in Explore, they see a purple frame and hear "Start at 5. Count on to 14: 6, 7, 8, 9, 10, 11, 12, 13, 14." Nine numbers, about 13 s, in a picture that never shows Sam or Ivy. (C2-02, C2-01)
- **Behind 2nd grader, U5 Practice "11 − 3, use adding":** is told to start at 3 and count on to 11. They count 8 on their fingers. That is a slower way than the count back 3 they learned in Unit 1. (C2-01)
- **Guesser, U5 CFU Q5 "14 − 9":** types 23 and hears "Take away. Don't add." The picture appears: 9 green with dashed spots to 14. Look here jumps to the 12 − 8 count-up and plays it. They type 5. This new question works as intended.

## 6. What's working well

- Explore More than / Fewer than now act out their own unknown. The "?" row grows or fills, and the equation's "?" pops only when the picture finds it.
- Part missing is one picture everywhere: cross out the part in the Total and count the rest into the Part box.
- Every CFU show-it in Units 4–6 now plays the Explore model once at about 1 s per item. Every Look here speaks its line, lands on the right spot, and (C1-14) starts playing.
- Unit 6 Test has no word question left. All Yes/No answers are 50/50, with no shape tell. No false math, no number over 20, no duplicate choices, and no repeated Test prompts in 3,000 sittings.
- Units 2–3 Explore and U3 ▶️ Play look and behave as before (`ex-u2-t5.png`, `ex-u3-t5.png`, `ex-u3-change-play-4000.png`).

## 7. Rule gaps (proposed for `math-lab-builder.md`)

1. Item 5 (from MG1 u456 round 2, K–2): "**Pick the shorter count.** For a − b, count back when b is 1–3, count up from b only when b is at least half of a, and otherwise go down to 10 first (13 − 4 = 13 − 3 − 1). No help line should count more numbers than another taught way would." (Replaces my round-1 proposal 1, which caused C2-01.)
2. Item 7 (from MG1 u456 Unit 4, all grades): "**A bucket whose story has its own Explore mode uses that mode's picture** for its stuck picture and its Show me (same rows, names, colors and '?'), not a generic helper."

## 8. What I could not check

- Real iPad speech and touch (speech logged with a stub; the auto-read of questions was not captured, only Look-here lines).
- Shell behaviour (retry lock, stars, CFU gate across reloads, Module Test). The shell is unchanged.
- Dark mode (`--qd` dark values) and reduced motion, which I took from the fixer's check.
- Practice Show me on every bucket × way. I walked 6 cases and covered the rest by brute force on the help strings.
