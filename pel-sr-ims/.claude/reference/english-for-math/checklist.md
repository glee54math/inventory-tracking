# Language check: how to review a lab

This is the procedure the `math-lab-english-checker` agent follows, and
anyone can follow it by hand. It runs on its own, separately from the
`math-lab-curriculum-design-checker` review, which owns learning and
pictures. The two use the same severity scale so their reports can be
merged. The question for every sentence:
**could a student at the bottom of this grade's reading range understand it
well enough to show the math they know?**

## 1. Set the target
- Pick the lab's grade and open that grade file.
- Also open the **next-younger** grade file: behind students and English
  learners read at that level. Text the student must *read alone* should
  meet the younger file's limits; spoken text can meet the lab's grade.
- Note whether the lab reads aloud. If it doesn't, every sentence must work
  on the page alone.

## 2. Collect every sentence
Explore text, the Key Idea, CFU questions and feedback, Practice stories,
prompts, hints, Show me lines, explanations, wrap-ups, Test questions,
button labels. For generated text, print one sentence per template × every
pool word (names, verbs, objects) with a scratch script, at the smallest and
largest numbers the generator can produce. Also check Explore lines at
**every control value, including the lowest and 0**; a generator run doesn't
reach them.

## 3. Check each sentence
| Check | Look for | Where it's explained |
|---|---|---|
| Length | Over the grade's working limit | grade file → Limits |
| Grammar | Structures marked "not yet" (passive, *if*, relative clauses, negation, long noun phrases) | grade file → Grammar; traps §6 |
| Math words | A word from a later grade, or a word used before the unit teaches it | grade file → Math words |
| Untaught words | A word a student must understand to answer (in a prompt, choice, title or Test item) that no earlier unit in this lab and no earlier lab teaches. Check the lab vocabulary lists (`_planning/Grade-*/{LabName}/vocabulary.md`) of every earlier lab, and this lab's own list for earlier units. Avoiding a word in Unit 1 isn't enough if Unit 4's Test uses it (MG1: "digit"). Check titles too | builder rules → Vocabulary list |
| Double meanings | An everyday word used in its math sense (or both senses in one lab) | traps §1 |
| Voice | Homophones without context; symbols, ranges, "vs.", arrows, "?". **Word-only answer buttons must be spoken:** check that each question's speaker and auto-read include its choices (from MK3, 2026-11-24; all grades) | traps §2, §8 |
| Retry reasons | The reason after a first wrong tap plays right before the retry question, so write it as a statement, not a question (from MK3, 2026-11-24; K–1 CFUs using KCheck) | this checklist |
| Order | Words in a different order from the operation, when that isn't the skill | traps §3 |
| Comparison | "More/fewer" sentences, especially where the words point the wrong way, before 2nd grade | traps §4 |
| Small words | *each, of, per, between, at least* carrying meaning the student hasn't learned | traps §5 |
| Setting | Background knowledge a child might not have; hard-to-say names | traps §7 |
| Synonyms | More than one word for the same idea in one unit | english-learners.md |
| Giveaways | The answer stated in the story, title or wrong-answer message. This includes a reviewer's own suggested rewrite: a wrong-answer message must not state any box's answer ("The LCD is 12" when a box asks for the LCD). **A prompt that names the thing it asks about is a giveaway too** (from MK4, 2026-11-26; all grades): "This triangle got turned. What shape is it now?" with Triangle as a choice, or "This triangle got turned. Is it a square now?" (Yes/No). Show the change in the picture instead ("It got turned. What shape is it now?"). Search every unit Test and the Module Test for this. **A finished step's explain line stays on screen, so it must not state the next step's answer** (from MG2 Unit 5, 2026-11-28; all grades): "8 + 2 = 10" sat above the next step's "8 and 2 make ☐." Write "Yes! Add 8 + 2 first." instead | builder rules |
| Picture tags vs. answer words | A teaching picture's box tag uses the same word the questions ask for. If the choices say "the change", the box says "Change" (with "+ 3" inside), not only "+ Add" (from MG2 Unit 3, 2026-11-28; all grades) | this checklist |
| Text vs. picture | A sentence that describes a picture ("the two numbers in both lists") doesn't match what the picture shows at the values used. An arrow must point the way the voice says: "went up" gets an up arrow (from MK3, 2026-11-24; all grades) | traps §1 |
| Counting what's on screen | For "How many ___?", count every matching thing on screen. A reference object of the same kind changes the answer (from MK3, 2026-11-24; all grades) | this checklist |
| False distractors | A wrong choice that is a true statement, just not the reason ("B adds more each time" for a times pattern). Every wrong choice must be false, not just less complete. In a *why* item, a wrong choice that names another number from the problem ("There are 5 ones" for the + 5, "3 ones" from the answer 43) is true of that number: tie every choice to the same thing ("13 ones in all" / "5 ones in all") (user-approved 2026-11-29, from MG2 Unit 7; all grades) | builder rules |
| Loaded questions | "What is wrong?" when "Nothing is wrong" can be the answer. Ask "Is anything wrong?" with the same wording in both cases. **Hints too** (from MK4, 2026-11-26): when the answer can be 0, ask "Is there a corner?", not "Find a corner." (K–1). When the buttons hold a look-alike on purpose (circle and sphere), the hint points at what separates them, not what they share ("Is it round?") (all grades). Don't tell the child to do what the picture has already done ("Line them up." over rows already lined up); say "Look at…" (K–1) | grade file → Watch for |
| Mode-dependent lines | An Explore sentence shown in every mode of a toggle (Add To / Take From, Count on / Count back) must be true in every mode, or switch with the mode. Check the "Look here" key lines too. (MG2 Unit 3: "Take the number you know away from the end" showed in Take From mode too, where a start-missing story adds.) | this checklist |
| Switches | One problem's steps reach opposite results (changes / doesn't change, first numbers / new numbers), and a wrap-up sentence doesn't say which part it means. Name it: "With the new numbers, …" | this checklist |
| Generated plurals and prepositions | "You plotted ${n} points" with no singular case ("1 points"); a fixed preposition before a pooled noun ("in every ${group}" → "in every plate"). The script flags both as `plural:` and `prep:`. **Grammar wins over hiding a hint (user decision 2026-11-18):** if a word after a blank must agree with the answer ("☐ ten" when the answer is 1), keep the correct grammar, even though it hints (confirmed again 2026-12-09, MG7 Division rule page Q1: "☐ group of 7" when the answer is 1; filled-in text the same). Never write "ten(s)" or "one(s)"; that is very confusing for early readers. A group name with a count needs a singular form too: "1 triangle", not "The triangles have 1" (from MK3, 2026-11-24; all grades) | builder rules |
| Counts of two groups | A shared noun after two numbers ("3 blue and 1 orange marbles") breaks at 1. Use separate sentences: "3 are blue. 1 is orange." | this checklist |
| Picture buttons (from MG5 Even/Odd, 2026-12-03; all grades) | A picture button's spoken label is the letter only; in sentences say "Picture A", never a bare "A" | traps §8 |
| How it sounds (from MG5 Place Value, 2026-12-03; read-aloud labs) | Check what each prompt *sounds* like, not only how it looks: numerals and signs are spoken as words | traps §8 |
| Praise and explain giveaways (from MG5 Even/Odd + Place Value, 2026-12-03; all grades) | Spoken praise and a step's explain stay on screen above the next step: they must not say the next step's answer (check every form). A finished step's prompt counts as on screen too; use one one-blank frame per problem | builder rules |
| Picture on screen (from MG5 Even/Odd, 2026-12-03; all grades) | "Do they look the same?" needs the picture on screen when it is asked | this checklist |
| Titles that vary (from MG5 Even/Odd, 2026-12-03; all grades) | When a picture varies, its title stays true for every case it can show | this checklist |
| Number of items named | "The two numbers" on a screen that shows three is unclear. Name the items ("Are 0 and 1 the same?"), and any count the sentence states must match the number of items on screen | this checklist |

