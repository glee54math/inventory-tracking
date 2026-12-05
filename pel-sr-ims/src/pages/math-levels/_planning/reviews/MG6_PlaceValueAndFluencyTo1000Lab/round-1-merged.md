# MG6 Place Value & Fluency to 1000: round 1 merged fix list (2026-12-05)

Sources: `round-1-curriculum.md` (C1-xx: 0 Blocker, 4 Major, 8 Minor, 4 Polish) and `round-1-english.md`
(E1-xx: 0 Blocker, 7 Major, 17 Minor, 4 Polish). Mr. Lee is away, so every call below is **Claude's call
(you were away)**. Fix everything listed, using the checkers' suggested text unless a call says otherwise.
Read both reports for the details and file:line.

**Already fixed by the lead (don't redo):** E1-01. `shared/tts/mathSpeech.ts` now reads × as "times" and
÷ as "divided by" in all labs.

## Fix first (Major)

| # | Findings | Fix (lead call where noted) |
|---|---|---|
| M1 | C1-01 Unit 1 Watch: all three examples round up | The first example rounds down (63 → 60). Keep one up and one up-across-a-hundred. Point Check Q1's Look here at the round-down example. |
| M2 | C1-08 Unit 3: "not enough tens → break a hundred" never shown | Replace the "Check by adding" tab with a take-away that breaks a hundred, then adds back (e.g. 524 − 263, then 261 + 263). Point Check Q4 step 2's Look here at it. Add the Key Idea line (method only, no answer). |
| M3 | C1-12 + E1-19 Unit 4: the Watch 5 × 60 = 300 matches Check Q2 6 × 50 = 300 | Change Q2 to 8 × 50 (or 4 × 50) so no Watch number is the answer. Reword `LOOK.zero` so it never states a Check answer. |
| M4 | C1-13 + E1-20 Unit 4: zero-fact answer is a 30/300/3000 pick with the middle always right; Test asks a typed kind never practiced; Test split prints "1 hundreds"/"1 tens" and draws below 10 tens | Make the zero-fact answer **typed** in Check, Practice, Test and Module Test, with miss lines for the 30 and 3000 slips. Test split draws stay at 10 tens or more (same as Practice) and fix the plurals. |
| M5 | E1-02 "?" followed by a word is read "question mark" | Use ☐ for every blank inside a sentence ("Tens: 2 + 4 + 1 = ☐ tens"). |
| M6 | E1-03 16 miss / Look lines say the answer | Rewrite all 16 per the English report: say how to find the answer, not the answer. Show me (2nd miss) may still show it. |
| M7 | E1-04 count grammar at 0 and 1 ("There are 1 ten", "only 0 tens", "Are there 1 or more?") | Use a plural helper everywhere numbers are generated. Copy MG5 Extending round 2's fix into this lab; don't import across labs. |
| M8 | E1-05 midpoint explain says "675 is closer to 680" | "675 is in the middle. In the middle, we round up." |

## Then (Minor)

Fix all of C1-02 to C1-09, C1-14 and E1 Minors, using the checkers' text. Calls:
- **C1-05 boundary bucket (lead call):** drop the two steps whose answers never change. Keep the side and round steps.
- **C1-03:** "In the middle" is sometimes the right Practice answer, at about the same share as on the Test.
- **C1-02:** Practice draws x95–x99 the way the Test does.
- **C1-04:** a wrong tap on "Did the hundreds digit change?" follows the two-button rule (same question stays, ✗ + show-it, answer again). Remove the false hidden caption "changed too: 3 to 3".
- **C1-09:** "check by adding" adds Ana's number back, so the answer isn't already printed.
- **C1-14:** the times-facts table helps on any fact with a 6–9. Check Q3's Look here opens it.
- **"a ten" for 640 (lead call):** say "a tens number" ("640 is a tens number").
- **"closer" / "closest":** use "closer" only.
- **Unit 3 title "Subtracting" vs "take away" in student lines (lead call):** keep the title as is for now. It goes on the rule page as a question, the same open item as in MG5. Don't rename it.
- **"times fact" / "Times, not plus":** say once in the Unit 4 Watch what × means ("5 × 60 means 5 groups of 60") before any line uses "times fact".
- **Tests carry hints (English out-of-lane note):** Tests keep only the shared engine's standard help. Remove any lab-added hint text or picture help on Test questions (rule: Tests have little or no scaffolding).

## Polish
Do the C1 and E1 Polish items only if each is a one-line change. C1-16 (empty space in the Unit 4 Check at 820): fix it if it's simple CSS.

## Rule ideas (lead handles at wrap-up; the fixer doesn't edit rule files)
English R1–R3, curriculum's proposed rule lines.

## Verification the fixer must report
- `npx tsc --noEmit -p tsconfig.app.json` (0 errors), eslint (0 errors), `npx vite build`, `node scripts/english-check.cjs --grade 3`.
- Brute force on every bucket, Test and Module Test:
  - 0 repeated questions per sitting;
  - Yes/No split 40–60%;
  - no pick or typed answer above 40% in any slot;
  - no answer shown before it is asked;
  - "Try one like it" never the same;
  - run every generated line through `speakableText()` and report any left with "question mark" or a raw ×.
- Screenshots `screenshots/r1f-*.png` (keep them): Unit 1 Watch round-down; Unit 3 new break-a-hundred tab end state; Unit 4 Check Q2; a typed zero-fact Practice; a wrong two-button tap after the show-it. Sizes 820×1180, 1180×820, 1366×768.
