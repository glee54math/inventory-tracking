# Vocabulary — MG5 Place Value to 1000

- **Level:** MG5 · **Lab:** Place Value to 1000 (`PlaceValueTo1000Lab`) · **Grade:** 2 · **Standards:** 2.NBT.1 (Unit 1), 2.NBT.2 (Unit 2, CA: includes 2s), 2.NBT.3 (Unit 3), 2.NBT.4 (Unit 4)
- **Written:** 2026-12-03, after the round-1 fixes (C1-11, E1-26), checked against the current code. **Updated** after the round-2 fixes (2026-12-03) after round 1 of the Units 1–2 step player (2026-12-04, U12E1-07) and after its round 2 (2026-12-04, U12E2-19). Unit order: 1 Hundreds, Tens, and Ones → 2 Counting and Skip-Counting to 1000 → 3 Reading and Writing Numbers Three Ways → 4 Comparing Three-Digit Numbers.
- **Assumes known from earlier labs** (`LAB_NEEDS`: MG1 Place Value to 120 + MG2 Add/Subtract Within 20, and the MK lists they rest on; `_planning/Grade-1/PlaceValueTo120Lab/vocabulary.md`, `_planning/Grade-1/AdditionAndSubtractionWithin20Lab/vocabulary.md`): count, count on, what comes next / after, how many, stick = 1 ten, cube = 1 one, ten / tens, one / ones, 0 ones / no cubes, count by tens, make a new ten, compare, bigger / smaller, the signs < = > and their spoken names ("is greater than / is less than / equals"), the open side faces the bigger number, the same, hop (MG2 number line), ☐ / box (spoken "blank"), add, +, =, row.
- **Fixer:** update this list whenever a fix adds, removes or renames a taught word.

Paths below are relative to `src/pages/math-levels/MG5/PlaceValueTo1000Lab/` (`MovingPictures.tsx` = `diagrams/MovingPictures.tsx`; unit files in `units/`).

