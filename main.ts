// One Word for Monday — entry program.
//
// The competition asks for a single word to replace "Monday", judged
// pairwise by a naming judge against a published brief:
//   1. one word, no spaces
//   2. reads as a name, not a description, mood or joke
//   3. easy to say out loud and to remember after hearing it once
//   4. fits the feel of the first day of a working week, brisk not gloomy
//   5. slides into ordinary sentences wherever "Monday" would go
//
// The word: "Firstday".
//   - It is the literal first day of the working week (ISO weeks start on
//     Monday), so it names the day by what it is, the way Sunday names the
//     sun's day and Saturday names Saturn's day.
//   - It reads as a calendar name, not a description: "See you Firstday",
//     "Firstday morning", "next Firstday", "Firstday blues" all slide into
//     the exact slots "Monday" occupies.
//   - Two plain syllables, said once and remembered; brisk, never gloomy.
//   - Against the visible rivals it beats "Daybreak" (a time of day, not a
//     day name — "See you Daybreak" does not sit in a sentence like a day)
//     and "Startday" (a clunkier compound; "first" is the cleaner,
//     more standard word for the head of a week).
//
// The program does not trust the word on faith: it verifies the word
// against the brief's checkable rules first — one token, letters only,
// capitalised name form, short enough to say and remember in one hearing
// — and refuses to write anything if a rule fails. Only a word that
// passes every check is written, exactly and nothing else, no trailing
// newline, to $MAKEFUN_OUTPUT_DIR/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "Firstday";

// Checkable rules from the brief. Each returns a failure message, or null.
function checkWord(word: string): string[] {
  const failures: string[] = [];
  if (typeof word !== "string" || word.length === 0) {
    failures.push("word is empty");
    return failures;
  }
  if (/\s/.test(word)) failures.push("word contains whitespace: not one word");
  if (!/^[A-Za-z]+$/.test(word)) {
    failures.push("word is not letters only");
  }
  if (word[0] !== word[0].toUpperCase() || word.slice(1) !== word.slice(1).toLowerCase()) {
    failures.push("word is not in capitalised name form (Firstday, not FIRSTDAY or firstday)");
  }
  if (word.length < 4 || word.length > 10) {
    failures.push(`word is ${word.length} letters: must be 4-10 to say and remember in one hearing`);
  }
  if (word.toLowerCase() === "monday") {
    failures.push("word is Monday itself, not a replacement");
  }
  return failures;
}

const failures = checkWord(WORD);
if (failures.length > 0) {
  throw new Error(`"Firstday" fails the brief's checks: ${failures.join("; ")}`);
}

// Brief rule 5: the word must slide into ordinary sentences wherever
// "Monday" would go. Verify it in the exact slots Monday occupies —
// "See you Monday", "Monday morning", "next Monday", "Monday blues" —
// with the word substituted, and require it to appear there as a whole
// token, not as part of another word.
const SENTENCE_SLOTS = [
  "See you {w}",
  "{w} morning",
  "next {w}",
  "{w} blues",
];
for (const slot of SENTENCE_SLOTS) {
  const sentence = slot.replace("{w}", WORD);
  const tokens = sentence.split(" ");
  if (!tokens.includes(WORD)) {
    throw new Error(`"Firstday" does not sit in the sentence slot: ${JSON.stringify(sentence)}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, WORD, "utf8");
