# Button styles: MG2 only, or every lab? (investigation, 2026-11-30)

**Question (Mr. Lee):** "I recall that we added some stylistic changes about the buttons in MG2. Is the change only on MG2? Is there a way to extract the code to make it a style across ALL labs so that it's future proof (making new labs, adjusting old labs)?"

**Short answer:** Yes, the change is only in MG2. Yes, it can be moved into the shared files so every lab gets it, including new labs. It is a medium-sized job: about 40 lab shells need a 3-line change each, plus 4–6 shared files. The plan and the decisions you need to make are below. Nothing has been changed yet. This is a read-only report.

Links are relative to this file. `math-levels/` = `pel-sr-ims/src/pages/math-levels/`.

---

## 1. What changed in MG2

### 1a. "Try me" Explore buttons (the main change)
- **When:** your request on 2026-11-28 ("option B"). Built in commit `d70fa3b` (2026-11-28), while this lab was still called **MG1**. Moved to the MG2 folder by the swap commit `a89ac7b` (2026-11-29). Logged in the MG2 review summary ([summary.md:55](../MG2_AdditionAndSubtractionWithin20Lab/summary.md)) and in the glossary ("Try-me buttons", [glossaryData.ts:211](../../../../admin-glossary/glossaryData.ts), levels: MG2).
- **What a student sees (Explore tab only):**
  1. **Raised buttons.** Every action button in Explore has a thick colored "ledge" under it, rounded corners (not a pill) and bold text. When tapped, it **presses down** like a real key.
  2. **One soft glow.** The first button the student has not tried yet pulses with a soft green halo (no bouncing). After the tap, the glow moves to the next untried button. When all are tried, nothing glows.
  3. **A small ✓** appears after the label on outline buttons that were already tried.
  4. **Grayed-out buttons** lose the ledge.
  5. **No glow** while a picture is playing (a "⏹️ Stop" button is showing), or if the iPad has "Reduce Motion" on.
  6. **Not touched:** the Check for Understanding box and its buttons, the "Check for Understanding" toggle, and the footer button ("Go to Practice"). Practice and Test buttons are not changed.
- **Where to see it:** MG2 → Unit 1 "Counting On and Counting Back" → Explore → "🔄 Swap" and "🐸 One hop" (one of them glows). Also Unit 2 "Making Ten" → Explore → "➡️ Move one over / ⬅️ Move one back", and Unit 3 → Explore → "▶️ Play / ⏹️ Stop" (the glow pauses while it plays).
- **The code (two parts):**
  - The behavior (which button glows, which are tried): [MG2/AdditionAndSubtractionWithin20Lab/tryMe.ts:18–69](../../../MG2/AdditionAndSubtractionWithin20Lab/tryMe.ts). It works on whatever buttons are on screen, so no unit file had to change. It looks for `button.btn` inside Explore. It skips the CFU box (`.align-stack-wrap`, `.align-drill`), the footer (`.panel-foot`) and any button whose words are "Check for Understanding".
  - The look: [MG2_AdditionAndSubtractionWithin20Lab_styles.css:210–252](../../../MG2/MG2_AdditionAndSubtractionWithin20Lab_styles.css) (classes `try-btn`, `try-next`, `try-done`, animation `as20TryGlow`). Every rule starts with `.as20-lab`, which is MG2's own name, so **no other lab can use it as written**.
  - Turned on in the MG2 shell: import at [MG2_AdditionAndSubtractionWithin20Lab.tsx:18](../../../MG2/MG2_AdditionAndSubtractionWithin20Lab.tsx), hook at `:171–173`, and the Explore wrapper `<div ref={exploreRef}>` at `:306`.

### 1b. Emoji + word on Explore buttons (a writing rule, not a style)
This came in the same commit. MG2's Explore buttons were relabeled "🔄 Swap", "🐸 One hop", "▶️ Play", and so on (e.g. [CountingOnAndBack.tsx:315, :373](../../../MG2/AdditionAndSubtractionWithin20Lab/units/CountingOnAndBack.tsx)). This is already a builder rule for all new labs ([math-lab-builder.md:524](../../../../../../.claude/agents/math-lab-builder.md), "Buttons pair an emoji or icon with a word"). Older labs only get it when they are reviewed. It is text in each unit, so it can't be "extracted" into a style.

