# Vocabulary — MG2 Add, Take Away, and Make 10

- **Level:** MG2 · **Lab:** Add, Take Away, and Make 10 (shown as "Addition & Subtraction Within 20" until 2026-11-29; folder and ids still `AdditionAndSubtractionWithin20Lab`) · **Grade:** 1 (K–1 band) · **Standards:** 1.OA.1–8, 1.NBT.4 (Unit 7)
- **Written:** 2026-11-18, read from the current working-tree code (reviewed 3 rounds 2026-11-17; uncommitted review changes included). Unit order: 1 Counting On and Counting Back → 2 Making Ten → 3 Add To and Take From Stories → 4 Put Together and Compare Stories → 5 Fast Facts to 20 → 6 Equal Sign and Number Sentences → 7 Adding Ones to a Number (moved in 2026-11-28).
- **Assumes known from earlier labs:** see `_planning/Grade-K/CountingAndCardinalityLab/vocabulary.md`, `_planning/Grade-K/AdditionSubtractionAndTeenNumbersLab/vocabulary.md`, `_planning/Grade-K/MeasurementAndClassifyingLab/vocabulary.md`, `_planning/Grade-K/ShapesLab/vocabulary.md`, `_planning/Grade-1/PlaceValueTo120Lab/vocabulary.md` (since 2026-11-28: stick, cube, tens and ones, 10 more / 10 less, the hundred chart; and count, count on, how many, in all, more, fewer, the same, bigger/smaller, add, take away, plus, minus, + − =, number sentence, part, whole, the rest, story, left = still there, line them up, extras, split, ten, ones, teen number, empty boxes, make 10, double).
- **Fixer:** update this list whenever a fix adds, removes or renames a taught word.

Paths below are relative to `src/pages/math-levels/MG2/AdditionAndSubtractionWithin20Lab/units/`. "Look here" = the CFU pointer line (`say`) spoken on the 2nd miss.

## Unit 1: Counting On and Counting Back

Rewritten 2026-11-28 (cycle all6 round 1, Unit 1 redesign: `../diagrams/CountAnimations.tsx` `CountOnBackPlayer` + `HopLine`).

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| count on (to add) | Explore "➕ Count on" picture: the bigger number is the 🔒 Start, the other "+ Count on"; each orange counter hops into the Start frame numbered 9, 10, 11 as the frog hops; CFU "8 + 3. Count on. Where do you start? … Don't start at 1." | all | From MK1; here it means adding |
| Start / 🔒 Start / End (box tags) | Explore picture: the Start box turns into the End (purple) when the "?" is found | Explore, CFU show-it, Practice, Test pictures | Same tags as Units 3–5 |
| + Count on / − Take away (box tags) | Explore picture | Explore, CFU, Practice, Test pictures | *take away* from MK2 |
| start at (the number you have) | Explore line "Start at 6. Don't go back to 1." (Look-here spot `cob-keep`); CFU Look here "Start at the number you have." | all | |
| start at the bigger number | Explore: when the smaller number is written first the boxes swap and the picture says "Start at the bigger number: 9."; "🔄 Swap" button; Key Idea "Start at the bigger number. Then count on." (E1-09) | all | |
| hop / hops / one hop for each | Explore frog on the number line, hops numbered 1, 2, 3 above the arcs; "🐸 One hop" button; "3 hops. 6 + 3 = 9." / "4 hops back."; CFU "Say one number for each hop." | all | The number line is never named |
| land / where do you land / You landed on | CFU "Count on 3 from 8. Where do you land?"; Practice "Where did you land?" / "You landed on 9." (E1-08: was "stop") | CFU, Practice | |
| You hopped 2 times. Now you are on 8. | Explore line after the student's own hops, with "You did not go back to 1. You kept counting from 6." (E1-06) | Explore | |
| count back (to take away) | Explore "➖ Count back" picture: each counter flies to the Take away box, numbered 1, 2, 3, as the frog hops back; "don't count 12" tag under the start; CFU "12 − 3. Count back 3 from 12." | all | Take away 2–5 only (all6 C1-04, user decision) |
| times ("count back 4 times") | CFU "16 − 4. How many times do you count back?" | CFU, Practice, Test | |
| First number / Second number / Start / Take away (steppers); Show (picker) | Explore | Explore | The old "Direction" picker and "Count one more / back" buttons are gone |
| Watch again (button) | Explore, after "🐸 One hop" | Explore | |
| below 10 ("You will go below 10.") | Practice title; Test | Practice, Test | Picture: the hops cross 10 |
| total ("What is the total?") | Test | Test | Known from MK2 |
| one more than | Practice step 2 Show me "One hop from 9. One more than 9 is 10." (C1-10) | Practice | |

