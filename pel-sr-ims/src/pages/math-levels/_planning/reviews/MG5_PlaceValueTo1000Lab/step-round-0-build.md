# MG5 Place Value to 1000: step-by-step Watch pictures, build (round 0), 2026-12-04

Built while Mr. Lee was away. Nothing committed. Not yet reviewed by the checkers; not run in the
live app (login-gated) or on an iPad. Type check (`tsc --noEmit -p tsconfig.app.json`), eslint
(0 errors; only the usual fast-refresh warnings) and `vite build` all pass.

The design is the one approved for MG5 Extending (mockup `MG5_ExtendingAdditionAndSubtractionLab/redesign-2026-12-04/`,
answers 2A, 5A, 6A): every step stays listed under the picture with its written-work line, the current
step is outlined, the pace follows the voice plus a hold (2.5 s Slow / 1.5 s Normal / 1 s Fast),
Start over / Back / Play-Pause / Next and a bar per step, tap a step to jump and hear it, only one
example plays at a time, and a Check "Look here" jumps to the step that teaches it, pauses and reads it.

## Files changed
- `MG5/PlaceValueTo1000Lab/diagrams/MovingPictures.tsx`: new `ShowPlay` (the lab's show helper: shared
  `StepPlay`, no voice of its own, short "show" pace); `threeWaysFrames(n)` and `compareFrames(...)` /
  `signsFrames()` now give each step a `work` line; the old `ThreeWaysPlayer`, `ComparePlayer`,
  `SignsPlayer` were removed (nothing uses them any more).
- `MG5/PlaceValueTo1000Lab/units/ComparingNumbers.tsx`: Watch → `StepCarousel`; new Look-here spots; Check show-its → `ShowPlay`.
- `MG5/PlaceValueTo1000Lab/units/ReadingWritingNumbers.tsx`: same.
- Nothing in `shared/` was edited. No other lab was touched.
- Screenshots: `step-screenshots/` (this folder).

## Unit by unit
| Unit | Verdict (assessment) | Now | Why |
|---|---|---|---|
| 1 Hundreds, Tens, Ones | MAYBE | **Old carousel kept** | 9 of Build 342's 13 steps (and 10 of "10 tens make 100"'s 13) are counting one block at a time ("200.", "310.", "320." …). As a list that is 13 rows per example, two examples side by side, and the voice-paced hold would slow each count to about 2.5 s. The place chart under the picture already keeps the written digits, and the Check's "Look here" already starts at the worth lines ("The 3 is worth 300." / "The 4 is worth 40."). Easy to switch later if you want one look across the lab (see judgment call 1). |
| 2 Counting & Skip Counting | FINE | **Old carousel kept** | Counting; the number list already grows under the picture. Its Check show-its and Practice "Show me" keep the old players, to match its Watch. |
| 3 Reading & Writing Numbers | NEEDS | **Step player** | Digits → each part's worth → expanded form → words: written work that builds up. |
| 4 Comparing Numbers | NEEDS | **Step player** | A fixed order (hundreds → tens → ones → sign); before, "The hundreds are the same" was gone by the sign step. |

## Unit 3 Reading & Writing: Watch steps
"(silent)" = the work line only repeats the caption, so the voice skips it.

**253 three ways** (left of the pair)
1. 253
2. 2 hundreds. 200. — work: 200 (silent)
3. 5 tens. 50. — work: 200 + 50
4. 3 ones. 3. — work: 200 + 50 + 3
5. 200 + 50 + 3 is expanded form. — work: 253 = 200 + 50 + 3
6. We say: — work: two hundred fifty-three

**403: no tens** (right of the pair)
1. 403
2. 4 hundreds. 400. — work: 400 (silent)
3. No tens. Nothing to add. — no work line
4. 3 ones. 3. — work: 400 + 3
5. 400 + 3 is expanded form. — work: 403 = 400 + 3
6. We say: — work: four hundred three

**340: no ones** (tab)
1. 340
2. 3 hundreds. 300. — work: 300 (silent)
3. 4 tens. 40. — work: 300 + 40
4. No ones. Nothing to add. — no work line
5. 300 + 40 is expanded form. — work: 340 = 300 + 40
6. We say: — work: three hundred forty

