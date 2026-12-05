# MG2 Unit 7 — step round 1 merged fix list (2026-12-04)

Sources: `step-round-1-curriculum.md` (M7C1-nn), `step-round-1-english.md` (M7E1-nn).
Mr. Lee was away; calls made from the saved rules are marked **[decided while away]**.
Nothing committed.

Note for the reviewers: the `StepCarousel` opening-pass change in `shared/anim/StepFramePlayer.tsx`
(extra tabs play once after the pair) was made by the lead for MG5 (SC1-01), on purpose, and
applies to MG5 Extending too. Not part of this unit.

## Fix
1. **M7C1-01 (Major)** 5 + 38: the swap must act out whenever step 1 is shown from a fresh or
   jumped state (Look here onto an unplayed tab, Start over, Play again, tab tap). Fix the mode
   logic (`StepListPlayer.tsx` ~129-132): jumping to a step shows the picture *at the start* of
   that step and the step's motion plays when it is played; a paused jump shows the step's end
   state consistently with the caption. Pick one rule and apply it to every step.
2. **M7C1-02 (Major)** A Look here must not start the step's motion until the scroll and the
   "Look here" line are done (wait like the step player's `whenIdle` / `PLAY_AFTER_SCROLL_MS`),
   then play the step and read it.
3. **M7C1-03 (Major)** A tap in the Check must stop the opening pass so no second picture starts
   on its own (only one picture moves; answer 5A). The picture that is playing may finish its
   current example silently, as in `StepCarousel`; it must not move on to the next tab.
4. **M7E1-01 (Major)** Check 2 Look-here line "Look here. Watch the ten fill." lands on a step
   where nothing fills: "Look here. See the empty boxes." (or retarget so line and step agree).
5. **M7E1-02** "So 24 + 9" Look-here line repeats the step: "Look here. Watch the rest go in."
6. **M7E1-03** Check 3 Look-here line quotes step 1 but lands on step 2: "Look here. Watch the
   ones make 10." (or line and step otherwise agree).
7. **M7E1-04** 36 + 4: merge steps 3–4 into "The 4 fill the ten. 0 are left." Re-check every
   Look-here / show-it / Show me index into 36 + 4 after the merge.
8. **M7E1-05** "3 more." → "3 more go in."
9. **M7E1-06** 5 + 38 step 1: "5 + 38. Keep the bigger number whole: 38." (line shows 5 + 38
   first; must still match the swap motion from item 1).
10. **M7E1-07** "Your numbers" with a first number like 30: steps 2 and 3 both say "5 ones." →
    step 2 "The 5 go in."
11. **M7E1-09 / -10 / -11 (Polish)** as the English report suggests ("Start with"/"Keep" back to
    back; "Tens, then ones." gets a verb; step and Check say the same "make a new ten" words).
12. **M7E1-12** vocabulary list: add the new caption, Look-here lines and the player buttons'
    words (Start over, Back, Play, Pause, Next).
13. **Minor (curriculum, not Ask user)**: reduced motion shows the problem's start picture for a
    one-step show-it / Show me → show the step's end state; Watch first never opens if the student
    taps Next through every step → reaching the last step by any means counts as watched;
    "Your numbers" with 4+ hops says the result before the cubes land → the step waits for the
    hops before reading the result.
14. **Lint** `MG2/.../diagrams/StoryAnimations.tsx` imports `useSteps` but doesn't use it: remove
    the unused import.
15. **Color check** (English, out of lane): caption numbers looked black in
    `all-steps-38-5-ones-1280.png`; confirm the captions color-match the picture in the real lab
    styles (harness may lack the lab root class). Fix if they really are black.

## Not fixed: for Mr. Lee
- **M7C1-04** In Ones first, the Keep box's big number goes stale ("30 + 13" over 38, "50 + 2"
  over 47). It was there before today; the step player now pauses on those frames.
- **M7C1-05** The opening pass is ~4 minutes on Slow and stops at the first tap in the Check, so
  most students never see the 38 + 5 pair. Option: open on the 38 + 5 pair.
- **M7C1-09/-10/-11** Show-it buttons make the K–1 Check card tall; 7 steps per way for K–1;
  Check 2b ("9 is 6 and how many more?") could point at 36 + 4 step 3.
- **M7E1-08** Look-here lines don't name their problem (an MG5 rule); in K–1 it adds 3–4 words.
- Rule proposals (Look-here line + its step must not repeat or contradict each other): at wrap-up.
