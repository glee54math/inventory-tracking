# MG1 Place Value to 120: Explore animations, curriculum review, round 3 (final re-review)

- **Lab:** MG1 Place Value to 120 (`MG1/MG1_PlaceValueTo120Lab.tsx`, `MG1/PlaceValueTo120Lab/`), plus the shared animation kit and voice (`shared/anim/*`, `shared/engine/ExploreArea.tsx`, `shared/tts/speechEngine.ts`, `shared/components/KCheck.tsx`) and the MG2 pieces they touch.
- **Round:** 3 of the animation review (re-review of `anim-round-2-merged.md` / `anim-round-2-fixes.md`), plus the changes Mr. Lee asked for on 2026-12-01 after round 2:
  1. MG1: sticks and cubes in rows of 5, and color-matched words (`diagrams/colorWords.tsx`).
  2. MG2 Unit 5 (`units/FluencyFactsWithin20.tsx`): the section switch glows on sections not opened yet; check 2 step 3 is reworded; check 4 has a new middle step.
- **Date:** 2026-12-01
- **Band assessed:** K–1 (K/1st first-timers + behind 2nd graders, iPad, audio-first).
- **How I checked:**
  - I read the code and traced the voice by hand (`voice.tsx`, `player.tsx`, `ExploreCarousel.tsx`, `watchFirst.tsx`, `timing.ts`, `ExploreArea.tsx`, `ReadAloud.tsx`, `KCheck.tsx`, `CfuPointers.tsx`).
  - I traced the color helper's regular expression against every colored sentence in the four MG1 unit files, and the rows-of-5 layout math in `BaseTenBlocks`, `BlocksPair` and `ComparePlayer`.
  - **Type check:** `npx tsc --noEmit -p tsconfig.app.json` passes (exit 0).
  - **Not done:** I didn't run a browser and didn't hear real speech.

## 0. Status of last round's fixes

| ID | Status | Notes |
|---|---|---|
| C2-01 Carousel talks over the student | **Fixed, but caused a new problem** | A tap outside the carousel hushes it, and Play, a tab or a Look here turns it back on. But the hush also fires when the student taps "Turn on sound" or "Read to me", and when they start a touch-scroll. See C3-01 and C3-02. |
| C2-03 One loop talks | Fixed | `ExploreArea` picks one owner, a tap moves it, and a tap in the Check quiets them all. A caption is never cut off by another picture's caption, and a skipped caption isn't marked "said" (`voice.tsx:178-184`). I couldn't confirm on screen which MG2 picture gets the voice after a stepper tap (the fixer's note). |
| C2-07 Wait only for your own caption | Partly fixed (I accept the leftover) | CFU show-its and Practice never wait for an Explore caption. The leftover: unwatched loops in one Explore still pause while the talking loop speaks. Kept as Polish C3-10. |
| E2-16 Say only the new number | Fixed | `spokenCaption` works on MG2's "8 … 9, 10" and "Count them: 1". It also works on MG1's captions: "10"→"20", "100."→"101." and "3 tens are left. 10, 20, 30." are all spoken in full. |
| C2-02 + E2-10 Look-here replay waits for the line | Fixed | `playOnceAfterScroll` polls until the non-caption reading ends, up to 6 s (`player.tsx:308-319`). |
| C2-04 Look-here replays in MG2 loops are silent | Fixed | `LookHereVoice` makes the looked-at spot the owner and clears "said once" (`ExploreArea.tsx:79-92`). |
| C2-05 MG2 Units 1–6 "Watch first" | Fixed | Loops register only inside Explore's speaking area (`timing.ts:90-91`). Only the first loop, and only when there's no carousel, opens the Check (`watchFirst.tsx:236-241`). |
| C2-06 Per-student key | Fixed | `MG1:{student}:{unit}` and `MG2:…`, with "guest" when no one is signed in (`MG1_PlaceValueTo120Lab.tsx:169`, `:298`; MG2 `:170`, `:306`). |
| C2-08 iPad blocked speech | Fixed (Unverified on a device) | A caption that hasn't started after 1.5 s no longer holds a step, and each wait is capped at an estimate of the caption's length. |
| C2-09 + E2-11 Tap on the greyed Check | Fixed | A transparent button says the note and scrolls to the picture. It's marked so the tap doesn't hush the carousel. |
| C2-10 Glossary 15–20 s | Fixed | `glossaryData.ts:234`. |
| C2-11 Unused pointer spots | Fixed | `LOOK.rule` is gone. The `u3-rule` / `u2-presets` spots stay, which is harmless. |
| E2-07, E2-08, E2-09, E2-12, E2-13, E2-14, E2-15 | Fixed | Seen in `MovingPictures.tsx:264, 344, 354, 356, 363` and `ComparingTwoDigitNumbers.tsx:41, 168-176`. |

