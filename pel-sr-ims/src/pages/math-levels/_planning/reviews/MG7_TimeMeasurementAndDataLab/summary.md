# MG7 Time, Measurement & Data — review summary (2026-12-06)

**Confirmed by Mr. Lee 2026-12-07** (rule page `AllLabs_RuleProposals_2026-12-06/`, card B2): the 17 mockup calls, "OK, keep them all". The review-round calls (B6) are still open on that page.

**Plan:** the mockup was not answered (Mr. Lee was away). Claude made 17 calls, listed in `decisions-2026-12-06.md`. All are A, with two notes:
- Decision 2 means MG6 Fractions was added to the labs this lab needs first.
- Decision 14: the iPad keyboard.

## Rounds
| Round | Found | Fixed | Skipped |
|---|---|---|---|
| 1 | 1 Blocker (at :03/:04 the "just past" answer became 0), 17 Major, 34 Minor, 22 Polish | 47 | 2: C1-23 (no hands-on clock in the Watch), the half tap |
| 2 | 6 Major, 17 Minor, 13 Polish, 3 leftovers | 27 | — |
| 3 (final) | 2 Major, 8 Minor, 6 Polish | 15 | — |

## Main fixes
- Follow-ups no longer copy the claim.
- A new Compare story kind, and the neutral title "A story".
- Sharing counts by groups students know.
- The bottle-on-a-scale unit trap, with the unit hidden on the dial.
- Times and mixed numbers are spoken as one piece.
- Icons have spoken names, and no ⭐ is used as a picture.
- Containers are drawn.
- Amounts are realistic.
- Show-its never open on a later answer.
- The clock tool says "Too far. Tap − 5".

**Shared changes from this lab:**
- Mixed numbers are spoken "2 and 3 fourths".
- `shared/anim/ClockNode.tsx`.
- KCheck gained `time` boxes and the tap-board `scale`.

## Still open
- Replays take 8–16 s at Slow speed.
- Minute taps also move the hour hand.
- The graph and ruler pictures are still lab-local.
- The half tap for half pictures on graphs (later shared idea).
- A pass on a real iPad.

## Files
- `look-2026-12-05.md`, `decisions-2026-12-06.md`
- Round reports: `round-0-build.md`, `round-{1,2,3}-{curriculum,english,merged,fixes}.md`
- `mockup/`
- `screenshots/` (kept)

---

# 2026-12-07: Mr. Lee's fixes, the elapsed-time redesign, rounds 4–8

The lab now has **7 units**: 1 Telling Time to the Minute, 2 **Get to the Hour** (was "How Much Time Passed"), 3 **More Than One Way** (new), 4 How Heavy? How Much Does It Hold?, 5 Word Problems with Mass and Volume (was Unit 4), 6 graphs, 7 line plots. Saved progress carries over (Unit 2 keeps its id; Unit 3 has a new id and starts empty).

## Mr. Lee's direct fixes (rounds 4 and 5, he was at the keyboard)
- **Round 4** (`round-4-fixes.md`):
  - All labs: "Try practice problems" glows and wiggles once the Check is passed, until Practice is opened (38 shells; glossary "Practice button glow").
  - Unit 1 "How many more minutes until N:00?" teaches make 60 ("52 + ☐ = 60", a +8 jump arc to the 12).
  - Look here goes to the matching Watch example (Unit 2 Check q2, Unit 1 q1–q2).
  - "Is Ben right?" asked the rest of the trip and the total (later replaced, see below).
- **Round 5** (`round-5-fixes.md`):
  - New rule, grades 3 and up, **No printed computation**: word and multi-step problems don't print "45 + 50 = ☐"; it shows only in the hint after a miss or Show hint, in Show me and the explain. Applied to Unit 2 and to the old Unit 4 (now Unit 5) take-away and share stories.
  - Unit 2's "Count on from 40 to 60" lines became "40 + ☐ = 60" (make 60).
  - Left for him: Unit 1's make-60 step still prints "53 + ☐ = 60" (rule page B1).

