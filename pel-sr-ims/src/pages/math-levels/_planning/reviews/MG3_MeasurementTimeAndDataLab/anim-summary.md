# MG3 Measurement, Time and Data: Explore animations + CFU rebuild, summary (2026-12-02)

Built and reviewed while Mr. Lee was away (Step 8). **No mockup was approved**; every design
choice and every decision below is pending his OK.

## What was built
- **Shell:** early-learner mode (number pad, plain feedback), Watch first per student,
  "Try one like it", plainer shell lines.
- **Explore (side-by-side pairs, both move, voices take turns):**
  - Unit 1 Compare Lengths: line up the starts then order; compare through a third thing; a
    "How many longer" tab (block rods, 7 vs 5).
  - Unit 2 Measure with Tiles: tiles end to end and counted; gaps slide together; 3rd tab tiles
    on top pulled apart.
  - Unit 3 Tell Time: a moving clock (long hand sweeps, short hand creeps; "We write 5:30.");
    the half-past trap ("is not on 9 yet. The hour is still 8.").
  - Unit 4 Picture Graphs: watch me sort into a picture graph (cats 6, dogs 1, birds 2); "5 more
    cats than dogs", "5 fewer dogs than cats", counts on to "9 pets in all".
- **Check for Understanding:** rebuilt one question at a time (KCheck), typed answers on the
  number pad, show-it, Look here on every part, twins on two-button picks (trap kept, answer on
  the button tapped wrong), finish-the-problem steps.
- **Practice and Test:** rewritten in grade-1 English ("short hand / long hand", "on top",
  "Line up the starts"); Practice colored (Tests plain); Practice pictures react to misses and
  Show me.
- **Shared:** MK3's rods and sort bins moved to `shared/anim` (MK3 unchanged); new shared
  `ClockPlayer`; opt-in ratio-step `diagnose` in the engine.

## Rounds
| Round | Found | Result |
|---|---|---|
| 1 | 2 Blocker, 17 Major (CFU traps, typed bar names, "count the marks", Practice/Test English) | All fixed (8 decisions below) |
| 2 | 1 Blocker (U2 end-to-end count unanswerable), 4 Major | All fixed (4 decisions) |
| 3 | 0 Blocker, 7 Major (U2 title gave the answer, "Sam is right" star, thin overlaps, twins skipped the recount, U4 Test size rule, U1 always "longer") | 16 fixed, 2 optional Polish skipped |

## Decisions made while Mr. Lee was away — please check
**Build choices (round 0):** no mockup (pictures, wording and numbers are Claude's); "short hand /
long hand" (not hour / minute hand); Unit 1 uses its own bar picture; "on top" (not overlap);
Unit 4 Check chart 6 / 3 / 2.

**Round 1:**
1. Unit 3 Q5 → "Finish the time: 11 : ☐" (30); the moving clock adds "We write 5:30."
2. Unit 1 typed questions use block rods: "How many blocks longer?"; the string question is
   redrawn so the string is needed.
3. Unit 2: no "count the marks"; count tiles after sliding together / pulling apart.
4. Unit 4: "in all" counts on in the picture; "fewer" added; "Match them up."
5. Twins keep the trap and put the answer on the button tapped wrong.
6. Practice/Test rewritten to grade-1 English with the same words as Explore; Practice colors,
   "Try one like it", a typed Unit 1 Practice step.
7. Data group "Stars" → "Hearts".
8. Plainer unit titles for students (ids unchanged).

**Round 2:**
1. Unit 1 Test draws block rods but asks no "how many blocks longer?" (stays on 1.MD.1).
2. Unit 1 Practice third-thing compare stays a single pick.
3. Unit 2 Practice "Add 1 more tile" step dropped.
4. Unit 4 sort shortened (cats 6, dogs 1, birds 2).

**Round 3:**
1. Unit 2 Practice: neutral title "Did Sam count right?"; "Did Sam make a mistake?" with "Yes,
   gaps / Yes, tiles on top / No, Sam is right."; "Sam is right" comes from the clean bucket.
2. Unit 2: tiles on top drawn raised; 2 tiles off on ribbons of 7 or more.
3. Unit 2 Check twins keep a typed recount of the first ribbon.
4. Unit 4 Test "how many more / fewer / in all" are typed.
5. Unit 1 third-thing compare asks "shorter" half the time.
6. Shared engine: opt-in clock-friendly wrong-answer reasons for two-box steps.

## Still open
- **Real iPad check:** speech and timing, voice turn-taking in pairs, number pad position.
- **Phone width:** Unit 2's two stacked tile rows (Sam's + end to end).
- **Other labs:** their shells still say "Complete the activity above to unlock practice
  problems." (MG3's is rewritten).
- **Optional Polish skipped:** C3-11 (1 dog makes "Match them up" a single pair; alternative
  cats 5 / dogs 2 / birds 1), C3-12 (rods return to their starts on the next Practice step).
- **Explore "Now you try":** `UnitRuler` overlaps are thin at long lengths and its tiles are numbered.
- **Rule proposals waiting for Mr. Lee** (from all three rounds' reports, section 7 / rule gaps):
  titles never name a pick's answer; a bucket is earned only by its own case; pick answers can't
  follow a size rule (ask both directions); twins still teach the fix; flaw pictures big enough
  to see; plus earlier rounds' proposals in `anim-round-1-*.md` and `anim-round-2-*.md`.