**Totals (21 IDs):** 19 Fixed, 1 Fixed but caused a new problem (C2-01), 1 Partly fixed with the leftover accepted (C2-07). None Not fixed.

## 1. Verdict

**Ready for students after small fixes.** There are no Blockers and no Majors. Round 2's voice fixes all landed. The rows of 5 are drawn correctly everywhere, including the "make a new ten" slide and the paired Compare rows. The color-matched words are right in Units 1 and 2.

The biggest remaining issue is the hush. A K–1 first-timer's very first tap is often "Turn on sound", and that tap silences the carousel for the whole first pass (C3-01). The other issues are color-code clashes, where orange also means something other than "ones" (Unit 4, C3-03 / C3-04), and a few gaps in coloring Unit 3 (C3-05). None needs another full review round. A quick look on an iPad after the fixes is enough.

## 2. Top 5 changes

1. **Don't hush the carousel when the student turns sound on** (C3-01). In `player.tsx`, ignore taps inside `.tts-toolbar` and `.tts-sound-banner`.
2. **Don't hush on a touch-scroll** (C3-02). React to a tap (`click`), not to `pointerdown`, in `player.tsx` and `ExploreArea.tsx`.
3. **Unit 4: the taken-away tens are violet, not orange** (C3-03). Do the same for the "Tens" stepper and the chart-only wrap-ups (C3-04), so that orange means "ones" everywhere in the lab.
4. **Unit 3: color the two numbers** in CFU checks 1–3, the carousel's lines and Practice, like the picture (C3-05).
5. **MG2 Unit 5:** give check 4's new middle step a "Look here" (C3-08). Ask Mr. Lee whether check 2 step 3 should stop saying the answer (C3-07).

## 3. Scorecard (changed parts only)

