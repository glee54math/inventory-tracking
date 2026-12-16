# Scratch paper: engine integration + MG8 Factors pilot (2026-12-15)

Scratch paper is now in the math-lab engine, and it is turned on only for **MG8 Factors, Multiples & Patterns, Units 2–3** (Factor Pairs, Prime or Composite):
- in Practice;
- in the Check for Understanding;
- in their Unit Tests;
- in the Module Test questions that come from those two units (this was simple, so it is done).

Every other lab and unit renders exactly as before. The engine only adds the tabs where a lab wraps a place in a `ScratchScope`, and today only this lab's shell does that, for units with `scratch: true`.

## How it behaves (Mr. Lee's decisions)

- **Where it shows:** Practice, the Check and Tests.
- **Mental math:** off for the kinds listed below.
- **When it clears:** only on New problem / Next problem / Try one like it (a new problem key). It never clears between steps.
  - On a Check card it is one pad per question, kept for all of that question's follow-up steps.
  - On a Test it is one pad per question. "← Previous question" brings that question's drawing back.
- **Look here:** a wrong try brings the 🖼 Picture tab back, and the drawing is kept.
  - On a Check card, a right tap's replay also shows the Picture tab.
  - With no picture on screen yet, the Scratch tab stays open.
- **One-column screens (≤ 1040 px wide: iPad portrait and 1024×768):**
  - The ✏️ Scratch paper tab opens the **bottom sheet** by default.
  - The tab stays in the column. "↩ Put back" moves the paper into the column, and from then on the tab opens it there.
- **Check cards and Tests:** the paper in the column is as tall as the picture, at least 300 px.
  - A Test question with no picture shows only the Scratch tab, which opens the paper in place on wide screens and the sheet on one column.
  - On a wide screen, a no-picture Test question's paper pushes the question down by the paper's height (about 300 px). It doesn't cover anything. The torn-out card or the sheet avoid this.
- **Placement is kept:** a torn-out card or a sheet stays where it is for the next Practice problem or Test question.
- **One at a time:** only one pad is out at a time (several Check cards each have their own).
- **Saving:** every used pad is saved with `level: "MG8"`, `labId: "MG8_FactorsMultiplesAndPatternsLab"`, `unit` (`factorPairs` / `primeComposite` / `module`), `kind`, `part` (`practice` / `check` / `test`) and the problem text.
  - A checkpoint is saved on every graded try, on Show me, and when a Test answer is recorded.
  - A failed save is caught and never shown. It warns only on the dev server.

## Mental-math kinds (no scratch paper)

| Place | Kind | Why |
|---|---|---|
| Unit 2 Practice | **Factor or multiple?** (the words: "Which is true?", "n is a ☐ of a", "c × ☐ = n" for a product of two 1-digit numbers) | Vocabulary plus a times fact. |
| Unit 2 Practice + Test | **"Is d a factor of n?"** when n ÷ d is 10 or less | A times-table fact. When the quotient is past 10 (e.g. 96 ÷ 7), it is work, so the pad is on. The flag is set per draw (`isFactorPad` in `lib/fmLogic.ts`). |
| Unit 2 Test | **wordsQ** ("a × b = n. Which is true?" + "c × ☐ = n") | Same as the Practice words. |
| Unit 2 Check | Q1 (18 in 3 rows; product / factors / factor pair; "6 has ☐ factor pairs") and Q4 (5 × 6 = 30: multiple or factor; "3 × ☐ = 30") | The words and times facts. |
| Unit 3 Practice + Test | **1 and 2** (the claims about 1 and 2 and their follow-ups) | Facts to know. |
| Unit 3 Check | Q1 (Is 1 prime, composite or neither; how many factors 1 has) and Q4's "How many primes from 1 to 20?" | Facts. Q4's tap-the-primes grid is the lab's own `TapSetCheck` and has no picture column, so it never had a pad. |

