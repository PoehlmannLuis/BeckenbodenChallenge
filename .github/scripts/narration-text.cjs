const vm = require("node:vm");
const fs = require("node:fs");
const path = require("node:path");

const source = fs.readFileSync(path.join(__dirname, "../../js/challenge.js"), "utf8");
const { MOVES, UNITS, WARMUP, doseCueName } = vm.runInNewContext(source + "\n({MOVES, UNITS, WARMUP, doseCueName})");
const tracks = Object.fromEntries(
  Object.entries(MOVES).map(([id, move]) => [`uebung-${id}`, [move.setup, move.cue]])
);

Object.assign(tracks, {
  seite: ["Wechsle die Seite."],
  pause: ["Mach eine kurze Pause."],
  jetzt: ["Jetzt beginnen."],
});

const cues = {
  breathFloor: "Stell beide Füße auf. Spür, wie sich die Rippen beim Einatmen weiten.",
  breathSeat: "Setz dich aufrecht hin. Lass Schultern und Atem locker.",
  breathStand: "Lass die Knie locker. Spür, wie der Beckenboden beim Einatmen nachgibt.",
  releaseFloor: "Stell die Füße auf. Spann beim Ausatmen sanft an und lass danach ganz los.",
  releaseSeat: "Beide Füße stehen auf dem Boden. Spann beim Ausatmen sanft an und lass wieder los.",
  releaseStand: "Spann im Stand beim Ausatmen kurz und sanft an. Lass dann ganz los.",
  sitAssist: "Stütz dich bei Bedarf auf den Oberschenkeln ab. Atme beim Aufstehen aus.",
  sitFree: "Atme beim Aufstehen aus. Setz dich danach kontrolliert wieder hin.",
  tilt: "Stell beide Füße auf. Kipp das Becken beim Ausatmen sanft und löse beim Einatmen.",
  bridgeSmall: "Stell beide Füße auf. Heb beim Ausatmen das Becken ein kleines Stück an und senk es langsam ab.",
  bridge: "Stell beide Füße auf. Heb das Becken beim Ausatmen und senk es langsam wieder ab.",
  bridgeHold: "Heb beim Ausatmen das Becken. Atme oben kurz weiter und senk dich langsam ab.",
  sounds: "Atme einmal fauchend aus, einmal zischend und einmal mit dem ersten Laut aus Schule.",
  catStand: "Stütz die Hände auf die Oberschenkel. Öffne beim Einatmen den Brustkorb, runde beim Ausatmen den Rücken.",
  cat: "Hände unter die Schultern, Knie unter die Hüften. Atme ein beim Öffnen, aus beim Runden.",
  armSlide: "Schieb eine Hand nach vorn. Lass die Fingerspitzen auf der Matte und halte das Becken ruhig.",
  armRaise: "Streck einen Arm nach vorn. Beide Knie bleiben auf der Matte.",
  walk: "Geh locker und lass den Atem ruhig fließen.",
  hingeWall: "Schieb das Gesäß zur Wand. Atme beim Aufrichten aus.",
  hinge: "Schieb das Gesäß nach hinten. Atme aus, wenn du dich wieder aufrichtest.",
  squat: "Senk das Gesäß. Lass die Knie den Fußspitzen folgen und atme beim Hochkommen aus.",
  squatOptionalLoad: "Atme beim Hochkommen aus. Wenn du eine leichte Last nutzt, halte sie dicht am Körper.",
  shift: "Verlagere das Gewicht langsam nach vorn und zurück. Beide Füße bleiben stehen.",
  splitSquat: "Beug beide Knie ein kleines Stück. Atme beim Hochkommen aus.",
  step: "Stell den ganzen Fuß auf die Stufe. Atme beim Aufsteigen aus.",
  lift: "Atme beim Anheben aus. Führe die Last nah am Körper und setz sie kontrolliert zurück.",
  liftCarry: "Heb die Last beim Ausatmen an. Halte sie nah am Körper und atme weiter.",
  carry: "Trag die Last dicht am Körper. Lass den Atem ruhig fließen.",
  legSlide: "Schieb einen Fuß nach hinten. Halt das Becken ruhig und bring das Knie zurück.",
  birdDog: "Streck beim Ausatmen einen Arm und das gegenüberliegende Bein. Halt das Becken ruhig.",
  wallSupport: "Leg den Unterarm an die Wand. Lehn dich sanft an und atme weiter.",
  sideSupport: "Ellenbogen unter die Schulter. Heb die Hüfte und stütz dich auf Unterarm und unterem Knie.",
  heelSlide: "Schieb beim Ausatmen eine Ferse vor. Hol sie zurück, ohne das Becken zu bewegen.",
  heelTap: "Heb die Beine mit gebeugten Knien an. Tipp beim Ausatmen mit einer Ferse zur Matte.",
  pulseSeat: "Spann beim Ausatmen kurz und sanft an. Löse danach vollständig.",
  pulseStand: "Spann kurz und sanft an. Lass wieder ganz los.",
  rowFree: "Führ die Ellenbogen dicht am Körper nach hinten. Atme dabei aus.",
  rowBand: "Zieh die Ellenbogen beim Ausatmen nach hinten. Führ sie langsam wieder nach vorn.",
};
for (const id of Object.keys(MOVES)) {
  if (!cues[id]) throw new Error(`Keine Satzansage für ${id}.`);
  tracks[`satz-${id}`] = [cues[id]];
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
