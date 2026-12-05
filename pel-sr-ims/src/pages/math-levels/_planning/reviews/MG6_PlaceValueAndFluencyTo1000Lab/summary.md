# MG6 Place Value & Fluency to 1000: summary (2026-12-05)

This was the first grade-3 lab through the full workflow. It was built in the same sitting as MG6 Fractions Foundations and MG6 Area & Perimeter.
- **The steps:** look, mockup, build, then 2 review rounds. The rounds stopped after round 2 because it found no Blocker or Major.
- **Who decided:** Mr. Lee was away for the whole sitting (6+ hours). Every decision below is **Claude's call (you were away)** and is easy to undo. The questions for him are on `_planning/reviews/AllLabs_RuleProposals_2026-12-05/`.
- **Not tested yet:** the live app (it needs a login) and a real iPad. Neither has been tried, including the voice, touch, and fast taps in the new Unit 3 tab.
- **Screenshots are kept:** 57 files in `screenshots/`. They are `b0-` (build), `r1f-` (round 1 fixer), `r2c-` (round 2 checker) and `r2f-` (round 2 fixer). They are not committed to git.

## What was built (`round-0-build.md`)

**Shell:**
- Copied from MG5 Extending.
- Read-aloud is on, with **no** EarlyLearnerProvider, so typed boxes use the iPad number keyboard.
- Watch first, a right Check answer replays its picture (PlayShowOnRight), "Try one like it", and the help ladder.
- The colors are MG5's hundreds / tens / ones (shared `placeWords.tsx`).
- Unit ids are kept, so saved stars stay.

**Pictures:** number lines with every tick labeled, place mats with a written column that grows beside them, and groups of tens that become a flat. All are step-player frames.

**Units:**
1. **Rounding to the Nearest Ten (3.NBT.1).** The Watch starts with a round-down (63 → 60).
2. **Rounding to the Nearest Hundred (3.NBT.1).** Half of the Practice draws start with words only (the Tests have no number line).
3. **Adding and Subtracting Within 1000 (3.NBT.2).** "Make a new ten / hundred" and "break a ten / a hundred". The Watch tab "Take away and check" breaks a hundred, then adds back.
4. **Multiplying by Tens (3.NBT.3).** "× means groups of". Zero facts are typed. The times-facts table is help in Practice only.

**Tests:** each unit Test has 10 questions and passes at 9. The Module Test has 20 questions and passes at 19. Tests are words only, and no prompt repeats within a sitting.

## Decisions (`decisions-2026-12-05.md` plus the rounds; all Claude's call)
- **Read-aloud on in an MG6 lab.** This goes against `math-lab-builder.md` ("no read-aloud for MG6+"). It's an **ask** on the rule page.
- **Unit 4 stays in this lab**, before MG7 teaches ×. It's an **ask** on the rule page (the other choice is to move it to the end of MG7).
- **Words:** "make a new ten / break a hundred", never carry / borrow / regroup. Never "multiple". "640 is a tens number" (not "a ten"). "closer" only.
- **Practice:** in the boundary bucket, the two steps whose answer never changed were dropped. Every Practice Yes/No step plays its show-it on a wrong tap.
- **Titles:** the Unit 3 title "Subtracting" was kept, while the student lines say "take away". The lab title "Fluency" was also kept. Both are **ask** items.
- **Lead fix after round 2:** the Unit 4 split hint no longer states the hundreds when it asks for them. It now says "How many hundreds can you make with 36 tens?" (`MultiplyingByMultiplesOfTen.tsx:314`).

## Rounds

| Round | Curriculum | English | Fixed |
|---|---|---|---|
| 1 | 0 B · 4 M · 8 Mi · 4 P | 0 B · 7 M · 17 Mi · 4 P | 41 items, including all 8 merged Majors. Shared: × is read "times" in all labs (lead). |
| 2 | 0 B · 0 M · 4 Mi · 2 P | 0 B · 0 M · 10 Mi · 7 P | All 20 Fix items. Shared engine items were left for Mr. Lee. |

**Main changes from review:**
- **No giveaways:** Look-here lines and miss lines say how to find the answer, not the answer itself (16 lines rewritten). The Watch numbers (5 × 60 = 300) differ from the Check numbers (8 × 50).
- **Round-down example:** rounding no longer looks like "always go up". The first Watch example rounds down, and Check Q4 points at the round-up example.
- **Break a hundred:** "not enough tens" is shown in the Watch before it is asked.
- **Typed zero facts:** they used to be a 30 / 300 / 3000 pick where the middle answer was always right.
- **Voice:** no "question mark" (blanks are ☐), and × is read "times". There are no "1 tens" or "0 tens" slips, and the miss line names the place that is actually short.

**Verification** (from `round-2-fixes.md`):
- tsc 0 errors in the lab, eslint 0 errors, vite build passes.
- English script: 0 sentences over 15 words.
- Brute force: about 50,000 Practice draws and 1,000 sittings of each Test. Tests had 0 repeats, Yes/No answers were 48–53% Yes, and the voice never says "question mark" or a raw ×.

## Shared changes made in this sitting because of this lab

| Shared file | What | Who else is affected |
|---|---|---|
| `shared/components/placeWords.tsx` (new) | Place-colored words and digits, copied from MG5 Extending. | Only this lab for now (MG5 is not touched). |
| `shared/tts/mathSpeech.ts` (lead) | × and ÷ are taken out of the word letter range, so the voice says "times" / "divided by". | **All labs.** All 1,431 lines with × or ÷ changed from the raw sign to the word, and none is still raw. |

## Open for Mr. Lee
- The ask items above: read-aloud in MG6+, the place of Unit 4, and the two titles.
- **Shared engine:** a Practice wrong choice shows "Reread each choice and test it against the picture." (`shared/engine/StepProblem.tsx:235`). It also shows when no picture is on screen, and Practice wrong taps for grade 3+ aren't marked red or ✗.
- **Rule idea:** Tests never repeat a question in one sitting, in all labs. Should this go in the shared engine?
- **Not reached:** C1-11, C1-15, C1-16 (empty space under the Unit 4 pictures at 820) and E1-27 (the fixer's reasons are in `round-1-fixes.md`). C2-04: the zero-fact Show me holds for about 19 s at Slow.
