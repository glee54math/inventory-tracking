/**
 * Turns on-screen text into what the read-aloud voice should say, token by
 * token, so math reads the way a teacher would say it ("8 + 3 = ?" →
 * "8 plus 3 equals what number"). Each token keeps its [start, end) position
 * in the source text so the highlighter can light up the exact characters
 * on screen while the matching words are spoken.
 *
 * Digits are left as digits: every browser voice already reads "11" as
 * "eleven", and keeping them lets the highlighter match them 1:1.
 */

export interface SpeechToken {
  start: number;
  end: number;
  /** What to say. Empty = say nothing (e.g. an emoji). */
  spoken: string;
  /** Punctuation: attaches to the previous word instead of being its own word. */
  punct?: boolean;
}

const FRACTION_NAMES: Record<number, [string, string]> = {
  2: ["half", "halves"],
  3: ["third", "thirds"],
  4: ["fourth", "fourths"],
  5: ["fifth", "fifths"],
  6: ["sixth", "sixths"],
  8: ["eighth", "eighths"],
  10: ["tenth", "tenths"],
  12: ["twelfth", "twelfths"],
  100: ["hundredth", "hundredths"],
  // MG8 Angles & Protractor round 1, E1-02 (2026-12-17; all grades, only angle labs use them):
  // "1/360" was said "1 over 360"; the Watch says "one three-hundred-sixtieth".
  90: ["ninetieth", "ninetieths"],
  360: ["three-hundred-sixtieth", "three-hundred-sixtieths"],
};

/** 3/4 → "3 fourths", 1/2 → "one half". */
export function fractionWords(n: number, d: number): string {
  const names = FRACTION_NAMES[d];
  if (!names) return `${n} over ${d}`;
  return n === 1 ? `one ${names[0]}` : `${n} ${names[1]}`;
}

const VULGAR: Record<string, string> = {
  "½": "one half",
  "⅓": "one third",
  "⅔": "two thirds",
  "¼": "one fourth",
  "¾": "three fourths",
  "⅛": "one eighth",
};

const SYMBOLS: Record<string, string> = {
  "+": "plus",
  "−": "minus",
  "×": "times",
  "÷": "divided by",
  "=": "equals",
  "≠": "does not equal",
  "<": "is less than",
  ">": "is greater than",
  "≤": "is less than or equal to",
  "≥": "is greater than or equal to",
  "¢": "cents",
  "%": "percent",
  "°": "degrees",
  "&": "and",
  "☐": "blank",
  "□": "blank",
  // "You got a ⭐!" (StepProblem wrap-up) was spoken "You got a". Other emoji
  // stay silent.
  "⭐": "star",
};

/** "the 30s" → "the thirties" (voices otherwise say "thirty s"). */
const DECADES: Record<string, string> = {
  "10s": "tens",
  "20s": "twenties",
  "30s": "thirties",
  "40s": "forties",
  "50s": "fifties",
  "60s": "sixties",
  "70s": "seventies",
  "80s": "eighties",
  "90s": "nineties",
  // Digit plurals ("count by 5s", "the 9s column", "the 100s place"): voices
  // otherwise say "five s". MG5 round 1 E1-01, shared 2026-12-03; all grades.
  "0s": "zeros",
  "1s": "ones",
  "2s": "twos",
  "3s": "threes",
  "4s": "fours",
  "5s": "fives",
  "6s": "sixes",
  "7s": "sevens",
  "8s": "eights",
  "9s": "nines",
  "100s": "hundreds",
  "1000s": "thousands",
};

/** Kept as-is so the voice pauses naturally. */
const PAUSE_PUNCT = new Set([".", ",", "!", "?", ";", ":"]);
/** Dashes read as a short pause. */
const DASHES = new Set(["—", "–"]);

function moneyWords(raw: string): string {
  const [dollarsStr, centsStr] = raw.slice(1).split(".");
  const dollars = Number(dollarsStr.replace(/,/g, ""));
  const cents = centsStr ? Number(centsStr) : 0;
  const d = dollars === 1 ? "1 dollar" : `${dollarsStr} dollars`;
  const c = cents === 1 ? "1 cent" : `${cents} cents`;
  if (dollars === 0 && cents > 0) return c;
  if (cents === 0) return d;
  return `${d} and ${c}`;
}

function clockWords(raw: string): string {
  const [h, m] = raw.split(":");
  const hour = String(Number(h));
  if (m === "00") return `${hour} o'clock`;
  if (m.startsWith("0")) return `${hour} oh ${m[1]}`;
  return `${hour} ${m}`;
}

