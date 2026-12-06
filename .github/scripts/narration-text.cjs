const vm = require("node:vm");
const fs = require("node:fs");
const text = fs.readFileSync("js/challenge.js", "utf8");
const { CHALLENGE, SESSION_GUIDES } = vm.runInNewContext(text + "\n({CHALLENGE, SESSION_GUIDES})");

function say(text) {
  return text.replace(/\bSek\./g, "Sekunden").replace(/\bMin\./g, "Minuten")
    .replace("1. OG", "erste Obergeschoss").replaceAll("360°", "rundum")
    .replaceAll("360-Grad", "Dreihundertsechzig-Grad").replaceAll("90°", "neunzig Grad")
    .replaceAll("„ssss“", "„sss“").replaceAll("„pffff“", "„pff“")
    .replaceAll("„schhh“", "„sch“").replace(/(?<=\d)[–-](?=\d)/g, " bis ")
    .replaceAll(" & ", " und ").replaceAll("Bauch/Flanken", "Bauch und Flanken")
    .replaceAll("Handtüchern/Socken", "Handtüchern oder Socken");
}

const tracks = {};
for (const day of CHALLENGE) {
  const guide = SESSION_GUIDES[day.day - 1];
  const title = day.day === 29 ? "Die Bewegungsfolge" : day.title;
  const steps = day.day === 29
    ? ["Beginne mit Katze-Kuh im Vierfüßlerstand", "Danach folgt die Schulterbrücke", "Zum Schluss machst du Kniebeugen", "Jede Bewegung dauert eine Minute"]
    : day.steps;
  const timing = guide.partSeconds
    ? "Ein Gong kündigt den Wechsel an."
    : guide.parts ? "Tippe nach dem ersten Teil auf die Wechseltaste, wenn du so weit bist." : "";
  tracks["tag-" + day.day] = [
    `Tag ${day.day}. ${title}.`, `${day.pos}.`,
    ...steps.map((step) => `${step}.`), `${day.breath}.`, `${day.reps}.`, timing,
    "Wenn du bereit bist, starte die Einheit.",
  ].filter(Boolean).map(say).join(" ");
}

Object.assign(tracks, {
  "einatmen": "Einatmen.",
  "ausatmen": "Ausatmen.",
  "seite": "Jetzt die Seite wechseln.",
  "durchgang-2": "Der zweite Durchgang.",
  "durchgang-3": "Der dritte Durchgang.",
  "satz-2": "Der zweite Satz.",
  "satz-3": "Der dritte Satz.",
  "sitz": "Jetzt zur Lautausatmung in den Sitz wechseln.",
  "ausfallschritte": "Jetzt zu den Ausfallschritten wechseln.",
  "bruecke": "Jetzt zur Schulterbrücke wechseln.",
  "kniebeuge": "Jetzt zu den Kniebeugen wechseln.",
});
process.stdout.write(JSON.stringify(tracks));
