# MG3 Measurement, Time and Data, round 1 merged fix list (2026-12-02)

Sources: `anim-round-1-curriculum.md` (0 Blocker, 9 Major, 8 Minor, 4 Polish) and
`anim-round-1-english.md` (2 Blocker, 8 Major, 12 Minor, 4 Polish).

## Decided by Claude while Mr. Lee is away (2026-12-02) — all pending his OK
Based on his earlier decisions in MK1–MK4 / MG1–MG2 (fix older text now; ≥40% typed; twins;
count on; color parts; one word per idea).
1. **Unit 3 Q5 (E1-04 + C1-11):** "Finish the time: 11:☐" (answer 30); the moving clock adds
   "Half past 5. We write 5:30." Wrong-answer replies never state the answer.
2. **Unit 1 typed questions (C1-03, C1-04):** use the shared block rods (MK3's) for the typed
   parts: "How many blocks longer?" (count the extras after lining up); Q4's string compare is
   redrawn so the string is really needed (lengths too close to judge by eye). No typed bar
   names.
3. **Unit 2 "marks" (E1-16 + C1-07):** drop "marks". The typed step counts tiles in Explore's
   slide-together / pull-apart recount ("Count the tiles.").
4. **Unit 4 (C1-14, C1-16):** "in all" counts on in the picture (7 … then 8, 9 … 14) with the
   labels matching; add "fewer" to Explore and the Check (Test already asks it). "Match them
   up." not "Line them up."
5. **Twins (C1-12, curriculum point 7):** every twin keeps the trap and puts its answer on the
   button tapped wrong (as MK3); fix the KCheck follow-up shown after a twin (C1-08,
   `KCheck.tsx:227`: a twin without its own `then` must not show the original's steps).
6. **Practice / Test / shell owed (C1-10, C1-18, C1-19, C1-20, E1-02):** as in MK1 ("fix older
   text now"): Practice and Test use "short hand / long hand" (Test: "Drag the short hand"),
   "on top" not overlap, no "unit tiles"/"category"; rewrite Practice/Test text to grade-1
   English (≤10-word sentences, no dash asides, no later-grade words, no "if… were added",
   no ">" between names); colors on Practice (not Test); shell gets "Try one like it";
   Unit 1 Practice gets a typed step.
7. **E1-23:** the data group "Stars" → "Hearts" (stars are the reward).
8. **E1-03:** plainer unit titles shown to students (ids unchanged), e.g. "Charts and Data".

## Fix list
| ID(s) | Sev | Where | Change |
|---|---|---|---|
| E1-04, C1-11 | Blocker/Minor | U3 Q5 | Decision 1 |
| E1-16, C1-07 | Blocker/Major | U2 | Decision 3 |
| C1-01 | Major | U1 Explore | Explore uses things not in the Check; captions don't answer Q2-twin/Q4; no contradiction of Q2 |
| C1-02 | Major | U1 Q2 twin | The twin keeps the trap (the longer one does not stick out) |
| C1-03, C1-04 | Major | U1 | Decision 2 |
| C1-14 | Major | U4 | Decision 4 |
| C1-10, C1-18, C1-19, C1-20, E1-02 | Major (owed) | Practice/Test/shell | Decision 6 |
| E1-01 | Major | word-only buttons | Put the choices in the prompt so they're spoken |
| E1-05 | Major | 7 places | "is not on 9 yet" / "The hour is still 8." |
| E1-06 | Major | U3 twin | No "minutes" in the twin; "Which hand is long?" style |
| E1-12, E1-13, E1-18 | Major | U1/U2 prompts | "Which one is shortest? Type its number." → replaced by decision 2 where typed; "Which is longer, the ribbon or the key?"; "Which one has the tiles end to end?" |
| E1-17 | Major | U2 caption | "None on top." |
| C1-05 | Minor | U3 Q3 | First miss changes the picture (point at the short hand) |
| C1-08 | Minor | KCheck twin follow-up | Decision 5 |
| C1-09 | Minor | U2 tiles animation | Tiles slide (not pop), stay inside the picture |
| C1-12 | Minor | U3 Q4 twin | Decision 5 |
| C1-15 | Minor | U4 sort pile | Whole pile visible; things slide into their row |
| other Minor / Polish | — | — | As in the reports; E1-23, E1-03 per decisions 7–8 |