**Scratch paper ON:**
- **Unit 2:**
  - Practice: Factor pairs (the step-by-step list and the whole list), Did Maya find them all?, How many?, and the big "Is d a factor of n?" draws.
  - Check: Q2 (the list of 20) and Q3 (Maya's list of 40, 40 ÷ 7).
  - Test: partner, wholeList, isFactor (big), count, Maya.
- **Unit 3:**
  - Practice: Prime or composite?, Is Ben right?, Sort, Sieve.
  - Check: Q2 (Is 29 prime?) and Q3 (39).
  - Test: pc, Ben, sort.
- **Module Test:** the same Unit 2–3 questions. Units 1 and 4 questions have no pad.

## Click paths for Mr. Lee

1. **Practice, Unit 2 (drawing kept across steps, Look here):**
   - Go to MG8 → Factors, Multiples & Patterns → 2 Factor Pairs → Practice → **How many?**
   - Tap **✏️ Scratch paper** (on a portrait iPad it opens as the bottom sheet) and draw.
   - Answer step 1: the drawing stays.
   - Type a wrong number on step 2: 👀 Look here and the 🖼 Picture tab come back. Tap Scratch paper again and the drawing is still there.
   - Finish, then tap **Try one like it** / **Next problem**: the pad is clean.
2. **The sieve:** 3 Prime or Composite → Practice → **Sieve**.
   - The chart stays the whole problem.
   - In landscape, hold the Scratch tab and drag it out as a card to see the chart and the paper together. In portrait, the sheet sits under the chart.
3. **Mental math:** 3 Prime or Composite → Practice → **1 and 2**. No tabs.
   - Also: 2 Factor Pairs → Practice → **Factor or multiple?** No tabs (except the big "Is d a factor of n?" draws).
4. **Check:** 2 Factor Pairs → Explore → **Check for Understanding**.
   - Q1 has no tab (mental math).
   - After Q1, Q2 (the list of 20) has the Scratch tab. Tap ✗ on Try 1 and the Picture tab comes back with the ring.
5. **Unit Test:** 2 Factor Pairs → **Test**.
   - A question like "5 is a factor of 80. What is the other factor?" has only a ✏️ Scratch paper tab.
   - "Which is true?" has none.
   - Draw, tap Next question, then "← Previous question": the drawing is back.
6. **Module Test:** 📝 Module Test. Only the Factor Pairs and Prime or Composite questions have the tab.
7. **Any other lab** (e.g. MG8 Dividing Bigger Numbers): no tab anywhere.

## Files changed

**Shared (opt-in and additive; logged in `SHARED_FIXES_LOG.md`):**
- `shared/components/scratch/scratchScope.ts` (**new**): `ScratchScope`, `scopeAllows`, `useCheckScratch`, `CheckPadKey`.
- `shared/components/scratch/PictureWithScratch.tsx`: one-column opens the sheet by default; `fitPicture`; `rememberPlace`; one pad out at a time.
- `shared/components/scratch/useScratchSession.ts`: a recent pad comes back with its key.
- `shared/components/scratch/scratchTypes.ts`: `ScratchKindFlag.kind`.
- `shared/components/scratch/scratch.css`: an open paper widens a picture box that hugs its picture.
- `shared/components/scratch/index.ts`: exports and the README note.
- `shared/engine/StepProblem.tsx`: the picture column wrapper and checkpoints.
- `shared/engine/UnitTest.tsx`: a pad per question, the no-picture mode, checkpoints.
- `shared/engine/types.ts`: `Problem.scratch`, `ProblemType.scratch`, `TestQuestion.scratch`.
- `shared/units/types.ts`: `Unit.scratch`.
- `shared/components/KCheck.tsx`: `PictureBox` `scratch` / `showKey`, the `scratch` prop on `TypeCheck` and `PickCheck`, follow-up checkpoints.
- `shared/components/StepLines.tsx`: `BoardCheck` `scratch` prop and checkpoints.

**MG8 Factors (the pilot):**
- `MG8/MG8_FactorsMultiplesAndPatternsLab.tsx`: scopes for the Check, Practice, the Unit Test and the Module Test (`onlyFlagged`).
- `MG8/FactorsMultiplesAndPatternsLab/lib/fmLogic.ts`: `SCRATCH`, `MENTAL`, `isFactorPad`, `padQ`.
- `units/FactorPairs.tsx`: `scratch: true`; the mental-math marks on the Check and Practice.
- `units/PrimeComposite.tsx`: the same.
- `units/FactorPairsTest.tsx` and `units/PrimeCompositeTest.tsx`: every question flagged.

**Docs:**
- `src/pages/admin-glossary/glossaryData.ts`: the "Scratch paper" entry.
- `.claude/agents/math-lab-builder.md`: how to mark a kind as mental math; scratch paper is opt-in per lab (Mr. Lee 2026-12-15; grades 3 up during the pilot).
- `_planning/reviews/SHARED_FIXES_LOG.md`.

## Verification

- **Checks:**
  - `npx tsc --noEmit -p tsconfig.app.json`: clean.
  - eslint on every touched file: 0 errors (only the warnings that were already there).
  - `npx vite build`: built.
  - `scratchRecord.test.ts`: passes.
- **Headless Edge** (CDP, Node 22, dev server, a temporary harness, now deleted) at 1366×1024, 1180×820, 1133×744, 1024×768, 820×1180 and 768×1024. All passed at every size (`screenshots-factors/_report.json`, no console errors). Screenshots are `screenshots-factors/{size}-{nn}-{state}.png`.

| Check | Result |
|---|---|
| Unit 2 Practice: draw, answer step 1 | The drawing is the same at step 2 (same ink pixel count). |
| A wrong answer | Look here shows with the 🖼 Picture tab on; the Scratch tab still has the same drawing. |
| Next problem / Try one like it | A clean pad (0 ink). |
| No layout jump | The question column's x with the pad closed vs open: 0 px at every size (two columns: the paper in the column; one column: the sheet). |
| Unit 3 Sieve | The chart is there before and after, and the scratch paper draws. On one column, the chart stays visible above the sheet. |
| Mental-math kind (1 and 2) | 0 tabs. |
| Unit 2 Check | Q1: 0 tabs. Q2: the tab; draw, then a wrong ✗ tap: the Picture tab and the ring come back, and the drawing is kept. |
| Unit 2 Test | Q1 (partner): only the Scratch tab, and the paper opens. Q2 ("Which is true?", mental): no tab. "← Previous question": the drawing is back. |
| MG8 Dividing Bigger Numbers | Practice and Test: 0 scratch elements. |

- **Not tested:** a real iPad, and a signed-in student's Firestore write. There is no student login in a headless run, so the save path itself didn't run. It is the same `saveScratch` as the build, which catches every error.
- **Noticed:** on a Check, a scratch-on PickCheck with no picture yet now shows a small picture box with only the Scratch tab (Unit 2 Q3, before a miss).

## What still needs the Firestore rule

Saving goes to `students/{location}/students/{studentId}/scratchPads/{autoId}`. Until the rule is live, every save fails quietly and nothing is stored. Students see no difference.

Check the live rules in the Firebase console. If students can already write under `students/{location}/students/{id}/{document=**}`, nothing is needed. Otherwise add this next to the moduleProgress rule (the same note is at the top of `scratchSave.ts`):

```
match /students/{location}/students/{studentId}/scratchPads/{padId} {
  allow create, update: if <same check the moduleProgress writes use>
                        && request.resource.data.v == 1;
  allow read: if <admin / Mr. Lee check>;
  allow delete: if false;
}
```

A teacher view of the saved pads (replaying the strokes) is still to be built.