## Unit 2: Making Ten

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| break apart (the smaller number) | CFU "6 + 9. Which number do you break apart? … Keep 9 whole. Break apart 6." `MakingTenAndDecomposing.tsx:97–104`; Explore `:285` | all | User rule: always break apart the smaller |
| keep (the bigger number) whole | CFU `:101–104`; Explore `:285`; Key Idea `:642` | all | |
| closer to 10 | Look here "Which number is closer to 10?" `:27`; Explore `:285` | Explore, Practice, Test | |
| fill the ten / make 10 / making ten | CFU "Fill the ten first. Then add the rest."; "7 + 5. Make 10."; Explore picker "Making ten"; Explore line "Fill the ten first. Then add the rest." (all6 E1-02: was "what is left") | all | all6 E1-01: "Make a ten" → "Make 10" in the CFU, Practice and Tests (Unit 5 Test too); "land on 10" → "get to 10". The unit goal still says "Make a ten" |
| empty boxes | CFU "8 + 6. How many more does 8 need to make 10? Count the empty boxes." `:112–119` | CFU, Practice | *box* = ten-frame cell; see Findings |
| the rest / add the rest | CFU `:142–145` | all | |
| number bond / total / parts | Explore "This is a number bond. The top is the total. The two circles are its parts." (all6 E1-10: *whole* was heard as *hole*; aria "Number bond: total N, parts N and N") | Explore | Picture: `../diagrams/PartPartWhole.tsx`; *keep … whole* stays (user-approved) |
| get to 10 first / past 10 | CFU "13 − 5. Get to 10 first. How many do you take away first? … How many are past 10?"; Explore "Get to 10 first": the frame acts it out on a loop (`GetToTenPlayer`, all6 C1-06); "Take away to get to 10 first. Then take away the rest."; Practice "Start at 10. Take away the rest.", "3 and how many more make 5?" (E1-11, E1-13); Test "Get to 10 first. 13 − 5 = ?" (E1-12) | all | |
| take away the rest | CFU "3 are gone. Take away the rest of the 5." `:198–201` | CFU, Practice, Test | |
| same total / move one over / move one back / gets bigger, gets smaller | Explore "Same total": Part + Part = Total boxes; "➡️ Move one over" / "⬅️ Move one back" hop one counter between the parts while the Total stays (all6 C1-06); Practice Show me "Move 2 back: …" when the first number grows (E1-14); Test "6 got bigger. So the box gets smaller." / "6 got 2 bigger. The total stays the same." (E1-15) | Explore, Practice, Test | |
| Bigger number / Smaller number (stepper labels) | Explore `:271–272` | Explore | |
| **Used before taught:** ☐ / "What number goes in the box?" | Practice `:597`, `:600`; Test `MakingTenAndDecomposingTest.tsx:162, :189` | Practice, Test | Taught in Unit 6 Explore (`EqualSignAndEquations.tsx:451`); here *box* also means a ten-frame cell |

## Unit 3: Add To and Take From Stories

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| start / change / end (of a story) | CFU "Sam had 6 apples. He picked 5 more. What is missing? … the story tells the start and the change. The end is missing." `AddToTakeFromWordProblems.tsx:65–72`; StoryStrip picture `../diagrams/StoryStrip.tsx:23`; Key Idea `:551` | all | Replaced *starting amount / result* (review) |
| missing ("What is missing?") | CFU `:65`, `:110`, `:125`; Explore `:287–293` | all | |
| at the start | CFU "How many stickers did Leo have at the start?" `:140` | CFU, Practice, Test | Start-unknown stories |
| add back | Practice "To find the start, add them back." `:533`; Explore `:169` | Explore, Practice, Test | |
| Add To / Take From (story names) | Explore "This is an Add To story."; button "🔄 Switch to Take From / Add To" | Explore, title | |
| Change (box tag) / Change: + 3 | Explore frog story and "What is missing?" pictures: the change box is tagged "Change" with "+ 3" / "− 3" in it; "Change — missing!" (all6 E1-16: was "+ Add" / "− Take away") | Explore, CFU show-it, Practice Show me | Matches the answer word "the change" |
| ▶️ Play / ⏹️ Stop | Explore "What is missing?" carousel | Explore | |
| begin at the start / go back from the end | Explore "End missing? Add the change to the start." / "End missing? Begin at the start. Take away the change." / "Start missing? Go back from the end. Take away 3." ("Add back 3."); Look here "Begin at the start. Add more."; Test hints "Begin at the start. Add the change." (all6 E1-17) | Explore, CFU, Test | *start* stays the part's name; *begin* is the verb |
| Think about what happens. Did it go up or down? | Key Idea and Practice hint (all6 E1-20: was "Picture the story. Don't just look for one word.") | Practice, Key Idea | |
| went up / went down | Explore `:283`; Practice "Did it go up or down?" `:360` | Explore, Practice, Test | |
| matches the story | Practice "Which one matches the story?" `:360` | Practice, Test | Choices are number sentences with ☐ (`:388`) |
| have left / are left | Practice `:468`, `:480` | Practice, Test | *left* = still there only |
| picked, lost, got, gave away (story verbs) | CFU `:65`, `:110`, `:125`; pools `:330–334` | all | Past/base verb pools (`verbAdd` / `verbAddBase`) |
| **Used before taught:** ☐ in the choices | Practice "Which one matches the story?" choices "6 + 5 = ☐" `:388`, `:415`, `:440`, `:477`, `:504`, `:529`; Test `AddToTakeFromWordProblemsTest.tsx:300–312` | Practice, Test | ☐ is taught in Unit 6 |

