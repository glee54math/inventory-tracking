# MG1 Place Value to 120: Explore animations, round 2 merged fix list (2026-12-01)

Sources: `anim-round-2-curriculum.md` (0 Blocker, 2 Major, 6 Minor, 3 Polish) and
`anim-round-2-english.md` (0 Blocker, 1 Major (MG2), 5 Minor, 4 Polish). Round 1: 20 fixed,
2 fixed with new problems (spoken captions, E1-04), 0 not fixed.

## Mr. Lee's decision (2026-12-01)
- **C2-05 → Fix:** MG2 Units 1–6 "Watch first": the Check waits until the unit's first
  looping Explore picture has played through once (first visit only, per student, skipped
  with reduced motion). Same shared gate as MG1.

## Fix list
| ID(s) | Sev | Where | Problem | Decision | Change |
|---|---|---|---|---|---|
| C2-01 | Major | shared/anim ExploreCarousel, voice.tsx | Carousel talks through the whole first pass, over the student | Fix | Any tap in Explore/Check outside the carousel silences the rest of that pass; Play, a tab or Look here turns it back on. |
| C2-03 + C2-07 | Major + Minor | shared voice, ExploreArea | Several looping pictures take turns talking / cut each other off; one caption pauses every picture incl. a Check show-it | Fix | Only the picture the student is using (last tapped / on screen and focused; default: the first one) talks; a caption never interrupts another; a picture waits only for its own caption. |
| E2-16 | Major | MG2 count-on/back captions (~20 places) | Voice re-reads the growing list at every hop | Fix | Caption gets optional spoken text separate from shown text; speak only the newest number (as MG1). |
| C2-02 + E2-10 | Minor | Look-here replay | First captions dropped while the Look-here line is read | Fix | Replay waits for the Look-here line to finish. |
| C2-04 | Minor | MG2 U1, U2, U5 | Look-here replays silent (captions "already said") | Fix | Look here resets the said-once memory for that picture. |
| C2-06 | Minor | Watch first | Remembered per iPad, not per student | Fix | Student id in the saved key. |
| C2-08 | Minor (Unverified) | voice | iPad may block timer-started speech; steps then wait 8 s | Fix (safety) | If speech hasn't started within ~1 s, don't wait for it. |
| C2-09 + E2-11 | Polish/Minor | Watch first note | Not spoken; tapping grey Check does nothing | Fix | Tapping the greyed Check speaks "Watch first." and points at the carousel. |
| C2-10 | Polish | glossary | 10–15 s wording | Fix | "about 15–20 s". |
| C2-11 | Polish | MG1 | Unused pointer targets | Fix | Remove. |
| E2-07 | Minor | MG1 U3 | "Look at the ones." twice | Fix | First caption "Same tens." |
| E2-08 | Minor | MG1 U3 | "Tens come first." means two things | Fix | "36 has more ones. But 63 has more tens." |
| E2-09 | Minor | MG1 U3 | "53 and 53. Which is bigger?" | Fix | "Is one bigger?" |
| E2-12, E2-13, E2-14, E2-15 | Polish | MG1 | Speech/label polish | Fix | As in the English report. |

## Proposed rules (Stage 6)
See both reports (say only what is new in each spoken step; a caption's question allows "the same"; four curriculum proposals).