### 1c. Room above the read-aloud bar (related, MG2 only)
[MG2 styles :254–261](../../../MG2/MG2_AdditionAndSubtractionWithin20Lab_styles.css) adds extra space at the bottom of Explore and Practice. That way the last CFU picture and the "Show hint" / "Check" buttons can scroll up above the Read-to-me bar. The comment says "MG2 only — the shared toolbar is unchanged". Every lab has the same bar, so this is a good candidate to share too (see step 5).

### 1d. Older, smaller per-lab tweak (not new)
The `.as20-lab .choice` rule makes answer buttons bigger, with a thicker 3px border and rounder corners ([MG2 styles :99–107](../../../MG2/MG2_AdditionAndSubtractionWithin20Lab_styles.css)). It dates from the first build of the Grade 1 labs (commit `42285f9`, 2026-10-29). Nine other labs have copies of it (section 2).

The shared file [lab-base.css](../../../shared/styles/lab-base.css) was **not** changed for buttons in any of the recent MG1/MG2 commits (`d70fa3b`, `a89ac7b`, `0205176`).

---

## 2. Which labs have it

### "Try me" buttons
| Has it | Doesn't have it |
|---|---|
| **MG2** Add, Take Away, and Make 10 | Every other lab: MK1, MK2, MK3, MK4, MG1, MG3, MG4, MG5 (×5), MG6 (×3), MG7 (×4), MG8 (×5), MG9 (×6), MG10 (×3), MG11 (×3), MM1 (×3) |

So **1 of 40 labs** has it. In the other labs, Explore buttons use the shared default look: flat pills, either filled green or outlined in light tan, with no glow ([lab-base.css:448–494](../../../shared/styles/lab-base.css)). K–1 labs get a bigger size of the same look (`:1546–1550`).

### The bigger "choice" answer button (copied per lab, 10 copies)
The same 3 lines are pasted into each lab's own stylesheet:
- `font-size: 18px`: MK1 [:89](../../../MK1/MK1_CountingAndCardinalityLab_styles.css), MK2 [:90](../../../MK2/MK2_AdditionSubtractionAndTeenNumbersLab_styles.css), MK3 [:91](../../../MK3/MK3_MeasurementAndClassifyingLab_styles.css), MK4 [:89](../../../MK4/MK4_ShapesLab_styles.css), MG1 [:89](../../../MG1/MG1_PlaceValueTo120Lab_styles.css), MG2 [:103](../../../MG2/MG2_AdditionAndSubtractionWithin20Lab_styles.css), MG5 Even/Odd & Arrays [:89](../../../MG5/MG5_EvenOddAndArraysLab_styles.css)
- `font-size: 17px` (drift): MG3 [:91](../../../MG3/MG3_MeasurementTimeAndDataLab_styles.css), MG5 Measurement, Money & Data [:89](../../../MG5/MG5_MeasurementMoneyAndDataLab_styles.css), MG7 Time, Measurement & Data [:90](../../../MG7/MG7_TimeMeasurementAndDataLab_styles.css)
- No copy: MG4 and all MG6+ labs.

Hidden detail: in the K–1 labs (the ones with `lab-early`), the shared rule `.lab-base.lab-early .choice` (19px, [lab-base.css:1552](../../../shared/styles/lab-base.css)) is stronger than the per-lab rule. So the per-lab 18px **does nothing** there, and only the thicker border and rounder corners show. In MG3, MG5 and MG7 (no `lab-early`), the 17px or 18px does apply.

### Labs outside the shared system
- **MG11 Geometry** (`geometry-lab`, no `lab-base`) has its own full button set ([MG11_GeometryLab_styles.css:86–92, :192–207, :264–266](../../../MG11/MG11_GeometryLab_styles.css)).
- **MG11 Powers of Ten** is built with Tailwind classes ([MG11_PowersOfTen_styles.ts](../../../MG11/MG11_PowersOfTen_styles.ts)), with no `lab-base`.

These two labs would **not** pick up a shared change unless they are moved onto `lab-base`, which is a separate, bigger job.

---

## 3. How button styles are organized today

