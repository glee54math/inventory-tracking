# MK2 Addition, Subtraction and Teen Numbers: Explore animations, curriculum review, round 3 (final)

- **Lab:** MK2 Addition, Subtraction and Teen Numbers (`MK2/MK2_AdditionSubtractionAndTeenNumbersLab.tsx`, folder `AdditionSubtractionAndTeenNumbersLab`)
- **Round:** 3, final re-review of the round 2 fixes and Mr. Lee's round 2 decision (Unit 2 "more come" stories count on)
- **Date:** 2026-12-01
- **Grade band assessed:** K–1 (Kindergarten first-timers who can't read, 1st graders who are behind; iPad, audio-first, captions spoken)
- **Read:** `anim-round-2-merged.md`, `anim-round-2-fixes.md`, my `anim-round-2-curriculum.md`, and the decisions in `anim-round-1-merged.md` (Unit 6 on ten-frames; count on in Units 1 and 4; take away counts what's left from 1; violet only for place value). Code: Units 1, 2, 4, 5, 6 and the Unit 2 Test, `labHelp.tsx`, `diagrams/Fingers.tsx`, `diagrams/MovingPictures.tsx`, `diagrams/SplitGroup.tsx`, `shared/anim` (`PartsPlayers`, `ExploreCarousel`, `timing`, `player`, `voice`, `Frames`), and the engine's typed-answer check (`StepProblem.tsx:291`).
- **Not done:** nothing was run in a browser or heard. Every finding comes from the code. Spoken order in C3-04 is traced from `StepSay` / `usePlayer`, not heard.
- **Type check:** `npx tsc --noEmit -p tsconfig.app.json` from `pel-sr-ims`: passes (exit 0).

## 0. Status of last round's fixes

| ID(s) | Status | Notes |
|---|---|---|
| Decision: Unit 2 "more come" counts on (C2-08, E2-17) | **Fixed, but caused new problems** | Check 1 (picture marks the 3 and counts on 4, 5; nudge "Start at 3. Count on."; show-it), Look here ("Start at what she had. Count on."), Explore "More come" Watch ("Start at 6. Count on. 7." then 8, 9 on the new dots, `WordProblemsWithin10.tsx:181, 250`), Practice hint, Show me and picture (`joinPicture(…, true, true)`), and both Test hints (`WordProblemsWithin10Test.tsx:23, 160`) all count on. Put together, take from, missing part and compare are unchanged, as decided. Test answers are unchanged. New: Check 1 has no named help for the count-on misses (C3-01). The Key Idea, which the decision listed, wasn't changed (C3-02). |
| C2-01 | **Fixed** | `MakingTen.tsx:22` `countOnMiss`, on both typed steps (`:264`, `:323`). A typed 10 hears "Stop at 10. How many numbers did you say?", a typed start hears "n is the start. Count on to 10." The engine calls `diagnose` only on a wrong answer (`StepProblem.tsx:291`), so `n = 5` (answer 5) is safe. Bonus: for start 9, a typed 10 used to get the engine's "off by a factor of 10" line; now it gets the count-on line. |
| C2-02 + E2-15 | **Fixed** | Carousel ends "5 and 5 make 10. That is 5 more." (`PartsPlayers.tsx:156`). Key Idea is a worked example that ends on "5 more." (`MakingTen.tsx:340-345`). |
| C2-09 | **Fixed** (carousel, as merged) | The added dots get the dashed ring on the last step (`PartsPlayers.tsx:155`, `Frames.tsx:102`). |
| E2-13 + C2-10 | **Fixed** | "1 dot." (`PartsPlayers.tsx:136`, and take away `:61`). |
| E2-14 | **Fixed** | "10 ones fill every box. That is one ten." (`MovingPictures.tsx:72`). |
| E2-16 | **Fixed** | "Start at 6. Count on to 10. Is it 5 more?" with colored numbers (`MakingTen.tsx:307-311`). |
| C2-03 | **Fixed** | Unit 1 `countOnLine` colors only the start (`PuttingTogetherAndTakingApart.tsx:27-31`), used by add-to, fingers and equation Show me. Unit 2's add-to Show me is built the same way. I re-traced the Check show-its that still use `J(…)`: none has a counted number equal to the second part (3 + 2 → "4, 5"; 3 + 1 → "4"). |
| C2-04 | **Fixed** | `Fingers` `newestOn` moves the new finger to the end of the counting order (`Fingers.tsx:100-108`). Traced a = 4, b = 5: the start label 9 sits on the last finger of the full hand, 10 on the new finger of the first hand. Without `newestOn` the order is unchanged. Only Unit 1 passes it. |
| C2-05, E2-18 | **Fixed** | Check 5 and its twin show-its count on from 3 / 2 (`:144`, `:157`). Carousel `dropSay` "Start at 4. Count on." |
| C2-06 | **Fixed** | "Look here. Start at the first hand. Count on." (`:49`). |
| C2-07 | **Fixed** | Count 1 … 10 in blue, like the ten's dots (`MovingPictures.tsx:68`); "Count the ones" and "10 ones" plain, "one ten" blue, 11 … orange. |
| E2-19 | **Fixed** | `TeenNumbers.tsx:69`. |
| E2-20 | **Fixed** | `vocabulary.md:15` now lists Unit 2's count on. |
| E2-21 | **Fixed** | "9 dots. Take away 2. 7 are left. 9 − 2 = 7." (`:221`). |
| C1-10 | **Fixed, but caused a small new problem** | `lookFrom: TEEN_FULL_STEP` on "17" (`TeenNumbers.tsx:151`); `useSteps` jumps from the lead-in straight to step 10 (`timing.ts:127`). A Look-here play now shows the full, numbered first frame with "10!" and "That is one ten.", then "Start at 10. Count on: 11 …", about 6–8 s after the tap instead of about 17 s. Play and tab taps reset `fromLook` and still build from 1. New (Polish): the "before" caption "Let's make 17. Count the ones." is still spoken first, then no counting happens (C3-04). |

**Shared changes leave MG1 and MG2 unchanged. Verified:**
- `useSteps` `startAt`: when it isn't passed, the new expression is the old `i + 1`. Only `TeenBuildPlayer` passes it (grep).
- `ExploreCarousel` `lookFrom`: `render` gets `startAt: undefined` unless the example has `lookFrom`. Only MK2 Unit 6 sets it (grep). The Play button and tabs clear `fromLook` before playing, so a later Play is a normal play.
- `Fingers` `newestOn` lives in MK2's own diagrams; no other lab imports it.
- The MG1 / MG2 file changes in the working tree (`timing.ts`, `colorWords.tsx`, `TenFrame.tsx`, `AnimKit.tsx`, `JoinAnimations.tsx`) are the round 1 moves to `shared/anim` and re-exports that I checked in round 2. Nothing new there this round.

**Tally:** 14 Fixed · 2 Fixed but caused a new problem (the Unit 2 decision → C3-01, C3-02; C1-10 → C3-04) · 0 Not fixed.

## 1. Verdict

**Ready for students.** Every round 2 item is in, with no Blocker or Major left. Each unit now tells one story: Units 1, 2 ("more come") and 4 count on, take away counts what's left from 1, and Unit 6 builds the ten on ten-frames. The Unit 6 Look here now arrives at "Start at 10" quickly.

What's left is small. The biggest item is Unit 5 (see the verdict on the leftover below, C3-03). Its add facts are taught both ways inside one Check question: the show-it counts on, but the Look-here line and Explore count all.

### Verdict on the leftover: Unit 5 "Look here. Count all the dots."

- **It doesn't break the decisions.** They named Units 1 and 4 (round 1) and Unit 2's "more come" stories (round 2). Unit 5 is fluency within 5, and its main message is "Try to know it." Counting all 5 or fewer dots is a fine fallback for Kindergarten.
- **It is inconsistent inside Unit 5, though.** This isn't new; it is older than the animation work (`git show HEAD`). Check 1's help ladder for "3 + 1 = ☐" gives two strategies:
  1. The nudge says "Look at the dots. 3, and 1 more." (count on).
  2. The show-it numbers the dots from 3 and says "3, then 4." (count on, `FastFactsWithin5.tsx:68-74`).
  3. The Look here says "Count all the dots." (`:38`). It opens Explore "Add", whose Watch counts 1, 2 … (`:165`, `:235`).
  4. Practice addition Show me says "Count the dots: 1, 2, 3, 4." (`:349`).

  With Units 1 and 2 now counting on for the same picture (two colored groups, first then more), a student who just learned "Start at 3" in Unit 1 is told "Count all" in Unit 5.
- **Recommendation:** Minor. Make Unit 5's add facts count on like Units 1 and 2 (option A in C3-03). It needs Mr. Lee's OK, because it is outside the decisions' scope.

## 2. Top 5 changes

1. **Unit 5 add facts: one way of counting** (C3-03, needs Mr. Lee's decision). The Look here, Explore Add Watch and Practice Show me count on, as Check 1's show-it already does.
2. **Units 1 and 2: name the count-on mistakes** (C3-01). Unit 2 Check 1 gets the same `why` lines Unit 1 Check 1 has (typing the start or only the new ones). Optionally, add a Practice `diagnose` for the start, the new part and "one short".
3. **Unit 2 Key Idea** (C3-02). Add the count-on line the decision listed.
4. **Unit 6 Look here: don't say "Count the ones" when the count is skipped** (C3-04).
5. **Unit 2 add-to Show me hold** (C3-05). Match it to the count, as in Unit 1.

## 3. Scorecard (changed parts only)

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Put Together / Take Away | Strong | Strong | Strong | OK: count-on misses not named in Practice (C3-01) | Strong: finger labels right | Strong | Strong | Not checked |
| 2 Story Problems ("more come") | Strong | Strong | OK: Key Idea silent (C3-02) | OK: Check 1 has no `why` (C3-01) | Strong: start marked, counted on | Strong | Strong | Not checked |
| 4 Make 10 | Strong | Strong | Strong | Strong: "10" and the start now named | Strong: answer dots ringed | Strong | Strong | Not checked |
| 5 Fast Facts (leftover) | Strong | Strong | OK: two strategies in one Check question (C3-03) | OK | OK | Strong | Strong | Not checked |
| 6 Teen Numbers | Strong | Strong: colors match | Strong | Strong: Look here about 6–8 s | OK: "Count the ones" before a skipped count (C3-04) | Strong | Strong | Not checked |
| Shared (MG1, MG2) | n/a | n/a | n/a | n/a | Strong: unchanged | n/a | n/a | n/a |

## 4. All findings

### Unit 5 Fast Facts

**C3-03 · Minor · Layers 3, 4 · Needs Mr. Lee's decision (the leftover)**
- **Where:** MK2 → Unit 5 → Check for Understanding, question 1 ("3 + 1 = ☐"; re-check "2 + 3 = ☐"):
  - Look here `LOOK.add` "Look here. Count all the dots." (`FastFactsWithin5.tsx:38`). It opens Explore → Add, whose Watch counts 1 … n (`:165`, `:235`).
  - The same question's show-it counts on: `countAlong={{ from: p, base: p, items: q }}`, "Watch and listen: 3, then 4." (`:68-74`).
  - Practice → Fast fact (addition), Show me "Count the dots: 1 … sum" (`:349`).
- **Problem:**
  - One Check question teaches two strategies, one in its show-it and another in its Look here.
  - Across units, the same two-colored "first, then more" picture is counted on in Units 1 and 2, and counted all in Unit 5.
  - It isn't wrong math, and within 5 counting all is quick. But a child who has just learned "Start at 3. Count on." hears the opposite.
  - **Frequency:** every student who misses Check 1 twice and taps Look here; every addition Show me in Practice (about 1 in 4 Practice problems).
- **Options:**
  - **(A, recommended)** Unit 5 add facts count on when both numbers are 1 or more. Changes:
    - Look here: "Look here. Start at the blue dots. Count on."
    - Explore Add Watch: start mark on the blue dots, then a + 1 … (as in Unit 2's "More come", `WordProblemsWithin10.tsx:181, 250`).
    - Practice Show me: "Start at a. Count on: …"
    - Facts with 0 stay as they are ("Add none", "There are no dots").
    - The doubles question (Check 3 and the "Same two" Explore) may stay count all, or count on too; either is fine as long as it matches inside the question.
  - **(B)** Keep Unit 5 counting all, and change Check 1's show-it to count from 1 ("1, 2, 3, 4"), so the question tells one story.
- **Why A:** the lab then has one way to add two groups. Units 1, 2 and 5 match, and Check 1's show-it doesn't change.

### Units 1 and 2: count on

**C3-01 · Minor · Layer 4 (new, from the Unit 2 decision; same gap in Unit 1 Practice)**
- **Where:**
  - Unit 2 → Check 1 ("Jen has 3 stickers. She gets 2 more."), `WordProblemsWithin10.tsx:56-67`. It has a nudge but **no `why`**. Unit 1's Check 1, the same picture and numbers, names both misses: `why={{ 2: "Those are the new dots. Start at 3. Count on.", 3: "That is the first group. Count on 2 more." }}` (`PuttingTogetherAndTakingApart.tsx:66`).
  - Practice add-to typed steps in Unit 1 (`:382-390`, equation `:521-530`) and Unit 2 (`WordProblemsWithin10.tsx:368-381`) have no `diagnose`.
- **Problem:** counting on brings its own likely wrong answers:
  - the start (3), because the child stops at "Start at 3";
  - the new part (2), because the child counts only the new dots;
  - one short (4), because the child says "3" as the first counted number. This is the classic count-on slip.

  Unit 4 now names its version of these (C2-01). Unit 2's Check 1 gives every wrong answer the same general nudge. Practice gives the general "Not yet. Look at the diagram and try again." (`StepProblem.tsx:295`).
- **Who it hurts:** the guesser and the behind 2nd grader, on every "more come" Check 1 miss and on add-to Practice problems.
- **Fix:**
  1. **Must:** copy Unit 1's two `why` lines into Unit 2 Check 1, with the story's words: 2 → "Those are the new stickers. Start at 3. Count on."; 3 → "That is what she had. Count on 2 more."
  2. **Optional:** add a `diagnose` to the Unit 1 and Unit 2 add-to typed steps:
     - `v === a` → "That is the start. Count on."
     - `v === b` → "Those are the new ones. Start at a."
     - `v === total − 1` → "Say the next number after a. Count on b more."

     Check `a` first, since `total − 1 = a` when b = 1. Wording goes to the English checker.

**C3-02 · Minor · Layer 3 (part of the decision not done)**
- **Where:** Unit 2 Key Idea: "Listen to the story. Look at the picture." (`WordProblemsWithin10.tsx:579`).
- **Problem:** the round 2 decision lists the Key Idea among the places that say "Start at 3. Count on." It wasn't changed, and the fixer's report doesn't mention it. Nothing in it contradicts counting on, so this is about completeness: Unit 1's Key Idea names the strategy ("Start at the first group and count on.") and Unit 2's doesn't.
- **Fix:** "Listen to the story. Look at the picture. More come? Start at what you had. Count on." Or Mr. Lee can confirm the Key Idea should stay general.

**C3-05 · Polish · Layer 4**
- **Where:** Unit 2 Practice add-to Show me, `showMeHoldMs: holdFor(total)` (`WordProblemsWithin10.tsx:377`).
- **Problem:** the Show me now counts on b numbers, but "Got it" waits for `total` numbers. That is about a − 1 extra seconds, up to 7 s at a = 8. Unit 1 uses `holdFor(b)` for the same line.
- **Fix:** `holdFor(b)`.

### Unit 6 Teen Numbers

**C3-04 · Polish · Layers 4, 5 (new, from the C1-10 fix)**
- **Where:** Unit 6 Check questions 1 and 3 → Look here → carousel "17". `TeenBuildPlayer` before-caption "Let's make 17. Count the ones." (`MovingPictures.tsx:61-66`). With `startAt`, play jumps from that caption straight to the full frame (`timing.ts:127`).
- **Problem:** the carousel remounts for the Look-here play (`key={ex.id}-${p.run}`). Its `StepSay` speaks the before caption when `playing` turns on, during the 0.9 s lead-in.
  - The child hears "Count the ones." and then sees a full frame with no counting.
  - It is also about 2 s of the wait C1-10 was meant to remove.
  - Traced from `voice.tsx` `StepSay` and `player.tsx` `playOnceAfterScroll`, not heard.
- **Fix:** in `TeenBuildPlayer`, when `startAt` is set, use a before caption of "Let's make 17." only. Or skip the before caption on a Look-here play.

### Units 3 and 4

No new findings. Unit 4's typed steps now name the "10" and the start (C2-01). The carousel ends on the answer with the answer dots ringed.

## 5. Persona walkthrough highlights

- **Guesser, Unit 4 Practice (fixed).** Hears "Start at 7. Count on to 10.", says "8, 9, 10" and types 10. Now he hears "Stop at 10. How many numbers did you say?", and the empty boxes ring on his miss. That is the help his mistake needs.
- **First-timer, Unit 2 Check 1.** Hears "Start at 3. Count on." She taps 3 because she heard "3" last. She hears the same nudge again, with nothing about why 3 is wrong. On the second miss the show-it marks the 3 and counts 4, 5, so she does get there. Unit 1's Check 1 would have told her "That is the first group. Count on 2 more." on the first miss. (C3-01)
- **Behind 2nd grader, Unit 5 Check 1.** Misses "3 + 1" twice. The show-it says "3, then 4." He taps Look here and hears "Count all the dots.", and Explore counts 1, 2, 3, 4. He's unsure which way is right. (C3-03)

## 6. What's working well

- **One count-on story in Units 1, 2 and 4:**
  - the start dot or finger is marked with its number;
  - the new ones are numbered on, one a second;
  - the counted list stays plain;
  - the last thing heard is the answer.

  Take away still counts what's left from 1, as decided.
- **Unit 4's help ladder is now complete:** named misses, a hint with the start number, Show me counting on, and the carousel ringing the answer dots.
- **Unit 6** goes from a Look here to "Start at 10" fast, and keeps the full ten in view, numbered 1 … 10 with "10!". The colors match the dots everywhere.
- **The finger fix is clean.** It is opt-in, it fixes only the "1 more on the first hand" case, and the start label sits on the last old finger.
- **Tests:** only hint words changed (Unit 2 add-to); no answers changed, and no Test colors its words.
- **MG1 and MG2:** no change in behavior. Every new shared option is opt-in, and only MK2 passes it.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`)

- **R10** (from C3-03; source MK2 anim round 3; scope K–1, MK1–MK4 and MG1–MG4). Add to "Models paint one concept and its efficient procedure":
  > "Once a lab chooses a counting strategy for a picture (for example, count on for 'first group, then more'), every unit that shows that picture uses it, in the show-it, Look-here line, Explore demo and Show me alike. A unit that keeps another way says why in the plan."
- **R7, extended** (from C3-01; it extends round 2's R7). Add after R7:
  > "Counting on: the typed step names the start, the new part, and one short (the start counted as 'one')."

R2–R9 from earlier rounds still wait for Mr. Lee.

## 8. What I could not check

- Nothing was run, seen or heard:
  - the Look-here jump in Unit 6 and its spoken order (C3-04 is traced from the code);
  - the ring on the Unit 4 dots;
  - the finger labels on screen.
- iPad layout and real-device speech.
- Real students.

## Counts

Blocker 0 · Major 0 · Minor 3 (C3-01, C3-02, C3-03) · Polish 2 (C3-04, C3-05)

Old findings: 14 Fixed · 2 Fixed but caused a new problem (the Unit 2 decision; C1-10) · 0 Not fixed