## Unit 1: Hundreds, Tens, and Ones

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| big square = 1 hundred | Explore Build 342 / 304, step 2: "Count by 100s: 100, 200, 300." + work line "3 hundreds. A big square is 10 tens." (read aloud), a running total under each big square (`MovingPictures.tsx` `buildFrames`, 2026-12-04 step player; work line from step-player round 1, U12C1-01); Check Q1 Look here "Look here. 342 has 3 big squares." (U12E1-01); Now you try "A big square is 1 hundred. A stick is 1 ten. A cube is 1 one." (above the steppers since round 2, C2-26); Key Idea | all | Green. One word each: not *flat*, *rod*, *unit* |
| hundred / hundreds | Build 342 "3 hundreds, 4 tens, 2 ones. 342."; Check Q1 "How many hundreds?" (`HundredsTensOnes.tsx` `HundredsTensOnesCheck`, Q1) | all | "1 hundred" / "3 hundreds" agree with the number (`logic.ts` `hundredsW`) |
| 10 tens make 1 hundred | Build 342 / 304 step 2 work line "A big square is 10 tens." (U12C1-01); Explore tab "10 tens make 100": "Count by 10s: 10, 20, … 100.", "Push them together.", then "10 tens make 1 hundred. 1 hundred is 100." with the work line "10 tens = 1 hundred = 100" shown, not read (`MovingPictures.tsx` `tenTensFrames`; U12E1-02); Look here "All 10 sticks move to make 1 hundred." (U12E1-03); Check Q4 "What number do 10 tens make?" | all | Taught with the bundling picture; the word *regroup* is not used |
| tens make hundreds / made the hundred / are left | Check Q4 "14 tens. How many hundreds can you make?" → "10 tens made the hundred. How many tens are left?" (`HundredsTensOnes.tsx:237–253`); Practice "Tens make hundreds" | CFU, Practice, Test | Round 1 (E1-05): "made", not "went into" |
| Count on from 300 by 10s / Count on from 340 | Build 342 and 304 steps 3–4: "Count on from 300 by 10s: 310, 320, 330, 340." / "Count on from 340: 341, 342." / "Count on from 300: 301, 302, 303, 304."; each place's count starts at the known number (2026-12-04; wording from step-player round 1, U12E1-01) | Explore | "Count on from N" as in MG2; not "count on the tens". A count by value says "Count by 100s:", never "Count the hundreds:" (in this unit "count the big squares" means 1, 2, 3) |
| No tens. Write 0. / No ones. Write 0. | Build 304: dashed empty tens spot, "No tens. Write 0." (`MovingPictures.tsx` `buildFrames`); Check Q3 "The 0 shows there are no tens." | all | |
| digit / 3 digits / the place of a digit | Now you try under the picture, for the digit just changed: "The digit 1 is in the tens place. It is worth 10." (`HundredsTensOnes.tsx` `WorthLine`, round 2 C2-26 / E2-33: the place is always named, so 331's two 3s can be told apart by ear); Key Idea "342 has 3 digits: 3, 4 and 2." and "The place of a digit tells its worth." (round 2, E2-34) | U1 Key Idea and Practice title, U3 goal and reasons, U4 title | Round 1 (E1-23). MG1 avoided *digit* on purpose, so this lab teaches it |
| worth ("The 4 is worth 40.") | Build 342 ends "The 3 is worth 300." / "The 4 is worth 40.", with the big squares and then the sticks ringed (`MovingPictures.tsx` `buildFrames`, round 1 E1-04, round 2 C2-27). The Check Q2 "Look here" now starts right at those frames (round 2, C2-21). Check Q2 asks about 758 ("what is the 5 worth?", then the 7) since 2026-12-04 (U12C1-02: 735's 3 matched "The 3 is worth 300." on screen); Now you try `WorthLine` (a 0 digit: "There are no tens."); Key Idea | U1 Check Q2, Practice "What is the digit worth?", U1 Test; U3 throughout | |
| place (hundreds place, tens place, ones place) | Place chart Hundreds / Tens / Ones (`MiniChart`, `PlaceValueChart`); Check Q2 (758) "The 5 is in the tens place." | all | |
| 140 = 14 tens | Check Q4 last step "What number is it? … 14 tens are 140." | CFU, Practice regroup, Test "What number is 17 tens?" | |
| 340 = 3 hundreds, 4 tens and ☐ ones (the place frame) | Same sentence shape as Explore "342 is 3 hundreds, 4 tens and 2 ones." Practice since round 2 (C2-22); round 3 (C3-01, C3-02): half the zeroTens / zeroOnes draws are one frame on the zero place (no picture until a miss), then "In 607, what is the 6 worth?"; the blocks version no longer has a frame step | U1 Practice, U1 Test, U3 Check Q2, Module Test | Round 1 (C1-01): replaces "How many tens are in 340?". "☐ tens" stays plural when the answer is 1 (E2-30, Skip) |

## Unit 2: Counting and Skip-Counting to 1000

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| a new hundred / 10 tens make a new hundred | Explore 299 → 300: 1 more cube, 10 ones stack into a ten, "10 tens make a new hundred." (`MovingPictures.tsx` `crossOneFrames`; "a hundred" → "a new hundred" in step-player round 1, U12E1-04); 280 → 310 by 10s: "1 more ten. Now there are 10 tens." (the 10th stick comes in violet; "1 more ten" violet too, U12E1-08), then "10 tens make a new hundred." in both pair examples (`crossTensFrames`); Check Q1 nudge / show line and Q3 show line "Watch: 490 and 1 more ten. 10 tens make a new hundred. 500." (U12E1-05); Look here "299 has 9 tens. 1 more cube makes 10 tens." (U12E1-06; "cube" added in round 2, U12E2-16) and "290 has 9 sticks. 1 more makes 10 sticks." (U12E2-16); Check Q2 show lines (Sam / Mia) give every picture step: "Watch: 199 and 1 more. 10 ones make a ten. 10 tens make a new hundred. 200!" (U12E2-11) | all | MG1 used *a new hundred* before teaching it (MG1 Finding 4); taught here |
| 10 ones make a ten | `crossOneFrames` "10 ones make a ten." | Explore, CFU show-it, Practice Show me | From MG1 ("make a new ten") |
| count by 1s, 2s, 5s, 10s, 100s / count by | Explore tabs "By 10s to 310", "By hundreds to 1000", "By fives from 47"; Now you try "Count by" picker; prompts "Count by 5s: 23, 28, 33, ☐" (`CountingAndSkipCounting.tsx:48` `countPrompt`) | all | Spoken "ones, twos, fives, tens, hundreds" (`BySkip`, picker `data-tts-say`, shell `GOAL_SAY`; round 1 E1-01) |
| Count by 10s. What comes after 190? | Practice: a skip count's first question names the step (round 2, E2-28: "What comes after 200?" alone means 201) | Practice | "What comes after N?" alone only for counting by 1s |
| skip-count | Unit title "Counting and Skip-Counting to 1000"; Practice label "Counting and Skip-Counting" | titles only | Never needed to answer; every prompt says "Count by …" |
| 1000 / 10 hundreds make 1000 | Explore tab "By hundreds to 1000" (`hundredsFrames`), 4 steps since 2026-12-04: "Start at 600." "Count by 100s: 700, 800, 900." "1000!" "10 hundreds make 1000." (the work line "10 hundreds = 1000" is shown, not read; U12E1-02) | Explore, Practice skip100, U2 Test | The one 4-digit number |
| hop / each hop adds 5 | Explore by 5s from 47: the dot hops, "+5" over each arc (`hopFrames`); Look here "Each hop adds 5." | Explore, CFU, Practice (number line) | From MG2 |
| start at any number | Explore "You can start at any number. Add 5 each hop."; Now you try "Start at" stepper and buttons "Start at 47 / 195 / 290 / 594" | Explore, Key Idea | |
| Only the hundreds change | Practice hint for by-100s from a number like 347 (round 1, C1-07) | Practice, Test (by 100s from 347) | |
| Is he / she right? / made a mistake / said | Check Q2 "Sam counts 198, 199, 1100. Is he right?" → "Good! Sam made a mistake." (twin: "Mia counts 598, 599, 5100. Is she right?", was 298 / 299 / 2100 until 2026-12-04); Practice "Ben counts by 10s: 180, 190, …" → "Count by 10s. What comes after 190?" → "Ben said 1100. Is he right?" (round 2, C2-20) | CFU, Practice "Is the count right?", Test | Round 1 (E1-13): not "Yes! He is not right." |

## Unit 3: Reading and Writing Numbers Three Ways

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| parts / write it in parts (253 = 200 + 50 + 3) | Explore 253 three ways: each part's worth drops under its blocks, then "200 + 50 + 3 = 253" (`MovingPictures.tsx` `threeWaysFrames`) | all | The word every question uses |
| expanded form | Unit 3 Watch step 5 in all three examples (253, 403, 340): "Expanded form shows the parts." + work line "253 = 200 + 50 + 3" (step round 1, SE1-04: ties *expanded form* to *parts*; step round 2, SE2-01: not "put the parts together", Practice's words for "write the number"); Key Idea "Expanded form shows the parts: 253 = 200 + 50 + 3." | Explore, Key Idea only | Round 1 (C1-09): named once; questions keep "parts". No passive voice (grade 2) |
| number words / We say: two hundred fifty-three | `threeWaysFrames` last frame "We say: two hundred fifty-three." | all | Colored by part; spoken in one piece (round 1 E1-02) |
| No tens. Nothing to add. / We do not say a word for the tens. | Explore 403 and 340: dashed empty spot, "No tens. Nothing to add." | all | 403 is never "400 + 0 + 3" |
| Which words say 706? | Check Q3; Practice; Test | CFU, Practice, Test | The voice reads the digits one at a time ("7, 0, 6"; round 1 E1-08). Round 2 (C2-19): so does the Practice story before it ("Look at 7, 0, 6."), and "Write 706 in parts." when the words question comes next |
| first part | Check Q2 "Write 506 in parts. What is the first part?"; its Look here plays 403's "4 hundreds. 400." (round 2, C2-23) | CFU | |

## Unit 4: Comparing Three-Digit Numbers

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| greater / Greater means bigger. | First use: the 512 and 498 picture's hundreds step "5 hundreds. 4 hundreds. Greater means bigger." + "Hundreds: 5 > 4" (round 2, E2-35; moved up a step in step round 1, SE1-02, so it comes before the first spoken *greater*); Signs tab first caption (round 1 E1-21); Key Idea | all | Links MG1's *bigger* to *greater* |
| greater than / less than / is equal to | Signs tab; compare pictures end "512 is greater than 498." | all | The sign buttons are read "is greater than / is equal to / is less than" in the Check, Practice and Tests (round 2, E2-36). "=" inside a number sentence ("506 = 500 + 6") is still read "equals" by the shared voice; "this sign" in the "Read it" items (round 1 E1-09) |
| We say … We write … | Now you try: "We say six hundred thirty-five. We write 635." (round 2, C2-24; the Check Q4 "Look here" for writing words as a number) | Explore, CFU | |
| The open side faces the greater number. / The point faces the smaller number. | Signs tab (`signsFrames`); the pair's sign steps "512 is greater than 498. The open side faces 512." / "347 is less than 372. The open side faces 372." (step round 2, SC2-01); Look here | all | No alligator |
| Read from left to right / Read it | Signs tab last caption; Check Q4 "Read it: 421 is ___ 412." | CFU, Test | |
| Look at the hundreds first. / The hundreds are the same. Look at the tens. | Compare pictures 512 / 498 and 347 / 372 (`compareFrames`, rings on the big squares, then the sticks). Since step round 1 (SE1-01): "3 hundreds. 3 hundreds. The same." + "Hundreds: 3 = 3", then "Look at the tens. 4 tens. 7 tens." + "Tens: 4 < 7" | all | `compareFrames` also has the ones and equal steps (round 1 C1-16) |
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

1. **MG1 uses "How many tens are in 36?"** (`MG1/PlaceValueTo120Lab/units/TensAndOnes.tsx:61, :117`). Fine for 2-digit numbers before regrouping, but this lab teaches that 14 tens = 140, so MG5 now uses the place frame. Mr. Lee to decide whether MG1 changes too (round 1 C1-01, decided for MG5 only while he was away).
2. **Unit 4's title says "Three-Digit"**: fine now that Unit 1 teaches *digit*, but a student who starts at Unit 4 has not seen it.
3. **"Count by" labels in shared parts** (Explore tab names, the unit preview carousel's goal) can't take a spoken override: the tab labels are now words ("By fives from 47"); the shared mathSpeech fix (1s, 2s, 5s, 100s, 9s) is still on the "to move to shared later" list.
4. **"Expanded form"** is named once and never asked; the next lab (Extending Addition and Subtraction) may use "parts" or "expanded form" freely.
