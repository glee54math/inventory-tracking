# MG2 Add, Take Away, and Make 10: Explore "Watch" side by side, English review, round 1

- **Lab:** MG2 `AdditionAndSubtractionWithin20Lab`, Units 1–6, **Explore only**: the new Watch pair carousels (example `say` lines, tab and side labels, spoken step captions in the players), the "Now you try" sections, and the Check "Look here" labels and spoken lines (`LOOK`).
- **Round:** 1 (scoped review of the Watch build in `watch-round-0-build.md`, plan `explore-watch-plan.md`).
- **Date:** 2026-12-03
- **Grade assessed:** 1st (grade-1.md), with Kindergarten (grade-K.md) used for anything a student reads alone. Audience: K/1st first-timers and behind 2nd graders, iPad, audio-first.
- **Assumption:** the example `say` line under each Watch picture is **on screen only** (a `ReadAloud` with a speaker icon, also the yellow "Look here" key line). It is **not** spoken when the picture plays. Only `StepSay` captions inside the players are spoken (shared/anim/voice.tsx, ExploreCarousel.tsx lines 292–296). The Check text, Practice and Tests were not re-reviewed (out of scope).

## 1. Verdict

The Watch wording is short, clear and mostly consistent. Every sentence is 10 words or fewer, the colors match the pictures, and the Look-here lines match what they open. **One Major issue:** in Unit 2 the left Watch example (Make 10 to add, 7 + 4) has no spoken caption. It is the first example a student hears, and it is silent. The same picture in Unit 2's "Now you try" is also silent when the student taps ▶️ Play. Unit 5 already fixed this for the same picture (a `StepSay speak=…`), so Unit 2 can copy that fix. The rest is Minor wording consistency ("total" vs "in all", "Make 10" vs "Get to 10"), one direction mismatch, and one decision about counts that pass through a Check answer.

**Counts: Blocker 0 · Major 1 · Minor 6 · Polish 5**

## 2. Scorecard (Explore Watch + Now you try + Look here only)

The script (`english-check.cjs --grade 1`) found 0% of sentences over the limit in all six files. It does not read `seqTones(...)` say lines, so I counted those by hand. All of them are 10 words or fewer.

| Unit | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| 1 Counting On and Back | Strong (0%) | Strong | Strong | n/a | OK (counts pass Check answers, E1-07) | Strong |
| 2 Making Ten | Strong (0%) | Strong | OK (E1-12) | n/a | **Weak** (left example silent, E1-01) | OK |
| 3 Add To / Take From | Strong (0%) | Strong | Strong | Strong | OK (E1-07) | OK (E1-09) |
| 4 Put Together / Compare | Strong (0%) | Strong | OK ("in all" vs "total", E1-03) | Strong | OK (E1-07) | OK |
| 5 Fast Facts | Strong (0%) | Strong | OK ("Make 10" for taking away, E1-04) | n/a | OK (E1-07) | OK (E1-10, E1-11) |
| 6 Equal Sign | Strong (0%) | Strong | Strong | n/a | OK (E1-07) | Strong |

## 3. All findings

### Unit 2: Making Ten and Decomposing (`units/MakingTenAndDecomposing.tsx`)