| Part | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| MG1 U1 Counting to 120 | Strong | Strong | Strong | Strong | Strong (rows of 5) | Strong | n/a | OK (C3-01/02) |
| MG1 U2 Tens and Ones | Strong | Strong (colors match) | Strong | Strong | Strong (70's orange empty spot, a ten-frame for 10 cubes) | Strong | n/a | OK |
| MG1 U3 Comparing | Strong | OK: numbers colored only in some places (C3-05) | Strong | Strong | Strong (gap after every 5; pairs still line up) | Strong | n/a | OK |
| MG1 U4 Ten More/Less | Strong | Weak: orange means three things (ones, taken tens, the landing number) (C3-03, C3-04) | Strong | Strong | OK (C3-03) | Strong | n/a | OK |
| Shared voice / kit | n/a | OK: first pass silenced by the sound-on tap (C3-01) | Strong (per-student Watch first) | Strong (Look-here replay heard) | n/a | n/a | n/a | OK: touch-scroll hushes (C3-02) |
| MG2 U5 Fluency | Strong | OK: check 2 step 3 states its answer (C3-07) | Strong (section glow) | OK: the new step has no Look here (C3-08) | Strong | Strong | OK | OK (C3-09) |

## 4. All findings

### Shared kit (MG1, MG2 and every later lab that uses it)

**C3-01 · Minor · Layer 8 (Device) / Layer 2 · new, from the C2-01 fix**
- **Problem:** turning sound on silences the carousel. On a device's first visit, the "Turn on sound" banner is up (`ReadAloud.tsx:61-81`) while the carousel autoplays. Until the student chooses, captions aren't spoken (`autoRead` is null, `voice.tsx:175`).
  - The student taps "Turn on sound". `usePlayer`'s document `pointerdown` listener sees a tap outside the carousel and sets talk off (`player.tsx:269-278`). The banner isn't marked `data-keep-anim-voice`.
  - The whole first pass is then silent, and the carousel hushes itself again when it wraps (`ExploreCarousel.tsx:118`). The first-timer never hears the captions in that unit unless they tap Play or a tab.
  - The same thing happens when a student taps "Read to me: on" or a speed button in the toolbar mid-pass.
- **Who it hurts:** the first-timer who can't read. This is their first-ever lab screen on that iPad (once per device, and once more after "Read to me" is turned off and on).
- **Evidence:** `player.tsx:273` (the only exemptions are the carousel root and `[data-keep-anim-voice]`); `ReadAloud.tsx:66`, `:88` (the banner and toolbar have no such mark).
- **Fix:** in `player.tsx:273`, also return early for `t.closest(".tts-toolbar, .tts-sound-banner")`. Or add `data-keep-anim-voice` to both roots in `ReadAloud.tsx`. `ExploreArea`'s owner listener is on the Explore root only, so it needs no change.

**C3-02 · Minor · Layer 8 · new, from the C2-01 / C2-03 fixes (behavior on a device Unverified)**
- **Problem:** both listeners react to `pointerdown`: the carousel's "hush on a tap elsewhere" (`player.tsx:276`) and `ExploreArea`'s "voice goes to the picture you tapped" (`ExploreArea.tsx:55`).
  - On an iPad, `pointerdown` fires when a finger touches the screen to scroll, before the browser knows it's a scroll.
  - A child who drags the page to see the whole carousel picture, or to look down at the Check, silences the carousel.
  - In MG2, a drag that starts on the Check (`data-no-anim-voice`) or on blank space makes every loop quiet (`owner = null`).
- **Who it hurts:** every iPad student who scrolls during the first pass. On iPad portrait, the carousel plus its caption often doesn't fit without scrolling.
- **Fix:** act on a real tap. Listen for `click` (capture) instead of `pointerdown` in both places. Or keep `pointerdown` but cancel the change on a following `pointercancel`. Check on an iPad that a scroll keeps the voice and a tap on a stepper hushes it.

**C3-10 · Polish · Layer 8 · carried over (C2-07 leftover)**
- **Problem:** loops in one `ExploreArea` share one voice scope. In MG2 Unit 5 "Past 10" (3 loops) and Unit 4 (2 loops), the loops nobody is listening to freeze for each caption of the loop that talks.
- **Fix (optional):** give each looping picture its own `<SpeakSteps mode="once" owner={…}>`. Or leave it as it is: only one loop talks now, so the freezes are short.

### MG1 Unit 4: Ten More, Ten Less

**C3-03 · Minor · Layer 2 / Layer 5 · new, from the color-matched words**
- **Problem:** after the new rule, orange means "ones / cubes" in this lab. Unit 4's "Take away tens" example still turns the taken sticks orange (`MovingPictures.tsx:288`) and colors the words orange too:
  - "Take away 2 tens" (`:297`, `tens: "b"`);
  - the "20" in "50 − 20 = 30" (`:303`, `:314`, `:320`);
  - the carousel's line "Take away sticks…" (`TenMoreTenLess.tsx:352`).

  The "10 less" example in the same carousel draws the taken stick violet ("1 stick" violet, `MovingPictures.tsx:244`, `:255`). So within one carousel, a taken ten is violet in one tab and orange in the next. And orange "2 tens" contradicts the "orange = ones" code that Unit 2 just taught.
- **Who it hurts:** the behind 2nd grader who leans on color: "orange is the ones." They may read "50 − 20" as taking away ones.
- **Fix:** use violet (tone c, `palette.c`) for what is taken, as "10 less" does:
  - `TakeTensPlayer` `stickColor`: `palette.c`;
  - step 1: `pv(say, { tens: "c" })`;
  - step 3: `<QC>{tensW(take)}</QC>`;
  - step 4: `nums: { [take*10]: "c" }`;
  - `WordLine` and `Equation`: tone `"c"` for the taken part;
  - the carousel `say`: `{ tens: "c" }`.

  The left-over tens stay blue. Update the comment at `MovingPictures.tsx:262-266` and the C1-11 note.

**C3-04 · Minor · Layer 2 · new, from the color-matched words**
- **Problem:** on Unit 4's hundred-chart screens, orange is the landing number:
  - Practice landing marks, tone b (`TenMoreTenLess.tsx:424`);
  - hop answer boxes, tone b (`:449`);
  - the Explore try-it chart (`:386`);
  - the try-it "Tens" stepper, tone b (`:371`).

  But the words on the same screens color "ones" orange and "tens" blue (wrap-ups at `:483`, `:499`). One Practice screen shows orange 56 on the chart, an orange answer box, and orange "ones" in "The ones stayed the same." The "Tens" stepper is orange too.

  The builder rule already covers this case: "When the picture colors by something else… the words follow the picture: color the numbers, leave tens/ones plain."
- **Who it hurts:** the behind 2nd grader matching colors. It's mild confusion, not a wrong idea.
- **Fix:**
  - Try-it "Tens" stepper: tone `"c"`, the hop arrow's violet. Color the `{tensMove * 10}` in the sentence below violet too.
  - Hop wrap-ups (`tenMoreNoRollover`, `tenLessCrossing`): `pvNums(text, { [n]: "a", [n - 10]: "b", [n + 10]: "b" })` with "tens"/"ones" plain, following the chart.
  - Keep `pv` on the steps whose picture is sticks (`tensInStep`, and the add/take wrap-ups' "2 tens").

### MG1 Unit 3: Comparing

**C3-05 · Minor · Layer 2 · new (the color rule is only partly applied)**
- **Problem:** the rule says Unit 3 colors each NUMBER like its picture (left blue, right orange). That's done in only some places:
  - **Colored:** the moving captions (`MovingPictures.tsx:458`), the Explore sign line (`ComparingTwoDigitNumbers.tsx:186`) and CFU check 4 (`:112`).
  - **Plain:** CFU checks 1–3 ("31 ☐ 57", "71 and 74", "82 and 28", `:65`, `:79`, `:95`); the carousel's `say` lines (`:153-155`); every Practice story, prompt, Show me and wrap-up (`:272-420`).
  - **Half colored:** in Practice "Sticks and cubes", the blocks phrase is blue but "Compare with 65" is plain, though the picture draws 65 in orange (`:330`, `:353`).
- **Who it hurts:** mostly consistency. The guesser gets the color cue in Explore, then loses it in Practice for the same kind of question.
- **Fix:**
  - Wrap these texts with `pvNums(text, { [a]: "a", [b]: "b" })`: Unit 3's CFU prompts, `showText` once it's allowed (C3-11), the carousel `say` lines, and Practice `story` / `prompt` / `showMe` / `explain` / `wrapUp`.
  - In the "equal" bucket, use `pv(text, { tens: "a", ones: "a", nums: { [blocks]: "a", [n]: "b" } })` (when `blocks === n`, color the number orange only where it stands alone).
  - Keep the "Type the bigger number" box neutral (tone c, C2-28). Coloring both numbers in the prompt gives nothing away.

### MG1 Unit 2: Tens and Ones

**C3-06 · Polish · Layer 2**
- **Problem:** `pvTO(…, 7, 0)` colors every "70" blue, because 70 is also the tens value. So "70 = 70 + 0." and the tab line "70 is 7 tens and 0 ones. 70 = 70 + 0." show the whole number blue (`MovingPictures.tsx:126`, `TensAndOnes.tsx:255`), while the equation above draws the whole 70 violet (`MovingPictures.tsx:139`). For 24 and 14, the whole number stays plain. This happens only when the ones are 0, and only in the carousel's "70" (the Practice "exactDecade" wrap-up doesn't use `pvTO`).
- **Fix:** build that line with `eq([70, "=", [70, "a"], "+", [0, "b"]])`, or have `pvTO` color only the second appearance when `ones === 0`.

### Shared CFU (KCheck): colored feedback lines (the known gap you asked about)

**C3-11 · Polish · Layer 2 · recommendation**
- **What's true today:**
  - `nudge`, `why`, `showText` and `praise` are `string` in `KCheck.tsx` (`:143-145`, `:196-199`, `:333-336`, `:564-568`).
  - They're strings only because each feedback paragraph uses its own text as the replay key: `autoPlayKey={`${feedback}|…`}` at `:300`, `:450`, and the `CheckStep` equivalent. Nothing else needs them to be strings.
  - The "Look here" side needs nothing in K–1. In `early` mode the only visible text is the button's "Look here!". The pointer's line is spoken (`say`), and `label` appears only as `aria-label` / `title` (`CfuPointers.tsx:117-131`). There is no on-screen pointer line to color.
- **Recommendation (small, shared, safe):**
  1. Widen `nudge`, `showText`, `praise` and the values of `why` to `ReactNode` in `TwinPickCheck`, `TypeStep`, `PickCheck` and `TypeCheck`.
  2. Replace the text-based `autoPlayKey` with a state key, for example `${done}|${mode}|${String(last)}|${wrong}` (and `picked.length` for the twin). A new wrong try still re-reads, and nothing depends on the text.
  3. Leave `look.label` / `look.say` as strings. `say` is speech-only, and `label` is an attribute.
  4. Then wrap MG1's CFU feedback in `pv` / `pvNums`, e.g. "Yes! 36 is 3 tens and 6 ones.", "Watch: there are no cubes. That is 0 ones." MG2 needs no change.
- **Priority:** Polish. Feedback lines are short and spoken, and the picture next to them already rings and counts the right part. Do it when KCheck is next touched, or now if Mr. Lee wants the rule to hold everywhere outside Tests. Then remove the "can't be colored yet" sentence from the builder rule.

### MG2 Unit 5: Fluency (changes after round 2)

**C3-07 · Minor · Layer 2 / Layer 7 · Needs the user's decision (Mr. Lee's own rewording)**
- **Problem:** check 2 step 3 now reads "Before, you added 8 + 2 first. You got 14. Now you got 14 too. Is the total the same?" (`FluencyFactsWithin20.tsx:195`). The prompt states both totals, so the Yes/No answer is in the question. The reviewer checklist names this exact pattern ("Both have 6"). The answer is also always "Yes".
- **Who it hurts:** the guesser, who taps "Yes" without comparing. The student who listens hears "14… 14 too" and doesn't need to look at their own two answers.
- **Options:**
  - (a) Don't say the new total: "Before, you added 8 + 2 first. You got 14. This time you added 4 + 8 first. Is the total the same?" The student's "14" is still on screen in the step-2 chip, so they compare their own answers. **Recommended.**
  - (b) Keep it as it is: the step is a closing "notice it" moment after two typed steps, and the learning is in those steps.
  - (c) Make it typed: "Before: 14. This time: ☐". That's a repeat of step 2's answer, so it's not recommended.

