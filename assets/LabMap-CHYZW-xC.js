import{r as w,j as e}from"./react-BqzDBmxN.js";import{L as f,c as x,m as F,n as v,h as P}from"./labOrder-D6wC5Pew.js";/* empty css               */import{c as q}from"./createLucideIcon-Bf_F-3wr.js";import{L as G}from"./lock-CGZswkeV.js";import{B as H}from"./AllLevelsPage-B38jXce4.js";import"./index-BNtNxSKZ.js";import"./firebase-Bjcj-uqu.js";import"./types-BYkqy_uG.js";import"./labRenames-ibHRdfWz.js";import"./levelFileHelpers-HzMuvno0.js";/* empty css                 *//* empty css                              */import"./graduation-cap-Fz_oYqJT.js";/**
 * @license lucide-react v1.65.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N={name:"network",size:24,node:[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1",key:"4q2zg0"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1",key:"8cvhb9"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1",key:"1egb70"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3",key:"1jsf9p"}],["path",{d:"M12 12V8",key:"2874zd"}]]};N.node;const M=q(N),R='# Vocabulary — MG2 Add, Take Away, and Make 10\n\n- **Level:** MG2 · **Lab:** Add, Take Away, and Make 10 (shown as "Addition & Subtraction Within 20" until 2026-11-29; folder and ids still `AdditionAndSubtractionWithin20Lab`) · **Grade:** 1 (K–1 band) · **Standards:** 1.OA.1–8, 1.NBT.4 (Unit 7)\n- **Written:** 2026-11-18, read from the current working-tree code (reviewed 3 rounds 2026-11-17; uncommitted review changes included). Unit order: 1 Counting On and Counting Back → 2 Making Ten → 3 Add To and Take From Stories → 4 Put Together and Compare Stories → 5 Fast Facts to 20 → 6 Equal Sign and Number Sentences → 7 Adding Ones to a Number (moved in 2026-11-28).\n- **Assumes known from earlier labs:** see `_planning/Grade-K/CountingAndCardinalityLab/vocabulary.md`, `_planning/Grade-K/AdditionSubtractionAndTeenNumbersLab/vocabulary.md`, `_planning/Grade-K/MeasurementAndClassifyingLab/vocabulary.md`, `_planning/Grade-K/ShapesLab/vocabulary.md`, `_planning/Grade-1/PlaceValueTo120Lab/vocabulary.md` (since 2026-11-28: stick, cube, tens and ones, 10 more / 10 less, the hundred chart; and count, count on, how many, in all, more, fewer, the same, bigger/smaller, add, take away, plus, minus, + − =, number sentence, part, whole, the rest, story, left = still there, line them up, extras, split, ten, ones, teen number, empty boxes, make 10, double).\n- **Fixer:** update this list whenever a fix adds, removes or renames a taught word.\n\nPaths below are relative to `src/pages/math-levels/MG2/AdditionAndSubtractionWithin20Lab/units/`. "Look here" = the CFU pointer line (`say`) spoken on the 2nd miss.\n\n## Unit 1: Counting On and Counting Back\n\nRewritten 2026-11-28 (cycle all6 round 1, Unit 1 redesign: `../diagrams/CountAnimations.tsx` `CountOnBackPlayer` + `HopLine`).\n\n| Word or phrase | How it\'s taught | Where it\'s used | Notes |\n|---|---|---|---|\n| count on (to add) | Explore "➕ Count on" picture: the bigger number is the 🔒 Start, the other "+ Count on"; each orange counter hops into the Start frame numbered 9, 10, 11 as the frog hops; CFU "8 + 3. Count on. Where do you start? … Don\'t start at 1." | all | From MK1; here it means adding |\n| Start / 🔒 Start / End (box tags) | Explore picture: the Start box turns into the End (purple) when the "?" is found | Explore, CFU show-it, Practice, Test pictures | Same tags as Units 3–5 |\n| + Count on / − Take away (box tags) | Explore picture | Explore, CFU, Practice, Test pictures | *take away* from MK2 |\n| start at (the number you have) | Explore line "Start at 6. Don\'t go back to 1." (Look-here spot `cob-keep`); CFU Look here "Start at the number you have." | all | |\n| start at the bigger number | Explore: when the smaller number is written first the boxes swap and the picture says "Start at the bigger number: 9."; "🔄 Swap" button; Key Idea "Start at the bigger number. Then count on." (E1-09) | all | |\n| hop / hops / one hop for each | Explore frog on the number line, hops numbered 1, 2, 3 above the arcs; "🐸 One hop" button; "3 hops. 6 + 3 = 9." / "4 hops back."; CFU "Say one number for each hop." | all | The number line is never named |\n| land / where do you land / You landed on | CFU "Count on 3 from 8. Where do you land?"; Practice "Where did you land?" / "You landed on 9." (E1-08: was "stop") | CFU, Practice | |\n| You hopped 2 times. Now you are on 8. | Explore line after the student\'s own hops, with "You did not go back to 1. You kept counting from 6." (E1-06) | Explore | |\n| count back (to take away) | Explore "➖ Count back" picture: each counter flies to the Take away box, numbered 1, 2, 3, as the frog hops back; "don\'t count 12" tag under the start; CFU "12 − 3. Count back 3 from 12." | all | Take away 2–5 only (all6 C1-04, user decision) |\n| times ("count back 4 times") | CFU "16 − 4. How many times do you count back?" | CFU, Practice, Test | |\n| First number / Second number / Start / Take away (steppers); Show (picker) | Explore | Explore | The old "Direction" picker and "Count one more / back" buttons are gone |\n| Watch again (button) | Explore, after "🐸 One hop" | Explore | |\n| below 10 ("You will go below 10.") | Practice title; Test | Practice, Test | Picture: the hops cross 10 |\n| total ("What is the total?") | Test | Test | Known from MK2 |\n| one more than | Practice step 2 Show me "One hop from 9. One more than 9 is 10." (C1-10) | Practice | |\n\n## Unit 2: Making Ten\n\n| Word or phrase | How it\'s taught | Where it\'s used | Notes |\n|---|---|---|---|\n| break apart (the smaller number) | CFU "6 + 9. Which number do you break apart? … Keep 9 whole. Break apart 6." `MakingTenAndDecomposing.tsx:97–104`; Explore `:285` | all | User rule: always break apart the smaller |\n| keep (the bigger number) whole | CFU `:101–104`; Explore `:285`; Key Idea `:642` | all | |\n| closer to 10 | Look here "Which number is closer to 10?" `:27`; Explore `:285` | Explore, Practice, Test | |\n| fill the ten / make 10 / making ten | CFU "Fill the ten first. Then add the rest."; "7 + 5. Make 10."; Explore picker "Making ten"; Explore line "Fill the ten first. Then add the rest." (all6 E1-02: was "what is left") | all | all6 E1-01: "Make a ten" → "Make 10" in the CFU, Practice and Tests (Unit 5 Test too); "land on 10" → "get to 10". The unit goal still says "Make a ten" |\n| empty boxes | CFU "8 + 6. How many more does 8 need to make 10? Count the empty boxes." `:112–119` | CFU, Practice | *box* = ten-frame cell; see Findings |\n| the rest / add the rest | CFU `:142–145` | all | |\n| number bond / total / parts | Explore "This is a number bond. The top is the total. The two circles are its parts." (all6 E1-10: *whole* was heard as *hole*; aria "Number bond: total N, parts N and N") | Explore | Picture: `../diagrams/PartPartWhole.tsx`; *keep … whole* stays (user-approved) |\n| get to 10 first / past 10 | CFU "13 − 5. Get to 10 first. How many do you take away first? … How many are past 10?"; Explore "Get to 10 first": the frame acts it out on a loop (`GetToTenPlayer`, all6 C1-06); "Take away to get to 10 first. Then take away the rest."; Practice "Start at 10. Take away the rest.", "3 and how many more make 5?" (E1-11, E1-13); Test "Get to 10 first. 13 − 5 = ?" (E1-12) | all | |\n| take away the rest | CFU "3 are gone. Take away the rest of the 5." `:198–201` | CFU, Practice, Test | |\n| same total / move one over / move one back / gets bigger, gets smaller | Explore "Same total": Part + Part = Total boxes; "➡️ Move one over" / "⬅️ Move one back" hop one counter between the parts while the Total stays (all6 C1-06); Practice Show me "Move 2 back: …" when the first number grows (E1-14); Test "6 got bigger. So the box gets smaller." / "6 got 2 bigger. The total stays the same." (E1-15) | Explore, Practice, Test | |\n| Bigger number / Smaller number (stepper labels) | Explore `:271–272` | Explore | |\n| **Used before taught:** ☐ / "What number goes in the box?" | Practice `:597`, `:600`; Test `MakingTenAndDecomposingTest.tsx:162, :189` | Practice, Test | Taught in Unit 6 Explore (`EqualSignAndEquations.tsx:451`); here *box* also means a ten-frame cell |\n\n## Unit 3: Add To and Take From Stories\n\n| Word or phrase | How it\'s taught | Where it\'s used | Notes |\n|---|---|---|---|\n| start / change / end (of a story) | CFU "Sam had 6 apples. He picked 5 more. What is missing? … the story tells the start and the change. The end is missing." `AddToTakeFromWordProblems.tsx:65–72`; StoryStrip picture `../diagrams/StoryStrip.tsx:23`; Key Idea `:551` | all | Replaced *starting amount / result* (review) |\n| missing ("What is missing?") | CFU `:65`, `:110`, `:125`; Explore `:287–293` | all | |\n| at the start | CFU "How many stickers did Leo have at the start?" `:140` | CFU, Practice, Test | Start-unknown stories |\n| add back | Practice "To find the start, add them back." `:533`; Explore `:169` | Explore, Practice, Test | |\n| Add To / Take From (story names) | Explore "This is an Add To story."; button "🔄 Switch to Take From / Add To" | Explore, title | |\n| Change (box tag) / Change: + 3 | Explore frog story and "What is missing?" pictures: the change box is tagged "Change" with "+ 3" / "− 3" in it; "Change — missing!" (all6 E1-16: was "+ Add" / "− Take away") | Explore, CFU show-it, Practice Show me | Matches the answer word "the change" |\n| ▶️ Play / ⏹️ Stop | Explore "What is missing?" carousel | Explore | |\n| begin at the start / go back from the end | Explore "End missing? Add the change to the start." / "End missing? Begin at the start. Take away the change." / "Start missing? Go back from the end. Take away 3." ("Add back 3."); Look here "Begin at the start. Add more."; Test hints "Begin at the start. Add the change." (all6 E1-17) | Explore, CFU, Test | *start* stays the part\'s name; *begin* is the verb |\n| Think about what happens. Did it go up or down? | Key Idea and Practice hint (all6 E1-20: was "Picture the story. Don\'t just look for one word.") | Practice, Key Idea | |\n| went up / went down | Explore `:283`; Practice "Did it go up or down?" `:360` | Explore, Practice, Test | |\n| matches the story | Practice "Which one matches the story?" `:360` | Practice, Test | Choices are number sentences with ☐ (`:388`) |\n| have left / are left | Practice `:468`, `:480` | Practice, Test | *left* = still there only |\n| picked, lost, got, gave away (story verbs) | CFU `:65`, `:110`, `:125`; pools `:330–334` | all | Past/base verb pools (`verbAdd` / `verbAddBase`) |\n| **Used before taught:** ☐ in the choices | Practice "Which one matches the story?" choices "6 + 5 = ☐" `:388`, `:415`, `:440`, `:477`, `:504`, `:529`; Test `AddToTakeFromWordProblemsTest.tsx:300–312` | Practice, Test | ☐ is taught in Unit 6 |\n\n## Unit 4: Put Together and Compare Stories\n\n| Word or phrase | How it\'s taught | Where it\'s used | Notes |\n|---|---|---|---|\n| put together / two parts | CFU "Mia has 4 green buttons and 5 orange buttons. How many buttons in all? … Put the two parts together." `PutTogetherCompareWordProblems.tsx:77–85`; Explore "Put together: two parts make a total." `:273` | all | |\n| total / the total / a part | Explore `:273`, `:358`; Practice "What is missing? … the total / a part" `:454`; Key Idea `:757` | all | |\n| the rest (are animal cards) / count the rest | CFU `:97`; Q3 show-it "Count the rest: 1."; Part-missing picture caption "Count the rest: 1, 2, …" (`JoinAnimations.tsx` `partMissingSteps`, u456 C1-07) | all | Test cluster now "The rest are …" too (E1-04) |\n| split ("You can split 6 many ways.") | CFU `:121`; Explore "Try other green and orange splits." `:321` | CFU, Explore, Practice | From MK2 |\n| compare / match them up / count the extras | CFU "Lily has 9 crayons. Ben has 5. How many more…? Match them up. Count the extras." `:129–135`; Explore "Compare: match them up. Find the extras." `:365`; Key Idea "To compare, match them up. The extras are the gap." `:758`; Practice/Test hints | all | u456 E1-01: was "line them up", said over rows already lined up |\n| how many more / how many fewer | CFU `:129`, `:144` | all | Words point the right way (grade-1.md) |\n| gap / same gap | CFU "Yes! 4 more. 4 fewer. Same gap." `:151`; Explore "The gap" `:375`, "… It is the same gap." `:393` | CFU, Explore, Test | Replaces *difference*; MK4 uses *gap* for a space between pieces |\n| More than / Fewer than | Explore picker `:376–377`: More than acts out the bigger amount missing (the row grows, the extras count on), Fewer than the smaller amount missing (extras ringed 1, 2, 3 …, the other row fills under the rest) (u456 C1-01) | Explore, Practice, Test | |\n| start with the bigger number, take away the smaller / start at 6 | CFU "Which one finds how many fewer? … Start with the bigger number." | CFU, Practice, Test | all6 E1-04: "Start at {n}" when a number follows (Units 3–4 hints and nudges); "Start with the total / the bigger number" only when no number |\n| Which one matches the story? | Practice, every story (all6 E1-25: "Which one finds the answer?" dropped); compare hint "Look at the two rows. Who has more?" (E1-23) | Practice | Choices with ☐ (see Unit 6) |\n| star / heart (stickers); striped / dotted (ribbons) | Practice and Test story pools (all6 E1-22: *plain* was heard as *plane*) | Practice, Test | |\n| Move one to orange / Move one to green | Explore put-together picture (u456) | Explore | |\n| Are there extras? | Explore compare line when both have the same (all6 E1-24) | Explore | |\n| Challenge | Practice optional type "Challenge: tricky compare stories" `:766` | Practice (optional) | Wrong-way compare; no stars |\n| Say it | Explore picker `:371` | Explore | |\n| Part / Total (box tags); Part missing | Explore pictures (u456): tagged boxes "Part" + "Part" = "Total" that join on a loop, and "Part missing? Start with the total. Take away the part." with ▶️ Play (`:358`; the Total tab was dropped, C1-13) | Explore, CFU show-it, Practice Show me | Same words as the "total / a part" row; now role tags |\n| start at the bigger number / start at one part (ties) | Explore read-aloud "Put the two parts together. Start at the bigger number. Count on." `:298`; animated line "Start at the bigger number: 7." | Explore | Same wording as Unit 3\'s Play line |\n| count back (1–3) / count on to … / get to 10 / keep the ten / count on from 10 | Practice and Test help for taking away (u456 C1-02, C2-01 "pick the shorter count", `logic.ts` `takeAwayHelp`): take away 1–3 → "Start at 14. Count back 2."; the part taken is at least what is left → "Start at 8. Count on to 12."; past 10 and crossing the ten → "Take away 3 to get to 10. Then take away 1 more." (picture: the ones crossed out at once, "10!", then count back); 10 or more left → "15 is 10 and 5. Keep the ten. Take 4 from the 5." / "… Count on from 10: 11." (20: "Keep one ten. Take 4 from the other.") | Practice, Test hints, Show me (Units 4–6) | *count back* / *count on* from Unit 1; *get to 10* is Unit 2\'s phrase for adding, now also for taking away (C2-01); *Keep* is Unit 2\'s 🔒 Keep tag |\n| match up the rest | Explore Fewer than: "Ben has 5 fewer. Count 5 extras. Match up the rest." `PutTogetherCompareWordProblems.tsx:251`; Practice `compareSmallerUnknown` hint and Show me (u456 C2-02); Unit Test smaller-unknown hint | Explore, Practice, Test hint | "1 extra" / "4 extras" (E2-01, `logic.ts` `extrasWord`) |\n| take away all … / 0 are left | `takeAwayHelp` "Take away all 7. 0 are left."; Unit 6 `a − ☐ = 0` Show me "Take away all 7. 0 are left. The box is 7." (E2-08) | Practice Show me | |\n| **Used before taught:** ☐ in choices | Practice `:614`, `:626`, `:654`, `:690`, `:735` | Practice | Taught in Unit 6 |\n\n## Unit 5: Fast Facts to 20\n\n| Word or phrase | How it\'s taught | Where it\'s used | Notes |\n|---|---|---|---|\n| fast facts / facts | Practice title "Fast facts" `FluencyFactsWithin20.tsx:320`; Key Idea "Try to know these facts fast." `:546` | Practice, Key Idea, title | |\n| add first / which two do you add first | CFU "4 + 8 + 2. Which two do you add first? … Find two numbers that make 10." `:86–97` | all | |\n| any order / a different order | CFU "Yes! 14. Any order gives 14." `:105–112`; Look here "Try a different order." `:73` | all | |\n| three numbers | Explore picker "Three numbers" `:269`; Practice title `:512` | Explore, Practice, Test | Replaces *addends* |\n| Within 10 / Past 10 (Fact type) | Explore picker `:263–268` | Explore | |\n| turn it around | Practice show-me "Turn it around: 5 + 7 = 12." `:306` | Practice | Order idea (1.OA.3), not named |\n| use the same numbers | Practice hint `:305`, `:363`; Test "Use the same three numbers." `FluencyFactsWithin20Test.tsx:119` | Practice, Test | Fact-family idea, not named |\n| to take away, you can add | Explore "To take away, you can add. 12 − 8. Start at 8. How many more make 12?"; CFU Q5 "14 − 9 = ?" (u456 C1-10); Practice "Add to take away. 8 + ☐ = 12." (all6 E1-27: was "Use adding.") | Explore, CFU, Practice, Test | |\n| Why add 8 + 2 first? 8 and 2 make ☐. | Practice three-numbers step (user request 2026-11-28; all6 E1-26 wording: the step before now says "Yes! Add 8 + 2 first."); wrap-up "You made 10 first." | Practice | |\n| 🔀 Move the numbers around | Explore three-numbers button | Explore | |\n| Adding 0 keeps the number the same. | Explore within-10 outro (all6 E1-27) | Explore | |\n| Start / Count on (box tags) | Explore "Within 10" picture: the bigger number\'s box is tagged Start, the other Count on; Practice "Start" tag on the bigger frame (C1-08); the 12 − 8 picture\'s tag is now "Start" (was "Start at 8", E1-09) | Explore, Practice, CFU | *count on* from Unit 1 |\n| Make 10 / Add first / Then add (box tags) | Explore "Three numbers" picture tags (u456, `JoinAnimations.tsx` `ThreeNumbersPicture`); the third number is blue (`--qd`, C1-09), purple stays the Total | Explore | *make 10* from Unit 2 |\n| make a ten first, then add the rest | Explore "Past 10? Make a ten first. Then add the rest." `:327` (E1-10, Unit 2\'s phrase) | Explore | |\n| How many more? (box tag) | `CountUpTo` picture (`JoinAnimations.tsx`): Explore "12 − 8"; CFU Q5 (14 − 9) show-it; Practice Show me for "Use adding" facts, take-aways that count on (Units 5–6) | Explore, CFU, Practice Show me | No longer used in Unit 4 compare stories: `compareSmallerUnknown` now uses the Fewer than rows (u456 C2-02 / E2-02) |\n| **Used before taught:** ☐ | Practice `:306`, `:362`, `:438`; Test `FluencyFactsWithin20Test.tsx:101` | Practice, Test | Taught in Unit 6 |\n\n## Unit 6: Equal Sign and Number Sentences\n\n| Word or phrase | How it\'s taught | Where it\'s used | Notes |\n|---|---|---|---|\n| = means the same as | CFU "Which one is the same on both sides? … Yes! = means the same as." `EqualSignAndEquations.tsx:100–116`; Explore `:363`; Key Idea `:857` | all | Spoken "the same as" (`:56`, `:64`) |\n| both sides / first side / other side | CFU `:114`, `:202–203`; Explore "Both sides must be the same." and Key Idea "Both sides are the same." (u456 E2-10: "amount" removed) | all | *side* again: MK3 balance side, MK4 shape side, MG1 sign side |\n| add up (each side) | CFU "Add up each side. Try this one." `:146` | CFU, Practice, Test | |\n| true / false ("Is it true?", "Yes, true" / "No, false") | CFU choices `:86–87`, `:64`; Practice title "Is it true?" `:607` | CFU, Practice, Test | Equation true/false only (1.OA.7), spoken as "the same as"; rule true/false removed in review |\n| box / ☐ / "What number goes in the box?" | CFU "7 + 1 = 6 + ☐. What number goes in the box?" `:182`; Explore "A box can hide a number." `:451`; Look here `:82` | all | Voice reads ☐ as "blank" (user decision) |\n| match ("Make both sides match.") | CFU `:202`; Explore `:363` | all | |\n| missing number / Which number is missing? | Practice "Find the missing number" `:729–731`; Key Idea `:858` | Practice, Key Idea | |\n| the first number / the second number / what is left | Practice labels `:724–725`; Test "The box is the first number, not the total." `EqualSignAndEquationsTest.tsx:174, :188` | Practice, Test | Replaces *addend* |\n| number sentence | Unit title `:852` | Title | From MK2 |\n| Flip / Find it / 🙈 Hide a number in a box / 👀 Show the hidden number | Explore buttons (all6 E1-29: was "Show the fourth number"; the stepper is still "Fourth") | Explore | |\n| the total can come first / the box can come first | Explore "The total can come first. Tap Flip."; Look here "The total can come first."; CFU "The box can come first." (all6 E1-30: one phrase) | all | |\n| What goes with 6 to make 11? | CFU and Practice hints (all6 E1-31: was "6 and what make 11?") | CFU, Practice | |\n| Add it up. Are both sides the same? | Practice and Test true/false hint (all6 E1-28: was "Is it really true?") | Practice, Test | |\n| Adding on both sides | Practice title `:556` | Practice | Replaces *operation* (review) |\n| ≠ / Not the same | Explore two-sides picture (u456): when the sides differ, the sign pops a red ≠ with "Not the same" under it, the extras are ringed, and the caption says "Not the same. 9 is not 7." (`diagrams/EqualSides.tsx`) | Explore, CFU show-it | Spoken "is not the same as" (`AnimKit.tsx` `SAY_SIGN`); never "does not equal" (C1-16, E1-13) |\n| first side / other side (box tags) | Explore two-sides picture tags "First side" / "Other side" and captions "First side: start at 6." (u456 E1-12, `EqualSides.tsx`); CFU show-it "6 on one side. 6 on the other side." | Explore, CFU | The unit\'s one name for the sides (was "This side / That side") |\n| No adding needed (9 = 9, 5 + 2 = 2 + 5) | Explore buttons "9 = 9" / "5 + 2 = 2 + 5"; line follows the preset: "No adding needed. 9 is the same as 9." / "No adding needed. Both sides have 5 and 2." `EqualSignAndEquations.tsx` `eq-same` (u456 C1-15, C2-03, E2-06); 9 = 9 picture: one full frame a side, no join, "=" turns green "Same!" | Explore; CFU Q1/Q4 show-it picture; CFU Q4 Look here ("Look here. Look at both sides.") | 9 = 9, not 8 = 8 (Q4\'s own question) |\n| Count them: 1, 2 … (box counters) | Explore box mode caption (u456 C1-05; "count up" stays avoided) | Explore | |\n\n## Unit 7: Adding Ones to a Number\n\nMoved here from Place Value to 120 (then MG2 Unit 5, now MG1) on 2026-11-28. Rewritten 2026-11-29 (u7 round 1, user decision: show BOTH ways on one sticks-and-ten-frame picture, `../diagrams/BaseTenBlocks.tsx` `FillTenPlayer`). Uses from MG1: *stick*, *cube*, *tens*, *ones*, *10 ones make 1 ten*, *count by tens*, *the tens stay the same*; from Unit 1: *start with the bigger number*; from Unit 2: *keep … whole*, *break apart*, *fill the ten*, *the rest*, *empty boxes*, *How many more does … need to make …?*; from Unit 5: *… needs 2 more to make 10*.\n\n| Word or phrase | How it\'s taught | Where it\'s used | Notes |\n|---|---|---|---|\n| Fill the ten / Ones first (the two ways) | Explore way tabs with a small picture each (`WayIcon`), each with its step list (`shared/anim/StepListPlayer.tsx`, 2026-12-04); Practice "Pick a way: Fill the ten, or Ones first." (`AddingTwoDigitOneDigit.tsx` `PICK_SAY`, `WayPick`) | Explore, Practice | The pick is not graded; Tests ask for the answer only |\n| Keep the bigger number whole. Fill its ten if you can. Then add the rest. | Key Idea line 1; Explore key line under the Fill the ten tab; picture caption "Keep 38 whole." | Key Idea, Explore | Unit 2\'s words one ten higher; *bigger* as in Units 1–2. "if you can" keeps it true for 34 + 5 (user decision, u7 round 2 C2-02 / E2-03) |\n| … needs 2 more to make 40 / How many more does 38 need to make 40? / 36 needs 4 more. | Explore caption (gap boxes numbered 1, 2); Practice Fill-the-ten step 1 (same words in every bucket; its done line is "38 + 2 = 40." or, landing on a ten, "36 needs 4 more."); CFU Q2 "24 + 9. How many more does 24 need to make 30?"; Test Q7 `gapToNextTenQuestion` | all | Replaces the Test\'s "Why do you make a new ten?" (C1-11). u7 round 2 C2-01: the done line never states the total early |\n| 5 is 2 and how many more? / 5 is 2 and 3 / 2 of the 5 fill the ten. | Practice Fill-the-ten step 2 and hint; Break apart box caption "5 = 2 + 3"; picture caption "2 of the 5 fill the ten."; CFU Q5 show-it "2 of the 4 fill the ten." | Practice, Explore, CFU | "of", never "from" (u7 round 2 E2-06 / E2-07) |\n| The 4 go in the ten. How many are left? / 0 are left. | Practice Fill-the-ten step 2 when the ones land on a ten (adding 1: "The 1 goes in the ten. How many are left?"); hint "36 needs 4. Do all 4 go in?" (adding 1: "39 needs 1. Look at the empty box."); Show me "The 4 fill the ten. 0 are left."; Explore 36 + 4 step 3 (spoken and listed) and CFU Q4 show-it: "The 4 fill the ten. 0 are left." (adding 1: "The 1 fills the ten. 0 are left."), one step with the hops (step round 1 E1-04: was two steps "All 4 go in. 0 are left." + "The 4 fill the ten."); dashed spot with "0" | Practice, Explore, CFU | Replaces "4 is 4 and how many more?" (u7 round 2 C2-01 / E2-02); the move is said first (u7 round 3 C3-01 / E3-01, C3-02 / E3-02). *left* = still there, from Units 3–4 |\n| 86 needs 4 more. 2 is not enough. / The ten is not full. The tens stay the same. | Practice Fill-the-ten step 1 done line when there is no new ten; the named message for typing the next ten (90); Show me "The 2 go in. The ten is not full." Ones first says "No new ten this time. The tens stay the same." for the same typed 90 | Practice | u7 round 2 E2-04; Ones-first message u7 round 3 E3-03 |\n| A full ten is a new ten. | Explore caption as the full frame slides into a stick; Practice Show me; CFU Q4 show-it | Explore, Practice, CFU | The bridge line (C1-01 / E1-10) |\n| Or add the ones first. 10 ones make a new ten. | Key Idea line 2; Explore key line under the Ones first tab ("Add the ones first. 10 ones make a new ten.") | Key Idea, Explore | |\n| 8 ones and 5 ones. How many ones? / 8 needs 2 more to make 10. 3 more go in. 13 ones. | Practice Ones-first step 1 and its Show me; CFU Q3 "47 + 5. 7 ones and 5 ones. How many ones?" and its show line "2 more go in."; Explore Ones-first step 3 "3 more go in." (1: "1 more goes in."; step round 1 E1-05, was "3 more.") | Practice, CFU, Explore | Unit 5\'s fact solved the Unit 2 way; nothing counts cubes one by one |\n| make a new ten / 10 ones make a new ten. | Practice Ones-first step 2 "13 is 10 and 3. 10 ones make a new ten. How many tens now?" (landing on a ten: "10 ones make a new ten. How many tens now?"); CFU Q3 "12 is 10 and 2. 10 ones make a new ten."; Explore Ones-first step 5 "13 is 10 and 3. 10 ones make a new ten." (landing on a ten: "10 ones make a new ten."). Step round 2 E2-01: was "The 10 make a new ten." (heard as "The ten make a new ten."); step round 1 E1-11, was "10 of them …" | all | The only phrase for regrouping (MG1). Never "The 10 make a new ten." (*ten* the count and *a ten* the stick sound the same) |\n| new stick | Practice Ones-first step 2 Show me "10 ones make a new stick."; CFU Q3 "How many tens now?" show line "Watch: 10 ones make a new stick. 4 tens and 1 more ten is 5 tens." | Practice, CFU | The new stick is green with an orange edge. The step list under these says "new ten": kept or changed is with Mr. Lee (step round 2 E2-05) |\n| 10 or more ones | Test hints "10 or more ones? Make a new ten." | Test | C1-08: the one cutoff phrase; "more than 9", "9 or less", "Past 10" removed |\n| No new ten this time | Explore step "4 and 5 make 9 ones. No new ten this time." (a whole ten first: just "No new ten this time.", since the step before says "The 5 go in."; step round 2 E2-06); Practice wrap-up | Explore, Practice, CFU Q1 | |\n| 5 is not enough to fill the ten. Both ways are the same here: add the ones. | Explore note under the one picture for a problem with no new ten (34 + 5; "Your numbers" like 25 + 4 or 30 + 5) | Explore | Step round 2 E2-02: was "No ten to fill." Practice\'s own words ("34 needs 6 more. 5 is not enough.") |\n| Put the ones together. / The 5 go in. | Explore Ones-first step 2 with no new ten ("Put the ones together.", the Practice hint\'s words; *put together* from Unit 4). A whole ten first (30 + 5): "The 5 go in." (1: "The 1 goes in."; step round 1 E1-07, was "5 ones." twice) | Explore, Practice hint | |\n| 5 of the 9 fill the ten. / 25 + 5 = 30. | Explore Fill-the-ten steps when 4 or more cubes fill the ten ("Your numbers", CFU Q2 show-its): the hops, then the result as its own step (step round 1 C1-08); 2–3 cubes keep one step "2 of the 5 fill the ten. 38 + 2 = 40."; Practice Fill-the-ten step 2 Show me "9 is 5 and 4. 5 of the 9 fill the ten. 4 are the rest." (step round 2 E2-04); CFU Q5 show line "Watch: keep 58 whole. 2 of the 4 fill the ten. 58 + 2 = 60. 60 and 2 more is 62." (step round 2 E2-03; step round 3 E3-01) | Explore, CFU, Practice | A result is never said before the picture shows it |\n| 10 ones made a new ten | Practice wrap-up | Practice | Said only after the steps (C1-03) |\n| 4 tens is 40. 40 and 3 is 43. / 4 tens and 0 ones is 40. | Practice Ones-first total Show me; Explore end caption (C1-07). Landing on a ten, both ways say "4 tens and 0 ones is 40." (u7 round 2 C2-05 / E2-05) | Practice, Explore | "Count the sticks by tens." is the 1st-miss hint only |\n| Don\'t forget the new ten. | Practice diagnose (E1-08), CFU Q4 / Q5 why | Practice, CFU | |\n| Add 5 to the ones, not the tens. / Add 5 to the ones. | Practice diagnose; Test Q9 hint; CFU Q1 / Q5 why (E1-05) | Practice, Test, CFU | |\n| Start with the bigger number: 38. / Which number do you keep whole? / Which number do you start with? | Explore 5 + 38 step 1, as the boxes swap: "5 + 38. Keep the bigger number whole: 38." (Fill the ten) / "5 + 38. Start with the bigger number: 38." (Ones first) (step round 1 E1-06: the problem as given first; the old key line under the picture was removed 2026-12-04); Practice smaller-first step; CFU Q5 "4 + 58 = ?". On the Fill-the-ten way the Show me says "Keep the bigger number whole: 65." | all | Unit 1\'s 🔄 swap idea, one ten higher (C1-04); Fill-the-ten wording u7 round 3 E3-04 |\n| 🔒 Keep / ✂️ Break apart / End (box tags) | Explore, CFU and Practice pictures (`FillTenPlayer`) | all pictures | The Keep tag becomes End when the answer shows |\n| Problem / Your numbers / Start with / Add | Explore controls | Explore | |\n| ⏮ Start over / ◀ Back / ▶️ Play / ⏸️ Pause / Next ▶ / ▶️ Play again / Step 1 of 7 / 🔊 Read this step | Step player buttons (`shared/anim/StepListPlayer.tsx`, 2026-12-04; MG5 Extending\'s words), in Explore, CFU show-its and Practice Show me | Explore, CFU, Practice | Replaces ▶️ Play / ⏹️ Stop |\n| Look here. See the empty boxes. / Watch the rest go in. / Watch the ones. / Watch the ones make 10. / Watch the new ten. / Count the tens, then the ones. / Watch the ten fill. / Find the bigger number. | CFU pointer `say` lines, each followed by the step it opens being read (step round 1 E1-01/-02/-03/-09/-10: the line names what that step\'s picture does and never repeats it). Q2 → 38 + 5 step 2; Q2 "So 24 + 9" → step 6; Q1 → 34 + 5 step 2; Q3 → 38 + 5 Ones first step 2; Q3 "How many tens now?" → 36 + 4 step 4; Q3 "So 47 + 5" → Ones first step 7; Q4 → 36 + 4 step 3; Q5 → 5 + 38 step 1 | CFU | E1-02: they name the picture, not a button |\n| Challenge: adding 9? Add 10. Take 1 back. / Take 1 cube off the new ten. | Explore line; Practice optional "Challenge: adding 9" (`addNineChallenge`, `AddNinePicture`): "45 + 10 = ?", "Take 1 back. 55 − 1 = ?"; the +10 is 10 stacked orange cubes, the top one fades with an ✕ and an orange "9" shows what is left (u7 round 2 C2-03) | Explore, Practice (optional) | No stars, not in Tests |\n| Pick a way. / Both ways work. | Practice pick step and its answer line | Practice | |\n\n## Shell / all units\n\nSame shell words as MK1 (see that list), from `MG2_AdditionAndSubtractionWithin20Lab.tsx:45–481`, with the reviewed early-learner wording: "Solve Mixed problems by yourself. That fills your stars." (`:113`), "Do the check first. Then you can practice." (`:303`), "Only Mixed problems give you stars." (`:327`), "questions from all units" (`:120`). Home "Count on, make 10, solve stories, and learn what = means. Then add ones to a number like 38." (`:89`). The "Look here!" button (shared `CfuPointers.tsx`) speaks each pointer\'s `say` line; the `label` text ("Explore: the number bond and the two number sentences") is only a tooltip.\n\n## Words this lab avoids on purpose\n\nFrom `_planning/reviews/MG2_AdditionAndSubtractionWithin20Lab/` (round-1-english.md E1-06, E1-15, round-2-english.md, summary.md):\n\n| Avoided | Used instead | Why |\n|---|---|---|\n| addend(s) | "the first number / the second number", "part", "three numbers" | Grade-1 teacher word first (E1-06) |\n| sum | "the total" | Teacher word; heard as "some"; was used two ways (E1-15) |\n| difference | "the gap", "how many more" | Grade-1 not-yet word (E1-06) |\n| equation | "number sentence" | Not yet as a word to read (E1-06) |\n| compute, calculation, operation | "add", "Which one finds the answer?", "Adding on both sides" | Later-grade (E1-06) |\n| strategy, method, fluency, bridging, valid, recall | dropped; "Making ten works every time." | Later-grade (E1-01, E1-06) |\n| digit, ones digit, drop | "How many are past 10?" | 1.NBT, not taught here (E1-14) |\n| single digits, boundary | "below 10" | (E1-06) |\n| starting amount, result, beginning | "the start", "the end" | One word per idea (round 1) |\n| count up | "count on" | Unit 1 teaches *count on* (round 2) |\n| pair | "two numbers" | Heard as "pear" (E1-28) |\n| whole (for the bond\'s top) | "the total" | Heard as "hole" beside ten frames (all6 E1-10) |\n| plain (stickers, ribbons) | star / heart, striped / dotted | Heard as "plane" (all6 E1-22) |\n| land on 10, make a ten | "get to 10", "make 10" | One phrase per idea (all6 E1-01) |\n| fourth (button) | "the hidden number" | *fourth* has three meanings (all6 E1-29) |\n| blank (in text) | "box" (text); voice still says "blank" | User decision |\n| Left / Right side of = | "first side / other side", "both sides" | *Left* also means "still there" (round 1) |\n| balance scale, weigh | "the same as" with ten-frame pictures | Picture mismatch; *weigh* heard as *way* (round 1) |\n| "True or false: …" rule statements | one new example | K–1 rule; equation true/false kept for 1.OA.7 |\n| regroup, carry, bundle (Unit 7) | "make a new ten", "10 ones make a new ten" | Not yet in grade 1 (MG1 E1-32, grade-1.md) |\n| digit, two-digit (Unit 7) | "ones", "tens", "a number like 38"; title "Adding Ones to a Number" | Not taught in this lab (MG1 E1-13) |\n| sum (Unit 7) | "38 + 5 = ?", "How many ones?" | Teacher word; heard as "some" |\n| more than 9, 9 or less, past 10 (Unit 7 cutoff) | "10 or more ones", "No new ten this time" | One cutoff phrase (u7 C1-08 / E1-01); "past 10" leaves out 10 |\n| mastered (shell) | "You did it! Now take the test." / "You did it! You passed the test." | Not a 1st-grade word (u7 E1-07, MG1 E2-41) |\n\n## Findings\n\n1. **☐ "box" is used in Units 2–5 but taught in Unit 6.** Unit 2 Practice/Test (`MakingTenAndDecomposing.tsx:597, :600`; Test `:162, :189`), Unit 3 choices (`AddToTakeFromWordProblems.tsx:388` and five more), Unit 4 choices (`PutTogetherCompareWordProblems.tsx:409, :478…`), Unit 5 (`FluencyFactsWithin20.tsx:306, :362, :438`; Test `:101`). The first teaching line is Unit 6 Explore "A box can hide a number." (`EqualSignAndEquations.tsx:451`). MK2 used `?` for the unknown. **Fix:** add one line + picture to Unit 2\'s "Same total" Explore ("The box hides a number.") and its Look-here, or move ☐ teaching to Unit 1/2.\n2. **"Box" means two things in Unit 2.** (all6 round 1: the user keeps *boxes* for ten-frame cells; only the U4 Test\'s "Fill in both boxes." became "Type both numbers.") Ten-frame cell ("Count the empty boxes." `MakingTenAndDecomposing.tsx:116, :458`) and the ☐ unknown ("What number goes in the box?" `:597`) in the same unit. MG1 adds a third (hundred-chart cell). **Fix:** call ten-frame cells "spaces" or "empty spots", keep *box* for ☐.\n3. ~~**≠ shown without teaching**~~ Fixed in u456: the two-sides picture teaches it ("Not the same. 9 is not 7."), spoken "is not the same as".\n4. **"Side" now has four meanings across the early labs:** balance side (MK3), shape side (MK4), equation side (MG2 Unit 6), "the open side" of < > (MG1 Unit 3). Each is picture-supported, so no fix is required here; later labs should say which side ("this side / that side" with the picture), never "left side".\n5. **Number line and ten frame are never named** (number line `CountingOnAndBack.tsx:32–52`, ten frames throughout). Fine for K–1 if later labs also avoid the names; if a later lab says "number line" or "ten frame", it must teach the name first (MK2 already uses "ten frame" untaught in hints).\n6. **Number bond is named once** (`MakingTenAndDecomposing.tsx:303`) and never used again by name. Later labs may assume the picture but should re-teach the word before asking about it.\n7. **Not taught by any earlier lab but needed here, all taught in this lab with a picture first:** *count back* (MK1 used it only in Practice), *hop / land*, *start / change / end*, *gap*, *= means the same as*, *box ☐*. No later-grade words remain in student text (review rounds 1–3).\n</invoke>\n',I=`# MG3 Measurement, Time and Data — vocabulary

Created 2026-12-02 (Step 8); rewritten in round 1 (2026-12-02, fixes decided while Mr. Lee
was away — pending his OK). Grade 1 (K–2 band: 1st-grade first-timers + behind 2nd graders,
audio-first). Words a student hears or reads in Explore (moving pictures + Now you try), the
Check for Understanding, Practice and Tests. One word per idea across the whole lab (Explore,
Check, Practice and Test use the same words).

## Unit 1: Compare Lengths

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| line up the starts | "Line up the starts." (bars slide to one start line) | Explore, CFU 2, Look here, Practice | |
| shortest / longest / in order | "The spoon is shortest." "Put them in order." "Shortest. Middle. Longest." | Explore, CFU 1, Practice, Test | Explore's things (spoon, brush, scarf, bat, flashlight) are never Check choices |
| sticks out / starts late | "The spoon sticks out. Is it longest?" "It sticks out, but it starts late." | Explore, CFU 2 why lines, Practice hints | The "looks longest" trap; the CFU 2 twin keeps it |
| string (use a string) | "Their ends line up. We can't move them. Use a string." (string violet) | Explore, CFU 4, Practice ("Use the crayon. Find it in both pictures."), Test (words only: "Which is longer, the pencil or the key?", round 1 C1-04) | Indirect comparison; CFU 4's ends line up so the string is needed |
| at the top / at the bottom | "Tap a row. Then tap where it goes. Shortest at the top. Longest at the bottom." (Now you try, round 1 E1-02) | Explore | Not "on top": Unit 2 uses "on top" for tiles |
| stops first / goes the furthest | "The shortest one stops first." (MK3's words, round 1 E1-05); Practice hints "Look. Now the starts line up. Which one stops first?" / "…goes the furthest?" (E1-01) | Practice | Not "ends first" (heard as time) |
| Mix up the starts / slide it to the line | Now you try buttons and line: "Tap a bar to slide it to the line." (round 1 C1-20) | Explore | |
| Rod A / Rod B, blocks, extras, how many blocks longer | Explore tab "How many longer" (MK3's rods): "Line up the starts. Count the extras. Rod A is 2 blocks longer." (round 2: "Slide them together" is only Unit 2's) | Explore 3rd tab, CFU 3 and 5 (typed), Practice step 3 | Typed answers are counts, never bar names |

## Unit 2: Measure with Tiles

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| tiles / end to end | "Lay the tiles end to end. Count the tiles." (tiles orange) | Explore, CFU 1–4, Practice, Test | Not "unit tiles" / "units" |
| N tiles long | "The ribbon is 7 tiles long." | Explore, CFU, Practice, Test | The taught sentence frame |
| gaps / on top | "These tiles have gaps." "These tiles go on top of each other." "No gaps." "None on top." | Explore, CFU 2–4, Practice, Test | Not "overlap" anywhere a student sees or hears |
| slide them together / pull them apart / end to end / now the tiles touch | "Slide them together. More tiles fit." "Pull them apart. Count again." "End to end, how many tiles long is the ribbon?" "Now they are end to end." | Explore, CFU 2 step ("Now the tiles touch."), CFU 3 (Yes/No then "End to end, how many…?"), Practice and Test (the end-to-end row is drawn under Sam's tiles) | Replaces "count the marks" (a ribbon N tiles long has N − 1 marks) |
| is not right | "Look at the gaps. 5 is not right." | Explore | |
| Did Sam count right? / Did Sam make a mistake? | Practice title "Did Sam count right?"; step "Did Sam make a mistake?" → "Yes, gaps" / "Yes, tiles on top" / "No, Sam is right." Hint "Look at the tiles. Are there gaps? Are some on top?" Step 2 hint "…Count the tiles in the bottom row." (round 3, 2026-12-02) | Practice, Test (round 1 C1-12: the Test uses Practice's question and buttons) | The title names no answer; every wide clean problem is "Sam is right" (round 1 C1-11) |
| Right! | Praise after a correct "No" (round 1 E1-07: "Right! The gaps make the count wrong.") | CFU 2, 3 | "Yes!" only when the answer was Yes |
| Look at the first ribbon again. | CFU 2 and 3 twins' typed recount (round 3, 2026-12-02) | CFU | |

## Unit 3: Tell Time

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| hands / short hand / long hand | "5 o'clock. A clock has two hands." "The short hand is on 5." (short hand blue, long hand orange) | Explore, CFU 1–5, Key Idea, Practice, Test | Not "hour hand / minute hand" (2nd grade, MG5); no "minutes" questions |
| tells the hour | "The short hand tells the hour." | Explore say line, Look here, CFU 1 + twin, Practice | |
| o'clock / half past | "5 o'clock." → "Half past 5." → "6 o'clock." | Explore, CFU 2–5, Practice, Test | 7:00 is read "7 o'clock" by the voice; never a bare ":00" |
| Read the clock / Set the clock | Practice titles (round 3 E3-45: no "o'clock" / "half past" in the title). Wrong-time reasons: "The hour goes first." "The short hand tells the hour." "The long hand is on 6. That is 30." "The long hand is on 12. That is o'clock." (round 1 E1-10) "Type the hour you found. Then finish the time." Set the clock (round 1 E1-11 / C1-01): "Half past: put the short hand between two numbers. Then the long hand is on 6." Wrong-check reasons: "Not yet. Put the short hand between 4 and 5." / "Not yet. Put the short hand on 7." / "Not yet. Half past: put the short hand between two numbers." / "Not yet. O'clock: put the short hand on a number." | Practice | |
| past / between / not on … yet / the hour is still | "The short hand is past 8." "It is not on 9 yet. The hour is still 8." | Explore (half-past trap), CFU 3, Practice, Test | Replaces "has not got to" and "near 9" |
| we write 5:30 | Moving clock step: "We write 5:30." (the time under the clock rings) | Explore, CFU 5 ("Finish the time: 11 : ☐") | ☐ is read "blank" |

## Unit 4: Sort and Read Picture Graphs

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| sort / row / picture graph | "Watch me sort." Each thing slides into its row. "Count the cats: 1 … 7." | Explore, CFU 1–4, Practice, Test | Not "chart" / "category" |
| match them up / extras / how many more | "Match them up. Look at the extra cats." "Count the extras." "5 more cats than dogs." | Explore, CFU 2, Practice, Test | MG2's word ("match", not "line up": the rows are already lined up) |
| how many fewer | "5 fewer dogs than cats." (the same extras) | Explore, CFU 2 step, Practice, Test | 1.MD.4 "more or less" |
| in all / count on | "Count them all. 6 cats." then 7, 8, 9 on the picture, "9 pets in all." (round 2: 9 pets, not 14) | Explore, CFU 3, Practice, Test | The labels go on across rows (7, 8, 9 …), like the voice |
| fewest / most | Known from MK3 (Explore: "The circles have the fewest."). Here: the sort example's last line "The dogs row has the fewest." (round 1 C1-13, round 2 E2-22) | CFU 4; Practice "Sort and count" last step "Which row has the most?" / "…the fewest?" on the graph the student filled (round 1 C1-08); Test "Which row has the most / fewest?" | "most" is known from K "more" and MK3 |
| N cats are extra | "3 cats match the dogs. 2 cats are extra. 2 more." / "2 cats are extra. 2 fewer dogs." (round 1 E1-12: names the extras' row) | Practice, Test | "1 cat is extra." at 1 |
| hearts | A data group (❤️) | Now you try, Practice, Test | Not "stars": ⭐ means a star earned |

## Words this lab avoids on purpose

hour hand, minute hand, minutes, overlap, unit tiles, units long, category, chart, difference,
classmate, measured (passive), "has not got to", "line them up in your head", capital-letter
stress words (SHORTEST, IN ALL), dash asides, "If … were added" questions, ">" between names.

## Round 2 wording (2026-12-02)
- Unit 3 Practice: "Type the hour. Then finish the time." (no "minutes" box label).
- Unit 3: "The short hand is on 5. It tells the hour." (sweep caption); "The hour is the number it just passed."
- Unit 4: "How many fewer grapes than bananas?" (a different pair from "how many more"); "1 is extra." / "1 more apple" (singulars); "Add 2 more apples."; Practice type "Sort and Read Picture Graphs".
- Unit 1: "the pencil" (names after "the" in Test and Practice).
- Shell: "You did the practice! Take the test to finish this unit." / "You finished this unit. You passed the test." / "Finish the Check above. Then you can practice."

## Round 1 full-lab review fixes (2026-12-03)
- Shell: "Solve each kind of problem 2 times by yourself to fill in your stars. Only Mixed problems count." / "Tap again to clear all stars."
- Unit 4 Now you try: "New things" (not "New group"; "group" means a row there).
- Unit 4 Practice hints: "Find the apples row. Count its pictures." (the Check's words).

## Round 2 full-lab review fixes (2026-12-03)
- Check prompts that listed their buttons now stop at the question (the buttons are read aloud): "Which one is longest?", "Which hand tells the hour?", "Which row has the fewest?"; Practice "Which row has the most?" (E2-19).
- Unit 1: step 3 hint "Look at the long one. Count only the extra blocks." (E2-23); Practice third thing sometimes asks the Test form "Which is shorter, the key or the pencil?" with "We can't tell" (C2-26); the Show me caption ends "So the key is shorter." (E2-24).
- Unit 3: "The long hand is on 6. That is half past." (E2-20); Test clock pick shows 1 / 2 / 3 under the clocks and explains "Clock 3. …" (E2-17).
- Unit 4: "Count each kind. Watch the picture graph fill up." (E2-21); "The dogs row has the fewest." (E2-22).

## Findings

- Round 1 (2026-12-02): "count the marks" removed (gave one less than the length); "has not got
  to" → "is not on … yet"; "No overlaps." → "None on top."; "Stars" group → "Hearts"; unit titles
  shown to students simplified (ids unchanged).
`,K='# Vocabulary — MG1 Place Value to 120\r\n\r\n- **Level:** MG1 · **Lab:** Place Value to 120 (`PlaceValueTo120Lab`) · **Grade:** 1 (K–1 band) · **Standards:** 1.NBT.1–6\r\n- **Written:** 2026-11-18 (first version same day, from the reviewed lab: 3 review rounds + user decisions 2026-11-17); rewritten per unit and checked against the current code. Unit order: 1 Counting to 120 → 2 Tens and Ones → 3 Comparing Numbers → 4 Ten More, Ten Less, and Adding Tens. (2026-11-28: this lab moved from MG2 to MG1, before Addition & Subtraction Within 20; its Unit 5, Adding Ones to a Number, moved to that lab as Unit 7, with its words.)\r\n- **Assumes known from earlier labs:** see `_planning/Grade-K/CountingAndCardinalityLab/vocabulary.md`, `_planning/Grade-K/AdditionSubtractionAndTeenNumbersLab/vocabulary.md`, `_planning/Grade-K/MeasurementAndClassifyingLab/vocabulary.md`, `_planning/Grade-K/ShapesLab/vocabulary.md` (since 2026-11-28 no Grade-1 lab comes first; every word in this list is in the K lists: count, count on, count back, count by tens, how many, more, less, the same, bigger/smaller, add, take away, + − =, total, one more / one less, ten, ones, teen number, make a ten, box ☐, "What goes in the box?").\r\n- **Fixer:** update this list whenever a fix adds, removes or renames a taught word.\r\n\r\nPaths below are relative to `src/pages/math-levels/MG1/PlaceValueTo120Lab/units/`.\r\n\r\n## Unit 1: Counting to 120\r\n\r\n| Word or phrase | How it\'s taught | Where it\'s used | Notes |\r\n|---|---|---|---|\r\n| count on / what comes next | CFU "97, 98, 99. What comes next? … Count on one more from 99." `CountingTo120.tsx:60–66` | all | From MK1 |\r\n| one hundred, 101…120 | CFU "100 comes after 99." `:66`; "What comes after 109?" `:74–80`; "117, 118, 119…" `:107–113`; Key Idea `:553` | all | Spoken "one hundred one" |\r\n| chart | Explore hundred chart; Look here "Explore: the chart" `:27`; Practice "Find 50 on the chart." `:444` | Explore, Practice, Test | Home title says "the hundred chart" (`MG1_PlaceValueTo120Lab.tsx:84`) |\r\n| row ("Which row is 100 in?", "ends the row") | CFU "Which row is 100 in? … 100 ends the row 91 to 100." `:88–99`; Explore "Each row has ten numbers." `:265` | all | Rows end at 10, 20, 30… |\r\n| box (one square of the chart) | Explore "Counting on moves one box right." `:265`; Look here "Count on one box at a time." `:27`; Practice "Count on one box." `:329` | Explore, Practice | Another meaning of *box*; see Findings |\r\n| Next number / Jump to 99 (buttons) | Explore `:245–253` | Explore | |\r\n| start at / start anywhere | Explore "Start at" stepper `:229`; Practice "Start anywhere" `:414`; Key Idea `:552` | Explore, Practice, Key Idea | |\r\n| one less / count back | Practice "What number is one less than 74? … Count back one box." `:338–342` | Practice, Test `CountingTo120Test.tsx:152` | Not in CFU |\r\n| stick (= 10) / cube (= 1) | Explore "A stick is 10. A cube is 1. 10 sticks make 100. Then count on." `:195`; picker labels "Sticks" / "Cubes" `:147`, `:160` | Explore, Practice, Test | Taught again in Unit 2 as "1 ten / 1 one" |\r\n| 10 sticks make 100 / the big group | Explore `:195`; Practice "Count the sticks in the big group." `:494`, "The big group is 100." `:509`; Key Idea `:554` | Explore, Practice, Test | First 10 sticks drawn as one outlined group |\r\n| a new ten | Practice title "A new ten" `:435`; Test choice "A new ten" `CountingTo120Test.tsx:208` | Practice, Test | From MK1 |\r\n| past 100 | Practice "Past 100" `:463`, "Count past 100" `:536` | Practice | |\r\n| **Used before taught:** a new hundred | Test "Is that a new ten or a new hundred? … From 100 to 199 is one hundred." `CountingTo120Test.tsx:207–209` | Test only | Wrong choice + hint; kept by user decision (C1-14), but "a hundred" as a span (100–199) is never taught |\r\n| Next row. / After 100, go to the next row. | Explore Watch carousel (2026-12-01): a marker hops one box a second, 27 → 33 and 96 → 102; "31. Next row." after a row end; tab line "After 100, go to the next row. 101, 102." (anim E1-02) | Explore | captions read aloud as they appear (anim review 2026-12-01) |\r\n\r\n## Unit 2: Tens and Ones\r\n\r\n| Word or phrase | How it\'s taught | Where it\'s used | Notes |\r\n|---|---|---|---|\r\n| stick = 1 ten / cube = 1 one | Explore "A stick is 1 ten. A cube is 1 one." `TensAndOnes.tsx:229`; Look here `:25`; Key Idea `:431` | all | One word each; not *rod*, *unit*, *bundle* |\r\n| ten / tens | CFU "How many tens are in 36? Count the sticks." `:54–61` | all | "1 ten" / "2 tens" agree with the number (`words.ts:6`) |\r\n| one / ones | CFU "How many ones are in 36? Count the cubes." `:69–76` | all | Math word; never "ones" = "those" |\r\n| make a ten (10 ones make 1 ten) | Explore "Make a ten" button `:158`, "10 ones make 1 ten." `:176`; Look here `:26` | Explore | Also used by MG2 Unit 7 (Adding Ones to a Number) |\r\n| count by tens | CFU "Each stick is 10. Count by tens." `:114–121` | all | From MK1 |\r\n| 0 ones / no cubes | CFU "How many ones are in 10? … there are no cubes. That is 0 ones." `:99–106` | all | |\r\n| teen number | Practice title "A teen number" `:341`; Test hint "1 ten and some ones is a teen number." `TensAndOnesTest.tsx:72` | Practice, Test | From MK2 Unit 6 |\r\n| a number like 70 | Practice title "A number like 70" `:354` | Practice | Replaces *decade* |\r\n| backwards / write the tens first | Practice diagnose "That is backwards. Write the tens first." `:382` | Practice, Test | |\r\n| ☐ / What goes in the box? | Practice "36 = ☐ + 6. What goes in the box?" `:408` | Practice | ☐ and "What goes in the box?" from MK2 ("3 + 2 = ☐"). **Gap since 2026-11-28:** the total-first form "36 = ☐ + 6" was explained first by MG2 Unit 6, which now comes after this lab |\r\n| Build the number | Practice title `:368` | Practice | |\r\n| Let\'s build 24. / 24 is 2 tens and 4 ones. / 24 = 20 + 4. | Explore Build a number carousel (2026-12-01): sticks 10, 20, then cubes 21 … 24, then the two sentences; 70: "No cubes. 0 ones." with the empty ones spot ringed | Explore | try-it presets now "Show 15 / Show 80" |\r\n\r\n## Unit 3: Comparing Numbers\r\n\r\n| Word or phrase | How it\'s taught | Where it\'s used | Notes |\r\n|---|---|---|---|\r\n| bigger (the larger number) | CFU "71 and 74. Type the bigger number. … 74 is bigger. The ones told you." `ComparingTwoDigitNumbers.tsx:70–77`; Explore "More tens? Bigger number." `:173` | all | The one word for the larger number |\r\n| signs < = > / the open side faces the bigger number | CFU "31 ☐ 57. What goes in the box? … The open side faces the bigger number." `:55–62`; Explore `:169`; Look here "Explore: the signs" `:28` | all | Sign buttons say "this one" (`:37`) |\r\n| is less than / is greater than / equals (spoken sign names) | CFU show "31 is less than 57." `:61`; "65 equals 65." `:106`; voice reads > as "is greater than" (`shared/tts/mathSpeech.ts:57`) | CFU, Explore, Practice, Test | Spoken names only |\r\n| compare | Practice "Compare 42 and 45." `:339`, `:359`, `:392`; Goal `:402` | Practice, Goal, title | From MK1 |\r\n| more tens / same tens / the ones decide / the tens told you | CFU `:74–92`; Practice "What do you look at next? … The ones decide." `:365–372` | all | |\r\n| Number A / Number B | Explore steppers `:136–137` | Explore | |\r\n| equal (6 tens and 5 ones = 65) | CFU "6 tens and 5 ones ☐ 65" `:100–107` | CFU, Practice | |\r\n| **Used before taught:** biggest | Test "Which is biggest: 72, 75, 71?" `ComparingTwoDigitNumbersTest.tsx:188` | Test only | Practice never asks for the biggest of three |\r\n| **Used before taught:** swapped | Practice title "Tens and ones swapped" `:337` | Practice | Title only; picture carries it |\r\n| **Used before taught:** greater (as the general word) | Goal "Compare two numbers. Greater, less, or equal?" `:402` | Goal (on screen) | List rule: *bigger* is the word; *greater* only inside the spoken sign name |\r\n| Look at the tens. / Look at the ones. / Same tens. / 63 has more tens. 63 is bigger. / 36 has more ones. But 63 has more tens. / 45 is greater than 42. / 53 and 53. Is one bigger? / Same number. Use the = sign. | Explore Compare carousel (2026-12-01; anim review rounds 1–2): 36 and 63, 45 and 42, 53 and 53. Captions are spoken. | Explore | "Look at", not "Match" (E1-04). "Tens come first" is kept for the Unit 2 digit order only (E2-08). Equal pair asks "Is one bigger?" (E2-09). Try-it buttons: "Try 27 and 72 / 58 and 54 / 40 and 40" (E2-15) |\r\n\r\n## Unit 4: Ten More, Ten Less, and Adding Tens\r\n\r\n| Word or phrase | How it\'s taught | Where it\'s used | Notes |\r\n|---|---|---|---|\r\n| 10 more / 10 less | CFU "What is 10 more than 47? Find 47. Go down one row." `TenMoreTenLess.tsx:60–66`; "What is 10 less than 12? … Go up one row." `:74–80` | all | |\r\n| go down / go up one row | CFU `:63`, `:77`; Explore "10 more: go down one row. 10 less: go up one row." `:178` | all | |\r\n| the ones stay the same / only the tens change | CFU `:65`, `:79`; Explore `:178–179`; Key Idea `:335` | all | |\r\n| take away tens / tens are left | CFU "7 tens. Take away 3 tens. How many tens are left?", then on the right "7 tens is what number?" / "3 tens is what number?" / "So 70 − 30 = ?" (CFU check 3, 2026-12-01) | all | *left* = still there; ties tens words to numbers |\r\n| ☐ more / less than | CFU check 4 "94 is ☐ more or less than 104." then "94 is 10 ☐ than 104." (less); same for 114 (more) (2026-12-01) | CFU | up a row is less, down a row is more |\r\n| add tens / "Adding 20 is 2 tens more." | Practice title "Add tens" `:299`; show-me `:304`; Key Idea `:336` | Practice, Key Idea, Test | |\r\n| Ten more or ten less / More / Less / Tens (pickers) | Explore `:142–156` | Explore | |\r\n| moved by ones / move by rows | Practice diagnose "That moved by ones. Move by rows." `:241` | Practice | |\r\n| 10 more. Go down one row. 1 more stick. / 10 less. Go up one row. Take away 1 stick. / Add 2 tens. Go down two rows. / 5 tens − 2 tens = 3 tens. | Explore Watch carousel (2026-12-01): 46 → 56, 46 → 36, 34 + 20 = 54 (anim C1-02), 50 − 20 = 30 | Explore | row words match the CFU hints; "Each stick is 10." is the Look here line for "7 tens is what number?" |\r\n\r\n## Shell / all units\r\n\r\nEarly-learner shell (`MG1_PlaceValueTo120Lab.tsx`): "Tens, ones, and the hundred chart" / "Count to 120. Find tens and ones. Compare. Find 10 more and 10 less." (`:84–85`), "Solve problems by yourself. That fills your stars." (`:113`), "Answer the questions above. Then you can practice." (`:299`), "Only Mixed problems give you stars." (`:327`), "You did it! Now take the test." (`:349`), plus the shared words listed in the MK1 list (Explore / Practice / Test, Check, Enter, Erase, Show me, Look here, Mixed, Module Test). ☐ is shown as a box and spoken "blank" (user decision 2026-11-17).\r\n\r\n## Words this lab avoids on purpose\r\n\r\n| Avoided | Used instead | Why |\r\n|---|---|---|\r\n| digit, two-digit, 2-digit | "the tens" / "the ones"; titles "Comparing Numbers", "Adding Ones to a Number" | Not taught with a picture in this lab (round 2, E2-36) |\r\n| decade, the 30s / thirties | "a number like 70"; ask by row or number | Not a 1st-grade word; "30s" is garbled by the voice |\r\n| regroup, carry, bundle | "make a new ten" | One word per idea; *regroup* is 2nd grade |\r\n| rod, ten-stick, unit, loose one | "stick", "cube" | One word each |\r\n| multiple of ten | "tens", "20, 30, 40" | 4th-grade word |\r\n| tied / break the tie | "The tens are the same." | Idiom |\r\n| sum | "how many ones", "the total" | Sounds like "some"; teacher word first |\r\n| greater / more (for the larger number) | "bigger" | One word per idea (E2-44); *greater* stays only in the spoken sign name |\r\n| true or false | picture questions | No true/false in K–1 |\r\n| blank (in text) | "box" (voice says "blank") | User decision |\r\n\r\n## Findings\r\n\r\n1. **"Greater" in the Unit 3 goal.** "Compare two numbers. Greater, less, or equal?" (`ComparingTwoDigitNumbers.tsx:402`) is on screen and breaks this lab\'s own one-word rule (*bigger*). **Fix:** "Compare two numbers. Which is bigger?"\r\n2. **"Biggest" appears only in the Unit 3 Test** (`ComparingTwoDigitNumbersTest.tsx:188`). Practice never compares three numbers. **Fix:** add a three-number Practice item, or reword "Which one is the bigger one? 72, 75 or 71" — or keep and add *biggest* to Practice first.\r\n3. **"Box" means a chart square in Unit 1 and the ☐ unknown in Units 2–3** (`CountingTo120.tsx:265, :329` vs `TensAndOnes.tsx:408`, `ComparingTwoDigitNumbers.tsx:55`). MG2 already uses *box* for a ten-frame cell too. **Fix:** say "one space" / "one number" on the chart ("Counting on moves one number to the right.").\r\n4. **"A new hundred" (Unit 1 Test, `CountingTo120Test.tsx:207–209`)** uses *hundred* as a span (100–199), which no unit teaches; the hint "From 100 to 199 is one hundred" is a 2nd-grade idea. Kept by user decision C1-14; noted so later labs don\'t assume it was taught.\r\n5. **"Stick" collides with MK4.** MK4 Unit 4 taught "Each stick is one side." (`MK4/ShapesLab/units/BuildingAndCombiningShapes.tsx:43`); here "A stick is 1 ten." Students who did MK4 may hear *stick* as a building straw. **Fix:** rename MK4\'s pieces (see MK4 list Finding 2); this lab keeps *stick*.\r\n6. **Words needed here that no earlier lab teaches, all taught in this lab first:** *row*, *chart*, *one hundred…120*, *stick / cube* as tens/ones, *the signs < = >* and their spoken names, *10 more / 10 less*, *make a new ten*. Unit 1 already uses *stick/cube* in its "How many?" bucket, and Unit 1 Explore teaches them (`CountingTo120.tsx:195`), so they are not used before taught.\r\n7. **Earlier labs taught several names for a ten** (MK1 *group of ten / bundle / frame*; MK2 *ten-group / full ten / loose ones*). This lab\'s *stick = 1 ten, cube = 1 one* is the one to keep; earlier labs should move toward "one ten" and "ones".\r\n</invoke>\r\n',D=`# Vocabulary — MG4 Shapes and Fractions Intro\r
\r
- **Level:** MG4 · **Lab:** Shapes and Fractions Intro (\`ShapesAndFractionsIntroLab\`) · **Grade:** 1 (K–2 band) · **Standards:** 1.G.1, 1.G.2, 1.G.3\r
- **Written:** 2026-12-02 (Step 8 build, while Mr. Lee was away); **updated 2026-12-02** after the round-1 and round-2 fixes (\`_planning/reviews/MG4_ShapesAndFractionsIntroLab/anim-round-1-fixes.md\`, \`anim-round-2-fixes.md\`); **updated 2026-12-03** after the full-lab review round 1 fixes (\`round-1-fixes.md\`). Unit order: 1 What Makes a Shape → 2 Build Shapes → 3 Halves and Fourths.\r
- **Assumes known from earlier labs:** \`_planning/Grade-K/ShapesLab/vocabulary.md\` (MK4, the lab in \`LAB_NEEDS\` for MG4): side, corner, closed, gap, turn, big / small, square, triangle, rectangle, circle, hexagon, cube, cone, cylinder, sphere, solid, flat, join, piece, build, on top. Through MK4: MK1's count, how many, more, the same.\r
- **Colors:** parts only, in Explore, Check and Practice; never in Tests. Sides orange, corners violet, cut parts / pieces blue and orange. Shape names stay plain.\r
- **Fixer:** update this list whenever a fix adds, removes or renames a taught word.\r
\r
Paths below are relative to \`src/pages/math-levels/MG4/ShapesAndFractionsIntroLab/\`.\r
\r
## Unit 1: What Makes a Shape\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| side / straight side | Watch "Count the sides. 1. 2. 3. 3 straight sides." (\`diagrams/MovingPictures.tsx\` StillTrianglePlayer) | Explore, CFU 1 and 4, Practice ("How many straight sides does it have?"), Test | orange; on help the sides light one at a time with numbers (C1-03) |\r
| corner | Watch "One corner opens. There is a gap." (OpenCornerPlayer) | Explore tab, CFU 3 | violet |\r
| closed / not closed / gap | Watch "There is a gap. It is not closed. It is not a triangle." | Explore tab, CFU 3, Practice "Is that right?" and Sort (open triangles), Test Q3 and Q6 | gap from MK4 |\r
| bent / not straight | Watch "One side bends. This side is not straight." | CFU 2 and 3, Practice, Test | one idea: *bent* + *not straight* (no *curved*) |\r
| still a (shape) / it is still a triangle | Watch "Turn it. Make it big. Make it red. It is still a triangle." | Explore, CFU 1 follow-up praise | never inside a question ("Is it still a…?" removed, E1-08) |\r
| What shape is it? | CFU 1 follow-up "What shape is it?" (the voice reads the buttons after it; round 2 E2-30) | CFU, Test Q5 | Check prompts no longer say their choices: the shared Check reads the buttons |\r
| 4 sides, all the same / 2 long sides and 2 short sides | Sentences always say "4 sides, all the same" and "2 long sides and 2 short sides" (Practice help, CFU, Test Q7–Q9); short help labels "4 same sides", "2 long, 2 short" | Practice, Test | one form each (E2-43); no *length*; replaces "square corners" (never taught; E1-09) |\r
| color / size / turn | Explore controls ("Turn it" button, no degrees shown, E1-08); CFU 4 "What makes it a triangle: 3 straight sides, its color, or its size?"; show: "Color and size do not matter. 3 straight sides, closed. That makes a triangle." (E1-02) | all | the lab's red is a real red |\r
| 3 straight sides, closed / It is closed. | The triangle rule says *closed* every time: CFU 4, Practice, Test ("3 straight sides. It is closed.") (E1-02) | all | a rule names every taught part |\r
| What can change? It is still a (shape). / How it is turned / The sides / The corners | Test Q4 choices "The color" / "The size" / "How it is turned" vs "The sides" / "The corners" (E1-04) | Test | replaces "Its turn" |\r
| Go all the way around. Is any part straight? | Circle hint, CFU and Practice (E1-07) | CFU, Practice | used instead of *edge* |\r
| Shape A … E (letters) | Sort pictures and Unit 3 "Look at shapes A and B."; spoken "ay" for a lone A (E1-09, \`shared/tts/mathSpeech.ts\`) | Practice, Test | |\r
| What shape did you build? | Practice build step 2, a name pick (C1-04) | Practice | |\r
| build / sticks / ball | Practice "Use sticks." "Build a shape. It has 3 straight sides. Close it all the way around." (all three targets alike, E3-49; any closed 3-stick loop counts, C3-53) Hint "Join ball to ball, all the way around." (MK4's stick builder) then "How many sticks did you use?" | Practice | 1.G.1 build; the shape is named by its sides (C2-40) |\r
| Sam says: "This is a square." | Practice "Is that right?", Test Q3 | Practice, Test | right claims are positive; "not" only in Sam's wrong claims (E2-40) |\r
\r
## Unit 2: Build Shapes\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| join / make a (shape) | Watch "2 triangles make a square." (\`shared/anim/ShapePlayers.tsx\` ComposePlayer) | Explore, CFU 2, Practice, Test | |\r
| outside sides | Watch "Count the outside sides: 1 … 4"; CFU 1 (house: 5) | CFU 1, Practice "Different parts" and "Can they make it?", Test Q10 | the line inside is not an outside side |\r
| the same rectangle, 2 ways | Watch "2 squares make a rectangle. 2 triangles make the same rectangle." Line: "One rectangle, 2 ways." (TwoWaysPlayer) | CFU 3 follow-up ("Ana made the second one with 2 squares."), Test Q6 | |\r
| house / tall house | Watch tab "A house": "A square and a triangle. The square slides in. The triangle goes on top. They join. A house. Count the outside sides. 1 … 5." (HousePlayer) | CFU 1, CFU 2 (Look here → the house), Practice, Test | square + triangle; rectangle + triangle (picture words) |\r
| half circle / 4 of these | Watch tab "Half circles": "A half circle. Another half circle. They slide together. 2 half circles make a circle. Now 4 parts. 1. 2. 3. 4. 4 of these parts make a circle too." (HalfCirclesPlayer; count aloud C3-59, wording E3-52) | Practice "Same parts" ("Half circles"; "How many parts make this circle?" then "How many of these parts make a half circle?" (2), C3-56), Test Q1 / Q2, Key Idea | 1.G.2 (C2-39, decided while Mr. Lee was away); the 4-part piece is shown, never named *quarter circle* |\r
| part / parts | Practice "Look at part 1 and part 2." (numbered on Show me); Test "Look at one part. Then look at the other part." (no numbers on Test pictures, E2-41) | Practice, Test | *piece* is MK4's word for building blocks; MG4 says *part* |\r
| Same parts / Different parts | Practice kind names (were "Same pieces" / "Mixed pieces", E1-10) | Practice | *part*, not *piece* |\r
| Make this (shape). Tap a shape, then a box. / You made it! | Practice build step for "Same parts" (2-part shapes) and "Different parts" (C1-06); miss: "Not yet. These 2 do not fit." | Practice | *box* here means the drop slot |\r
| Look at this (shape). You will build it. / …build it with 2 shapes. | Practice "Same parts" / "Different parts" stories (round 3 C3-02 / E3-34: the story no longer limits the pair). Wrap-up names the built pair and says *same* / *different* only when true: "2 triangles make this square. Both parts are the same shape." / "A square and a triangle make this house. They are different shapes."; when the picture shows other parts: "2 triangles make it too. This one has 2 rectangles." (C3-01) | Practice | |\r
| Look at the line inside. What are the 2 parts? / The parts are … | Unit 2 Test Q1 and Q3, Module Test (round 3 C3-01: asks about the drawn parts) | Test | was "Which 2 shapes make this …?" |\r
| Watch. (parts) make the (shape). | Build Show me (round 3 C3-03) | Practice | |\r
| You made it! (pair) make it too. | Build step, when the student used another true pair (round 2 C2-01) | Practice | |\r
| Look at the big shape. Find 2 shapes that fill it. | Build hint (round 2 E2-32) | Practice | |\r
| Is it the same? / Is the second one the same (shape)? / First, Second | Practice "2 ways" kind (C1-07): "Look at Ana's shapes. The first one is a …" then "How many parts make the second one?" | Practice, Test Q6 | "Look at the outside, not the lines inside." |\r
| These 2 do not fit. / Put them on the shape. Look for gaps. | Practice "Can they make it?" No explain and hint; Test Q5 (E1-11) | Practice, Test | |\r
| 2 of these parts make a half circle. | Watch tab "Half circles" last step, top half ringed (C1-09) | Explore, Practice | |\r
| Can these 2 shapes make it? | Practice "Can they make it?", Test Q5 | | Yes / No |\r
| solid / on top / bottom / tower | Watch "A rectangular prism. A cone comes down. The cone sits on top. A rectangular prism and a cone make a tower." (round 2 C2-02 / E2-25); Show me labels *top* / *bottom* | Explore tab, CFU 4, Practice "Towers" ("How many solids make this tower?" 2 or 3; then "Build this tower. Tap the bottom solid first.", C1-06), Test | *solid* (not *shape*) in tower questions |\r
| rectangular prism | Watch "A tower" tab opens on it alone: "A rectangular prism." (round 2 C2-02 / E2-25); the sandbox opens with it at the bottom | Explore, Practice, Test | not *box* (Unit 2 uses *box* for the drop slot) |\r
\r
## Unit 3: Halves and Fourths\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| cut / part | Watch "A square. Cut it down the middle. Pull the parts apart." | all | the square is whole until the cut |\r
| equal parts / the same size / not all the same size | Watch "They match. 2 equal parts." / "They do not match."; 2 parts: "One part is bigger. They are not the same size." (E1-13) | all | "not all the same size" when only some parts differ |\r
| match / do not match / put one part on the other | Watch "Put one part on the other part. They match." | Explore, CFU Look here ("Look here. Put one part on the other. See if they match.", E1-21) | one verb: *put* (no *lay*) |\r
| halves / a half / half of the square | Watch "2 equal parts. They are halves. Each part is half of the square." | all | blue in the more-parts tab |\r
| fourths / a fourth / a fourth of | Watch "4 equal parts. Fourths."; Now you try "Each part is a fourth of the circle." | all | orange in the more-parts tab |\r
| quarters | Watch "4 fourths make the whole square. We also say 4 quarters." | Explore tab, carousel line, Key Idea, Practice explain (all "We also say 4 quarters."); Test Q5 "We also say a quarter." | 1.G.3's word, taught as a second name only (Mr. Lee decision 2 while away); one form (E2-42) |\r
| the whole (shape) | Watch "2 halves make the whole square." / "4 fourths make the whole square." | Explore, Key Idea, Practice compare ("How many halves make the whole?"), Test Q9 | |\r
| What is each part? (A half / A fourth) | CFU follow-ups, Practice, Test Q2 and Q5 ("The parts are equal. What is each part?"); the voice reads the buttons after the question (round 2 E2-30, round 3 E3-35) | | no prompt says its choices; "Which one has equal parts?", "Which part is bigger?" alike |\r
| Same size | Check Q4 button, with "A half" / "A fourth" (round 3 E3-36) | CFU | was "The same" |\r
| The cuts can be different. / The other has big and small parts. | "Do both have fourths?" hint and lines (round 2 E2-29), Practice and Test Q7 | Practice, Test | *cut* from "Move the cut" |\r
| More parts make smaller parts. | Watch (SmallerPlayer) "The fourth is smaller. More parts make smaller parts." | Explore tab, CFU 4 praise, Key Idea, Practice wrap-up | one form everywhere |\r
| cover / How many fourths cover a half? | Watch (SmallerPlayer) "Put a fourth on a half. The fourth is smaller. Put on one more fourth. 2 fourths cover the half." | Practice compare (hint "Put a fourth on the half. Put one more fourth on the half."; "Look at the shape with halves. Count its parts.", E1-14), Test Q9, Key Idea | answer 2 (C2-46 / E2-44) |\r
| Move the cut | Explore "Now you try" control, ◀ ▶ with no number (E1-08) | Explore | was "How uneven" |\r
| Which one has equal parts? / Do both have fourths? / Two squares. Each one has 4 parts. | Practice "Equal parts" step 1 (C1-15); Practice "Same size?" two squares (C1-16), Test Q7 (E1-15) | Practice, Test | |\r
| Yes. They are halves. / No. They are not halves. (fourths alike) | Practice "Same size?" step 2; Test Q3, Q6, Q10; Module Test | Practice, Test | the same two buttons in both cases, so no button gives the answer (C3-50) |\r
\r
## Shell / all units\r
\r
| Word or phrase | Where | Notes |\r
|---|---|---|\r
| Check for Understanding | the Explore button | the shared name (was "Quick Check") |\r
| Tap again to clear all stars | progress reset | *tap*, not *click* (iPad) |\r
| Learn what makes a shape. Build new shapes. Cut shapes into equal parts. | hero | |\r
\r
## Words this lab avoids on purpose\r
\r
*piece* (Unit 3: *part*), *slice*, *quarter circle* (the 4-part piece is shown, never named), *length*, *ringed*, *square corner*, *curved*, *lay*, *uneven*, *compose / decompose*, *attribute*, *true / false*, *NOT* questions, *Quick Check*, *edge* ("go all the way around" instead, E1-07), *pizza* (removed: "Two circles, the same size.", E1-22), *Its turn* (E1-04), *box* for a solid.\r
\r
## Findings\r
\r
- Round 1 (2026-12-02): E1-03 / E1-09 / E1-14 / E1-20 / E1-21 / E1-22 / E1-26 / E1-27 / E1-31 fixed as above. 1.G.2 names half-circles and quarter-circles; they are not in the lab now (decision 3 while Mr. Lee was away) — a later round could teach them with a picture.\r
- Round 2 (2026-12-02): half circles are back, taught in the "Half circles" Watch tab (C2-39, decided while Mr. Lee was away); E2-39 / E2-40 / E2-41 / E2-42 / E2-43 / E2-44 / E2-47 / E2-48 as above; added *stick*, *ball*, *house / tall house*, *cover*, *top / bottom*.\r
- Round 3 (2026-12-02): E3-49 (build sentences), E3-52 (4-part circle wording), E3-53 (*pizza*), C3-50 (Yes/No button wording), C3-56 (half-circle count), Towers title, "A rectangle has 4 sides.", "This is a square. It has 4 sides, all the same."\r
- Full-lab round 1 (2026-12-03): E1-02 (*closed* in the triangle rule), E1-04, E1-07, E1-08 (no numbers on controls), E1-09 (lone letter A spoken "ay"), E1-10 (*Same parts* / *Different parts*), E1-11, E1-13, E1-14, E1-15, E1-21, E1-22 (no *pizza*); added *rectangular prism*, the "2 ways" kind (*First* / *Second*), build steps ("Make this …", "These 2 do not fit."), "What shape did you build?".\r
- Full-lab round 2 (2026-12-03): *rectangular prism* taught in the Watch "A tower" tab (C2-02 / E2-25); Check prompts drop their spoken choice lists (E2-30); E2-26, E2-27 ("The second one is a rectangle."), E2-28 (wrap-ups: verdict, count, reason), E2-29 (*cuts*, "have fourths"), E2-31, E2-32, E2-33 ("We also say 4 quarters." everywhere).\r
- Full-lab round 3 (2026-12-03): C3-01 (Test asks "What are the 2 parts?"), C3-02 / E3-34 (stories don't limit the pair; wrap-ups name it), C3-03 ("Watch. … make the …"), C3-04 (sandbox house takes a rectangle body), E3-35 (no spoken choice lists in Practice/Test prompts), E3-36 ("Same size").\r
`,Q='# Vocabulary — MG5 Even/Odd & Arrays\n\n- **Level:** MG5 · **Lab:** Even/Odd & Arrays (`EvenOddAndArraysLab`) · **Grade:** 2 · **Standards:** 2.OA.3 (Units 1–2), 2.OA.4 (Units 3–4)\n- **Written:** 2026-12-03 (round-0 build list), rewritten 2026-12-03 in the board format after the round-1 fixes (E1-03); line refs refreshed after the round-3 fixes (E3-59), checked against the current code. Unit order: 1 Odd or Even → 2 Equal Addends → 3 Arrays: How Many in All? → 4 Arrays and Equations.\n- **Assumes known from earlier labs:** MG2 Add/Subtract Within 20 → MG1 Place Value to 120 → MK lists (`_planning/Grade-1/…/vocabulary.md`, `_planning/Grade-K/…/vocabulary.md`): count, count on, how many, in all, the same, add, +, =, total, number sentence, ☐ / box (spoken "blank"), row (MG1 chart rows), double (MG2), part, top / bottom.\n- **Fixer:** update this list whenever a fix adds, removes or renames a taught word.\n\nPaths below are relative to `src/pages/math-levels/MG5/EvenOddAndArraysLab/` (`Frames.tsx` = `diagrams/Frames.tsx`; unit files in `units/`).\n\n## Unit 1: Odd or Even\n\n| Word or phrase | How it\'s taught | Where it\'s used | Notes |\n|---|---|---|---|\n| pair / pairs / "A pair is 2." | Explore first caption "8 counters. A pair is 2. Pair them up." `Frames.tsx:287`; pairs outlined in light blue, "Pairs: 1, 2, 3, 4" `:288`; Now you try "Make a pair" button `DeterminingOddAndEven.tsx:295–330` | all | Spoken like *pear*; always said over two outlined counters, no fruit anywhere in the lab |\n| Pair them up. / Make a pair | Explore captions `Frames.tsx:287`; Now you try (the student pairs, round 1 C1-01) `DeterminingOddAndEven.tsx:324`; CFU / Practice prompts "Pair them up. How many pairs?" | all | |\n| partner / no partner | CFU nudge "Look for a counter with no partner." `DeterminingOddAndEven.tsx:91`; wrong-answer "Does every counter have a partner?" `:121`, `:214` | CFU, Practice | |\n| left over / none left over / 1 is left over | Explore "4 pairs. 1 is left over." with a violet ring `Frames.tsx:291–292`; key idea `DeterminingOddAndEven.tsx:474` | all | Violet word in Explore / CFU / Practice; plain in Tests |\n| even | "None left over." → "8 is even." Explore `Frames.tsx:292–306`; key idea `:474` | all | Also means "the same" in everyday English; here always tied to "none left over" |\n| odd | "1 is left over." → "9 is odd." Explore; key idea `:474` | all | Also means "strange"; the picture always shows the ringed counter |\n| Mix them up. / Pair them again. / Still 12. | Explore tab "Mix them up" `Frames.tsx:368–395`; Look here `DeterminingOddAndEven.tsx:48`; CFU 3 show-it "We did not add any. We did not take any away." `:155` | Explore, CFU, Practice ("Sam mixed up his counters."), Test | Key idea "Odd stays odd. Even stays even." `:475` |\n| skip count by 2s | Explore tab "Skip count by 2s" `DeterminingOddAndEven.tsx:276`; captions "Skip count by 2s: 2, 4, 6" `Frames.tsx:445–448` | Explore | Round 1 (E1-04): one name, as in Units 3–4. Spoken "twos" |\n| last digits / end in 0, 2, 4, 6 or 8 | Explore tab "Look at the last digits." `Frames.tsx:451`; "Even numbers end in 0, 2, 4, 6 or 8." `:458`; "Not sure? Pair them up." `:463` | Explore | Noticed from the pairs, never the reason (Mr. Lee decision 2) |\n| counter / counters | Explore "8 counters."; Now you try "Pick how many counters." beside the "Counters" stepper `DeterminingOddAndEven.tsx:343` (round 2, E2-49) | all | "1 counter" (round 1, E1-07) |\n| rows of 5 / "The last one in a row can pair with the next row." | Practice step-1 hint, only when the counters are drawn in rows of 5 (larger groups, and small groups of 6+, about half the time; round 3, C3-01 / C3-03 / E3-55) `DeterminingOddAndEven.tsx:413`; after a wrong try the picture keeps the rows of 5 and draws each pair, with a line from the end of a row to the start of the next (`rowsPairedFrame`, `Frames.tsx:331`) | Practice (rows of 5 also on the Test and Checks 2 and 4) | Replaces "Pair across the rows too." (*across* means along a row in Units 3–4) |\n\n## Unit 2: Equal Addends\n\n| Word or phrase | How it\'s taught | Where it\'s used | Notes |\n|---|---|---|---|\n| Split each pair. | Explore 12: each pair splits, top blue, bottom orange `Frames.tsx:506`; CFU nudge "Count the pairs. Split each pair. 1 goes on top. 1 goes below." `EvenNumbersAsEqualAddends.tsx:41` | all | |\n| addend / addends | Explore "6 and 6 are the numbers we add. They are addends." `Frames.tsx:540` (round 1, E1-21) | Units 2 and 4 | New in 2nd grade |\n| equal addends | Explore "They are equal addends." `Frames.tsx:541`; key idea "7 and 7 are equal addends. They are the same. 14 = 7 + 7." `EvenNumbersAsEqualAddends.tsx:654` | all | |\n| double | Explore "6 + 6 is a double." `Frames.tsx:542` (round 1, C1-15) | Explore | From MG2 doubles |\n| splits into equal addends / Can it split? | Key idea "An even number splits into equal addends." `:655`; Practice title "Can it split?" `:586`, `:615`; prompt "Can 15 split into equal addends?" `:549` (words-only step 1 explains with the reason only: "Yes. 16 is even." / "No. 15 is odd." `:561`, round 3 E3-53); Test `EvenNumbersAsEqualAddendsTest.tsx:97`, "Which number splits into equal addends?" | Practice, Test, key idea | Round 1 (E1-18): replaces "Can 7 be two equal addends?" |\n| first part / second part | CFU "Type the first part." `:179`, `:197`; "Type the second part." | CFU | Blue / orange words |\n| top row / bottom row | Explore tab 6 + 8: "The bottom row has 2 more." (`fixFrames`); "Move some from the bottom row up." `EvenNumbersAsEqualAddends.tsx:185`, `:203` | Explore, CFU, Practice | |\n| Fix it. / Make them the same. | CFU 2 "Make them the same. 10 = ☐ + ☐." `:197`; Practice "Fix it. 16 = ☐ + ☐. Use equal addends." `:515`; Test "Lee wrote 12 = 5 + 7. 5 and 7 are not the same. Fix it." | CFU, Practice, Test | |\n\n## Unit 3: Arrays: How Many in All?\n\n| Word or phrase | How it\'s taught | Where it\'s used | Notes |\n|---|---|---|---|\n| array | Explore first caption "This is an array. 3 rows. 4 in each row." (`arrayAddFrames` intro) and key line `RectangularArraysFindingTotal.tsx:333` (round 1, E1-27); key idea `:692` | all | |\n| row (goes across) | Explore rows example (blue bands); CFU nudge "A row goes across." | Units 3–4 | Blue |\n| column (goes up and down) | Explore columns example (orange); Look here "A column goes up and down." `:68`; key idea `:692` | Units 3–4 | Orange |\n| in all / total / Same total. | "12 in all." Explore; "Same total. Different picture." Turn it; CFU 3 "Do picture A and picture B have the same total?" `:236` | all | Violet |\n| skip count by 2s / 5s | Explore key line "Add 4 for each row. Skip count by 4s: 4, 8, 12. 12 in all." `:333` (round 2, E2-51); help lines use "Skip count by" only for 2s and 5s, else "Add 4 for each row: 4, then 4 more …" (round 1, C1-11) | Explore, CFU, Practice | Spoken "twos", "fours", "fives" through `Ns` (`Frames.tsx`, round 1 E1-01) |\n| rows of ("3 rows of 4") | Explore Turn it tags; key idea `:694` | Units 3–4 | Used instead of "groups of" |\n| Turn it. / picture A, picture B | Explore Turn it: "Put them side by side. Picture A and picture B.", "Add the rows of picture A. 4 + 4 + 4 = 12.", "Picture A has 3 rows. Picture B has 4 rows." (`turnFrames`); Practice title "Picture A and picture B" (round 3, E3-56; the Practice list label stays "Turn it") `RectangularArraysFindingTotal.tsx:597`, "Picture A is 3 rows of 4. Picture B is 4 rows of 3." + "Do picture A and picture B have the same total?" `:625` / "Are picture A and picture B the same picture?" `:634` (round 2, C2-03; round 3, E3-58; "Turn picture A. You get picture B." in the turned explain) `turnedProblem`; Test `RectangularArraysFindingTotalTest.tsx:110–126` | Explore, CFU, Practice, Test | Round 1 (E1-02): never a lone "A" (voice may say "uh") |\n| Same picture. / Different picture. | Turn it last caption; CFU 3 "Are picture A and picture B the same picture?" `:246`; Practice `:634`; Test sameTotal "Are they the same picture?" `RectangularArraysFindingTotalTest.tsx:123` (round 3, E3-58: replaces "look the same?"). When picture B has the same number of rows as A but a different row (round 3, C3-04), the help is "Count one row in each picture." / "Picture A has 4 in each row. Picture B has 5." | CFU, Practice, Test | |\n| square / squares | CFU "How many squares in each row?" | all | |\n\n## Unit 4: Arrays and Equations\n\n| Word or phrase | How it\'s taught | Where it\'s used | Notes |\n|---|---|---|---|\n| equation / number sentence | Explore rows example last frame "This is an equation. 3 + 3 + 3 + 3 = 12. It is a number sentence." (round 2, E2-43) (`arrayAddFrames` eqWord) and key line `ArraysAsEqualAddendEquations.tsx:332`; key idea `:689` (round 1, E1-33) | title, Practice ("Write an equation."), Test | 2.OA.4 says "write an equation"; earlier labs said *number sentence* |\n| addend (one for each row) | Look here "Each row gives one addend." `:57`; Practice "Each row gives one addend. How many rows?" `:470` (round 1, C1-10; round 2, E2-44); "Is Lee right?" step 1 explain "Yes. Each row gives one addend." / "No. One addend for each row." `:653` (round 3, E3-54); key idea `:690` | all | The addend is how many in ONE row; the count of addends is the rows |\n| Each 4 is a row. / Build it. | Explore tab "Build it. Each 4 is a row." (`buildFrames`, tab `:345–347`); Look here `:59` (round 1, E1-36) | Explore, CFU | |\n| Row 2: 3 more. | Explore rows example captions | Explore | |\n\n## Shell / all units\n\nGrade-2 shell (`MG5/MG5_EvenOddAndArraysLab.tsx`): title "Can everyone find a partner?" and "Pair up to find odd and even. Split even numbers into equal addends. Add the rows of an array." (`:87–88`), "Tap again to clear all stars" (`:456`, round 1 E1-05), plus the shared words (Explore / Practice / Test, Watch, Now you try, Check, Show me, Look here, Try one like it, Mixed, Module Test). ☐ is shown as a box and spoken "blank". Story names: Sam, Mia, Ana, Lee (E1-06: Lee kept, Mr. Lee to decide).\n\n## Words this lab avoids on purpose\n\n| Avoided | Used instead | Why |\n|---|---|---|\n| multiply, times, ×, product, factor | "rows of", "add the rows", equal addends with + | 2.OA.4 is addition; *multiply* is 3rd grade |\n| groups of | "rows of" | One word per idea; arrays only |\n| remainder, divisible | "left over" | 3rd–4th grade words |\n| whole (for the total) | "all of them", "in all" | Heard as *hole* (E1-19) |\n| "Count by 2s" | "Skip count by 2s" | One name for one idea (E1-04) |\n| "A has 10" (lone letter) | "Picture A has 10" | The voice can read a lone "A" as "uh" (E1-02) |\n| 1s–9s spoken as "four s" | `Ns` span: "4s" on screen, "fours" to the voice | Until shared `mathSpeech.ts` maps 1s–9s (E1-01) |\n\n## Findings\n\n1. **"Pair" sounds like "pear".** Always said over two outlined counters; no fruit in the lab. Check on the iPad voice.\n2. **"Skip count by 4s" in Explore** (Mr. Lee decision 3) is shown with the running total 4, 8, 12; help lines only say "skip count" for 2s and 5s (grade-2 skip counts), else "Add 4 for each row".\n3. **Lone "A" / "B" still on picture letters and choice buttons** ("Which one shows a column? A, B or C?", button letters). Mid-sentence and on buttons these are usually read "ay"; check on the iPad.\n4. **"equation" is now taught once** in Unit 4 Explore ("It is a number sentence."); earlier labs use *number sentence* only.\n5. **Tab labels are plain strings:** "Skip count by 2s" (Unit 1 tab) has no spoken override; if "Read all" reads tab labels, the voice may say "2 s" there until the shared fix.\n',B=`# Vocabulary — MG5 Extending Addition & Subtraction ("Adding and Subtracting to 1000")\r
\r
- **Level:** MG5 · **Lab:** Extending Addition & Subtraction (\`ExtendingAdditionAndSubtractionLab\`) · **Grade:** 2 · **Standards:** 2.OA.2, 2.NBT.5–9, CA 2.NBT.7.1\r
- **Written:** 2026-12-03, from the round-0 rebuild (approved mockup + Mr. Lee's decisions in \`_planning/reviews/MG5_ExtendingAdditionAndSubtractionLab/look-2026-12-03.md\`). Unit order: 1 Fast Facts to 20 → 2 Add or Subtract 10 or 100 → 3 Adding Two-Digit Numbers → 4 Adding and Subtracting Within 1000 → 5 Why It Works.\r
- **Assumes known from earlier labs:** \`_planning/Grade-1/AdditionAndSubtractionWithin20Lab/vocabulary.md\` (make a ten, think addition, count on, fact family), \`_planning/Grade-1/PlaceValueTo120Lab/vocabulary.md\` (tens, ones, a new ten, 10 more / 10 less), \`_planning/Grade-2/PlaceValueTo1000Lab/vocabulary.md\` (hundreds, big square / stick / cube, the place frame "4 hundreds, ☐ tens and 3 ones", count by 10s and 100s, *digit* / "3 digits", *worth* ("What are 7 tens worth?")). Round 1 (E1-04): *digit* is known from Place Value to 1000 (used in "Adding Two-Digit Numbers").\r
- **Fixer:** update this list whenever a fix adds, removes or renames a taught word.\r
- **Round 1 fixes (2026-12-03):** *digit*, *worth* and *make sense* listed as known / taught; *side by side*, *flip*, *in his head*, *dashed* and "Did the number change?" moved to "avoids"; Practice uses the Check's new-tens frame; Unit 4 adds "What do you break first?" and "Are there enough tens?" to more Practice; Unit 5 Practice adds "What did Mia forget?".\r
- **Round 2 fixes (2026-12-03):** "What do you break first?" → "Do you need to break something first?" (Yes, a ten / Yes, a hundred / No; E2-02); "What did Mia forget?" → "What went wrong?" with choices checked against the numbers (E2-01); "Fill its ten" → "Make 10 first" (E2-08); "14 ones make a new ten" → "14 ones is 1 ten and 4 ones" (E2-13); "Now there is 1 hundred." / "Now there are no tens." (E2-03); "gets" (one tense) in every claim (E2-12); new Practice step "How many ones / tens are there now?" in every take-away (C2-01); "Did the amount change?" now also judges someone's trade (C2-06).\r
- **Round 3 fixes (2026-12-03):** someone's trade is now a claim: "Ana makes a new ten. She writes 5 tens and 8 ones. Is she right?" (C3-01 + E3-02; "Did the amount change?" is back to the Check only); a wrong claim's wrap-up "Ana made a mistake. A new ten keeps the amount: 48."; the take-away re-count steps name the step before ("No need to break. How many ones are there?" / "Break a ten. How many ones are there now?", same for tens; E3-01); "Her answer is 10 too small." is now also said in the explain (E3-03).\r
\r
Paths below are relative to \`src/pages/math-levels/MG5/ExtendingAdditionAndSubtractionLab/\`. Colors: hundreds green, tens blue, ones orange, violet for pieces that move / are new / are broken (\`diagrams/easColors.tsx\`, \`diagrams/Moves.tsx\`).\r
\r
## Unit 1: Fast Facts to 20\r
\r
Not rebuilt (Mr. Lee's decision 6: \`units/WithinTwentyFluency.tsx\` and its Test are untouched). Its words are MG2's (make a ten, think addition, count on, fact family). It is the only unit that still uses \`<select>\` answers.\r
\r
## Unit 2: Add or Subtract 10 or 100\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| 1 more ten / 1 more hundred | Explore pair 463 + 10 \\| 463 + 100: violet stick / big square slides in, caption "1 more ten." (\`diagrams/Moves.tsx\` shiftFrames) | Explore, Check show-its, Practice Show me | |\r
| Only the tens change / Only the hundreds change | Explore end caption + narration (\`units/MentalMathTenHundred.tsx:228\`) | Explore, Check Q1, Practice explain | |\r
| Which place changes? | Check Q1 pick (hundreds / tens / ones) \`units/MentalMathTenHundred.tsx:76\`; Practice \`:440\`; Test \`MentalMathTenHundredTest.tsx:54\` | Check, Practice, Test | Option words colored by place (not in Test) |\r
| 10 tens make a new hundred | Explore tab 395 + 10; Check Q2 (290 + 10) | Explore, Check, Practice (cross buckets) | Same words as Units 3–4 |\r
| How many hundreds are there now? | Practice cross / edge buckets \`:419\`; Test \`MentalMathTenHundredTest.tsx:97\` | Practice, Test | Replaces "How many tens are in N?" (banned) |\r
| No tens / 1 hundred is 10 tens | Explore tab 402 − 10; Check Q3 (604 − 10) | Explore, Check, Practice | Leads into Unit 4's "Break a hundred" |\r
| 10 hundreds make 1000 | Explore tab "900 + 100" (round 1, C1-11a); Now you try reaches 1000 | Explore, Practice edge, Test | |\r
| Is Sam right? / Sam finds 463 + 10. | Check Q4 (type 486 + 100 first, then judge); Practice claim bucket ("Sam finds …", round 1 E1-05); Test claimQuestion | Check, Practice, Test | Story never prints the right answer before it is typed |\r
\r
## Unit 3: Adding Two-Digit Numbers\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| Add the tens / Add the ones | Check prompts "Add the tens: 40 + 30 = ☐" (blue / orange); Practice steps | Check, Practice, Test hints | |\r
| Put the tens together / Put the ones together | Explore captions: sticks and cubes slide into one pile (\`diagrams/Moves.tsx\` addFrames) | Explore, Show me | |\r
| Tens: 30 + 20 = 50. Ones: 8 + 5 = 13. 50 + 13 = 63. | Written work under every picture (Explore 38 + 25) | Explore, Check done, Practice explain | Mr. Lee's decision 3 |\r
| 10 ones make a new ten / a new ten | Explore 38 + 25 and 16 + 27 + 19 (violet bundle) | all | From MG1/MG2 |\r
| 10 more ones make another new ten | Explore 16 + 27 + 19 (22 ones) | Explore, Practice manyOnes | |\r
| ☐ new tens and 3 ones | Check Q3 "23 ones make ☐ new tens and 3 ones." | Check, Practice manyOnes (same frame since round 1, C1-14), Test newTensQuestion (same frame) | Never 22 or 33 ones (the frame would print the answer) |\r
| Find a ten first / Look at the ones. Which two make 10? | Explore tab 23 + 15 + 17 + 25; Check Q4 pick; Practice findTen | Explore, Check, Practice, Test | Make-a-ten from MG2. Round 1 (E1-09): *ones* is never a pronoun ("Which ones make 10?" is gone) |\r
| Keep 7 whole. Make 10 first. Then add the rest. | MG2's make-a-ten words, as the hint for two ones over 10 (round 1, C1-12; round 2, E2-08: was "Fill its ten") | Check, Practice hints (Units 3–5) | Count on only when the ones make 10 or less |\r
| 10 ones make a new ten. Then 10 more ones make another. | Hint for "☐ new tens" (round 2, E2-09: was "Make a ten from each 10 ones") | Check Q3, Practice manyOnes | 20 / 30 ones: "30 ones make ☐ new tens." (no "and 0 ones", E2-10) |\r
| Count the new ten too | Wrong-answer reason (total − 10) | Check, Practice | |\r
| You wrote 7, then 13. | Wrong-answer reason for 713-type answers (round 1, E1-02; was "side by side") | Check, Practice | |\r
\r
## Unit 4: Adding and Subtracting Within 1000\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| Add the hundreds / Hundreds: 200 + 100 = 300 | Explore 256 + 137; Check Q1 | all | Green |\r
| 10 tens make a new hundred | Explore tab 275 + 148 | Explore, Practice add3Both | |\r
| Take away the ones / tens / hundreds | Explore 352 − 127; Practice steps | Explore, Check, Practice | "take away" (not "subtract") in student text |\r
| Not enough ones / Are there enough ones to take away 7? | Explore caption "Only 2 ones. Not enough."; Check Q2 pick (62 − 27) | Explore, Check, Practice sub2, Test enoughOnesQuestion | Yes/No balanced in Practice and Test. "No ones. Not enough." when there are 0 |\r
| Are there enough tens to take away 5 tens? | Explore caption "Only 2 tens. Not enough." (352 − 127 has none; 305 − 127, Practice sub3 / sub3BreakHundred) | Practice | Round 1 (C1-03): asked in sub3 too, Yes or No by the numbers |\r
| Not 7 − 2. Break a ten. Then do 12 − 7. | Wrong-answer line for the "take the small one from the big one" mistake (round 1, C1-06 / E1-14; was "Do not flip them") | Check Q2, Q3; Practice | Names the wrong fact, then the right one, in operation order |\r
| Start at 12. Take away 7. | Hint for the ones (round 1, E1-16; was "Take 7 away from 12") | Check, Practice | Operation order |\r
| Break a ten into 10 ones / 1 ten is 10 ones | Explore 352 − 127 (violet stick turns into 10 cubes) | all | Replaces "borrow" |\r
| No tens. Break a hundred into 10 tens. / 1 hundred is 10 tens | Explore tab 305 − 127; Check Q3 (403 − 158) | all | |\r
| Do you need to break something first? (Yes, a ten / Yes, a hundred / No) | Check Q3 step 2; Practice sub3 (a ten / No) and sub3ZeroTens (a hundred) | Check, Practice | Round 2 (E2-02): was "What do you break first?" (it took for granted that something breaks) |\r
| Break a ten. How many ones are there now? / No need to break. How many ones are there? (tens: Break a hundred. … / You broke a ten for the ones. … / No need to break. How many tens are there?) | Practice: asked in every take-away, broken or not (round 2, C2-01) | Practice | After a break: "4 ones and 10 more is 14 ones."; no break: "No need to break. Still 8 ones." Round 3 (E3-01): the prompt names the step before, so "now" has one reading; typing the take-away result → "Do not take away yet. Count the ones." |\r
| You broke a hundred. Now there is 1 hundred. / Now there are no tens. | Wrong-answer reasons (round 2, E2-03) | Check, Practice | The verb agrees; never "there are 1" / "there are 0" |\r
| 403 = 4 hundreds, ☐ tens and 3 ones | Check Q3; Practice sub3ZeroTens (any of the three places, round 1); Test enoughOnes explain ("62 = 6 tens and 2 ones", E1-19) | Check, Practice, Test | PV place frame. "the empty spot" (was "dashed spot") |\r
| close to (a hundred) | Explore tab "About how much?" (two number lines, a dot, the near end ringed) | Explore, Check Q4, Practice estimate, Test ("Each number is close to a hundred. Add those hundreds.") | Never "round" (decision 4) |\r
| About how much? / About 700 | same | same | The estimate is never shown before it is asked |\r
| Does it make sense? / No. It is too big. / No. It is too small. | Check Q4 step 3; Explore tab "Too big? Too small?" (178 + 409: Ben gets 887, too big; Sam gets 287, too small; round 1 C1-11b, round 2 C2-12 / E2-05); Practice estimate ("Ana adds … and gets …"); Test makesSenseQuestion | Explore, Check, Practice, Test | 3 answers, a third each. *make sense* is taught here. Round 2 (C2-02): a "Yes" answer is always close to the estimate by the "Which hundred is it close to?" rule |\r
\r
## Unit 5: Why It Works\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| the same amount / Still 13 | Explore 13 ones → 1 ten and 3 ones (\`units/ExplainingStrategies.tsx\`) | all | |\r
| Did the amount change? / Is 3 tens and 4 ones the same as 34? | Check Q1 step 3 (twin 1 ten 12 ones); Practice trade (half "the same as", Yes / No by the numbers) | Check, Practice, Test sameAmountQuestion | Round 1 (E1-23): *amount*, not *number*. Round 2 (C2-06) put "Did the amount change?" on someone's trade; round 3 (C3-01 + E3-02) made that a claim (next row) |\r
| Ben makes a new ten. He writes 4 tens and 4 ones. Is he right? / Ben made a mistake. A new ten keeps the amount. | Practice trade, the other half (right claim Yes, wrong claim No: the new piece counted twice, or a ten broken into 1 one) | Practice | Round 3 (C3-01 + E3-02): a claim is worded as a claim ("writes"), not as a fact; the wrap-up names the mistake. Also "A new hundred keeps the amount" / "Breaking a ten keeps the amount" |\r
| Mia writes 46 + 38 = 714 | Explore pair right side (46 + 38): Mia's answer in red, then "14 ones is 1 ten and 4 ones" → 84 | Explore, Check Q2 (57 + 26 = 713), Practice critique | Round 1 (E1-27): says what she wrote. Round 2 (E2-13): "14 ones is 1 ten and 4 ones" (not "14 ones make a new ten") |\r
| Is Mia right? / Is he right? | Check Q2 (types 13, 3, 83 first); Practice critique (types ones + total first, then "Sam gets 74. Is he right?") | Check, Practice, Test | Round 2 (E2-12): "gets", one tense everywhere |\r
| Swap them. The same total. | Explore tab 26 + 48 = 48 + 26 (the two rows trade places) | Explore, Check Q3, Practice order, Test | |\r
| Do they have the same total? | Check Q3 (now before the second sum); Practice order (before the second sum; half the pairs change one number → No); Practice title "Same total?" | Check, Practice, Test | Round 1 (E1-26): *they*, not *it* |\r
| Sam's way (add the tens, then the ones) | Check Q4 (52 + 37, 58 + 37; "The ones made 15. Did Sam's way still work?") | Check | |\r
| What went wrong? She wrote 13 for the ones. / Her answer is 10 too small. / She did not add the tens. | Practice critique 4th step when the answer is wrong; Test whatWrongQuestion (both mistakes, half each) | Practice, Test | Round 2 (E2-01 + C2-05): was "What did Mia forget? To make / To count the new ten" (two near-twins). The third choice is false for both mistakes |\r
| Mia made a new ten. 13 ones = 1 ten and ☐ ones. | Practice critique 4th step when the answer is right (round 2, C2-01) | Practice | Every critique problem has 4 steps |\r
\r
## Shell / all units\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| Adding and Subtracting to 1000 | Lab title (\`MG5_ExtendingAdditionAndSubtractionLab.tsx\`) | Shell | |\r
| Watch / Now you try / Show what you know! / Look here | Shared components | Explore, Check | |\r
| big square / stick / cube | Pictures only (labels from PV) | all | Hundreds / tens / ones |\r
| Try one like it | Shared retry | Practice | |\r
\r
## Words this lab avoids on purpose\r
\r
| Word | Why | Instead |\r
|---|---|---|\r
| carry, carrying | Column method is grade 4 (decision 3) | "10 ones make a new ten", "10 tens make a new hundred" |\r
| borrow | same | "Break a ten into 10 ones", "Break a hundred into 10 tens" |\r
| regroup, regrouping | same; returns in MG6 Place Value & Fluency to 1000, Unit 3 | "make a new ten", "break a ten" |\r
| column, "the digit below the line" | same | place sums written as "Tens: … Ones: …" |\r
| side by side | Idiom (round 1, E1-02) | "You wrote 7, then 13." |\r
| flip | Not taught (round 1, E1-14) | "Not 7 − 2. … Then do 12 − 7." |\r
| in his head | Idiom (round 1, E1-05) | "Sam finds 463 + 10." |\r
| dashed (spot) | Not a grade-2 word (round 1, E1-22) | "the empty spot" |\r
| Did the number change? | *number* can mean the count of sticks (round 1, E1-23) | "Did the amount change?" |\r
| Which ones make 10? / Look for ones that make 10. | *ones* read as a pronoun (round 1, E1-09; round 2, E2-06 for the Watch tab) | "Look at the ones. Which two make 10?" / "Find two that make 10." |\r
| What do you break first? | Takes for granted that something breaks (round 2, E2-02) | "Do you need to break something first?" |\r
| What did Mia forget? / To make a new ten / To count the new ten | The two choices differ by one verb (round 2, E2-01) | "What went wrong?" with choices checked against the numbers |\r
| Fill its ten | *its* points at nothing (no ten frame) (round 2, E2-08) | "Make 10 first." |\r
| round, rounding, nearest hundred | Grade 3 (decision 4) | "close to", "About how much?" |\r
| subtract (in student text) | Grade-2 reading load | "take away". Round 1 (E1-01): Home line and Practice titles fixed; the lab and unit titles still say *subtract* (waiting for Mr. Lee) |\r
| How many tens are in 403? | Ambiguous (40 tens) — banned | place frame "403 = 4 hundreds, ☐ tens and 3 ones" |\r
| In 2nd grade… | No grade references | — |\r
\r
Carry, borrow and regroup come back in MG6 Place Value & Fluency to 1000, Unit 3.\r
\r
## Findings\r
\r
1. "a new ten" now has two meanings across the lab: the violet stick made from 10 cubes (Units 3–5) and "1 more ten" when adding 10 (Unit 2). Unit 2 says "1 more ten", not "a new ten", except when 10 tens make a new hundred — kept apart on purpose.\r
2. Unit 1 still uses MG2-era \`<select>\` answers and its own words; it was out of scope (decision 6).\r
3. "Sam's way" (Unit 5 Check Q4) is the only place a strategy is named after a person; Practice does not use it.\r
`,O=`# Vocabulary — MG5 Measurement, Money & Data\r
\r
- **Level:** MG5 · **Lab:** Measurement, Money & Data (\`MeasurementMoneyAndDataLab\`) · **Grade:** 2 · **Standards:** 2.MD.1, 2.MD.3 (Unit 1), 2.MD.2, 2.MD.4 (Unit 2), 2.MD.5, 2.MD.6 (Unit 3), 2.MD.7 (Unit 4), 2.MD.8 (Unit 5), 2.MD.9, 2.MD.10 (Unit 6)\r
- **Written:** 2026-12-04 at the round-0 build (approved mockup + \`reviews/MG5_MeasurementMoneyAndDataLab/decisions-2026-12-04.md\`). Unit order: 1 Measure and Estimate Length → 2 Two Units, and How Much Longer → 3 Length Stories and the Number Line → 4 Telling Time to 5 Minutes → 5 Money → 6 Line Plots and Graphs.\r
- **Assumes known from earlier labs** (MG1 Place Value to 120, MG2 Add/Subtract Within 20, MG3 Measurement, Time & Data, MG5 Place Value to 1000 and Extending Add & Subtract): count, count on, count by 5s / 10s, tens and ones, hundreds, add, take away, +, −, =, ☐ (spoken "blank"), longer / shorter, line up the ends, o'clock and half past (MG3), hour hand / minute hand as short / long hand (MG3), picture graph, bar graph, number line, jump, how many more, in all, rows of 5.\r
- **Fixer:** update this list whenever a fix adds, removes or renames a taught word.\r
- **Round 1 fixes (2026-12-04, \`reviews/MG5_MeasurementMoneyAndDataLab/round-1-fixes.md\`):** rows marked *(r1)* were added or changed. Short forms on pictures: only *in.* (line plot cards, taught in the Watch caption); Unit 2 bars now write the full unit word. *price* was removed (now "what it costs"). *unit* moved to Unit 1 (it is used there). *meter* now has a size (the bed: about 2 meters).\r
- **Round 2 fixes (2026-12-04, \`reviews/MG5_MeasurementMoneyAndDataLab/round-2-fixes.md\`):** rows marked *(r2)* were added or changed. *unit* is back in Unit 2 (no Unit 1 text uses it now). *faint* is gone ("light X's / light bars"). Color-word rows (Red, Blue, Green, Yellow) are drawn in their own color.\r
- **Round 3 fixes (2026-12-04, \`reviews/MG5_MeasurementMoneyAndDataLab/round-3-fixes.md\`, last round):** rows marked *(r3)* were added or changed. Mr. Lee: "Look at the units" asks only 1 foot / 1 meter (no "How many inches are in 3 feet?"); it also asks "Whose stick is shorter?". Unit 4 time hints say "Start at 20 minutes" (not a bare clock number) and "gets to 12" when the hand lands on 12. "an orange strip". The Unit 6 Watch caption shows "Read the end of each bar.".\r
\r
Paths are relative to \`src/pages/math-levels/MG5/MeasurementMoneyAndDataLab/\`. Colors: blue \`<A>\` (first part, quarter), orange \`<B>\` (second part, dime), violet \`<C>\` (answer), green \`<G>\` (dollars, bills), teal (nickel), brown (penny), pink (4th graph row). No colors in Tests.\r
\r
## Unit 1: Measure and Estimate Length (\`units/MeasuringEstimatingLength.tsx\`, \`diagrams/scenesLength.tsx\`)\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| ruler, inch / inches, centimeter / centimeters | Watch "Line up at 0": "Count the inches: 1, 2, 3 …" on a 10-inch ruler; Now you try Inches / Centimeters switch | all | The unit name is printed on the ruler |\r
| line it up, put the end at 0 | Watch "Line up at 0" step 2 "Line it up. Put the end at 0." | Explore, CFU Q1, Practice | |\r
| starts at / ends at, Start: N / End: N | Watch "Not at 0" steps 1–2 (work lines "Start: 2", "End: 7") | all | Decision 7 |\r
| e − s = length ("7 − 2 = 5") | Watch "Not at 0" step 4 (on the picture and in the step list); Now you try sentence "Start: 3. End: 7. 7 − 3 = 4." | Explore, CFU Q2, Practice "Read the ruler" | Decision 7 |\r
| about, guess (estimate) | Watch "Guess, then measure": "About 5 paper clips. Guess: about 5 inches." | U1, U2 | The word *estimate* is not used with students |\r
| paper clip is about 1 inch, cube is about 1 centimeter | Watch "Guess, then measure" step 1; Practice "Guess the length" | U1 | |\r
| foot / feet, meter / meters, big things / small things | Watch "Guess, then measure" big steps *(r1)*: "A bed is too big for a ruler. Use a measuring tape. A bed is about 6 feet long." then *(r2)* "Each stick is 1 meter long. The bed is almost 2 sticks long. That is about 2 meters." (bed, tape and sticks drawn to scale) | U1 CFU Q4 (door, about 7 feet; Look here *(r2)* "How did we measure the bed?"), Practice "Inches or feet?" / "Centimeters or meters?", "About how tall is a door?" *(r2)*, Test | MMC1-11 / MME1-11 decision; MMC2-07 / MME2-05 |\r
| measuring tape, meter stick, ruler (tools) *(r1)* | Watch "Guess, then measure" bed step (tape picture, meter-stick bars) | U1 Practice "A ruler or a measuring tape?" (about 1 in 3 "Which unit" draws) | 2.MD.1 tools |\r
| close (a guess can be close) *(r1)* | Watch "Guess, then measure": "The guess was close!" (4 clips, then 5 inches) | U1 CFU Q3 (guess 6, measure 7), Practice | MMC1-06 |\r
\r
## Unit 2: Two Units, and How Much Longer (\`units/ComparingUnitsLengthDifferences.tsx\`)\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| unit (inches, feet, centimeters, meters are units) *(r2: back in Unit 2)* | Watch "Same pencil, two units" "Smaller units? You need more of them." | U2 all | Singular with 1: "1 inch / 1 foot / 1 centimeter / 1 meter" (\`logic.ts\` unitWord). No Unit 1 text says "unit" (MME2-04, MME2-23) |\r
| smaller unit / bigger unit | Watch "Same pencil, two units" steps 5–6 "1 inch. 1 centimeter. A centimeter is smaller." / "Smaller units? You need more of them." | U2 all | |\r
| about N centimeters (near a whole number) | Watch "Same pencil, two units" "It ends near 15. About 15 centimeters." | U2 | Decision 5: only 2→5, 4→10, 6→15 |\r
| How much longer? / How much shorter? | Watch "How much longer?" (both start at 0, the extra part, start at the shorter end and count on, "9 − 5 = 4") | U2, U3 compare, U6 | |\r
| the extra part | Watch "How much longer?" step 3 | U2 | |\r
| Look at the units / Check the units first | Watch tab "Look at the units" ("A bigger number is not always longer.") | U2 CFU Q4, Practice, Test | |\r
| 1 foot is 12 inches, 1 meter is 100 centimeters | Watch tab "Look at the units" step 5; *(r1)* last step "So 20 inches is longer than 1 foot. 20 is more than 12." | U2 Practice / Test (the smaller unit sometimes wins) | MMC1-02 |\r
| How many inches are in 1 foot? / How many centimeters are in 1 meter? *(r3)* | Watch tab "Look at the units" step 5 ("1 foot is 12 inches. 1 meter is 100 centimeters."); Practice "Look at the units" step 1 hint "Think of a 1-foot ruler. Count its inches." / "Think of a meter stick. Count its centimeters by 10s." | U2 Practice (then "Whose stick is longer?" or *(r3)* "Whose stick is shorter?"; when the smaller unit wins, "How many inches longer is Mia's stick?" / "How many inches shorter is Sam's stick?"), Test "How many inches are in 1 foot?" | MMC3-03 (Mr. Lee 2026-12-04: 1 foot / 1 meter only; the r2 "How many inches are in 3 feet?" is gone, no multi-foot conversion anywhere) |\r
| strip (the blue strip, the orange strip) *(r1)* | Check Q3 pictures (strips of 14 and 9): *(r3)* "A blue strip and an orange strip." | U2 CFU Q3, Practice, Test | MMC3-04: "an" before a vowel (\`logic.ts\` aOrAn) |\r
\r
## Unit 3: Length Stories and the Number Line (\`units/LengthWordProblemsNumberLine.tsx\`, \`diagrams/scenesLine.tsx\`)\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| put them end to end | Watch "Put together" step 2 | U3, U6 in all | |\r
| start at N, jump 10, jump N ones, jump back | Watch "Put together" / "Cut off" steps 3–8 (tens one jump at a time, then the ones; "Back 10: 52.") | U3 all | Decision 6; jumps are never negative numbers |\r
| N is 2 tens and 5 ones (work "25 = 20 + 5") | Watch steps "24 is 2 tens and 4 ones." | U3 | |\r
| cut off, part of, left ("37 inches are left") | Watch "Cut off": the whole bar, the cut part inside it with a red slash ("The 25 is part of the 62.") | U3 | Decision 1 |\r
| the whole, the part left, the part used | Watch tab "What was there first?" "The part left and the part used make the whole ribbon." | U3 CFU Q3, Practice | |\r
| at first ("How much did she have at first?") | Watch tab "What was there first?" | U3 | *(r1)* "start" now means only the number-line start (MME1-07) |\r
| gets more / ties on / adds; cuts off / uses / gives away *(r1)* | Practice "Length story" (the student picks Add or Take away first) | U3 Practice (menu: "Length story 1" / "Length story 2" *(r2)*) | MMC1-03, MMC2-15. Things: ribbon, string, rope (no "a tape", r2) |\r
| How much did she get? (the change is unknown) *(r1, title r2)* | Practice "What was there first?" type, about 1 in 4 draws, now with its own title "How much did she get?" | U3 Practice, Test | MME2-08 |\r
| big marks, count by 10s, the small mark is halfway (5 more) (0–100 line) | *(r1)* Watch tab "Find the number" (count the big marks by 10s; a dot on a small mark is 5 more) | U3 CFU Q4, Practice "Read the number line", Test | Only 0, 50, 100 are written (MMC1-08) |\r
\r
## Unit 4: Telling Time to 5 Minutes (\`units/TellingTime5Min.tsx\`, \`diagrams/scenesTime.tsx\`)\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| hour hand (short), minute hand (long) | Watch "Count by 5s" step 2 "The short hand is the hour hand. The long hand is the minute hand." + labels beside the clock | all | Decision 2: said once, then hour hand / minute hand |\r
| count by 5s (spoken "fives") | Watch "Count by 5s" step 3 | all | \`speak\` says "fives" |\r
| minutes, N minutes | "The minute hand is on 7. That is 35 minutes." | all | |\r
| just past / between / near, not there yet, still | "The hour hand is just past 2." / *(r1)* "near 4. It is not at 4 yet." / "The hour is still 3." | U4 all | After the Watch: "hour hand" / "minute hand" only (MME1-13) |\r
| o'clock, :00, a new hour | "It is 2 o'clock."; "5 minutes later: 3:00. A new hour!" | U4 (Practice "Minutes later" now lands on :00 too *(r2)*: "0 minutes past 8") | Voice: "☐:00" is read "blank o'clock"; "a.m." / "p.m." read "ay em" / "pee em" *(r2)*, with the sentence pause kept (shared mathSpeech) |\r
| Write the time ("It is ☐ : ☐") *(r1)* | Practice "Read the clock" 3rd step; "a.m. or p.m.?" 1st step | U4 Practice | 2.MD.7 "write" (MMC1-15, MMC1-09) |\r
| a.m. (before noon, morning), p.m. (after noon), noon | Watch tab "a.m. or p.m." (day strip, breakfast / dinner at 7:15) | U4 CFU Q3, Practice, Test | |\r
| start at N minutes, count on by 5s; the minute hand gets to 12 / passes 12 *(r3)* | Practice "Time facts" hint "Start at 20 minutes. Count on 30 more minutes by 5s." (step 2's picture is the step's own start clock *(r3)*); "Does the minute hand get to 12?" when it lands on :00, "pass 12" when it goes past | U4 Practice, CFU Q2 ("The minute hand gets to 12. A new hour starts.") | MME3-02 (a bare "Start at 5" could be read as the clock number 5), MMC3-07 |\r
| 60 minutes = 1 hour, 30 minutes = half an hour, halfway | Watch tab "10 minutes later" steps 4–5 ("Halfway around is 30 minutes.") | U4 CFU Q4, Practice "Time facts" (*r1*: then "It is 4:00. 1 hour later, it is ☐:00."; *(r2)* "It is 4:15. Half an hour later, it is 4:☐." / "It is 4:30. Half an hour later, it is ☐:00."), Test | MMC2-09 |\r
| before noon / after noon *(r2)* | Watch tab "a.m. or p.m." step 1 "Is it before noon or after noon?" | U4 | MME2-15 (was "morning or night") |\r
| bedtime *(r1)* | CFU Q3 "Bedtime is at night." | U4 CFU Q3, Practice "reads a bedtime story" | |\r
| N minutes later | Watch tab "10 minutes later" (5 minutes at a time) | U4 | |\r
\r
## Unit 5: Money (\`units/MoneyWordProblems.tsx\`, \`diagrams/scenesMoney.tsx\`, \`diagrams/CoinTray.tsx\`)\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| quarter 25¢, dime 10¢, nickel 5¢, penny 1¢ | Real-size coins with the value printed and a colored edge; the coin word in the same color (Now you try buttons, captions) | all (Tests: no values on coins) | Decision 4 |\r
| cents, ¢ | Watch "Biggest coins first" "7 coins. 77¢." | all | |\r
| biggest coins first, count on | Watch "Biggest coins first" (coins slide into order, then "Quarters: 25, 50." …) | all | Decision 8 |\r
| Count what each coin is worth (not how many coins) | Watch "Biggest coins first" last step; tab "More coins, more money?" | U5 | |\r
| bill, $1, $5, dollars | Watch "Bills and coins" "Bills first, then coins." | U5 | |\r
| $7 and 45¢ / $7.45, the dot | Watch "Bills and coins" steps 5–6 "The dot comes between the dollars and the cents." | U5 CFU Q3, Practice, Test | Decision 3 |\r
| $1 is 100¢; $1.25 = 125¢ ("That is like 1 hundred / 2 tens / 5 ones") | Watch tab "Dollars to cents" | U5 Practice / Test "Dollars and cents" | Decision 3. *(r1)* Zeros: "No dimes. That is 0 tens." ($1.05) |\r
| N¢ = $☐ and ☐¢ *(r1)* | Practice "Cents to dollars" 1st step (typed; *(r2)* "How many dollars and cents is 125¢?"), then "Which one is the same as N¢?" | U5 Practice | MMC1-09, MME2-16 |\r
| pays with $1, change, count up, what it costs | Watch tab "Change" "Start at 65. Count up." | U5 CFU Q4, Practice, Test | *(r1)* "price" removed: "Start at what it costs." (MME1-30) |\r
| Check it: 100¢ − N¢ = ☐¢ *(r2)* | Practice "Count up for change" step 2 (take the change away from $1; you get what it costs); *(r3)* hint "Start at 100. Take away 35. Jump back the tens, then the ones." | U5 Practice | MMC2-12 (was "N¢ + N¢ = ☐¢", always 100); MME3-03 (the hint no longer says "Do you get what it costs?") |\r
| purse ("Tap a coin to put it in the purse") | Now you try | U5 Explore | |\r
| more coins / more money | Watch tab "More coins?" | U5 | *(r1)* both ways: sometimes more coins IS more money (MMC1-01) |\r
| press and hold a coin to move it | CFU Q1, Practice "Count the coins" / "Bills and coins", Test | U5 | Decision 8; wrong total → coins slide into order |\r
\r
## Unit 6: Line Plots and Graphs (\`units/LinePlotsAndGraphs.tsx\`, \`diagrams/scenesData.tsx\`)\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| line plot, X, X's ("Xs" spoken) | Watch "Make a line plot" "Each pencil gets 1 X above its length." | U6 | |\r
| in. (short for inches, on the cards) *(r1)* | Watch "Make a line plot" step 1 caption *(r2)*: "The cards say \\"in.\\" That is short for inches." (voice: "The cards say I N. That is short for inches.") | U6 cards (Watch, CFU Q2, Practice, Test) | MME1-10, MME2-20 |\r
| tap above a number to put an X; tap an X to take it away; tap a box to make a bar *(r1)* | CFU Q2 (line plot) and Q3 (draw the Grapes and Pears bars); Practice "Make a line plot" / "Draw a graph" | U6 CFU, Practice, Test ("Then tap Done.") | Tap to place (glossary) |\r
| light X's / light bars (the show-it outlines) *(r2)* | CFU Q2 / Q3 after misses: "Tap on the light X's: 1 X for each card." / "Tap to match the light bars: Grapes 5, Pears 2." | U6 CFU | MME2-18 (was "faint") |\r
| draw the bar graph / draw the picture graph *(r2 listed)* | Practice "Draw a graph" titles; "Read the end of a bar. Fill that many boxes in its row." | U6 Practice, Test ("Make a bar graph of the picture graph.") | MMC2-14 |\r
| How many more X's are above 5 than above 6? *(r1)* | Watch "Make a line plot" last step (start at the shorter stack, count on) | U6 CFU Q1, Practice, Test | MME1-09 (no "5s" shorthand) |\r
| above (N X's above 6) | Watch "Make a line plot" step 3 | U6 | |\r
| picture graph, each picture is 1 pet / 1 vote | Watch "Picture graph to bar graph" step 1; key under every picture graph | U6 | |\r
| bar graph, read the end of each bar, the numbers are at the bottom | Watch "Picture graph to bar graph" steps 2–4; *(r3)* the last step's caption shows "Read the end of each bar." (it was only spoken) | U6 | MME3-04 |\r
| How many more? (look past the end of the shorter bar, count on) | Watch tab "How many more? In all?" steps 3–6 | U6 | |\r
| in all (put the bars end to end) | Watch tab steps 7–10 | U6 | |\r
| votes, votes for Red | Now you try (Red / Blue / Green votes) | U6 Practice, Test; CFU Q3 *(r2)* "How many votes for apples?" | *(r1)* color rows are asked as "votes for Red" (MME1-24). *(r2)* Red is drawn red, Blue blue, Green green, Yellow dark yellow (MMC2-01) |\r
| the most / more (which row has more) *(r1)* | CFU Q4 step 2 "Which has more?" (two rows; *(r2)* "Yes! The cats row has more."); Practice "Which has the most votes?" (three rows; explain *(r2)* "Apples: 7. That is the most.") | U6 | "most" only with 3 or more rows; no "Cats has" (MME2-19) |\r
| counts by 2s | Practice challenge only ("This bar graph counts by 2s.") | U6 optional type | Decision 10 |\r
`,_=`# Vocabulary — MG5 Place Value to 1000

- **Level:** MG5 · **Lab:** Place Value to 1000 (\`PlaceValueTo1000Lab\`) · **Grade:** 2 · **Standards:** 2.NBT.1 (Unit 1), 2.NBT.2 (Unit 2, CA: includes 2s), 2.NBT.3 (Unit 3), 2.NBT.4 (Unit 4)
- **Written:** 2026-12-03, after the round-1 fixes (C1-11, E1-26), checked against the current code. **Updated** after the round-2 fixes (2026-12-03) after round 1 of the Units 1–2 step player (2026-12-04, U12E1-07) and after its round 2 (2026-12-04, U12E2-19). Unit order: 1 Hundreds, Tens, and Ones → 2 Counting and Skip-Counting to 1000 → 3 Reading and Writing Numbers Three Ways → 4 Comparing Three-Digit Numbers.
- **Assumes known from earlier labs** (\`LAB_NEEDS\`: MG1 Place Value to 120 + MG2 Add/Subtract Within 20, and the MK lists they rest on; \`_planning/Grade-1/PlaceValueTo120Lab/vocabulary.md\`, \`_planning/Grade-1/AdditionAndSubtractionWithin20Lab/vocabulary.md\`): count, count on, what comes next / after, how many, stick = 1 ten, cube = 1 one, ten / tens, one / ones, 0 ones / no cubes, count by tens, make a new ten, compare, bigger / smaller, the signs < = > and their spoken names ("is greater than / is less than / equals"), the open side faces the bigger number, the same, hop (MG2 number line), ☐ / box (spoken "blank"), add, +, =, row.
- **Fixer:** update this list whenever a fix adds, removes or renames a taught word.

Paths below are relative to \`src/pages/math-levels/MG5/PlaceValueTo1000Lab/\` (\`MovingPictures.tsx\` = \`diagrams/MovingPictures.tsx\`; unit files in \`units/\`).

## Unit 1: Hundreds, Tens, and Ones

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| big square = 1 hundred | Explore Build 342 / 304, step 2: "Count by 100s: 100, 200, 300." + work line "3 hundreds. A big square is 10 tens." (read aloud), a running total under each big square (\`MovingPictures.tsx\` \`buildFrames\`, 2026-12-04 step player; work line from step-player round 1, U12C1-01); Check Q1 Look here "Look here. 342 has 3 big squares." (U12E1-01); Now you try "A big square is 1 hundred. A stick is 1 ten. A cube is 1 one." (above the steppers since round 2, C2-26); Key Idea | all | Green. One word each: not *flat*, *rod*, *unit* |
| hundred / hundreds | Build 342 "3 hundreds, 4 tens, 2 ones. 342."; Check Q1 "How many hundreds?" (\`HundredsTensOnes.tsx\` \`HundredsTensOnesCheck\`, Q1) | all | "1 hundred" / "3 hundreds" agree with the number (\`logic.ts\` \`hundredsW\`) |
| 10 tens make 1 hundred | Build 342 / 304 step 2 work line "A big square is 10 tens." (U12C1-01); Explore tab "10 tens make 100": "Count by 10s: 10, 20, … 100.", "Push them together.", then "10 tens make 1 hundred. 1 hundred is 100." with the work line "10 tens = 1 hundred = 100" shown, not read (\`MovingPictures.tsx\` \`tenTensFrames\`; U12E1-02); Look here "All 10 sticks move to make 1 hundred." (U12E1-03); Check Q4 "What number do 10 tens make?" | all | Taught with the bundling picture; the word *regroup* is not used |
| tens make hundreds / made the hundred / are left | Check Q4 "14 tens. How many hundreds can you make?" → "10 tens made the hundred. How many tens are left?" (\`HundredsTensOnes.tsx:237–253\`); Practice "Tens make hundreds" | CFU, Practice, Test | Round 1 (E1-05): "made", not "went into" |
| Count on from 300 by 10s / Count on from 340 | Build 342 and 304 steps 3–4: "Count on from 300 by 10s: 310, 320, 330, 340." / "Count on from 340: 341, 342." / "Count on from 300: 301, 302, 303, 304."; each place's count starts at the known number (2026-12-04; wording from step-player round 1, U12E1-01) | Explore | "Count on from N" as in MG2; not "count on the tens". A count by value says "Count by 100s:", never "Count the hundreds:" (in this unit "count the big squares" means 1, 2, 3) |
| No tens. Write 0. / No ones. Write 0. | Build 304: dashed empty tens spot, "No tens. Write 0." (\`MovingPictures.tsx\` \`buildFrames\`); Check Q3 "The 0 shows there are no tens." | all | |
| digit / 3 digits / the place of a digit | Now you try under the picture, for the digit just changed: "The digit 1 is in the tens place. It is worth 10." (\`HundredsTensOnes.tsx\` \`WorthLine\`, round 2 C2-26 / E2-33: the place is always named, so 331's two 3s can be told apart by ear); Key Idea "342 has 3 digits: 3, 4 and 2." and "The place of a digit tells its worth." (round 2, E2-34) | U1 Key Idea and Practice title, U3 goal and reasons, U4 title | Round 1 (E1-23). MG1 avoided *digit* on purpose, so this lab teaches it |
| worth ("The 4 is worth 40.") | Build 342 ends "The 3 is worth 300." / "The 4 is worth 40.", with the big squares and then the sticks ringed (\`MovingPictures.tsx\` \`buildFrames\`, round 1 E1-04, round 2 C2-27). The Check Q2 "Look here" now starts right at those frames (round 2, C2-21). Check Q2 asks about 758 ("what is the 5 worth?", then the 7) since 2026-12-04 (U12C1-02: 735's 3 matched "The 3 is worth 300." on screen); Now you try \`WorthLine\` (a 0 digit: "There are no tens."); Key Idea | U1 Check Q2, Practice "What is the digit worth?", U1 Test; U3 throughout | |
| place (hundreds place, tens place, ones place) | Place chart Hundreds / Tens / Ones (\`MiniChart\`, \`PlaceValueChart\`); Check Q2 (758) "The 5 is in the tens place." | all | |
| 140 = 14 tens | Check Q4 last step "What number is it? … 14 tens are 140." | CFU, Practice regroup, Test "What number is 17 tens?" | |
| 340 = 3 hundreds, 4 tens and ☐ ones (the place frame) | Same sentence shape as Explore "342 is 3 hundreds, 4 tens and 2 ones." Practice since round 2 (C2-22); round 3 (C3-01, C3-02): half the zeroTens / zeroOnes draws are one frame on the zero place (no picture until a miss), then "In 607, what is the 6 worth?"; the blocks version no longer has a frame step | U1 Practice, U1 Test, U3 Check Q2, Module Test | Round 1 (C1-01): replaces "How many tens are in 340?". "☐ tens" stays plural when the answer is 1 (E2-30, Skip) |

## Unit 2: Counting and Skip-Counting to 1000

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| a new hundred / 10 tens make a new hundred | Explore 299 → 300: 1 more cube, 10 ones stack into a ten, "10 tens make a new hundred." (\`MovingPictures.tsx\` \`crossOneFrames\`; "a hundred" → "a new hundred" in step-player round 1, U12E1-04); 280 → 310 by 10s: "1 more ten. Now there are 10 tens." (the 10th stick comes in violet; "1 more ten" violet too, U12E1-08), then "10 tens make a new hundred." in both pair examples (\`crossTensFrames\`); Check Q1 nudge / show line and Q3 show line "Watch: 490 and 1 more ten. 10 tens make a new hundred. 500." (U12E1-05); Look here "299 has 9 tens. 1 more cube makes 10 tens." (U12E1-06; "cube" added in round 2, U12E2-16) and "290 has 9 sticks. 1 more makes 10 sticks." (U12E2-16); Check Q2 show lines (Sam / Mia) give every picture step: "Watch: 199 and 1 more. 10 ones make a ten. 10 tens make a new hundred. 200!" (U12E2-11) | all | MG1 used *a new hundred* before teaching it (MG1 Finding 4); taught here |
| 10 ones make a ten | \`crossOneFrames\` "10 ones make a ten." | Explore, CFU show-it, Practice Show me | From MG1 ("make a new ten") |
| count by 1s, 2s, 5s, 10s, 100s / count by | Explore tabs "By 10s to 310", "By hundreds to 1000", "By fives from 47"; Now you try "Count by" picker; prompts "Count by 5s: 23, 28, 33, ☐" (\`CountingAndSkipCounting.tsx:48\` \`countPrompt\`) | all | Spoken "ones, twos, fives, tens, hundreds" (\`BySkip\`, picker \`data-tts-say\`, shell \`GOAL_SAY\`; round 1 E1-01) |
| Count by 10s. What comes after 190? | Practice: a skip count's first question names the step (round 2, E2-28: "What comes after 200?" alone means 201) | Practice | "What comes after N?" alone only for counting by 1s |
| skip-count | Unit title "Counting and Skip-Counting to 1000"; Practice label "Counting and Skip-Counting" | titles only | Never needed to answer; every prompt says "Count by …" |
| 1000 / 10 hundreds make 1000 | Explore tab "By hundreds to 1000" (\`hundredsFrames\`), 4 steps since 2026-12-04: "Start at 600." "Count by 100s: 700, 800, 900." "1000!" "10 hundreds make 1000." (the work line "10 hundreds = 1000" is shown, not read; U12E1-02) | Explore, Practice skip100, U2 Test | The one 4-digit number |
| hop / each hop adds 5 | Explore by 5s from 47: the dot hops, "+5" over each arc (\`hopFrames\`); Look here "Each hop adds 5." | Explore, CFU, Practice (number line) | From MG2 |
| start at any number | Explore "You can start at any number. Add 5 each hop."; Now you try "Start at" stepper and buttons "Start at 47 / 195 / 290 / 594" | Explore, Key Idea | |
| Only the hundreds change | Practice hint for by-100s from a number like 347 (round 1, C1-07) | Practice, Test (by 100s from 347) | |
| Is he / she right? / made a mistake / said | Check Q2 "Sam counts 198, 199, 1100. Is he right?" → "Good! Sam made a mistake." (twin: "Mia counts 598, 599, 5100. Is she right?", was 298 / 299 / 2100 until 2026-12-04); Practice "Ben counts by 10s: 180, 190, …" → "Count by 10s. What comes after 190?" → "Ben said 1100. Is he right?" (round 2, C2-20) | CFU, Practice "Is the count right?", Test | Round 1 (E1-13): not "Yes! He is not right." |

## Unit 3: Reading and Writing Numbers Three Ways

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| parts / write it in parts (253 = 200 + 50 + 3) | Explore 253 three ways: each part's worth drops under its blocks, then "200 + 50 + 3 = 253" (\`MovingPictures.tsx\` \`threeWaysFrames\`) | all | The word every question uses |
| expanded form | Unit 3 Watch step 5 in all three examples (253, 403, 340): "Expanded form shows the parts." + work line "253 = 200 + 50 + 3" (step round 1, SE1-04: ties *expanded form* to *parts*; step round 2, SE2-01: not "put the parts together", Practice's words for "write the number"); Key Idea "Expanded form shows the parts: 253 = 200 + 50 + 3." | Explore, Key Idea only | Round 1 (C1-09): named once; questions keep "parts". No passive voice (grade 2) |
| number words / We say: two hundred fifty-three | \`threeWaysFrames\` last frame "We say: two hundred fifty-three." | all | Colored by part; spoken in one piece (round 1 E1-02) |
| No tens. Nothing to add. / We do not say a word for the tens. | Explore 403 and 340: dashed empty spot, "No tens. Nothing to add." | all | 403 is never "400 + 0 + 3" |
| Which words say 706? | Check Q3; Practice; Test | CFU, Practice, Test | The voice reads the digits one at a time ("7, 0, 6"; round 1 E1-08). Round 2 (C2-19): so does the Practice story before it ("Look at 7, 0, 6."), and "Write 706 in parts." when the words question comes next |
| first part | Check Q2 "Write 506 in parts. What is the first part?"; its Look here plays 403's "4 hundreds. 400." (round 2, C2-23) | CFU | |

## Unit 4: Comparing Three-Digit Numbers

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| greater / Greater means bigger. | First use: the 512 and 498 picture's hundreds step "5 hundreds. 4 hundreds. Greater means bigger." + "Hundreds: 5 > 4" (round 2, E2-35; moved up a step in step round 1, SE1-02, so it comes before the first spoken *greater*); Signs tab first caption (round 1 E1-21); Key Idea | all | Links MG1's *bigger* to *greater* |
| greater than / less than / is equal to | Signs tab; compare pictures end "512 is greater than 498." | all | The sign buttons are read "is greater than / is equal to / is less than" in the Check, Practice and Tests (round 2, E2-36). "=" inside a number sentence ("506 = 500 + 6") is still read "equals" by the shared voice; "this sign" in the "Read it" items (round 1 E1-09) |
| We say … We write … | Now you try: "We say six hundred thirty-five. We write 635." (round 2, C2-24; the Check Q4 "Look here" for writing words as a number) | Explore, CFU | |
| The open side faces the greater number. / The point faces the smaller number. | Signs tab (\`signsFrames\`); the pair's sign steps "512 is greater than 498. The open side faces 512." / "347 is less than 372. The open side faces 372." (step round 2, SC2-01); Look here | all | No alligator |
| Read from left to right / Read it | Signs tab last caption; Check Q4 "Read it: 421 is ___ 412." | CFU, Test | |
| Look at the hundreds first. / The hundreds are the same. Look at the tens. | Compare pictures 512 / 498 and 347 / 372 (\`compareFrames\`, rings on the big squares, then the sticks). Since step round 1 (SE1-01): "3 hundreds. 3 hundreds. The same." + "Hundreds: 3 = 3", then "Look at the tens. 4 tens. 7 tens." + "Tens: 4 < 7" | all | \`compareFrames\` also has the ones and equal steps (round 1 C1-16) |
| Count the sticks next to 456. How many tens? | Check Q2–Q3; Practice place counts and "Is it right?" | CFU, Practice | Round 1 (C1-01, C1-03); round 2 (E2-31): no "(tens)" in brackets, which the voice reads as "sticks tens" |
| compare | Unit goal and Practice title "Compare two numbers" | all | From MG1 |
| Is Mia right? / made a mistake | Check Q2 | CFU, Practice, Test | |

## Shell / all units

Home "Build numbers with hundreds, tens and ones. Count to 1000. Read, write and compare numbers."; "Solve each kind of problem 2 times with no help. Only Mixed problems give stars." (round 1 C1-05); "Module Test", "20 questions. 5 from each unit."; plus the shared words in the MK1 list (Explore / Practice / Test, Check, Show me, Look here, Try one like it, Mixed). Colors: hundreds green, tens blue, ones orange, violet for pieces that move.

## Words this lab avoids on purpose

| Avoided | Used instead | Why |
|---|---|---|
| flat, rod, unit, long | big square, stick, cube | One word each, kept from MG1 |
| regroup, bundle, trade | "10 tens make a new hundred", "push them together" | The picture carries the idea; *regroup* is a teacher word |
| went into, goes into | "made the hundred" | Phrasal verb; later means *divide* (round 1 E1-05) |
| How many tens are in 340? | "340 = 3 hundreds, 4 tens and ☐ ones." / "Count the sticks next to 456. How many tens?" | 340 also has 34 tens once 14 tens = 140 is taught (round 1 C1-01) |
| "big squares (hundreds)" | "Count the big squares. How many hundreds?" | Brackets are silent, so the voice says "big squares hundreds" (round 2 E2-31) |
| alligator / mouth eats | open side / point | Mr. Lee decision 4 |
| decade, the 300s | "a number like 300" | Not needed; voice garbles "300s" |
| big digits | "389 has an 8 and a 9" | *big* already names the hundreds block (round 1 E1-22) |

## Findings

1. **MG1 uses "How many tens are in 36?"** (\`MG1/PlaceValueTo120Lab/units/TensAndOnes.tsx:61, :117\`). Fine for 2-digit numbers before regrouping, but this lab teaches that 14 tens = 140, so MG5 now uses the place frame. Mr. Lee to decide whether MG1 changes too (round 1 C1-01, decided for MG5 only while he was away).
2. **Unit 4's title says "Three-Digit"**: fine now that Unit 1 teaches *digit*, but a student who starts at Unit 4 has not seen it.
3. **"Count by" labels in shared parts** (Explore tab names, the unit preview carousel's goal) can't take a spoken override: the tab labels are now words ("By fives from 47"); the shared mathSpeech fix (1s, 2s, 5s, 100s, 9s) is still on the "to move to shared later" list.
4. **"Expanded form"** is named once and never asked; the next lab (Extending Addition and Subtraction) may use "parts" or "expanded form" freely.
`,j=`# Vocabulary — MG5 Shapes & Equal Shares

- **Level:** MG5 · **Lab:** Shapes & Equal Shares (\`ShapesAndEqualSharesLab\`) · **Grade:** 2 · **Standards:** 2.G.1 (Unit 1), 2.G.2 (Unit 2), 2.G.3 (Unit 3)
- **Written:** 2026-12-04 at the round-0 build (approved mockup + \`reviews/MG5_ShapesAndEqualSharesLab/decisions-2026-12-04.md\`). **Updated:** 2026-12-04, round 1 fixes (\`reviews/MG5_ShapesAndEqualSharesLab/round-1-fixes.md\`) and round 2 fixes (\`round-2-fixes.md\`). Unit order: 1 Name a Shape by Counting → 2 Rows and Columns of Squares → 3 Equal Shares: Halves, Thirds, Fourths.
- **Assumes known from earlier labs** (MG4 Shapes & Fractions Intro, the lab's LAB_NEEDS; MG2, MG5 Even/Odd & Arrays): side, corner, triangle, square, rectangle, circle, cube, halves, fourths, quarters, the whole, part, equal parts, match, "More parts make smaller parts.", add, +, =, in all, rows of 5, count on. *Row* and *column* are taught again here (Unit 2 Watch), so Unit 2 does not need Even/Odd & Arrays first.
- **Fixer:** update this list whenever a fix adds, removes or renames a taught word.

Paths are relative to \`src/pages/math-levels/MG5/ShapesAndEqualSharesLab/\`. Colors (decision 5): Unit 1 sides orange \`<B>\`, angles violet \`<C>\`, faces blue \`<A>\`; Unit 2 rows blue \`<A>\`, columns orange \`<B>\`, the total violet \`<C>\`; Unit 3 each share its own color (blue \`<A>\`, orange \`<B>\`, green \`<G>\`, pink \`<Pk>\`), and "a half", "a third", "a fourth" take the color of the share they name. No colors in Tests.

## Unit 1: Name a Shape by Counting (\`units/ClassifyingShapesByAttributes.tsx\`, \`diagrams/scenes1.tsx\`)

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| side / sides | Watch "Count to name it" step 3: "Count the sides: 1, 2, 3, 4, 5." (orange, numbered one at a time) | all | From MG4 |
| angle / angles | Watch "Count to name it" step 4: "A corner is called an angle." (said once, decision 1); step 5 counts them | all | "corner" is said only in that line. Unit 3 says "from one angle to the other" (round 1, SHE1-28), not "corner to corner". |
| start at the dot, go around once | Watch "Count to name it" step 2 | Check Q1–Q2 nudges, Practice hints, Key Idea | |
| triangle, quadrilateral, pentagon, hexagon | Watch "Count to name it" step 6 (pentagon), "Does it look like one?" (hexagon), "Draw it" (quadrilateral) | all | *quadrilateral* is new for grade 2. The Key Idea no longer lists the names with their counts (round 1, SHC1-01). |
| points in (an angle that points in counts too) | Watch "Does it look like one?" step 5 (ringed): "This angle points in. It counts too." | Check Q2 (and its twin), Practice "Name the shape" (about 1 in 4 shapes point in, round 1) and "Is Sam right?", Test Q2 | Round 1 (SHE1-07): "dent" is no longer said or shown anywhere; picture labels say "A shape with an angle that points in". |
| The count tells the name, not the look. | Watch "Does it look like one?" last step | Practice wrap-ups, Key Idea | |
| lopsided ("It looks lopsided. Its sides are not the same length.") | Watch "Draw it" step 7: "It looks lopsided. Its sides are not the same length." (round 3, SHE3-02: "length" added) with its short and long sides named on the picture (round 1, Mr. Lee's word call: explained once; round 2, SHE2-01 lead call: no "not even", since "even" is a number word in MG5 Even/Odd) | Watch only (the Check Q3 Look here jumps there; its line is "Count the angles, not the look."); Practice picture label "A lopsided shape" (not read aloud) | |
| face / faces, pair, front / back / top / bottom / left / right | Watch "A cube": "The flat parts of a cube are called faces." then counted 1 to 6 in pairs order (decision 8) | Check Q4, Practice "A cube" ("Which face makes a pair with the top face?"; round 1, SHE1-08 replaced "goes with"), Test | |
| have numbers, how many more faces, the new faces ("2 faces have numbers. How many more faces?") | Practice "A cube" picture: the faces with numbers stay blue; the new faces light violet and are counted from 1 ("Count the new faces. Top: 1. Bottom: 2. … 4 more.") | Practice "A cube", Test Q7 / Module Q5 (half the time) | Round 1 (SHE1-02 / SHC1-09): replaces the passive "2 faces are counted." Round 2 (SHC2-01, lead call): "Count on." dropped from the prompt; the count ends on the answer. Round 3 (SHC3-01 / SHE3-05): the hint is "Count the faces that are not blue. Count the faces you can't see too." and only the faces still to count are outlined in violet; reasons: "6 is all the faces. Count only the new faces.", "2 faces have numbers. Count the faces that are not blue.", "Count only the faces that are not blue. Some are at the back." ("blue" = the faces with numbers; colors known from Unit 1). |
| solid shape | Watch "A cube" step 1 | Watch only | |
| dot, tap the dots, join the dots, straight sides | Watch "Draw it" steps 2–3; Now you try; Practice "Draw a shape" | U1 | Practice says "Tap" (round 1, SHE1-10); the Watch still says "Put 4 dots first." |
| Dot N is not an angle. It is in a line. / Dot N is on a side. Sides meet only at the angles. / The sides cross. Tap Start over. | Dot grid feedback; the named dot gets a violet ring (in a line, and on a side) | Now you try, Practice "Draw a shape" | Round 1 (SHC1-07, SHC1-16); round 2 (SHE2-02 / SHE2-03): the dot is named by its number. |
| Tap one dot for each angle. | Practice "Draw a shape" when the student picked the name (the number is theirs to find; the counter shows "3 dots", not "3 of 5") | Practice | Round 2 (SHC2-08) |
| same length (all sides the same length), the same mark on each side, count the spaces | Watch "Draw it" step 5: tick marks on the square's 4 sides, "Count the spaces on each side: 3, 3, 3, 3. Same marks mean the same length." (round 3, SHC3-06 / SHE3-03; was "Each side has a mark. All the sides are the same length."); Practice "Angles and sides" Show me end: "Each side of shape A has the same mark. All its sides are the same length."; step 7 names the lopsided one's short and long sides | Practice "Angles and sides" (its Show me ends on tick marks on the right shape), Test Q10 | *length* known from Measurement. Round 2 (SHC2-04): now shown in a Watch. |
| Angles and sides (Practice title) | — (a title naming the two things to look at) | Practice | Round 2 (SHE2-12, lead call): was "Two rules"; "rule" was never taught. |

## Unit 2: Rows and Columns of Squares (\`units/PartitioningRectangles.tsx\`, \`diagrams/scenes2.tsx\`)

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| row (goes across) | Watch "Rows and columns" step 2: "Cut it into 3 rows. A row goes across." (blue lines draw) | all; Practice "Add the rows" picture draws now ask "How many rows?" half the time (round 1, SHC1-13b) | |
| column (goes up and down) | Watch "Rows and columns" step 3 (orange lines draw) | all | |
| same-size squares | Watch "Rows and columns" step 1 "Cut this rectangle into same-size squares." | all | |
| add the rows (running totals 4, 8, 12) | Watch "Rows and columns" steps 4–7; "4 + 4 + 4 = 12" | all | Never counted by ones |
| lay one part on the next one, it fits / it does not fit, look for a gap | Watch "Not the same size" steps 2 and 5 ("This rectangle has 8 parts." — round 1, no passive) | Check Q2, Practice "Same size?", carried to Unit 3 | "Look for a gap." is the retry line (round 1, SHE1-04 / -14) |
| move the column lines (so the parts are the same size) | Watch "Not the same size" step 4 | Check Q2 step 2, its Look here | Round 1 (SHE1-15): "parts", not "squares", until the lines move |
| edge, the middle squares count too | Watch "The middle counts" steps 2–3 | Check Q3 why, Practice diagnose | |
| in each row, how many rows | Watch "How many rows?" | Check Q4, Practice "How many rows?", Test | |

## Unit 3: Equal Shares: Halves, Thirds, Fourths (\`units/EqualSharesOfCirclesAndRectangles.tsx\`, \`diagrams/scenes3.tsx\`)

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| equal shares | Watch "Thirds of a circle" step 1: "Equal parts are called equal shares. Cut 3 equal shares." (bridge line, decision 2) | all | Not-equal pieces are always "parts". Round 1: "This circle has equal shares." (no passive) |
| pull the shares apart | Watch "Thirds of a circle" step 2 ("Pull them apart: blue, orange, green.") | Check Q1 / Q4 Look here | Round 1 (SHC1-18): the example is 5 steps now, not 8 |
| thirds, a third | Watch "Thirds of a circle" step 4: "3 equal shares are thirds. Each share is a third." with a small stacked 1 over 3 (decision 4, not read aloud) | all | No fraction numbers anywhere else |
| 3 thirds make the whole circle | Watch "Thirds of a circle" step 5 | Check Q4, Practice "Which is bigger?", Test ("How many thirds make the whole circle?", round 1 SHE1-22) | |
| halves, a half; 2 halves make the whole square | Watch "Same size, new shape": "2 parts" until "It fits. Same size. They are halves." then "2 halves make the whole square." (round 1, Mr. Lee's word call + SHC1-19); "Which is bigger?" step 1 | all | From MG4 |
| fourths, a fourth (quarters); 4 fourths make the whole rectangle | Watch "Which is bigger?" step 3: "This one is cut into fourths. We also say quarters. 4 fourths make the whole rectangle." ("quarters" said once, decision 3) | all (only "fourths" after that) | "quarter" is also a coin in Measurement |
| cut down the middle / from one angle to the other, turn the small part | Watch "Same size, new shape" steps 2–6 | Check Q3, Practice "Same size, new shape" | Round 1 (SHE1-28): "from one angle to the other" replaces "corner to corner" |
| Equal shares can have different shapes. | Watch "Same size, new shape" last step | Check Q3 praise, Practice | |
| not thirds (3 parts, not the same size) | Watch "Not thirds" | Check Q2, Practice "Equal or not?", Test | |
| bigger / smaller, covers only part of, covers more | Watch "Which is bigger?" steps 4–5 ("A third covers only part of a half."; "A fourth is smaller than a third.") | Check Q4 (wrong line "Which one covers more?"), Practice "Which is bigger?" / "Which is smaller?" (round 1, SHC1-10; round 2, SHC2-10: the Show me caption answers the word asked), Test | Round 2 (SHE2-10): "smaller still" replaced. |
| More shares make smaller shares. | Watch "Which is bigger?" last step | Check Q4, Practice, Test explain | |
| cut into halves / thirds / fourths | Watch "Which is bigger?" ("This one is cut into halves.") | Practice "Which is bigger?" story, "Are both squares cut into halves?" | Kept only where it names the cut (Mr. Lee's word call, round 1) |
| What is each share? | Check Q1, Practice "Name the share", Test | U3 | Round 1 (SHE1-33): replaces the unfinished "Each share is …" |
| pizza, pie, cake, sandwich | Check Q4 (pizza); Practice "Which is bigger?" | U3 | Context words only. "Two pizzas, the same size." (round 1, SHE1-03: no "two same pizzas"). Round 2 (SHE2-04): each keeps its own plural ("sandwiches"); the story says "One is cut into … The other is cut into …" (SHE2-14). |

## Shell / all units

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| Key Idea | Shell, above the tabs | Explore and Practice only | Round 1 (Mr. Lee, all labs): hidden while a Unit Test is open (\`lab-base.css\`). Its text states the method, never a fact a question asks. |
| Mixed, stars, Try one like it | Shell / StepProblem | Practice | Same as every MG5 lab |

## Words this lab avoids on purpose

| Avoided | Used instead | Why |
|---|---|---|
| vertex, vertices | angle (counted), "A corner is called an angle." | Decision 1 |
| quarters (after the one bridge line) | fourths | Decision 3 |
| 1/2, 1/3, 1/4 (fraction numbers) | a half, a third, a fourth (words) | Not yet in grade 2; one stacked 1 over 3 in the Thirds Watch only (decision 4) |
| dent | points in | Round 1, SHE1-07: never taught |
| goes with | makes a pair with | Round 1, SHE1-08 |
| two same squares / pizzas | Two squares. They are the same size. | Round 1, SHE1-03: not standard English |
| is cut into parts / are counted (passive) | has equal shares, Look at the parts of …, have numbers | Round 1, SHE1-02 (grade 2: no passive). "cut into halves" kept where it names the cut |
| a whole (no picture) | the whole circle | Round 1, SHE1-22: heard as "a hole" |
| not even (for lopsided) | Its sides are not the same length. | Round 2, SHE2-01: "even" is a number word in MG5 Even/Odd |
| smaller still | smaller than a third | Round 2, SHE2-10: "still" read as "not moving" |
| rules ("Two rules") | Angles and sides | Round 2, SHE2-12 |

## Findings

- Round 1 (2026-12-04): "dent", "goes with", "two same …" and "corner to corner" removed; "lopsided" explained once; the Key Idea no longer prints answers and is hidden on Tests.
- Round 3 (2026-12-04): "spaces" (the gaps between dots on a side) used once in the "Draw it" Watch; "the faces that are not blue" replaces "the faces with no number"; Practice "Draw a shape" stories name the thing first ("Count the angles of a pentagon. Then draw it." / "Name the shape. Then draw it."), no "it" before a noun; Unit 2 Check Q2 Yes twin is 2 rows of 5.
- Round 2 (2026-12-04): "same length" is now shown in the "Draw it" Watch (tick marks), so nothing is used before it is taught. "not even", "smaller still" and "Two rules" removed; "covers more" listed.
`,Y=`# Vocabulary — MG6 Area & Perimeter

- **Level:** MG6 · **Lab:** Area & Perimeter (\`AreaAndPerimeterLab\`) · **Grade:** 3 · **Standards:** 3.MD.5, 3.MD.6 (Unit 1), 3.MD.7a–b (Unit 2), 3.MD.7c (Unit 3), 3.MD.7d (Unit 4), 3.MD.8 (Unit 5)
- **Written:** 2026-12-05 (round-0 build, from the approved mockup and decisions-2026-12-05.md). Unit order: 1 Cover a Shape with Squares → 2 Area = Rows × Squares in a Row → 3 Split a Rectangle to Find Area → 4 Area of Shapes Made of Rectangles → 5 Perimeter: the Distance Around.
- **Assumes known from earlier labs:** \`LAB_NEEDS\` = MG5 Even/Odd & Arrays + MG5 Measurement, Money & Data (\`_planning/Grade-2/…/vocabulary.md\`): row (goes across), rows of ("3 rows of 4"), array, in all / total, skip count by 2s / 5s, square / squares, top row / bottom row, side / sides; ruler, centimeter(s), inch(es), foot / feet, meter(s), unit (inches, feet, centimeters, meters are units), how much longer, the whole / the part. Also from MG2/MG1: add, take away, count on, number sentence, ☐ (spoken "blank"), double.
- **Fixer:** update this list whenever a fix adds, removes or renames a taught word.
- **Round 1 fixes (2026-12-05):** rows marked *(r1)* changed in round 1 (\`_planning/reviews/MG6_AreaAndPerimeterLab/round-1-fixes.md\`).

Paths below are relative to \`src/pages/math-levels/MG6/AreaAndPerimeterLab/\` (\`scenes1.tsx\` … \`scenes5.tsx\` = \`diagrams/\`; unit files in \`units/\`).

## Unit 1: Cover a Shape with Squares

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| unit square / 1 unit long | Watch "Cover it with squares": "This is a unit square. Each side is 1 unit long." \`scenes1.tsx:35\` | all | Blue word |
| cover it / covers | Watch first caption "How much space is inside? Let's cover it with squares."; key idea \`UnderstandingAreaAsTiling.tsx\` | all | |
| area | Watch "The area is 15 square units." \`scenes1.tsx:74\`; key idea "Area tells how many unit squares cover a shape." *(r1, E1-31)* | all | Violet word in Explore / Check / Practice; plain in Tests |
| square units | Watch \`scenes1.tsx:29\`, \`:74\`; every area answer has the suffix "square units" | all | Decision 12: always in words |
| No gaps. No overlaps. / gap / overlap | Watch "No gaps, no overlaps" \`scenes1.tsx:69\`; the gap square waits beside, the overlapping square slides back (\`gapsFrames\`, \`:87\`) | all | |
| ~~laid right~~ → Do the squares cover it with no gaps and no overlaps? | Check 2; Practice "No gaps"; Test *(r1, E1-27)* | Check, Practice, Test | Yes / No. "Laid" is gone from student text |
| count one row / add the rows | Watch rows slide in with running totals; key idea "Count one row. Then add the rows, one at a time." | all | Thicker line after every 5th square (decision 6) |
| the edge / the middle squares | Check 3 "Mia counted only the pink squares on the edge. Should she count the middle squares too?" *(r1, E1-10)*; Practice "The middle counts"; hint frame "The middle squares are inside too. They count." | Check, Practice, Test | The edge-only count is the named mistake. "Edge" is first said in Check 3 (no Watch says it); the pink squares show it |
| one more row | Practice "Add the rows" words-first step 2: "Lay one more row of N." with its own picture (the new row in violet) *(r1, C1-04)* | Practice | |
| Same area, new shape / looks different | Watch tab "Same area, new shape" (\`sameAreaFrames\`) | Explore, Check 4, Practice "Which has more?", Test | "The same" is a third button |
| Picture the lines / marks | Watch tab "Picture the lines" (\`partialFrames\`); Practice "Only marks"; Test "Only a few marks are drawn." | all | |

## Unit 2: Area = Rows × Squares in a Row

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| top side / the side | Watch "The top side is 7. So 7 squares fit in each row." \`scenes2.tsx:78\`; hint frames "Look at the top side." / "Look at the side." \`:114\` | all | Top orange, side blue |
| squares in a row | Unit title; Check 1 "How many squares fit in one row?" | all | |
| × / "We write 3 × 7." / times (spoken) | Watch "3 rows of 7. We write 3 × 7." \`scenes2.tsx:98\`, spoken "3 times 7" \`:100\` | Units 2–5 | NEW: Even/Odd & Arrays avoided ×. Rows first (decision 1) |
| a missing side / Add rows until you reach … | Watch "Find a missing side": "Add rows until you reach 24: 4, 8, 12, 16, 20, 24." \`scenes2.tsx:224\` *(r2, E2-42)* | Check 2, Practice, Test | No ÷ (decision 1) |
| number sentence that matches | Check 2 pick "3 × 5 = 15 / 15 + 5 = 20 / 3 + 5 = 8"; Practice "Which number sentence matches?" | Check, Practice | |
| square feet / square meters / square centimeters | Watch tab "A rug: square feet" ("Each square is 1 square foot."); Check 4 "How much floor does the rug cover? Pick the right words." 16 feet / 16 square feet *(r1)* | Units 2, 5, Tests | Never "sq ft" (decision 12). The unit word is held back until the pick (r1, M2) |
| long / wide | Watch tab "A rug" adds a frame: "The top is 6 feet long. The side is 4 feet wide." *(r1, E1-03; r2 wording, E2-39/E2-42)* | Units 2, 5 stories, Tests | Lead call M10: "long" is the side across (the top) and is never shorter than "wide" (the side going down). Unit 4 says "the pink part's top", never "wide" |
| How much space does it cover? / How long is the other side? / Pick the right words. | Practice "Square units" story *(r1, C1-08/E1-08)*; Unit 5 *(r1, E1-06)* | Units 2, 5, Tests | Replaces "How do we say…?" |
| add the sides (the trap) | Check 3 "Add the sides: 4 + 7" leaves gaps (\`addSidesTrapFrames\`) | Check, Practice diagnose, Test | Named wrong way |

## Unit 3: Split a Rectangle to Find Area

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| break apart / cut / cut after 5 | Watch "Adding 7s is hard. Break the 7 apart." then "7 is 5 and 2. Cut after 5." \`scenes3.tsx:73\`, \`:104\` | Units 3–4 | Decision 3: never "distributive" |
| part / green part / pink part | Watch: parts fill green then pink with running totals | Units 3–4 | Green / pink words match the picture (not in Tests) |
| Both parts keep all the rows. | Watch \`scenes3.tsx:112\`, rings on both sides; key idea | Unit 3 all | The named mistake: a short pink part (Leo's cut) |
| Add the parts. / Every square is still there. | Watch \`scenes3.tsx:143\`, \`:149\` (was "No squares were lost.", passive, *r1 E1-21*) | Units 3–4 | |
| Where do you cut? Make the adding easy. / rows of 5 / That works. | Practice "Choose the cut" *(r1, C1-14)*: tap a dashed line. *(r2, C2-08)*: every cut is right; a cut that is not after 5 adds "That works. Rows of 5 are easy to add, too." *(r3, E3-45)*: now "That works. Next time, try rows of 5. They are easy to add." | Practice | Builds on "A cut after 5 makes adding easy" (key idea) and "The cut does not change it" (Check 3) |
| What is the area of the green part? / How many rows does the pink part have? | All of Units 3–4 *(r1, E1-18, E1-19)* | Units 3–4, Tests | Same words in Practice and Test |
| Here is one rectangle … We cut it two ways. | Practice "Two cuts" story, Watch caption *(r1, E1-22)* | Practice | |
| Another cut / The parts always add up to the whole. | Watch right "Another cut" (6 × 7 cut after 3); Check 3 two cuts \`scenes3.tsx:199\` | Check, Practice "Two cuts", Test | |
| Two rectangles joined | Watch tab (Unit 4's L scene) | Explore | Bridge to Unit 4 |

## Unit 4: Area of Shapes Made of Rectangles

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| not a rectangle / cut it into 2 rectangles | Watch "This shape is not a rectangle. Find its area." → "Cut it into 2 rectangles." (\`lFrames\`) | all | |
| its own side / own sides | Watch "How many rows does pink have? Look at its own side: 2." *(r1)*; hint "Look at the pink part's own side." | all | Reusing the tall side is the named mistake |
| cut down / cut across | Now you try; Practice "Cut and add" picture draws: the student taps a cut, either is right, then the other cut plays *(r1, C1-18)* | Practice | Across: "Green: 5 − 2 = 3 rows. Pink: 4 + 3 = 7 in each row." *(r2, C2-09)*: the replay of the other cut names the parts by place: "The other way: cut down." / "the left part", "the right part", "the top part", "the bottom part" |
| a side with no number / the whole bottom / How long is the pink part's top? | Watch right "A side with no number": "The pink part's top has no number. The whole bottom is 8." \`scenes4.tsx:119\`, the green top slides down; "The pink part's top is 3." *(r1, M10)* | all | 8 − 5 = 3. The found top is orange like every top (r1, M14) |
| a corner is missing / fill in the missing corner / take it away / the corner is not part of the shape | Watch tab "A corner is missing" (was "Take away the corner") \`scenes4.tsx\` (red slash, the take-away rule); Check 4 "This shape is 4 rows of 6 with a corner missing. We fill in the corner. Do we add the corner or take it away?" *(r1, E1-04)* | Explore, Check 4, Practice, Test | Red word "away". "by" and "cut off" are gone; "cut" only means split into parts |
| stairs / each step is its own rectangle / the part on the right | Watch tab "Stairs"; Practice "Stairs" and a Unit 4 / Module Test item *(r1, C1-19)* | Explore, Practice, Test | 3rd part teal; called "the part on the right" (a place) |

## Unit 5: Perimeter: the Distance Around

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| perimeter / the distance around / walk around | Watch "Walk around": a dot walks, each side lights orange with a running total \`scenes5.tsx:65\`, \`:74\`; key idea | Unit 5, Module Test | Orange word; perimeter only in Unit 5 (decision 2) |
| The other side is the same. / The bottom is the same as the top. | Watch walk captions \`scenes5.tsx\` (\`walkFrames\`) | Unit 5 | |
| halfway around / a faster way / double it | Watch "A faster way: 5 + 3 = 8. That is halfway around." \`scenes5.tsx:85\`, "8 + 8 = 16" | Unit 5 | Decision 13: no formula |
| Area or perimeter? / covers the inside / goes around / a length | Watch right "Area or perimeter?" (\`areaPerimFrames\`): "Area covers the inside … Perimeter goes around …" | Check 1–2, Practice, Test | Hints "Going around is a length." / "Covering counts squares." *(r1, E1-32)* |
| How much space does the rug cover? / How long is the tape? / Pick the right words. | Check 1–2, Practice "Area or perimeter?", Test *(r1, E1-05, E1-06)* | Unit 5, Tests | Replaces "How many square meters of rug?" / "How do we say the fence?" |
| Take 14 away from 20. | Check 3 why, Practice diagnose *(r1, E1-24)* | Unit 5 | Replaces "What is left of 20?"; "left" now only names a place |
| fence, tape, ribbon, string (around); grass, rug, paint, stickers (cover) | Check 1–2; Practice "Area or perimeter?" stories | Practice, Test | |
| Add the sides you know. / the missing side | Watch tab "Find a missing side" (\`missingPerimFrames\`) | Check 3, Practice, Test | 20 − 14 = 6 |
| Half of 20 is ☐. (a rectangle's missing side) | Practice "A rectangle's missing side" (\`rectHalfFrames\`): "The top and one side are halfway around." | Practice, Test | Halving by "what number plus itself" |
| Same fence, different space / The same perimeter, but not the same area. | Watch tab (5 × 1, 4 × 2, 3 × 3; then 6 × 2 and 4 × 3) (\`compareRectFrames\`) | Check 4, Practice, Test | "Which has more area, or are they the same?" *(r1, E1-11)* |
| the side with the question mark | Test and Unit 2 / 5 prompts *(r1, E1-02)* | Tests, Practice | Never a bare "?" in text (it is spoken "what number") |

## Shell / all units

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| Watch / Now you try / Check for Understanding / Try one like it | Shell and Explore (same as MG5 labs) | all | Read-aloud on; no on-screen number pad (decision 4) |

## Words this lab avoids on purpose

| Avoided | Used instead | Why |
|---|---|---|
| distributive (property) | Split a rectangle / break apart / parts | Decision 3 |
| sq ft, sq m, cm, m, ft | square feet, square meters, centimeters, meters, feet | Decision 12 |
| ÷, divide, factor | Add rows until you reach …; half of … | Decision 1 (no ÷ sign) |
| length × width, P = 2 × (l + w) | rows of …; top + side, then double it | Decision 13 |
| tiling / tile | cover it with squares | Grade-3 words |
| decompose / composite / rectilinear | cut into rectangles; shapes made of rectangles | Grade-3 words |
| 4 by 6, cut off *(r1, E1-04)* | 4 rows of 6, a corner is missing | "by" was never taught; "cut" keeps one meaning (split into parts) |
| 2 times (occasions) *(r1, E1-16)* | twice; "Two squares cover the same space." | "times" means × in this lab |
| How do we say …? *(r1, E1-06)* | How long is …? / How much space does … cover? Pick the right words. | Not English as asked |

## Findings

- **New in this lab:** × ("We write 3 × 7.") — MG5 Even/Odd & Arrays avoided multiply / times / ×. MG6 Multiplication Foundations (if built first) may teach it too; check the board order.
- "whole" (the whole area / the whole bottom) is flagged by the English check as a homophone (hole); it is always said over a picture.
- *(r1)* Unit 5 says perimeter is "the distance around"; Practice and Test questions ask "How long is the fence?" (a length), so "distance" is only the title word.
`,V=`# Vocabulary — MG7 Division & Word Problems\r
\r
- **Level:** MG7 · **Lab:** Division & Word Problems (\`DivisionAndWordProblemsLab\`) · **Grade:** 3 · **Standards:** 3.OA.2 (Unit 1), 3.OA.6 + 3.OA.4 (Unit 2), 3.OA.7 (Unit 3), 3.OA.8 (Unit 4)\r
- **Written:** 2026-12-06 (round-0 build); rewritten in the board format in round 1 (same format as MG7 Multiplication Foundations).\r
- **Assumes known from earlier labs:** MG7 Multiplication Foundations (equal groups, in each, × / times, rows of, start from a fact you know, take away 1 row, square, Fact Warm-up) + MG6 Place Value & Fluency (tens) + earlier add / take away, count on, ☐ (spoken "blank").\r
- **Fixer:** update this list whenever a fix adds, removes or renames a taught word.\r
- **Round 1 fixes (2026-12-06):** rows marked *(r1)* changed in round 1 (\`_planning/reviews/MG7_DivisionAndWordProblemsLab/round-1-fixes.md\`).\r
- **Round 4 (2026-12-09, E4-56):** rewritten for the 4-unit lab after Mr. Lee's 2026-12-09 decisions: the old Unit 4 (Find the Missing Number) is merged into Unit 2, the old Unit 5 is now Unit 4, and the estimation words (about right, the nearest ten) are gone with the estimation steps. Rows marked *(r4)* are new or changed in round 4.\r
\r
Paths below are relative to \`src/pages/math-levels/MG7/DivisionAndWordProblemsLab/\` (\`dwScenes.tsx\` = \`diagrams/dwScenes.tsx\`; unit files in \`units/\`).\r
\r
## Unit 1: What Division Means\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| share equally (into / onto) | Watch "12 cookies. Share them equally onto 3 plates." (\`shareScene\`) *(r1, E1-24: "onto" for plates)* | all | |\r
| round (a dealing turn) | Watch "Give 1 to each plate. One round uses 3." | Unit 1, Unit 4 share-twice | Only this meaning *(r1, E1-01)*; the lab no longer rounds numbers *(r4)* |\r
| Which equation tells the story? | Practice and Test pick first: N ÷ G = ☐ against G ÷ N = ☐ and N × G = ☐ (or N − G = ☐); "Two stories": "Which equation tells Story A?", then Story B asked on its own ("Story B: 30 shells. Put 6 in each jar. How many jars?" *(r6, E6-67)*); its show-it says "Story B has the same equation: N ÷ G."; wrap-up "Both stories have the same equation: 30 ÷ 6." *(r6, E6-68)* *(r4, C4-07, C4-08; r5, C5-03 + E5-63 a)* | Unit 1, Module Test | The pick's explain is just "Yes! It shares …" / "Yes!" *(r4, E4-55 b)* |\r
| equal groups / in each | Watch "Fill a plate with 3." (\`groupScene\`), "Fill the next bag" *(r1, E1-12)* | all | |\r
| ÷ / divided by / the division sign | Watch "We write it with the division sign. We say 12 divided by 3." *(r1)* | all | Named once, after doing it (1A) |\r
| the number of plates / bags / rows | Explain lines "3 is the number of plates." *(r1, E1-11)* | all | Never "3 is the plates" |\r
| row (rows of) / in each row | Tab "Rows": rows move out of a pile (\`rowsScene\`) *(r1, C1-08)*; "How many in each row?" deals the pile into the rows: "Give 1 to each row." *(r2, C2-28)* | Units 1–3 | In Unit 3 a row is linked to a group once (see "groups of") *(r4)* |\r
| What does the answer count? | Two-meanings tab; Test "In Story A, what does the answer count?" *(r1, E1-14)* | Unit 1 | |\r
\r
## Unit 2: Division and Missing Numbers\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| think of a × fact | Watch "32 ÷ 8: what times 8 is 32? ☐ × 8 = 32." (2A) | Units 2–4 | |\r
| times fact (× fact) | "Think of a times fact"; Key Idea "a times fact" *(r4, E4-48)* | Units 2–4 | |\r
| factor | Watch, once: "The numbers we multiply are called factors." *(r1, E1-15; lead's call)* | Unit 2 Watch only | Never asked |\r
| the other way | "30 in 5 rows is 6 in each row." | Units 2, 3 | |\r
| the same 3 numbers / one times fact gives two division facts | Tab end summary; Key Idea *(r1)* | Unit 2 | |\r
| the blank | Every typed prompt with ☐ ("What goes in the blank?") *(r1, checklist)*; "Is the blank the number of groups?" / "The blank is the number in each group." *(r4, E4-46)* | all | Never "the box" (a box is a container in the stories). ☐ stays inside equations only |\r
| missing number | the dashed grey "?" in pictures (11A); Watch "4 groups of 6. The missing number is 4: 24 ÷ 4 = 6." *(r4, E4-47; was "The ? is 4")*; picture caption "42 in all. The missing number is 42." *(r6, E6-73)* | Unit 2 | "?" is never used as a noun in speech |\r
| total (comes first) | Tab "The total comes first" ("20 = 4 × ☐") | Unit 2 | Merged from the old Unit 4 *(r4)* |\r
| The total is missing / How many groups? / Find the missing number | Practice titles *(r4, E4-48 a: "How many groups?" replaces "Divide"; r5, C5-07: "Find the missing number" replaces "The total is missing", which stays in the Watch, Look here, hint and wrap-up)*; half the draws are the bare equation "☐ ÷ 5 = 7. What goes in the blank?" with the meaning in the hint *(r4, C4-11)* | Unit 2 | |\r
| shares some … equally / How many does she share? | Watch caption "Ben shares some cookies equally onto 3 plates. Each plate gets 5. How many cookies does he share?" *(r5, E5-61 a)*; half of "Find the missing number" is this story *(r4, C4-02)*; its explain writes the story's equation: "The story's equation is 42 ÷ 7 = 6." *(r5, E5-59; r6, E6-68)* | Unit 2, Module Test | |\r
| Now this one | Practice and Check follow-up "Now this one: ☐ ÷ G = S + 1" (was "Check it: 36 ÷ 4 = ☐") *(r4, C4-10)*; Test follow-up *(r3, E3-37)* | Unit 2 | |\r
| Now find it | Check and Practice follow-up "Now find it: 28 ÷ 7 = ☐" / "Now find it: N ÷ R = ☐" *(r4)* | Unit 2 | |\r
\r
## Unit 3: Division Facts\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| a fact you know | Watch "Start with a fact you know: 5 groups of 7. 5 × 7 = 35." *(r4)* | Unit 3 | |\r
| groups of (a groups sentence) | Watch row caption "Rows of 7. Each row is a group of 7." links the picture's rows to the sentence's groups *(r4, C4-06 + E4-41)*; the sentence "56 = 5 groups of 7 + ☐ groups of ☐ = ☐ groups of 7" (Mr. Lee 2026-12-09); framed problem header "56 = ? groups of 7" *(r4)* | Unit 3 Practice, Check, Test, Module | ONE horizontal line, never stacked, in Practice, the Check and the Test *(Mr. Lee 2026-12-10, rule page Q3 note; replaces r4 C4-06's breaks before +, − or =)*; grammar wins next to a blank: "☐ group of 7" when the answer is 1, "☐ groups of 7" otherwise *(Mr. Lee 2026-12-10, rule page Q1 Skip; undoes r5 C5-01)*; written filled in (answer chip, Test review) "1 group of 4" *(r6, E6-64)*; header said "56 equals how many groups of 7?" *(r5, E5-60)* |\r
| Fill in the blanks. | "Now use it. Count on by 7s from 35 to 56. Fill in the blanks." / "Now use it. Take away groups of 6 from 60 to get 48. Fill in the blanks."; Test "Find 56 ÷ 7. Start from a fact you know. Fill in the blanks." *(r4, E4-44)* | Unit 3 | |\r
| count on / skip count by 5s | Watch "Count on by 7s: 42, 49, 56."; hint "Skip count by 5s, C times" *(r1)* | Unit 3 | |\r
| take away groups / think in tens | Practice title "Think in tens" *(r3, C3-40 + E3-35)*; Watch label "27 ÷ 3: think in tens", "Start with 10 groups of 3", "Take away 1 group of 3"; 9 groups only, always take away 1 group *(Mr. Lee 2026-12-10, rule page Q3 Skip; undoes r4 C4-05's 8 groups = 10 take away 2)*; Look here "Start with 10 groups. Then take away 1 group." *(2026-12-10; was "take away groups", r5 E5-63 c)*; Key Idea "Or 10 groups, then take away 1 group." *(2026-12-10)*; Check Q4 asks the take-away in its own box *(r5, C5-08)* | Unit 3 | |\r
| nothing to share | Watch "Nothing to share. Share 0 into 4 groups." *(r1)* | Unit 3 | Never ÷ 0 (6A) |\r
| quotient | Key Idea, once: "The answer to a division is called the quotient." (3A) | Unit 3 | Never asked |\r
| one more row / one more row again / adds 1 | Tab "One more row"; Practice follow-up "One more row again: P ÷ C = ☐" *(r1, C1-02)*; "One more row adds 1 to the answer." *(r2, E2-34b)* | Unit 3 | |\r
| easy facts / 5 groups and more / square facts | Practice titles "Easy facts: 1, 2, 5, 10 and 0", "5 groups and more", "Square facts" *(r4, C4-06; r5, C5-04: no example in the title)*; Key Idea "A square fact uses the same number twice, like 5 × 5." teaches "square fact" *(r6, E6-72; 5 is never a square draw)* | Unit 3 | |\r
\r
## Unit 4: Two-Step Word Problems\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| equation / one equation for the whole story | Watch "One equation for the whole story: 6 × 8 − 19 = s." (8B); Practice step "Write one equation for the whole story. Use the numbers from the story." *(r4)* | Unit 4 | |\r
| Use the numbers from the story. / Keep 6 × 4 in the equation. | Reason after a worked-out number: "24 is not in the story. Use the numbers from the story: 6 × 4."; hint "6 bags of 4 is 6 × 4. Keep 6 × 4 in the equation. Then take away 9." *(r4, E4-49)* | Unit 4 | Never "worked out" (new phrasal verb) |\r
| sign (the sign picker) | Empty picker is read "sign" *(r4, E4-51)*; "Which sign goes in the blank?" Check Q2–Q3 *(r1, C1-19; r4, E4-54 a)* | Unit 4 | |\r
| altogether | Check Q1 follow-up "Altogether means in all. How many marbles are in the bags altogether?" *(r4, E4-52; r5, E5-62: the meaning first)* | Unit 4 | Taught at its first use |\r
| letter / Call it n. | Every story names its letter first: "Call it n." Letters n, k, p, s only *(r1, E1-03, E1-13)*; every Test item puts "Call it n. Write one equation for the whole story." on line 2, share twice too *(r3, E3-36; r4, E4-54 c)* | Unit 4 | Never a, c, b, i, o… (words or letter names that sound like words) |\r
| step 1 / step 2 / another step | "Do you need another step?" (one question only) | Unit 4 | Verbs vary: gives away, loses, gets, buys, finds *(r1, C1-22)* |\r
\r
## Shell / all units\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| Division Fact Warm-up / timed | Practice button "Division Fact Warm-up"; offer "Warm up first? 10 timed division facts." *(r1)* | Units 3–4 Practice | Was "÷ Fact Warm-up" (a sign read aloud) |\r
| Module Test | "25 questions from all 4 units." *(r4, C4-14)* | Module Test | |\r
| Look here | Check help pointer; "Look here. We write it with the division sign." *(r1)* | all | Shared |\r
\r
## Words this lab avoids on purpose\r
\r
| Avoided | Used instead | Why |\r
|---|---|---|\r
| dividend / divisor | the total, the number of groups, how many in each | Decision 3A |\r
| remainder | — | Decision 4A: no remainders |\r
| the box (for ☐) | the blank | Boxes are containers in the stories *(r1)* |\r
| the unknown | the number you need to find | Not taught *(r1, E1-17; r4 Key Idea)* |\r
| parentheses | stories start with × or ÷ | MG7 Multiplication decision 7A *(r1, C1-23)* |\r
| ÷ 0 | — | Decision 6A |\r
\r
## Findings\r
\r
- **factor** is taught once in Unit 2's Watch (lead's call, E1-15) because the unit title says "Missing Factors"; MG7 Multiplication lists factor as avoided. It is never asked. Round 4: the unit title is now "Division and Missing Numbers", so nothing else uses the word.\r
\r
## Round 6 notes (2026-12-09)\r
\r
- **Ella is the lab's one checker** *(r6, E6-66)*: every "says … Is she right?" claim (Checks, Practice, Tests) is "Ella says …"; Ella is not in the story name pool. The Unit 2 Check's "Sam says 28 ÷ 7 = 5" and the Unit 3 Check's "Ana says …" are now Ella.\r
- **Unit 1 Check Q2 part 3** *(r6, C6-01 + E6-65)*: "Now there are 4 plates, with 6 on each. How many cookies?" Look here: "Look here. Each plate has the same number. Skip count by it."\r
- **Unit 3 Check Q4 box 2** *(r6, C6-02 + E6-70)*: active voice, "How many groups do you take away?" (not "are taken away").\r
\r
`,z=`# Vocabulary — MG6 Fractions Foundations

- **Level:** MG6 · **Lab:** Fractions Foundations (\`MG6/FractionsFoundationsLab\`) · **Grade:** 3 · **Standards:** 3.NF.1 (Unit 1), 3.NF.2a–b (Unit 2), 3.NF.3c (Unit 3), 3.NF.3a–b (Unit 4), 3.NF.3d (Unit 5)
- **Written:** 2026-12-05 by the round 1 fixer (E1-25), read from the code after the round 1 fixes (\`reviews/MG6_FractionsFoundationsLab/round-1-fixes.md\`). Unit order: 1 What a Fraction Is → 2 Fractions on a Number Line → 3 Fractions Equal to Whole Numbers → 4 Equivalent Fractions → 5 Comparing Fractions.
- **Assumes known from earlier labs:** MG5 Shapes & Equal Shares (\`_planning/Grade-2/ShapesAndEqualSharesLab/vocabulary.md\`): equal shares, halves, thirds, fourths, a half / a third / a fourth, the whole circle, "More parts make smaller parts.", lay one part on the next one, it fits / it does not fit, look for a gap. MG5 Place Value to 1000: number line, greater than / less than / equal to, the open side faces the greater number, ☐ (spoken "blank"). MG2: count on, take away, left.
- **Fixer:** update this list whenever a fix adds, removes or renames a taught word.

Paths below are relative to \`src/pages/math-levels/MG6/FractionsFoundationsLab/\` (\`scenes1.tsx\` … \`scenes5.tsx\`, \`ff.tsx\`, \`tools.tsx\` = \`diagrams/\`; unit files in \`units/\`). Colors: blue = the parts we count and the top number; orange = the cuts, the equal parts and the bottom number; violet = the whole. No colors in Tests.

## Unit 1: What a Fraction Is (\`units/WhatAFractionIs.tsx\`, \`scenes1.tsx\`)

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| 1 whole | Watch "Count the fourths": "Here is 1 whole." (violet ring) | all units | Always with its object or "1": "the whole bar", "1 whole" (E1-11; whole / hole) |
| equal parts | Watch "Count the fourths": "Equal shares are equal parts. Cut it into 4 equal parts." (bridge line from MG5) | all | "This bar has equal parts." (no passive, E1-08) |
| fraction | Unit title; Watch "Write the fraction" | all | |
| top number / bottom number | Watch "Count the fourths": "The bottom number tells the equal parts." / "The top number tells the blue parts." | all | Typed top first; Look here says "Top number first" (E1-03) |
| numerator / denominator | Watch "Show 5 eighths" only (said once, decision 5) | Watch only | Never asked |
| 1 fourth, each part is 1 sixth | Watch "Each part is 1 fourth." | all | "Each part is 1/6. How many parts make 4/6?" replaces "parts of size" (E1-17) |
| halves, thirds, fourths, sixths, eighths | Watch tabs; fraction names read by the voice ("3 fourths") | all | No fifths, sevenths or twelfths anywhere (Unit 4 tools stay inside 2, 3, 4, 6, 8) |
| shade (tap parts to shade them blue) | Now you try: "Tap parts to shade them blue." | Now you try, Practice "Show the fraction", Test | Then "blue" only (E1-23) |
| blue parts / white parts | Watch counts; Check Q3 follow-up "How many eighths are white?" | Unit 1 | |
| apart ("The blue parts are apart. It is still 3 fourths.") | Watch "Count the fourths", last step: a blue part moves to the end (C1-23) | Check Q4, Practice, Test | |
| not equal / Lay a real part on the blue part | Watch "Not fourths" | Check Q2, Practice "Equal parts?", Test | |

## Unit 2: Fractions on a Number Line (\`units/FractionsOnANumberLine.tsx\`, \`scenes2.tsx\`)

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| number line, 0 to 1 | Watch "Fourths on a line" | Units 2–4 | |
| mark / marks | Watch: the marks draw in | Unit 2 | "Count the spaces, not the marks." |
| equal spaces | Watch "Cut the line from 0 to 1 into 4 equal spaces." | Unit 2 | "How many equal spaces are there from 0 to 1?" (E1-26) |
| cut in half / cut each space into 3 | Watch tab "Make the marks" (sixths, C1-18); MakeMarks / TapMark tools | Now you try, Practice "Make the marks, then place it", Test | "into 3", never "in 3" (E1-30); "in half" stays |
| hop / hops | Watch: hops from 0 to the point, counted | Units 2–4 | |
| point ("Put 3/4 on the line"), tap the mark | Check Q3 lettered marks; Practice "Make the marks, then place it"; Test "Put … on the line" (C1-03) | Unit 2, Module Test | |
| past 1 | Watch tab "Past 1" | Practice "Past 1?", Test | |

## Unit 3: Fractions Equal to Whole Numbers (\`units/FractionsEqualToWholeNumbers.tsx\`, \`scenes3.tsx\`)

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| whole number | Watch "Whole numbers are 0, 1, 2, 3 and so on." (E1-06, spoken) | Unit 3 all | NEW for grade 3 |
| fill 1 whole bar | Watch "6 sixths fill 1 whole bar." | Unit 3 | |
| whole bars / wholes | Watch "Count the wholes" | Unit 3 | "2 counts the wholes." (E1-28) |
| over 1 ("3 is 3 over 1") | Watch "Write 3 as a fraction": "Each whole is 1 part. Count the parts: 3. 3 is 3 over 1." (E1-12) | Unit 3, Tests | "over" is said only for a bottom number of 1 (decision 2) |
| left over / No parts left over | Now you try "No parts left over." (E1-15) | Unit 3 | |
| land on a whole number | Watch "8 fourths and 2 are the same point."; Practice "Land on a whole number"; Test (C1-09) | Unit 3 | |

## Unit 4: Equivalent Fractions (\`units/EquivalentFractions.tsx\`, \`scenes4.tsx\`)

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| equivalent / same amount | Watch "Cut again": "Same amount, more parts. They are equivalent." | Units 4–5 | |
| cut each part in half / into 3 | Watch "Cut again"; Now you try (only cuts that stay inside 2, 3, 4, 6, 8) | Unit 4 | |
| the first bar / the second bar; the line in fourths | Watch captions name bars and lines by what they show (E1-02) | Units 4–5 | Never "top bar", "bottom point", "on top" for screen position |
| same point | Watch "Same point": "Draw a line down from the first point. It lands on the second point." | Unit 4 | Hints say "Look straight down…" (E1-16) |
| the ends match / do not match | Watch tabs "Not the same" (1 third vs 2 fourths) and "The ends match" (3 sixths vs 4 eighths, round 3 C3-07): "Draw a line down from where the blue ends in the first bar." | Unit 4 "Same or not?" | |

## Unit 5: Comparing Fractions (\`units/ComparingFractions.tsx\`, \`scenes5.tsx\`)

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| greater than / equal to / less than, ☐ "the blank" (the voice says "blank"; never "the box", round 2 E2-40) | Watch "Same bottom number"; sign question "4/6 ☐ 2/6. Which sign goes in the blank?" (E1-04, E2-40) | Unit 5, Tests | Signs always in the order > = < |
| The open side faces the greater fraction. | Watch; hints (E1-37) | Unit 5 | |
| More blue parts make a greater fraction. (same bottom number) / More equal parts make smaller parts. (same top number) | Watch captions (the "Same bottom number" sign caption says it from round 3, E3-62); sign hints; Check Q1, Q2, Q4 | Unit 5 | Round 2 E2-39: each line names what is counted ("blue parts" vs "equal parts"); never "More parts is more" |
| same bottom number / same top number | Practice titles; Watch tabs | Unit 5 | |
| cover ("2 eighths cover 1 fourth") | Watch "Same top number" and "Same whole?" ("2 fourths cover 1 half: 1, 2.", round 3 C3-04); Practice cover count; "Sam says…" Show me | Unit 5 | |
| the same whole / the wholes are the same size | Watch "The same whole" (C1-05) | Unit 5, "Sam says…" | |
| Sam says 1/3 is bigger than 1/2. Is Sam right? | Check Q3, Practice "Sam says…", Tests | Unit 5 | Names the fractions, never a pictured piece (E1-01) |

## Words never used (by design)

- quarter / quarters (coin clash), fifths, sevenths, twelfths, sixteenths
- "multiple", "divides evenly", "remainder" (grade 4)
- "parts of size 1/d" (E1-17), "garden" and "board" in stories (E1-18: now "paper strip" and "cracker")
- "on top", "top bar", "bottom point" for screen position (E1-02)
- bare "a whole" / "the whole" with no object (E1-11)
- "the box" for ☐ (E2-40: say "the blank"); "More parts is more" (E2-39)
`,$=`# Vocabulary — MG7 Multiplication Foundations

- **Level:** MG7 · **Lab:** Multiplication Foundations (\`MultiplicationFoundationsLab\`) · **Grade:** 3 · **Standards:** 3.OA.1 (Unit 1), 3.OA.3 (Unit 2), 3.OA.5 (Unit 3), 3.OA.7 (Unit 4), 3.OA.9 (Unit 5), 3.NBT.3 (Unit 6)
- **Written:** 2026-12-06 (round-0 build); rewritten in the board format in round 1 (E1-19). Unit order (decision 3A): 1 What × Means → 2 Word Problems → 3 Turn It and Break It Apart → 4 Facts → 5 Patterns → 6 Multiplying by Tens (moved in from MG6 Place Value; keeps its own words).
- **Assumes known from earlier labs:** \`LAB_NEEDS\` = MG5 Even/Odd & Arrays + MG6 Place Value & Fluency to 1000: row (goes across), column, rows of, array, in all / total, skip count by 2s / 5s / 10s, equal, pair / partner, even / odd, double, tens / hundreds, digit, add, take away, count on, ☐ (spoken "blank").
- **Fixer:** update this list whenever a fix adds, removes or renames a taught word.
- **Round 1 fixes (2026-12-06):** rows marked *(r1)* changed in round 1 (\`_planning/reviews/MG7_MultiplicationFoundationsLab/round-1-fixes.md\`).

Paths below are relative to \`src/pages/math-levels/MG7/MultiplicationFoundationsLab/\` (\`mfScenes.tsx\` = \`diagrams/mfScenes.tsx\`; unit files in \`units/\`).

## Unit 1: What Multiplication Means

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| equal groups | Watch "3 bags of 4": every bag gets the same number of dots (\`groupsScene\`, \`mfScenes.tsx:57\`); Key Idea "Equal groups each have the same number of dots." *(r1)* | all | |
| in each / in each bag | Watch: the bags appear first, then "How many in each bag?" and the labels come in (\`mfScenes.tsx:110\`) *(r1, C1-06)* | all | The first number is the groups (decision 5A) |
| × / times | Watch "We write it with the times sign. We say 3 times 4." (\`mfScenes.tsx:169\`) | all | Decision 1A |
| groups of | "3 groups of 4"; Check "What does 3 × 4 mean?" (3 groups of 4 / 4 groups of 3 / 3 + 4) *(r1)* | all | |
| row / Each row is a group | Watch tab "Rows" (\`mfScenes.tsx:190\`) | Units 1–6 | From MG5; here a row is a group (decision 2A) |
| not equal groups | Watch tab "Equal groups and not equal groups" (\`mfScenes.tsx:296\`) | Unit 1, Unit 2 add-or-multiply | Then we add |

## Unit 2: Word Problems

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| holds / Each box holds… | Watch tab "Each bag holds 10" (\`mfScenes.tsx:110\`); Practice "Each box holds…" *(r1, E1-23)* | Unit 2 | |
| What are the groups? | Check Q1 pick (the boxes / the eggs) *(r1, C1-03)* | Unit 2 Check, Practice | Asks the role, not a copied number |
| end to end | Watch "Lay them end to end." (\`mfScenes.tsx:476\`) | Unit 2 lengths | No ruler (decision 9A) |
| feet / inches / long | Stories "Each ribbon is 5 feet long." (\`mfScenes.tsx:447\`, \`MultiplicationWordProblemsTest.tsx:35\`) | Unit 2 | See Findings: from MG5 Measurement |
| add or multiply | Watch: a group joins another (add) vs. equal groups (multiply) (\`mfScenes.tsx:394\`) | Unit 2 | |
| times as many | Watch tab "Mia has 3 stickers. Jo has 4 times as many." = 4 groups of 3 (\`mfScenes.tsx:497\`); Practice "What does 4 times as many mean here?" *(r1)* | Unit 2 | Decision 8B; no "half as many" *(r1, G-2)* |

## Unit 3: Turn It and Break It Apart

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| turn it | Watch "Turn it." (\`mfScenes.tsx:584\`), every dot stays | Units 3, 5 | No property names (7A) |
| the same total | Watch "The same total." | Units 3, 5 | Practice "Which is the same total as 4 × 7?" *(r1, C1-13)* |
| break it apart / cut / part | Watch "Cut after 5." green part and pink part; "Each part keeps all the rows." (\`PropertiesOfMultiplication.tsx:39\`) | Unit 3 | Key Idea "any cut works" *(r1)* |
| Multiply two numbers first. Pick two that are easy. | Watch "Three numbers" (\`mfScenes.tsx:730\`); Practice "Which two first?" *(r1, C1-14)* | Unit 3 | Replaces "an easy pair" *(r1, E1-05)* |
| tray | Three-number pictures, "Each tray has 2 rows of 5." | Unit 3 | |

## Unit 4: Facts

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| start from a fact you know | Key Idea; Practice "Which fact will you start from?" *(r1, C1-21)* | Unit 4 | |
| double it | Watch "4 × 6: double the 2s"; "Double it: 2 more rows, 14 more." (\`mfScenes.tsx:967\`) *(r1, E1-21)* | Units 3, 4 | "double" is from MG2 / MG5 |
| Each column has 5 / Each column is a ten | Watch tabs "5 × 6: skip count the columns" and "10 × 6: 6 tens" *(r1, C1-20)*; \`mfLogic.ts:273\` | Unit 4 | "column" is from MG5 |
| take away 1 row | Watch "9 rows is 10 rows take away 1 row." (\`mfScenes.tsx:899\`) | Unit 4 | Never "add a zero" (11A) |
| square | Watch "7 rows of 7 is a square." (\`mfScenes.tsx:926\`) | Unit 4 | |
| 1 more in each row | Watch "7 × 8: the square and 1 more" | Unit 4 | |
| facts that are close | Practice "Facts that are close get mixed up."; Check Q4 "Close facts get mixed up." *(r1, E1-10)* | Unit 4 | Replaces "near fact" |
| Fact Warm-up / A clock will time you. | Practice button; start card "10 facts. A clock will time you. Go fast, and get them right." *(r1, E1-20)* | Units 4–6 Practice | Read aloud; the facts themselves are silent |

## Unit 5: Patterns

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| times table / times fact | Twins Watch "This is a times table. Each spot shows a times fact." (\`mfScenes.tsx\` \`twinsScene\`) *(r1, E1-15; r2, E2-35)* | Units 5, 6 | |
| down the side / across the top | "The first number is down the side. The second number is across the top." *(r1, E1-14)* | Unit 5 | |
| column of the times table / each step down | Watch "The 6s column": "Each step down is one more group of 6." (\`mfScenes.tsx:1053\`) | Unit 5 | |
| even / odd, partner | Watch "3 groups of 5": "Can every dot find a partner?"; "Odd × odd is odd." *(r1, E1-01)* | Unit 5 | From MG5 Even/Odd (decision 12A) |
| twin / across the line | Watch "They are twins across the line."; "Most answers have a twin." (\`mfScenes.tsx:1232\`) *(r1, E1-13)* | Unit 5 | |
| the digits add to 9 | Watch "The 9s" (\`mfScenes.tsx:1309\`) | Unit 5 | "digit" is from MG6 Place Value |
| missing digit | Check Q4 and Practice "The 9s": "9 × 9 = 8☐. Type the missing digit." *(r3, E3-43)* | Unit 5 | Uses "digit" from MG6 Place Value |

## Shell / all units

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| Find equal groups in word problems. | Home line (\`MG7_MultiplicationFoundationsLab.tsx:135\`) *(r1, E1-22)* | Home | Was "Find × in word problems." |
| Look here | Check help pointer | all | Shared |

## Words this lab avoids on purpose

| Avoided | Used instead | Why |
|---|---|---|
| commutative / associative / distributive | turn it, multiply two numbers first, break it apart | Decision 7A: no property names |
| parentheses | "Multiply two numbers first." | Decision 7A |
| add a zero | "10 rows of 6 is 6 tens: 60." | Decision 11A |
| ruler | "Lay them end to end." | Decision 9A |
| near fact | facts that are close | Never taught *(r1, E1-10)* |
| pair (as "an easy pair") | two numbers | *(r1, E1-05)* |
| half as many | — | Later comparison; lead's call *(r1, G-2)* |
| factor / product | the numbers / the answer | Not needed at this level |

## Findings

- **From MG5 Measurement, not in \`LAB_NEEDS\`:** feet / inches / long (Unit 2 lengths). The stories say the length ("Each ribbon is 5 feet long"), so the words are read, not decoded. The lead may add \`MG5_MeasurementMoneyAndDataLab\` to this lab's \`LAB_NEEDS\` (\`utils/levelSubsections.ts\`, lead-only).
- partner, pair and column are **From MG5** Even/Odd & Arrays, not first taught here *(r1, E1-19)*.
`,J=`# Vocabulary — MG7 Multiplying Bigger Numbers\r
\r
- **Level:** MG7 · **Lab:** Multiplying Bigger Numbers (\`MultiplyByOneDigitLab\`) · **Grade:** 3 (into 4) · **Standards:** 3.NBT.3, 4.NBT.5 (n-digit × 1-digit)\r
- **Written:** 2026-12-11 (round-0 build), same board format as MG7 Division and Multiplication Foundations.\r
- **Assumes known from earlier labs:** MG7 Multiplication Foundations (equal groups, groups of, × / times, turn it, rows of, times fact, Multiplying by Tens), MG6 Area & Perimeter (split a rectangle), MG6 Place Value & Fluency (ones / tens / hundreds, place mat, make a new ten, round to the nearest ten / hundred), ☐ (spoken "blank").\r
- **Fixer:** update this list whenever a fix adds, removes or renames a taught word.\r
\r
Paths below are relative to \`src/pages/math-levels/MG7/MultiplyByOneDigitLab/\` (\`mbScenes.tsx\` = \`diagrams/mbScenes.tsx\`; unit files in \`units/\`).\r
\r
## Every unit\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| ones / tens / hundreds / thousands | Place mat and blocks, words in place colors (ones orange, tens blue, hundreds green, thousands pink) | all | Grammar wins next to a blank: "1 ten", "☐ one" when the answer is 1 |\r
| thousand ("10 hundreds make 1 thousand") | Unit 2 Watch, 345 × 6 on the place mat (\`matFrames\`) | Units 2–5 | Thousands pink \`#be185d\` (shared) |\r
| carry / the carry | Unit 1 Watch: "20 ones = 2 tens + 0 ones. The tens are the carry." Violet rods / chips slide to the next place | all | Mr. Lee's decision: "carry" is used here (overrides the grade-3 strand note). A carry can be more than 1. Line note: "The ten is the carry." when it is 1 |\r
| break apart | Unit 1 Watch "Break apart 35 = 3 tens + 5 ones" | Units 1–3 | |\r
| multiply the ones / tens / hundreds | Written-steps step names ("Step 1. Multiply the ones.") | Units 1–4 | Ones first, always |\r
| rewrite (the ones / the tens) | "Step 2. Rewrite the ones. 20 ones = 2 tens + 0 ones" | Units 1–2 | No carry: "9 ones = 0 tens + 9 ones" |\r
| add the carry | "Step 4. Add the carry." | Units 1–3 | Stage A side facts say "+ the carry" (never the carry's number) |\r
| combine | "Step 5. Combine. 14 tens + 0 ones = 140 + 0 = 140" | Units 1–2 | |\r
\r
## Unit 1: Break Apart Tens and Ones\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| groups of / turn it around | Watch "35 + 35 + 35 + 35 = 4 groups of 35 = 4 × 35. Turn it around: 35 × 4. Same total." (\`blocksFrames\`) | Unit 1 | From Multiplication Foundations |\r
| written steps | Check and Practice lines, all on screen from the start (\`LinesBoard\`) | Units 1–2, Unit and Module Tests | Fades to joined lines after 3 clean problems in a row |\r
| the box (the box way) | Watch tab 2: the rows become a rectangle, then an empty box (\`rectFrames\`, \`boxFrames\`) | Units 1–3 | |\r
| Is ___ right? | Check 4 "Ali says 26 × 4 = 84." | Units 1, 3, 4 | "Right!" for a right No; typed follow-up every time |\r
\r
## Unit 2: Break Apart Bigger Numbers\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| place mat | Watch 345 × 6 on a hundreds / tens / ones mat (\`matFrames\`) | Units 2–4 pictures | |\r
| Compare ways / Pick a way | Required Practice type in Units 2–3 (round 1, Mr. Lee A1): new numbers each time; both ways graded as normal work, then pick a way and a true reason (\`ComparePick\`). Explore keeps a preview button. | Units 2–3 | Pick and reason never graded; Unit 3's opens with Stage B |\r
\r
## Unit 3: Stack It\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| stack (stack the numbers) | Watch "Stack the parts", then "The short way" (\`stackFrames\`) | Units 3, Module Test | |\r
| carry box | Stage A: small violet boxes over the next place; 0 typed when there is no carry | Unit 3 Stage A | Not in Tests |\r
| Stage A / Stage B | Practice: carry written, then "Keep the carries in your head." (Stage B opens after Stage A) | Unit 3 | Glossary entry "Stage A / Stage B" |\r
| answer row | Stage B and Tests: only the answer row | Unit 3, Tests | |\r
\r
## Unit 4: In Your Head\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| in your head / keep (what you kept) | Watch "Write 0, keep 3." (\`headFrames\`) | Unit 4 | Side facts read "+ what you kept" |\r
| head cloud ("In my head") | Cloud beside the answer boxes; type the digit and what you keep. Taught in the Unit 4 Watch: "This cloud is your head. Keep the carry here." | Unit 4 Watch, Check, Practice | Glossary entry "Head cloud"; gone in Tests |\r
| side by side (mistake) | "Sam wrote 30 and 15 side by side." | Unit 4 | |\r
\r
## Unit 5: Stories and Is It About Right?\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| in all | Story question "How many crayons in all?" (\`storyFrames\`) | Unit 5 | The question never prints the computation; the hint after a miss may |\r
| rows (garden rows) | Rows story | Unit 5 | |\r
| round to the nearest ten / hundred | Watch: 36 → 40 on a number line (\`roundFrames\`) | Unit 5 | MG6 words; never a number ending in 5 |\r
| about right / about how much | "Is 252 about right?"; "About how much is 36 × 7?" | Unit 5 | |\r
\r
## Round 1 wording (2026-12-11)\r
- "Write the last digit. Carry the rest." (Unit 3 stack, Unit 4 head) replaces "write the tens/ones digit".\r
- Carry note agrees with its number: "No carry." / "The ten is the carry." / "The tens are the carry."\r
- "Add the carry from the place on its right." replaces "the place before".\r
- Unit 4 facts are digit × multiplier (8 × 6), like Units 1–3.\r
- "estimate" is not used in student text; Unit 5 says "about how much" and "about right". Round 2 (E2-29): the last spoken "estimate" (Unit 5 Look here) is gone.\r
- Round 2: the Rewrite-line note while the line is asked (and on Tests) is "Any tens you make are the carry." (hundreds / thousands); no new word.\r
`,X=`# Vocabulary — MG6 Place Value and Fluency to 1000

- **Level:** MG6 · **Lab:** Place Value and Fluency to 1000 (\`MG6/PlaceValueAndFluencyTo1000Lab\`) · **Grade:** 3 · **Standards:** 3.NBT.1, 3.NBT.2, 3.NBT.3
- **Written:** 2026-12-05 by the builder (round 0), read from the code as built. Unit order: 1 Rounding to the Nearest Ten → 2 Rounding to the Nearest Hundred → 3 Adding and Subtracting Within 1000 → 4 Multiplying by Tens.
- **Assumes known from earlier labs:** MG5 Place Value to 1000 and MG5 Extending Addition and Subtraction (\`_planning/Grade-2/PlaceValueTo1000Lab/vocabulary.md\`, \`_planning/Grade-2/ExtendingAdditionAndSubtractionLab/vocabulary.md\`): hundreds / tens / ones (and the place colors), flat / stick / cube, digit, hundreds digit, number line, between, add, take away, new ten, new hundred, break a ten, break a hundred, check by adding, ☐ (spoken "blank"). From MG5 Even/Odd & Arrays (\`_planning/Grade-2/EvenOddAndArraysLab/vocabulary.md\`): rows of, array, in all (that list is where *in all* is taught for this strand). **Not yet known:** groups of, × (times), times fact, in each group are taught in MG7 Multiplication Foundations, which comes AFTER this lab. Unit 4 leans on them (decision 2: Unit 4 placement is Mr. Lee's call).
- **Fixer:** update this list whenever a fix adds, removes or renames a taught word. Round 1 fixer updated it 2026-12-05 (E1-28 and every word change in \`round-1-fixes.md\`).

Paths below are relative to \`src/pages/math-levels/MG6/PlaceValueAndFluencyTo1000Lab/\`.

## Unit 1: Rounding to the Nearest Ten

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| round / rounds to | Key Idea; Watch 63 "63 rounds to 60." (round down, round 1 C1-01), 85 and 196 round up (\`diagrams/roundLine.tsx\` slide step) | all | New word; always "round to the nearest ten" in full |
| nearest ten | Unit title, Key Idea, every prompt | all | |
| closer | Watch intro "Which ten is closer to 63?"; arcs show 3 away and 7 away; CFU Q2 "Is 75 closer to 70 or to 80?" | Explore, CFU, Practice | Round 1 (E1-07): "closer" only, never "closest" (two choices) |
| away ("3 away from 60") | Watch arcs label the distance; step "63 is 3 away from 60. It is 7 away from 70." | Explore, CFU show-it | |
| a tens number ("299 is not a tens number") | Check miss lines (Units 1–2) | CFU | Round 1 lead call (E1-06): "a ten" means one stick (10); 640 is "a tens number", never "a ten" |
| ones digit / tens and ones digits | Jay: "He changed the ones digit to 0." / "the tens and ones digits" | Practice, Test | From MG5 (digit, hundreds digit) |
| middle / the middle is 65 | Dashed "middle" mark on the line; step "The middle is 65." | all | Never "halfway" or "midpoint" |
| before the middle / past the middle / in the middle (right in the middle) | Key Idea; Practice pick (fixed order Before / In / Past); Watch 85 "85 is right in the middle." | all | |
| round down / round up | Key Idea | Key Idea, hints, Test explains | Defined by "Before the middle: round down. Past the middle: round up." |
| same distance | Watch 85 decide step "Same distance. In the middle, we round up."; CFU Q2 third option; show-it "5 away from 70 and 5 away from 80. Same distance." | Explore, CFU | |
| hundreds digit changed / did not change | Watch tab 196 and boundary bucket: "The hundreds digit changed too: 1 to 2." / "The hundreds digit did not change: 3 and 3." (ringed digit row) | Explore, CFU Q3, Practice boundary, Test | |
| Jay ("Jay wrote 460. He changed the 8 to a 0. Is he right?") / made a mistake | CFU Q4; Practice shortcut bucket; "Yes! Jay made a mistake." | CFU, Practice, Test | The shortcut mistake: changing the ones digit to 0. "Jay's way only works before the middle." |

## Unit 2: Rounding to the Nearest Hundred

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| nearest hundred / two hundreds | Key Idea "Which two hundreds is the number between? The middle ends in 50." | all | |
| middle ends in 50 | Key Idea; Watch "The middle is 250." | all | |
| just before the middle | Watch 345 "345 is just before the middle." | Explore, Practice, Test | |
| round it only once / do not round to 350 first | Key Idea "Look at the number. Round it only once."; Watch 345 "345 rounds to 300. Do not round to 350 first." | Explore, hints | Stops the double-rounding mistake (345 → 350 → 400). Round 1 (E1-08) replaced "Round once, from the number itself." |
| ten or hundred? | Watch tab 562 (two lines); Practice bucket name; CFU Q4 385 two ways | Explore, CFU, Practice, Test | |
| two ways ("Round 562 two ways.") | Watch tab 562 step 1 | Explore | |

## Unit 3: Adding and Subtracting Within 1000

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| ones first, then tens, then hundreds | Key Idea; Watch 367 + 258 | all | |
| 10 ones make a new ten / 10 tens make a new hundred | Key Idea; Now you try (tap 10 ones, then 10 tens); violet new pieces and the small "1" in the written column | all | From MG5 |
| the bottom row shows 258 | Watch step 1 | Explore | |
| not enough ("Not enough ones? Break a ten.") | Key Idea; Practice step "Do you need to break something first?" | all | |
| break a ten / break a hundred / no tens? break a hundred first / not enough tens? break a hundred | Key Idea; Watch 503 − 168 (no tens); Watch tab 524 − 251 (not enough tens, round 1 C1-08); CFU Q2 600 − 247, Q4 538 − 172 | all | Taken pieces get a red slash in both rows |
| No tens to take away. / No hundreds to take away. | Caption when nothing is taken in a place | Explore, Practice pictures | |
| check by adding / add back the part you took away | Key Idea; Watch tab "Take away and check: 524 − 251" (then 273 + 251 = 524); CFU Q3 checks Ana's number (654 + 156 = 810) | Explore, CFU, Practice, Test | Round 1 (C1-09): the check adds back Ana's number, not the right answer. Round 2 (E2-36): the Watch ends "That is the start number again. So 273 is right."; Check / Practice say "Ana started with 702." and "Adding back must give 702 again. Did it?" |
| Ana ("Ana did 702 − 156. She wrote 654.") / made a mistake | CFU Q3; Practice checkAdd bucket ("Ana finds 200 − 118. Find it too.") | CFU, Practice, Test | The "take the smaller digit from the bigger one" mistake |
| 11 ones is 1 ten and 1 one | CFU Q1 step 2 (round 1, E1-12; was "make a new ten and") | CFU | Same form as MG5 Extending E2-13 |

## Unit 4: Multiplying by Tens

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| tens number ("a tens number like 70") | Unit subtitle | Explore | The word "multiple" is never used (decision 3) |
| 70 is 7 tens | Key Idea; Watch 6 × 70 boxes labeled "7 tens" | all | |
| how many tens in all? | CFU Q1/Q2; Practice step 1 | CFU, Practice, Test | "in all" is taught in MG5 Even/Odd & Arrays (flagged by the English check, by design) |
| × means groups of ("6 × 70 means 6 groups of 70") | Watch 6 × 70 first step; Key Idea | all | Said before any line uses "times fact" (round 1 lead call) |
| times fact | Watch 6 × 70 fact step "6 × 7 = 42. That is a times fact." (round 1, E1-21; split in round 2, E2-34); Key Idea "Use the times fact to find how many tens." | all | Wrong-answer lines say "Not 4 + 8." (was "Times, not plus.") |
| share / equal groups / in each group | Watch tab 4 × ☐ = 280 "Share the tens. Put 1 ten in each group"; CFU Q4; Practice missing number | Explore, CFU, Practice | Taught in MG7 too (decision 2) |
| 32 tens = 3 hundreds and 2 tens | CFU Q1 step 2; Practice; Test split question | CFU, Practice, Test | |
| the times fact ends in 0 / has two zeros | Watch 5 × 60 title and step "5 × 6 = 30. 30 already ends in 0. 30 tens = 300. 300 has two zeros." (split in round 2, E2-34); CFU Q2 8 × 50 (typed, round 1 C1-13) | Explore, CFU, Practice, Test | Round 1 (E1-22): "300 has two zeros", not the fragment "Two zeros." |
| Times facts (button) / "The orange ones are harder." | Explore button opens the facts table (CFU Q3's Look here opens it); Practice: after a miss or the hint on the tens step, every fact (round 1, C1-14) | Explore, Practice | Not on Tests (decision 12) |
| missing number / how many tens make 240? / how many tens in each group? | Watch tab 4 × ☐ = 280; CFU Q4 | Explore, CFU, Practice, Test | |
`,Z=`# Vocabulary: MG7 Quadrilaterals & Equal Parts

- **Level:** MG7. **Lab:** Quadrilaterals & Equal Parts (shown name since round 1, E1-30; the folder and ids keep "Partitioning": \`MG7/QuadrilateralsAndPartitioningLab\`). **Grade:** 3. **Standards:** 3.G.1 (Units 1 and 2), 3.G.2 (Unit 3).
- **Written:** 2026-12-06 by the round 0 builder, read from the code as built (\`reviews/MG7_QuadrilateralsAndPartitioningLab/round-0-build.md\`). **Updated** 2026-12-06 by the round 1 fixer (\`round-1-fixes.md\`, E1-31).
- **Unit order:**
  1. What Makes a Quadrilateral
  2. Draw One That Is None of the 3 Kinds
  3. Equal Areas and Unit Fractions
- **Assumes known from earlier labs:**
  - MG5 Shapes & Equal Shares: sides, corners, angle (MG5: "A corner is called an angle."), triangle, pentagon, equal shares, halves / thirds / fourths, "lay one part on the next one", it fits / it does not fit.
  - MG6 Fractions Foundations: fraction, 1 whole, equal parts, top number / bottom number (typed top first), 1 fourth, "1 part of 4 equal parts".
  - MG6 Area & Perimeter: area, square units, "count the squares".
  - MG2: count on.
- **Not assumed:** "square corner". MG5 never says it (it says "angle"); MG4 avoided it. This lab teaches it (Unit 1). (Round 1, E1-05.)
- **Words this lab does not use:** "best name" (Tests ask "What is it?" with "only" choices, C1-08); "lopsided" in prompts (Test follow-ups reworded, E1-07; the word stays only in code names); "parallel" (decision 7); "angle dot" (now "corner dot", E1-11).
- **"kind" vs "type":** in this lab "kind" is a math word (the 3 kinds of quadrilateral). Labels about problems say "type" ("Solve each type of problem 2 times", E1-29).
- **Fixer:** update this list whenever a fix adds, removes or renames a taught word.

Paths below are relative to \`src/pages/math-levels/MG7/QuadrilateralsAndPartitioningLab/\`. \`scenes1.tsx\`, \`scenes2.tsx\`, \`scenes3.tsx\`, \`tools.tsx\` and \`qp.tsx\` are in \`diagrams/\`; the unit files are in \`units/\`.

Colors (Explore, Check and Practice only; no colors on Tests):
- Blue: sides and the part we name.
- Orange: same-length tick marks, cuts and the bottom number.
- Violet: square-corner marks and the whole.

## Unit 1: What Makes a Quadrilateral (\`units/AttributesOfQuadrilaterals.tsx\`, \`scenes1.tsx\`)

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| quadrilateral | Watch "Count the sides": "4 sides. It is a quadrilateral." | all units | Rule said as "A quadrilateral has 4 sides." |
| side / sides, count each side once | Watch "Count the sides" | Units 1–2 | Look here: "Count each side once." |
| a corner that points in | Watch "Count the sides", step "in": "This corner points in. It still has 4 sides." | Check Q1, Practice "Is it a quadrilateral?", Test | One bridge line before it: "Each corner is also called an angle." (E1-11). A corner that points in is never a square corner (C1-01) |
| square corner (violet mark) | **Taught here** (round 1, E1-05): Watch "Check the corners": "This card has a square corner. It looks like the corner of a page." | Units 1–2 | "right angle" is said once in this Watch and is never asked |
| corner checker | Watch "Check the corners": "We call it the corner checker."; the card is laid on each corner, ✓ or ✗ | Units 1–2 (Show me; Practice hint pictures) | Hints say "Look at the corner checker." (the hint picture lays it) |
| rectangle: 4 square corners | Watch "Check the corners", step "rect" | all of Units 1–2 | |
| same length, same-length sides (orange ticks) | Watch "Same-length sides" | Units 1–2 | "Its 4 sides are the same length." |
| side strip | Watch "Same-length sides": "This side strip is as long as this side." | Units 1–2 (Show me; hint pictures) | "Lay the side strip on the next side." (E1-12) |
| rhombus / rhombuses: 4 same-length sides | Watch "Same-length sides" | Units 1–2 | Plural "rhombuses" (not "rhombi") |
| square: both kinds | Watch "A square is both" | Units 1–2 | "A square goes where the rings overlap." |
| the rings: Quadrilaterals ring only, Rectangles ring, Rhombuses ring, Both rings: the middle | Watch "A square is both"; Now you try (RingSort) | Check Q2, Practice "The rings", Tests (the Test shows the rings) | Ring choices are the same four words everywhere (round 1, C1-09 + E1-08) |
| a square, a rectangle only, a rhombus only, none of the 3 kinds | Practice "Square or rhombus?" step 3; Unit 2 Practice "Turned or look-alike" step 3 | Unit 1–2 Tests ("What is it?") | "only" so no true name is ever marked wrong (C1-08) |
| overlap | Watch "A square is both" | Look here only | |
| turned, turning ("Turning does not change the corners.") | Watch "Count the sides", step "turn"; Check Q2 | Units 1–2 | Kept as is: the English checker flags "It is turned" as passive |
| slanted | Watch "Same-length sides" ("This shape is slanted.") | Units 1–2 | Kept as is (passive flag) |
| "Is every … a …?" | Check Q4 ("Is every square a rhombus?", "Is every rhombus a rectangle?"; no "must") | Practice "Every one?", Unit 1 Test, Module Test | No pictures; Practice has the same no-picture draws |
| "must have" (what a kind needs) | Practice "Every one?": the story "Think about what each kind must have.", the hint, the Show me lines ("A rectangle must have square corners. Every square has them.") and the fact lines ("A rectangle must have 4 square corners.") | Practice "Every one?" follow-ups, Unit 1 Test, Module Test ("How many square corners must a rectangle have?", "How many sides must a quadrilateral have?", "How many sides of a rhombus must be the same length?") | Round 2 (C2-03 + E2-32, lead's call): every "must" count is positive (4); never "must have 0". Check Q4 does not say "must" (the round 1 row was wrong) |
| not how it looks | Key Idea; why lines | Units 1–2 | Replaced "not the look" (E1-09) |

## Unit 2: Draw One That Is None of These (\`units/DrawingNonExamples.tsx\`, \`scenes2.tsx\`, \`tools.tsx\`)

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| the 3 kinds; none of the 3 kinds (not a square, not a rectangle, not a rhombus) | Watch "Change a square", first step: "The 3 kinds: a square, a rectangle, a rhombus." (E1-14); unit title; the Practice picture "Not these 3 kinds" | Unit 2, Module Test | Always "the 3 kinds", never "subcategories" |
| corner dot (move one corner dot, take one corner dot away) | Watch "Change a square", "Still 4 sides" | Unit 2 | Was "angle dot" (E1-11). The shared dot grid still says "Dot 3 is not an angle." |
| dots, tap 4 dots | Now you try (QuadDraw); Practice "Draw one" | Unit 2, Tests | Undo / Start over / Check my shape |
| change a square | Watch "Change a square": move 1 dot, then check the corners and the sides | Unit 2 | |
| still 4 sides | Watch "Still 4 sides": a 5-sided shape loses a corner | Check Q1, Practice "Is it a quadrilateral?" | |
| it is still one of the kinds (turned rectangle) | Watch "Turned is still a rectangle" | Check Q2, Practice "Turned or look-alike", Tests | |
| looks like a rectangle (look-alike) | Practice "Turned or look-alike" | Unit 2, Tests | Practice title "It looks like a rectangle" |
| Maya, Leo, Ana, Zoe … ("Is Leo right?") | Check Q1–Q3 | Unit 2, Tests | Names come from \`PEOPLE\` in \`qp.tsx\` |

## Unit 3: Equal Areas and Unit Fractions (\`units/PartitioningEqualAreas.tsx\`, \`scenes3.tsx\`, \`tools.tsx\`)

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| area ("Area is how many squares cover it.") | Watch "Cut into 4 equal parts" | Unit 3 | A bridge line from Area & Perimeter. Kept: the checker flags it as an echo question |
| same area, equal areas | Watch "Same area, new shape" | Unit 3 | "Same number of squares: same area." |
| equal parts, 1 part of 4 equal parts, 1/4 of the area | Watch "Cut into 4 equal parts"; Key Idea | Unit 3 | Fractions always stacked (MathText) |
| whole, 1 whole rectangle / shape / square | Watch and the picture labels | Unit 3 | Always with its object or "1" (whole / hole). Prompts say "this rectangle / square / shape", never a bare "this whole" (E1-20) |
| cut, tap the lines to cut | Now you try (CutTry); Practice "Cut it"; Tests | Unit 3 | Check my parts (Practice) / Done (Tests) |
| unit fraction ("1/4 is a unit fraction: 1 part of the whole rectangle. The top number is 1.") | Watch "Cut into 4 equal parts", last step (round 1, E1-26) | Unit title | Not asked in a question |
| not thirds (parts that are not the same area); look about the same size, 9 and 7 | Watch "Not thirds" (a 9-and-7 step added, C1-06) | Check Q2, Practice "Equal parts?", Tests | |
| work back, lay copies of the part, count on, make n parts like the blue one | Watch "Work back from 1/4" | Check Q4, Practice "Work back", Tests | The Watch skip counts the squares (decision 9); the hint says "Make 3 parts like the blue one. Count on by 3." (E1-28); the Show me and Look here say "Make n parts like the blue one" (round 2, E2-42). No × or ÷ |
| the blue part, the biggest part | Check Q2 follow-ups | Unit 3 | |
| halves, thirds, fourths, sixths, eighths | the part names (\`PART_NAME\` in \`qp.tsx\`) | Unit 3 | Only 2, 3, 4, 6 and 8 parts |
`,ee=`# Vocabulary — MG7 Time, Measurement & Data\r
\r
- **Level:** MG7 · **Lab:** Time, Measurement & Data (\`TimeMeasurementAndDataLab\`) · **Grade:** 3 · **Standards:** 3.MD.1 (Units 1–2), 3.MD.2 (Units 3–4), 3.MD.3 (Unit 5), 3.MD.4 (Unit 6)\r
- **Written:** 2026-12-06 (round-0 build). Decisions: \`_planning/reviews/MG7_TimeMeasurementAndDataLab/decisions-2026-12-06.md\` (all Claude's calls, Mr. Lee away).\r
- **Assumes known from earlier labs:** \`LAB_NEEDS\` = MG5 Measurement, Money & Data + MG7 Multiplication Foundations + MG6 Fractions Foundations: clock, hour hand, minute hand, o'clock, half past, a.m. / p.m., count by 2s / 5s / 10s, count on, inch, ruler, line up with 0, picture graph, bar graph, line plot, X, key (MG5 keys of 1), equal groups, ×, ☐ (spoken "blank"), equal parts, fourths, 1 half, stacked fractions typed top number first.\r
- **Fixer:** update this list whenever a fix adds, removes or renames a taught word.\r
\r
Paths below are relative to \`src/pages/math-levels/MG7/TimeMeasurementAndDataLab/\` (scene files in \`diagrams/\`, unit files in \`units/\`).\r
\r
## Unit 1: Telling Time to the Minute\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| count by 5s / count on by 1s | Watch 4:23: count by 5s to the last number the minute hand passed, then count on the small marks (\`timeScenes.tsx\` \`readFrames\`) | Units 1, 2 | Decision 5 A: no "multiply by 5" |\r
| the 6 is 30 | Watch 2:58 / Practice off-five hint (start at 30 and count on) | Unit 1 | Shortcut, optional |\r
| small marks / minutes | Watch "1 mark = 1 minute" (\`readFrames\` \`ones\`) | Units 1, 3 | |\r
| near the next number / still this hour | Watch 2:58; Check Q3 "Is it 8 o'clock yet?" (No) | Unit 1 | The hour-hand trap |\r
| set the hands | Watch tab "Set the hands" 9:14 (\`setFrames\`); Check Q4 (\`SetClockCheck\`, \`SetClock.tsx\`) | Unit 1 | Buttons ±5 / ±1 minute, ±1 hour |\r
| h:mm (two boxes) | Every typed time: hour box : minutes box (KCheck \`time\`) | Units 1, 2 | Decision 14 A |\r
| short hand: hour / long hand: minutes | Watch hand tags (\`timeScenes.tsx\`) | Units 1, 2 | Round 1 (E1-03) |\r
| Tap + 5 / + 1 / + 1 hour (forward), − (back) | Set-the-hands prompt "Tap the buttons to move the hands. Then tap Check." (\`SetClock.tsx\`) | Unit 1 | Round 1 (E1-24) |\r
| not at the 12 yet / past the 12 | Watch 2:58 ends "Now the minute hand is past the 12. It is 3:02." | Unit 1 | Round 1 (C1-16) |\r
\r
## Unit 2: Elapsed Time\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| time line | Watch: small clocks at the ends, jumps above (\`timeScenes.tsx\` \`lineFrames\`) | Unit 2 | Decision 4 A |\r
| start at the time you know / jump to the next hour / jump the rest | Watch end-time and how-long tabs; Key Idea | Unit 2 | Starts at the known (rule) |\r
| how long | Check Q2–Q3, Practice "How long?" | Unit 2 | Answer in minutes |\r
| 1 hour = 60 minutes, not 100 | Watch tab (\`hourFrames\`: the minute hand goes around once, 60 marks); Check Q3 last step | Units 2, Module Test | \`reintroEverySolved\` 20 |\r
| started / ended (before, after) | Check Q4 before/after pick; Practice start-time | Unit 2 | Jump back from the end |\r
| starts / ends / is done | Practice stories "{who} starts to … at 3:40. … When is {who} done?" | Unit 2 | Round 1 (E1-16, varied words) |\r
| elapsed time | One Watch caption: "That is how much time passed. We call it elapsed time." (\`lineFrames\` \`elapsed\`) | Unit 2 title "How Much Time Passed" | Round 1 (E1-11) |\r
| more than an hour (How many minutes is the trip?) | Watch tab "More than an hour" (6:28 → 7:42: + 32, + 42, "32 + 42 = 74 minutes. 1 hour = 60 minutes, not 100."; round 6, C6-16); Practice "More than an hour" (bucket \`hour-60\`), Unit Test and Module Test \`longTripQuestion\`: jump to the hour, jump the rest, add the jumps. Slip 6:15→7:50 typed as 135 gets "1 hour is 60 minutes, not 100." | Unit 2 (Get to the Hour) | 2026-12-07: replaces "Is Ben right?" (Mr. Lee) |\r
\r
## New unit after Unit 2: More Than One Way (added 2026-12-07, 3.MD.1)\r
\r
Unit 2 is now titled "Get to the Hour". The units below this one keep their old numbers in this file; in the app they are now one higher.\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| Look at the minutes first (Same hour? Use only the minutes. / … more than … Jump 1 hour first. / A little less? Jump 1 hour, then come back. / A lot less? Get to the hour.) | Watch captions, Key Idea, hints, replies (\`waysLogic.ts\` \`cueHint\`, \`cueLine\`) | More Than One Way | Taught, never graded (decision 3 A). Round 6 (C6-04, E6-07): the same words on every screen; "a little less" / "a lot less" |\r
| an easy number (like 30; it ends in 0) | Watch "Same hour, jump past" ("Jump 30: 9:23 to 9:53. 30 ends in 0, so it is easy."), Check q3 ("30 ends in 0. It is an easy number."), Look here, Why button | More Than One Way | Round 6 (E6-06, lead's call): replaces "nice", which was never taught. Round 8 (C8-03 / E8-05): "ends in 0" now taught in the Watch and Check |\r
| Get to the hour / Jump 1 hour first / Jump past, come back / Tens, then ones | Way names on buttons and panel titles (\`WAY_NAME\`) | More Than One Way | |\r
| jump back / come back / take away | Watch "Jump past, come back"; Mia's way | More Than One Way | A jump back takes away |\r
| Which way did you like for this one? / Why did you like it here? | Watch compare box (opens after both ways have played), last Check item, Practice "Two ways" | More Than One Way | Ungraded; only reasons true for the picked way (\`reasonsFor\`) |\r
| It only adds. / It takes away just 9. / It jumps a whole hour. / Its first jump is 30, an easy number. / It makes no new ten. / Its first jump is only 8. / Both times are in the same hour. / I just like this way. | Why buttons (at most 4 on screen) | More Than One Way | Each shown only when true. Round 6 (E6-02) |\r
| Same answer both ways! | Check and Practice after the 2nd way | More Than One Way | |\r
| Is Mia right? (To find how long, Mia jumped … to …, then to …. She added her two jumps. / She took the second jump away from the first.) | Practice "Mia's way", Check q4, Unit Test, Module Test | More Than One Way | Claim is about her moves, never a total. Round 6 (C6-03): the words never say "came back"; each claim is right about half the time |\r
\r
## Unit 3: Volume and Mass\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| liter(s) | Watch bucket (\`measureScenes.tsx\` \`bucketFrames\`); Key Idea "How much a container holds: liters" | Units 3, 4 | "Liquid volume" taught once in Unit 4 (round 1) |\r
| needle (the red needle) | Watch dial: "The red needle points to how heavy it is." | Unit 3 | Round 1 (E1-19) |\r
| mass | One Watch caption: "How heavy something is: its mass." (\`dialFrames\` \`mass\`) | Unit 3 title "How Heavy? How Much Does It Hold?", Unit 4 | Round 1 (E1-11) |\r
| holds 1 liter / about 1 kilogram (the bottle) | Watch units sign; Check Q4 bottle | Units 3, 4 | Round 1: water bottle anchor |\r
| kilogram(s) / gram(s) | Watch dial scales (\`dialFrames\`, KG20 / KG50 / G500); Key Idea "Light things: grams. Heavy things: kilograms." | Units 3, 4 | Whole units only (decision 3 A) |\r
| labels / small marks | Count by the labels to the last one passed, then count on (Check Q1 "stop at 10", Q3 "stop at 200") | Unit 3 | Same move as the clock |\r
| more than | Check Q2 "more than 5?" Yes, then how many more | Unit 3 | |\r
| Which unit? | Check Q3 dog → kilograms; Q4 bottle → kilograms ("Which unit tells how heavy it is?"; the dial's unit word is hidden on the ask); Practice unit-choice (half the draws with only the thing's picture) | Units 3, 4 | Round 2 (C2-26, C2-34) |\r
| container / holds | Key Idea "How much a container holds: liters"; Watch bucket "holds 10 liters" | Unit 3 | "How much it holds" only for containers (round 2, E2-34) |\r
| about (an estimate) | Practice "About how much does a bathtub hold?" (about 150 liters / about 1 liter); Check Q4 "About how many kilograms is the bottle?" | Unit 3 | 3.MD.2 "estimate" |\r
\r
## Unit 4: Word Problems with Mass and Volume\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| put together / take away / equal groups / share | Watch tabs (\`storyScenes.tsx\` \`joinFrames\`, \`takeFrames\`, \`groupsFrames\`, \`shareFrames\`); Check kind picks | Unit 4 | Take away: red slash on the part taken |\r
| in each | Equal groups "3 bags, 4 kilograms in each" | Units 4, 5 | From Multiplication |\r
| 3 × ☐ = 18 | Share as a missing number; pour 1 in each and count by it (Check Q3) | Unit 4 | Decision 1 A: no ÷, no "divide" |\r
| same units / Can we add them? | Watch tab (\`unitsTrapFrames\`, now with a same-unit "add: 500 grams" frame); Check Q4 (No, then which one tells how heavy) | Unit 4, Test | Decision 13 A |\r
| Compare (how much heavier / lighter, how many more) | 4th kind button; Watch tab "Compare" (\`compareFrames\`: start at the smaller, jump up to the bigger, subtract) | Unit 4, Test, Module | Round 1 (C1-04); no keyword decides a kind |\r
| liquid volume | One Watch caption: "How much water there is: its liquid volume." (\`takeFrames\` \`volume\`) | Unit 4 title "Stories About Mass and Liquid Volume"; "Same units?" pick "Which one tells the liquid volume?" ("Liters tell liquid volume: how much milk, water or juice.") | Round 1 (E1-11); round 2 (E2-34) |\r
| heavier / lighter | Compare stories "How much heavier is the dog?" / "How much lighter is the cat?"; Watch Compare tab (dog 43, cat 6) | Unit 4, Test, Module | Round 1 (C1-04) |\r
| difference | Compare Show me "43 − 6 = 37"; Key Idea "How far apart two things are: find the difference."; Practice "What is the difference in liters between …?" | Units 4, 5 | Known from grade 2; round 2 (P-29, E2-35) |\r
\r
## Unit 5: Scaled Graphs\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| key / stands for | Watch "Read the key first. Each apple stands for 5." (\`graphScenes.tsx\` \`pictureGraphFrames\`) | Unit 5 | Keys of 2, 5, 10 (decision 8 A); icons apple / paw / medal / cookie, never ⭐ (round 1, E1-05); Snack votes has a "Cookies" row (round 2, P-26) |\r
| two steps (how many more than A and B together; how many fewer) | Watch tab "Two steps"; Check Q4; Practice / Test compare | Unit 5 | Round 1 (C1-03) |\r
| half a picture | Watch / Practice reading: "Half a picture is 5 more" | Unit 5 (read only) | Drawn rows use whole pictures (open item) |\r
| each square is 5, not 1 / the side counts by 5s | Watch bar graph (\`barGraphFrames\`); Check Q2 "Lena counted 5 squares" (No) | Unit 5 | Decision 7 A |\r
| halfway | Bar ends between labels: "halfway to 30: 25" | Unit 5 | |\r
| how many more | Line up the 2 bars / stacks of X's, the extra part is how many more (Check Q4, Practice compare) | Units 4, 5, 6 | Round 1 (E1-22): no keyword rule |\r
| votes | Graph data; every count says "votes" | Unit 5 | Round 1 |\r
| fewer | Practice / Test "How many fewer votes for X than Y?" | Unit 5 | Round 1 (C1-03) |\r
| whole squares / half a square | Bar picture caption "3 whole squares and half a square. Each square is 10."; Lena follow-up "How many whole squares does the Dogs bar have?" | Unit 5 | Round 2 (E2-31, P-22) |\r
\r
## Unit 6: Measure to a Fourth Inch, Then Make a Line Plot\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| fourth inch / fourths | Watch "Each inch has 4 equal parts: fourths." (\`rulerScenes.tsx\` \`measureFrames\`) | Unit 6 | Decision 12 A; round 1 (E1-13) |\r
| quarter inch | One Watch line on the fourths step: "1 fourth inch: we also say a quarter inch." | Unit 6 Watch only | Round 1 (P-17) |\r
| goes past / count the fourths past it | Watch; Check Q1 "past 3, then 1 fourth" | Unit 6 | Decision 10 A |\r
| 2 fourths, the same as 1 half / the middle mark | Watch tab ("1 fourth and 3 fourths are not the middle."); Check Q3 3 2/4 (Yes); Practice "On the middle mark?" / Test "Is the crayon 2 1/2 inches long?" | Unit 6, Test | Round 1 (C1-02, C1-16); round 2 title (E2-38) |\r
| line plot / X / Each X is 1 crayon | Watch (\`plotFrames\`); Check Q2 build | Unit 6 | Decision 11 A: X's |\r
| in all | Check Q4 "10 in all" | Unit 6 | English check flags "in all" as a trap word; kept (taught since K) |\r
`,te=`# Vocabulary — MG8 Angles & Protractor\r
\r
- **Level:** MG8 · **Lab:** Angles & Protractor (\`AnglesAndProtractorLab\`) · **Grade:** 4 · **Standards:** 4.MD.5a, 4.MD.5b, 4.MD.6, 4.MD.7\r
- **Written:** 2026-12-17 (round-0 rebuild). **Updated:** 2026-12-17 (round-1 fixes).\r
- **Assumes known from earlier labs:** MG8 Lines, Angles & Shape Classification (ray, angle, vertex, right angle = square corner, acute, obtuse, corner checker), MG7 Time (the clock, the minute hand, a quarter / half past), MG6 Fractions (1/4, 1/2, 3/4 as parts of a whole, stacked), ☐ (spoken "blank"), the letter for an unknown (n, from MG7 Division).\r
- **Fixer:** update this list whenever a fix adds, removes or renames a taught word.\r
\r
Paths are relative to \`src/pages/math-levels/MG8/AnglesAndProtractorLab/\`.\r
\r
## Shell / all units\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| ray, angle, vertex | Recalled in Unit 1 Watch (clock): "The rays meet at one point, the vertex. They make an angle." | all | From the Lines lab (1A) |\r
| right angle / square corner | Unit 1 tab "Right, acute, obtuse" with the corner checker card: "A right angle is a square corner. Now we can say its size: 90°." | all | "right" also means "correct". Round 1 (E1-01): claims ask "Do you agree with Jo?", never "Is Jo right?"; a praise line opens with "Right!" only when the rest of the line does not say "right angle" |\r
| acute / obtuse | Same tab: less than / more than a right angle | all | |\r
| black ray / violet ray | Every picture: the start ray is black, the turning ray violet (12A) | all | Color words always with the picture |\r
| Kai / Jo / Mia / Sam | Claim names, one per unit (\`CHECKER\` in \`apKit.tsx\`) | Units 1–4 | |\r
\r
## Unit 1: Angles Are Turns\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| turn (an angle is a turn) | Watch: the minute hand turns from 12 (\`clockFrames\`) | Units 1–4 | Key Idea |\r
| a quarter turn / a half turn / a three-quarter turn / a full turn | Watch clock steps | Unit 1 | 3A: past 180° only here |\r
| degree, ° (NEW) | Watch "360 tiny turns": "Each tiny turn is 1 degree. We write 1°." | all | Read aloud as "degrees"; round 1: the voice says "1 degree" and "a 35 degree angle" (shared speech rule) |\r
| one-degree angle (NEW) | Same Watch, round 1: "A 1° turn makes a one-degree angle."; Check Q1 "What part of a full turn is 1°?" (1/360, said "one three-hundred-sixtieth"); Check Q4 "An angle is made of 125 one-degree angles." | Unit 1 | 4.MD.5b. One name for the idea (E1-11): never "one-degree turns". Practice tab "Fill a turn" |\r
| straight angle (NEW) | Tab "Right, acute, obtuse": "A half turn makes a straight line. A straight angle is 180°." | Units 1, 3, 4 | |\r
| between ("between 90° and 180°") | Practice "In between" | Unit 1 | |\r
| ray length does not change the angle | Tab "Long rays, the same turn" | Unit 1 | Ray-length trap |\r
\r
## Unit 2: Measure with a Protractor\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| protractor (NEW) | Watch "Measure a 40° angle": "Here is the angle and a protractor." | Units 2–4 | |\r
| center mark (NEW) | Watch: "Put the center mark on the vertex." (ring on it) | Units 2–3 | |\r
| straight edge | Watch: "Turn it so its straight edge lies on the black ray." | Units 2–3 | |\r
| the blue numbers / the orange numbers | Watch: "Find the 0 on the black ray. It is on the blue numbers." | Units 2–3, Tests | 6A. Never "inner / outer scale" in student text |\r
| count up from it: tens, then the small marks | Watch (\`measureFrames\`), tab "Between the marks" | Units 2–3 | 5A |\r
| small mark (each is 1°) | Tab "Between the marks (one color)" | Units 2–3 | |\r
| check it against a right angle | Watch step "Check: it is less than a right angle. 40° makes sense." | Units 2–3 | |\r
| Way 1 / Way 2, "Which way did you like?" | Compare ways bucket (7A) | Units 2, 4 | Reasons never graded; round 1: reasons are "It …" sentences |\r
| the black ray is not on a 0 | Watch tab "Black ray not on 0 (two ways)" | Unit 2, Test Q8 | Round 1 (E1-17): replaces "Neither ray is on a 0" |\r
\r
## Unit 3: Draw an Angle\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| draw an angle | Watch "Draw a 65° angle" (\`drawFrames\`) | Unit 3 | |\r
| make a dot / draw a ray through the dot | Same Watch | Unit 3 | |\r
| big dot (on the violet ray) | Prompts: "Turn the violet ray by its big dot." | Units 1, 3 | The iPad handle |\r
| by eye | Tabs "90° by eye", "180° by eye" | Unit 3 benchmark kind | Grid, 5° steps |\r
| slanted (ray) | Watch "Draw a 120° angle": "Here is the black ray. It is slanted." (round 2, E2-45) | Unit 3 | |\r
| dot A, B, C, D | "Which dot makes a 150° angle with the black ray?" | Unit 3 | |\r
\r
## Unit 4: Add Angles and Find Missing Angles\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| side by side, share a ray | Watch "Parts add up to the whole" | Unit 4 | |\r
| part / whole | Same Watch: blue and orange parts, the violet whole (12A) | Unit 4 | |\r
| n (the missing part) | Watch "A missing part, n": "Write the equation." with the work line 50 + n = 120 | Unit 4 | 10A: the student types ☐ + n = ☐ |\r
| equation | Known from MG7; said in the Unit 4 Watch "Write the equation." (round 2, E2-45) before every "Write the equation." box | Unit 4, Tests | |\r
| push (a door's turn) | Story: "A door opens 106° in two pushes. The first push is 40°." | Unit 4 stories, Test Q10 | Round 2, E2-38: a door swings; it never "turns", and opens 110° at most |\r
| count up / subtract | Watch steps "One way: count up…" "Or subtract…" | Unit 4 | Compare ways (8A) |\r
| hidden whole (square corner = 90°, straight line = 180°) | Tabs "Hidden wholes: 90°" and "180°" | Unit 4 | The phrase "hidden whole" is a tab name only |\r
| overlap | Tab "Overlap": "They overlap: they share a piece." | Unit 4 Watch only | 11A: no graded item |\r
`,ne=`# Vocabulary — MG8 Factors, Multiples & Patterns\r
\r
- **Level:** MG8 · **Lab:** Factors, Multiples & Patterns (\`FactorsMultiplesAndPatternsLab\`) · **Grade:** 4 · **Standards:** 4.OA.4, 4.OA.5\r
- **Written:** 2026-12-13 (round-0 rebuild). **Updated:** 2026-12-13 after review rounds 1–3 (E3-10); 2026-12-15 round 4 (Mr. Lee's own test: D1 stop, place labels, tens sticks, step-ups).\r
- **Assumes known from earlier labs:** MG7 Multiplication Foundations (rows, groups of, ×, skip count, arrays), MG7 Division (÷, groups sentence "56 = 5 groups of 7 + ☐ groups of 7"), MG8 Dividing Bigger Numbers (left over, remainder, R, "the biggest times fact that fits"), odd / even (MG2–MG5), ☐ (spoken "blank").\r
- **Fixer:** update this list whenever a fix adds, removes or renames a taught word.\r
\r
Paths are relative to \`src/pages/math-levels/MG8/FactorsMultiplesAndPatternsLab/\` (\`fmScenes.tsx\` = \`diagrams/fmScenes.tsx\`).\r
\r
## Shell / all units\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| left over / R ("34 ÷ 4 = 8 R 2") | From MG8 Dividing Bigger Numbers; Unit 1 Watch: "34 ÷ 4 = 8 R 2. 2 is left over. Not a multiple." (\`hopsFrames\`) | Units 1–3 | 2B. Never R 0: with nothing left over the answer is just the number and there is no R box (\`rPair\`) |\r
| groups sentence ("91 = 10 groups of 7 + ☐ groups of 7 = ☐ groups of 7") | Unit 1 Watch tab "Past the times table: 84 and 7" (\`groupsFrames\`) | Units 1–3 past the times table | 3A. ONE line, starts at 10 groups (shared \`fillIn\`) |\r
| times table ("past the times table") | Unit 1 Watch tab | Units 1–3 hints | Means past 10 × the number |\r
| ✓ / ✗ / 🛑 (said "check", "cross", "stop") | Unit 2 Watch "The factor pairs of 36" (\`listFrames\`) | Units 2–3 lists | The pick box's spoken words come from \`PICK_SAY\` (BoardCell.signSay). Round 3 (E3-01/E3-02): Show me lines and the Test review write the word, then the sign ("Try 3. Cross ✗.", "Try 9. Stop 🛑.", "Try 10. Empty."), so the voice says each decision |\r
| Sam / Maya / Ben | Claim names | Sam: Units 1 and 4 claims; Maya: Unit 2 lists; Ben: Unit 3 primes | One name, one role (\`CHECKER\`) |\r
\r
## Unit 1: Multiples\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| multiple (NEW to this lab's focus) | Watch A: "Skip count by 4. Each number we land on is a multiple of 4." "4 × 7 = 28, so 28 is a multiple of 4." (\`chartFrames\`) | all units | "They go on and on." |\r
| skip count | Watch A; Check Q1 "Skip count by 9: 63, 72, 81, ☐" | Units 1–2 | |\r
| hop / land on / hop over | Watch B number line (\`hopsFrames\`) | Unit 1, Unit 4 Q4 | |\r
| between ("45 is between 42 and 48") | Watch B: "4 × 8 = 32 and 4 × 9 = 36. 34 is between." | Units 1–3 (✗ lines) | 7A |\r
| odd / even multiples | Watch tab "Odd and even multiples" (multiples of 5), and multiples of 4 (the even case, round 1, C1-05) | Check Q4, "Is Sam right?" | Odd orange, even blue |\r
| just before and just after ("Find the multiples of 7 just before and just after 60.") | Unit 1 hint "What is the last multiple before 60? What is the next one?" | "Is it a multiple?" / "Close, or a multiple?" No draws with all-blank between lines | Round 3, E3-06 (MG8 Factors, grade 4): the prompt names which two multiples, so only one filling is true |\r
\r
## Unit 2: Factor Pairs\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| factor (NEW) | Watch A: "3 and 4 are factors of 12. Factors are the numbers we multiply." (\`arrayFrames\` teach) | Units 2–3 | 4B: asked in Check Q1 and Q4 |\r
| product (NEW) | Watch A: "12 is the product. The product is the answer when we multiply." | Unit 2 | 4B: Check Q1 "What is 18 called?" |\r
| factor pair (NEW) | Watch A: "3 and 4 are a factor pair of 12." | Units 2–3 | 4B |\r
| rows of / in each row | Arrays (rows blue, in each row orange, total violet) | Unit 2 | 5A; past 48 a labeled box |\r
| the other factor | Watch D (72): "Try 9. 9 × 8 = 72. 9 × 8 is 8 × 9 turned around. 8 was already tried. We have every pair." (round 4, D1; round 5, E5-02); the board: "On a check ✓ line, type the other number." (E5-07, E6-11). History: "… Stop." and "Type the other factor only on a check ✓ line." | Units 2–3, Tests | Round 1, Mr. Lee Q2 (E1-14, MG8 Factors, grade 4): "partner" means a dot's partner only (MG5, Unit 4); the factor meaning uses "the other factor" |\r
| The other factor is 6 itself. (a square) | Watch B after the list for 36 (\`middleFrames\`): "6 × 6 = 36. The other factor is 6 itself, so we stop." (the list line says "The other factor is 6 itself. We have every pair.") | Units 2–3 lists of squares (49, 64, 81 …) | Round 4, D1: replaces "This is the middle." and "49 is past 36." |\r
| stop line (now "72 ÷ 9 = 8. 8 was already tried. We have every pair."; prime: "37 ÷ 7 = 5 R 2. 5 was already tried. We can stop. We found no factor besides 1."; history: "… Stop.") | Watch D, every list | Units 2–3 lists | Round 4, D1. Round 3, C3-06 (lead, option B) still holds on the whole list: ✓ with the other factor on that line, then 🛑 on the next line, also counts; 🛑 stays the taught short way. **History:** the 🛑 sign was removed in the stop redesign (2026-12-16/17) |\r
| all the factors, smallest to biggest | Watch B last frame | Every Unit 2 Practice list (round 1, C1-20), Check Q2's list, Tests | 6A |\r
| the whole list: "Find every factor pair of 60. Go in order. Tap check ✓, cross ✗ or stop 🛑. Type the other factor only on a check ✓ line. After stop 🛑, leave the next lines empty." | Practice "Factor pairs: the whole list" (the story, above the board) and the Unit 2 / Module Test prompt | Unit 2 Practice (about half the lists), Tests | Round 2, C2-01 + E2-01; round 3, E3-07 ("the next lines") and C3-01 (directions above the board in Practice) |\r
| the Try 9 line | Whole-list feedback ("Look again at the Try 9 line.") | Unit 2 Practice whole list | Round 3, E3-03: names a line without quotes |\r
| a multiple of each factor | Watch tab "24 is a multiple of each factor" (\`multEachFrames\`) | Check Q4, "Factor or multiple?" | |\r
\r
## Unit 3: Prime or Composite\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| prime (NEW) | Watch A: "7 has just one factor pair: 1 and 7. They are different numbers. 7 is prime." | Unit 3 | Round 1, Mr. Lee Q3 (E1-09, MG8 Factors, grade 4 up): one definition everywhere, "A prime has just one factor pair: 1 and itself. They are different numbers." For 1: "1 = 1 × 1. The numbers are the same, so 1 is not prime." Never "A prime has 2 factors" |\r
| composite (NEW) | Watch A: "8 has more than one factor pair. 8 is composite." | Unit 3 | |\r
| neither | Watch B: "1 is not prime and not composite. It is neither." | Unit 3 | Round 1, E1-15: claims and praise say "not prime and not composite" (no "neither … nor") |\r
| the only even prime | Watch B | "1 and 2" | Round 3, C3-07: a wrong tap's replay stops before this line when the follow-up asks "Which prime is even?" |\r
| the smallest composite | "1 and 2" follow-up "Which is the smallest composite? ☐" (hint: "Try 2, 3, 4 and so on.") | "1 and 2", Tests | Round 2; round 3, E3-08 dropped "1 is not composite." from the prompt |\r
| the other number / already tried ("When the other number is one you already tried, you have every pair.") | Unit 2 Watch "When to stop (72)": "Try 9. 9 × 8 = 72. 9 × 8 is 8 × 9 turned around. 8 was already tried. We have every pair."; Unit 3 Watch "Is 37 prime?": "Try 7. 37 ÷ 7 = 5 R 2. 5 was already tried. We found no factor besides 1." (round 5: each reason said once, E5-02/E5-11) | Units 2–3: list stop lines, Key Ideas, hints, Look here, the stop question, Is Ben right?, Tests | Round 4, Mr. Lee D1 (grade 4 up). Replaces "Even and past 2?", "times itself is past n", "the other half", "the middle" |\r
| sieve / cross out / circle / keep | Watch tab "The primes up to 50" (\`sieveFrames\`): "This is a sieve. It keeps the primes." "Circle 2. Cross out the other multiples of 2." | Sieve Practice: "Keep 2. Cross out the other multiples of 2." (round 2, E2-03); "Is every multiple of 7 here crossed out already?" (round 3, E3-04); "You crossed out 9 and 15." (E3-05) | 10C. Round 1, E1-17: the word is taught in the Watch |\r
| P / C / N | Sort prompt: "Tap P for prime, C for composite, N for neither." | Sort, Test | Spoken "P, prime" etc. (\`KIND_SAY\`). Round 3: the answer chip and Test review say "17: P, prime." (\`sortText\`) |\r
\r
## Unit 4: Number and Shape Patterns\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| 1st, 2nd, 3rd … under each term | Every term picture (\`dotsFrames\`, \`farFrames\`), small and grey | Unit 4 | Round 4, item 15 |\r
| 1 ten, 0 ones (tens sticks) | Term pictures from 10: blue tens sticks, then the ones as pairs ("2 tens, 3 ones") | Unit 4 | Round 4, item 22: replaces "no ones" / "There are no ones." |\r
| Stage 10 is Stage 1 plus ☐ more stages. | Check Q3 and Growing shape step-up; Watch B "Stage 10 is Stage 1 plus 9 more stages." | Growing shape | Round 4, item 18 |\r
| Stage 10 is 10 groups of 4 (start = the number each stage adds) | Watch B 3rd example (Stage 1 = 3, add 3) | Growing shape (about half the draws) | Round 4, item 20 |\r
| A double is always ☐. / Even + 1 is always ☐. / Odd + odd is always ☐. | Watch A pairs picture | Double, Odd or even sums | Round 4, item 23 (asking the reasons) |\r
| Way 2: use the odd, even pattern. | Compare ways | Unit 4 | Round 4, item 24 |\r
| rule / term / pattern | Watch A (\`dotsFrames\` teach): "Start at 1. Add 3. This is the rule. Each number we get is a term." / "1 is the 1st term. 4 is the 2nd term. The terms make a pattern." | Unit 4 | Round 1, E1-06. "the 12th term" (ordinals: \`nth\`) |\r
| pairs picture ("one dot has no partner") | Watch A (\`dotsFrames\`) | Unit 4 | 13A. Round 3, E3-09; round 4, item 22: a term from 10 says "2 tens, 0 ones" with blue tens sticks |\r
| odd + odd is even (and the other sums) | Watch A after the terms (\`sumFrames\` 7 + 3, 4 + 3, 4 + 6) | Check Q1, "Odd or even sums" | 13A note |\r
| The rule never said odd or even. | Watch A | Unit 4 features | |\r
| double it, then add | "Double, then add or subtract" title (round 1, E1-24) | Unit 4 | 12A. "Double means times 2." in a diagnose |\r
| more groups (Stage 10 is Stage 1, then 9 more groups of 3) | Watch B far frame | Growing shape | Round 1, E1-16: "adds" is never a noun |\r
| stage / tiles / table | Watch B (\`tilesFrames\`) | Growing shape, Check Q3 | 15B: "Stage 10 = 4 + 9 × 3" |\r
| switches odd and even | Watch tab "Start at 5. Add 5." | Compare ways | |\r
| Way 1 / Way 2, "Which way did you like?" | Compare ways (shared ComparePick) | Unit 4 | 14A, not graded |\r
\r
## Words this lab avoids on purpose\r
\r
| Word | Why | Instead |\r
|---|---|---|\r
| divisible | Not a grade-4 word here | "a multiple of", "nothing left over" |\r
| rainbow / arcs | 6A: never arcs or outside-in | the list in order |\r
| square number / "the square", "the middle", "times itself", "past n", "the other half" | Round 4, Mr. Lee D1: the stop is said one way | "Stop when the other number is one you already tried."; "The other factor is 7 itself." |\r
| partner (for a factor) | Round 1, Mr. Lee Q2: "partner" is a dot's partner only | "the other factor" |\r
| sequence | 4.OA.5 uses pattern | pattern, term |\r
| R 0 | Mr. Lee 2026-12-12 | just the number |\r
\r
## Findings\r
\r
- "left over" is flagged by the English check as a trap phrase; it is kept on purpose (2B) and always follows a number or "nothing is".\r
- Round 4 (D1): the prime list tries 2, 3, 4, … like Unit 2 (the odd-number-only list is gone). Round 5 (C5-03): it now starts at Try 1 (1 × n), as the board does, everywhere in Unit 3.\r
\r
## Stop redesign (2026-12-17)\r
The ✓ / ✗ / 🛑 rows above are history. Now: ✓ / ✗ only (said "check", "cross"); "I found them all" (✋, said as words); (Unit 3 uses the same "I found them all"; "No factor. I can stop" was dropped 2026-12-17); the line note "7 is less than 8: you already tried 7."; "Leave extra boxes blank."; the Test prompt "Find every factor pair of 60. Try 1, 2, 3 and so on. Tap check ✓ or cross ✗ on each line. On a check ✓ line, type the other number. When you have every pair, tap the hand button: I found them all. Then tap Done." (E6-11); "Does Maya need to try 5?" with reasons (round 6) "The other number for 5 is less than 5. Maya already has every pair." / "The other number for 5 is bigger than 5. Maya is not done yet." (round 7, C7-01; was "… It makes a new pair.")\r
\r
## Round 5 (2026-12-17; source MG8 Factors round 5, grade 4)\r
| Word / phrase | Taught | Used | Note |\r
|---|---|---|---|\r
| turned around ("10 × 6 is 6 × 10 turned around.") | Unit 2 Watch "When to stop (72)", last line: "9 × 8 is 8 × 9 turned around." | the board's end line, the Count reply, the stop question's explain | E5-11 |\r
| try (the number on a Try line, as a noun) | the board's "Try 1.", "Try 2." labels | only as a line label; student text says "a bigger number" and "the number you tried", not "a bigger try" | E5-11, E5-12 |\r
| the hand button: I found them all | the board (Units 2–3), every direction that names it | "When you have every pair, tap the hand button: I found them all." (the colon gives the voice a pause, so "I" is heard as the button's words) | E5-06 |\r
| We can stop. We found no factor besides 1. | Unit 3 Watch "Is 37 prime?", last line; the prime board's end: "… 6 was already tried. You can stop. You found no factor besides 1." | prime list pictures, Is Ben right? | E5-14 (was "No factor before this."); E6-04 ("We can stop." links the reason to the end) |\r
| 1 × n is the only pair | Unit 3 Watch 37 end; Key Idea | the prime board's directions ("Is 1 × 43 the only pair?"), stop-question explains | C5-03, E5-03 |\r
| Sometimes you already know a number is prime. Then you can stop after Try 1. On the board, tap the hand button: I found them all. | Unit 3 Watch, the frame after 37 (E6-06; was "Do you already know 37 is prime? …") | the prime board (✋ is right any time after Try 1 for a prime) | C5-03 (Mr. Lee 2026-12-17) |\r
| Does Maya / Ben need to try 5? + Why? | Unit 2 Check Q3 (40, try 7); Unit 3 Check Q2 (29, "Do we need to try 6?") | Practice (Units 2–3; round 6 order: the Yes/No, then "Why?", then "Check it: 24 ÷ 5 = ☐ R ☐"), Unit 2 Test, Unit 3 Test, Module Test | C5-01/02/04/09/12. Reasons (round 6, E6-02): "The other number for 5 is less than 5. Maya already has every pair." / "The other number for 5 is bigger than 5. Maya is not done yet." (round 7, C7-01; was "… It makes a new pair.") / "Maya must try every number up to 24." / "The other number for 5 is 5 too." Unit 3: No = a prime at its stop line; Yes = an odd composite at its first factor (E6-01) (E5-01: the old "Maya already has 4 pairs. That is enough." was true in every No version) |\r
| Maya is listing the factor pairs of 36. She tried 1, 2 and 3. Her pairs so far: | — | the stop question story (Practice, Unit 2 Test, Module Test) | E5-10 |\r
| line note "7 is less than 8. You already tried 7." | the board, on the stop line itself (C5-08) | Units 2–3 boards | E5-13: no colon as "because" |\r
| Check it: 24 ÷ 5 = ☐ R ☐ | the stop question's last step (Practice, Unit 2 Check Q3, Unit 3 Check Q2) | | Round 6, C6-01 option B: the division checks the Yes/No |\r
| the blank (for ☐) | "The blank is the number of groups of 3." (Unit 3 composite follow-up slips) | | E6-03 (grade 4: "the blank", never "the box") |\r
| not done yet / keep going ("The other number for 3 is bigger than 3. Ben is not done yet."; "Yes! Ben must keep going. He needs to try 3.") | the stop question's Yes reason and Yes lines (Units 2–3 Practice, Checks, Tests) | Unit 3 Yes versions include tries that are not factors (35 at 3, 77 at 5) | Round 7, C7-01 option A (lead call): the Yes reason is the stop idea, never "try it because it is a factor" |\r
| 2 to 6 are not factors of 47. | the prime follow-up lead, "Is 47 prime?" (Unit 3 Practice, Unit 3 Test, Module Test) | "2 is …", "2 and 3 are …", "2, 3 and 4 are …" for small stops; Ben's claim keeps "Ben tried 1 to 6." | Round 7, C7-05 + E7-01: was "You tried 1 to 6." |\r
| If you know 47 is prime, you can tap it after Try 1. | the Unit 3 Practice prime board directions (last sentence) | "it" is the hand button named just before ("tap the hand button: I found them all") | Round 7, C7-05 (Mr. Lee 2026-12-17: reward spotting a prime) |
`,ae=`# Vocabulary — MG8 Lines, Angles & Shapes\r
\r
- **Level:** MG8 · **Lab:** Lines, Angles & Shape Classification (\`LinesAnglesAndShapeClassificationLab\`) · **Grade:** 4 · **Standards:** 4.G.1, 4.G.2, 4.G.3\r
- **Written:** 2026-12-17 (round-0 rebuild); updated the same day for the round 1 fixes.\r
- **Assumes known from earlier labs:** MG7 Quadrilaterals & Equal Parts (quadrilateral, side, corner, square corner, corner checker, same length, ticks, rectangle, rhombus, square, the rings), MG5 Shapes (triangle, shape names), point / dot.\r
- **Fixer:** update this list whenever a fix adds, removes or renames a taught word.\r
\r
Paths are relative to \`src/pages/math-levels/MG8/LinesAnglesAndShapeClassificationLab/\`.\r
\r
## Shell / all units\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| corner checker | MG7 name kept (decision 2A). Unit 1 Watch "What makes an angle": "Lay the corner checker in it. It is a card with a square corner." | all units' help and Show me; a tool on Practice and Test pictures ("Tap a corner to lay the corner checker in it.") | Violet. Round 1: always "corner checker" (or "checker"), not "the card" alone. The tool gives no ✓ / ✗ |\r
| almost square | Unit 1 Watch "Almost a right angle": "Almost square is not a right angle." | Unit 1 | Round 1 (E1-04): replaces "close"; "close" is never used for "near" |\r
| side names (AB, DA) | Spoken letter by letter ("A B") through \`Seg\` in \`diagrams/kit.tsx\`; buttons carry the spaced text | Units 2, 4 | Round 1 (E1-02). A few plain-text Show me / explain lines still name sides (see round-1-fixes.md) |\r
| right angle (NEW) | Unit 1 Watch: "A right angle is a square corner." | all | Grade-4 trap: "right" also means "correct". Praise for a right No is "Right!" only when the answer is No (rule); "Yes!" otherwise |\r
| vertex (NEW) | Unit 1 Watch: "The rays meet at B. B is the vertex." | Units 1, 3, 4 ("At which vertex…"); Unit 1 What is it?: "Which point is the vertex? Type its letter." (round 3, C3-06) | Corner names A, B, C, D sit outside the shape |\r
\r
## Unit 1: Points, Lines, Rays & Angles\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| point | Watch: "A point is one exact spot." (\`segRayLineFrames\`) | Unit 1 | Named with a capital letter |\r
| line segment (NEW) | Watch: stops at both ends, 2 endpoints | Units 1, 5 | Always "line segment", never "segment" alone in student text |\r
| ray (NEW) | Watch: starts at a point, an arrow keeps going | Units 1–2 | "Ray PQ starts at P and goes on through Q" in the drawing prompt |\r
| line (NEW meaning) | Watch: arrows at both ends, keeps going both ways | all | |\r
| endpoint (NEW) | Watch rings each endpoint; Key Idea "a line segment has 2, a ray has 1, a line has 0" | Unit 1 | Colored violet in Explore / Check / Practice |\r
| angle (NEW) | Watch: "Two rays from one point make an angle." | all | |\r
| acute / obtuse (NEW) | Watch: ray inside the card = acute; outside = obtuse | Units 1, 3 | "acute" sounds like "a cute" (grade-4 note): always written, never only spoken |\r
\r
## Unit 2: Parallel & Perpendicular Lines\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| parallel (NEW) | Watch: gap strip 3, 3, 3: "Always 3 apart. They never meet." | Units 2, 4 | Checked with the gap at dot 1 and dot 2, never by eye |\r
| perpendicular (NEW) | Watch: the checker fits where they cross; 4 right angles | Units 2, 4 | A tipped line: "Now the checker does not fit." |\r
| neither (NEW) | Watch "Perpendicular" (tipped line) and the crossing picture: "Not parallel and not perpendicular. We call that neither." | Unit 2 | Round 1 (E1-09): taught before it is asked. Round 2 (E2-29): the answer button is "no line" ("No line is perpendicular to it."); "neither" stays in the Watch and the Look here |\r
| squares apart | "How many squares apart are the lines at dot 1?" | Unit 2 | Counted straight down; "1 square apart" (singular) |\r
| go … right and … up | Watch "Perpendicular": "From P, go 1 right and 2 up." | Unit 2 drawing hints | Round 1 (E1-10): replaces "Copy the blue line's steps". Round 2 (E2-31): "Swap the numbers. Down becomes up." before the steps |\r
| turn (the green line) | Now you try: "Turn the green line." | Unit 2 | Round 2 (E2-35): replaces "tip" |\r
| pair of parallel sides | "Sides of a shape" tab; orange arrow marks | Units 2, 4 | "1 pair", "2 pairs" (grammar wins) |\r
\r
## Unit 3: Classifying Triangles\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| equilateral (NEW) | Watch: "All 3 sides are 6 cm. An equilateral triangle." | Unit 3 | |\r
| isosceles (NEW) | Watch: "2 sides are 7 cm." and "Isosceles means at least 2 sides the same. So an equilateral triangle is isosceles too." | Unit 3 | Decision 5A. Never asked "name it by its sides" of an equilateral triangle |\r
| scalene (NEW) | Watch: "No sides the same." | Unit 3 | |\r
| right / acute / obtuse triangle (NEW) | Watch "Name it by its angles" with the checker | Unit 3 | "A triangle can have only 1 right angle" (Check Q2 follow-up) |\r
| name it by its sides / by its angles | Practice step prompts | Unit 3 | Round 1: the Test asks "Name this triangle by its angles and by its sides." ("full name" removed) |\r
| matching sides / longest side | "How long is each of the matching sides?" / "How long is the longest side?" | Unit 3 Practice and Test follow-ups | Round 2 (C2-05a / C2-08): typed length with its unit |\r
| biggest angle | "At which vertex is the biggest angle?" | Unit 3 (By angles step 1 since round 3; Check Q2) | "It is across from the longest side." (hint, Show me) |\r
\r
## Unit 4: Classifying Quadrilaterals\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| trapezoid (NEW) | Watch: "1 pair. It is a trapezoid." then "A trapezoid has at least 1 pair. This one has 2, so it is a trapezoid too." | Unit 4 | Decision 6A |\r
| parallelogram (NEW) | Watch: "2 pairs." | Unit 4 | |\r
| the rings / smallest ring | Watch "The rings grow"; Now you try "Tap the smallest ring this shape fits in." | Unit 4 | MG7 rings grown (7A) |\r
| Which name tells the most about it? | Check / Practice / Test name pick | Unit 4 | A true but bigger ring is offered and explained ("True, but… A smaller ring fits.") |\r
| every ("Is every rhombus a parallelogram?") | Watch tab "Every square is a rectangle" (rings lit) | Unit 4 | No picture until help. Hint for the fact: "What does every rectangle have?" (E1-20); ring names as on the picture ("the Rhombuses ring", E1-21) |\r
| side strip | Watch "Count parallel pairs" frame: "Lay the side strip along each side. It is as long as side AB." | Unit 4 Special shapes (tool on the picture) | Round 1 (C1-08 / E1-19): replaces "Count the squares along each side". Round 2 (C2-06): a tool the student taps: "Tap a side to lay the side strip on it." |\r
| at least ☐ pair | "A trapezoid has at least ☐ pair of parallel sides." | Unit 4 Every? and Tests | Round 1 (E1-18): a one-blank sentence |\r
\r
## Unit 5: Lines of Symmetry\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| line of symmetry (NEW) | Watch: fold on the dashed line; "The halves match. It is a line of symmetry." | Unit 5 | Violet dashed line |\r
| fold / halves / match | Watch "Fold and match" | Unit 5 | A wrong fold: "A part sticks out." (red) |\r
| through the middle is not enough | Watch: rectangle corner-to-corner fold | Unit 5 | Key Idea |\r
| Think about folding on the line. | Hints, Check reasons, Key Idea: "Think about folding on the line. Does each part land on a matching part?" | Unit 5 | Round 1 (E1-22): one phrase; replaces "Picture folding it" and "Fold it in your mind" |\r
| up-and-down / side-to-side / corner-to-corner fold | Check Q3: "1 up-and-down fold, 1 side-to-side fold and 2 corner-to-corner folds. 4 lines." | Unit 5 | Round 1 (E1-23). Round 3 (C3-07): "corner to corner" always means through two of the shape's own corners; other shapes' extra folds are "on a slant". |\r
| letter T, H, E, U, F, I, L | Watch tab "Letters"; Practice / Test | Unit 5 | Block letters on the grid (12A) |\r
\r
## Words this lab avoids on purpose\r
\r
- "degrees", "°", protractor words: belong to MG8 Angles & Protractor (after this lab).\r
- "infinite", "forever" alone: we say "keeps going".\r
- "congruent", "reflection", "intersect": "same length", "fold", "cross".\r
- "segment" without "line" in student text.\r
- "exactly 2" for isosceles and "exactly 1 pair" for trapezoid (decisions 5A, 6A).\r
\r
## Findings\r
\r
- English check (\`node scripts/english-check.cjs --grade 4\`): 509 strings, 0 over 18 words. Fixed: "If the lines keep going, …" (if-first) and "in all" (addition cue) in Unit 1. Left: 3 "At which vertex…" flags (the checker reads "which" as a relative clause; it is a question word).\r
- Round 3 (E3-41): lengths in sentences say "inches" and "meters" in full ("9 inches"), so the voice never says "in" or "m"; triangle pictures keep the short labels. Answer boxes show "inches" / "meters" after the box.\r
`,se=`# Vocabulary — MG8 Multiplicative Comparison & Word Problems\r
\r
- **Level:** MG8 · **Lab:** Multiplicative Comparison & Word Problems (\`MultiplicativeComparisonAndWordProblemsLab\`) · **Grade:** 4 · **Standards:** 4.OA.1 (Unit 1), 4.OA.2 (Unit 2), 4.OA.3 (Units 3–4)\r
- **Written:** 2026-12-12 (filled in after the round-0 rebuild).\r
- **Assumes known from earlier labs:** MG7 Multiplication Foundations (equal groups, groups of, in each, × / times, turn it, skip count, the informal "4 times as many as 3 is 4 groups of 3"), MG7 Division & Word Problems (÷ / divided by, think of a × fact, one equation for a two-step story, "Use the numbers from the story", a letter for the unknown and "Call it n.", ☐ = "the blank", groups sentence "56 = 5 groups of 7 + ☐ groups of 7"), MG7 Multiplying Bigger Numbers (2-digit × 1-digit, round to the nearest ten, "Is it about right?", written steps, Compare ways), MG8 Dividing Bigger Numbers (left over, the remainder, "7 R 2").\r
\r
## Unit 1: Times As Many\r
- **times as many** (new): "4 times as many as 3 is 4 blocks of 3" (units/TimesAsMany.tsx keyIdea, diagrams/mcScenes.tsx groupsToBarsFrames).\r
- **block / bar** (new picture words): one block is the one amount; a bar is the blocks in a row (mcScenes barsFrames). Round 1, E1-13: after the Watch links them ("Draw each group as a block of 3"), hints say "blocks", not "groups" or "copies".\r
- **= means the same as** (reviewed): Watch "Read the equation" (readEqFrames).\r
- **Call it n.** / **n** (reviewed from MG7 Division): the letter on top of the bracket (note u1).\r
- **equation** (reviewed): "Write the equation." Practice and Tests.\r
- **Turn it** (reviewed): 5 × 7 = 7 × 5 (readEqFrames "turn").\r
\r
## Unit 2: Times As Many or More Than?\r
- **more than / … more** (reviewed): "one more piece" (the green piece, barsFrames kind "more"; round 1, E1-14: never "a small piece").\r
- **how many times as long / as much** (new): units/TimesOrMore.tsx, layAlongFrames. Asked as a frame: "The pole is ☐ times as long as the stick." (round 1, E1-09).\r
- **longer than**, **how much more / how much longer**, **shorter than** (reviewed): round 1, C1-03 adds Watch steps for the difference ("Take away: 40 − 8 = 32"); "shorter than" appears in the true statements (L2).\r
- **true statement** (new): "Pick the 2 true statements." (mcKit statementsStep, StatementsCheck; round 1, L2).\r
- **fit along** (reviewed): "4 strings fit along the ribbon" (also a true-statement form, L2).\r
- **weighs, pounds, costs, $** (reviewed).\r
- **k, p** (letters, traps §2).\r
\r
## Unit 3: Multistep Word Problems\r
- **Step 1, Step 2, Equation, Answer** (line names, 9A): msStories.tsx.\r
- **estimate**, **round to the nearest ten**, **about right**, **close**, **far** (reviewed from MG7 Multiplying Bigger Numbers): aboutFrames, aboutRightProblem.\r
- **one box first / each kind first** (Compare ways names, 8A).\r
- **fee**: removed in round 1 (L4). The trip story is now "4 kids go on a trip. The trip costs $18 for each kid. They also pay $12 for the bus."\r
- **Round 18 and 12 to the nearest ten** (round 1, E1-03): the numbers to round are named, never "each number".\r
- **shares the rest equally into 8 bags** (round 1, L3): never "with 8 friends".\r
\r
## Unit 4: Remainders in Stories\r
- **left over** (reviewed), **remainder** (reviewed from MG8 Dividing Bigger Numbers), **R** said "remainder" (6C; data-tts-say in remStories rText and eqBits).\r
- **full** ("How many vans are full?"), **so every … has a spot / a seat** ("How many cartons do we need so every egg has a spot?"; round 1, L1 replaced "for every egg", which reads as a rate). "every" bold and underlined in Practice and the Check, plain on Tests (note u4). Spots per holder: a spot, a team, a bag, a pack, a seat, a cup (mcLogic HOLDERS.spot).\r
- **groups of … + … left over** (the groups sentence, Watch and Check only, 6C).\r
\r
## Shell / all units\r
- Unit names (11A); "Comparison & Word Problems" in the rail and home.\r
\r
## Words this lab avoids on purpose\r
- **parentheses** and ( ) (7B); **product / quotient / dividend / divisor** (not needed); keyword cues "in all", "altogether", "each" as operation signals (traps §9): "in all" was taken out of every story and caption after the english-check pass.\r
- **not** in questions ("How many eggs are not broken?" changed to "How many eggs are left?").\r
\r
## Round 1 (2026-12-12)\r
- Letters: only n, k, p, w, s, h (L5; Unit 3 Check Q1 "m" is now "n").\r
- Story people never use a checker's name (Max, not Ty, in the Unit 2 Watch; Rosa, not Ana, in Unit 3 Check Q2).\r
- Echo replies use "18 tells how much longer. This asks how many times." (E1-24).\r
- "→" is not used in rounding lines ("22 is about 20.").\r
- Weights use stored plurals ("puppies", "bags of rice"); "trunk" was replaced by "suitcase" (E1-07).\r
\r
## Round 2 (2026-12-12)\r
- **multiplication fact** replaces "times fact" and "× fact" in hints and Key Ideas (E2-39); "It does not multiply." for a + story.\r
- **and so on** ends every skip-count hint ("Count by 8s: 8, 16, 24, and so on."), never "…" (E2-44).\r
- **equal parts** ("5 times as much: 5 equal parts of p. Multiply."; the caption "Cut its bar into 5 equal parts.") and "Share 90 equally into 5 parts." (E2-40, E2-43).\r
- **Cross them out at the end.** (take-away caption, E2-43); **Do not round the k.** on the Unit 3 Test estimate (E2-37).\r
- **a spot** for shirts, cards and pencils (HOLDERS, E2-45); "… feet long." on the lay-along caption (E2-46).\r
- **How many dollars more does … cost?** (E2-49: the unit is named); "How many dollars do the 4 kids pay, without the bus?" (C2-03).\r
- **(k + 1) times as many** in the Unit 1 right-claim follow-up ("8 times as many as 3 is ☐."; C2-01).\r
- **The things left over need one more group.** (Unit 4 Key Idea, E2-38); "The 1 cookie left over needs a bag too" (E2-35).\r
- **Problem**: the one title Mixed shows (C2-14/E2-48; was "Story").\r
\r
## Round 3 (2026-12-12)\r
- **one more block** (Unit 1 right-claim Show me) is drawn orange and dashed, the one amount's color; green stays "an added piece" (2A).\r
- **take away one block** (Unit 1 right claim with 9 times: "8 times as many: take away one block of 7. 63 − 7 = 56."; C3-01). The block gets the red take-away slash.\r
- **24 full cups + 1 more = 25 cups.** The "Which question?" Show me writes each number with its own noun (E3-52).\r
- **cost as much as / fit along** in the Unit 2 "How many times?" reply: "Do not multiply them. How many caps cost as much as the coat?" (E3-53; was "How many caps make 28?").\r
- **Is $107 about right?** The money story keeps the "$" in Practice and on the Test, as in the Check (E3-54).\r
- The Unit 3 Test estimate no longer says "First, estimate." (E3-55).\r
\r
## Findings\r
- english-check --grade 4: 44 flags, all reviewed. Kept on purpose: "left over" (the unit's word, 24 flags), "N tells how many times. This asks how much more." echo diagnoses (they name the mix-up; reasons name only numbers already answered, E2-33), "Which question has the answer N?" (relative-clause flag on a prompt the plan approved).\r
`,re=`# Vocabulary — MG8 Dividing Bigger Numbers\r
\r
- **Level:** MG8 · **Lab:** Dividing Bigger Numbers (\`OneDigitDivisionLab\`) · **Grade:** 4 · **Standard:** 4.NBT.6\r
- **Written:** 2026-12-11 (round-0 build).\r
- **Assumes known from earlier labs:** MG7 Division & Word Problems (share equally, groups, "one round uses 3", a fact you know, ÷ / divided by), MG7 Multiplying Bigger Numbers (written steps, place colors, the box, check by multiplying), MG6 Place Value (ones / tens / hundreds / thousands, break a ten), ☐ (spoken "blank").\r
- **Fixer:** update this list whenever a fix adds, removes or renames a taught word.\r
\r
Paths are relative to \`src/pages/math-levels/MG8/OneDigitDivisionLab/\` (\`ddScenes.tsx\` = \`diagrams/ddScenes.tsx\`).\r
\r
## Shell / all units\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| left over (after a number: "5 left over") | Unit 1 Watch: "2 are left. 2 is not enough to give every bag one more." (\`bagsFrames\`) | all | Violet in pictures and words. Round 1, E1-07: only after a number or in "what is left over"; the noun is "the remainder" (never "the left over") |\r
| remainder (NEW) | Unit 1 Watch, both sides: "The number left over is called the remainder." Check Q1 asks "What do we call the 3 left over?" (the label shows only in the show-it) | all; the noun for what is left ("Add the remainder.") | 5C + note: taught from the first Watch. Empty box: "Nothing left over? Type 0." (round 4 review, E4-01: never "a remainder of 0") Always less than the number you divide by (E1-06) |\r
| R ("7 R 2", said "7 remainder 2") (NEW) | Unit 1 Watch: "We can write it with R: 14 ÷ 4 = 3 R 2. R is for remainder." | bare equations; about half of answers | 4B. Always with spaces. Never "R 0" (round 4, Mr. Lee 2026-12-12; reverses E1-20): with nothing left over the answer is just the number ("72 ÷ 3 = 24") and there is no R box. Never in a story's answer (L6) |\r
| with ☐ left over | Answer lines | all; about half of answers | The other form of the same answer |\r
| ☐ bags filled. ☐ apples left over. / ☐ apples in each bag. ☐ apples left over. | Story answer boxes (E1-08) | Unit 1 stories, Tests | Grammar wins next to a blank ("☐ bag" when the answer is 1). Round 2, E2-11: piles are made ("How many piles can Kai make?", "☐ piles made.") |\r
| check by multiplying | Unit 1 Step 4 "Check by multiplying. 6 × ☐ + ☐ = ☐"; Unit 2 tab "Check by multiplying" | Units 1–3, claims, Unit 5 Zoe | 13A: the first number is the groups. Round 1, E1-16: never "check with ×" (heard "check with times"). Round 2, C2-06: the multiply box comes first ("6 × 7 = ☐", then "Add the 5 left over: 42 + 5 = ☐"); Unit 3 right claims use the rows picture with the answer in each row |\r
| times fact ("the biggest times fact for 6 that fits 47") | Hints | all | E1-16: × is written as a word when it is not between two numbers |\r
| ones / tens / hundreds / thousands | Place words in place colors | Units 2–5 | Grammar wins next to a blank ("☐ ten" when 1); "the hundreds digit" (E1-18) |\r
| Steps named / Bracket only | Unit 5 problem types and the lock note (shell) | Unit 5 Practice | Round 1, E1-02 (was "Names beside") |\r
\r
## Unit 1: Left Over\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| biggest fact that fits | Number-line Watch: "6 × 7 = 42 fits. 6 × 8 = 48 is too many." (\`jumpsFrames\`) | Units 1–5 hints | "Don't go past 47." A one-short miss: "There is room for another group of 4. Try a bigger fact." (C1-03) |\r
| fits / too many | Same Watch, the red jump | Units 1, 4, 5 | Round 1, E1-30: Unit 4 says "too many" too (was "too much") |\r
| round ("One round uses 4") | Bags Watch | Unit 1 | From MG7 Division |\r
| put 6 in each bag; each jump is one bag of 6 | Watch tab "Put 6 in each bag. How many bags?" (C1-06): "47 stickers. Put 6 in each bag. Each jump is one bag of 6." (E2-07) | "how many groups" stories | The story's container word ("bag", "cup", "basket"). Round 2, L11: the groups come first: "7 jumps of 6: 7 × 6 = 42", check "7 × 6 + 5 = 47" |\r
| what goes in the blank | Find the start: "☐ ÷ 4 = 7 R 2. What number goes in the blank?" | Unit 1 Practice and Test | E1-10 (was the passive "What number was shared?"). Round 2, E2-08: no second ☐ in the prompt. E2-03: the two-step version asks "How many are in the 4 bags?" (the picture is bags) |\r
\r
## Unit 2: Share Tens and Ones\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| share the tens / ones | "Step 1. Share the tens. 7 tens ÷ 3 = 2 tens with 1 ten left over." (\`platesFrames\`) | Units 2–3, Unit 5 names | 15A: one line in Unit 1's form |\r
| break (the tens left over) | "1 ten = 10 ones." Rods turn into violet cubes | Units 2–3 | From MG6 "break a ten"; "Break it" at 1, "Break them" for more (E1-17) |\r
| combine | "Step 4. Combine. 2 tens + 4 ones = 24 in each group, 0 left over." | Units 2–3 | |\r
\r
## Unit 3: Share Bigger Numbers\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| place mat (one row per group) | Watch 156 ÷ 4 and 412 ÷ 4 (\`matFrames\`) | Units 3, 5 help | |\r
| enough (to put 1 in each group) | First Yes/No: "Are there enough hundreds to put 1 in each of the 4 groups?" Hint: "Can each of the 3 groups get 1 hundred?" | Unit 3 | Note u3; E1-21 (never "Is 2 3 or more?") |\r
| is not enough for 4 groups; keep the 0 | "1 ten is not enough for 4 groups. … Keep the 0." (\`matFrames\`, Unit 3 and Unit 5 Look here, the 412 ÷ 4 Watch). Key Idea: "If a place is not enough for every group, each group gets 0 there. Keep the 0." | Units 3, 5 | Round 2, E2-02: one wording (was "won't share") |\r
\r
## Unit 4: Groups You Know\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| the box | Watch 156 ÷ 4: "A box 4 tall with 156 inside. How long is the top?" (\`boxFrames\`) | Unit 4 | From MG7 Multiplying Bigger Numbers. Only the area model: story containers are bags, cups, baskets (E1-25) |\r
| groups (you know) | Picks: "156 inside the box. Pick some groups of 4." then "36 left. Pick more groups of 4." (E2-05); step line "Use facts you know. Stop when less than 4 is left." Watch: "Pick 30 groups. 4 × 30 = 120." | Unit 4 | Any pick that fits is right (8A); E1-24 (was "Pick groups of 4 you know") |\r
| what is left (after a pick) | "What is left? 156 − 120 = ☐" after each right pick | Unit 4 Practice, Check, Test | Round 1, C1-16: the student subtracts |\r
| the biggest tens number that fits | "That works. Next time, try the biggest tens number that fits." Key Idea: "A big tens number, like 30, is fastest." | Unit 4 | Round 1, L5 / E1-23 (was "the biggest ten"; a ten is one stick, MG6). Only biggest picks earn the star |\r
| Does 120 fit in 156? | Check Q3, the "Does it fit?" Practice type (L4) and the Test, in the same words (E2-04) | Unit 4 | Lee's pick. A wrong tap on "No" plays "4 × 40 = 160 is too many." (C2-05) |\r
| Compare ways | Required Practice type: the box, then the share lines, then pick a way and a true reason | Unit 4 | Never graded |\r
\r
## Unit 5: The Short Way\r
\r
| Word or phrase | How it's taught | Where it's used | Notes |\r
|---|---|---|---|\r
| the bracket (NEW) | 156 ÷ 4 Watch, first frame: "This sign is the bracket. 156 goes inside. 4 goes outside." (E1-26) | Unit 5, Tests | Only this sign. Grouping signs in grade 5+ are "parentheses" |\r
| the short way | Unit 5 title and Watch ("156 ÷ 4 the short way") | Unit 5 only | Round 1, E1-15: Unit 1 says "write it with R", never "the short way" |\r
| used / left / bring down | Step names: "Used: 4 × 3.", "Left, then bring down the 6." Prompts: "Multiply: 4 × 3. Write it under 15." · "Subtract 15 − 12. Then bring down the 6." | Unit 5 | Stage A shows them; Stage B only after a miss (E1-27) |\r
| on top / after R | "Write it on top." · "What is left at the bottom? Write it after R." | Unit 5 | |\r
| nothing is left | Bracket Watch at 0: "4 − 4 = 0. Nothing is left. Bring down the 1: 1 ten." (\`bracketFrames\`) | Unit 5 help | Round 2, E2-01 (was "The 0 hundreds are 0 tens.") |\r
| nothing is left over (a check at R 0) | "4 × 208 = 832. Nothing is left over. We get back to 832." (claims, stories, the rows / bags / number-line check frames) | Units 1–3, 5 | Round 3, E3-01: at R 0 there is no add step and no "+ 0" |\r
| ones to share (after the tens) | Zoe's "Is it right?" (round 2, L8): "On the bracket, after the tens, how many ones are there to share? ☐" | Unit 5 Practice and Test | The second bring-down number ("Bring down the 6: 36 ones") |\r
\r
## Words this lab avoids on purpose\r
\r
| Avoided | Used instead | Why |\r
|---|---|---|\r
| dividend, divisor, quotient | the number you divide, the number you divide by, the answer | Never asked at this level |\r
| long division, standard algorithm, "goes into" | the short way, on the bracket | Plan 3A |\r
| the left over (as a noun), leftovers | the remainder | E1-07 ("leftovers" is food) |\r
| the biggest ten (for 30) | the biggest tens number | L5 / MG6 grade-3 rule |\r
| check with × | check by multiplying | E1-16 |\r
| too much (for groups) | too many | E1-30 |\r
| box (for a blank) | blank | E1-25; "box" is the area model |\r
| worked out | found | E1-14 (phrasal verb) |\r
| Names beside | Steps named | E1-02 |\r
| em dashes | periods | House style |\r
| won't share ("1 ten won't share") | is not enough for 4 groups | E2-02: the thing being shared doesn't "share" |\r
| Ben's ones / put it in the ones | the ones digit of Ben's answer | E2-09 |\r
\r
## Findings\r
- Round 1 (2026-12-11): E1-07, E1-15, E1-16, E1-23/L5, E1-25, E1-26, E1-31 applied (see \`_planning/reviews/MG8_OneDigitDivisionLab/round-1-fixes.md\`).\r
- Round 2 (2026-12-11): E2-01, E2-02, E2-03, E2-04, E2-05, E2-07, E2-08, E2-09, E2-11, L11 applied; Zoe's "Is it right?" is a new Unit 5 Practice kind (L8). See \`round-2-fixes.md\`.\r
- Round 3 (2026-12-11): E3-01 ("Nothing is left over. We get back to 832." at R 0; no "+ 0"), E3-02 (lead top box: "Each group gets 0 there. Write 0, or leave it empty."; "Fill in the blanks."), E3-04, E3-05, E3-06 applied. E3-03 ("Lee picks 30 groups: 4 × 30") waits for Mr. Lee. See \`round-3-fixes.md\`.\r
- Round 4 (2026-12-12, Mr. Lee's answers): never "R 0" or "with 0 left over" as an answer (L7 + lists); Unit 4 "Lee picks 4 × 30 = 120." and Watch "Pick 4 × 30 = 120." (Q1; "groups" no longer said with a pick); Unit 5 on the shared ladder ("Write the answer on top." / "and the remainder after R." on the Test; Key Idea "The last number at the bottom is what is left over. If it is not 0, write it after R."). No word added or removed from the taught list. See \`round-4-fixes.md\`.\r
`,oe=`# Vocabulary — MK2 Addition, Subtraction & Teen Numbers

- **Level:** MK2 · **Lab:** Addition, Subtraction & Teen Numbers (\`AdditionSubtractionAndTeenNumbersLab\`) · **Grade:** K (K–1 band) · **Standards:** K.OA.1–5, K.NBT.1
- **Written:** 2026-11-18. **Updated:** 2026-11-21 after review rounds 1 to 3 (\`_planning/reviews/MK2_AdditionSubtractionAndTeenNumbersLab/round-3-fixes.md\`). Unit order: 1 Put Together and Take Away → 2 Story Problems to 10 → 3 Break Numbers Apart → 4 Make 10 → 5 Fast Facts to 5 → 6 Teen Numbers.
- **Assumes known from earlier labs:** see \`_planning/Grade-K/CountingAndCardinalityLab/vocabulary.md\` (count, count on, how many, in all, the last number, one more, more, fewer, the same, Group A/B, row, line up, bigger/smaller, ten, group of ten, counters, dots, left = still there).
- **Fixer:** update this list whenever a fix adds, removes or renames a taught word.

Paths below are relative to \`src/pages/math-levels/MK2/AdditionSubtractionAndTeenNumbersLab/units/\`.

## Unit 1: Put Together and Take Away

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| put together / together | Explore carousel "Put together" (4 + 2) and "Now you try"; CFU "Put 3 and 2 together. How many in all?" \`PuttingTogetherAndTakingApart.tsx\` | all | The action word |
| Start at 3. Count on. | Unit 1 (Mr. Lee 2026-12-01): Explore carousel "Start at 4. Count on.", CFU checks 1 and 4 (nudge, show-it "Start at 3. Count on: 4, 5."), Practice hints and Show me, Key Idea "Start at the first group and count on." Unit 4: "Start at 6. Count on to 10." in the CFU, Practice and Key Idea. Unit 2 "more come" stories (anim round 2): CFU check 1, Explore Watch carousel (2026-12-02: "6 birds." "2 more come." "Start at 6. Count on." 7, 8, "6 + 2 = 8."), Look here "Start at the blue dots. Count on.", Practice, Key Idea, Test hints. Unit 5 adding facts and doubles (Mr. Lee 2026-12-01, anim round 3): CFU checks 1 and 3 show-its, Look here, Explore Watch carousel Add ("2 + 1." "Start at 2. Count on." 3, 2026-12-02), Practice Show me, Key Idea "Try to know it. Or start at the first number. Count on." Unit 6: CFU show-it "Start at 10. Count on: 11, 12, 13." | Units 1, 2, 4, 5, 6 | Put together counts on from the first group; take away still counts the dots left from 1 |
| + / plus | Explore line "Together is plus: 2 + 4 = 6."; CFU show-it "Together is plus: 3 + 1 = 4." | all | First lab to use + |
| = | Read "equals" by the voice beside each picture | all | Not explained in K; MG2 Unit 6 teaches "the same as" |
| take away | Explore carousel "Take away" (9 − 2: dots fly into the Take away box); "Now you try" line "Taking away leaves fewer." (at 0: "None went away.") | all | The K word; *subtract* is not used |
| − / minus | Explore line "Taking away leaves fewer: 6 − 2 = 4."; CFU "Minus means take away." | all | |
| left (= still there) | Explore "4 are left."; CFU "Count the dots left." | all | The lab never says "the left group" |
| faded dots | CFU "The faded dots went away." | CFU | Picture word. Practice hints no longer say it, because a hint can open before the dots fade |
| fingers / fingers up / put down | Explore finger picture, one group per hand; CFU "3 fingers and 1 finger." | CFU, Explore, Practice, Test | Practice hints use the student's own fingers: "Show 5 fingers. Put 2 down." |
| number sentence | Practice "Which number sentence matches?" under the picture | Practice, Test, Units 2, 4, 6 | Used instead of *equation* |
| the box / ☐ | Practice "3 + 2 = ☐. What goes in the box?" | Practice, Test, Units 3–6 | The voice reads ☐ as "blank" (user-approved) |

## Unit 2: Story Problems to 10

(2026-12-02) New carousel words: "more come", "Line them up." then the pairs counted, "Look at the extras. Zoe has more." Who has more: Ben's row starts spread out and slides into line on "Line them up." (anim2 E1-02). Unit 5 Look here for take away: "Look here. Count the dots left." (was "Some go away.").

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| story | Practice title "Story problem"; Key Idea "Listen to the story." | all | |
| gets / eats / gives away / how many now | Explore stories with the picture; CFU \`WordProblemsWithin10.tsx\` | all | Food stories say *eats*, not *ate* (ate/eight) |
| add | Practice and Test "Add, or take away?" with buttons **Add** / **Take away** | Practice, Test | |
| both colors / the rest | Explore Watch carousel "Two colors" (2026-12-02, Mr. Lee anim2 C1-01: counts on): "6 are blue. 3 are orange." "Start at 6. Count on." 7, 8, 9, "6 + 3 = 9."; Look here "Start at the blue dots. Count on."; CFU check 3 "4 are blue. 3 are orange." show-it "start at 4. Count on: 5, 6, 7."; Practice "3 are blue. The rest are orange.", missing part "Start at 3. Count on to 7." | all | Colors named match the picture. Blue is the known part and orange the missing part everywhere. Color stories use stickers, crayons, marbles, balloons or blocks, never crackers |
| who has more / line them up / extras | Explore "Who has more?" lined-up rows with extras ringed; CFU Q4 | CFU, Explore, Practice, Test | The core compare idea (K.CC.6). Equal rows always say "They have the same number." |
| how many more (compare) / count the extras | Optional Practice "Challenge: how many more?"; CFU Q4 step on the right "Mia has how many more than Theo?" (twin "Ana has how many more than Leo?"), extras ringed and counted (Mr. Lee 2026-12-02); Explore "Who has more?" ends "Count the extras. 1. 2. 3." "Zoe has 3 more." | CFU, Explore, Challenge | D1 still holds for Practice/Tests (no stars, never tested). 1.OA.1 as a K stretch, answered by counting visible extras. |

## Unit 3: Break Numbers Apart

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| break apart | Goal "Break a number into two parts."; Key Idea; Practice title "Break it apart" | all | Used instead of *decompose* |
| two parts / part | Explore split picture and line "9 is 2 and 7." \`DecomposingNumbers.tsx\` | all | |
| N is A and how many more? | CFU Q1 under the known part and a "?" box | all | |
| another way / many ways / a new way | Explore Watch carousel (2026-12-02): "8 is 7 and 1." "Move one dot." one dot hops across the line, "Many ways make 8!", with a "Ways so far" list (also 4); line "Move the dot. Find another way. There are many ways." (at Number 2: "Try a bigger number."); Practice hint "Find a new way to make 5." | all | A swapped pair is never called another way: "Yes, that makes 5. Use new numbers." A 0: "No 0 this time." |
| the same (parts) / one part / one group | Explore "Same parts" button, "Both parts are the same!"; CFU Q4 "Break 8 into two parts. Make them the same. How many in one part?"; after a miss, two groups of 4 and "Look: two groups. Count one group." | all | Used instead of *equal parts*. *Split* and *each* are no longer used |

## Unit 4: Make 10

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| N and how many make 10? | CFU and Explore: the empty boxes fill in \`MakingTen.tsx\` | all | Used instead of *partner* |
| empty boxes / full / every box | Explore carousel "10! Every box is full."; Unit 6 "10 ones fill every box." | CFU, Explore, Practice, Test | *box* = ten-frame cell; *ten frame* is not said |
| Yes / No (do they make 10?) | CFU "Do 5 and 4 make 10?"; Practice "Do they make 10?" | CFU, Practice, Test | The plan's verify bucket |

## Unit 5: Fast Facts to 5

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| fast fact | Practice title "Fast fact" | Practice | |
| try to know it | Key Idea "Try to know it. Count if you need to." | Explore, Practice, Key Idea | Replaces the speed wording; no timer |
| same two / the two numbers are the same | Explore "Same two" mode and line "The two numbers are the same."; Practice names the numbers: "Are 0 and 1 the same?" | Explore, Practice, Test | Replaces *doubles*. The one name for this idea. The Test's "0 + 1. Are the two numbers the same?" shows only those two numbers |
| missing number | Explore "Missing number" mode, now up to 5 + 0 | Explore | Replaces *missing addend* |
| no dots / none / 0 | Dashed empty spot with an arrow; Show me draws a big 0: "There are no orange dots. That is 0." | Explore, Practice | A part that is 0 always has a spot to point at. Hints: "Are there any dots?", "None went away.", "You have 3. Do you need more?" |

## Unit 6: Teen Numbers

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| one ten | Explore carousel "Make": dots fill the first ten-frame to 10, "10 ones fill every box. That is one ten."; CFU "One ten and 4 ones." \`TeenNumbers.tsx\` | all | The only name for the ten |
| ones (= single dots) | Explore second frame in the ones color; CFU "16 is one ten and how many ones?" | all | Math sense of *ones*; MG1 builds on it. Hints before a try count on: "Start at 10. Count on to 16 on your fingers." (*count on* is from MK1) |
| teen number | Key Idea "A teen number is one ten and some ones." | Explore, Practice, Test, title | |
| the ten comes first | Explore line with the 1 and the ones colored; CFU Q4 | CFU, Explore, Practice, Test | Targets 41 for 14 |
| backwards | CFU "That is backwards. Write the ten first." | CFU | |

## Shell / all units

Same shell words as MK1 (see that list), from \`MK2_AdditionSubtractionAndTeenNumbersLab.tsx\`. Home "Add. Take away. Make 10. Meet teen numbers." Module Test "30 questions from all the units" and "← Back". A re-check opens with "Let's check." Controls: "Pick one", "Number", "Ones", "Take away", "Show me" / "Hide", the carousels' tabs and ▶️ Play / ⏹️ Stop (all six units; Unit 2 "More come / Some go / Who has more?", Unit 3 "8 / 4", Unit 5 "Add / Take away"), "Now you try." "Tap", never "Click". The standard code is no longer shown to students.

## Words this lab avoids on purpose

| Avoided | Used instead | Why |
|---|---|---|
| subtract, subtraction | take away, minus | Never taught with a picture; *take away* is the K word |
| equation | number sentence | Grade-K not-yet word |
| digit, tens digit, ones digit | one ten, ones, "What does the 1 show?" | Grade-K not-yet word |
| partner, partner for 10 | N and how many make 10? | Grade-K not-yet word; "6's" is spoken "6 s" |
| decompose, valid, pair | break apart, another way, two parts | Grade-K not-yet words |
| addend | missing number | Teacher word |
| doubles | the two numbers are the same | Simpler for K |
| difference, gap | extras | Grade-K not-yet word |
| symbol | plus, minus | Grade-K not-yet word |
| ten-group, bundled, loose, full ten | one ten, ones | One name for one idea |
| whole | all of them, start | Sounds like *hole* |
| ate | eats | Sounds like *eight* |
| split | break apart, make them the same | Never taught; *break apart* is this lab's word |
| each (in "each part") | one part | Grade-K not-yet word |
| true / false | Yes / No on one new example, or a typed answer | Not yet in K |
| total, combined, starting amount | in all, at the start | Everyday words |
| ones (as a pronoun) | dots | *ones* is a place-value word in Unit 6 |
| instantly, speed, exactly, actual, recall | try to know it, or dropped | Not K words; no timer in this lab |

## Findings

1. **"=" is still not explained in K.** It is read aloud as "equals" beside pictures from Unit 1. MG2 Unit 6 teaches "the same as". Not changed in round 1.
2. **"How many more" appears in the optional Unit 2 Challenge (user decision D1) and, since 2026-12-02, as the CFU Q4 follow-up step and the end of the Explore "Who has more?" picture** (Mr. Lee). It is not in Practice buckets or Tests, so a later lab can't assume it was mastered here; MG2 Unit 4 teaches compare stories.
3. **MK1's list still ends with the stray tag** noted in E1-47. It is out of scope for this lab's fixes.

## Explore animations (2026-12-01, Step 3)

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| Now you try. | Line between the carousel and the student's own controls (Units 1, 4, 6) | Explore | |
| Start at 4. / 4 … 5, 6 / In all | Unit 1 carousel "Put together" (4 + 2): the second group hops into the "In all" box, counted on | Explore | Counting on, as in the Check and Practice (Mr. Lee 2026-12-01) |
| Count the dots left: 1, 2 | Unit 1 carousel "Take away" (9 − 2): 2 dots fly into the Take away box, the dots left are counted; the Start box's tag turns to "Left" | Explore | Spoken "Count the dots left. 1." then just the new number |
| 5 dots. 5 and how many make 10? / Start at 5. Count on: 6, 7 … / 10! Every box is full. / 5 and 5 make 10. That is 5 more. | Unit 4 carousel (start 5, 9, 1): counters fly from the pile ("More", loose counters) into the empty boxes, counted on | Explore | The last thing said is the answer |
| Let's make 17. Count the ones. / 10 ones fill every box. That is one ten. | Unit 6 carousel (17, 11, 15): dots fill the first ten-frame, 1 … 10, "10!" | Explore | Two ten-frames, like the rest of the unit (no sticks in MK2; Mr. Lee 2026-12-01) |
| Start at 10. Count on: 11, 12 … | Unit 6 carousel: the ones fill the second frame | Explore | Same words as the CFU "Look here" and Practice Show me |
| One ten and 7 ones. 10 + 7 = 17. | Unit 6 carousel: "1" written in the ten's color, then the ones | Explore | |

`,ie='# Vocabulary — MK1 Counting & Cardinality\n\n- **Level:** MK1 · **Lab:** Counting & Cardinality (`CountingAndCardinalityLab`) · **Grade:** K (K–1 band) · **Standards:** K.CC.1–7\n- **Written:** 2026-11-18, read from the current code (lab not yet through the review workflow; see `_planning/reviews/LAB_STATUS.md`). Unit order: 1 Counting On and Counting Forward → 2 Writing and Matching Numerals → 3 How Many? → 4 Comparing Groups and Numerals.\n- **Assumes known from earlier labs:** none. This is the first lab. Known on arrival (grade-K.md): some number words by ear, *big / little*, *more* ("I want more").\n- **Fixer:** update this list whenever a fix adds, removes or renames a taught word.\n\nPaths below are relative to `src/pages/math-levels/MK1/CountingAndCardinalityLab/units/`. "CFU" = the KCheck questions at the top of each unit file; "Explore" = the `Explore` component; "Practice" = the generators; "Key Idea" / "Goal" = the `Unit` export.\n\n## Unit 1: Counting On and Counting Forward\n\n| Word or phrase | How it\'s taught | Where it\'s used | Notes |\n|---|---|---|---|\n| count / count on | CFU "40 comes before 49. Count on." `CountingOnAndForward.tsx:79`; "Start at 38. Count on 3 more." `:89`; Explore "Say the next number" button `:154` | CFU, Explore, Practice, Test | |\n| what comes after / next number / right after | CFU "What comes after 29?" `:46`; Practice "What number comes right after…?" `:217` | all | "after" = next in the count |\n| start at | Explore stepper "Start at" `:139`; CFU `:89` | CFU, Explore, Practice | |\n| count by ones / count by tens | CFU "Count by ONES… Now count by TENS." `:49`, `:56`; Explore "Count by" Ones/Tens `:128–136` | CFU, Explore, Practice, Test | |\n| ten / a new ten ("30 starts a new ten") | CFU `:46`, `:82`; Explore "You just started a brand new ten!" `:174` | CFU, Explore, Practice, Test | |\n| group(s) of ten | Explore readout "…group(s) of ten and N more" `:180`; Practice "How many groups of ten is N?" `:322` | Explore, Practice, Test | Picture: TenGroups frames |\n| dots | Practice/Explore pictures ("Count the dots") `:206` | Explore, Practice, Test | |\n| counter(s) | Practice "There are N counters, all bundled…" `:243` | Practice | Explore says "dots"; Unit 2 CFU names "counters" with a picture |\n| one less / count back | Practice "What number is one less than N? … Look at the dot with the X. Count back one." `:386–401` | Practice, Test `CountingOnAndForwardTest.tsx:133` | Not in CFU or Explore |\n| **Used before taught:** + and = signs | Practice show-me "${before} + 1 = ${n}" `:220`, `:228`, `:268`, `:278`, `:316`; Test `CountingOnAndForwardTest.tsx:28, :47, :67, :115` | Practice, Test | Signs are first taught in MK2 Unit 1 |\n| **Used before taught:** bundle(d) / bundles | Explore "every ten dots makes a new bundle" `:181`; Practice `:243`; Test hint "Count the bundles" `CountingOnAndForwardTest.tsx:172` | Explore, Practice, Test | Grade-1 "not yet" word (say "make a new ten") |\n| **Used before taught:** frame(s) | Practice hint "Each full frame is ten. Count the frames" `:323` | Practice | The picture is never named |\n| **Used before taught:** the 20s / the 30s (decade labels) | Practice "which ten did you just start?" choices "the 30s" `:361–372`; Key Idea `:440`; Test `CountingOnAndForwardTest.tsx:14, :89–91` | Practice, Test, Key Idea | "Decade / the 30s" is on the grade-1 not-yet list; voice garbles "30s" |\n| **Used before taught:** sequence | Test "Which sequence correctly counts forward four numbers…" `CountingOnAndForwardTest.tsx:194` | Test only | |\n| **Used before taught:** true / false | Test "True or false: every time you count from a number ending in 9…" `CountingOnAndForwardTest.tsx:150` | Test only | No true/false in K–1 |\n\n## Unit 2: Writing and Matching Numerals\n\n| Word or phrase | How it\'s taught | Where it\'s used | Notes |\n|---|---|---|---|\n| numeral | CFU "How many? Type the numeral." `WritingAndMatchingNumerals.tsx:42`; Explore "the numeral written for that count is…" `:157`; Key Idea `:413` | all | Grade-K lists *numeral* as "not yet"; see Findings |\n| counters | CFU "Yes! 5 counters. We write 5." `:48` | all | |\n| type / write (a number) | CFU "Type the numeral." `:42`; Practice "How many? Write it." `:302` | CFU, Practice, Test | "Write" means type on the pad |\n| tap | CFU "Count the dots. Tap the numeral." `:55` | all | |\n| look-alike / turn upside down | CFU swap lines "Not yet. Look at the shapes." / "Not yet. A 5 has a flat line on top." (anim review E3-25); twins\' "That is 1. A 7 has a line across the top." / "That is 5. A 5 has a flat line on top."; Explore notes "Upside down, 6 looks like 9." / "Upside down, 2 is not 5." / "Upside down, 1 is not 7." (E3-30); "Look-alikes." pair picker with each pair\'s tell always shown ("A 6 has its circle at the bottom. A 9 has its circle at the top." / "A 5 has a flat line on top." / "A 7 has a line across the top."), "Turn the 6 upside down" (anim review C2-03) | CFU, Explore, Test | |\n| backwards / the right way | Practice "Which one is written the right way? … The other one is backwards." `:382–396` | Practice, Test | Number strip picture `:204–206` |\n| number word ("seven") | Explore "The word for 7 is \'seven\'" `:157`; Practice "Write the numeral for the number word…" `:279`; matchWords `:242–262` | Explore, Practice, Test | Voiced on tap (`:261`) |\n| match | Practice "Match the words" `:242`; "Which numeral matches?" `:364` | Practice | |\n| fewer / one fewer | CFU "Now one FEWER. How many?" `:99`; "The one with the X goes away. Count the ones left." `:105` | CFU, Practice `:331` | First use of *fewer*; Unit 4 teaches it as a comparison |\n| one more | Practice "What numeral is one MORE than N? Look at the box with the question mark." `:289` | Practice, Test `:160` | |\n| left (= still there) | CFU "Count the ones left." `:105–106` | CFU, Practice | Only meaning in this lab |\n| Line / Grid / Scattered | Explore "Arrangement" picker `:139` | Explore | |\n| **Used before taught:** symbol | Explore "the numeral is the SYMBOL, not the word" `:157`; Key Idea `:413`; Test hint "Think of the symbol, not the word" `WritingAndMatchingNumeralsTest.tsx:25` | Explore, Key Idea, Test | Grade-K not-yet word |\n| **Used before taught:** teen numbers, digits | Test hint "Teen numbers are written as two digits." `WritingAndMatchingNumeralsTest.tsx:37` | Test only | *Teen* is taught in MK2 Unit 6; *digit* in no K lab |\n| **Used before taught:** true / false | Test `WritingAndMatchingNumeralsTest.tsx:141` | Test only | |\n\n## Unit 3: How Many? (Cardinality and Counting Objects)\n\n| Word or phrase | How it\'s taught | Where it\'s used | Notes |\n|---|---|---|---|\n| how many / how many in all | CFU "How many in all? … The last number you say tells how many." `HowManyCardinality.tsx:37–43` | all | |\n| the last number you say | CFU `:43`; Explore "That\'s 8 in all — the LAST number you said!" `:174` | all | |\n| in all | CFU `:37` | all | |\n| count again / moved ("We moved them!") | CFU "We moved them! How many now? … Moving them does not change how many." `:63–70` | CFU, Practice `:269` | |\n| added / took away (spoken in feedback) | CFU "Nobody added any or took any away." `:67–68` | CFU, Practice | Everyday sense only; taught as math in MK2 |\n| circle (counters in a ring) / go around | CFU "Count around the circle." `:77–84` | CFU, Explore, Practice, Test | Shape name *circle* is taught in MK4 |\n| one more / joins | CFU "One more joins. How many now?" `:104–110` | CFU, Practice, Test | K.CC.4c |\n| count out / give to your friend | Practice "Tap 6 counters to give to your friend." `:336`; "You counted out 6." `:339` | Practice, Test | Not in CFU |\n| row ("Count the top row first") | Practice hint `:311` | Practice | Taught as a picture word in Unit 4 |\n| total | Explore "counting correctly always gives the same total" `:189`; Key Idea `:367` | Explore, Key Idea, Test | Never said in CFU; "in all" is the taught phrase |\n| mixed up | Practice "How many? They are all mixed up." `:262` | Practice | |\n| **Used before taught:** arrangement | Explore picker label "Arrangement" `:151`; text `:189`; Key Idea `:367` | Explore, Key Idea | |\n| **Used before taught:** cardinality | Unit title "How Many? (Cardinality and Counting Objects)" `:361` | Title | Grade-K not-yet word |\n| **Used before taught:** double-count, exact same | Test hint `HowManyCardinalityTest.tsx:31`, `:90` | Test | |\n| **Used before taught:** true / false | Test `HowManyCardinalityTest.tsx:147` | Test only | |\n\n## Unit 4: Comparing Groups and Numerals\n\n| Word or phrase | How it\'s taught | Where it\'s used | Notes |\n|---|---|---|---|\n| more | CFU "Which group has MORE?" with the same-count trap `ComparingGroupsAndNumerals.tsx:123–130` | all | Bold MORE (groupWords.tsx) |\n| fewer | CFU "Which group has FEWER?" show-it "Look. Group B runs out first." (rows lined up; anim review C1-14, E2-22); Look here "The short row has fewer." | all | |\n| the same | CFU choice "The same" `:127`; "Both have 6." `:130` | all | |\n| Group A / Group B | CFU `:137`, TwoGroups diagram `TwoGroups.tsx:68` | all | Colored --qa / --qb |\n| Grid group / Scattered group, spread out, lined up | CFU `:124–130` | CFU, Practice, Test | |\n| runs out first | CFU show-it "Group B runs out first."; Practice line-up "Look at the two rows." (anim review E2-20; "cross out" no longer used in Unit 4) | CFU, Practice | |\n| bigger / smaller (numbers) | CFU "Which number is bigger? … Later is bigger." `:164–175`; Practice "Which number is BIGGER/SMALLER?" `:489` | CFU, Practice, Test | The comparison word for numbers |\n| later / comes before / comes after (when you count) | CFU `:174`; Practice `:365–366` | CFU, Practice | |\n| count on | CFU "Count on: 9, 10. 10 is more." `:211` | CFU | From Unit 1 |\n| close ("They are close, so we count.") | CFU `:215` | CFU, Practice, Test | |\n| more than / fewer / the same | Explore "Group A has more." / "They are the same." (anim review E2-18); sign spoken "is more than" / "is less than" / "is the same as" | Explore, Key Idea | |\n| compare | Practice "Count and compare" `:344`; "Compare the numbers" `:465` | Practice, Test, title | Not in CFU |\n| Group A / Group B / line them up / short row / long row | Practice and Test line-up picture name the groups Group A / Group B (anim review C1-10); Look here "The short row has fewer." / "The long row has more." (E2-16) | Practice, Test, CFU | |\n| dotted circles (the extras) | Practice "Find the dotted circles."; hint "Start at the first dotted circle." (anim review C3-07) | Practice, Test | |\n| less | (removed: the CFU says "Find the group with fewer."; anim review E1-09) | — | |\n| extras / count the dotted circles | Practice and Test "Count the dotted circles. How many?" wrap-up "Group A has 2 extras." (Mr. Lee 2026-12-02, anim review E2-14: K wording of "how many more"; no "than", no − / =) | Practice, Test | was "How many MORE does … have than …?" (1st grade) |\n| **Used before taught:** − and = signs | Gone from Unit 4 (anim review E2-14, 2026-12-02); Unit 1 Practice still shows + (see row 23) | — | Counting lab: builder rule "words, not equations" |\n| **Used before taught:** difference, clearly | Practice wrap-up "a difference of 4" `:415` | Practice | Grade-K not-yet word |\n| **Used before taught:** amount, equal amounts, stands in for | Explore `:263`; Key Idea `:518–519`; Test `ComparingGroupsAndNumeralsTest.tsx:245` | Explore, Key Idea, Test | |\n| **Used before taught:** true / false | Test `ComparingGroupsAndNumeralsTest.tsx:244` | Test only | |\n\n## Shell / all units\n\n| Word or phrase | Where | Notes |\n|---|---|---|\n| Explore / Practice / Test (tabs) | `MK1_CountingAndCardinalityLab.tsx:275–282` | "Read the tab names" button voices them |\n| Check for Understanding | each unit\'s Explore button | Long phrase; KCheck header says "Show what you know!" (`shared/components/KCheck.tsx:353`) |\n| Check / Enter / Erase / Done | KCheck + NumberPad (`shared/components/NumberPad.tsx:34–49`) | |\n| Not yet / Yes! / Watch and listen | every CFU | Fixed feedback words |\n| Show hint / Show me / Show answer / Look here | `shared/engine/StepProblem.tsx:530–650` | |\n| mastery stars / star | shell `:45`, `:113`, `:321` | |\n| Mixed / Problem type / Try one like it / New problem / Next problem | shell `:309–321` | "Only Mixed problems count." |\n| mastered / Take the test / Go to the next unit | shell `:343–356` | |\n| Module Test / cumulative questions / Best test score / out of | shell `:119–137`, `:462–463` | "cumulative" is not a K word |\n| Units / Your path / Reset progress / Completed | shell `:95`, `:417–454` | |\n| Start exploring / Continue | shell `:87` | |\n| Standard (K.CC.4a-c…) | shell `:262` | Teacher text shown on screen |\n| Counting & Cardinality (lab name), "1, 2, 3... how many?" | shell `:84`, `:419` | *Cardinality* again |\n| Retake test / Question N of 10 / Finish test | `shared/engine/UnitTest.tsx:175–215` | |\n\n## Words this lab avoids on purpose\n\nNo review folder exists for MK1, so no deliberate word choices are recorded. One choice is visible in code: comparison words are *more / fewer / the same* and *bigger / smaller* for numbers, not *greater than / less than* (grade-K.md: "save greater for later"), and the bold MORE / FEWER coloring in `groupWords.tsx:18`.\n\n## Findings\n\n1. **Signs before they are taught.** + − = appear in Unit 1 and Unit 4 Practice show-me lines and Tests (`CountingOnAndForward.tsx:220, :228, :268, :278, :316`; `ComparingGroupsAndNumerals.tsx:330`; Tests listed above). MK2 Unit 1 is the first place + − = are taught, and the builder rule says counting labs use words, not equations. **Fix:** say it in words: "One more than 29 is 30." / "Count the dotted circles: 1, 2, 3. That is 3 more."\n2. **Later-grade words.** *bundle* (`CountingOnAndForward.tsx:181, :243`, Test `:172`) and *the 20s / the 30s* (`:361–372`, Key Idea `:440`, Test `:14, :89–91`) are on the grade-1 not-yet list (MG1 replaced them). *symbol* (`WritingAndMatchingNumerals.tsx:157, :413`, Test `:25`), *cardinality* (title `HowManyCardinality.tsx:361`, lab name), *difference* (`ComparingGroupsAndNumerals.tsx:415`), *digits* (Test `WritingAndMatchingNumeralsTest.tsx:37`) are grade-K not-yet words. **Fix:** "a new ten", "Which ten did you start? 30, 40…", drop *symbol*, title "How Many?", "4 more", drop the teen/digits hint.\n3. **"Numeral" is the unit\'s own word but grade-K.md lists it as not yet.** It is in the Unit 2 title, CFU prompts ("Type the numeral." `WritingAndMatchingNumerals.tsx:42, :55, :83`) and the Unit 4 title. **Fix (decide):** either add *numeral* to grade-K "New in K (teach with a picture)" since K.CC.3 needs it and the Explore pairs it with dots and the word, or say "number" in student text ("Type the number.").\n4. **Teen numbers and digits in a Test hint.** "Teen numbers are written as two digits." (`WritingAndMatchingNumeralsTest.tsx:37`). *Teen* is first taught in MK2 Unit 6; *digit* in no K lab. **Fix:** "Write a 1. Then write the ones." or "Count the dots. Type the number."\n5. **(Resolved 2026-12-02, anim review E2-14: worded as "Count the dotted circles. How many?")** "How many more" compare questions in a K lab. `ComparingGroupsAndNumerals.tsx:326, :408`, Test `:105`. Compare-difference problems are 1st grade (grade-K.md). The dotted-circle picture makes it countable, but the wording is the 1.OA compare form. **Fix:** "Count the dotted circles." as the prompt, or keep as a picture-only step and drop the "− =" show-me.\n6. **True/false questions in every unit Test** (`CountingOnAndForwardTest.tsx:150`, `WritingAndMatchingNumeralsTest.tsx:141`, `HowManyCardinalityTest.tsx:147`, `ComparingGroupsAndNumeralsTest.tsx:244`). K–1 rule: no true/false. **Fix:** ask about one new example with a picture (as MG2 did).\n7. **Same idea, more than one word.** *one less* (Unit 1 `CountingOnAndForward.tsx:394`) and *one fewer* (Unit 2 `WritingAndMatchingNumerals.tsx:99`) for the same step; *fewer* and *less* in one CFU question (`ComparingGroupsAndNumerals.tsx:150–157`); *group of ten / bundle / frame / ten* for one ten (`CountingOnAndForward.tsx:180, :181, :323, :46`); *in all / total* for how many. **Fix:** pick *fewer* for groups (K word), *one less* only in number-line counting back; pick *a ten / group of ten* and drop *bundle* and *frame*.\n8. **Words used only in Tests or untaught labels:** *sequence* (`CountingOnAndForwardTest.tsx:194`), *arrangement* (Explore picker `HowManyCardinality.tsx:151`), *double-count* (`HowManyCardinalityTest.tsx:31`), *cumulative* (shell `:120`). **Fix:** "Which one counts the right way?", label "Look", "count one twice", "questions from all units" (MG2/MG1 shell wording).\n9. **Shape word before MK4.** *circle* (counters in a ring, `HowManyCardinality.tsx:77, :281`) is used as a layout before MK4 teaches circle; the picture carries it, so this is low risk.\n\n## Explore moving pictures (2026-12-02, Mr. Lee\'s approved mockup)\n\nSpoken step captions (counts say only the newest number). Files: `../diagrams/MovingPictures.tsx`, carousels in each unit\'s `WatchCarousel`.\n\n| Word or phrase | How it\'s taught | Where it\'s used | Notes |\n|---|---|---|---|\n| Start at 6. Count on. / Every box is full. | U1 Watch "Start at 6" / "Start at 3": orange dots fill the ten-frame, "7." … "10.", "10! Every box is full." | Explore | *box* = ten-frame box; no new math word |\n| Count them. / Write 7. / Write 1 for the ten. Then 4. | U2 Watch "7" and "14": count in rows of 5, the numeral writes itself, then its word ("7. Seven.", "14. Fourteen.") | Explore | *write* (the numeral); teen: "1" blue = the ten, "4" orange = the ones |\n| … in all. / Move them. / Still 4. | U3 Watch "4" (side by side with "One more", 2026-12-02): count in a line, "4 in all.", slide to a circle and scatter, "Still 4." | Explore | *still* = the same number |\n| Line them up. / Look at the extras. / Count the extras. / Group A has more. / 7 is more than 5. | U4 Watch "7 and 5", "3 and 6", "5 and 5": scattered groups line up, pair off, extras ringed and counted; then "7 > 5" | Explore | *extras* new here (picture shows them ringed); > on screen, spoken "is more than" (caption + label) |\n| Start at 57. Count on. / 60! A new ten. | U1 Watch "Start at 57" (anim review C1-02): 58, 59, the frame fills and blinks at 60, then 61 | Explore | Look here for "after 29" / "after 49" |\n| Start at 60. Count by tens. / 70. 80. 90. 100. | U1 Watch "Count by tens": one whole frame fills per step | Explore | Look here for "count by TENS" |\n| Count again. / Stop where you started. | U3 Watch "9": after the move, count once around the circle from a ringed counter (review C1-08) | Explore | the Check\'s circle words |\n| The last number tells how many. | U3 Watch key line (review E1-02) | Explore | same as the CFU / Practice line |\n| No extras. / They are the same. / Group A has FEWER. | U4 Watch "5 and 5", "3 and 6" (review C1-09; "partner" replaced, E2-15) | Explore | *fewer* as in the Check |\n| Just the numbers. / 5 is more than 3. Like 5 dots and 3 dots. (1 dot when 1) / Pick a new look. Still 5 and 3. | U4 try-it: the sign is spoken and labeled "is more than" / "is less than" / "is the same as" (data-tts-say + aria-label; E2-17) | Explore | |\n| Group A / Group B | U4 Practice and Test line-up picture (were "Top row" / "Bottom row"; review C1-10) | Practice, Test | one name per group across the unit |\n| We write 7. We say seven. / Tap − for one fewer. Count again. | U2 try-it (review E1-08; "Look here" for one fewer) | Explore | replaces "numeral", "SYMBOL" |\n| 23. That is 2 tens and 3 more. / A new ten! (only when the count crosses a ten; anim review E3-28) | U1 try-it (review E1-08; 59 → 60, not the Check\'s 29 → 30, E2-13); "Start at {start}. Tap Say the next number." before the first tap, any mode (E2-23, E3-28); 59 → 60 lives in Watch "Start at 57" | Explore | replaces "bundle" |\n| Pick a new way: Line, Grid, Circle. Count again. Still the same number! | U3 try-it (review E1-08) | Explore | replaces "arrangement", "total" |\n| One goes away. Count again. 3 are left. / One more joins. Start at 3. Count on. 4. 4 in all. One more is the next number. (anim review C3-04, E3-27, E3-31) | U2 Watch "One fewer" (4 → 3), U3 Watch "One more" (3 → 4) (anim review C2-04) | Explore | moving examples for the one fewer / one more pointers |\n| the take-away button | U2 try-it: "Tap − for one fewer." spoken "Tap the take-away button…" (E2-19) | Explore | *minus* not taught in MK1 |\n',he=`# Vocabulary — MK3 Measuring & Classifying

- **Level:** MK3 · **Lab:** Measuring & Classifying (\`MeasurementAndClassifyingLab\`; LAB_STATUS shows "Measurement & Classifying") · **Grade:** K (K–1 band) · **Standards:** K.MD.1–3
- **Updated:** 2026-11-21, after the round 3 fixes. Unit order: 1 Long and Heavy → 2 Which Is Longer? Which Is Heavier? → 3 Sort and Count. (Unit ids and file names keep their original names.)
- **Assumes known from earlier labs:** see \`_planning/Grade-K/CountingAndCardinalityLab/vocabulary.md\` (count, how many, more, fewer, the same, Group, row, line them up, extras). \`LAB_NEEDS\` lists only MK1 for this lab, so + − = and "take away" are not assumed and are not used here.
- **Fixer:** update this list whenever a fix adds, removes or renames a taught word.

Paths below are relative to \`src/pages/math-levels/MK3/MeasurementAndClassifyingLab/units/\`.

## Unit 1: Long and Heavy

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| long / short | Explore: an object above a row of blocks, "Many blocks? It is long. Few blocks? It is short." \`DescribingHowObjectsAreMeasured.tsx\` | all | Read from the picture, against a fixed block (D1). Word lines: "Long tells how long." "Short is a few blocks." |
| rod | Explore word buttons: "This is a rod." before each length word's line | Practice word bucket, U1 Test, Unit 2 | Added to Unit 1 in round 2 (E2-45) |
| tall | Explore word button with a standing rod: "This is a rod. Tall is long, standing up." | Explore, Practice word bucket, Test Q9 | One meaning only (D2) |
| heavy / light | Explore scale: "The heavy side goes down. The light side goes up." | all | Word lines: "Heavy tells how heavy." "Light goes up on the scale." |
| heavier | CFU Q2 and Explore scale pairs | CFU, Practice weight bucket, Test | Pairs go both ways (C2-41) |
| scale / goes down / goes up / went down / went up | Explore: "This is a scale. The heavy side goes down. The light side goes up." | all | The only words for the scale (E1-27, E2-46) |
| flat (scale) / the same | Explore "The scale is flat. They are the same." | Explore, CFU Q3 | |
| block / blocks / under | The white block in its own small box, and the row under each object: "How many blocks are under the train?" | all | A plain square; not a ruler or a standard unit. The white block is never counted (C2-39) |
| big does not mean heavy | Explore scale pairs (teddy bear and hammer, kite and hammer), plus a big one that is heavy (elephant and mouse) | Explore, Key Idea, CFU Q2, Practice, Test Q6 | |
| object names (train, crocodile, log, snake, scarf, string, rock, brick, hammer, feather, leaf, butterfly) | Picture plus name | all | D1 list |
| teddy bear, kite, balloon, elephant, mouse | Pictures in the big-and-small pairs | Explore, CFU, Practice, Test | Not in the describing pool |

## Unit 2: Which Is Longer? Which Is Heavier?

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| Rod A / Rod B, made of blocks | Explore "This is a rod. It is made of blocks." \`ComparingTwoObjectsDirectly.tsx\` | all | "rod" is first taught in Unit 1. Each name in its rod's color |
| longer / shorter | Explore "Rod B goes past. Rod B is longer." | all | |
| goes past / goes farther | Explore rods | Explore, CFU, Practice | |
| same start / different start / start in different places | Explore start picker | all | |
| slide together / line them up | Explore "Slide together" button | Explore, CFU, hints | The main method (D5) |
| extra blocks / extra block | Explore: "The rings show the extra blocks: 1, 2." / "The ring shows the extra block: 1." | CFU, Practice, Test | Counted, never subtracted (D3) |
| Blue side / Orange side | Colored scale pans, steppers and buttons | all | Replaces left and right (E1-23) |
| heavier / lighter | Explore scale, Practice, Test | all | |

## Unit 3: Sort and Count

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| sort / sort by color / sort by shape | Explore sort board, "We sort by color." \`ClassifyingAndCountingByCategory.tsx\` | all | Items have both a color and a shape |
| group | Explore bins | all | |
| this one | Ring and arrow on the item | CFU, Practice, Test | Never "circled" or "item" |
| color names (Red, Green, Yellow) | Bin names and colored buttons | all | Match the picture |
| Circles / Squares / Triangles | A shape picture beside each bin name, button and mixed-set "How many" prompt | all | MK4 teaches the names; the picture carries them here (C1-36) |
| match them up / extras | Explore compare picture | CFU, Practice, Test | No "how many more" and no subtraction |
| fewer | Explore compare picture: "Yellow has fewer." | CFU, Practice | From MK1 |
| fewest / most | Explore three-group picture: "The circles have the fewest. The squares have the most." | Practice, Test Q10 | Taught before the Test uses it (E1-37) |
| sort the same way | Key Idea: "Keep sorting the same way." | Key Idea, Practice wrap-up, Test results | Replaces "rule" in student text (E2-54) |

## Explore moving pictures (2026-12-02, approved mockup)

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| goes down / goes up; heavier / lighter | Unit 1 Watch: "A brick and some blocks." "Put them on." "The brick goes down." "The brick is heavier." / feather: "goes up", "is lighter" | Explore (spoken captions) | the beam tips slowly as the word is said |
| Slide them together. / Look at the extras. / Count the extras: 1, 2 / This rod goes past. It is longer. (line under it: Slide the rods together. Count the extras. The longer rod goes past.) | Unit 2 Watch: Rod B starts later and sticks out; the rods slide together, extras ringed and counted, the longer rod ringed (no rod name in the last caption) | Explore | rods stay one unbroken row (no gap after 5) |
| 3 blue blocks. 3 orange blocks. / Add 1 orange block. / Add 1 more. / This side goes down. It is heavier. | Unit 2 Watch: blocks added one at a time, the scale tips more each time | Explore | |
| Watch me sort. We sort by color / shape. / Count the red ones: 1 … / Red has more. | Unit 3 Watch: each thing flies into its group ("Red." "Yellow." / "Circle." "Triangle."), each group counted, then which has more | Explore | groups in rows of 5 |
| Now you try. | heading over the student's own controls, every unit | Explore | |
| (shown) Count the blocks. Spoken: 1. 2. … 6. 6 blocks. It is long. / … 4. The hammer is as heavy as 4 blocks. (Look-here lines say "Count the blocks." first: "Look here. Count the blocks." / "Look here. See the flat scale. Count the blocks.") | Unit 1 Look here (count the blocks, flat scale): the blocks count along one a second when Look here opens (2026-12-02, Mr. Lee); "Count the blocks." is shown, not spoken (the Look here line says it); each number is spoken, the last too, then the line (round 2, C2-18) | Explore | |

## Shell / all units

Lab name "Measuring & Classifying" stays as the title. Home: "Find the longer one. Find the heavier one. Sort and count." "Solve each kind 2 times. Fill your stars." Tabs: Explore, Practice, Test. Practice: "Do the check first. Then you can practice." "Only **Mixed** problems give you stars." Mastery: "You finished this part. Now take the test." / "You finished this part. You passed the test." The visible "Standard K.MD.x" line stays (user decision D9).

## Words this lab avoids on purpose

| Avoided | Used instead | Why |
|---|---|---|
| attribute, measurable, category, classifying (in student sentences) | how long, how heavy, group, sort | Not-yet words at K |
| left, right | Blue side, Orange side | Untaught, and "left" also means "still there" |
| circled, item | this one, with a ring and an arrow | "Circled" sounds like "circle" |
| balance, pan, tips, sinks | scale, goes down, goes up | One word per idea |
| how many more, how many longer, subtract, − and = | How many extra? Count the ringed extras | Compare problems are not yet K (D3) |
| left over, left to sort | Sort 3 more. Count the extras. | Same reason as left |
| true or false, opposite, describes | A new picture example | Not yet at K |
| actually, even though, no matter | Short separate sentences | Too hard by ear |
| click | tap | Students are on iPads |
| rule | sort the same way | No picture, and at home it means "what you are allowed to do" (E2-54) |
| smallest, biggest (for groups) | fewest, most | One word per idea (E2-53) |
| runs out | stops first | Phrasal verb (E2-59) |

## Findings

1. **Shape names come before MK4.** Unit 3 uses them with a shape picture on every label and button. Not a hard lock (labs at one level aren't ordered).
2. **"Rule" is gone from student text** (round 2, E2-54). Internal code names keep it.
`,le=`# Vocabulary — MK4 Shapes Lab

- **Level:** MK4 · **Lab:** Shapes Lab (\`ShapesLab\`) · **Grade:** K (K–1 band) · **Standards:** K.G.1–6
- **Written:** 2026-11-18; **updated 2026-11-25** after review round 1 fixes (\`_planning/reviews/MK4_ShapesLab/round-1-fixes.md\`) and round 2 fixes (\`round-2-fixes.md\`: *strip*, *closed*, *end of the can*, *extra*), and round 3 fixes (\`round-3-fixes.md\`: *trace (the end)*, *missing (stick)* for the cube, *pick it up* everywhere, "Look at the rows"). Unit order: 1 Name It. Where Is It? → 2 Flat or Solid? → 3 Sides and Corners → 4 Build Shapes.
- **Assumes known from earlier labs:** see \`_planning/Grade-K/CountingAndCardinalityLab/vocabulary.md\` (MK1 is the only lab in \`LAB_NEEDS\` for MK4): count, how many, more, the same, tap.
- **Fixer:** update this list whenever a fix adds, removes or renames a taught word.

Paths below are relative to \`src/pages/math-levels/MK4/ShapesLab/units/\`. Line numbers are approximate (files are auto-formatted).

## Unit 1: Name It. Where Is It?

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| shape | CFU Q1 "This square got turned. Is it a square, or a new shape?" \`NamingShapesAndPositions.tsx\` (CFU) | all | |
| square, triangle, rectangle, circle, hexagon | Explore shape picker + "It is a {shape}." line (after a turn or a size change: "It is still a {shape}!"); CFU rows (Q2 triangles, Q3 squares); Explore "Square or rectangle?" pair | all | hexagon: picker + Practice/Test; CFU twin uses triangle |
| turn / turned | Explore "Turn it" button + "Pick a shape. Turn it. Make it big or small."; CFU Q1 "Watch it turn back." | all | the one word for rotating (E1-18); *flip/rotate/tilt/resize* removed |
| big / small (size picker Small / Middle / Big) | Explore size picker; CFU Q2 row | Explore, CFU, Practice ("It got bigger / smaller.") | |
| diamond (a name people use) | Explore, turned square: "Some people call it a diamond. It is still a square." | Practice/Test wrong choice "Diamond" | E1-20 |
| side, corner | Explore "Sides are straight. Corners are where sides meet." with a tap-to-number square: "A square has 4 sides." / "It has 4 corners." | U1 Practice ("How many corners does it have?"), hints; all later units | user decision 2026-11-25 (taught in Unit 1; Unit 3 deepens) |
| clock, cookie, door, book, pizza slice, window | Practice/Test pictures, named in the prompt ("What shape is the clock?") | Practice bucket realObject2D, Test, Module Test | K.G.1 real objects (C1-15) |
| above, below, beside, in front of, behind | Explore "Tap a word. See where the ball goes." + scene; CFU Q4 (in front of / behind twin), Q5 (below / beside twin) | all | |
| next to | Explore beside scene: "Beside means next to." | Explore | same picture as beside |
| ball, box | CFU and Explore pictures | U1 | *box* = an orange box in the scene |
| hidden / hides | Explore "The ball hides part of the box." / "The box hides part of the ball."; CFU feedback "Something is hidden. Look again." | CFU, Practice hints | |
| up / down, on top, under | Practice hint "Look: is the ball up or down?"; CFU "Above means on top." | CFU, Practice | |

## Unit 2: Flat or Solid?

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| flat / solid | Explore pair: flat shape on paper "It is like a drawing."; solid beside a real thing "You can pick it up."; Key Idea | all | |
| Flat (2D) / Solid (3D) | Explore labels, Practice/Test buttons and prompt "Is it flat (2D) or solid (3D)?" | Practice, Test | kept by user decision (E1-22); voice says "Flat 2D" |
| drawing, pick it up | Explore, CFU Q1/Q4 | all | |
| sphere, cube, cone, cylinder | Explore solid picker + real thing beside it; CFU Q1, Q5 | all | |
| ball, block, can, party hat | Explore pair (real thing beside the solid); Practice/Test realObject3D | U2 | |
| point on top, two round ends, round all over, like a block | Explore clue line; Practice hints/Show me (\`SOLID_CLUE\`) | U2 | never *side* or *face* for a solid (E1-24) |
| front (of the cube) | Explore "Look at the front of the cube. It is a square." (cube with ringed front) | Practice step, Test | replaces "face/trace" (E1-21) |
| end (of the can) | Explore "Look at the end of the can. Trace the end. You get a circle." (can with its end ringed, an arrow, and the end traced on paper as a true circle) | Practice step (cylinder, circle pair; the traced circle shows in its Show me), Test | round 2 (C2-09): the twin of "front", so the answer is not always Square |
| trace (the end) | Explore, same line: the picture shows the traced circle beside the can | Practice Show me picture only | round 3 (C3-03): the 3D can draws its end as an oval, so the traced circle shows it is a circle. Only "trace the end" is used; *trace* as a word for a cube's face stays avoided |
| name ("What is its name?") | everyday word | Practice classify steps (flat and solid names mixed on the buttons) | round 2 (C2-03) |
| line drawing ("A block of just lines is still solid.") | Explore mixed row | Explore, Practice/Test pictures | C1-23 |

## Unit 3: Sides and Corners

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| side (a straight part of a flat shape), corner (where two sides meet) | Explore "Tap each side. Then tap each corner." (numbers as tapped); Key Idea | all | first taught in Unit 1 |
| no corners / 0 (circle) | Explore circle: a dot runs round it, "Look for a corner."; CFU Q3 | Practice, Test | |
| all the sides the same | Explore "Are all the sides the same? Line them up." (sides laid out as sticks) | Practice, Test | *equal* not used |
| more, the same ("Which has more sides? Or are they the same?") | Explore compare + "The {shape} has more sides." | Practice, Test | |
| extra (ones) | Explore "Line up the sides. See the extra ones." (rows with the extras ringed; each row starts with a small copy of its shape) | Practice step 2 "Look at the rows. How many extra?" (rows shown, sticks drawn apart so each can be counted); circle hint "The circle has none. Count the other row." | round 2 (E2-02): *how many more does X have* (a compare question) and *stick out* removed; round 3 (C3-01, E3-04): "Line them up" over rows already lined up replaced by "Look at the rows" |

## Unit 4: Build Shapes

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| stick(s) (one stick = one side) | Explore "Tap two clay balls. A stick joins them. Each stick is one side."; CFU Q1 | all | kept by user decision (E1-36); MG1 uses *stick* = 1 ten |
| clay ball(s) | Explore "Each clay ball is a corner."; CFU Q4, Q5 | all | the one name (E1-34); *clay corners* removed |
| build | Explore, Practice "Build a square." | all | |
| closed / Is it closed? / gap / extra stick | Explore "Closed means no gap." under the stick builder, builder check and feedback ("Not yet. There is a gap." / "There is an extra stick."); "The pieces must touch. With a gap, it is not one shape." | Practice ("Build a square. Close it all the way around."; "Look for an extra stick."), Test | round 2 (E2-03, E2-06): *closed* taught; *poking out* removed. Flat builds only: the cube uses *missing a stick* (next row) |
| missing (a stick), every stick (cube) | Cube builder wrong try "Not yet. A stick is missing." (Explore and Practice); Practice "Build a cube like this one." (cube model beside it) | Test "Which cube has every stick?"; CFU/Practice "Two are missing a stick." | round 3 (E3-02): "close it all the way around" doesn't fit a cube frame |
| piece(s), Turn, spot | Explore compose "Tap a piece. Then tap a spot." + "Tap Turn to turn it."; builder "It does not fit. Tap Turn." | Practice, Test | one action per line (E2-07) |
| join, make a big shape | CFU Q2 "Two triangles join."; Explore | all | *compose* removed |
| strip, 1 square, 2‑square piece, full, a new way, same pieces / different pieces | Explore "Fill the strip. Then fill it a new way." ("Full! Same pieces. Start over. Try different pieces."); CFU Q6 "How many strips are full?" | Practice ("It is full! Same pieces. Try different pieces."), Test "Look at both strips. Are both full?" | *domino, unit, mix, combination, exactly* removed (E1-33) |
| cube (built from sticks and clay balls) | Explore cube builder, with a cube to copy beside it | Practice, Test | *frame, wireframe, edge* removed |

## Shell / all units

Home: "Squares, circles, and cubes!" / "Name shapes. Flat or solid? Count sides. Build shapes." / "Solve each kind 2 times. Fill your stars." Unit lines: "Do the check first. Then you can practice." / "Only Mixed problems give you stars." / "You finished this part. Now take the test." / "Tap again to clear all stars". Practice titles are 1–3 word labels ("Shapes", "Things", "Ball and box", "Two shapes", "Solids", "Sides", "Corners", "Build with sticks", "Cube", "Make a big shape", "Many ways").

## Words this lab avoids on purpose

| Avoided | Used instead | Why |
|---|---|---|
| rotate, flip, tilt, resize | turn; big / small | one word per move; *flip* is a different move (E1-18) |
| vertex | corner | K word |
| face, edge (of a cube), depth, shading, highlight; *trace* for a face | front; like a drawing / you can pick it up ("trace the end" of the can is used, round 3, C3-03) | C1-23, E1-21, E1-24 |
| hold it | pick it up | one word for one idea (E3-07) |
| close it all the way around (cube) | Build a cube like this one. / A stick is missing. | a cube frame has no one "around" (E3-02) |
| compose, domino, unit, wireframe, frame, mix, combination, exactly, panel, tray, outline, target | join, make a big shape, 2‑square piece, fill it up, a new way | E1-33 |
| point of view, swap | "The ball is above the box. Where is the box?" | E1-15 (user: keep the item, reworded) |
| left / right | "Beside" alternates sides; colors and pictures | grade-K "Watch for" |
| true / false | one new picture example per idea | grade-K grammar |
| click | tap | iPad |
| Picture A / Picture B | the child taps the picture (spoken "the first picture") | C1-12 |
| straws | sticks | user decision (E1-36) |
| stick out, poking out | extra (stick) | *stick* is the building piece's name (E2-06) |
| how many more does X have? | Look at the rows. How many extra? | compare questions are "not yet" in K (E2-02); "Line them up" over rows already lined up removed (E3-04) |

## Findings

1. **"Stick" means a side here and one ten in MG1.** Kept by user decision (E1-36, 2026-11-25).
2. **"Box"** is an orange box in the Unit 1 scenes, next to MK2/MG2's ten-frame "boxes". Picture-supported, low risk.
3. **"Flat (2D)" / "Solid (3D)"** stay on buttons and prompts (user decision); the voice reads "Flat 2D". "2D/3D" is not taught as a word beyond the labels.
4. **"Diamond"** is used only as a name some people give a turned square (Explore line), and as a wrong choice.

## Explore moving pictures (2026-12-02, Mr. Lee's approved mockup)

| Phrase (spoken) | Where | Notes |
|---|---|---|
| "Triangles." "Turn one. Slide it in." "Turn the other one. Slide it in." "The triangles join." "Count the outside sides: 1 … 4" "2 triangles make a rectangle." | U4 Watch, left | not Q2's square; the outside count is how Q2's help tells the new shape (anim C1-11); *join* is the unit's one word (E1-08) |
| "Small squares." "Count the small squares: 1 … 4" "The small squares join." "4 small squares make a big square." | U4 Watch, right | the count is found, not said first (C1-10, E1-06); not Q3's 3 |
| "Count the sides." "1." "2." … "6 sides." "Count the corners." "1." … "6 corners." | U3 Watch, left (hexagon) | the first count step says only "1." (E1-09); not Q1's square / Q2's triangle |
| "Watch the dot go around." "Is there a corner?" "The circle is round all the way." | U3 Watch, right (circle) | the dot glides, no stops (C1-07); names the circle, not "it" (E1-10); never says how many corners (Q3) |
| "A rectangle." "Turn it." "Still a rectangle." "Make it big." "Make it small." | U1 Watch, left | tilted 45° (C1-04); not Q1's square or its twin's triangle |
| "The ball is above / below / beside the box." "The ball is in front of the box. The ball hides part of the box." "The ball is behind the box. The box hides part of the ball." "Where is the ball now? You say it." | U1 Watch, right | the last line names no position (E1-12, E1-13) |
| "A cube. It is solid." "Look at the front." "Lift it off." "The front is a square." "The square is flat, like a drawing." | U2 Watch, left | *front*, not *face* (Mr. Lee 2026-12-02, E1-01); says *solid* and *flat* (E1-03) |
| "A can. It is solid." "Press it on the paper." "Lift it up." "A circle!" "The circle is flat, like a drawing." | U2 Watch, right | the mark is shown face-on, a true circle (C1-01) |
| *slide (in)*, *turn*, *lift (off / up)*, *press*, *paper*, *dot*, *join*, *outside* | U1–U4 Watch | words the moving pictures use; each said with its motion (E1-14) |
`,de=Object.assign({"../math-levels/_planning/Grade-1/AdditionAndSubtractionWithin20Lab/vocabulary.md":R,"../math-levels/_planning/Grade-1/MeasurementTimeAndDataLab/vocabulary.md":I,"../math-levels/_planning/Grade-1/PlaceValueTo120Lab/vocabulary.md":K,"../math-levels/_planning/Grade-1/ShapesAndFractionsIntroLab/vocabulary.md":D,"../math-levels/_planning/Grade-2/EvenOddAndArraysLab/vocabulary.md":Q,"../math-levels/_planning/Grade-2/ExtendingAdditionAndSubtractionLab/vocabulary.md":B,"../math-levels/_planning/Grade-2/MeasurementMoneyAndDataLab/vocabulary.md":O,"../math-levels/_planning/Grade-2/PlaceValueTo1000Lab/vocabulary.md":_,"../math-levels/_planning/Grade-2/ShapesAndEqualSharesLab/vocabulary.md":j,"../math-levels/_planning/Grade-3/AreaAndPerimeterLab/vocabulary.md":Y,"../math-levels/_planning/Grade-3/DivisionAndWordProblemsLab/vocabulary.md":V,"../math-levels/_planning/Grade-3/FractionsFoundationsLab/vocabulary.md":z,"../math-levels/_planning/Grade-3/MultiplicationFoundationsLab/vocabulary.md":$,"../math-levels/_planning/Grade-3/MultiplyByOneDigitLab/vocabulary.md":J,"../math-levels/_planning/Grade-3/PlaceValueAndFluencyTo1000Lab/vocabulary.md":X,"../math-levels/_planning/Grade-3/QuadrilateralsAndPartitioningLab/vocabulary.md":Z,"../math-levels/_planning/Grade-3/TimeMeasurementAndDataLab/vocabulary.md":ee,"../math-levels/_planning/Grade-4/AnglesAndProtractorLab/vocabulary.md":te,"../math-levels/_planning/Grade-4/FactorsMultiplesAndPatternsLab/vocabulary.md":ne,"../math-levels/_planning/Grade-4/LinesAnglesAndShapeClassificationLab/vocabulary.md":ae,"../math-levels/_planning/Grade-4/MultiplicativeComparisonAndWordProblemsLab/vocabulary.md":se,"../math-levels/_planning/Grade-4/OneDigitDivisionLab/vocabulary.md":re,"../math-levels/_planning/Grade-K/AdditionSubtractionAndTeenNumbersLab/vocabulary.md":oe,"../math-levels/_planning/Grade-K/CountingAndCardinalityLab/vocabulary.md":ie,"../math-levels/_planning/Grade-K/MeasurementAndClassifyingLab/vocabulary.md":he,"../math-levels/_planning/Grade-K/ShapesLab/vocabulary.md":le});function b(n){return n.replace(/\*\*/g,"").replace(/`/g,"").replace(/\\\|/g,"|").trim()}function ce(n){return n.split(new RegExp("(?<!\\\\)\\|")).slice(1,-1).map(s=>s.trim())}const ue=n=>/^\|\s*:?-{2,}/.test(n);function me(n,s){const o=n.split("/").slice(-2,-1)[0],r=f.find(d=>d.id.endsWith(`_${o}`));if(!r)return null;const i=[],m=[],h=[];let a={kind:"other"},p=!1;for(const d of s.split(/\r?\n/)){const u=d.trim(),k=u.match(/^##\s+(.*)$/);if(k){const c=k[1],g=c.match(/^Unit\s+(\d+)\s*[:.—-]\s*(.*)$/i);g?a={kind:"unit",unit:Number(g[1]),title:g[2].trim()}:/shell|all units/i.test(c)?a={kind:"shell"}:/avoid/i.test(c)?a={kind:"avoided"}:/finding/i.test(c)?a={kind:"findings"}:a={kind:"other"},p=!1;continue}if(a.kind==="findings"){const c=u.match(/^(?:\d+\.|[-*])\s+(.*)$/);c&&h.push(b(c[1]));continue}if(!u.startsWith("|")||ue(u))continue;if(!p){p=!0;continue}const l=ce(u);if(a.kind==="avoided")m.push({avoided:b(l[0]??""),instead:b(l[1]??""),why:b(l[2]??"")});else if(a.kind==="unit"||a.kind==="shell"){let c=b(l[0]??"");const g=/used before taught/i.test(c);if(c=c.replace(/^used before taught:\s*/i,""),!c)continue;i.push({word:c,labId:r.id,unit:a.kind==="unit"?a.unit:null,unitTitle:a.kind==="unit"?a.title:"Shell / all units",how:b(l[1]??""),where:b(l[2]??""),notes:b(l[3]??""),usedBeforeTaught:g})}}return{lab:r,path:n.replace("../math-levels/",""),entries:i,avoided:m,findings:h}}const S=new Map(f.map((n,s)=>[n.id,s])),E=Object.entries(de).map(([n,s])=>me(n,s)).filter(n=>!!n).sort((n,s)=>(S.get(n.lab.id)??0)-(S.get(s.lab.id)??0)),W=Object.fromEntries(E.map(n=>[n.lab.id,n])),L=E.flatMap(n=>[...n.entries].sort((s,o)=>(s.unit??999)-(o.unit??999))),A="labMapBoardOpen";function pe(n){const s=[],o=v(n);for(;o.length;){const r=o.shift();s.includes(r)||(s.push(r),o.push(...v(r)))}return s}function we(n){var o;if(n.needs.length===0)return"needs nothing";const s=new Map;for(const r of n.needs){const i=((o=x[r])==null?void 0:o.level)??"?";s.set(i,(s.get(i)??0)+1)}return`needs ${[...s].map(([r,i])=>i>1?`${r} ×${i}`:r).join(", ")}`}const ge=(()=>{const n=new Map;for(const s of f)n.set(s.level,[...n.get(s.level)??[],s]);return[...n.entries()]})();function U({id:n,onPick:s}){const o=x[n];return o?e.jsxs("button",{type:"button",className:"lm-chip",onClick:()=>s==null?void 0:s(n),children:[e.jsx("span",{className:"lm-chip-level",children:o.level})," ",o.label]}):e.jsxs("span",{className:"lm-chip lm-chip--missing",children:[n," (not found)"]})}function be({onShowWords:n}){const[s,o]=w.useState("MG1_PlaceValueTo120Lab"),r=s?x[s]:null,i=w.useMemo(()=>{if(!r)return null;const a=F(r.id),p=pe(r.id);return{direct:new Set(r.needs),earlier:new Set(a),next:new Set(v(r.id)),later:new Set(p)}},[r]),m=a=>!i||!r?"":a===r.id?" lm-lab--selected":i.direct.has(a)?" lm-lab--need":i.earlier.has(a)?" lm-lab--earlier":i.next.has(a)?" lm-lab--next":i.later.has(a)?" lm-lab--later":" lm-lab--dim",h=r?W[r.id]:void 0;return e.jsxs("div",{className:"lm-order",children:[e.jsxs("p",{className:"lm-note",children:[e.jsx("b",{children:"Needs are a draft (2026-11-18)"}),", written from the standards each lab covers. Edit them in"," ",e.jsx("code",{children:"src/utils/levelSubsections.ts"})," → ",e.jsx("code",{children:"LAB_NEEDS"}),'. Since 2026-12-13 a lab is locked until the labs it needs are finished; students pick labs on the scrolling lab map. A lab is finished when its Module Test is passed, or when you mark it with your PIN. Tapping a locked lab offers your PIN, then "Open this lab only" (stays open until you take it back) or "Mark … finished".']}),e.jsxs("div",{className:"lm-legend",children:[e.jsx("span",{className:"lm-key lm-key--selected",children:"Selected"}),e.jsx("span",{className:"lm-key lm-key--need",children:"Needs first"}),e.jsx("span",{className:"lm-key lm-key--earlier",children:"Earlier (needed by its needs)"}),e.jsx("span",{className:"lm-key lm-key--next",children:"Leads to"}),e.jsx("span",{className:"lm-key lm-key--later",children:"Later"})]}),e.jsxs("div",{className:"lm-order-grid",children:[e.jsx("div",{className:"lm-levels",children:ge.map(([a,p])=>e.jsxs("div",{className:"lm-level-row",children:[e.jsx("span",{className:"lm-level",children:a}),e.jsx("div",{className:"lm-labs",children:p.map(d=>e.jsxs("button",{type:"button",className:`lm-lab${m(d.id)}`,onClick:()=>o(d.id===s?null:d.id),"aria-pressed":d.id===s,children:[e.jsx("span",{className:"lm-lab-name",children:d.label}),e.jsxs("span",{className:"lm-lab-meta",children:[we(d),W[d.id]&&e.jsx("span",{title:"Has a vocabulary list",children:" · 📖"}),!P(d.id)&&e.jsx("span",{title:"No Module Test: only you can mark it finished",children:" · no test"})]})]},d.id))})]},a))}),e.jsx("aside",{className:"lm-detail",children:r?e.jsxs(e.Fragment,{children:[e.jsxs("h3",{children:[e.jsx("span",{className:"lm-chip-level",children:r.level})," ",r.label]}),e.jsxs("dl",{children:[e.jsx("dt",{children:"Needs first"}),e.jsx("dd",{children:r.needs.length?r.needs.map(a=>e.jsx(U,{id:a,onPick:o},a)):e.jsx("span",{className:"lm-muted",children:"Nothing. A starting lab."})}),e.jsx("dt",{children:"All earlier labs"}),e.jsx("dd",{children:i&&i.earlier.size>0?[...i.earlier].map(a=>e.jsx(U,{id:a,onPick:o},a)):e.jsx("span",{className:"lm-muted",children:"None."})}),e.jsx("dt",{children:"Leads to"}),e.jsx("dd",{children:i&&i.next.size>0?[...i.next].map(a=>e.jsx(U,{id:a,onPick:o},a)):e.jsx("span",{className:"lm-muted",children:"No lab needs this one yet."})}),e.jsx("dt",{children:"Finished when"}),e.jsx("dd",{children:P(r.id)?"Module Test passed, or you mark it.":"No Module Test: only when you mark it."}),e.jsx("dt",{children:"Vocabulary list"}),e.jsx("dd",{children:h?e.jsxs(e.Fragment,{children:[h.entries.length," words, ",h.entries.filter(a=>a.usedBeforeTaught).length," used before taught,"," ",h.findings.length," findings."," ",e.jsx("button",{type:"button",className:"lm-link",onClick:()=>n(r.id),children:"Show words"})]}):e.jsx("span",{className:"lm-muted",children:"Not written yet."})})]})]}):e.jsx("p",{className:"lm-muted",children:"Pick a lab to see what it needs and what it leads to."})})]})]})}const ye={this:"This lab",earlier:"Taught earlier","not-before":"Not before"};function fe({labFilter:n,setLabFilter:s}){var g;const[o,r]=w.useState(""),[i,m]=w.useState(!1),[h,a]=w.useState(""),p=w.useMemo(()=>new Set(h?F(h):[]),[h]),d=t=>t.labId===h?"this":p.has(t.labId)?"earlier":"not-before",u=o.trim().toLowerCase(),k=L.filter(t=>(n==="all"||t.labId===n)&&(!i||t.usedBeforeTaught)&&(!u||t.word.toLowerCase().includes(u)||t.notes.toLowerCase().includes(u))),l=n!=="all"?W[n]:void 0,c=new Set(E.map(t=>t.lab.id));return e.jsxs("div",{className:"lm-vocab",children:[e.jsxs("p",{className:"lm-note",children:["From each lab's ",e.jsxs("code",{children:["_planning/Grade-x/","{Lab}","/vocabulary.md"]}),". A word is listed under the unit that first teaches it, so a later unit in the same lab may use it. ",e.jsx("b",{children:"Check against a lab"})," shows whether a student reaching that lab has met each word: in a lab it needs (directly or earlier), in the lab itself, or not before it."]}),e.jsxs("div",{className:"lm-controls",children:[e.jsx("input",{type:"search",className:"lm-search",placeholder:"Find a word, e.g. take away",value:o,onChange:t=>r(t.target.value),"aria-label":"Find a word"}),e.jsxs("label",{children:["Lab"," ",e.jsxs("select",{value:n,onChange:t=>s(t.target.value),children:[e.jsx("option",{value:"all",children:"All labs with a list"}),E.map(t=>e.jsxs("option",{value:t.lab.id,children:[t.lab.level," · ",t.lab.label]},t.lab.id))]})]}),e.jsxs("label",{children:["Check against a lab"," ",e.jsxs("select",{value:h,onChange:t=>a(t.target.value),children:[e.jsx("option",{value:"",children:"(off)"}),f.map(t=>e.jsxs("option",{value:t.id,children:[t.level," · ",t.label]},t.id))]})]}),e.jsxs("label",{className:"lm-check",children:[e.jsx("input",{type:"checkbox",checked:i,onChange:t=>m(t.target.checked)}),' Only "used before taught"']})]}),e.jsxs("p",{className:"lm-muted lm-coverage",children:["Lists written for ",c.size," of ",f.length," labs:"," ",E.map(t=>t.lab.level).join(", "),". The rest get one when they are reviewed."]}),e.jsx("div",{className:"lm-table-wrap",children:e.jsxs("table",{className:"lm-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Word"}),h&&e.jsxs("th",{children:["For ",(g=x[h])==null?void 0:g.level]}),e.jsx("th",{children:"Taught in"}),e.jsx("th",{children:"Unit"}),e.jsx("th",{children:"How it's taught"}),e.jsx("th",{children:"Notes"})]})}),e.jsxs("tbody",{children:[k.map((t,T)=>{const y=x[t.labId],C=h?d(t):null;return e.jsxs("tr",{className:t.usedBeforeTaught?"lm-row--flag":"",children:[e.jsxs("td",{className:"lm-word",children:[t.word,t.usedBeforeTaught&&e.jsx("span",{className:"lm-flag",children:"used before taught"})]}),C&&e.jsx("td",{children:e.jsx("span",{className:`lm-rel lm-rel--${C}`,children:ye[C]})}),e.jsxs("td",{className:"lm-nowrap",children:[e.jsx("span",{className:"lm-chip-level",children:y==null?void 0:y.level})," ",y==null?void 0:y.label]}),e.jsx("td",{children:t.unit!=null?`${t.unit}. ${t.unitTitle}`:t.unitTitle}),e.jsx("td",{className:"lm-small",children:t.how}),e.jsx("td",{className:"lm-small",children:t.notes})]},`${t.labId}-${T}`)}),k.length===0&&e.jsx("tr",{children:e.jsxs("td",{colSpan:h?6:5,className:"lm-muted",children:["No words match.",u&&" Not in any list yet: if a lab needs it, it has to teach it first."]})})]})]})}),l&&(l.avoided.length>0||l.findings.length>0)&&e.jsxs("div",{className:"lm-extra",children:[l.avoided.length>0&&e.jsxs("section",{children:[e.jsxs("h4",{children:["Words ",l.lab.level," avoids on purpose"]}),e.jsx("ul",{children:l.avoided.map((t,T)=>e.jsxs("li",{children:[e.jsx("b",{children:t.avoided})," → ",t.instead,t.why&&e.jsxs("span",{className:"lm-muted",children:[" (",t.why,")"]})]},T))})]}),l.findings.length>0&&e.jsxs("section",{children:[e.jsxs("h4",{children:["Findings (",l.findings.length,")"]}),e.jsx("ol",{children:l.findings.map((t,T)=>e.jsx("li",{children:t},T))})]}),e.jsxs("p",{className:"lm-muted",children:["File: ",e.jsx("code",{children:l.path})]})]})]})}function Le(){const[n,s]=w.useState(()=>localStorage.getItem(A)==="1"),[o,r]=w.useState("order"),[i,m]=w.useState("all"),h=()=>{localStorage.setItem(A,n?"0":"1"),s(!n)};return e.jsxs("section",{className:"lm-board",children:[e.jsxs("button",{type:"button",className:"lm-board-head",onClick:h,"aria-expanded":n,children:[e.jsx("span",{className:"lm-board-icon",children:e.jsx(M,{size:22})}),e.jsxs("span",{className:"lm-board-title",children:[e.jsx("h2",{children:"Lab order & vocabulary"}),e.jsxs("span",{className:"lm-private",children:[e.jsx(G,{size:13})," Only you see this"]})]}),e.jsxs("span",{className:"lm-board-summary",children:[f.length," labs · ",L.length," words"]}),e.jsx("span",{className:"lm-chevron","aria-hidden":"true",children:n?"▾":"▸"})]}),n&&e.jsxs("div",{className:"lm-board-body",children:[e.jsxs("div",{className:"lm-tabs",role:"tablist",children:[e.jsxs("button",{type:"button",role:"tab","aria-selected":o==="order",className:`lm-tab${o==="order"?" lm-tab--on":""}`,onClick:()=>r("order"),children:[e.jsx(M,{size:16})," Lab order"]}),e.jsxs("button",{type:"button",role:"tab","aria-selected":o==="vocab",className:`lm-tab${o==="vocab"?" lm-tab--on":""}`,onClick:()=>r("vocab"),children:[e.jsx(H,{size:16})," Vocabulary"]})]}),o==="order"?e.jsx(be,{onShowWords:a=>{m(a),r("vocab")}}):e.jsx(fe,{labFilter:i,setLabFilter:m})]})]})}export{Le as LabMapBoard};
