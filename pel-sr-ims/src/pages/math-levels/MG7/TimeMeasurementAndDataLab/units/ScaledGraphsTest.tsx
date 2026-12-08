import { pick, shuffle } from "../../../shared/lib/math";
import type { TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { TapBuildInput, tapBoardGrade, tapBoardParse } from "../../../shared/components/KCheck";
import { barGraphFrames, pictureGraphFrames, type Row } from "../diagrams/graphScenes";
import { plural } from "../diagrams/kit";
import { num, rnd, still, yn } from "./common";
import { BAR_TOPICS, PICTURE_TOPICS, barRows, drawSpec, lenaClaim, pictureRows, rowTotal, topic, twoStepRows } from "./graphData";
import { distinctTest } from "./testKit";

// ---------- Unit 5 Test: Picture Graphs and Bar Graphs (scaled graphs, 3.MD.3) ----------
// Rebuilt 2026-12-06; round 1 (C1-02, C1-03, C1-13, E1-04, E1-05). 10
// questions: picture graphs (2, one in words), a bar graph, how many more (a
// picture graph), how many fewer (a bar graph), two steps (a bar graph), draw
// a graph on the tap board (one bar graph, one picture graph), "Is Lena
// right?" (Yes in one slot, No in the other; the follow-up asks the number
// Lena did not say). Every picture is written with its name; never ⭐.
// Row names are plain on a Test (no colored words); the bars keep their colors.

export const pictureQuestion = (): TestQuestion[] => {
  const key = pick([2, 5, 10]);
  const t = topic(PICTURE_TOPICS);
  const rows = pictureRows(key, t.names);
  const who = rnd(0, 2);
  const f = pictureGraphFrames(rows, t.ico, key, t.what, who);
  return [{ visual: still(f.frames, f.at.ask, "A picture graph"), difficulty: "medium", step: num(rowTotal(rows[who], key), { prompt: `How many votes for ${rows[who].name}?`, hint: "", explain: `${rowTotal(rows[who], key)} votes.` }) }];
};

export const pictureWordsQuestion = (): TestQuestion[] => {
  const key = pick([2, 5, 10]);
  const n = rnd(2, 6);
  const { ico } = topic();
  return [{ visual: null, difficulty: "easy", step: num(n * key, { prompt: `On a picture graph, each ${ico.one} ${ico.icon} stands for ${key} votes. A row has ${n} ${plural(n, ico.one, ico.many)}. How many votes is that?`, hint: "", explain: `Count by ${key}s: ${n * key}.` }) }];
};

export const barQuestion = (scales: number[] = [2, 5, 10]): TestQuestion[] => {
  const scale = pick(scales);
  const t = topic(BAR_TOPICS);
  const rows = barRows(scale, t.names);
  const who = rnd(0, 2);
  const f = barGraphFrames(rows, scale, t.what, who);
  return [{ visual: still(f.frames, f.at.ask, "A bar graph"), difficulty: "medium", step: num(rows[who].n, { prompt: `How many votes for ${rows[who].name}?`, hint: "", explain: `${rows[who].n} votes.` }) }];
};

/** How many more (or fewer, C1-03) votes, one step. */
export const compareQuestion = (bars: boolean, fewer = false): TestQuestion[] => {
  const key = pick([2, 5, 10]);
  const t = topic();
  const rows: Row[] = bars ? barRows(key, t.names) : pictureRows(key, t.names);
  const val = (r: Row) => (bars ? r.n : rowTotal(r, key));
  let [i, j] = shuffle([0, 1, 2]).slice(0, 2);
  if (val(rows[i]) === val(rows[j])) rows[i] = { ...rows[i], n: rows[i].n + (bars ? key : 1) };
  if (val(rows[i]) < val(rows[j])) [i, j] = [j, i];
  const f = bars ? barGraphFrames(rows, key, t.what, i) : pictureGraphFrames(rows, t.ico, key, t.what, i);
  const d = val(rows[i]) - val(rows[j]);
  return [{ visual: still(f.frames, f.at.ask, bars ? "A bar graph" : "A picture graph"), difficulty: "hard", step: num(d, { prompt: fewer ? `How many fewer votes for ${rows[j].name} than ${rows[i].name}?` : `How many more votes for ${rows[i].name} than ${rows[j].name}?`, hint: "", explain: `${val(rows[i])} − ${val(rows[j])} = ${d}.` }) }];
};

/** Two steps (C1-03): two bars together, compared with a third. */
export const twoStepQuestion = (): TestQuestion[] => {
  const { scale, rows, a, b, c, what } = twoStepRows();
  const f = barGraphFrames(rows, scale, what, a);
  const d = rows[a].n + rows[b].n - rows[c].n;
  return [{ visual: still(f.frames, f.at.ask, "A bar graph"), difficulty: "hard", step: num(d, { prompt: `How many more votes for ${rows[a].name} and ${rows[b].name} together than for ${rows[c].name}?`, hint: "", explain: `${rows[a].n} + ${rows[b].n} = ${rows[a].n + rows[b].n}. ${rows[a].n + rows[b].n} − ${rows[c].n} = ${d}.` }) }];
};

/** Draw on the tap board (graded on Done). `bars` picks the graph kind (C1-13). */
export const drawQuestion = (bars?: boolean): TestQuestion[] => {
  const d = drawSpec(bars);
  const table = d.rows.map((r, i) => `${r.name} ${d.values[i]}`).join(", ");
  return [
    {
      visual: null,
      difficulty: "hard",
      step: {
        kind: "custom",
        prompt: `${d.bars ? `Finish the bar graph. Each square is ${d.key}.` : `Finish the picture graph. Each ${d.ico.one} ${d.ico.icon} = ${d.key} votes.`} The first row is done. Votes: ${table}.`,
        hint: "",
        explain: "The graph matches the votes.",
        resultText: d.rows.map((r) => `${r.name} ${r.n}`).join(", "),
        grade: tapBoardGrade(d.spec),
        inputText: (inputs) => {
          const v = tapBoardParse(inputs[0], d.rows.length);
          return d.rows.map((r, i) => `${r.name} ${v[i]} ${d.bars ? plural(v[i], "square", "squares") : plural(v[i], d.ico.one, d.ico.many)}`).join(", ");
        },
        render: (onDone, _w, _e, prev) => <TapBuildInput spec={d.spec} test start={prev?.[0]} onDone={onDone} />,
      },
    },
  ];
};

/** "Is Lena right?" (`yes` decides), then the number Lena did not say (C1-02). */
export const lenaQuestion = (yes: boolean): TestQuestion[] => {
  const { scale, rows, who, v, said, what } = lenaClaim(yes);
  const sq = Math.floor(v / scale);
  const f = barGraphFrames(rows, scale, what, who);
  return [
    {
      visual: still(f.frames, f.at.ask, "A bar graph"),
      difficulty: "hard",
      step: yn(yes, `Lena says ${rows[who].name} got ${said} ${plural(said, "vote", "votes")}. Is she right?`, yes ? "Yes." : `No. ${rows[who].name} got ${v} votes.`),
      followUp: yes
        ? num(sq, { prompt: `How many whole squares does the ${rows[who].name} bar have?`, hint: "", explain: `${sq} whole ${plural(sq, "square", "squares")}.` })
        : num(v, { prompt: `How many votes for ${rows[who].name}?`, hint: "", explain: `${v} votes.` }),
    },
  ];
};

export const scaledGraphsTest: Unit["test"] = {
  questions: distinctTest(
    [
      () => pictureWordsQuestion(),
      () => pictureQuestion(),
      () => barQuestion(),
      (s) => lenaQuestion(s.yes(0)),
      () => drawQuestion(true),
      () => compareQuestion(false),
      () => twoStepQuestion(),
      () => compareQuestion(true, true),
      (s) => lenaQuestion(s.yes(1)),
      () => drawQuestion(false),
    ],
    2
  ),
  passScore: 9,
};