// Order matters: longer/more specific patterns first.
// MG5 Measurement round 1 (MME1-01/-17/-20, shared 2026-12-04; all grades): "a.m." / "p.m."
// are said "ay em" / "pee em" (round 2), "1¢" is "1 cent", and "☐:00" is "blank o'clock". Nothing else changes.
const TOKEN_RE = new RegExp(
  [
    String.raw`(?<money>\$\d[\d,]*(?:\.\d{2})?)`,
    String.raw`(?<clock>\d{1,2}:\d{2}(?!\d))`,
    String.raw`(?<frac>\d+\/\d+)`,
    // ":00" right after a blank ("In 10 minutes, it is ☐:00.") is "o'clock", not "zero zero".
    String.raw`(?<oclock>(?<=[☐□]):00(?!\d))`,
    String.raw`(?<num>\d[\d,]*(?:\.\d+)?[A-Za-z]*)`,
    // "a.m." / "p.m." (the voice would split "a.m." into the article "a" and "m"). The last dot is
    // part of it only inside a sentence ("a.m. or p.m.?"); before a capital or the end it is left
    // as the sentence's period, so "Before noon is a.m. After noon is p.m." keeps its pause
    // (MG5 Measurement round 2, MME2-01, shared 2026-12-04).
    String.raw`(?<ampm>[apAP]\.[mM](?:\.(?=\s*[a-z?,!;:)]))?)`,
    // × (U+00D7) and ÷ (U+00F7) sit inside À-ɏ, so they are cut out of the letter range; otherwise
    // they are read as part of a word and never become "times" / "divided by" (MG6 Place Value &
    // Fluency round 1, E1-01, shared 2026-12-05).
    String.raw`(?<word>[A-Za-zÀ-ÖØ-öø-ɏ]+(?:['’\-][A-Za-zÀ-ÖØ-öø-ɏ]+)*)`,
    String.raw`(?<blank>_+)`,
    String.raw`(?<space>\s+)`,
    String.raw`(?<other>.)`,
  ].join("|"),
  "gsu"
);

/**
 * How the letter "A" is spelled for the voice. 2026-12-09 (MG7 Division "Story A"; all grades):
 * "ay" was said like "eye" ("Story I", "eye em" for a.m.) by the Windows voices (checked with the
 * voice's phonemes: "ay" and "eye" give the same vowel). "eigh" (as in "weigh") gives the letter name.
 */
const LETTER_A = "eigh";

/**
 * A lone lowercase letter is a letter name: "Call it s." was read "Call its" (the voice glues a bare
 * /s/ to the word before), "n = ☐" as a bare "n" sound. 2026-12-09 (MG7 Division Unit 5; all grades).
 * Not "a" or "i" (words), and not right after a number ("5 m", "60 s" are units).
 */
const LETTER_NAMES: Record<string, string> = {
  b: "bee", c: "see", d: "dee", e: "ee", f: "ef", g: "jee", h: "aitch", j: "jay", k: "kay", l: "el", m: "em",
  n: "en", o: "oh", p: "pee", q: "cue", r: "ar", s: "ess", t: "tee", u: "you", v: "vee", w: "double you",
  x: "ex", y: "why", z: "zee",
};

