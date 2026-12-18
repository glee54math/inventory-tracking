# MG8 Factors, Multiples & Patterns: round 5 merged fix list (2026-12-17)

Sources: `round-5-curriculum.md` (0 Blocker, 6 Major, 5 Minor, 1 Polish) and `round-5-english.md`
(1 Blocker, 4 Major, 6 Minor, 6 Polish). Mr. Lee was away; calls marked **[lead call]** are easy to undo.

**Settled by Mr. Lee (not open):** the stop redesign in `stop-redesign-2026-12-17.md`, and its Unit 3
follow-up: the prime board starts at Try 1, uses "I found them all ✋", a prime may be called any time
after Try 1 ("I want to incentivize students recognizing prime whenever possible"), a composite ends
on its first factor. Mr. Lee also said (2026-12-17, screenshot of the Yes/No + "Which number do you
stop at?" draw): "This question is based on the old strategy that I've changed."

## Unit 3 redesign direction (for C5-01..05 + E5-05) [lead call, from Mr. Lee's board decisions]

Every prime check in Unit 3 (Explore, Check, Practice, Unit 3 Test, Module Test) uses the board's
method: start at Try 1 (1 × n), try 1, 2, 3 in order, the other number each time; a factor besides 1
and n means composite; the stop is checked the way Unit 2 checks it, never by typing "the stop number".
- `listLines` prime mode (`lib/fmLogic.ts:93`) starts at 1 (and must not end on the 1 × n line); every
  index into `at.lines` that assumed Try 2 is first moves by one (e.g. `PrimeComposite.tsx:368`
  `d - 2` → `d - 1`). `primeStopAt` keeps its value.
- "Which number do you stop at? ☐" is removed everywhere (Practice `PrimeComposite.tsx:300–316, 335–338`;
  Unit 3 Test `pcQ`/`benQ` `PrimeCompositeTest.tsx:59–83, 121`; Module Test slots `ModuleTest.tsx:35, 36, 41`).
  After a prime Yes it becomes: a typed "n ÷ t = ☐ R ☐" for the stop line t, then the Unit 2 stop
  question ("Does Ben need to try t+1?" / "Does Maya need to try t?" Yes/No + "Why?", the same
  reasons and the same rule that a wrong reason is never a true statement, see E5-01). A "No" version
  always asks about the try right after the stop line; a "Yes" version asks about a try before it.
  Tests use the same pair (Yes/No + followUp "Why?"), like Unit 2's `stopQ`. Keep look-prime traps
  (49, 77, 91) in the pools.
- Explore Watch (51, 37), Key Idea (`:492`), Look-here lines (`:37–38`), list pictures
  (`fmScenes.tsx:446, 529–571`): start at Try 1, use the board's words, drop "No factor before the
  stop". Add one Watch frame: "If you already know a number is prime, you can tap I found them all
  after Try 1." (wording per the English checker's rules).

## Fix list

| ID(s) | Sev | Where | Problem | Decision | Agreed change |
|---|---|---|---|---|---|
| E5-01 | Blocker | `listBoard.tsx:839` stopReasons r3; `FactorPairs.tsx:375` | Wrong reason "Maya already has N pairs. That is enough." is TRUE in all 4 No versions; Tests mark a true statement wrong | Fix | Reason 3 → "The other number would be {next} too." (false in all 8 versions; verify by script). Practice reply → "…The other number is q, not t." |
| C5-01 + E5-05 | Major | `PrimeComposite.tsx:300–316, 335–338` | Practice Yes/No draws ask the old "try 2, 3, 4 … which number do you stop at?" | Fix | Per the redesign direction above |
| C5-02 + E5-05 | Major | `PrimeCompositeTest.tsx:59–83, 121`; `ModuleTest.tsx:35, 36, 41` | Tests ask the old stop-number follow-up | Fix | Per the redesign direction; same shape as Unit 2 `stopQ`; re-run no-repeat and Yes/No-spread brute force |
| C5-03 + E5-05 | Major | Explore 51/37, Key Idea `:492`, Look here `:37–38`, `fmScenes.tsx:446, 529–571`, `fmLogic.ts:93` | Explore teaches start at 2 and "No factor before the stop" | Fix | Start at Try 1, board's words, + the "you can tap ✋ after Try 1 if you know it is prime" frame |
| C5-04 + E5-05 | Major | Check Q2 (29) `PrimeComposite.tsx:127, 166–219` | Starts at 2; "At 6 we stop"; "Is 4 a number we already tried?" | Fix | Picture from Try 1; ask "Does Ben need to try 6?" (No) then "Why?" with the Unit 2 reasons; keep its Look here + help ladder |
| C5-08 | Major | `listBoard.tsx:266, 504` | Past-stop note and ✋ glow appear one line late (`> stop` should be `>= stop`); 80 never shows the note; 31's end explains with an un-noted line | Fix | Use `>= stop` (check the pairs case: the stop line that is a factor is the turned pair and ends itself; a square's middle pair still ends right) |
| E5-02 | Major | `fmScenes.tsx:462–474, 542` | Last list line says its reason twice (text + note) on screen and in voice | Fix | Keep the reason once (in the note), the line shows only the math |
| E5-03 + E5-06 | Major | `PrimeComposite.tsx:327` + listBoard prime hint | Unit 3 prompt says "When you have every pair", which never happens on a composite; "tap I found them all" heard as a sentence | Fix | Prompt: "Tap check ✓ or cross ✗ on each line. On a check ✓ line, type the other number. Is 1 × {n} the only pair? When you are sure, tap the hand button: I found them all." Hint per the English report |
| E5-04 | Major | `listBoard.tsx:211, 688` | Test boards show an extra empty box with no word that it may stay blank | Fix | On Tests show "Leave extra boxes blank." from the start (no glow, says nothing about the count) |
| C5-07 | Major | prime board | ✋ after Try 1 gives a clean solve on primes; the kind question then reads off the board | **Skip** | Mr. Lee chose this on purpose 2026-12-17 ("incentivize students recognizing prime whenever possible"). Noted in summary for him. The new Yes/No + stop-question draws still make students reason about the stop |
| E5-06 | Minor | 5 places | "tap I found them all" heard as a sentence | Fix | "tap the hand button: I found them all" everywhere |
| E5-07 | Minor | Unit 2 Check Q2, Unit 2 Practice prompt | First board never says to tap ✓/✗ or type the other number | Fix | Add "Tap check ✓ or cross ✗ on each line. On a check ✓ line, type the other number." |
| E5-08 | Minor | count step | "97 has ☐ factor pairs." when the answer is 1 | Fix | Grammar wins next to blanks (one-line-sentences rule): "☐ factor pair" when 1 |
| E5-09 | Minor | All-factors Show me | "going down / going up" for page directions | Fix | Wording per the English report, no up/down |
| E5-10 | Minor | stop question story | "Maya listed…" sounds finished; never says what she tried | Fix | Say what she tried, e.g. "Maya is finding the factor pairs of 60. She tried 1 to 7." (English report wording) |
| E5-11 | Minor | `vocabulary.md` | Old "…Stop." lines; missing "turned around", "try" (noun) | Fix | Update, also `plan.md:20, 43, 49, 63`, `vocabulary.md:56, 94` (C5 list) |
| C5-05 | Minor | "Is Ben right?" `PrimeComposite.tsx:352–392` | List from 2; "No factor before the stop" | Fix | With the list change; `d - 2` → `d - 1` |
| C5-09 | Minor | Unit 2 Maya Practice draws | No typed step | Fix | Add typed "n ÷ t = ☐ R ☐" before the Yes/No (CFU fill-in rule) |
| C5-10 | Minor | composite follow-up "n = f × ☐" | No tailored wrong lines | Fix | diagnose: product too big/small, "f × v = …" |
| C5-11 | Minor | Yes/No picture caption | Cut off at 1180×820 | Fix | Wrap the caption |
| C5-12 | Minor | Unit 2 Check (40) | Never asks the Maya kind that Practice and the Test ask | Fix [lead call] | Add one Maya question (Yes/No then Why) to the Unit 2 Check, one at a time, Look here to the Watch's stop frame |
| C5-06 | Polish | Sort / Check Q3 hints | "try 2, 3" / "try 3, 4, 5" | Fix | Match the board (start at 1 where it lists tries) |
| E5 Polish | Polish | various | "a bigger try" (try as noun); colons as "because"; "No factor before this."; "Keep going: try 2." under the open Try 2 line; Unit 4 "Every ten is pairs."; "the odd, even pattern" | Fix | Per the English report |

## Proposed rule / guideline changes (wait for Stage 6)
- Curriculum report: 3 builder rule proposals (see `round-5-curriculum.md`).
- English report: 3 `checklist.md` additions (see `round-5-english.md`).