### Also check (from the 2026-12-04 lab reviews; filed 2026-12-05, all grades)
- **Generated text:** a/an fits the noun (use the a/an helper); plurals come from a stored
  plural, not word + "s" (sandwiches, leaves); unit and money words have a singular case
  ("1 inch", "1 coin", "1 ten").
- **Titles and stories:** a Practice title asks what its story asks. A story is heard before
  the prompt, so it doesn't start with "it" / "its": name the thing first. "Two same squares"
  is not English: "Two squares. They are the same size."
- **Captions and work lines:** a step's caption and work line are about the same thing, in
  picture order; a word-for-word repeat is silent. A show line has one sentence per picture
  step, in the same words, answer last. A caption that names a math word doesn't reuse a
  Practice direction that means something else.
- **Look-here lines:** see the curriculum checker's review checklist (they're read with the
  step they open, so wording and timing are checked together).
- **Color words** are printed in their own color or plain ink, never in wrong-answer red.

### Also check (from the 2026-12-05 MG6 reviews: Fractions Foundations, Place Value & Fluency, Area & Perimeter; all grades)
- **How it sounds:** run `speakableText()` on one sample of every symbol the lab uses (×, ÷, −, ☐,
  a "?/6" fraction) and on a "?" right after a colored word or value. Listen for "what number",
  "question mark" or a raw sign.
