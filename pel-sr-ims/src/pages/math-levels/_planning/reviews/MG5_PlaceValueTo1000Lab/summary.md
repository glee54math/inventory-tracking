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