**C3-08 · Minor · Layer 3 (Arc) / Layer 4 · new**
- **Problem:** check 4's new middle step ("You took 1 from the 7 to make 10. How many are left?", `:251-261`) has no `look`. A student who misses it twice gets the show-it, but no "Look here!" button. The steps before and after it both point at `LOOK.makeTen`.
- **Why it matters:** the Explore spot `flu-make-ten` (`:438-448`) draws exactly this idea: "small = take + rest", with the rest in violet. "Every CFU part points to Explore."
- **Who it hurts:** the behind 2nd grader who doesn't yet see "7 is 1 and 6".
- **Fix:** add `look: LOOK.makeTen` to that step. Check that the Explore's default Bigger/Smaller numbers aren't 9 and 7 (they aren't today), so the pointed-at picture doesn't show "7 = 1 + 6".
- **The rest of the step is good:**
  - The picture keeps the rest a "?" until the step is answered (`restHidden`).
  - The final "So 9 + 7 = ?" picture shows "7 = 1 + 6" but no total, so it doesn't print 16.
  - The `why` lines target the right slips: 7 (forgot the 1 moved), 8 (added), 1 and 10 (wrong part).

**C3-09 · Polish · Layer 8**
- **Problem:** the section-switch glow is written into the unit itself. It sets an inline `animation: labTryGlow` on `.segmented button` from the unit (`:325-341`). That causes two problems:
  - **Two glows at once:** it can glow while the shared try-me glow is also on another button. The shared rule is one glow at a time.
  - **Glows over a playing picture:** it isn't switched off while a picture plays, unlike the shared glow (`tryMe.ts:50-52`).
  - **Shared button look:** the rule keeps button styling in `lab-base.css` and shared code. This is a unit-level style, though it reuses the shared keyframes.
- **Fix:** move it into `useTryMeButtons`. A `Segmented` marked `data-try-sections` adds its buttons to the candidate list, and its current section counts as tried. Every lab with an Explore section switch then gets it, one glow at a time. See the rule gap below.

## 5. Persona walkthrough highlights

1. **First-timer, first visit on a fresh iPad, MG1 Unit 1:**
   - The carousel starts hopping 27 → 33, and the big "Turn on sound" banner is up.
   - The child taps it and hears "Sound is on. I will read to you."
   - The hops continue in silence: "Next row." is shown but not said. The tap hushed the carousel (C3-01).
   - The Check opens after example 1. The child never hears "After 30, go to the next row" unless they tap a tab.
2. **Behind 2nd grader, MG1 Unit 4, "Take away tens" tab:**
   - Hears "Take away 2 tens" and sees two orange sticks and orange "2 tens".
   - In Unit 2 they learned that orange is the ones. Here orange is tens being taken.
   - Later, on the Practice chart, the landing number and its answer box are orange too (C3-03, C3-04). Nothing is mathematically wrong, but the color code that helped them in Unit 2 now points three ways.
3. **Guesser, MG2 Unit 5 check 2:**
   - Types 12, then 14 (good: both typed).
   - Hears "…You got 14. Now you got 14 too. Is the total the same?" and taps Yes without looking (C3-07).

## 6. What's working well

- **Rows of 5 are done carefully:**
  - Sticks go 10…50 on the first row and 60, 70 on the next, with labels under each stick in reading order.
  - Cubes sit in rows of 5. Ten cubes in "Make a ten" are now a full ten-frame shape before they slide into a stick.
  - The "make a new ten" slide still lands on the right spot, even when the new stick starts row 2 (`stickPos(t0)`).
  - The tens and ones rings cover both rows.
  - Unit 3's paired rows keep one row each, with a gap after every 5, so the one-to-one pairs still line up (`MovingPictures.tsx:376-402`). `BlocksPair`'s scale formula was updated to match (`BlocksPair.tsx:41`).
  - The big group of 10 sticks (100) is unchanged.
- **Color-matched words in Units 1 and 2 are right:**
  - "tens", "a ten", "sticks" and the tens value are blue; "ones", "1 one", "cubes" and the ones value are orange.
  - "one row" and lone "ten" stay plain, and no answer is revealed by a color.
  - Build 70's dashed empty spot is orange, like "0 ones".
  - Tests import nothing from `colorWords` (checked every `*Test.tsx` import), so Tests stay plain.
- **Round 2's voice work holds up:**
  - One loop talks, and a caption never cuts off another picture's caption.
  - Look-here replays wait for the line and talk again in MG2 loops.
  - "Watch first" is per student and covers MG2's loop units.
  - The tap reminder on the greyed Check works without hushing anything.
- **MG2 Unit 5's new middle step** makes "break apart the 7" a typed step before the total. That's a good "finish the problem" step, and its picture gives nothing away.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`)

- *(Source: MG1 animation review round 3, 2026-12-01; scope: all labs with spoken captions.)* Add to "Shared animation kit → Quiet when the student works": "Only a real tap hushes a picture: turning sound on, the read-aloud toolbar, and a finger that scrolls the page never do."
- *(Same source; scope: all labs; add to "Color-matched words and chunk by 5".)* "A part that is moved, added or taken away uses the third tone (violet), never the other part's color: in place value, orange always means ones. Controls (steppers, tabs) follow the same code: a 'Tens' stepper is never orange."
- *(Same source; scope: all labs; add to "Color-matched words".)* "Color a unit everywhere outside Tests, or nowhere: Explore lines, every CFU prompt, and Practice story, prompt, Show me and wrap-up. Spot-check one problem per bucket."
- *(Source: MG2 Unit 5, Mr. Lee 2026-12-01; scope: K–5; add to the try-me buttons section.)* "An Explore with a section switch (Segmented that changes which pictures show) glows its first unvisited section, through the shared try-me glow (one glow at a time), not a unit-level style."
- *(Source: MG1 round 3 C3-11; scope: all labs; only if Mr. Lee approves the KCheck change.)* Replace "Check feedback lines … can't be colored yet" with: "Check feedback lines (nudge, why, show-it, praise) are colored like the prompt."

## 8. What I could not check

- **On a device:** real iPad behavior: that a touch-scroll fires `pointerdown` and hushes the carousel (C3-02), timer-started speech (C2-08), and which MG2 picture gets the voice after a stepper tap.
- **Visually:** how the rows of 5 look at iPad portrait size. For example, Unit 4's CFU check 3 picture (7 sticks) is now two rows high. Also how the colored words read on screen, and the MG2 section glow next to the try-me glow. No screenshots were taken this round.
- **With children:** how K–1 children respond to the color code.
