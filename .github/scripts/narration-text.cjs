const vm = require("node:vm");
const fs = require("node:fs");
const path = require("node:path");

const source = fs.readFileSync(path.join(__dirname, "../../js/challenge.js"), "utf8");
const { MOVES, UNITS, WARMUP, PELVIC_REST, doseCueName } = vm.runInNewContext(
  source + "\n({MOVES, UNITS, WARMUP, PELVIC_REST, doseCueName})"
);
const tracks = Object.fromEntries(
  Object.entries(MOVES).map(([id, move]) => [`uebung-${id}`, [move.setup, move.cue, move.pelvic]])
);

Object.assign(tracks, {
  seite: ["Wechsle die Seite."],
  pause: [PELVIC_REST],
  jetzt: ["Jetzt beginnen."],
});

for (const [id, move] of Object.entries(MOVES)) {
  if (!move.pelvic) throw new Error(`Kein Beckenbodenhinweis für ${id}.`);
  tracks[`satz-${id}`] = [move.pelvic];
}

const numbers = ["null", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun",
  "zehn", "elf", "zwölf", "dreizehn", "vierzehn", "fünfzehn", "sechzehn", "siebzehn", "achtzehn", "neunzehn"];
const tens = ["", "", "zwanzig", "dreißig", "vierzig", "fünfzig"];
function numberWord(value) {
  if (value < 20) return numbers[value];
  if (value >= 60) throw new Error(`Keine Zahlvorlage für ${value}.`);
  const ones = value % 10;
  return (ones ? (ones === 1 ? "ein" : numbers[ones]) + "und" : "") + tens[Math.floor(value / 10)];
}

function durationWords(seconds) {
  const min = Math.floor(seconds / 60);
  const sec = seconds % 60;
  const minutes = min === 1 ? "eine Minute" : min ? `${numberWord(min)} Minuten` : "";
  const remainder = sec === 1 ? "eine Sekunde" : sec ? `${numberWord(sec)} Sekunden` : "";
  return [minutes, remainder].filter(Boolean).join(" und ");
}

const doses = [WARMUP, ...UNITS.flatMap((unit) => [unit.basic, unit.build, ...(unit.choices || [])].flat())];
for (const dose of doses.filter(Boolean)) {
  const name = doseCueName(dose);
  const words = dose.seconds ? durationWords(dose.seconds) :
    dose.reps === 1 ? (name.startsWith("atem") ? "ein Atemzug" : "eine Wiederholung") :
    `${numberWord(dose.reps)} ${name.startsWith("atem") ? "Atemzüge" : "Wiederholungen"}`;
  tracks[name] = [words[0].toUpperCase() + words.slice(1) + "."];
}

process.stdout.write(JSON.stringify(tracks, null, 2));
