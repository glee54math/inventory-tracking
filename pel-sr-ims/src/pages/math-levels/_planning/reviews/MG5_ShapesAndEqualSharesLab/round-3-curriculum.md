# MG5 Shapes & Equal Shares — round 3 curriculum review (2026-12-04, last round)

- **Lab:** `MG5/MG5_ShapesAndEqualSharesLab.tsx` + `MG5/ShapesAndEqualSharesLab/` (3 units, 3 unit Tests, Module Test).
- **Round:** 3 (re-review after `round-2-fixes.md`). Reviewer: curriculum-design checker. Read-only on the lab.
- **Band assessed:** 2nd grade (first-timers plus older students who are behind; iPad; read-aloud), as in rounds 1–2.
- **Shared change checked:** `shared/tts/mathSpeech.ts` `isLetterA` (SHE2-13): a capital "A" after "the" / "its" / a capitalized word and before a lowercase word is read "ay".
- **Evidence:**
  - **Brute force.** My own esbuild bundle of the real factories: 6,000 draws per Practice bucket, 3,000 sittings per Test, 6,000 Unit 1 Test Q8 draws, 150,000 random dot sets per size against an independent simple-polygon test, every wrong value 0–7 on the cube step. Output: `scratchpad/r3cur/bf.out`.
  - **Browser.** Headless Edge (own port 9920 and profile; vite on 9921; 820 × 1180, touch on), with a temporary harness. I walked every Check in all 3 units with wrong answers at every step and opened every "Look here", with speech logged. I also walked Practice "A cube" (wrong 6 → wrong 3 → Show me → Try one like it) and Practice "Same size?". I tapped the dot grid with real touch events, timed the right-answer replays, and took a picture grid of every changed diagram.
  - **Speech.** I bundled `mathSpeech.ts`, ran `speakableText` on 39 samples (other labs' letter lines, articles, Title Case, edge cases), and searched all of `src/` (single-line and multi-line JSX) for every string the new rule can touch.
  - **Cleanup.** Edge, vite, the harness files and the profile were removed afterwards.
  - **Screenshots:** the key ones were copied to `screenshots/r3c-*.png`. The rest are in `C:\Users\GABRIE~1\AppData\Local\Temp\claude\9e6f54297e792395\675385a7-62b0-45a6-a6b3-93ac186f5331\scratchpad\r3cur\shots\`.
- **Assumed:** a guest student (progress in localStorage only), as before. Lead calls in `round-2-merged.md` stand.

---

## 0. Status of round 2's fixes

| ID | What | Status | Evidence |
|---|---|---|---|
| SHC2-01 | Cube "how many more": count the new faces from 1 | **Fixed, but caused a new problem** (SHC3-01, SHC3-02) | The show-it ends on the answer: "Count the new faces. Top: 1. Bottom: 2. Left: 3. Right: 4. **4 more**." The spoken Show me ends "The answer is 4". Wrong 6 → "6 is all the faces. 2 have numbers already. How many more?" (walked). New problems: the **hint** picture rings faces that already have numbers in violet (SHC3-01). The violet "more" tiles split across two rows (SHC3-02). |
| SHC2-02 | Unit 1 Check Q4 follow-up Look here said "square" | **Fixed** | Walked: "Look here. Look at one face. Count its sides. The flat parts of a cube are called faces." The front face is lit (`r3c-u1-check-q4-face-lookhere.png`). |
| SHC2-03 | Unit 1 Test Q8 always "a square" | **Fixed** | Q8 is now the face pair. Faces asked 16–18% each. The right choice is in position 1/2/3 at 33/34/33%. 0 bad choice sets in 6,000 (no repeats, and the asked face is never a choice). Practice "a square" is 26% of cube draws. The Test pictures are the same as Practice's (`r3c-cube-pair-pics.png`). |
| SHC2-04 | "Same length" shown in a Watch | **Fixed** | "Draw it" step 5: tick marks plus "Each side has a mark. All the sides are the same length." Step 7 labels "short" / "long". "Angles and sides" Show me ends on the tick frame (`r3c-drawit-and-cube-pics.png`). One small Polish follow-up: SHC3-06. |
| SHC2-05 | Unit 2 Check Q2 Yes-twin follow-up had no Look here | **Fixed, but caused a new problem** (SHC3-03) | The "Look here!" rung now appears. But the spot it plays says "Add row 2: 4 + 4 = 8", and 8 is this question's answer. |
| SHC2-06 | "How many rows?" hint barely changed | **Fixed** | Thick blue row bands plus arrows. Clearly different from the ask frame at 2×2 to 5×5 (`r3c-grid-hint-fits-pics.png`). |
| SHC2-07 | "Not thirds" first step said "3 parts" | **Fixed** | Walked: "Look here. Count each part once. Here is a rectangle, cut into parts. Count them." |
| SHC2-08 | Draw prompt printed n after a name pick | **Fixed** | Brute: 0 of 6,000. (Step 1 of those draws still says "A shape has n angles", so the drawing is still guided. That's fine.) |
| SHC2-09 | Now you try min 1 row | **Fixed** | `PartitioningRectangles.tsx:344-345` `min={2}`. |
| SHC2-10 | "Which is smaller?" caption | **Fixed** | "A fourth is smaller than a half. More shares make smaller shares." (all 3 pairs checked). |
| SHE2-01 | "Lopsided means not even." | **Fixed** | "It looks lopsided. Its sides are not the same." |
| SHE2-02 / -03 | Dot grid names the dot and rings it | **Fixed** | Touch taps: "Dot 4 is on a side. Sides meet only at the angles. Tap Start over." with a violet ring on dot 4 (`r3c-dots-touch.png`). "Dot 2 is not an angle. It is in a line. Tap Start over." The ringed dot is right in both. The dot grid has 0 disagreements with the independent check (n = 3–6). |
| SHE2-04 | "sandwichs" | **Fixed** | 0 plural slips in all buckets. |
| SHE2-05 | Unit 3 Q3 "Cut the blue triangle…" | **Fixed** | Walked: nudge, why-no and Look here all say "Cut the blue triangle. Turn the small part. Lay it on the other blue part." |
| SHE2-06 | "Yes, same size" text and picture agree | **Partly fixed** (SHC3-04, SHC3-05) | The new `sameAsk → fits` frames are right ("Lay one part on the next one. It fits.", `r3c-grid-hint-fits-pics.png`). But **no student sees them.** In the Check, the right-answer replay is cut off after its 1st frame (SHC3-04). In Practice, Yes/No has 2 buttons, so "Show me" can't be reached, and the solved picture goes back to the ask frame (SHC3-05). |
| SHE2-07…-11, -14 | Wording | **Fixed** | All heard in walks or seen in captions. |
| SHE2-12 | "Angles and sides" title, vocabulary.md | **Fixed** | Practice tabs read "Angles and sides". |
| SHE2-13 | Shared letter-"A" rule | **Fixed, no regression found** | See §0b. |

**Tally:** 24 Fix items. **19 Fixed, 3 Fixed but caused a new problem** (SHC2-01, SHC2-05, and SHE2-06, which I count as Partly fixed), **0 Not fixed.**

### 0b. Shared speech rule (`shared/tts/mathSpeech.ts:196-206`), other labs

- **Every string the rule can touch.** I searched all of `src/` for "the / its / Capitalized-word + A + lowercase word", on one line and across JSX line breaks. There are 41 distinct phrases and **every one is a letter label**:
  - Group A has, Picture A has/is/and, Pattern A term/is/in, the A term, its A term, its A side, Rod A is/or/has/before/goes, Rectangle A is/has, Shape A and/is/has/follows, Account A has/owes, Team A inflates/sells/is, Store A sells/has, Subtract A from, Angle A measures/that/has, Angles A and, Story A uses/is/and/already, Diver A is, Read A and, Letter A or.
  - The multi-line JSX search found nothing.
- **Spot-check by lab (spoken):**
  - **MG10:** "the matching Pattern ay term", "than the ay term", "double its ay term".
  - **MG7:** "Right, Story ay already tells you…".
  - **MG8 Angles:** "Angle ay that was turned. Angle ay measures 40 degrees."
  - **MG8 Mult. Comparison:** "Story ay uses times".
  - **MK1:** "Look. Group ay runs out first."
  - **MM1:** "Subtract ay from B means B minus ay", "Account ay owes more", "Team ay inflates…", "Store ay sells… for 2 dollars".
  - All correct.
- **Articles unchanged:** "A pencil on an inch ruler.", "A row goes across.", "A half is bigger.", "A cube has 6 faces.", "Yes! A cube has 6 faces.", "Look here. A row goes across.", "Step 2 A row goes across." and "Make A Ten" are all still the article. "8:00 a.m." → "8 o'clock ay em".
- **Known edge (no string today):** mixed-case button text such as "Draw A shape" or "Tap A dot" would now read "ay". No lab has one. It goes on the rule-gap list (proposal 4) so builders write the article in lowercase mid-sentence.

---

## 1. Verdict

**Ready for students after two small fixes.** No Blocker or Major findings.

Every round-2 item is in the code, and brute force and the browser confirm it:
- Test Q8 now varies.
- The dot grid names and rings the dot.
- The Q4 pointer no longer says "square".
- The cube count ends on the answer.

The biggest thing left is a **shared Check timing bug** (SHC3-04). On a right answer, the show-it replay (Mr. Lee's decision 9) is cut off after its first, still frame on every speed. So the "lay it on / it fits / count" part never plays, and the new "It fits" picture is never seen.

The second is the cube **hint** picture (SHC3-01). It rings faces that already have numbers, and that can loop the behind student between "3" and "Count the faces you can't see too."

## 2. Top 5 changes

1. **SHC3-04** Make the right-answer replay wait for the show-it to reach its last frame (shared `KCheck`). Then check MG2.
2. **SHC3-01** Cube "how many more" hint: ring only the faces with no number. Give wrong 3 (and wrong = the story's number) a reason that fits "how many more".
3. **SHC3-05** Practice "Same size?" Yes draws: after the answer, the picture plays `sameAsk → fits` (`done: g.at.fits`), so the "It fits" picture is seen somewhere.
4. **SHC3-03** Unit 2 Check Q2 Yes-twin: change the twin's numbers (e.g. 2 × 5 = 10) so its Look here line ("4 + 4 = 8") isn't its answer.
5. **SHC3-02** Cube show-it: put the violet "more" tiles in their own row under the blue ones.

## 3. Scorecard (changed parts)

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Name a Shape | Strong | Strong | Strong | OK: cube hint loop (SHC3-01) | OK: hint rings counted faces; split violet row (SHC3-01/-02) | Strong | Strong (Q8 varies) | OK: replay cut (SHC3-04) |
| 2 Rows and Columns | Strong | Strong | Strong | OK: twin Look here says 8 (SHC3-03) | OK: "fits" never seen (SHC3-05) | Strong | Strong | OK: replay cut (SHC3-04) |
| 3 Equal Shares | Strong | Strong | Strong | Strong | Strong | Strong | Strong | OK: replay cut (SHC3-04) |

---

## 4. All findings

### Whole lab (shared engine)

**SHC3-04: Minor (high). A right Check answer's show-it replay stops after its first frame, so the action never plays (decision 9). This makes the SHE2-06 "It fits" picture invisible in the Check.**

- *Who it hurts:* every student who answers a Check step right. They see the still "ask" frame for about 2 s, then the next question replaces it. The guesser who got lucky never sees why.
- *Where:*
  - `shared/components/KCheck.tsx:43-82`: `useCompleteWhenSettled` moves on after `SETTLE_QUIET_MS = 2200` ms with no DOM change.
  - `shared/anim/StepFramePlayer.tsx:52-54, 137-161`: a "quick" replay step holds `max(700, estimate × 0.7) + 150` ms. For a caption of 5+ words that is longer than 2.2 s even on Fast (e.g. "Here is a rectangle cut into parts." ≈ 3.4 s on Slow, ≈ 2.3 s on Fast).
  - Step 1 of a show-it is usually a still frame, so the observer sees "quiet" and fires before step 2.
  - Lab users: `MG5_ShapesAndEqualSharesLab.tsx` (PlayShowOnRight) and every `GeoShow` `showPicture`.
- *Click path:* Unit 2 → Check → Q1 right (3, 9) → Q2 tap No (right). Or: Q2 tap Yes (wrong) → twin → tap Yes (right). Or: Unit 1 → Check → Q1 type 6 (right).
- *Evidence (timed every 100–150 ms):*
  - Unit 2 Q2 original right: "Step 1 of 2" at 0 ms, then the follow-up at **2,324 ms**. "It does not fit" never appears.
  - Unit 2 Yes-twin right: "Step 1 of 2" → follow-up at **2,231 ms**. "It fits" never appears.
  - Unit 1 Q1 count right ("Step 1 of 2") and name right ("Step 1 of 3"): replaced at **2,294–2,299 ms**, on Slow and on Fast alike.
  - Screenshot `r3c-u2-twin-yes-replay-step1.png`.
  - Round 2 measured the same "about 2.2 s" but didn't check that the replay reached its end.
- *Fix (shared):*
  - **Option A (best):** `GeoShow`/`StepPlay` under `RightReplay` calls an `onEnd` through the `RightReplay` context, and KCheck waits for that signal, capped at `SETTLE_MAX_MS`.
  - **Option B:** while `replay` is true, set the quiet window to the show-it's `stepsMs(frames)` at quick pace, plus 300 ms.
  - Then re-check MG2 Add/Subtract (the only other `PlayShowOnRight` user), one question per unit.
- **Ask user:** none (this is decision 9 working as intended). Severity is Minor because the student already answered right. It is the top item because it quietly turns off a decided feature on every Check question in this lab.
- *Layer:* 3, 8.

### Unit 1: Name a Shape by Counting

**SHC3-01: Minor. Cube "How many more faces?": the hint picture rings faces that already have numbers, and a wrong 3 is told "Count the faces you can't see too." (New problem from SHC2-01.)**

- *Who it hurts:* the behind 2nd grader, in Practice "A cube" (about half the draws: lit 2 or 4) after the first miss. Test Q7 has no hint, so it is not affected.
- *Where:*
  - `diagrams/scenes1.tsx:325`: `for (const k of HIDDEN) sc.g(f_k, { stroke: VIOLET, … })` rings **all** hidden faces, including the back (lit 2 and 4) and the bottom (lit 4), which already have numbers.
  - `units/ClassifyingShapesByAttributes.tsx:692`: hint "Count the faces with no number. Count the faces you can't see too."
  - `:698`: diagnose `v === 3 && more !== 3` → "Count the faces you can't see too."
- *Click path:* Unit 1 → Practice → A cube → "New problem" until "4 faces have numbers." → type 6, then type 3.
- *Evidence:*
  - `r3c-cube-lit4-hint.png`: lit 4, answer 2. Violet dashed rings go on back, bottom and left. Only the left is new.
  - `r3c-cube-lit2-hint.png`: lit 2, answer 4. Rings on back (numbered), bottom and left.
  - Violet is also the "new faces" color in the show-it, so the hint tells the student those faces are new.
  - Walked (lit 4): wrong 6 → "6 is all the faces. 4 have numbers already. How many more? Count the faces with no number. Count the faces you can't see too." Then wrong 3 (the violet rings) → "Count the faces you can't see too." That is what the student just did.
  - Brute: wrong = the story's own number (2 when lit 2, 4 when lit 4) gets the generic reason. A typical slip is "2 faces have numbers. How many more?" → 2.
  - The faces themselves carry no number. Only the tiles do, so "faces with no number" is hard to see (`r3c-u1-practice-cube-miss2.png`).
- *Fix:*
  - (a) In `cubeCountFrames` `hint`, when `lit > 0`, ring in violet only `FACE_ORDER.slice(lit)` (visible ones get a solid violet outline, hidden ones dashed). Leave the counted faces blue.
  - (b) Draw the small number (1, 2…) on each lit face too, the same as its tile, so "have numbers" is visible on the cube.
  - (c) `diagnose`:
    - `v === lit` → "{lit} faces have numbers. Count the faces with no number."
    - `v === 3 && lit` → "Count only the faces with no number. Some are at the back."
    - Keep the lit-0 reason as is.
- *Layer:* 4, 5.

**SHC3-02: Polish. The cube show-it's violet "more" tiles wrap across rows ("1 2 1 2 3 / 4"). The cube is mostly violet, so the 2 blue faces are hard to pick out.**

- *Where:* `diagrams/scenes1.tsx:233` (`tileXY`, rows of 5) and `:297` (more tiles continue the same row).
- *Evidence:*
  - `r3c-u1-practice-cube-showme.png`: blue 1, 2, then violet 1, 2, 3 on row 1 and violet 4 on row 2. The answer tile sits apart from its group.
  - On the cube, the violet tints overlap the blue front face.
- *Fix:* when `lit > 0`, put the violet tiles on their own row under the blue ones (blue row: 1 2; violet row: 1 2 3 4). Keep each lit face's blue fill above the violet ones (draw order), or give it the small number from SHC3-01(b).
- *Layer:* 5.

**SHC3-06: Polish. "Each side has a mark. All the sides are the same length." states the rule; it doesn't show how to check it.**

- *Where:* `diagrams/scenes1.tsx` `drawItFrames` step `same` (Watch "Draw it" step 5) and the "Angles and sides" Show me end frame.
- *Evidence:*
  - Tick marks are a convention a 2nd grader hasn't met.
  - The Watch square is on a dot grid, and each of its sides spans 3 dot spaces, a check a student can do (`r3c-drawit-and-cube-pics.png`).
  - Practice shapes are clearly lopsided or regular, so students can judge by eye. Learning isn't blocked.
- *Fix (optional):* "Count the spaces on each side: 3, 3, 3, 3. All the sides are the same length." Keep the tick marks as the label.
- *Layer:* 5.

### Unit 2: Rows and Columns of Squares

**SHC3-03: Minor. Unit 2 Check Q2 Yes-twin follow-up: the new Look here plays "Add row 2: 4 + 4 = 8", and the question's answer is 8. (New problem from SHC2-05.)**

- *Where:*
  - `units/PartitioningRectangles.tsx:172` (`look: LOOK.add`) on the twin grid `gridFrames(2, 4)` (`:85`).
  - The spot is the Watch "Rows and columns" step `row2` (`:52`, `diagrams/scenes2.tsx:56-61`): "Add row 2: 4 + 4 = 8."
- *Click path:* Unit 2 → Check → Q1 (3, 9) → Q2 tap Yes (wrong) → twin, if it is the Yes twin (half of visits) → tap Yes → "How many squares in all?" → type 4, then 5 → "Look here!".
- *Evidence:* voice log: "Look here. Add the rows, one at a time. Add row 2: 4 plus 4 equals 8. 4 plus 4 equals 8." The 2nd-miss nudge had already said "Add the rows: 4 + 4." This breaks "a pointer to a spot that shows the CFU's own answer" (checker rule, CFU Pointer README). It is a Look here *line* presenting the shared number, so the 2026-11-26 exception doesn't cover it. The Q1 follow-up uses the same spot with answer 9, which is fine.
- *Fix (cheapest):* make the Yes twin 2 × 5 (answer 10). Change the follow-up's `answer`, nudge "Add the rows: 5 + 5.", why `{5: …}` and showText "5 + 5 = 10." The No twin can stay 2 × 4 (its pointer is `LOOK.move`).
- *Layer:* 3, 4.

**SHC3-05: Minor. Practice "Same size?" Yes draws: the "It fits" picture is never shown. Yes/No has 2 buttons, so "Show me" can't be reached, and the solved picture goes back to the ask frame.**

- *Where:* `units/PartitioningRectangles.tsx:649` (`plan: same ? { …, from: sameAsk, to: fits, done: g.at.ask }`). The showMe at `:657` is unreachable for a 2-option step.
- *Click path:* Unit 2 → Practice → Same size? → (a Yes draw) tap No → hint "Lay one part on the next one. Look for a gap." → tap Yes → "Yes. They are same-size squares." The picture shows the plain grid.
- *Evidence:*
  - Walked 3 times. After the right Yes the picture is the ask frame, with no lay or fit.
  - The No draws show the uneven "lay" picture as their done frame, so only one side of the idea is ever drawn.
  - With SHC3-04, the new `fits` frames (SHE2-06) appear nowhere a student can reach.
- *Fix:* `done: g.at.fits` for Yes draws, so the solved picture shows one square laid on the next. Better still, play `sameAsk → fits` once after the answer, the same way the No side shows `lay`.
- *Layer:* 5, 3.

### Unit 3: Equal Shares

No new findings. All three round-2 changes heard or seen as intended. The full ladder was walked on Q1–Q4 with both twins on Yes.

---

## 5. Persona walkthrough highlights

- **The behind 2nd grader, Practice "A cube", "4 faces have numbers. How many more faces?":**
  - Types 6. The reason is good ("6 is all the faces. 4 have numbers already. How many more?").
  - The hint picture rings 3 faces at the back in violet, so they type 3.
  - They hear "Count the faces you can't see too", which is what they did. Then Show me.
  - The Show me itself is good: the new faces are counted 1, 2 in violet and the line ends on "2 more". That fixes the round-2 problem (SHC3-01).
- **The guesser, Unit 2 Check Q2:**
  - Taps Yes (wrong), then taps Yes on the twin (right). Its show-it shows the still grid for about 2 s, then the next question.
  - They never see one part laid on the next, the one idea of this question (SHC3-04).
- **Positive, the first-timer on the dot grid:**
  - Puts a corner on another side.
  - Sees a violet ring on dot 4 and hears/reads "Dot 4 is on a side. Sides meet only at the angles. Tap Start over."
  - The words and the ring point at the same dot.

## 6. What's working well

- **Help ladder walked wrong at every step in all 3 Checks (12 questions, every twin path forced):**
  - Every step gives a specific reason on the 1st miss, then "Look here!" on the 2nd.
  - Every Look here line is method-only, except SHC3-03.
  - Examples: Unit 1 Q4 face ("Look at one face. Count its sides."), Unit 2 Q3 ("Count only the edge? That makes 14."), Unit 3 Q2 ("Here is a rectangle, cut into parts. Count them.").
- **Brute force still clean:**
  - 0 typed-answer giveaways in all 13 buckets, and 0 reasons that print the answer.
  - Yes/No is 49–51% everywhere.
  - "Try one like it" never repeats a problem (0 of 400 in every bucket).
  - 0 plural slips.
  - The dot grid agrees exactly with an independent check.
- **Test Q8** now tests the face pairs that Practice teaches, with even spread and no constant answer.
- **The shared letter-"A" rule** is narrow and correct: every string it touches in the repo is a letter label.

## 7. Rule gaps (proposals for `math-lab-builder.md`; not added; for the wrap-up rule-proposals page)

Round 2's five proposals still stand. New this round:

1. **A right-answer replay must reach its last frame.** "When a Check plays its show-it after a right answer, the next question waits until the show-it's last frame has shown, not for a fixed quiet time; check by timing it."
   - Source: MG5 Shapes r3 (SHC3-04). Scope: all labs using PlayShowOnRight (K–5 today).
   - Ask: all grades?
2. **A hint picture marks only what is left to do.** "In a 'how many more' hint, ring only the items not yet counted, in the 'more' color; never ring items that are already counted or numbered."
   - Source: r3 (SHC3-01). Scope: K–3.
3. **A Yes/No step's teaching picture must be reachable.** "A 2-button step can't reach Show me, so the picture that teaches it (fits / doesn't fit) plays as its solved (`done`) picture, on both the Yes and the No side."
   - Source: r3 (SHC3-05). Scope: all grades.
4. **Write the article lowercase mid-sentence** (shared speech). "In student text, the article 'a' is lowercase except at the start of a sentence; a capital 'A' after a word is read as the letter 'ay' (`isLetterA`)."
   - Source: r3 §0b / SHE2-13. Scope: all labs.
5. **Twin numbers differ from their Look-here spot.** "A Check twin's numbers must differ from the Watch step its Look here plays (brute-check twin answers against the spot's caption numbers)."
   - Source: r3 (SHC3-03). Scope: all labs with KCheck twins.

## 8. What Mr. Lee must check on an iPad (I could not)

1. **Real Safari voice for the new "ay" lines** in MG10 Patterns ("the A term"), MM1 Ratio ("Store A sells") and MK1 ("Group A runs out first"). The text going to the voice is right. Check that the iPad voice says "ay", not "A" spelled oddly.
2. **Right-answer replays (SHC3-04):** in Unit 2 → Check → Q2, tap No. Do you see one part slide onto the next before Q2's next part appears? I expect no; the headless timing says no at every speed.
3. **Cube hint (SHC3-01):** Unit 1 → Practice → A cube, a "4 faces have numbers" draw → type 6. Can a student tell which faces have numbers, and which faces the violet rings mean?
4. **Dot-grid touch:** tap a corner onto another side on the real screen. Is the violet ring easy to see under a finger, and do Undo / Start over feel big enough?
5. **Speech doubling:** in the dev server every 1st-miss line was spoken twice. That's likely React StrictMode in dev only. Check on the built app that each line is said once.
6. **Not checked:** Firestore progress for a logged-in student, dark mode, real students, and MG2's replay timing (SHC3-04's shared fix should be re-checked there).

---

**Counts:** 0 Blocker, 0 Major, 4 Minor (SHC3-01, -03, -04, -05), 2 Polish (SHC3-02, -06). Round-2 items: 19 Fixed, 3 Fixed but caused a new problem / Partly fixed (SHC2-01, SHC2-05, SHE2-06), 0 Not fixed.