## Unit 4: Put Together and Compare Stories

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| put together / two parts | CFU "Mia has 4 green buttons and 5 orange buttons. How many buttons in all? … Put the two parts together." `PutTogetherCompareWordProblems.tsx:77–85`; Explore "Put together: two parts make a total." `:273` | all | |
| total / the total / a part | Explore `:273`, `:358`; Practice "What is missing? … the total / a part" `:454`; Key Idea `:757` | all | |
| the rest (are animal cards) / count the rest | CFU `:97`; Q3 show-it "Count the rest: 1."; Part-missing picture caption "Count the rest: 1, 2, …" (`JoinAnimations.tsx` `partMissingSteps`, u456 C1-07) | all | Test cluster now "The rest are …" too (E1-04) |
| split ("You can split 6 many ways.") | CFU `:121`; Explore "Try other green and orange splits." `:321` | CFU, Explore, Practice | From MK2 |
| compare / match them up / count the extras | CFU "Lily has 9 crayons. Ben has 5. How many more…? Match them up. Count the extras." `:129–135`; Explore "Compare: match them up. Find the extras." `:365`; Key Idea "To compare, match them up. The extras are the gap." `:758`; Practice/Test hints | all | u456 E1-01: was "line them up", said over rows already lined up |
| how many more / how many fewer | CFU `:129`, `:144` | all | Words point the right way (grade-1.md) |
| gap / same gap | CFU "Yes! 4 more. 4 fewer. Same gap." `:151`; Explore "The gap" `:375`, "… It is the same gap." `:393` | CFU, Explore, Test | Replaces *difference*; MK4 uses *gap* for a space between pieces |
| More than / Fewer than | Explore picker `:376–377`: More than acts out the bigger amount missing (the row grows, the extras count on), Fewer than the smaller amount missing (extras ringed 1, 2, 3 …, the other row fills under the rest) (u456 C1-01) | Explore, Practice, Test | |
| start with the bigger number, take away the smaller / start at 6 | CFU "Which one finds how many fewer? … Start with the bigger number." | CFU, Practice, Test | all6 E1-04: "Start at {n}" when a number follows (Units 3–4 hints and nudges); "Start with the total / the bigger number" only when no number |
| Which one matches the story? | Practice, every story (all6 E1-25: "Which one finds the answer?" dropped); compare hint "Look at the two rows. Who has more?" (E1-23) | Practice | Choices with ☐ (see Unit 6) |
| star / heart (stickers); striped / dotted (ribbons) | Practice and Test story pools (all6 E1-22: *plain* was heard as *plane*) | Practice, Test | |
| Move one to orange / Move one to green | Explore put-together picture (u456) | Explore | |
| Are there extras? | Explore compare line when both have the same (all6 E1-24) | Explore | |
| Challenge | Practice optional type "Challenge: tricky compare stories" `:766` | Practice (optional) | Wrong-way compare; no stars |
| Say it | Explore picker `:371` | Explore | |
| Part / Total (box tags); Part missing | Explore pictures (u456): tagged boxes "Part" + "Part" = "Total" that join on a loop, and "Part missing? Start with the total. Take away the part." with ▶️ Play (`:358`; the Total tab was dropped, C1-13) | Explore, CFU show-it, Practice Show me | Same words as the "total / a part" row; now role tags |
| start at the bigger number / start at one part (ties) | Explore read-aloud "Put the two parts together. Start at the bigger number. Count on." `:298`; animated line "Start at the bigger number: 7." | Explore | Same wording as Unit 3's Play line |
| count back (1–3) / count on to … / get to 10 / keep the ten / count on from 10 | Practice and Test help for taking away (u456 C1-02, C2-01 "pick the shorter count", `logic.ts` `takeAwayHelp`): take away 1–3 → "Start at 14. Count back 2."; the part taken is at least what is left → "Start at 8. Count on to 12."; past 10 and crossing the ten → "Take away 3 to get to 10. Then take away 1 more." (picture: the ones crossed out at once, "10!", then count back); 10 or more left → "15 is 10 and 5. Keep the ten. Take 4 from the 5." / "… Count on from 10: 11." (20: "Keep one ten. Take 4 from the other.") | Practice, Test hints, Show me (Units 4–6) | *count back* / *count on* from Unit 1; *get to 10* is Unit 2's phrase for adding, now also for taking away (C2-01); *Keep* is Unit 2's 🔒 Keep tag |
| match up the rest | Explore Fewer than: "Ben has 5 fewer. Count 5 extras. Match up the rest." `PutTogetherCompareWordProblems.tsx:251`; Practice `compareSmallerUnknown` hint and Show me (u456 C2-02); Unit Test smaller-unknown hint | Explore, Practice, Test hint | "1 extra" / "4 extras" (E2-01, `logic.ts` `extrasWord`) |
| take away all … / 0 are left | `takeAwayHelp` "Take away all 7. 0 are left."; Unit 6 `a − ☐ = 0` Show me "Take away all 7. 0 are left. The box is 7." (E2-08) | Practice Show me | |
| **Used before taught:** ☐ in choices | Practice `:614`, `:626`, `:654`, `:690`, `:735` | Practice | Taught in Unit 6 |

