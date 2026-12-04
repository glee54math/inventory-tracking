# While Mr. Lee was away (2026-12-03): MG5 Even/Odd & Arrays and Place Value to 1000

Nothing is committed. Type check, eslint and `vite build` pass after every step. Neither lab has
been seen in the live app (login-gated) or heard on an iPad. No MG2 files and no shared files were
changed (your MG2 review was running); shared changes are queued below.

## Done
| Lab | What | Reviews | Summary |
|---|---|---|---|
| MG5 Even/Odd & Arrays | Moving Explore pictures (side by side), one-at-a-time Checks with Look here, grade-2 shell, Make a pair, Practice/Tests/Module Test rebuilt, no dropdowns | 3 rounds + small fix pass (last round: no Blocker/Major) | `MG5_EvenOddAndArraysLab/summary.md` |
| MG5 Place Value to 1000 | Same, with hundreds flats and bundling (299 → 300), "No tens" spot, sign wording | 3 rounds + small fix pass (last round: no Blocker/Major) | `MG5_PlaceValueTo1000Lab/summary.md` |

LAB_STATUS rows and the glossary (10 entries) are updated.

## Decisions (OK'd by Mr. Lee 2026-12-03 on return; details in each summary)
**Even/Odd**
1. "Make a pair" button in Unit 1 Now you try; Practice counters in lined-up rows or rows of 5.
2. Unit 3 Check 3 uses 2 rows of 5 vs 5 rows of 2 (Explore Turn it keeps 3 rows of 4 vs 4 rows of 3); asks both totals, then "Same total?" and "Are they the same picture?".
3. Story name "Lee" kept ("Is Lee right?"); say if you want "Leo".
4. One Test question dropped in Unit 3 Test and Module Test to keep 10 / 20.
**Place Value**
5. Place questions use "340 = 3 hundreds, 4 tens and ☐ ones." (not "How many tens are in 340?") in MG5. **MG1 still uses the old wording** (`TensAndOnes.tsx:61, :117`).
6. The voice reads digits one at a time ("Which words say 7, 0, 6?") where the answer is number words.
7. "Expanded form" named once; questions say "parts".
8. Explore tab names spelled out ("By fives from 47") until the shared voice fix.
9. "=" read "equals" in number sentences; sign buttons say "is equal to".
**Both:** builder choices beyond the mockup (11 each) are listed in each `round-0-build.md`.

## Rule proposals
Even/Odd 16, Place Value 17 (3 overlap). Lists at the end of each summary, each tagged with its round and grade scope. None added yet.

## Queued shared changes: done 2026-12-03 after the MG2 review
All done (type check + vite build pass; LAB_STATUS log row and glossary updated). Kept: the labs'
own spoken overrides (`Ns`, `BySkip`, spelled-out tab names) still work and say the same thing.
Even/Odd U3 Check 3's two Yes / No steps now have twins (C1-06). Not moved: Even/Odd `Frames.tsx`
(arrays; move when MG6/MG7 want them) and a lettered picture-choice wrapper (no second lab needs it yet).
Original list:
- `mathSpeech.ts`: digit plurals 1s–9s and 100s → "ones … nines", "hundreds".
- `KCheck.tsx`: read pick choices with the question; twins on Yes/No follow-up steps; allow 4-digit typing.
- Number pad on the engine's ratio step.
- Move to `shared/anim` / `colorWords`: green hundreds tone, hundreds flats (`Blocks3`), `FramePlayer`, Even/Odd `Frames.tsx`, lettered picture choices.

## Next
- Your look at both labs (screenshots in each review folder's `screenshots/`), then a real iPad.
- Next MG5 lab in the approved order: Extending Add & Subtract (needs Place Value's hundreds pictures and MG2's finished strategies).
- Commit when you say so.
