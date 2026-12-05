# MG5 Place Value to 1000: summary (2026-12-03)

Second MG5 lab through the workflow. Pass: look → mockup (Mr. Lee approved, all recommendations
accepted, 2026-12-03) → build → 3 review rounds + a small round-3 fix pass. Built and reviewed while
Mr. Lee was away; decisions made for him are marked **[away]** in the merged files and listed below.
**Nothing committed. Not run in the live app (login-gated) or on an iPad.**

## What was built (round 0)
- Shell: number pad + plain feedback, normal button sizes (no `lab-early`), Watch first
  (`MG5PV:` key, separate from Even/Odd), Try one like it, CFU gate with stays-open latch.
- Colors: hundreds **green** (lab-local 4th tone), tens blue, ones orange, violet only for pieces
  that move/bundle; words and digits match (not in Tests).
- Explore, every unit: two moving pictures side by side + tabs, spoken captions, Look here targets,
  old controls as "Now you try".
  - U1: Build 342 (100, 200, 300 …; "A big square is 10 tens."; "The 4 is worth 40.") | Build 304
    ("No tens. Write 0." + dashed spot); 10 tens make 100.
  - U2: 299 → 300 (ones bundle into a ten, tens into a hundred) | 280 → 310 by tens; By hundreds to
    1000; By fives from 47 on a number line.
  - U3: 253 three ways (blocks → 200 + 50 + 3 → words; "… is expanded form.") | 403 no tens
    (400 + 3, "four hundred three"); 340 no ones.
  - U4: 512 and 498 (hundreds first; "498 has two 9s. It is still less.") | 347 and 372 (look at the
    tens); Which way it points ("The open side faces the greater number." "Greater means bigger.").
- Checks: 16 one-at-a-time (KCheck), 15 with a typed step, help ladder, twins, follow-ups.
  Practice + 3 new buckets from Check ideas; Tests 10 each; Module Test 20 (pass 19). No `<select>`.

## Rounds
| Round | Curriculum | English | Fixed |
|---|---|---|---|
| 1 | 0 B · 3 M · 7 Mi · 6 P (+ polish) | 0 B · 8 M · 13 Mi · 5 P | 41 Fix: 40 fixed, 1 partly (shared voice) |
| 2 | 0 B · 1 M · 6 Mi · 3 P | 0 B · 2 M · 5 Mi · 4 P | 20 Fix: 19 fixed, 1 partly (shared "equals") |
| 3 | 0 B · 0 M · 1 Mi · 3 P | 0 B · 0 M · 3 Mi · 4 P | 10/10 + 1 extra (fixer-checked only, no round 4) |

