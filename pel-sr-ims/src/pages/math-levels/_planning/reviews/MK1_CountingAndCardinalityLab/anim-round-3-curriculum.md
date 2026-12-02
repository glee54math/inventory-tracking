# MK1 Counting and Cardinality: Explore moving pictures, curriculum re-review round 3 (final)

- **Lab:** MK1 Counting and Cardinality (all 4 units). This round covers the round 2 fixes: the new twins on two-button Check questions, the shared `twin.look` option, the new Watch examples ("One fewer" 4 → 3 in Unit 2, "One more" 3 → 4 in Unit 3), the pointer start points, and the Unit 4 "count the extras" wording.
- **Round:** anim round 3 (re-review, final), 2026-12-02
- **Grade band assessed:** K–1 (Kindergarten first-timers, non-readers, iPad, audio-first; captions are spoken)
- **Inputs:** `anim-round-2-merged.md` (Mr. Lee's 2 decisions), `anim-round-2-fixes.md`, my `anim-round-2-curriculum.md`; code in `MK1/CountingAndCardinalityLab/` (units, `diagrams/MovingPictures.tsx`, `diagrams/TenGroups.tsx`), shared `components/KCheck.tsx`, `components/CfuPointers.tsx`, `anim/ExploreCarousel.tsx`, `anim/timing.ts`.
- **Type check:** `npx tsc --noEmit -p tsconfig.app.json` from `pel-sr-ims`: passes (exit 0).
- **Not done:** no browser run, no sound heard. Timings are worked out from the step waits (1 beat = 1 s at the normal read-aloud speed).

## 0. Status of last round's fixes

| ID | Status | Notes |
|---|---|---|
| E2-13 + C2-01 Unit 1 "29, then 30" | Fixed | `CountingOnAndForward.tsx:265` "After 59 comes 60. A new ten!"; `LOOK.newTen` "Look here. 59, then 60. A new ten!" Not a Check answer. |
| E2-14 Unit 4 count the extras (decision 1) | Fixed | Practice `ComparingGroupsAndNumerals.tsx:466`, Test `ComparingGroupsAndNumeralsTest.tsx:109`: "Count the dotted circles. How many?"; wrap-up "Group A has 2 extras."; no − / =. Show me counts the dotted circles along. Answers unchanged. |
| C2-04b twins with look (decision 2) | **Fixed, but caused new problems** | All 5 two-button questions have a twin; no twin answer is a Check answer. But in Unit 2 Q3 the line spoken at the swap names the twin's answer (C3-01); the Unit 4 FEWER twin's pointer plays an example whose answer is the twin's answer, same group and same count (C3-02); the swap lines describe the old picture's sizes with group names that now mean something else (C3-03). |
| C2-02 Unit 1 Q4 pointer | Fixed | `CountingOnAndForward.tsx:130` `look={LOOK.newTen}`. |
| C2-03 Unit 2 look-alike pointers | Fixed | Tells always shown (`:280`); three nested spots; `useLookHereRequest` opens the right pair (`:222–228`). |
| C2-04 one fewer / one more pointers | **Fixed, but caused a new problem** | `OneChangePlayer` plays with no student work first, and the key line comes at about 1.6 s. The Unit 3 "One more" example counts again from 1, while its pointer and the Check's nudge say "the next number" (C3-04). |
| C2-05 Unit 3 Watch first wait | Fixed | "4" first (`HowManyCardinality.tsx:165`): about 17 s. The pointers stay on the "9" example's spots. |
| C2-06 slow pointers | Fixed | Unit 3 move `lookFrom: 22` is "Move them." into the scatter, then "Still 9." after 1.8 s. Unit 4 FEWER `lookFrom: 8` is "Group B has more.", then "Group A has FEWER." after 2.4 s. Both are well under 5 s. |
| C2-07 Unit 4 Q1 Look here | Fixed | "Look here. Line them up. Look for extras." It no longer says "The same". |
| C2-08 Unit 4 9 vs 10 pointer | Fixed | `look={LOOK.numbers}` (`:273`). |
| E2-15 "partner" | Fixed | "No extras." / "They are the same." |
| E2-16 Look-here wording | Fixed | All LOOK lines are statements. Unit 4 lines name the short / long row, not a group letter. |
| E2-17 Just the numbers speech | Fixed | Sign `role="img"` + `aria-label` = spoken words; "Like 5 dots and 3 dots." |
| E2-18 Unit 4 try-it | Fixed | "Pick a new look. Still 5 and 3." |
| E2-19 "−" spoken | Fixed | `data-tts-say="the take-away button"`. |
| E2-20 Unit 4 Practice line-up text | Fixed | |
| E2-21 start ring | Fixed | Ring holds while `i <= stillC` (`MovingPictures.tsx:396`). |
| E2-22, E2-23 | Fixed | |
| E2-24 vocabulary file | Fixed | Spot-checked rows for look-alike, extras, one fewer / one more (English lane). |
| C2-09 violet ten blink | Fixed | `TenGroups` `blinkTone="c"` in CrossTenPlayer. |
| C2-11 dot past the edge | Fixed | `SCATTER_B` `[330, 96]`. |
| C2-12 comment | Fixed | |
| C2-13 | Skipped (as agreed) | |

**Totals:** 23 Fix items: 21 Fixed, 0 Not fixed, 2 Fixed but caused a new problem.

**Shared code (`KCheck.tsx` `PickTwin.look`):** it is opt-in. `activeLook = (onTwin && twin?.look) || look`, so a twin with no `look` uses the question's pointer exactly as before. The miss count is kept per question (key "q"), so changing the target at the swap doesn't reset it: the twin's first wrong tap is still the 2nd miss and brings "Look here". The only users of `twin.look` are in MK1 (Unit 2 Q2). MK2, MK3 and MG2 twins don't set it, so they behave the same as before.

## 1. Verdict

**Ready for students.** There are no Blocker or Major findings. Every round 2 item is in, and the pointers now land on the right example in about 2 seconds. What's left is fine-tuning 3 of the 5 new twins and one line of the new "One more" example. Each fix is a one- or two-line change.

## 2. Top changes (all Minor)

1. **Unit 2 Q3 twin:** the line spoken at the swap ("That is 2.") names the twin's answer (2) (C3-01). Swap the two Unit 2 twins (details below).
2. **Unit 4 FEWER twin:** the pointer plays "3 and 6", which ends "Group A has FEWER." with Group A = 3. That is the twin's own answer, group and count (C3-02).
3. **Swap lines describe the old picture** (C3-03): "Group A has 7. That is more." is spoken while the new picture shows Group A with 3.
4. **Unit 3 "One more" example:** it counts again from 1, while its pointer says "One more is the next number." (C3-04).

## 3. Scorecard (changed parts only)

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Counting On | Strong | Strong | Strong (pointers match task shape) | Strong | Strong (violet ten everywhere) | Strong | OK | OK |
| 2 Writing Numerals | Strong | Strong | OK: Q3 twin's answer is named at the swap | OK | Strong (one fewer moves, X like the Check) | Strong | OK | OK |
| 3 How Many? | Strong | Strong | OK: "One more" example recounts from 1 | Strong | OK (recount instead of next number) | Strong | OK | Strong (about 17 s Watch first) |
| 4 Comparing | Strong (count the extras, K wording) | Strong | OK: FEWER twin's pointer plays its answer; swap lines are stale | OK | Strong | Strong | OK | OK |

## 4. All findings

### Twin check (asked by the caller)

| Question | Original (answer) | 1st wrong tap (position) | Twin (answer, position) | Twin answer a Check answer? | Twin's "Look here" | Gives the twin's answer? |
|---|---|---|---|---|---|---|
| U2 Q2 | 6 dots, 9 / 6 (6) | 9 (left) | 7 dots, 1 / 7 (7, right) | No (5, 6, 5, 9, 8) | 1 & 7 pair, "A 7 has a line across the top." | No. It teaches the tell, not the count. |
| U2 Q3 | 5 dots, 5 / 2 (5) | 2 (right) | 2 dots, 5 / 2 (2, right) | No | 2 & 5 pair (the question's look) | No, but the swap line does (C3-01) |
| U4 FEWER | 7 / 4 (Group B) | Group A (left) | 3 / 8 (Group A, left) | No (same, 4, B, 9, 9, 10, B) | "3 and 6" from "Group B has more." | **Yes**: "Group A has FEWER.", Group A = 3 (C3-02) |
| U4 bigger | 6 / 9 (9) | 6 (left) | 8 / 5 (8, left) | No | Just the numbers, "5 > 3" | No. 5 looks big there, and 5 is the twin's wrong answer. |
| U4 9 vs 10 | 9 / 10 (Group B) | Group A (left) | 7 / 6 (Group A, left) | No | Just the numbers | No (digits only, no group names) |

In 4 of the 5 twins, the right answer is on the **same button** as the first wrong tap. That is good. A child who just tries the other button misses the twin, so they get "Look here" instead of a free pass. U2 Q2 is the exception: the answer moves to the other button. That is harmless, because the labels change too.

### Unit 2: Writing and Matching Numerals

**C3-01 · Minor · Layer 7 — the Unit 2 Q3 twin's answer is spoken just before it is asked**
- *Who it hurts:* the guesser, and the first-timer who mixes up 2 and 5.
- *Evidence:* `WritingAndMatchingNumerals.tsx:107` and `:111–120`.
  - The only wrong tap on Q3 is "2". In twin mode, that tap swaps in the twin, and the shared PickCheck then speaks `why["2"]` = "That is 2. A 5 has a flat line on top." (`KCheck.tsx`, feedback after the swap).
  - The twin then asks for 2 dots, with the same buttons in the same order (5 / 2).
  - So the child has just been told "that button is 2" and is asked for 2. The twin no longer checks whether they can tell 2 from 5.
- *Fix:* swap the two Unit 2 twins. Each keeps the position rule above, and neither twin's answer is named by the line before it.
  - **Q2 (6 or 9; wrong tap is 9, left):** twin = 2 dots, buttons `["2", "5"]`, answer 2 (left, the same spot as the wrong tap), `why: { "5": "That is 5. A 5 has a flat line on top." }`, `look: LOOK.lookAlike25`. The swap line "That is 9. …" doesn't name 2.
  - **Q3 (5 or 2; wrong tap is 2, right):** twin = 7 dots, buttons `["1", "7"]`, answer 7 (right, the same spot), `why: { "1": "That is 1. A 7 has a line across the top." }`, `look: LOOK.lookAlike17`. The swap line "That is 2. …" doesn't name 7.

**C3-05 · Polish · Layer 3 — Q2's twin answer (7) is the try-it's starting number and the first Watch example**
- *Evidence:* the try-it starts at `useState(7)` and shows "7 counters. We write 7." in a line (`:216`, `:258`). The first Watch example is "7" (`:187`). The Q2 twin is 7 dots in a line.
- This falls under the user-approved exception: the shared number makes the try-it work on first load, and no "Look here" line presents 7 as the answer. If C3-01 is fixed by swapping the twins, the 7-dot twin moves to Q3 and this stays the same.
- *Fix:* none needed. The only other 1-or-7 count would be 1 dot, which is too easy, and 8 is a Check answer.

**C3-06 · Polish · Layer 3 — the 6 & 9 pointer can't appear any more**
- *Evidence:* with a twin, the first wrong tap swaps the question, so the 2nd miss always happens on the twin. Q2's own `look={LOOK.lookAlike69}` is replaced by `twin.look` (1 & 7) before any pointer shows. The 6 / 9 tell is still spoken once at the swap ("A 6 has its circle at the bottom."), and it is always on screen under the 6 & 9 pair in Explore.
- *Fix:* none needed. A child who confuses 6 and 9 is still taught the tell. A code comment would stop a later reviewer from thinking the 6 & 9 spot is tested.

### Unit 3: How Many?

**C3-04 · Minor · Layer 5 — the "One more" example counts again from 1, while its pointer says "the next number"**
- *Who it hurts:* the behind 2nd grader who still counts all. The Check's Q6 nudge says "Say 7. Then say the next number." The pointer says "Look here. One more is the next number." The example it opens (`HowManyCardinality.tsx:186–192`, `OneChangePlayer` `change="more"`) plays "3 dots." → "One more comes." → "Count again: 1, 2, 3, 4." → "4 in all." That models counting all over again, not "the next number".
- *Why only Minor:* for K, counting all again is a correct way to find the total, and the example still ends on 4, the number after 3. The builder rule ("a picture that re-counts from 1 when the unit teaches an efficient strategy" is Major) is aimed at the unit's main strategy. Here the idea being checked is K.CC.4c, "each next number name is one more", so the mismatch matters, but it doesn't strand anyone. The Check's show-it ("7, and one more makes 8") rescues them.
- *Fix (in `MovingPictures.tsx` OneChangePlayer, "more" only):* after "One more comes.", don't count from 1. Show the 3 start dots labeled 1–3 at once, say "3.", then put "4" on the new orange dot and say "4.", then end with "4 in all. One more is the next number." That's about 4 steps, and it still finishes in under 10 s. Keep "Count again" for "fewer" (Unit 2), which matches that question's nudge "Count the ones left."

### Unit 4: Comparing Groups and Numerals

**C3-02 · Minor · Layer 3 — the FEWER twin's "Look here" plays the twin's answer**
- *Who it hurts:* the guesser who copies what they hear.
- *Evidence:*
  - Twin (`ComparingGroupsAndNumerals.tsx:186–195`): Group A = 3, Group B = 8, "Which group has FEWER?", answer Group A. It has no `look`, so it uses `LOOK.fewer`.
  - That pointer opens the "3 and 6" example at step 8 (`:327`). About 2.4 s later it says "Group A has FEWER." with Group A drawn as 3 dots.
  - The answer label, the group and its count all match the twin. Before the twin existed, this example's answer (Group A) was the *wrong* button for the question (Group B), so copying didn't work. Now it does.
- *Fix:* make the twin's FEWER group Group B, and leave Group A unchanged as the wrong tap. Twin = Group A 8, Group B 3, answer Group B. Show `showText` "Look. Group B runs out first." and `why: { "Group A": "Group A has 8. That is more. Find the group with fewer." }`.
  - Trade-off: the answer is then on the other button from the wrong tap, so a child who just tries the other button passes. That is still a fair 50/50 on a new picture. If Mr. Lee prefers to keep "same button", the other option is a twin with `look: LOOK.groups` (the try-it, which says only "Group A has 5. Group B has 3. Group A has more." for 5 and 3, and doesn't name FEWER).

**C3-03 · Minor · Layer 2 — the line spoken at the swap describes the old picture, using group names that now mean different sizes**
- *Who it hurts:* the first-timer who listens.
- *Evidence:* the swap replaces the picture, then speaks the old question's `why`, then the twin's question.
  - **FEWER:** "Group A has 7. That is more. Find the group with fewer." The child now sees Group A with 3, the fewer group. Hearing "Group A … is more" pushes them to Group B, the twin's wrong answer.
  - **9 vs 10:** "Group A has 9. Group B has 10. Count on from 9." The child now sees 7 and 6. "Group B has 10" is false for the picture on screen.
  - **U2 Q2:** "That is 9. A 6 has its circle at the bottom." The buttons are now 1 and 7. This one does less harm, because the tell is general.
- In twin mode, the question's own `why` is only ever heard at the swap, so it can be reworded without changing anything else.
- *Fix:* make those `why` lines true for any picture, with no counts or group sizes:
  - FEWER: "That group has more. Here is a new one."
  - 9 vs 10: "They are close. Count each group. Here is a new one."
  - U2 Q2 can stay as it is (after the C3-01 swap, its line names 9 and 6, neither of which is on the twin).

  Wording is the English checker's call.

**C3-07 · Polish · Layer 4 — the Practice "Count the dotted circles" hint repeats the question**
- *Evidence:* `ComparingGroupsAndNumerals.tsx:466–467`: the prompt and the hint are both "Count the dotted circles." A child who missed once hears the question again, with nothing new to do.
- *Fix:* the hint tells the child where to start: "Start at the first dotted circle. Count to the end of the row." Or ring the dotted circles on a wrong try. Show me already counts them along.

### Pointer timings (asked by the caller)

| Pointer | Starts at | Key line | Time to key line |
|---|---|---|---|
| U1 new ten | "Start at 57" | "60! A new ten." | about 3 s |
| U2 one fewer | `OneChangePlayer` start | "One goes away." | about 1.6 s |
| U2 look-alikes | the pair opens on the spot, tell already shown | (still) | 0 s |
| U3 move | step 22 "Move them." (line → scatter) | "Still 9." | about 1.8 s |
| U3 circle | step 12 "Count again. 1." | "Stop where you started." | about 5.4 s (9 × 0.6), at the guide |
| U3 one more | `OneChangePlayer` start | "One more comes." | about 1.6 s |
| U4 more | step 6 "Look at the extras." | "Group A has more." | about 4 s |
| U4 FEWER | step 8 "Group B has more." | "Group A has FEWER." | about 2.4 s |
| U4 same | step 3 | "They are the same." | about 4.4 s |

All are within about 5 s. The step jump from "before" to `startAt` animates straight into the start layout. For example, the Unit 3 move slides from the line into the scatter, which matches the Check's scattered picture.

### New Watch examples vs Check answers (asked by the caller)

- **Unit 2 "One fewer" 4 → 3:** the Check's answers are 5, 6, 5, 9, 8, and the twins' answers are 7 and 2. Neither 4 nor 3 is among them. The faded dot with an X matches the Check's Q5 picture.
- **Unit 3 "One more" 3 → 4:** the Check's answers are 5, 6, 6, 8, 7, 8. Neither 3 nor 4 is among them. (4 is also the first Watch example. That's fine.)

## 5. Persona walkthrough highlights

- **Guesser, Unit 2 Q3:** taps 2 and hears "That is 2. …". The new question has 2 dots and the same two buttons. The child taps 2 again and is done, without ever looking at the flat line on top (C3-01).
- **Guesser, Unit 4 FEWER:** taps Group A, then Group B on the twin. "Look here!" plays "… Group A has FEWER." They tap Group A and pass by copying (C3-02).
- **First-timer, Unit 4 FEWER:** hears "Group A has 7. That is more." while looking at a Group A of 3 dots, and taps Group B (C3-03). "Look here" and the show-it ("Group A runs out first") still rescue them.

## 6. What's working well

- Most twins put the right answer on the same button as the first wrong tap, so trying the other button is no longer a free pass. "Look here" now really comes after the 2nd miss on a two-button question.
- The shared `twin.look` is a small, safe change. The miss count carries across the swap, and no other lab is affected.
- Every pointer now reaches its key line in about 2–5 s, and the look-alike pointer opens the right pair with its tell already on screen.
- The new "One fewer" example uses the same X-and-fade as the Check's picture. Unit 4's "count the dotted circles" keeps the question but says it the K way, with a count-along Show me.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`)

1. *CFU twins (K–2; source: MK1 anim round 3, Unit 2 Q3 and Unit 4 FEWER):* "A twin's answer must not be named by the line spoken at the swap (the first question's `why`), and must not be the answer said by its own 'Look here' example. Where possible, put the twin's answer on the same button the child just tapped wrong."
2. *CFU twins (K–2; source: MK1 anim round 3, Unit 4):* "In twin mode, the first question's `why` is heard only at the swap, over the twin's picture. Write it so it stays true for the new picture (no counts or group sizes)."
3. *One more (K–1; source: MK1 anim round 3, Unit 3):* "A 'one more' model says the start number, then the next number on the new item. It does not count all again from 1."

## 8. What I could not check

- How the swap line and the twin's question sound one after the other with real speech. The order comes from the code.
- The look of the nested look-alike spots and where the arrow lands on an iPad.
- Real students.