Changed captions: step 5 was "200 + 50 + 3 = 253." and step 6 was "We say: two hundred fifty-three." (now the words are the work line, read the same way). The old line under the pair, "200 + 50 + 3 is expanded form.", is now step 5 (the carousel's line under the picture is gone in the step player).

### Unit 3 Check → Look here
| Check step | Jumps to |
|---|---|
| Q1 (168 blocks) "What are the hundreds worth?" | 253, step 2 (2 hundreds. 200.) |
| Q1 "What are the tens worth?" | 253, step 3 |
| Q1 "What are the ones worth?" | 253, step 4 |
| Q1 "100 + 60 + 8 = ☐" | 253, step 5 (expanded form) |
| Q2 "Write 506 in parts. What is the first part?" | 403, step 2 (unchanged spot) |
| Q2 "506 = 500 + ☐" | 403, step 4 (3 ones; work 400 + 3) — new spot |
| Q2 "506 = 5 hundreds, ☐ tens and 6 ones" | 403, step 3 (No tens) |
| Q3 "Which words say 706?" (and twin 805) | 403, step 6 (We say: four hundred three) — new spot |
| Q3 "Write seven hundred sixty" (twin: eight hundred fifty) | 340, step 6 (was step 4; at step 6 every step of 340 is on screen, and its line is about the words) |
| Q4 "Write five hundred forty-two" | 253, step 6 (We say) — new spot |
| Q4 "542 = 500 + ☐ + 2" | 253, step 3 (5 tens. 50.) |

Look-here lines now name the example: "Look here. In 253, 2 hundreds are 200." / "In 253, 5 tens are 50." / "In 253, 3 ones are 3." / "In 253, put the parts together." / "The words say the hundreds, then the tens, then the ones." / "403 has no tens. Nothing to add for the tens." / "403 has no tens. The parts are 400 and 3." / "No tens. We do not say a word for the tens." (unchanged) / "No ones. We do not say a word for the ones." (unchanged).

Check show-its (706, 805, 542) play the whole example step by step with `ShowPlay`.

## Unit 4 Comparing: Watch steps
**512 and 498**
1. 512 and 498. — work: 512 ☐ 498 (silent; the box is a dashed "?")
2. Look at the hundreds first.
3. 5 hundreds. 4 hundreds. — work: Hundreds: 5 > 4 (read "Hundreds: 5 is greater than 4")
4. 512 is greater than 498. Greater means bigger. — work: 512 > 498 (silent)
5. 498 has two nines. It is still less.

**347 and 372**
1. 347 and 372. — work: 347 ☐ 372 (silent)
2. Look at the hundreds first.
3. The same. Look at the tens. — work: Hundreds: 3 = 3 (read "3 is equal to 3")
4. 4 tens. 7 tens. — work: Tens: 4 < 7
5. 347 is less than 372. — work: 347 < 372 (silent)

(When the tens are the same too, as in some Practice-like pairs: "The same. Look at the ones." adds "Tens: 3 = 3", then the ones step adds "Ones: …".)

**Which way it points** (tab), captions unchanged; only step 6 got a work line:
1. 512 is greater than 498. Greater means bigger.
2. The open side faces the greater number.
3. The point faces the smaller number.
4. 347 is less than 372.
5. The open side faces 372. It is greater.
6. Read from left to right. — work: 347 < 372 (read "347 is less than 372")

Work lines are colored by place (hundreds green, tens blue, ones orange), signs violet.

### Unit 4 Check → Look here
| Check step | Jumps to |
|---|---|
| Q1 "Which number has more hundreds?" (612/389; twin 285/704) | 512, step 3 (5 hundreds. 4 hundreds.) |
| Q1 "612 ☐ 389" (twin "285 ☐ 704") | Which way it points, step 2 (open side faces the greater number) |
| Q2 "Count the big squares next to 299 / 301" | 512, step 3 |
| Q2 "Is Mia right?" | 512, step 5 (498 has two nines. It is still less.) — new spot |
| Q3 "Count the sticks next to 456 / 465" | 347, step 4 (4 tens. 7 tens.) — new spot |
| Q3 "456 ☐ 465" | 347, step 5 (347 is less than 372) — new spot |
| Q4 "Write four hundred twenty-one" | Now you try (unchanged; not a Watch step) |
| Q4 "421 ☐ 412" | 347, step 3 (The same. Look at the tens.) |
| Q4 "Read it: 421 is ___ 412" | Which way it points, step 6 (Read from left to right) — new spot |

New Look-here lines: "Look here. 498 has two nines. It is still less." / "Look here. In 347 and 372, the hundreds are the same. Count the tens." / "Look here. 4 tens are less than 7 tens." / "Look here. Read from left to right."

### Unit 4 Check show-its (now `ShowPlay`, step by step)
- Q1 (612/389, twin 285/704): **stops at the hundreds step** (was the whole picture, which wrote "612 > 389", the next step's answer).
- Q2 "Is Mia right?" (299/301 with the "two nines" step): whole picture.
- Q3 "456 ☐ 465": whole picture (last step of the question).
- Q4 "421 ☐ 412": **stops at the tens step** ("Tens: 2 > 1"), because the whole picture said "421 is greater than 412", the answer to the next step ("Read it"). The show line still says "The open side faces 421."
- Q4 "Read it": the whole "Which way it points" picture.

## Check steps added
None. Both units' Checks already follow the Watch order (Unit 3: hundreds → tens → ones → parts together; Unit 4: hundreds → tens → sign).

## Practice
No change. Neither unit's Practice used the moving pictures (their "Show me" is text plus the still picture), so no step counts changed.

## Judgment calls for Mr. Lee
1. **Units 1 and 2 keep the old carousel**, so the lab has two looks: step lists in Units 3–4, the old one-caption carousel in Units 1–2. Reason above (mostly counting). If you want one look, Unit 1 could go to the step player, but I'd first merge each place's counting into one step ("100, 200, 300." with the three big squares arriving together), which changes the approved one-at-a-time picture. Screenshots of the new look: `u3-pair-end-1280.png`, `u4-pair-end-1280.png`.
2. **"Expanded form" is now named in all three Unit 3 examples** ("400 + 3 is expanded form."), not only for 253. Questions still say "parts". Screenshot: `u3-pair-end-1280.png`, `u3-340-end-1280.png`.
3. **Work lines that only repeat the caption are silent** (the problem line "512 ☐ 498", the result "512 > 498", the first part "200"). Otherwise the voice would say "512 is greater than 498" twice in a row. The place lines ("Hundreds: 5 > 4") are read.
4. **Comparison by place is written with signs** ("Hundreds: 5 > 4", "Tens: 4 < 7", "Hundreds: 3 = 3") before the "Which way it points" tab teaches the sign. The first example already wrote "512 > 498" before. Screenshot: `u4-pair-end-1280.png`, `u4-pair-end-820.png`.
5. **Two show-its now stop early** (Unit 4 Q1 at the hundreds, Q4's sign step at the tens) so they don't write the next step's answer. Screenshots: `u4-show-q1-612-390.png`, `u4-show-q4sign-421-390.png`.
6. Unit 3 Q4 "Write five hundred forty-two" show-it still plays the whole 542 picture, which writes "542 = 500 + 40 + 2" while the next step asks "542 = 500 + ☐ + 2". This was already so before (the old picture wrote the same line); the show picture goes away when that step starts. Left as is; could stop at step 1 if you'd rather.
7. The step player has no line under the pair (the old carousel's summary line, e.g. "253 = 200 + 50 + 3. … We say …"); its content is in the steps.

Other screenshots: Explore at 1280 / 1024 / 820 / 390 for both units (`u3-explore-*.png`, `u4-explore-*.png`; the first example has started playing, the second waits), a "Look here" step outlined (`u4-look-tens-count-1280.png`), the sign tab finished (`u4-signs-end-1280.png`), phone width (`u3-pair-end-390.png`).
Note: headless Edge lays out at least ~500 px wide, so the 390 screenshots were taken with the page pinned to 390 px.

## Not done / shared changes
- No shared change was needed (`showLine` already exists; I didn't need it, since these units keep their written work in the step list).
- Not checked by ear: how the voice reads "Hundreds: 5 > 4" and the silent lines on a real iPad.
- The other agent's new `shared/anim/StepListPlayer.tsx` and additions to `StepFramePlayer.tsx` appeared during this build. The type check still passes with them.