| Layer | Where | What it holds |
|---|---|---|
| Shared base (all 38 `lab-base` labs) | [lab-base.css](../../../shared/styles/lab-base.css) | `.btn` pill `:448`, `.btn.primary` `:456`, `.btn.ghost` `:482`, `.btn.ghost.pressed` (purple) `:491`, `.btn.big` `:477`, `.choice` `:899` (hover only with a mouse, `:912`), `.choice.tried` `:1480`, picture choices `.choice-pic` `:1701–1711`, tap-select `:1487+`, stepper `:532`, segmented `:623`, number pad `:1640+` |
| Shared K–1 sizes | lab-base.css `.lab-early` block `:1542–1578` | Taller buttons (48px), bigger choices (56px, 19px text), bigger answer boxes, stepper, "Show me" |
| Shared components | `shared/engine/StepProblem.tsx:612–713`, `UnitTest.tsx:218–258`, `KCheck.tsx:244, :331`, `CfuQuestion.tsx:350, :385` | These use the shared class names (`btn primary`, `btn ghost`, `choice`). This part is in good shape. |
| **Inline style (hard to change)** | [CfuPointers.tsx:119–133](../../../shared/components/CfuPointers.tsx) | The orange "Look here" button. Its size, color (#f59e0b) and pulse animation are all written into the component, so dark mode and per-lab colors don't apply. |
| **Inline style, copied about 100 times** | unit files, e.g. [MK1 CountingOnAndForward.tsx:143–144](../../../MK1/CountingAndCardinalityLab/units/CountingOnAndForward.tsx) | The "Check for Understanding" toggle turns green when open through `style={{ background: "var(--good-soft)", borderColor: "var(--good)" }}`. That exact line appears **101 times** across 92 unit files. |
| Per-lab files | `{Lab}_styles.css` | Mostly colors (the lab's palette). Button rules: the `.choice` copy (10 labs, above). The `.btn.ghost.pressed` rule is **green** instead of the shared purple in 7 labs: MG6 Fractions Foundations `:128`, MG8 Angles `:127`, MG9 Decimals `:128`, MG9 Fraction Operations `:129`, and the 3 MG10 labs `:126–132`. MG2 also has its try-me block. |

**Drift found:**
1. Answer-button text is 17px, 18px or 19px depending on the lab (section 2).
2. A "pressed" outline button is purple in most labs and green in 7.
3. The try-me look exists only under MG2's name.
4. "Look here" can't follow a lab's colors or dark mode, because its style is inline.
5. Your rule puts MG3 and MG4 in the K–1 group (memory: K–1 = MK1–MK4 + MG1–MG4). But their shells don't have `lab-early`: [MG3 shell](../../../MG3/MG3_MeasurementTimeAndDataLab.tsx) has `"mtd-lab lab-base"` and [MG4 shell](../../../MG4/MG4_ShapesAndFractionsIntroLab.tsx) has `"safi-lab lab-base"`. So they get the smaller older-grade buttons. Only MK1–MK4, MG1 and MG2 have `lab-early`.

---

## 4. The plan: one shared button style for all labs

### Step 1: Move the "try me" behavior to the shared folder
- Move `MG2/AdditionAndSubtractionWithin20Lab/tryMe.ts` → `shared/engine/tryMe.ts` (same code).
- Make the "skip this button" rule sturdier. Besides the current class and text checks, also skip anything marked `data-no-tryme`. Give the CFU toggle a class (see step 4) instead of matching its English words.
- Better still, add a tiny shared wrapper `<ExploreArea>` (in `shared/engine/`) that holds the ref and calls the hook. Then each shell only swaps one line, and later changes happen in one place.

### Step 2: Move the look into lab-base.css
- Copy MG2 styles `:210–252` into lab-base.css, renaming `.as20-lab` → `.lab-base` and `as20TryGlow` → `labTryGlow`. The look already uses each lab's own colors (`--qa`, `--qa-text`, `--card`, `--line`, `--muted`), so it automatically matches each lab's palette and dark mode.
- Delete the block from MG2's stylesheet.

### Step 3: Turn it on in every lab shell
- Change the 37 other shells (all `lab-base` labs except MG2): wrap `<unit.Explore …/>` in the shared wrapper, or add `useRef` + `useTryMeButtons` the way MG2 does (`:171–173, :306`). That is about 3 lines per shell.
- MG8 Factors, Multiples & Patterns has three `<unit.Explore>` spots ([shell :234–241](../../../MG8/MG8_FactorsMultiplesAndPatternsLab.tsx)). Wrap their parent instead.

### Step 4: Clean up the copies
- **Choice buttons:** add `border-width: 3px; border-radius: var(--radius-lg)` to the shared `.lab-base.lab-early .choice` rule. Then remove the per-lab `.choice` block, which no longer does anything, from MK1, MK2, MK3, MK4, MG1 and MG2 (6 files). What happens in MG3, MG5 ×2 and MG7 Time depends on your decision B.
- **Pressed buttons:** pick one color (decision C) and remove the 7 per-lab `.btn.ghost.pressed` copies. Or keep them, if green is on purpose in those labs.
- **CFU toggle (optional, biggest cleanup):** add a shared class (e.g. `.btn.ghost.cfu-toggle.on`) and replace the 101 inline copies. It touches many files, but each change is mechanical. It can also be done later, lab by lab, during reviews.
- **"Look here" button (optional):** move its inline style from `CfuPointers.tsx:126–133` into lab-base.css (`.cfu-look-here-btn`). The look stays the same, but it becomes adjustable in one place.

### Step 5: Share the read-aloud room (recommended)
Move MG2 `:254–261` into lab-base.css as a rule on the Explore and Practice panels. To do that, either give every shell's panels a shared class such as `lab-explore` / `lab-practice`, or apply it to `.lab-base .panel`. Every lab has the same bottom bar, so every lab can have a last button hidden behind it.

### Step 6: Make it automatic for new labs (future-proof)
- **Builder rule** in [.claude/agents/math-lab-builder.md](../../../../../../.claude/agents/math-lab-builder.md), under "File layout" (`:180–193`) and "Early-learner shell" (`:203–211`): "Every shell wraps Explore in `<ExploreArea>`. Button looks live only in `shared/styles/lab-base.css`. A lab's `_styles.css` holds colors and truly unique pictures, never `.btn`/`.choice` rules. Add `lab-early` for every K–1 lab (MK1–MK4, MG1–MG4)." Tag it with source MG2 (2026-11-28) and the scope from your decision A.
- Add the same one-line check to the fixer and the curriculum checker, so old labs are checked during review ("Explore buttons use the shared try-me look").
- Update the glossary entry ([glossaryData.ts:211–218](../../../../admin-glossary/glossaryData.ts): levels → all, code → `shared/engine/tryMe.ts`) and add a row to LAB_STATUS "All-labs changes".

### How many files change
| Part | Files |
|---|---|
| Shared (lab-base.css, new `tryMe.ts` + `ExploreArea`, CfuPointers optional) | 3–4 |
| Lab shells (turn it on) | 38 (the 37 others + MG2's import path) |
| Per-lab stylesheets (remove copies) | 6–17, depending on decisions B and C |
| Rules and notes (builder, fixer, checker, glossary, LAB_STATUS) | 5 |
| **Total (core, without the optional CFU-toggle cleanup)** | **about 52–64** |
| Optional CFU toggle cleanup | +92 unit files |

---

## 5. What each lab would look like after

| Labs | Explore buttons after | Answer (choice) buttons after |
|---|---|---|
| MG2 | **No change** | No change |
| MK1–MK4, MG1 | Raised, press-down buttons, a soft glow on the next untried one, and a ✓ on tried outline buttons. Same size as today (48px tall). | No change (the border and corners now come from the shared file) |
| MG3, MG4 | Raised + glow. If you also add `lab-early` (decision D), their buttons, answer boxes and choices also get the bigger K–1 size, and their Tests get the K–1 picture-left layout | Bigger if D = yes |
| MG5–MG10, MM1 | Raised, press-down buttons. Glow only if decision A says so | No change |
| MG11 Fraction Multiplication & Division | Only its `.btn` buttons change. Its own step-player and mini-stepper buttons (own styles, [MG11_MultDivFractionLab_styles.css:195–207, :353–388](../../../MG11/MG11_MultDivFractionLab_styles.css)) stay as they are | No change |
| MG11 Geometry, MG11 Powers of Ten | **No change** (not on the shared system) | No change |

How to check after the change: in each lab, go to Unit 1 → Explore. The first action button should glow; tap it and the glow should move on. Then go to Practice: "Show hint" and "Check" should look the same as before.

---

## 6. Risks
1. **Older students may find the glow childish.** Grades 3+ have busier Explore screens (sliders, many buttons). A glow that walks from button to button can feel like hand-holding. See decision A.
2. **The wrong button might glow.** The hook glows the first untried `.btn` in Explore. If a lab's CFU box is not wrapped in `.align-drill` / `.align-stack-wrap`, its CFU buttons could glow or get the raised look. Older labs that use `CfuQuestion` wrap it themselves, and each needs a quick check (MG7 Division, MG8 ×3, MG9 ×3, MG10 ×3, MG1). The fix: mark CFU boxes `data-no-tryme` in the shared CFU components.
3. **The rounder corners change every Explore button** from a pill shape to 16px corners. Students will see this in every lab. Some labs put buttons in tight rows (MG6 Area & Perimeter has 36 buttons). The 5px ledge adds height and may push a row onto a new line on a small iPad, so each lab needs a screenshot check at the 5 sizes.
4. **The shared rules won't clash with the existing ones.** They would be `.lab-base .btn.try-btn`, exactly as strong as MG2's rules today. They don't fight the K–1 size rule, because they set different things. They don't fight the per-lab `.pressed` rules either, because those use a different class. One catch: a per-lab rule like `.ff-lab .btn.ghost.pressed` still wins over the plain shared `.pressed`. So if you want one color, those copies have to be removed on purpose.
5. **Text matching can miss.** Today the CFU toggle is skipped by its English words "Check for Understanding". If a lab words it differently, the toggle would glow. Step 1's class marker removes this risk.
6. **"Tried" is remembered for one unit visit only.** Leaving a unit and coming back starts the glow over. That is how MG2 works today, which is fine; it's just good to know.
7. **Older iPads:** the ledge color needs iPadOS 16.2 or newer. Older iPads would show flat buttons without the ledge color, which are still usable.
8. **MG3/MG4 with `lab-early`** would also switch on the K–1 Test layout and the bigger answer boxes, so those two labs would need a screenshot pass if you choose that.

## 7. What should stay per lab on purpose
- Each lab's **colors** (`--qa`, `--qb`, `--qc` …). The shared button look reads them, so each lab keeps its own feel.
- **MK2's** plain-word name buttons ([MK2 styles :117–118](../../../MK2/MK2_AdditionSubtractionAndTeenNumbersLab_styles.css)) and **MK3's** word-sized color buttons ([MK3 styles :109–110](../../../MK3/MK3_MeasurementAndClassifyingLab_styles.css)). These are content choices, not drift.
- **MG8 Factors'** prime-grid buttons and **MG11's** step-player and mini-stepper. These are special controls, not ordinary buttons.
- MG2's **4th color** (`--qd`, blue) and its ten-frame colors. These belong to the pictures, not the buttons.

---

## 8. Decisions for you
- **A. Who gets the glow?** (The raised press-down look can go to every lab either way.)
  1. All labs.
  2. K–5 only (MK1–MK4, MG1–MG10); grades 6+ (MG11, MM1) get only the raised look. **(Suggested: this matches your "K–5 autoplay, 6+ step/pause" rule.)**
  3. K–1 only (MK1–MK4, MG1–MG4).
- **B. Answer-button size for MG3, MG5 Even/Odd, MG5 Measurement & Money, and MG7 Time:** keep their own 17–18px, or use one shared size (e.g. 18px for every non-K–1 lab)?
- **C. "Pressed" outline buttons:** one color for all labs. Purple (the shared color today) or green (7 labs)?
- **D. Add `lab-early` to MG3 and MG4** so they match your K–1 rule (bigger buttons, K–1 Test layout)? This needs a screenshot check.
- **E. Optional cleanups, now or later:** the 101 inline "Check for Understanding" toggle styles, and the "Look here" button's inline style. "Now" means one large pass; "later" means lab by lab during reviews.
- **F. Read-aloud room (step 5):** share it with every lab?
- **G. MG11 Geometry and Powers of Ten:** leave them on their own styles (no change), or plan a separate move onto the shared system?

Rule tag for the builder (per your rule-scope rule): *source: MG2 Add, Take Away, and Make 10 (2026-11-28); scope: your choice in A (suggested K–5 for the glow, all grades for the raised look).*