## The elapsed-time mockup (`mockup-elapsed/`, answers in `answers.json`)
| Decision | His pick |
|---|---|
| 1 Which ways students learn | A: all the ways (get to the hour, jump 1 hour, same hour, jump past and come back) |
| 2 Units and Tests | A: a second elapsed-time unit, "More Than One Way" |
| 3 Teach the "look at the minutes first" cue | A |
| 4 Which comparing screens go in | A: Compare ways (do both ways, then pick a way and a true reason) |
| 5 When the hidden equation shows | **not picked**; the build used A (the hint after a 1st miss or Show hint shows "Add the two jumps: 45 + 50") (rule page, lead's calls row M5) |
| 6 Time only, or a rule for other labs | A, with the note "add it to future lab builder/reviewer/mockup"; he also wants a **mockup skill** (to talk about later). The lead added "Compare ways" and "No printed computation" to the builder, the curriculum checker and SKILL Stage 0 step 4b. |
| 7 Number mix | not picked; note "fine as long as the ways come up about evenly". Built at about 20% each. |

## The two-unit redesign (`round-6-build.md`)
- **Get to the Hour:** "Is Ben right?" is gone; in its place "More than an hour" (6:28 → 7:42: jump to the hour 32, the rest 42, the trip 74; the 135 slip gets "1 hour is 60 minutes, not 100"). New Watch tab "More than an hour".
- **More Than One Way:** a Watch pair "Get to the hour" / "Jump past, come back" (7:41 → 8:32) with tabs, then a Compare box (which way did you like, and why). Check: one trip both ways, a like/why pick, Jump 1 hour first, a same-hour trip, Mia's way (Yes/No). Practice kinds: Two ways, Any way, Mia's way, When does it end?. Unit Test of 10 (pass 9), any way accepted. The Module Test is still 30 questions.

## Rounds 6–8
| Round | Found | Fixed | Skipped |
|---|---|---|---|
| 6 | 2 Major (way 1's total on screen while way 2's total was asked; a right Yes/No replay played past the follow-up's answer), 26 Minor, 6 Polish (34 rows with the build's 4 questions) | 34 | — |
| 7 | 1 Major (the "ones went up just a little" reply was false in ~32% of Tens, then ones draws), 7 Minor, 7 Polish | 15 | — |
| 8 (final) | 0 Major; 5 Minor, 10 Polish (15 rows) | 15 | — |

Main fixes: way 1's total hidden until way 2 is answered; one cue wording on every screen ("a little less / a lot less"); Mia's claim is about her moves and is right about half the time; reasons are true "It …" sentences, at most 4; "an easy number" instead of "nice" ("30 ends in 0, so it is easy"); "24 is close to 20" for Tens, then ones; Tests never print another question's time or minutes answer (0% in 30,000+ sittings each); the Compare box waits for both sides, holds its space and shows both pictures; the Watch is held at its tallest height so the Check never moves; Unit 2's "Mia" is now "Noor" and Unit 5's is now "Jada", so "Mia" is only Unit 3's checker.

Shared code (logged in `SHARED_FIXES_LOG.md`): `hideDoneUntil` for Practice steps and Check follow-ups, `StepCarousel onExampleEnd`, the Practice button glow, and the read-aloud icon fix (`shared/tts/tts.css`).

## Lead's calls (not asked; easy to undo; listed on the rule page for OK)
Rounds 6–8 "Lead's call" rows: hide way 1's total (L6-01); the Compare box only after both sides play (L6-02); Two ways half as often in Mixed (L6-03); "{Name} reads for 53 minutes…" instead of "you" (L6-04); Mia's claim wording varies (C6-03); one cue wording (C6-04); Check q3 alternates Tens, then ones / jump past (C6-09); "an easy number" (E6-06); the always-true Tens, then ones reply (E7-01); the Compare placeholder (C7-04); no repeated minutes answers (C7-02); Unit 2 "Noor" (E7-10); the held Watch height (C8-01); both pictures in the Compare box (C8-02); "a little less than 1 hour" said once (C8-04); follow-up answers tracked (C8-05); Unit 5 "Mia" → "Jada" (E8-04); "24 is close to 20" (L8-01). Plus mockup decision 5 (A) and 7 (20% each).

## Rule sorting (Stage 6)
- **Checklist lines added** (not shown one by one): 6 in the curriculum checker ("Review checklist, MG7 Time elapsed-time redesign"), 7 in the English checklist ("Also check … 2026-12-07").
- **Added and noted:** `strands/measurement.md` "Elapsed time: make 60 and more than one way"; builder "Compare ways" gets how it was built here (hidden way 1 total, Compare box timing, half as often in Mixed).
- **Shared fixes logged:** the read-aloud icon fix; two not-done items (Test keys by numbers in the engine; a fixed-height step list in `StepCarousel`).
- **For Mr. Lee:** `_planning/reviews/AllLabs_RuleProposals_2026-12-07/index.html`.

## Still open
- Make 60 in Unit 1: keep "53 + ☐ = 60" in the question, or move it to the hint (rule page B1).
- No printed computation in the other grade-3 labs (B2) and "the box" lines in MG8–MG11 (B3).
- "Watch first" vs "answer the picture" (B4).
- The held Watch leaves up to ~420 px blank under short tabs at 820 px and is too small below iPad width (C1).
- "Get to the hour" trips are always compared with Jump past, sometimes with a big back jump ("Come back 41 minutes.") (C2).
- From before: the 2026-12-06 page's B6 (round 1–3 calls), C5 (slow replays), C8 (half tap); minute taps also move the hour hand; graph and ruler pictures are lab-local.
- A pass in the live app and on a real iPad (voice, the iPad keyboard, timing of the Watch pair).

## Files (2026-12-07)
- `round-4-fixes.md`, `round-5-fixes.md`, `round-6-build.md`, `round-{6,7,8}-{curriculum,english,merged,fixes}.md`, `mockup-elapsed/` (+ `answers.json`)
- `screenshots/` `r4_* r5_* r6_* c6_* c7_* c8_* f6_* f7_* f8_*` (kept)