Main changes from review: place questions use the 2.NBT.1 frame ("340 = 3 hundreds, 4 tens and ☐ ones")
instead of "How many tens are in 340?"; *worth*, *digit*, *greater*, *expanded form* taught in Explore;
the voice never gives an answer away (digit-by-digit "Which words say 7, 0, 6?", silent signs in
"Read it", praise that doesn't say the next answer, "Count by tens. What comes after 190?");
"Is it right?" problems type the deciding number first; no step's answer (even 0) printed earlier;
Look-here lines start at the frame that teaches that step; vocabulary.md written.

Verification (last pass): type check, eslint (0 errors), vite build pass; brute force 10,000 draws per
bucket/Test question incl. a check that no typed answer is printed or spoken before it is asked; grade-2
English script 0% over the limit. Screenshots in `screenshots/` (build, Look-here/Now-you-try, compare + show-it).

## Decisions for Mr. Lee (all easy to undo)
Made while you were away [away]:
1. Place questions reworded in MG5 only. **MG1 still asks "How many tens are in 36?"** (`MG1/PlaceValueTo120Lab/units/TensAndOnes.tsx:61, :117`): your call.
2. "Which words say 706?": the voice reads the number digit by digit ("7, 0, 6") wherever the answer is its words.
3. "Expanded form" named once ("200 + 50 + 3 is expanded form."); questions keep "parts".
4. In "Is it right?" comparing problems the two numbers in the question line are plain (not colored) so the count isn't a color copy.
5. Explore tab names spelled out ("By hundreds to 1000", "By fives from 47") until the shared voice fix; can go back to "100s / 5s" after.
6. "=" in number sentences is read "equals"; sign buttons say "is equal to".
7. Violet also used for help rings and hops (as in MG1).
From the build (round-0-build.md, 11 items), the main ones: green hundreds as a lab-local color; U3 Check 1 uses 168 (not 268); U1 Check 2's follow-up is "What is the 7 worth?"; U4 signs vary (>, <, <, >) + a "Read it" step; 3 new required Practice kinds (digit worth, Is the count right?, Is it right?); U4 Test is mostly sign taps (2 of 10 typed).

## Still open
- Live app + real iPad: voice (digit-by-digit, "zero" in "4, 0, 3" vs the trap "four hundred zero three", "is equal to"), number pad placement at 5 sizes, animation pacing, Look-here jumps.
- Show-it sticks stay in one row (gap after 5) while the still picture wraps them; wrapping would change the approved 512/498 Explore picture.
- **To move to shared after the MG2 review:** mathSpeech digit plurals (1s, 2s, 5s, 9s, 100s); KCheck reads pick choices with the question; KCheck allows 4-digit typing (the "1100" mistake); green hundreds tone into colorWords/controls/lab-base.css; `Blocks3` (hundreds flats) next to `shared/anim/BaseTenBlocks`; `FramePlayer`.
- LAB_STATUS row updated; glossary updated for both MG5 labs.

## Step-by-step Watch (2026-12-04; built and reviewed while Mr. Lee was away)
Files: `step-round-0-build.md`, `step-round-1-*.md`, `step-round-2-*.md`; the step screenshots were deleted 2026-12-04 (Mr. Lee).
- **Built:** Units 3 (Reading & Writing) and 4 (Comparing) Watch on the shared step player (`StepCarousel`): every step stays listed with its written line; each Check step's Look here jumps to the Watch step that teaches it; show-its play only their own steps. Units 1–2 keep the old carousel (Unit 1 counts block by block: 13 steps per example as a list).
- **Rounds:** round 1: 0 Blocker, 4 Major (tabs never played on their own; two show-its showed the next step's answer; "The same. Look at the tens." read the hundreds line) → fixed. Round 2: 0 Blocker, 0 Major → small fixes, stop.
- **Shared change (lead):** the step carousel now plays each extra tab once after the pair, then returns to the pair (as the old carousel did; stops at a tap outside). Also applies to MG5 Extending.
- **Calls made while you were away (easy to undo):**
  1. "Greater means bigger." moved up to the 512/498 hundreds step, so it comes before the voice first says "greater".
  2. Unit 3 step 5 and Key Idea: "Expanded form shows the parts." ("Put the parts together." is Practice's words for the whole number.)
  3. The pair's sign steps also say "The open side faces 512." / "…faces 372.", because most students reach the first sign Check before the "Which way it points" tab plays.
  4. Unit 4 Check 1's show-it stops at "Look at the hundreds first." (no sign); Unit 3 Check 4's 542 show-it is a place chart (no "40").
  5. Work lines that only repeat their caption are silent; lines with new information are read.
- **Open for you:**
  - Units 1–2 on the old carousel → **decided 2026-12-04 (Mr. Lee): move Units 1 and 2 to the step player**, then review rounds (see "Units 1–2 step player" below).
  - On narrow phones the growing step list (and the tab tour switching) moves the Check up and down; fine at iPad 820 px.
  - Not heard on a real iPad voice; caption number colors not confirmed in the live app (the test page lacked the lab colors).
- **Rule proposals (not added; source MG5 Place Value step rounds; proposed scope: grade 2+ step-player labs unless noted):**
  1. A step-player carousel plays its extra tabs once after the pair on the first visit; a tab that teaches a Check idea is never reachable only by a tap or a Look here.
  2. A show-it's written work lines count as printed text for the no-giveaway rule: none may show a later step's answer.
  3. A step's work line belongs to its caption: never attach one place's line to a caption that moves on to the next place.
  4. When a tab teaches an idea a Check asks before the tour reaches it, the first example gets a one-line version of it.
  5. English: a Look-here line and the step it jumps to are read back to back, so they must not repeat or contradict each other; the line names the example and what to look at. (All grades.)
  6. Question: should "only one side plays at a time" (5A) cover the old carousel labs too? Proposed: all animated labs.

## Units 1–2 step player (2026-12-04; Mr. Lee asked for it)
Files: `u12-round-0-build.md`, `u12-round-{1,2}-*.md`; screenshots in `u12-screenshots/` (r2-* newest).
- **Built:** Unit 1 (Build 342: 7 steps, Build 304: 6, 10 tens make 100: 4) and Unit 2 (299 → 300, by 10s to 310, by 100s, by 5s from 47) Watch on `StepCarousel`; each place is one step and its blocks come in one at a time with the count. Every Check step's Look here goes to the step that teaches it. Show-its step by step.
- **Rounds:** round 1: 0 Blocker, 3 Major (big square = 10 tens dropped; hundreds count invited "400" for "How many hundreds?"; Check Q2's Look here showed the trap answer 300) → fixed. Round 2: 0 Blocker, 0 Major → small fixes, stop.
- **Changes to note:** Check Q2 now asks about 758 (was 735); Mia's twin uses 598/599/5100 (was 298/299/2100) so the Look here doesn't show her answer; counts say "Count by 100s: 100, 200, 300." and Look-here lines name pieces ("342 has 3 big squares.").
- **Shared (all step-player labs: PV Units 1–4, MG5 Extending):** Look here shows the step before, then plays forward after its line (only when the step moves pieces); show-its move with their line; silent show-its use 300 ms hold / 1000 ms min per step (**Mr. Lee: "Faster picture"**; picture now ~0.7 s behind the spoken answer on Normal, ~1.5 s on Fast); reduced motion shows blocks at once; the early "Look here!" button scrolls clear of the read-aloud bar (`CfuPointers.tsx`); optional `delay` on block pieces.
- **Open for you (recommend leave):** Mia's 5-big-square show-it is tiny at 375 px (iPad fine); Unit 2 "By fives from 47" tab usually hasn't played before Check Q4 (Look here teaches it); Unit 2 Practice "Show me" still uses the old one-caption picture; not heard on a real iPad voice.
- **Rule proposals:** curriculum `u12-round-{1,2}-curriculum.md` §8 and English checklist lines in `u12-round-2-english.md` (source MG5 Place Value Units 1–2; proposed scope: step-player labs) — not added; picture pages when you want to go through them.

## Rule changes: all ADDED 2026-12-03 (Mr. Lee: "Yes to all"; the no-picture Practice rule stressed as important for self-learning)
Added, merged with the other MG5 lab's list (22 rules), to `math-lab-builder.md` ("Rules from the MG5 Even/Odd and Place Value reviews" + pointers in Practice and Unit Test), `checklist.md` §3, `math-language-traps.md` §1 and §8, `grade-2.md` Math words, `english-learners.md` What helps. Each is tagged with source lab and grade range.

Builder (`math-lab-builder.md`):
1. Ask about one place with the standard's frame ("706 = 7 hundreds, ☐ tens and 6 ones"), never "How many tens are in 706?", in any lab that teaches regrouping. Grades 2–5. [R1]
2. Each Test question's kind (operation, step size, start type) appears in a Practice bucket, not only in Now you try. All grades. [R1]
3. In an "Is this right?" problem the student types the disputed number before judging; nothing earlier prints it. All grades. [R1, R2]
4. When a step asks to match a numeral to its words, nothing spoken before it says that numeral as a number name (digit-by-digit voice). Read-aloud labs, K–2. [R2]
5. A CFU step's Look here starts within ~5 s of the frame that teaches that step, and its line names that step's idea. All labs with pointers. [R2]
6. No step's answer (including 0 or 1, and other places of a frame) is printed or spoken earlier in the same problem; brute force checks every answer. All grades. [R3]
7. A show-it / Show me animation lays pieces out like the still picture it replaces (same chunking by 5). K–5. [R3]
English guidelines:
8. traps §8: a number word split into colored spans needs `data-tts-say` (hyphen pause). All grades. [R1]
9. traps §8: digit plurals (1s, 2s, 5s, 9s, 100s) need a spoken word. All grades. [R1]
10. checklist §3: in read-aloud labs check what the prompt *sounds* like (numerals and signs are spoken as words). Read-aloud labs. [R1]
11. grade-2.md: *digit* is not known in this app (MG1 avoids it); teach it with a picture first. Grade 2. [R1]
12. checklist §3: spoken praise stays above the next step; it must not say the next answer. All grades. [R2]
13. traps §8: brackets are silent; make the bracketed word its own sentence. All grades. [R2]
14. traps §1: "What comes after N?" means N + 1; in skip counts say "Count by 10s. What comes after 200?". K–3. [R2]
15. checklist §3: a finished step's prompt counts as on screen; one one-blank frame per problem. All grades. [R3]
16. traps §8: digit-by-digit voice is for naming the number, not using it; then say "this number". Read-aloud labs. [R3]
17. english-learners.md: a Look here line about a different example names it ("In 342, the 3 is …"). All grades. [R3]
Overlaps with Even/Odd's proposals: the count-by voice (EO 7 = PV 9), giveaways in a later step (EO 14 ≈ PV 6/15), Show me stops at the step / show-it layout (EO 3 ≈ PV 7). Counted once if approved.