/** Lowercase SHOUTED words ("START", "MORE") so no voice spells them out. */
const normalizeWord = (w: string): string => (w.length >= 3 && /^[A-Z'’-]+$/.test(w) ? w.toLowerCase() : w);

const isMathOperand = (t: SpeechToken | undefined, src: string): boolean => {
  if (!t) return false;
  const s = src.slice(t.start, t.end);
  return /^\d/.test(s) || /^_+$/.test(s) || s === "?" || s === ")";
};

/** Units that may follow a slash ("miles/hour", "km/h"): never read those as "or". */
const SLASH_UNITS = new Set([
  "h", "hr", "hrs", "hour", "hours", "min", "mins", "minute", "minutes", "s", "sec", "secs", "second", "seconds",
  "day", "days", "week", "weeks", "month", "months", "year", "years", "yr",
  "mi", "mile", "miles", "km", "m", "cm", "mm", "ft", "foot", "feet", "in", "inch", "inches", "yd", "yard", "yards",
  "g", "kg", "lb", "lbs", "oz", "l", "ml", "gal", "gallon", "gallons", "qt", "pt", "cup", "cups",
  "person", "people", "each", "unit", "units", "item", "items", "dollar", "dollars", "page", "pages",
]);

/**
 * "longer/shorter" → "longer or shorter" (user decision 2026-11-24, from MK3;
 * all grades). Only when the slash sits between two plain words with no
 * spaces, and the word after it isn't a unit (miles/hour, km/h stay as before).
 * Number slashes (3/4) are fractions and never reach here.
 */
function isWordSlash(text: string, at: number): boolean {
  const before = /[A-Za-zÀ-ÖØ-öø-ɏ]+$/u.exec(text.slice(0, at))?.[0];
  const after = /^[A-Za-zÀ-ÖØ-öø-ɏ]+/u.exec(text.slice(at + 1))?.[0];
  if (!before || !after) return false;
  return !SLASH_UNITS.has(after.toLowerCase());
}

/**
 * Words that can follow a letter label ("Shape A is…", "A to E", "A or B") but never the article "a".
 * "from" added 2026-12-04 (MG5 Shapes & Equal Shares round 3, SHE3-06, lead call; all grades):
 * MM1 "subtract A from B" was read "subtract uh from B".
 * Verbs added 2026-12-04 (MG5 Shapes & Equal Shares round 1, SHE1-01; all grades): "Does shape A
 * have…?", "Shape A follows both rules." were read "shape uh have". "A pencil" stays the article.
 */
const AFTER_LETTER = new Set(["to", "is", "and", "or", "has", "have", "had", "was", "were", "follows", "looks", "fits", "makes", "gets", "goes", "shows", "from"]);
/**
 * A capital "A" used as a label ("Shape A.", "A, C, D", a button "A",
 * "A or B?") is said as the letter "ay", not the word "uh" (MG4 round 1
 * E1-09, 2026-12-03; all grades). Only when the next thing is punctuation,
 * the end, or a word the article "a" can't come before, so "A square." is
 * unchanged.
 */
function isLetterA(text: string, end: number): boolean {
  const rest = text.slice(end);
  const next = rest.trimStart();
  // A text node that ends in "A " is the article before a JSX part ("A {name} …",
  // "A <b>row</b>"): reading.ts reads each text node alone (MG5 Measurement round 3
  // MMC3-01, 2026-12-04; all grades). A label ends the node with no space ("A") or punctuation.
  if (next === "" && rest !== "") return false;
  // A dash after it ends the phrase too: "B − A — …" (round 3, SHE3-06, 2026-12-04; all grades).
  if (next === "" || /^[.,?!;:)—–]/.test(next)) return true;
  if (rest === next) return false; // "A" glued to something else
  // A letter pair: "A B", "A B.", "A C," (a side or point name spaced out). The next thing is one
  // capital letter on its own, so "A" is a letter too; "A T-shirt" and "A Ten" are unchanged.
  // (MG8 Lines, Angles & Shape Classification round 3, E2-26, 2026-12-17; all grades.)
  if (/^[A-Z](?=$|[\s.,?!;:)—–])/.test(next)) return true;
  const raw =/^[A-Za-z]+/.exec(next)?.[0];
  const word = raw?.toLowerCase();
  if (!!word && AFTER_LETTER.has(word)) return true;
  // A label between a word and a lowercase word: "the A term", "its A side", "Pattern A term",
  // "Team A sells", "Store A has". The article "a" is written lowercase after a word, so a
  // capital "A" there is the letter. Title Case ("Make A Ten") is left alone: the next word is
  // capitalized. (MG5 Shapes & Equal Shares round 2, SHE2-13, 2026-12-04; all grades.)
  const prev = /([A-Za-z]+)[ \t]+A$/.exec(text.slice(0, end))?.[1];
  if (prev && raw && /^[a-z]/.test(raw) && (/^(the|its)$/i.test(prev) || /^[A-Z][a-z]+$/.test(prev))) return true;
  return false;
}

/**
 * `glued`: the text just before this one (an earlier text node, e.g. a colored word in its own
 * span) ended without a space, so a "?" at the very start belongs to that word as punctuation
 * ("How many parts are <b>blue</b>?"), not "what number" (MG6 Fractions round 2, 2026-12-05;
 * all labs). Leaving it out keeps the old reading.
 */