- **Blanks:** inside a sentence a blank is ☐, never a bare "?" ("Tens: 2 + 4 + 1 = ☐ tens"). The
  sentence calls it "the blank" (the voice says "blank"), never "the box", in grades 3 and up
  (Mr. Lee 2026-12-07, MG7 rule page A1); K–2 may still say "the box" (traps §8). A picture's "?" is
  "the side with the question mark", never "the side marked ?". End "= ☐" with a period before
  the next sentence.
- **Equations in sentences:** an equation is never the subject of a sentence. Write
  "6 × 7 = 42. That is a times fact.", not "6 × 7 = 42 is a times fact."
- **Hints at the smallest values:** a hint that restates the step's own fact is a giveaway
  ("9 + 0 = 9" for "Ones: 0 + 9"). Run each hint at the smallest and zero values.
- **Fixed reasons inside generators:** a wrong-answer reason must be true for every draw it can
  show in (name the place that is actually short, not always the ones).
- **Story pools:** use the pool's stored verb in the story's hint and wrong-answer lines too
  ("The stickers cover…").
- **Strategy steps:** a miss line for a way that still works says so first ("That works. Next
  time, try rows of 5."). A right "No" is praised with "Right!", not "Yes!" (house style), except
  in labs that teach right angles, where it is "Yes, you are correct!" (Mr. Lee 2026-12-17).
- **One name per part:** a caption above a tap step names what the picture shows and doesn't
  repeat the question. An explain line uses the same part name as the next prompt ("the green
  part", not "the top part").
- **Look-here lines about typing** give the order the step asks ("Top number first."), not the
  order the Watch drew it.
- **Side words:** one direction per word in a lab ("long" across, "wide" down); "by" ("4 by 6")
  isn't used before it is taught.

### Also check (from the 2026-12-06 MG7 reviews: Multiplication, Division, Quadrilaterals, Time; all grades unless noted)
- **Why lines stop before the answer:** a why line that counts on ends before the total ("12 + 4.
  Count on 4 from 12."); praise and explain lines name none of the later boxes' answers.
- **Captions at 1 and halfway:** run every caption, answer tag and Test `explain` template at the
  value 1 and at a halfway value ("1 kilogram", "1 square", never "1 squares" or "3.5 squares").
- **Story pools carry their preposition:** store it with the pool ("on a plate", "in a bag",
  "onto plates") and use it in every template and hint.
- **A word keeps the meaning a needed lab taught** (MG5: pair = 2 counters); give a new meaning a
  new word ("two numbers"). In a lab that rounds, "round" means one thing only.
- **Number words:** say what a number counts with the question's words ("3 is the number of
  plates", never "3 is the plates"). No "too" / "to" right after a number ("= 7 too" is heard
  "seven two").
- **Signs as words:** a sign not between two numbers is still read as its phrase; write "division
  facts", "the division sign", never "÷ facts" or "(×)".
- **Story, then step:** when a prompt holds a story and a step, the step starts its own line
  ("Step 1: …"; grades 2–5). When a fix splits one prompt, search every prompt of the same shape.
- **Lead-ins name only what is on screen:** a Test follow-up after a bare equation says "Now this
  one:", not "One more in each group". A "Look at …" prompt needs that thing on screen when it is
  read (check words-first draws).
- **A blank inside a number** ("8☐") says "Type the missing digit." (grades 2 up).
- **Letters for an unknown** (grades 3–5; Mr. Lee approved 2026-12-07, MG7 rule page R2, from MG7
  Division E1-03): only n, k, p, w, s or h, never a, I, b, c, o, r, t, u or y (they sound like
  words). The story names the letter right before it is used ("Call it n."). See traps §2.
- **Emoji:** every picture emoji has its name written beside it and a spoken name; never ⭐ as a
  graph picture (stars are for earned stars). Avoid emoji 13+ (🪣, 🫙, 🧴): older iPads draw boxes.
- **One spoken piece:** a colored time or mixed number split into spans gets one `data-tts-say`
  ("11:08", "2 and 3 fourths").
- **"best"** in a choice is taught first, or the other choices are false.
- **Grade 3 grammar:** "is not at 5 yet", never "has not got to"; "is the minute hand past the
  12?", not "has it gone past".

### Also check (from the 2026-12-07 MG7 Time elapsed-time rounds 6–8; filed by the lead)
- **A taught cue keeps its words** (all grades; E6-07, E8-02): if a cue tells cases apart ("a
  little less" / "a lot less"), every Watch caption, hint, Key Idea and reply uses those exact
  words (no swap to "smaller", "close to"), and a fact is said once per screen.
- **Cues about digits cross a ten** (grades 2–5; E7-01): a cue or reason that names a digit
  pattern ("the ones went up") is checked at values that cross a ten; prefer a fact about the
  answer's own tens and ones, said after it is found.
- **Preference buttons** (grades 2–5, Compare ways; E6-02, E6-03): each reason is a short "It …"
  sentence with any number inside it (never in brackets), at most 4 on screen, and the reply
  names the same fact.
- **No quoted names inside a question** (all grades; E7-02): "Why did you like "Jump past, come
  back" here?" is heard "… come back here?". Say "it" or "this way".
- **The move did it** (grades 2–5; E7-03, E7-06): a step about a jump or a slash says the move
  ("How many minutes back from 11:10?"), not the story's person ("does Rosa come back").
- **Test review lines for a time** (grades 1–5; E8-10) name the event ("Kai started at 12:47."),
  not "It is …", unless the question asks what time it is.
- **One name, one role** (all grades; E8-04): a named checker ("Is Mia right?") keeps that name
  for one role in the whole lab; other units' story people use other names, so no Module Test
  sitting has two of them.

### Also check (from the 2026-12-09 MG7 Division rounds 4–6; filed by the lead at Stage 6)
- **Reasons in a multi-box question name no later answer** (grades 2+; MG7 Division round 4
  E4-42 proposal 3, round 6 C6-02): a reason for a wrong number never confirms it as another
  box's answer ("That is the answer to 56 ÷ 7" in the 5 × 7 box) or states a later box's answer
  ("36 is 9 groups of 4"), even when the student typed it. Say what this box asks: "That is not
  5 × 7."
- **"?" is a number, never a noun's partner** (MG7 Division rounds 4–5; E4-47, E5-60): "?" is
  spoken "what number", so write "the missing number is 4", never "The ? is 4" (all grades);
  before a noun, give it its own spoken line: "56 = ? groups of 7" is said "56 equals how many
  groups of 7?" (grades 2–5).
- **A number a hint names is not in the story** (all grades; MG7 Division round 4 E4-50, C4-15):
  "Write 8 × 3, not 24" needs a story with no 24 in it. Brute-force every number a hint or reason
  names against the story's own numbers, and an answer never equals a story number.
- **One true filling** (all grades; MG7 Division round 5 E5-58): when a fix takes a printed cue
  out of a fill-in sentence, check the sentence still has only one true filling ("56 = ☐ groups of
  7 + ☐ groups of 7 = ☐ groups of 7" also takes 6 + 2 and 4 + 4). Print the start, or accept every
  true filling.
- **"Now this one:" after a story** (all grades; MG7 Division round 5 E5-59; extends "Lead-ins name
  only what is on screen"): the story's equation is on screen first (in the step's explain line),
  words-first draws with no picture included.
- **A story is not an equation** (all grades; MG7 Division round 6 E6-68; extends "Equations in
  sentences"): "The story's equation is 42 ÷ 7 = 6." / "Both stories have the same equation: 30 ÷
  6.", never "The story is 42 ÷ 7 = 6."
- **Checker names have their own list** (all grades; MG7 Division round 6 E6-66, 81% of Module
  sittings; extends "One name, one role"): draw the claim checker's name from its own one-name
  list, never from the story pool, and check a Module Test sitting, not one unit.
- **"What if" says it is new** (grades 2–5; MG7 Division round 6 C6-01/E6-65): a question about
  more things than the picture shows says so ("Now there are 4 plates, with 6 on each. How many
  cookies?"), not "How many are on 4 plates?" over 3 plates.

### Also check (from the 2026-12-11 MG7 Multiplying Bigger Numbers rounds 1–3; filed by the lead at Stage 6)
- **Place words at 1, for every place** (all grades; E1-01/02/03, E2-26; extends "Generated
  plurals and prepositions"): a place-word helper (`placeW`, `onesW`, `tensW`, `thousandsW`) is
  used for ones, tens, hundreds AND thousands. Print each `${n} ${place}` template at n = 1 in
  captions, notes, hints and filled-in answers ("from 1 ten", "1 hundred", "+ 1 one", "Keep the
  ten.").
- **Digit names in multi-digit work** (grades 3–5; E1-04): when a place's total is 2 digits (36
  tens), never call the digit you write by a place name ("write the tens digit"); say "the last
  digit" and "the rest". The step name and its hint use the same words.
- **Show me says each thing once** (all grades; E2-28, E3-42): when a step's Show me, explain and
  answer are the same text, give one of them; a cell or digit-row answer reads as a whole number
  ("The answer is 24."), never "2, 4".
- **No negative numbers before grade 6** (all grades; E3-38): every generated number a student
  reads is a whole number they can read at this grade. The voice drops a minus sign.
- **A board line's step name is read once** (grades 3–5 written steps; E3-40/41): the voice reads
  the line itself, not its label a second time, and the name shows once; a note after a line
  gets a sentence break.

### Also check (from the 2026-12-11 MG8 Dividing Bigger Numbers rounds 1–3; filed by the lead at Stage 6)
- **Templates at 0 as well as 1** (all grades; E2-01, E3-01): print every generated template at 0
  ("The 0 hundreds are 0 tens.", "Add the 0 left over: 28 + 0") and at 1; at 0 say "Nothing is
  left over." and drop the empty step.
- **"Not enough", never "won't share"** (all grades; E2-02): a place or amount "is not enough for 4
  groups"; things don't refuse.
- **"The remainder" is the noun** (grade 4 up; E1-07): once "remainder" is taught, "left over" goes
  only after a number ("5 left over"); never "the left over".
- **A blank that may stay empty says so** (all grades; E3-02): "Write 0, or leave it empty." The
  prompt never says "Fill in every blank" when one may stay empty.
- **One meaning for "the short way" and "box"** (all grades; E1-15, E1-25): a lab name ("The Short
  Way", "the box") isn't reused for another idea or for a blank.

### Also check (from the 2026-12-12 MG8 Multiplicative Comparison rounds 1–3; filed by the lead at Stage 6)
- **Naming lines confirm answers** (all grades; E2-33): "12 tells how much more", "That is the total",
  "3 is the number left over" tell the next box's answer; say what this box asks ("This asks how
  many times.").
- **A pronoun after a count of 1 matches the thing** (all grades; E2-35): a child is never "it";
  repeat the noun.
- **A number after a colon names the noun before it** (grades 2–5; E3-52): otherwise write the number
  with its noun ("24 full cups + 1 more = 25 cups.").
- **"share with N friends" can mean N + 1 people** (grades 3–5; E1-02): "shares the rest equally
  into 8 bags" / "gives the rest to 8 friends".
- **The voice drops "→" and "…"** (read-aloud labs; E1-19, E2-44): write "is about", "then", "and so
  on." or a period.
- **Generated plurals of mass words** (all grades; E1-07): no "+s" on weights or mass nouns ("bag of
  rice", "boxes", "puppies"); print every pool item at 1 and at 2.

### Also check (from the 2026-12-13 MG8 Factors, Multiples & Patterns rounds 1–3; filed by the lead at Stage 6)
- **Signs used as answers are silent in `speakableText`** (all grades; E1-03): a prompt, hint or Show
  me that names ✓ ✗ 🛑 ○ also says the word ("check ✓", "cross ✗", "stop 🛑").
- **"Which number" about a stopping point says "first"**; "which factor" rules out 1 (E1-01, E1-02).
- **A direction never says "on each line" when some lines stay empty**; name the empty lines ("After
  stop 🛑, leave the lines empty.") (all grades; E2-01).
- **A taught cross-out keeps its words**: "Keep 3. Cross out the other multiples of 3." whenever 3 is on
  the chart (grade 4 up; E2-03).
- **Templates at 0 and 1 include place-by-place hints**: "There are no ones to share.", "1 one",
  "2 tens make 20 ones." (grade 3 up; E2-05).
- **A Test review reads sign boxes as words** ("check", "P, prime") (all grades; E3-01).
- **Blanks for both neighbours say "just before and just after 60"**, or every true pair counts (grade 3
  up; E3-06).
- **A step that may have nothing to do gets a hint whose honest answer is the right action**: "Is every
  multiple of 7 here crossed out already?" (all grades; E3-04).

### Also check (from the 2026-12-17 MG8 Factors rounds 5–7, MG8 Angles & Protractor and MG8 Lines, Angles & Shapes rounds 1–3; filed by the lead at Stage 6)
- **A reasons list shared by Yes and No versions is checked against every version's numbers**: a
  reason true in one version can't be a wrong choice there (all grades; Factors E5-01).
- **A Yes/No about what a character "needs" to do is true for a student who already knows the
  answer** when the lab teaches that knowing it lets you skip steps (Factors E6-01).
- **A question asked right after a typed step still makes sense with that step on screen** (E6-02).
- **"You tried / You found" in a lead is something the student did on this screen**; on a no-picture
  Test state the fact instead (grades 3+; E7-01). A wrong-tap line and its hint don't open with the
  same words (E7-02).
- **A direction naming a sentence-label button frames it**: "tap the hand button: I found them all."
  (E5-06). A list picture's last line and its note never repeat a sentence (E5-02).
- **A story pool stores each verb form it uses** (opens / opened); print every template (Angles E1-28).
- **A caption that already says the equation doesn't also have it as the Watch `work` line** (it is
  read twice) (Angles E2-39).
- **A hint's own question asks for the same kind of answer as the box**: "How many 90s make 180?",
  never "90 + 90 = ?" for a "how many" box (Angles E3-48).
- **A Practice title names its own kind's question word** when one tab holds two kinds (Lines E2-27).
- **Print every "dot X" / "Angle X" / side-name template with X = A** and listen for the word "a"
  (Angles E2-37, Lines E2-26).

## 4. Check each word problem against the standards
- In a compare story with fixed names, does the child named as having more
  **really have more at every generated value**?
- Is the **problem type** allowed for this grade (CCSS Table 1 for add and
  subtract, Table 2 for multiply and divide)? E.g. "times as many" in 3rd is
  too early; a start-unknown story in 1st is allowed but shouldn't be
  required for mastery.
- How many **steps**? (K–1: one; 2nd: up to two; 3rd: two; 4th+: several.)
- Is the **question last** and asking for one thing?
- Does the problem rely on a **keyword** to pick the operation?

## 5. Check each screen
- How much does the student have to read before they can act? (K–1: none;
  2nd: a couple of short sentences; 3rd: up to about 4 sentences.)
- New math words on this screen: no more than the grade's limit, each with
  a picture or example.
- New math idea **and** new English on the same screen? Split them.

## 6. Rate findings
Use the same scale as the curriculum design checker:
- **Blocker:** the wording makes a correct-math student get it wrong (the
  word order is reversed, a wrong-way comparison too early, a homophone with no
  context, an untaught word the answer depends on).
- **Major:** many students in the bottom half of the grade's reading range
  will be slowed or confused (over the length limit with "not yet" grammar,
  a word from a later grade, several synonyms).
- **Minor:** a longer-than-needed sentence or a mildly unfamiliar setting.
- **Polish:** clearer, but the student would get there.

For each finding give the exact sentence, the grade file and section it
breaks, and a rewrite at the right level.

## A quick scripted pass
From `pel-sr-ims/`:

```
node scripts/english-check.cjs --grade K <shell .tsx> <lab folder> --all
```

It flags candidates (a person still decides):
- words per sentence over the limit;
- any word from the traps lists (§1 table, §2 homophones, §5 small words);
- passive voice (`were|was|is|are|been` followed by a word ending in *-ed*
  or a common irregular participle);
- sentences starting with *If*, or containing *which / whom / whose / NOT*;
- symbols the voice may not say (`-` between numbers, `vs.`, `→`, `?`
  not at the end);
- later-grade words, true/false statements in K–1 (equation true/false like
  "Is 8 = 8 true or false?" is only noted), homophones (K–3), "times as
  many" before 4th, start-unknown wording in K–1, dash and parenthesis
  asides;
- generated-text grammar: `did ${…}` + a past-tense pool verb ("did Nora
  found"), `${n} are` / `${n} times` / `${n} numbers` / "them" after a
  number with no singular case, echo questions ("has how many"), and "not"
  inside a question.

The word lists in the script mirror the grade files; when a grade file
changes, update the script's `LATER_WORDS` too.
