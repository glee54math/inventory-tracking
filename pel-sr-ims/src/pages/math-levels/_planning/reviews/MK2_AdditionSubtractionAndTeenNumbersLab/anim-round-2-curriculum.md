# MK2 Addition, Subtraction and Teen Numbers: Explore animations, curriculum review, round 2

- **Lab:** MK2 Addition, Subtraction and Teen Numbers (`MK2/MK2_AdditionSubtractionAndTeenNumbersLab.tsx`, folder `AdditionSubtractionAndTeenNumbersLab`)
- **Round:** 2 (re-review of the round 1 fixes and Mr. Lee's 3 decisions)
- **Date:** 2026-12-01
- **Grade band assessed:** K–1 (Kindergarten first-timers who can't read, 1st graders who are behind; iPad, audio-first, captions spoken)
- **Read:** `anim-round-1-merged.md` (with the 3 decisions), `anim-round-1-fixes.md`, my `anim-round-1-curriculum.md`; the MK2 shell and folder, `shared/anim` (`PartsPlayers`, `Frames`, `Join`, `voice`, `timing`, `ExploreCarousel`, `countPace`), `shared/components/colorWords.tsx`, the MG1 / MG2 re-export files.
- **Scope:** the changed parts: the count on across Units 1 and 4 (Check, Practice, Key Idea, Test hints), the Unit 6 ten-frame carousel, the new color matching in Units 2, 3 and 5, and the shared pieces (Cells `dots`, `Pile`, JoinLoop `totalTag` / `dots`, `seqTones` look-ahead, `wordTones`).
- **Not done:** nothing was run in a browser or heard. Every finding comes from the code. Percentages come from counting the generator's ranges by hand.
- **Type check:** `npx tsc --noEmit -p tsconfig.app.json` passes (exit 0).

## 0. Status of last round's fixes

| ID(s) | Status | Notes |
|---|---|---|
| Decision 1: Unit 6 on ten-frames (C1-01, C1-02) | **Fixed** | `TeenBuildPlayer` (`diagrams/MovingPictures.tsx`) uses MK2's own `TenFrame` twice: 1 … 10 fill the first frame, "10!" pops, then 11 … 17 counted on in the second. No sticks. The bundle slide is gone, so C1-02 is gone too. New color problem: C2-07. |
| Decision 2, Unit 4 (C1-03, E1-02) | **Fixed, but caused new problems** | The carousel, Check, Practice, Key Idea and Test hints all count on to 10. New: the Practice step has no named help for the "10" answer this count invites (C2-01). The carousel's last spoken number is 10, not the answer (C2-02). The show-it never points at the dots that are the answer (C2-09). |
| Decision 2, Unit 1 (C1-05, E1-04) | **Fixed, but caused new problems** | Check 1 and 4, Practice add-to, fingers and equation, the Key Idea and the Test hints count on. Take away still counts what's left from 1. New: C2-03 (a stray orange number inside counted lists), C2-04 (the "1 more" finger Show me labels the wrong finger), C2-05 (Check 5's show-it still counts all), C2-06 (Check 4's Look-here line still says "Count the fingers up"). |
| Decision 3: violet only for place value | **Fixed** | `math-lab-builder.md:337-343`, with source and scope. |
| E1-01 | **Fixed** | `PartsPlayers.tsx:72`: "Count the dots left: 1" is spoken "Count the dots left. 1.", then each new number (`voice.tsx` `spokenCaption`). |
| E1-03 + C1-10 | **Captions fixed. C1-10 not fixed** | Unit 6 says "Start at 10. Count on: 11 …", which matches the Look here and Practice. The Look here still starts the 17 at "1" (see C1-10 below). |
| C1-04 | **Fixed** | New `Pile` (`Frames.tsx:132`). The "More" box shows loose counters, so only the frame being filled has empty boxes. |
| C1-06 | **Fixed** | Try-it take away `SplitGroup partA={total-b} goneB` (`PuttingTogetherAndTakingApart.tsx:296`). Fingers `goneTone="b"` in Explore (`:319`) and Practice (`:463`). |
| C1-07 | **Fixed** | `seqTones` look-ahead (`colorWords.tsx:58-60`). I traced every J / T / P / A call in Units 1, 2, 3, 4 and 5: the look-ahead only fires where a line skips the start ("2 went away", "t go away"), and colors it right. The two Show me lines are wrapped. A separate, older `seqTones` effect shows up in the new count-on lines: C2-03. |
| C1-08 | **Fixed** | Unit 2 (`wordTones` for names, J / T / A for numbers), Unit 3 (`P`), Unit 5 (J / T / A). MK2's `--qa` is blue and `--qb` orange (`MK2_…_styles.css:21-26`), so "Blue … Orange" matches the dots. No Test file imports `colorWords`. |
| C1-09 | **Fixed** | Tag becomes "Left" on the last step (`PartsPlayers.tsx:96`). The Take away box is a crossed `Pile`. |
| C1-11 | **Fixed** | `MovingPictures.tsx:92`. |
| C1-12 | **Fixed** | `Cells dots` (round dot in a box). Used by TakeOut, FillFrame and Unit 1's JoinLoop. |
| E1-06 | **Fixed, but caused a new problem** | "Let's make 17. Count the ones." The word "ones" is orange, but the dots counted next are the blue ten (C2-07). |
| E1-07 | **Fixed** | `totalTag="In all"` (Unit 1 only). |
| E1-08 | **Fixed, but caused a new problem** | "5 dots." Start 1 now says "1 dots." (C2-10, Polish; the English checker owns the wording). |
| E1-09, E1-10 | **Fixed** | |
| E1-12 | **Fixed** (spot-checked) | `vocabulary.md:14-15, 18, 69-70`. |
| E1-05, E1-11 | Skip (as merged) | |

**Shared pieces leave MG1 and MG2 unchanged. Verified:**
- `Cells` with `dots` off is line-for-line the old MG2 `Cells` (compared with `git show HEAD:…/AnimKit.tsx`).
- JoinLoop passes `totalTag` / `dots` as undefined unless set. JoinView's own default is still "Total". MG1 and MG2 set neither (grep).
- `Pile`, `TakeOutPlayer` and `FillFramePlayer` are used only by MK2.
- `seqTones` and `wordTones` are imported only by MK2 unit files. MG1's `colorWords.tsx` re-exports `numTones` / `eq` with the same bodies.

**Tally:** 16 Fixed · 5 Fixed but caused a new problem · 1 Not fixed (C1-10, captions done).

## 1. Verdict

**Ready after small fixes.** Mr. Lee's three decisions are in, and each unit now tells one story: the same model in the carousel, Check, Practice and Test, and one way of counting. Unit 6 on ten-frames is a clear improvement.

The biggest remaining gap comes from counting on to 10 in Unit 4. A Kindergartner who counts on says "7, 8, 9, 10" and types **10**. The Check catches this ("Stop at 10. How many numbers did you say?"), but Practice, where most of the work happens, answers that wrong 10 by repeating "Start at 6. Count on to 10."

## 2. Top 5 changes

1. **Unit 4 Practice: name the "10" mistake** (C2-01). Add the same help the Check uses when a student types 10.
2. **Unit 6 Look here: start at the full frame** (C1-10). Get to "Start at 10" in about 5 s instead of about 20 s.
3. **Unit 1: keep counted lists plain** (C2-03). Today 1 in 3 count-on Show me lines paints one counted number orange.
4. **Unit 4: end each count by saying the answer, and point at the dots that are the answer** (C2-02, C2-09).
5. **Unit 1 fingers: fix the "1 more" count-on labels when the second hand is full** (C2-04), and make Check 5's show-it count on (C2-05).

## 3. Scorecard (changed parts only)

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Put Together / Take Away | Strong | OK: stray orange number (C2-03) | Strong: one count-on story | OK: Look-here line for fingers (C2-06) | OK: finger labels (C2-04), Check 5 counts all (C2-05) | Strong | Strong | Not checked |
| 4 Make 10 | Strong | Strong | Strong | **Weak:** "10" gets a hint that repeats the mistake (C2-01) | OK: nothing points at the answer dots (C2-09) | Strong | Strong | Not checked |
| 6 Teen Numbers | Strong (ten ones, K.NBT.1) | OK: colors of the first count (C2-07) | Strong: one model | OK: Look here waits about 20 s (C1-10) | Strong | Strong | Strong | Not checked |
| 2, 3, 5 (colored words) | n/a | Strong; Unit 2 add-to still counts all (C2-08) | n/a | n/a | n/a | n/a | n/a | n/a |
| Shared (MG1, MG2) | n/a | n/a | n/a | n/a | Strong: unchanged | n/a | n/a | n/a |

## 4. All findings

### Unit 4 Make 10

**C2-01 · Major · Layer 4 (new, from decision 2)**
- **Where:** MK2 → Unit 4 → Practice, every "Make 10" problem (buckets small / near-ten / middle, step 1; "Do they make 10?" step 2).
  - `MakingTen.tsx:253-262` and `:311-320`: the typed step has `hint: "Start at n. Count on to 10."` and no `diagnose`.
  - Compare the Check: `MakingTen.tsx:62`, `why={{ 10: "Stop at 10. How many numbers did you say?" }}`.
- **Problem:** counting on to 10 makes 10 the last number the child says. That is exactly the number a Kindergartner types.
  - The Check names this mistake.
  - Practice doesn't. After a wrong 10, the student gets the generic message, and the hint tells them to do again exactly what produced the 10.
  - The ringed empty boxes help only a student who looks at the picture, and the guesser doesn't.
  - Happens on every Make 10 Practice problem a student answers with 10. It is the most likely wrong answer.
- **Who it hurts:** the guesser and the first-timer, on the unit's main skill, about 4 of every 5 problems they meet.
- **Fix:** add `diagnose: (v) => (v === 10 ? "Stop at 10. How many numbers did you say?" : v === n ? `${n} is the start. Count on to 10.` : null)` to both typed steps, the same wording as the Check. Optional: when the answer typed was 10, also ring the empty boxes, as `pointing` already does.

**C2-02 · Minor · Layers 3, 4 (new, from E1-02 / decision 2)**
- **Where:** Unit 4 carousel, last step. `shared/anim/PartsPlayers.tsx:155`: "That is 5 more. 5 and 5 make 10."
- **Problem:** decision 2 says "every count ends by saying the answer, so the last number heard is the answer." The Check show-it and Practice Show me do this ("… That is 4 more."). The carousel adds "5 and 5 make 10." after it, so the last number heard is 10 again. The tab line under the picture already says "5 and 5 make 10."
- **Fix:** end the caption on the answer: "5 and 5 make 10. That is 5 more." Or drop the second sentence. Every start (5, 9, 1) needs it.

**C2-09 · Minor · Layer 5 (new, from decision 2)**
- **Where:** the Check show-it and Practice Show me (`FillAlong`, `MakingTen.tsx:47-51`) and the carousel's last step (`PartsPlayers.tsx:155`).
- **Problem:** counting on to find "how many more" means keeping track of how many numbers you said, a known hard step for K. The pictures number the new dots 7, 8, 9, 10. The answer, 4, is only in the words "That is 4 more". The picture never points at the 4 orange dots when the voice says it. The nudge "How many numbers did you say?" has no picture to look at.
- **Fix:** on the last beat ("That is 4 more."), ring the orange dots, like `ringEmpty` but on the filled B dots (a new `ringB` on MK2 `TenFrame`, and a ring on the added cells in `FillFramePlayer`). The answer is said, and the dots it names light up together.

### Unit 1 Put Together and Take Away

**C2-03 · Minor · Layer 2 (new, from decision 2)**
- **Where:** Practice Show me lines that count on: add-to `:379`, fingers put together `:476`, equation `:518`. Each is `J("Start at a. Count on: a+1, …, total.", a, b)`.
- **Problem:** `seqTones` colors the next number equal to b, so when b > a, one number *inside the counted list* turns orange. Example: a = 2, b = 5 gives "Start at 2. Count on: 3, 4, **5**, 6, 7." with the 5 orange. A non-reader sees an orange 5 next to 5 orange dots and may take it for the answer.
  - Add-to / equation: b > a in about 32% of problems.
  - Fingers: about 25%.
  - Only on Show me.
- **Fix:** build these lines like Unit 4's `countOnLine` (`MakingTen.tsx:27-31`): color only the start: `<>Start at <Toned tone="a">{a}</Toned>. Count on: {countList(a + 1, total)}.</>`. The same applies to any future "Count on:" line wrapped in J.

**C2-04 · Minor · Layer 5 (new: `countOnFrom` on "1 more")**
- **Where:** Practice → Fingers, put together, step 2 "1 more finger goes up", Show me. `PuttingTogetherAndTakingApart.tsx:446-451` and `diagrams/Fingers.tsx:94-101`.
- **Problem:**
  - When the second hand already has 5 fingers (b = 5), the new finger goes up on the *first* hand (`newOn = "left"`).
  - `Fingers` numbers fingers by position (left hand 1 … l, then the right hand).
  - With `countOnFrom={now}`, the labels "9" and "10" (for a = 4) land on the 4th and 5th fingers of the right hand: old fingers. The finger that just went up has no number.
  - The Show me says "Start at 9. Count on: 10." over the wrong finger.
  - Frequency: about 11% of Fingers problems (put together 70% × a ≤ 4 80% × b = 5 20%), only when Show me opens on step 2.
- **Fix:** either (a) for put together with b = 5, raise the new finger as a sixth spot in the counting order: give `Fingers` a `nextOn` prop so the start label sits on the last old finger and `now + 1` on the new one; or (b) keep this case counting all (no `countOnFrom`). (a) is preferred.

**C2-05 · Minor · Layers 3, 5**
- **Where:** Check 5, "Which one matches the fingers?", and its twin. `showPicture={<Fingers left={3} right={1} countAlong />}` (`:138`, `:151`).
- **Problem:** the show-it picture numbers the fingers 1, 2, 3, 4 (count all). Every other put-together picture in the unit now counts on (decision 2: "the whole unit").
- **Fix:** add `countOnFrom={3}` (twin: `{2}`).

**C2-06 · Minor · Layers 3, 4**
- **Where:** Check 4 ("3 fingers and 1 finger"). Nudge "Start at 3. Count on." (`:126`). Look here `LOOK.fingers`, "Look here. Count the fingers up." (`:43`), which opens Explore's static fingers.
- **Problem:** the nudge says count on, but the Look-here line says count the fingers up, and the picture it opens has no numbers and doesn't move. Decision 2 asked for the Look-here lines to count on too.
- **Fix:** change the line to "Look here. Start at the first hand. Count on." It is a small change. A moving count-on on the Explore fingers would be better, but is not required.

### Unit 6 Teen Numbers

**C1-10 · Minor · Layers 3, 4 (leftover, not fixed)**
- **Where:** Check questions 1 and 3, Look here "Look here. Start at 10. Count on." → `u6-count` → carousel "17", which `ExploreCarousel` plays from its first step (`ExploreCarousel.tsx:97-101`).
- **Timing (normal speed):**

  | Part | Time |
  |---|---|
  | Look-here line | about 2 s |
  | Scroll | 0.7 s |
  | Lead-in | 0.9 s |
  | Count 1 … 10 | 10 × 1 s |
  | "10 ones fill the frame. That is one ten." | 2.4–4 s |
  | **Total before "Start at 10"** | **about 16–17 s** (about 20 s at slow speed) |

- **Problem:** a K student who just missed waits through a count from 1 while the line said "Start at 10". The words now match, but only at the end.
- **Recommendation (option A, preferred):** add an optional `lookFrom` (a step index) to `CarouselExample`. `ExploreCarousel` passes it to `render` as `startAt` on a Look-here play. `TeenBuildPlayer` starts at its `TEN` step, with the first frame full and numbered 1 … 10 and "10!" showing ("That is one ten."), then counts on. "Start at 10" arrives in about 4–6 s, the moving picture is kept, and the full frame is still seen as one ten.
  - Optional, so MG1 and MG2 carousels are unchanged.
  - Normal Play and tab taps still play from 1.
- **Option B (cheaper):** point `u6-count` at the "Now you try" frames (`u6-ones`) and press their "Count on" (11 … 17 from a full frame) on a Look here. This loses the moving build. The student may also have set the ones stepper to 4 or 9, which shows a Check answer.
- **Option C:** leave it. The full build explains why you may start at 10.

**C2-07 · Minor · Layer 2 (new, from E1-06 / decision 1)**
- **Where:** `MovingPictures.tsx:58-70`.
  - Intro: "Count the **ones**" (orange).
  - Each count 1 … 10: `<B>` (orange).
  - Then "**10 ones** fill the frame" (orange).
  - The first frame's dots are drawn in tone a (blue), the ten's color, as in the Check and Practice `TenAndOnes`.
- **Problem:** for about 12 s the words count in orange while blue dots fill. The rule "Words match the picture's colors" is broken at the unit's key moment. A student who learned "orange = the ones" may think the frame being filled is the ones.
- **Fix:** color the count numbers 1 … 10 blue (`<A>`), to match the dots. Leave "Count the ones" and "10 ones" plain: every dot is a one, but they aren't the ones part. Keep "one ten" blue, and the second frame and its count 11 … 17 orange. Don't change the dot colors: colors must not change between start and result.

### Units 2, 3, 5

**C2-08 · Minor · Layer 3 · Needs Mr. Lee's decision (the fixer noted it too)**
- **Where:** Unit 2 "more come" (add-to), Check 1:
  - nudge "Count them all." (`WordProblemsWithin10.tsx:61`);
  - show-it "1, 2, 3, 4, 5";
  - Look here "Look here. Count them all." (`:36`);
  - Practice add-to hint / Show me "Count them all: 1 … n" (`:368-369`, `:425-426`);
  - Test hint "Count all the dots." (`WordProblemsWithin10Test.tsx:23, 160`).
- **Problem:** this is the same story type and the same two-colored picture as Unit 1's add-to, which now counts on. Unit 2's own part-part hint already says "Start at a. Count on to …" (`:458`). The lab now teaches two ways for one kind of problem, one unit apart. That isn't wrong math (K.OA.2 allows either), but it is two stories.
- **Options:**
  - (A) Unit 2 add-to and put-together count on too, with Check 1's nudge, show-it and Look here, Practice and Test hints, matching Unit 1.
  - (B) Keep counting all in Unit 2, as the "story" unit, and say so in the plan.
- **Recommendation:** A for add-to (the start is clear). Put-together (two colors, no start) may stay count all.

**C2-10 · Polish · Layer 2 (new, from E1-08; English checker's area)**
- **Where:** `PartsPlayers.tsx:136`, `${start} dots.` The Unit 4 carousel tab "1" says and shows "1 dots."
- **Fix:** `${start} ${start === 1 ? "dot" : "dots"}.`

## 5. Persona walkthrough highlights

- **Guesser, Unit 4 Practice.**
  1. Hears "Start at 7. Count on to 10."
  2. Counts "8, 9, 10" and types 10.
  3. Hears "Start at 7. Count on to 10." again, says "8, 9, 10" again, and types 10 again.
  4. Show me plays and says "That is 3 more."

  He has watched the answer, not learned what to count. (C2-01, C2-09)
- **First-timer, Unit 6 Check 1.**
  1. Misses "One ten and 4 ones" and taps "Look here".
  2. Hears "Start at 10. Count on.", then "1, 2, 3 … 10" over blue dots in orange words.
  3. "Start at 10" comes about 17 s later, by which time she has stopped watching. (C1-10, C2-07)
- **Behind 2nd grader, Unit 1.** He counts all by habit. The Check nudge "Start at 3. Count on.", the show-it with the 3 marked, and "4, 5" give him a clear count-on model he can copy. This works well. (Strength)

## 6. What's working well

- **Unit 1 count on is consistent and honest:**
  - the start dot or finger carries its number before counting (`markStart`, `countOnFrom`);
  - the new dots or fingers are numbered on, one a second;
  - the last number heard is the answer;
  - take away still counts the dots left from 1.
- **Unit 4's `countOnLine`** colors only the start and the answer and keeps the counted list plain. That is the model C2-03 should copy.
- **The Unit 6 ten-frame build** uses the same frames as the Check, Practice and Test. It shows "10 ones fill the frame. That is one ten." with the ten ones still visible, which is what K.NBT.1 asks for.
- **The `Pile` and the crossed Take away box** leave one frame with empty boxes, so "count on to 10" and "count the dots left" each point at one place.
- **Carousel numbers** (Unit 1: 4 + 2, 9 − 2; Unit 4: 5, 9, 1; Unit 6: 17, 11, 15) still avoid every Check number and answer.
- **Tests:** only hint wording changed, answers didn't, and no Test file colors its words.
- **MG1 and MG2:** no change in behavior.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`)

- **R7** (from C2-01; source MK2 anim round 2; scope K–2). Add to the help ladder rules:
  > "When a strategy makes one wrong answer likely (counting on to 10 ends on '10'), every typed step that teaches it names that answer: the CFU `why` and the Practice step's `diagnose` give the same line."
- **R8** (from C2-03; source MK2 Unit 1; scope all labs). Add to "Words match the picture's colors":
  > "A counted list ('Count on: 5, 6, 7') stays plain. Color only the start and the answer. Don't pass a counted list through `seqTones`, which colors any number in it that equals a part."
- **R9** (from C1-10; source MK2 Unit 6; scope K–5). Add to "Every CFU part points to Explore":
  > "A Look here reaches the spot its line names within about 5 seconds. If the carousel builds up to it, the Look-here play starts at that step (`lookFrom`)."

## 8. What I could not check

- Nothing was run, seen or heard:
  - Pile and hop motion;
  - spoken pacing of the count-on captions;
  - iPad layout of the dot cells at 16 px (Unit 1's part boxes).
- The C1-10 timing is estimated from `countStepMs`, `useSteps` lead and wait values, and the voice hold formula.
- Real students.

## Counts

Blocker 0 · Major 1 (C2-01) · Minor 9 (C1-10, C2-02, C2-03, C2-04, C2-05, C2-06, C2-07, C2-08, C2-09) · Polish 1 (C2-10)

Old findings: 16 Fixed · 5 Fixed but caused a new problem (C1-03, C1-05, E1-02, E1-06, E1-08) · 1 Not fixed (C1-10)