## Unit 5: Fast Facts to 20

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| fast facts / facts | Practice title "Fast facts" `FluencyFactsWithin20.tsx:320`; Key Idea "Try to know these facts fast." `:546` | Practice, Key Idea, title | |
| add first / which two do you add first | CFU "4 + 8 + 2. Which two do you add first? … Find two numbers that make 10." `:86–97` | all | |
| any order / a different order | CFU "Yes! 14. Any order gives 14." `:105–112`; Look here "Try a different order." `:73` | all | |
| three numbers | Explore picker "Three numbers" `:269`; Practice title `:512` | Explore, Practice, Test | Replaces *addends* |
| Within 10 / Past 10 (Fact type) | Explore picker `:263–268` | Explore | |
| turn it around | Practice show-me "Turn it around: 5 + 7 = 12." `:306` | Practice | Order idea (1.OA.3), not named |
| use the same numbers | Practice hint `:305`, `:363`; Test "Use the same three numbers." `FluencyFactsWithin20Test.tsx:119` | Practice, Test | Fact-family idea, not named |
| to take away, you can add | Explore "To take away, you can add. 12 − 8. Start at 8. How many more make 12?"; CFU Q5 "14 − 9 = ?" (u456 C1-10); Practice "Add to take away. 8 + ☐ = 12." (all6 E1-27: was "Use adding.") | Explore, CFU, Practice, Test | |
| Why add 8 + 2 first? 8 and 2 make ☐. | Practice three-numbers step (user request 2026-11-28; all6 E1-26 wording: the step before now says "Yes! Add 8 + 2 first."); wrap-up "You made 10 first." | Practice | |
| 🔀 Move the numbers around | Explore three-numbers button | Explore | |
| Adding 0 keeps the number the same. | Explore within-10 outro (all6 E1-27) | Explore | |
| Start / Count on (box tags) | Explore "Within 10" picture: the bigger number's box is tagged Start, the other Count on; Practice "Start" tag on the bigger frame (C1-08); the 12 − 8 picture's tag is now "Start" (was "Start at 8", E1-09) | Explore, Practice, CFU | *count on* from Unit 1 |
| Make 10 / Add first / Then add (box tags) | Explore "Three numbers" picture tags (u456, `JoinAnimations.tsx` `ThreeNumbersPicture`); the third number is blue (`--qd`, C1-09), purple stays the Total | Explore | *make 10* from Unit 2 |
| make a ten first, then add the rest | Explore "Past 10? Make a ten first. Then add the rest." `:327` (E1-10, Unit 2's phrase) | Explore | |
| How many more? (box tag) | `CountUpTo` picture (`JoinAnimations.tsx`): Explore "12 − 8"; CFU Q5 (14 − 9) show-it; Practice Show me for "Use adding" facts, take-aways that count on (Units 5–6) | Explore, CFU, Practice Show me | No longer used in Unit 4 compare stories: `compareSmallerUnknown` now uses the Fewer than rows (u456 C2-02 / E2-02) |
| **Used before taught:** ☐ | Practice `:306`, `:362`, `:438`; Test `FluencyFactsWithin20Test.tsx:101` | Practice, Test | Taught in Unit 6 |

## Unit 6: Equal Sign and Number Sentences

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| = means the same as | CFU "Which one is the same on both sides? … Yes! = means the same as." `EqualSignAndEquations.tsx:100–116`; Explore `:363`; Key Idea `:857` | all | Spoken "the same as" (`:56`, `:64`) |
| both sides / first side / other side | CFU `:114`, `:202–203`; Explore "Both sides must be the same." and Key Idea "Both sides are the same." (u456 E2-10: "amount" removed) | all | *side* again: MK3 balance side, MK4 shape side, MG1 sign side |
| add up (each side) | CFU "Add up each side. Try this one." `:146` | CFU, Practice, Test | |
| true / false ("Is it true?", "Yes, true" / "No, false") | CFU choices `:86–87`, `:64`; Practice title "Is it true?" `:607` | CFU, Practice, Test | Equation true/false only (1.OA.7), spoken as "the same as"; rule true/false removed in review |
| box / ☐ / "What number goes in the box?" | CFU "7 + 1 = 6 + ☐. What number goes in the box?" `:182`; Explore "A box can hide a number." `:451`; Look here `:82` | all | Voice reads ☐ as "blank" (user decision) |
| match ("Make both sides match.") | CFU `:202`; Explore `:363` | all | |
| missing number / Which number is missing? | Practice "Find the missing number" `:729–731`; Key Idea `:858` | Practice, Key Idea | |
| the first number / the second number / what is left | Practice labels `:724–725`; Test "The box is the first number, not the total." `EqualSignAndEquationsTest.tsx:174, :188` | Practice, Test | Replaces *addend* |
| number sentence | Unit title `:852` | Title | From MK2 |
| Flip / Find it / 🙈 Hide a number in a box / 👀 Show the hidden number | Explore buttons (all6 E1-29: was "Show the fourth number"; the stepper is still "Fourth") | Explore | |
| the total can come first / the box can come first | Explore "The total can come first. Tap Flip."; Look here "The total can come first."; CFU "The box can come first." (all6 E1-30: one phrase) | all | |
| What goes with 6 to make 11? | CFU and Practice hints (all6 E1-31: was "6 and what make 11?") | CFU, Practice | |
| Add it up. Are both sides the same? | Practice and Test true/false hint (all6 E1-28: was "Is it really true?") | Practice, Test | |
| Adding on both sides | Practice title `:556` | Practice | Replaces *operation* (review) |
| ≠ / Not the same | Explore two-sides picture (u456): when the sides differ, the sign pops a red ≠ with "Not the same" under it, the extras are ringed, and the caption says "Not the same. 9 is not 7." (`diagrams/EqualSides.tsx`) | Explore, CFU show-it | Spoken "is not the same as" (`AnimKit.tsx` `SAY_SIGN`); never "does not equal" (C1-16, E1-13) |
| first side / other side (box tags) | Explore two-sides picture tags "First side" / "Other side" and captions "First side: start at 6." (u456 E1-12, `EqualSides.tsx`); CFU show-it "6 on one side. 6 on the other side." | Explore, CFU | The unit's one name for the sides (was "This side / That side") |
| No adding needed (9 = 9, 5 + 2 = 2 + 5) | Explore buttons "9 = 9" / "5 + 2 = 2 + 5"; line follows the preset: "No adding needed. 9 is the same as 9." / "No adding needed. Both sides have 5 and 2." `EqualSignAndEquations.tsx` `eq-same` (u456 C1-15, C2-03, E2-06); 9 = 9 picture: one full frame a side, no join, "=" turns green "Same!" | Explore; CFU Q1/Q4 show-it picture; CFU Q4 Look here ("Look here. Look at both sides.") | 9 = 9, not 8 = 8 (Q4's own question) |
| Count them: 1, 2 … (box counters) | Explore box mode caption (u456 C1-05; "count up" stays avoided) | Explore | |

## Unit 7: Adding Ones to a Number

Moved here from Place Value to 120 (then MG2 Unit 5, now MG1) on 2026-11-28. Rewritten 2026-11-29 (u7 round 1, user decision: show BOTH ways on one sticks-and-ten-frame picture, `../diagrams/BaseTenBlocks.tsx` `FillTenPlayer`). Uses from MG1: *stick*, *cube*, *tens*, *ones*, *10 ones make 1 ten*, *count by tens*, *the tens stay the same*; from Unit 1: *start with the bigger number*; from Unit 2: *keep … whole*, *break apart*, *fill the ten*, *the rest*, *empty boxes*, *How many more does … need to make …?*; from Unit 5: *… needs 2 more to make 10*.

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| Fill the ten / Ones first (the two ways) | Explore way tabs with a small picture each (`WayIcon`), each with its step list (`shared/anim/StepListPlayer.tsx`, 2026-12-04); Practice "Pick a way: Fill the ten, or Ones first." (`AddingTwoDigitOneDigit.tsx` `PICK_SAY`, `WayPick`) | Explore, Practice | The pick is not graded; Tests ask for the answer only |
| Keep the bigger number whole. Fill its ten if you can. Then add the rest. | Key Idea line 1; Explore key line under the Fill the ten tab; picture caption "Keep 38 whole." | Key Idea, Explore | Unit 2's words one ten higher; *bigger* as in Units 1–2. "if you can" keeps it true for 34 + 5 (user decision, u7 round 2 C2-02 / E2-03) |
| … needs 2 more to make 40 / How many more does 38 need to make 40? / 36 needs 4 more. | Explore caption (gap boxes numbered 1, 2); Practice Fill-the-ten step 1 (same words in every bucket; its done line is "38 + 2 = 40." or, landing on a ten, "36 needs 4 more."); CFU Q2 "24 + 9. How many more does 24 need to make 30?"; Test Q7 `gapToNextTenQuestion` | all | Replaces the Test's "Why do you make a new ten?" (C1-11). u7 round 2 C2-01: the done line never states the total early |
| 5 is 2 and how many more? / 5 is 2 and 3 / 2 of the 5 fill the ten. | Practice Fill-the-ten step 2 and hint; Break apart box caption "5 = 2 + 3"; picture caption "2 of the 5 fill the ten."; CFU Q5 show-it "2 of the 4 fill the ten." | Practice, Explore, CFU | "of", never "from" (u7 round 2 E2-06 / E2-07) |
| The 4 go in the ten. How many are left? / 0 are left. | Practice Fill-the-ten step 2 when the ones land on a ten (adding 1: "The 1 goes in the ten. How many are left?"); hint "36 needs 4. Do all 4 go in?" (adding 1: "39 needs 1. Look at the empty box."); Show me "The 4 fill the ten. 0 are left."; Explore 36 + 4 step 3 (spoken and listed) and CFU Q4 show-it: "The 4 fill the ten. 0 are left." (adding 1: "The 1 fills the ten. 0 are left."), one step with the hops (step round 1 E1-04: was two steps "All 4 go in. 0 are left." + "The 4 fill the ten."); dashed spot with "0" | Practice, Explore, CFU | Replaces "4 is 4 and how many more?" (u7 round 2 C2-01 / E2-02); the move is said first (u7 round 3 C3-01 / E3-01, C3-02 / E3-02). *left* = still there, from Units 3–4 |
| 86 needs 4 more. 2 is not enough. / The ten is not full. The tens stay the same. | Practice Fill-the-ten step 1 done line when there is no new ten; the named message for typing the next ten (90); Show me "The 2 go in. The ten is not full." Ones first says "No new ten this time. The tens stay the same." for the same typed 90 | Practice | u7 round 2 E2-04; Ones-first message u7 round 3 E3-03 |
| A full ten is a new ten. | Explore caption as the full frame slides into a stick; Practice Show me; CFU Q4 show-it | Explore, Practice, CFU | The bridge line (C1-01 / E1-10) |
| Or add the ones first. 10 ones make a new ten. | Key Idea line 2; Explore key line under the Ones first tab ("Add the ones first. 10 ones make a new ten.") | Key Idea, Explore | |
| 8 ones and 5 ones. How many ones? / 8 needs 2 more to make 10. 3 more go in. 13 ones. | Practice Ones-first step 1 and its Show me; CFU Q3 "47 + 5. 7 ones and 5 ones. How many ones?" and its show line "2 more go in."; Explore Ones-first step 3 "3 more go in." (1: "1 more goes in."; step round 1 E1-05, was "3 more.") | Practice, CFU, Explore | Unit 5's fact solved the Unit 2 way; nothing counts cubes one by one |
| make a new ten / 10 ones make a new ten. | Practice Ones-first step 2 "13 is 10 and 3. 10 ones make a new ten. How many tens now?" (landing on a ten: "10 ones make a new ten. How many tens now?"); CFU Q3 "12 is 10 and 2. 10 ones make a new ten."; Explore Ones-first step 5 "13 is 10 and 3. 10 ones make a new ten." (landing on a ten: "10 ones make a new ten."). Step round 2 E2-01: was "The 10 make a new ten." (heard as "The ten make a new ten."); step round 1 E1-11, was "10 of them …" | all | The only phrase for regrouping (MG1). Never "The 10 make a new ten." (*ten* the count and *a ten* the stick sound the same) |
| new stick | Practice Ones-first step 2 Show me "10 ones make a new stick."; CFU Q3 "How many tens now?" show line "Watch: 10 ones make a new stick. 4 tens and 1 more ten is 5 tens." | Practice, CFU | The new stick is green with an orange edge. The step list under these says "new ten": kept or changed is with Mr. Lee (step round 2 E2-05) |
| 10 or more ones | Test hints "10 or more ones? Make a new ten." | Test | C1-08: the one cutoff phrase; "more than 9", "9 or less", "Past 10" removed |
| No new ten this time | Explore step "4 and 5 make 9 ones. No new ten this time." (a whole ten first: just "No new ten this time.", since the step before says "The 5 go in."; step round 2 E2-06); Practice wrap-up | Explore, Practice, CFU Q1 | |
| 5 is not enough to fill the ten. Both ways are the same here: add the ones. | Explore note under the one picture for a problem with no new ten (34 + 5; "Your numbers" like 25 + 4 or 30 + 5) | Explore | Step round 2 E2-02: was "No ten to fill." Practice's own words ("34 needs 6 more. 5 is not enough.") |
| Put the ones together. / The 5 go in. | Explore Ones-first step 2 with no new ten ("Put the ones together.", the Practice hint's words; *put together* from Unit 4). A whole ten first (30 + 5): "The 5 go in." (1: "The 1 goes in."; step round 1 E1-07, was "5 ones." twice) | Explore, Practice hint | |
| 5 of the 9 fill the ten. / 25 + 5 = 30. | Explore Fill-the-ten steps when 4 or more cubes fill the ten ("Your numbers", CFU Q2 show-its): the hops, then the result as its own step (step round 1 C1-08); 2–3 cubes keep one step "2 of the 5 fill the ten. 38 + 2 = 40."; Practice Fill-the-ten step 2 Show me "9 is 5 and 4. 5 of the 9 fill the ten. 4 are the rest." (step round 2 E2-04); CFU Q5 show line "Watch: keep 58 whole. 2 of the 4 fill the ten. 58 + 2 = 60. 60 and 2 more is 62." (step round 2 E2-03; step round 3 E3-01) | Explore, CFU, Practice | A result is never said before the picture shows it |
| 10 ones made a new ten | Practice wrap-up | Practice | Said only after the steps (C1-03) |
| 4 tens is 40. 40 and 3 is 43. / 4 tens and 0 ones is 40. | Practice Ones-first total Show me; Explore end caption (C1-07). Landing on a ten, both ways say "4 tens and 0 ones is 40." (u7 round 2 C2-05 / E2-05) | Practice, Explore | "Count the sticks by tens." is the 1st-miss hint only |
| Don't forget the new ten. | Practice diagnose (E1-08), CFU Q4 / Q5 why | Practice, CFU | |
| Add 5 to the ones, not the tens. / Add 5 to the ones. | Practice diagnose; Test Q9 hint; CFU Q1 / Q5 why (E1-05) | Practice, Test, CFU | |
| Start with the bigger number: 38. / Which number do you keep whole? / Which number do you start with? | Explore 5 + 38 step 1, as the boxes swap: "5 + 38. Keep the bigger number whole: 38." (Fill the ten) / "5 + 38. Start with the bigger number: 38." (Ones first) (step round 1 E1-06: the problem as given first; the old key line under the picture was removed 2026-12-04); Practice smaller-first step; CFU Q5 "4 + 58 = ?". On the Fill-the-ten way the Show me says "Keep the bigger number whole: 65." | all | Unit 1's 🔄 swap idea, one ten higher (C1-04); Fill-the-ten wording u7 round 3 E3-04 |
| 🔒 Keep / ✂️ Break apart / End (box tags) | Explore, CFU and Practice pictures (`FillTenPlayer`) | all pictures | The Keep tag becomes End when the answer shows |
| Problem / Your numbers / Start with / Add | Explore controls | Explore | |
| ⏮ Start over / ◀ Back / ▶️ Play / ⏸️ Pause / Next ▶ / ▶️ Play again / Step 1 of 7 / 🔊 Read this step | Step player buttons (`shared/anim/StepListPlayer.tsx`, 2026-12-04; MG5 Extending's words), in Explore, CFU show-its and Practice Show me | Explore, CFU, Practice | Replaces ▶️ Play / ⏹️ Stop |
| Look here. See the empty boxes. / Watch the rest go in. / Watch the ones. / Watch the ones make 10. / Watch the new ten. / Count the tens, then the ones. / Watch the ten fill. / Find the bigger number. | CFU pointer `say` lines, each followed by the step it opens being read (step round 1 E1-01/-02/-03/-09/-10: the line names what that step's picture does and never repeats it). Q2 → 38 + 5 step 2; Q2 "So 24 + 9" → step 6; Q1 → 34 + 5 step 2; Q3 → 38 + 5 Ones first step 2; Q3 "How many tens now?" → 36 + 4 step 4; Q3 "So 47 + 5" → Ones first step 7; Q4 → 36 + 4 step 3; Q5 → 5 + 38 step 1 | CFU | E1-02: they name the picture, not a button |
| Challenge: adding 9? Add 10. Take 1 back. / Take 1 cube off the new ten. | Explore line; Practice optional "Challenge: adding 9" (`addNineChallenge`, `AddNinePicture`): "45 + 10 = ?", "Take 1 back. 55 − 1 = ?"; the +10 is 10 stacked orange cubes, the top one fades with an ✕ and an orange "9" shows what is left (u7 round 2 C2-03) | Explore, Practice (optional) | No stars, not in Tests |
| Pick a way. / Both ways work. | Practice pick step and its answer line | Practice | |

## Shell / all units

Same shell words as MK1 (see that list), from `MG2_AdditionAndSubtractionWithin20Lab.tsx:45–481`, with the reviewed early-learner wording: "Solve Mixed problems by yourself. That fills your stars." (`:113`), "Do the check first. Then you can practice." (`:303`), "Only Mixed problems give you stars." (`:327`), "questions from all units" (`:120`). Home "Count on, make 10, solve stories, and learn what = means. Then add ones to a number like 38." (`:89`). The "Look here!" button (shared `CfuPointers.tsx`) speaks each pointer's `say` line; the `label` text ("Explore: the number bond and the two number sentences") is only a tooltip.

## Words this lab avoids on purpose

From `_planning/reviews/MG2_AdditionAndSubtractionWithin20Lab/` (round-1-english.md E1-06, E1-15, round-2-english.md, summary.md):

| Avoided | Used instead | Why |
|---|---|---|
| addend(s) | "the first number / the second number", "part", "three numbers" | Grade-1 teacher word first (E1-06) |
| sum | "the total" | Teacher word; heard as "some"; was used two ways (E1-15) |
| difference | "the gap", "how many more" | Grade-1 not-yet word (E1-06) |
| equation | "number sentence" | Not yet as a word to read (E1-06) |
| compute, calculation, operation | "add", "Which one finds the answer?", "Adding on both sides" | Later-grade (E1-06) |
| strategy, method, fluency, bridging, valid, recall | dropped; "Making ten works every time." | Later-grade (E1-01, E1-06) |
| digit, ones digit, drop | "How many are past 10?" | 1.NBT, not taught here (E1-14) |
| single digits, boundary | "below 10" | (E1-06) |
| starting amount, result, beginning | "the start", "the end" | One word per idea (round 1) |
| count up | "count on" | Unit 1 teaches *count on* (round 2) |
| pair | "two numbers" | Heard as "pear" (E1-28) |
| whole (for the bond's top) | "the total" | Heard as "hole" beside ten frames (all6 E1-10) |
| plain (stickers, ribbons) | star / heart, striped / dotted | Heard as "plane" (all6 E1-22) |
| land on 10, make a ten | "get to 10", "make 10" | One phrase per idea (all6 E1-01) |
| fourth (button) | "the hidden number" | *fourth* has three meanings (all6 E1-29) |
| blank (in text) | "box" (text); voice still says "blank" | User decision |
| Left / Right side of = | "first side / other side", "both sides" | *Left* also means "still there" (round 1) |
| balance scale, weigh | "the same as" with ten-frame pictures | Picture mismatch; *weigh* heard as *way* (round 1) |
| "True or false: …" rule statements | one new example | K–1 rule; equation true/false kept for 1.OA.7 |
| regroup, carry, bundle (Unit 7) | "make a new ten", "10 ones make a new ten" | Not yet in grade 1 (MG1 E1-32, grade-1.md) |
| digit, two-digit (Unit 7) | "ones", "tens", "a number like 38"; title "Adding Ones to a Number" | Not taught in this lab (MG1 E1-13) |
| sum (Unit 7) | "38 + 5 = ?", "How many ones?" | Teacher word; heard as "some" |
| more than 9, 9 or less, past 10 (Unit 7 cutoff) | "10 or more ones", "No new ten this time" | One cutoff phrase (u7 C1-08 / E1-01); "past 10" leaves out 10 |
| mastered (shell) | "You did it! Now take the test." / "You did it! You passed the test." | Not a 1st-grade word (u7 E1-07, MG1 E2-41) |

## Findings

1. **☐ "box" is used in Units 2–5 but taught in Unit 6.** Unit 2 Practice/Test (`MakingTenAndDecomposing.tsx:597, :600`; Test `:162, :189`), Unit 3 choices (`AddToTakeFromWordProblems.tsx:388` and five more), Unit 4 choices (`PutTogetherCompareWordProblems.tsx:409, :478…`), Unit 5 (`FluencyFactsWithin20.tsx:306, :362, :438`; Test `:101`). The first teaching line is Unit 6 Explore "A box can hide a number." (`EqualSignAndEquations.tsx:451`). MK2 used `?` for the unknown. **Fix:** add one line + picture to Unit 2's "Same total" Explore ("The box hides a number.") and its Look-here, or move ☐ teaching to Unit 1/2.
2. **"Box" means two things in Unit 2.** (all6 round 1: the user keeps *boxes* for ten-frame cells; only the U4 Test's "Fill in both boxes." became "Type both numbers.") Ten-frame cell ("Count the empty boxes." `MakingTenAndDecomposing.tsx:116, :458`) and the ☐ unknown ("What number goes in the box?" `:597`) in the same unit. MG1 adds a third (hundred-chart cell). **Fix:** call ten-frame cells "spaces" or "empty spots", keep *box* for ☐.
3. ~~**≠ shown without teaching**~~ Fixed in u456: the two-sides picture teaches it ("Not the same. 9 is not 7."), spoken "is not the same as".
4. **"Side" now has four meanings across the early labs:** balance side (MK3), shape side (MK4), equation side (MG2 Unit 6), "the open side" of < > (MG1 Unit 3). Each is picture-supported, so no fix is required here; later labs should say which side ("this side / that side" with the picture), never "left side".
5. **Number line and ten frame are never named** (number line `CountingOnAndBack.tsx:32–52`, ten frames throughout). Fine for K–1 if later labs also avoid the names; if a later lab says "number line" or "ten frame", it must teach the name first (MK2 already uses "ten frame" untaught in hints).
6. **Number bond is named once** (`MakingTenAndDecomposing.tsx:303`) and never used again by name. Later labs may assume the picture but should re-teach the word before asking about it.
7. **Not taught by any earlier lab but needed here, all taught in this lab with a picture first:** *count back* (MK1 used it only in Practice), *hop / land*, *start / change / end*, *gap*, *= means the same as*, *box ☐*. No later-grade words remain in student text (review rounds 1–3).
</invoke>
