# MG8 Dividing Bigger Numbers: round 1 merged fix list (2026-12-11)

Sources: `round-1-curriculum.md` (0 Blocker, 14 Major, 8 Minor, 1 Polish) + `round-1-english.md` (0 Blocker, 7 Major, 19 Minor, 5 Polish).
Merged: 41 items → Fix 38, Skip 2, Lead's call 6 (inside Fix; Mr. Lee was away, so the lead decided from the saved rules; each is easy to undo and listed in summary.md).

**Lead's calls (L):**
- L1 (C1-02b): Unit 1 Check Q1 becomes 23 apples into 5 bags (4 R 3), so its answers differ from the 14 ÷ 4 Watch.
- L2 (C1-11): Unit 2 Check Q2 becomes 91 ÷ 7 = 13 (9 tens ÷ 7 = 1 ten with 2 tens left over; 21 ones).
- L3 (C1-19): Unit 4 Check Q1 becomes 168 ÷ 7 = 24.
- L4 (C1-17): add a Practice bucket "Does it fit?" (Lee's pick fits about half the time; fits → What is left?; too many → the biggest tens number that fits). Reason: every Check idea and every Test kind must be practiced. Unit 4 gets 4 star kinds.
- L5 (E1-23): "the biggest ten that fits" → "the biggest tens number that fits" (MG6 grade-3 rule "a ten is one stick"); 8A's behavior is unchanged: "That works. Next time, try the biggest tens number that fits."
- L6 (E1-08 vs Mr. Lee 4B): R form is used in bare equations; story answers stay in words with their nouns ("☐ bags filled. ☐ apples left over."), because a story's remainder is a count of things.

| ID(s) | Sev | Where | Problem | Decision | Agreed change |
|---|---|---|---|---|---|
| C1-03 | Major | `ddKit.tsx:90, :329` | "4 × 7 = 28 fits too" gives the answer when one short (Units 1, 5) | Fix | Name the move: "There is room for another group of 4. Try a bigger fact." Full fact only in Show me. Same for the bracket top digit. |
| C1-09 | Major | `ShareTensOnes.tsx:94, :133`; `ShareBigger.tsx:117-122`; `ShortWay.tsx:93` | Wrong-tap lines, praise and replay pictures say the follow-up's number | Fix | Lines give only the reason ("Check with ×: 4 groups of 24, plus 1. Do you get back to 97?"; "Sam did not break the tens left over into ones."; "Right! Ben's answer is too small."). Pictures stop on the frame before the asked number. Check all claim Checks/Practice the same way. |
| C1-02 | Major | `LeftOver.tsx:25, :30`; Check Q1 | Look-here lines say "2 are left", "7 in each group, 5 left over"; Q1 has the same answers as the Watch | Fix + L1 | (a) Number-free Look-here lines: "Look here. What is left is not enough for every bag." / "Look here. The fact tells how many in each group." (b) L1. |
| C1-01 + E1-12 | Major | `LeftOver.tsx:114` | "What do we call the 2 left over?" picture prints "the remainder" (and is the stickers problem) | Fix | Ask over the Q1 apples picture at its left-over frame (no label); show the "the remainder" label only in show-it/done. |
| C1-05 + E1-05 + E1-10 | Major | `LeftOver.tsx:361-374`; `ddScenes.tsx:106-107`; `LeftOverTest.tsx:30-32` | Find the start: Practice prints the method and the picture prints the answer; Test asks it bare; passive "was shared" | Fix | In hideTotal mode the picture writes "☐ ÷ 5 = 2 with 3 left over" and "5 × 2 + 3 = ☐" until answered. About half the Practice draws ask it as one typed step ("☐ ÷ 4 = 7 R 2. What number goes in the blank?"), the × then + idea in the hint/Show me; the other half keep two steps worded "How many are in the 4 groups? ☐" then "What number goes in the blank? ☐" (no printed sum). Test wording matches. |
| C1-06 + E1-04 | Major | `LeftOver.tsx:297-299`; `ddScenes.tsx:191, 208, 212` | "How many groups" stories use sharing captions ("7 in each group"); never shown in a Watch | Fix | `jumpsFrames` "groups" caption set with the story's container ("Each jump is one bag of 6." / "So 7 jumps: 7 bags. 47 − 42 = 5 left." / "5 is less than 6. That is not enough for another bag."). Add a Unit 1 Watch tab "Put 6 in each bag. How many bags?" (tab = a different idea). |
| E1-06 | Major | `LeftOver.tsx:389` (+ any hint) | "less than the number of groups" false in groups stories | Fix | "The remainder is always less than the number you divide by." |
| C1-10 | Major | Units 2, 3, 5 generators + Tests | "1 ten" answer in ~80% of draws; 999 ÷ 9 in 12–13% | Fix | Spread by the answer's first digit / weight divisors by problem count; cap any one problem at ~2%; re-run the brute force (every typed box ≤40% one value). |
| C1-11 | Major | Unit 2 Check Q2 | Copies the Watch's lines | Fix + L2 | 91 ÷ 7 = 13. |
| C1-13 | Major | `ShareBigger.tsx`, `ShareBiggerTest.tsx:22` | Ben's step 2 always 0; "has a 0" decides Yes/No | Fix | Half the wrong claims misplace the 0 (280 for 208) or have a wrong ones digit; replace step 2 with a varying box ("Break the tens: ☐ ones to share" or "Each group gets ☐ ones"); claims right 40–60% per wording. |
| C1-16 | Major | `ddKit.tsx:566, 607`; `ddTest.tsx:101-114` | Box Practice subtracts for the student; Test asks it | Fix | After a right pick ask "What is left? ☐" (typed) before the next pick; drop the number from the praise. Show the Test's line form in about half the box draws. |
| C1-17 | Major | Unit 4 buckets / Test | "Does Lee's pick fit?" tested, never practiced | Fix + L4 | New `fits` bucket. |
| C1-18 | Major | Compare ways; `StepProblem.tsx:681-688` | Way 1's "30 + 9" stays on screen during way 2 | Fix | Prompt "Add the parts on top." with the parts only in the box picture (hidden during way 2). Don't change shared hideDoneUntil unless needed (opt-in only). |
| C1-19 | Major | Unit 4 Check Q1 | Look here shows Q1's exact first pick | Fix + L3 | 168 ÷ 7. |
| C1-21 | Major | Unit 5 Test, Module Test (`BracketBlank`) | Bracket questions have nowhere to write | Fix | Use `BracketBoard` on Tests: names off, plain colors, no help, every box shown; grade the boxes (at least the top digits and R). |
| E1-01 + C1-23 | Major | `MG8_OneDigitDivisionLab.tsx:114` | "Share the tens, then the hundreds." is backwards | Fix | "Dividing Bigger Numbers. Share equally and find what is left over. Share one place at a time, biggest place first. Use groups you know. Then write it on the bracket." |
| E1-02 | Major | shell `:368`; `ShortWay.tsx:201, 227-228` | Lock note not English; "Names beside" unclear | Fix | Labels "Steps named" / "Bracket only"; note: "**Bracket only** problems open later. First, solve **Steps named** problems in **Mixed** with no help. Solve 2 of each kind: 3 digits, not enough hundreds, a 0 on top, and a remainder." |
| E1-21 | Major | `ShareBigger.tsx:77, :225` | "Is 2 3 or more?" | Fix | "Look at the hundreds: 2 hundreds. Can each of the 3 groups get 1 hundred?" |
| E1-22 | Major | `GroupsYouKnowTest.tsx:23`; `GroupsYouKnow.tsx:256` | "the biggest ten of groups" untaught | Fix + L5 | Test: "156 ÷ 4. Pick the biggest tens number that fits: 4 × ☐". Hint: "Try tens: 4 × 10 = 40, 4 × 20 = 80. Which is the biggest that fits in 156?" |
| E1-23 | Minor | `ddKit.tsx:500`, `ddScenes.tsx:556-557`, `GroupsYouKnow.tsx:27, 357`, `ddTest.tsx:107, 113`, `GroupsYouKnowTest.tsx:30` | "biggest ten" calls 30 a ten | Fix (L5) | "the biggest tens number that fits"; Key Idea "A big tens number, like 30, is fastest." |
| C1-04 | Minor | `LeftOver.tsx:41-43` | Miss on Step 1/2 doesn't change the picture | Fix | Hint frames: Step 1 a smaller fact that fits / first jumps; Step 2 ring q × d tick and n. |
| C1-07 | Minor | `LeftOver.tsx:142` | Mia replay ends on the follow-ups' answers | Fix | End on the frame with 6 still in the pile ("6 is not less than 4"). |
| C1-12 | Minor | `ddScenes.tsx:270, 297` | Broken-ten cubes overlap the ones; pile past plates | Fix | One layout for all ones cubes (rows of 5); move pile/plates; screenshot 98 ÷ 2, 95 ÷ 5, 79 ÷ 2. |
| C1-14 | Minor | Unit 3 Test slots, Module q5 | Yes/No answer fixed per slot | Fix | Draw each slot's Yes/No in turn, pick the problem to fit. |
| C1-15 | Minor | `ShareBigger.tsx:43`; Check showPictures | Show me / replays are stills | Fix | Break-apart step starts at `at.start`; replays use checkPic show mode (from → to), still stopping before an asked number (C1-09). |
| C1-20 | Minor | `ddKit.tsx:617` | Box picks skip skip-then-miss | Fix | Register BoxPicks' Look here with the shared pointers so the lock works. |
| C1-22 | Minor | `tagQ`/`distinctQ` | Test answers appear in other questions | Fix | Add follow-up and biggest-ten answers to tagQ answers; target 0. |
| E1-07 | Minor | `ddKit.tsx:111, 120, 208, 264`; `LeftOver.tsx:287, 289, 333, 364, 388`; `ShareTensOnes.tsx:285`; `ShareBigger.tsx:275` | "the left over" as a noun | Fix | Noun = "the remainder"; "left over" only after a number. "What is left at the end goes in the last blank." etc. |
| E1-08 | Minor | `LeftOver.tsx:279`, `ddKit.tsx:256`, `ddTest.tsx:124` | "Bags filled: ☐ R ☐", double colons | Fix (L6) | "☐ bags filled. ☐ apples left over." / "☐ apples in each box. ☐ apples left over." No "Fill in:". |
| E1-09 | Minor | `LeftOver.tsx:308` | "1 pencils left over" | Fix | plural(). |
| E1-11 | Minor | `LeftOverTest.tsx:25` | "How many does 6 × 7 use?" | Fix | "47 ÷ 6. Check it. 6 × 7 = ☐" |
| E1-15 | Minor | `ddScenes.tsx:112, 218`; `LeftOver.tsx:389`; shell `:114` | "the short way" = R and bracket | Fix | Unit 1: "We can write it with R: 14 ÷ 4 = 3 R 2. R is for remainder." / "Write the remainder with R." "The short way" = bracket only. |
| E1-16 | Minor | `ddKit.tsx:115, 164`; `LeftOver.tsx:122, 283, 286, 332`; `ShareTensOnes.tsx:99, 204, 277, 284`; `ShareBigger.tsx:275` | "Check with ×" said "check with times" | Fix | "Check by multiplying: 5 × 3 + 2 = ☐"; tab "Check by multiplying"; "Use the biggest times fact for 3 that fits 7." |
| E1-17 | Minor | `ShareTensOnes.tsx:270, 279, 288`; `ShareTensOnesTest.tsx:37`; `ShareBigger.tsx:79, 269`; `ShareBiggerTest.tsx:19`; `ddKit.tsx:290` | Place words / pronouns at 1 | Fix | placeWord/placeW everywhere; "it"/"them" by count. |
| E1-18 | Minor | `ddKit.tsx:166` | "the hundred digit" | Fix | "the hundreds digit" (plural form). |
| E1-19 | Minor | `ddScenes.tsx:384-385`; `GroupsYouKnow.tsx:131` | Equation as subject | Fix | As in E1-19. |
| E1-24 | Minor | `ddKit.tsx:607`; `GroupsYouKnow.tsx:50, 255, 352` | "Pick groups of 4 you know" | Fix | "How many groups of 4? Use a fact you know." (with C1-16 the "156 left" number is not printed after a pick). |
| E1-25 | Minor | `ddLogic.ts:339`; `ShortWay.tsx:63, 191` | "box" = container, model, blank | Fix | Stories: baskets; Stage B "Fill in the next blank." |
| E1-26 | Minor | `ShortWay.tsx:35` + 156 ÷ 4 Watch | "bracket" never named | Fix | First frame: "156 ÷ 4 the short way. This sign is the bracket. 156 goes inside. 4 goes outside." |
| E1-27 | Minor | `ddKit.tsx:326, 335, 344, 355` | Stage A prompts don't say what to type | Fix | "…How many in each group? Write it on top." · "Multiply: 4 × 3. Write it under 15." · "Subtract 15 − 12. Then bring down the 6." · "What is left at the bottom? Write it after R." (number-free where a number would be the answer). |
| E1-28 | Minor | `ShortWay.tsx:219-220` | "used" two ways | Fix | Rewrite as in E1-28. |
| E1-29 | Minor | `ddScenes.tsx:627` | "That breaks the 3 tens left: 36 ones." | Fix | "15 − 12 = 3 tens left. The 3 tens are 30 ones. Bring down the 6: 36 ones." (1: "The 1 ten is 10 ones.") |
| E1-31 | Minor | `vocabulary.md` | Format and gaps | Fix | Board headings; add bracket, labels, fits/too many, "the short way", remainder as noun. |
| E1-13, E1-14, E1-30 | Polish | as listed | small wording | Fix | As in the English report ("found", "too many", "Try a bigger fact.", "Give each bag 1 more.", "4 × 30 = 120 fits"). |
| C1-24 | Polish | Unit 1 Check | No "is it always true?" | Skip | Mia's claim covers it; keep the Check at 4 questions. |
| E1-03 | Polish | shell "Mixed" | Shared shell label | Skip | Shared in every lab; no fractions here. |
| E1-20 | Polish | R 0 vs no R | Mixed forms at 0 | Fix | Where a problem is in R form, write "R 0"; in word form "with 0 left over"; Watch captions follow the form of their line (matches Mr. Lee's note u2). |

## Proposed rule / guideline changes (for Stage 6)
Curriculum (C1 §7): 1 "try a bigger one" never prints the product (grades 3–5); 2 Watch vs Check differ in every intermediate answer (all grades); 3 a tool's running value isn't Test-only (3–5); 4 a written-method Test gives the work boxes (3–5).
English (E1 §6): R in remainder (traps §8); name the bracket (grade-4); a picture made for one story kind is checked against every kind that uses it (checklist §3).