**E1-01 · Major · Voice: the left Watch example and "Now you try" Making ten say nothing**
- **Where:** Watch left example "Make 10 to add" (lines 349–377, `KeepBreakFrames` render 365–376). Also "Now you try" → Making ten, the `KeepBreakFrames` at line 520, which is not inside a `SpeakSteps`.
- **The text:** `KeepBreakFrames` has no `StepSay` (KeepBreakFrames.tsx 326–415). The left `say` line ("Keep 7 whole. It needs 3 to make 10. 4 is 3 and 1. 10 + 1 = 11.") is on screen but is not spoken when the picture plays. The voices take turns with the left first, so the left side moves in silence for about 6–8 seconds, and the first thing the student hears is the right side's "Start at 16." The "Watch first" gate opens on this silent pass. Two Look-heres (mt-keep, mt-bond) open it: the student hears "Look here. Which number is closer to 10?" and then sees a silent picture. In "Now you try", ▶️ Play promises the voice (Mr. Lee decision 1) but this picture has none.
- **Breaks:** README idea 1 (by ear first); grade-K.md "Assume no independent reading. Every word a student needs must be spoken"; builder "Audience and language" (K–1: almost all visual and spoken); explore-watch-plan.md decision 1 (Play replays with the voice).
- **Rewrite:** do what Unit 5 already does for the same picture (FluencyFactsWithin20.tsx 426 and 671). Put one `StepSay` under each `KeepBreakFrames`:
  - Watch left (after the `KeepBreakFrames` at 366–375, wrapped in a fragment like Unit 5's 406–428):
    `<StepSay speak="7 + 4. Keep 7 whole. Break apart 4. Fill the ten first.">Keep 7. Break apart 4. Fill the ten first.</StepSay>`
  - Now you try, Making ten (line 520): wrap it in `<SpeakSteps on={now.p.speak}>` and add
    `<StepSay speak={`${a} + ${b}. Keep ${a} whole. Fill the ten first.`}>Keep the bigger number. Fill the ten first.</StepSay>`
  - Neither line says a total, so the picture still finds it. Neither states a Check answer (6, 1, 15, 2, 4, 14).

**E1-02 · Minor · The Look-here asks "closer to 10?" but the example it opens never says it**
- **Where:** `LOOK.keep` line 38 (`say: "Look here. Which number is closer to 10?"`, label "Explore: keep the bigger number whole") opens the left Watch example. Its key line is at 354.
- **The text:** "Keep 7 whole. It needs 3 to make 10. 4 is 3 and 1. 10 + 1 = 11." It doesn't say why 7 is kept. Before the Watch build, mt-keep opened "Now you try", whose line says "It is closer to 10."
- **Breaks:** checklist §3 "Text vs. picture" (the Look-here line has to match what it opens); grade-1.md "A math word is taught, not assumed" (README idea 5).
- **Rewrite (line 354):**
  `seqTones("7 is closer to 10. Keep 7 whole. It needs 3 to make 10. 4 is 3 and 1. 10 + 1 = 11.", [[7, "a"], [10, "plain"], [7, "a"], [3, "b"], [10, "plain"], [4, "b"], [3, "b"], [1, "c"], [10, "plain"], [1, "c"], [11, "c"]])`
  I checked the colors with a copy of `seqTones`: 7 green, 4 and 3 orange, 1 and 11 purple, 10 plain. It doesn't name 6 or 9, so Q1's answer isn't given.

**E1-05 · Minor · "Move one over" goes the opposite way in the Watch tab and in Now you try**
- **Where:** Watch tab "Same total" (lines 392–403): `SameTotalPlayer a1={4} b1={9} a3={6}`, say "Move one over. Then one more. 4 + 9 = 6 + 7. The total stays 13." The Now you try button "➡️ Move one over" is at line 642.
- **The text:** in the tab, green grows (4 → 5 → 6), so one moves from orange to green, and the caption says "Move one over: 5 + 8." The Now you try button with the → arrow moves one from green to orange (green = `s1 - moved`). The same words name opposite moves.
- **Breaks:** checklist §3 "Text vs. picture" (an arrow must point the way the words say); english-learners.md (one phrase, one meaning).
- **Rewrite:** run the tab the same way as the button. Line 402: `<SameTotalPlayer a1={6} b1={7} a3={4} {...p} />`. Line 395:
  `seqTones("Move one over. Then one more. 6 + 7 = 4 + 9. The total stays 13.", [[6, "a"], [7, "b"], [4, "a"], [9, "b"], [13, "c"]])`
  The captions become "Start: 6 + 7." / "Move one over: 5 + 8." / "4 + 9 = 13. The total stays 13." No Look-here opens this tab. 13 is not a Unit 2 Check answer.

**E1-12 · Polish · "Making ten" names the whole pair, but in Now you try it means adding only**
- **Where:** `pairLabel="Making ten"` line 347 (the tab that holds both the add and the take-away example); Now you try options lines 484–486 ("Making ten" / "Get to 10 first" / "Same total").
- **Breaks:** english-learners.md (one word per idea).
- **Rewrite:** `pairLabel="Add and take away"`, the same words as Unit 5's row titles "Adding" / "Taking away". The Now you try labels stay as they are.

### Unit 4: Put Together / Compare (`units/PutTogetherCompareWordProblems.tsx`)

**E1-03 · Minor · "The total is 13" next to "13 in all": two names for the same 13 side by side**
- **Where:** Watch right example "Part missing", say at lines 230–234; the left say at 223 ("The total is 13"), and the left caption "The total is 13." (JoinAnimations.tsx 181). The right picture's caption says "Start at the total: 13." and its box tag is "Total". `LOOK.part` (line 43) says "Start with the total."
- **The text:** "13 in all. Take away the 6 green. 7 are orange."
- **Breaks:** README idea 5 / english-learners.md (don't switch between *total* and *in all* for the same thing on one screen); this review's "one word per idea" check. "In all" is fine in stories (CFU Q1), but this line is the teaching line for the "Total" box.
- **Rewrite (lines 230–234):**
  `<><Toned tone="c">The total is 13</Toned>. Take away the <Toned tone="a">6 green</Toned>. <Toned tone="b">7</Toned> are <Toned tone="b">orange</Toned>.</>`
  (or tone only the 13: `The total is <Toned tone="c">13</Toned>.`)

**E1-06 · Minor · The Compare tab says only "more", but Q5's Look-here opens it to answer a "fewer" question**
- **Where:** Watch tab "Compare", say at line 241. Q5 (line 143, "How many fewer crayons does Ben have than Lily?") uses `LOOK.diff` → ptc-diff → this tab. Before the build, ptc-diff opened Now you try, which says "Lily has more. Ben has fewer. It is the same gap." (line 469).
- **The text:** "Lily has 8. Ben has 3. Match them up. Lily has 5 more."
- **Breaks:** traps §4 (how many more / how many fewer are the same gap; teach both with the picture); grade-1.md "More is not a signal to add".
- **Rewrite (line 241):**
  `wordTones("Lily has 8. Ben has 3. Match them up. Lily has 5 more. Ben has 5 fewer.", { Lily: "a", "8": "a", Ben: "b", "3": "b" })`
  (5 is not a Unit 4 Check answer.)

### Unit 5: Fast Facts to 20 (`units/FluencyFactsWithin20.tsx`)

**E1-04 · Minor · "Make 10" is the name for the taking-away strategy here, but "Get to 10 first" everywhere else**
- **Where:** row 2 left example: `label: "Make 10"` line 457, `<SideTitle>Make 10</SideTitle>` line 467. Row 1 right ("Past 10", adding) also says "Make 10 first" (lines 399, 426). `LOOK.takeTen` (line 114) says "Explore: take away, get to 10 first" / "Get to 10 first." Unit 2 calls the same strategy "Get to 10 first" (Now you try label line 485; LOOK.sub).
- **The text:** a side title "Make 10" over 13 − 6. Its own say line starts "Get to 10 first."
- **Breaks:** english-learners.md (one word per idea); this review's "one word per idea across the lab" check. In this lab "make 10" means adding to fill a ten. A student who hears "Make 10" over a take-away picture may add.
- **Rewrite:** line 457 `label: "Get to 10"`, line 467 `<SideTitle>Get to 10</SideTitle>`. (The plan table called this side "Make 10". This is a label change only, with no change to the math.)

**E1-10 · Polish · "Make 10 first" shows twice under the Past 10 picture**
- **Where:** row 1 right: the `StepSay` on-screen text "Make 10 first. Then add the rest." (line 426) and right under it the say line "8 + 5? Make 10 first. 8 + 2 = 10. Then 10 + 3 = 13." (line 399).
- **Breaks:** checklist §5 screen load (K–1: as little to read as possible).
- **Rewrite:** keep the spoken text as it is (`speak="8 + 5. Make 10 first. Then add the rest."`). Change the on-screen text to `<StepSay speak="8 + 5. Make 10 first. Then add the rest.">Then add the rest.</StepSay>`. The say line stays, because it is the flu-make-ten key line.

**E1-11 · Polish · "Adding" is said twice over row 1**
- **Where:** `<RowTitle>Adding</RowTitle>` line 694, and the row 1 carousel's `label="Adding"` (line 349), which shows as the label of the "Two numbers / Three numbers" tabs. "Read all" reads "Adding. Adding, Two numbers…".
- **Rewrite:** line 349 `label="Show"` (the word Units 1 and 2 use for their pickers).

### Units 1–6 (several files)

**E1-07 · Minor · Needs the user's decision · Some Watch examples count through a Check answer on the side its Look-here opens**
- **What happens:** no example *ends* on a Check answer or *states* one as a result, but the spoken counting passes through one on the looked-at side. Count-on captions speak each new number ("11."). That can sound like the answer to the question the student just missed.

  | Unit | Look-here → side | Check question (answer) | Spoken count on that side |
  |---|---|---|---|
  | 1 | cob-count → left 4 + 9 | Q1 "Now count on 3. Where do you land?" (11); Q2 step (10) | "10, 11, 12, 13" |
  | 1 | cob-back → right 11 − 5 | Q3 "12 − 3 … Where do you land?" (9) | "10, 9, 8, 7, 6" |
  | 3 | atf-story → left 8 + 4 | Q1 step "How many apples does Sam have now?" (11) | "9, 10, 11, 12" |
  | 4 | ptc-whole → left 6 + 7 | Q1 "How many buttons in all?" (9) | "8, 9, 10, 11, 12, 13" |
  | 4 | ptc-diff → Compare 8 vs 3 | Q4, Q5 "How many more / fewer" (4) | "Count the extras: 1, 2, 3, 4, 5" |
  | 5 | flu-pair → Three numbers 3 + 5 + 7 | Q1 step "What is the total?" (14) | "10 … 11, 12, 13, 14, 15" |
  | 6 | eq-missing → right 7 + 2 = 4 + ☐ | Q5 "8 + ☐ = 11" (3) | "Count them: 1, 2, 3, 4, 5" |

  The plan and build notes accepted this for Units 1 and 6. It isn't noted for Units 3, 4 and 5 (the comments at PutTogether… line 208 and Fluency… line 326 list only end values).
- **Breaks:** the brief's check "a spoken caption never gives a Check answer that its Look here is meant to make the student find"; checklist §3 "Giveaways".
- **Options for Mr. Lee:**
  - (a) **Keep it.** The numbers come from a different problem, and counting through them is the skill being shown.
  - (b) **Change only the cheap ones**, which are label and number changes with the same idea:
    - U4 Compare: Lily 8, Ben 5 (gap 3, "1, 2, 3"). Say line: "Lily has 8. Ben has 5. Match them up. Lily has 3 more. Ben has 3 fewer."
    - U5 Three numbers: 4 + 3 + 6 (4 and 6 make 10, then "11, 12, 13"). Say line: "4 and 6 make 10. Add them first. Then add the 3. 10 + 3 = 13." Recheck the tone order (4 a, 3 b, 6 d).
    - U1 left: 3 + 13 (swap, start at 13, "14, 15, 16"). Say line: "Start at the bigger number, 13. Count on 3: 14, 15, 16."
    - U1 right: 19 − 5 ("18, 17, 16, 15, 14"). Say line: "Start at 19. Count back 5: 18, 17, 16, 15, 14."

    Each of these avoids the answers of the questions whose Look-here opens it. The U1 and U4 numbers avoid every Check answer in their unit. The U5 numbers include 4 and 6, which are answers to Q3 (no Look-here) and Q4 (its Look-here opens row 1 right, not this tab). U3 left, U4 left and U6 right can't avoid the number without moving past 11 or 9, which the one-ten-frame pictures may not fit, so keep those.

**E1-08 · Polish · Color match: a few totals in the say lines aren't colored like the picture**
- **Where:** U5 row 1 right say, line 399: "…Then 10 + 3 = 13." The 13 is plain, but the picture's total is purple (KeepBreakFrames 342). U6 right say, line 343: "…5 goes in the box." Only the first 5 is purple. The box number is purple in the picture.
- **Breaks:** feedback rule "Color match" (Explore part text matches the picture colors).
- **Rewrite:** U5 line 399–405: add `[w.total, "c"]` as the last entry. U6 lines 343–348: `[[7, "a"], [2, "a"], [4, "b"], [5, "c"], [5, "c"]]`. I checked both with a copy of `seqTones`: 13 → purple, both 5s → purple.

**E1-09 · Polish · In Units 1–4 the two Watch pictures have no names on screen, but the Look-here labels name them**
- **Where:** pair sides show no title in U1 (CountingOnAndBack 210–244), U2 (349–391), U3 (AddToTake… 226–241) and U4 (PutTogether… 219–236). Their `label`s ("Count on" / "Count back", "Add To" / "Take From", "Put together" / "Part missing") only show as tab names when there is a 3rd tab. Units 5 and 6 add a `SideTitle`. The Look-here buttons say "Explore: count back", "Explore: an Add To story", "Explore: find a missing part", but nothing at the target uses those words. In Unit 3 the words "Add To" / "Take From" only appear in the last caption.
- **Breaks:** checklist §3 "Picture tags vs. answer words"; english-learners.md (same word in the label and at the target).
- **Rewrite:** add the side's name above each picture, as Units 5–6 do: U1 "Count on" / "Count back"; U2 "Make 10 to add" / "Get to 10 to take away"; U3 "Add To" / "Take From"; U4 "Put together" / "Part missing". The best place is a shared change in `ExploreCarousel` `renderSide` (show `e.label` in the pair). Otherwise add a local `SideTitle` in each render.

## 4. What's working well

- Every new sentence is 10 words or fewer, uses only "yes" grammar for grade 1 (no *if*, no passive voice, no relative clauses), and asks for one action at a time.
- The say lines match the spoken captions word for word in almost every place (U1 "Start at the bigger number: 9", U4 "Put the two parts together", U5 "Start at 8. Count on", U6 "Same! Both sides are 9"), so the key line and the voice teach the same words.
- The colors are right in all 14 say lines I checked with a copy of `seqTones` (green start/first part, orange change/second part, purple end/total, blue third number in Unit 5).
- Take-away wording keeps the order of the operation everywhere ("Start at 11. Count back 5", "Start with the bigger number. Take away the smaller"; traps §3).
- The relabeled Look-heres read well and match what they open: U1 "Explore: don't start at 1" / "Don't go back to 1. Start at a number you have."; U3 "Explore: an Add To story".
- Unit 6 avoids a giveaway on its own: in box mode, "Now you try" waits for "Tap Find it." instead of playing the answer.
- Unit 5 is a good model for the voice: a picture with no step captions gets a `StepSay speak=…`, and row 2 waits until row 1's voice is done.

## 5. Out of my lane (learning)

- Unit 3: the "What is missing?" carousel, which is a watch-type picture, now sits under the "Now you try." heading. A student may expect controls there.
- Unit 5: tapping row 2's Play first also opens the Check (already noted in the build notes).
- Unit 2: "Now you try" Making ten (`KeepBreakFrames`, line 520) is not inside `now.p.rootRef`'s `SpeakSteps`. Fixing E1-01 needs that wrapper.

## 6. Guideline gaps

- **checklist.md §3, Voice row**, add (source: MG2 Watch, 2026-12-03; K–5 animated labs): "Every Explore picture that plays must say something when it plays. An example's on-screen `say` line is not spoken; a player with no step captions needs a `StepSay speak=…` line, or the first example heard is silent."
- **checklist.md §3, Giveaways row**, add (source: MG2 Watch, 2026-12-03; K–2): "A Look-here example may count *through* its question's answer only if the user approved it; list such numbers in the plan."

## 7. What I could not check

- Real iPad speech (Safari voices), and how long the silent left turn in Unit 2 really lasts.
- Whether the `say` line is also spoken somewhere I didn't find, such as an auto-read in a Look-here. I read ExploreCarousel.tsx and ReadAloud.tsx and found no auto-read for it.
- Screens at narrow widths (the build notes say TwoSides, FrogStory and CountOnBackPlayer may wrap at about 300 px). That is layout, not English.
- Practice, Tests, the Module Test and the Check question text (out of scope for this round).