export function tokenizeForSpeech(text: string, opts?: { glued?: boolean }): SpeechToken[] {
  const out: SpeechToken[] = [];
  let lastNonSpace: SpeechToken | undefined;
  for (const m of text.matchAll(TOKEN_RE)) {
    const start = m.index ?? 0;
    const raw = m[0];
    const end = start + raw.length;
    const g = m.groups ?? {};
    let tok: SpeechToken | null = null;

    if (g.space !== undefined) continue;
    else if (g.money !== undefined) tok = { start, end, spoken: moneyWords(raw) };
    else if (g.clock !== undefined) tok = { start, end, spoken: clockWords(raw) };
    else if (g.oclock !== undefined) tok = { start, end, spoken: "o'clock" };
    // Said "ay em" / "pee em": a lone capital "A" can be read as the article "uh" (see isLetterA;
    // MME2-02). The screen still shows "a.m." / "p.m.".
    else if (g.ampm !== undefined) tok = { start, end, spoken: /^[aA]/.test(raw) ? `${LETTER_A} em` : "pee em" };
    else if (g.frac !== undefined) {
      const [n, d] = raw.split("/").map(Number);
      tok = { start, end, spoken: fractionWords(n, d) };
    } else if (g.num !== undefined) tok = { start, end, spoken: DECADES[raw] ?? raw };
    else if (g.word !== undefined) {
      const afterNumber = !!lastNonSpace && /^\d/.test(text.slice(lastNonSpace.start, lastNonSpace.end));
      // Glued to what comes before ("<O>7</O>s", "Ella</b>'s", "e.g."): a plural, possessive or abbreviation, not a letter.
      const stuck = start === 0 ? !!opts?.glued : !/[\s(=+−×÷]/.test(text[start - 1]);
      const stuckAfter = /^[.'’]\w/.test(text.slice(end));
      const letterName = LETTER_NAMES[raw] && !afterNumber && !stuck && !stuckAfter;
      tok = {
        start,
        end,
        // "7 R 2" is said "7 remainder 2" (MG8 Dividing Bigger Numbers, 2026-12-11; all grades): a capital R
        // before a number or a blank. Written with spaces; the R may start its own colored span.
        spoken: raw === "R" && /^\s+(\d|☐)/.test(text.slice(end)) ? "remainder" : raw === "A" && isLetterA(text, end) ? LETTER_A : letterName ? LETTER_NAMES[raw] : normalizeWord(raw),
      };
    }
    else if (g.blank !== undefined) tok = { start, end, spoken: "blank" };
    else {
      const ch = raw;
      const next = text.slice(end).trimStart()[0] ?? "";
      const prevIsSpace = start === 0 ? !opts?.glued : /\s/.test(text[start - 1]);
      if (VULGAR[ch]) tok = { start, end, spoken: VULGAR[ch] };
      // "1¢" is "1 cent", not "1 cents" (moneyWords does the same for "$0.01").
      else if (ch === "¢" && lastNonSpace && text.slice(lastNonSpace.start, lastNonSpace.end) === "1") tok = { start, end, spoken: "cent" };
      // "1°" is "1 degree", and "a 35° angle" is "a 35 degree angle" (MG8 Angles & Protractor round 1,
      // E1-02, 2026-12-17; all grades): only after a lone 1, or before angle(s) / turn(s) / line(s). Others stay "degrees".
      else if (ch === "°" && ((lastNonSpace && text.slice(lastNonSpace.start, lastNonSpace.end) === "1") || /^\s*(angle|angles|turn|turns|line|lines)\b/i.test(text.slice(end)))) tok = { start, end, spoken: "degree" };
      else if (SYMBOLS[ch]) tok = { start, end, spoken: SYMBOLS[ch] };
      else if (ch === "/" && isWordSlash(text, start)) tok = { start, end, spoken: "or" };
      else if (ch === "-") {
        // "8 - 3" is minus; a dash in prose is a pause.
        const minus = isMathOperand(lastNonSpace, text) && /[\d_?(]/.test(next);
        tok = minus ? { start, end, spoken: "minus" } : { start, end, spoken: ",", punct: true };
      } else if (ch === "?" && prevIsSpace && /[A-Za-z]/.test(next)) tok = { start, end, spoken: "question mark" };
      else if (ch === "?" && prevIsSpace) tok = { start, end, spoken: "what number" };
      else if (PAUSE_PUNCT.has(ch)) tok = { start, end, spoken: ch, punct: true };
      else if (DASHES.has(ch)) tok = { start, end, spoken: ",", punct: true };
      else tok = { start, end, spoken: "", punct: true }; // quotes, brackets, emoji, arrows
    }
    out.push(tok);
    lastNonSpace = tok;
  }
  return out;
}

/** Whole-string convenience: what the voice would say for `text`. */
export function speakableText(text: string): string {
  let s = "";
  for (const t of tokenizeForSpeech(text)) {
    if (!t.spoken) continue;
    s += t.punct ? t.spoken : (s ? " " : "") + t.spoken;
  }
  return s;
}
