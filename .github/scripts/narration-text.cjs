const vm = require("node:vm");
const fs = require("node:fs");
const path = require("node:path");

const source = fs.readFileSync(path.join(__dirname, "../../js/challenge.js"), "utf8");
const { MOVES } = vm.runInNewContext(source + "\n({MOVES})");
const tracks = Object.fromEntries(
  Object.entries(MOVES).map(([id, move]) => [`uebung-${id}`, [move.setup, move.cue]])
);

Object.assign(tracks, {
  seite: ["Wechsle die Seite."],
  pause: ["Mach eine kurze Pause."],
  "naechster-satz": ["Mach mit dem nächsten Satz weiter."],
  "start-bereit": ["Die Pause ist vorbei. Starte, wenn du bereit bist."],
});

process.stdout.write(JSON.stringify(tracks, null, 2));
