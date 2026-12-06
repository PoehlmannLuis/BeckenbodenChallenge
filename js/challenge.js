const LEVELS = { basic: "Grundlagen auffrischen", build: "Kraft aufbauen" };
const PHASE_TITLES = [
  "Atmen, anspannen und lösen",
  "Den Rumpf stabil halten",
  "Bewegungen für den Alltag",
  "Diagonal und seitlich stabil bleiben",
  "Kraft dosiert steigern",
  "Verbinden und weitertrainieren",
];

const MOVES = {
  breathFloor: {
    title: "Atmung in Rückenlage", image: "liegen",
    setup: "Leg dich auf den Rücken und stell beide Füße auf. Leg die Hände seitlich an die Rippen.",
    cue: "Atme ruhig. Spür, wie sich die Rippen beim Einatmen zur Seite und nach hinten weiten.",
  },
  breathSeat: {
    title: "Atmung im Sitz", image: "sitz",
    setup: "Setz dich aufrecht auf einen Stuhl. Beide Füße stehen flach auf dem Boden.",
    cue: "Lass die Schultern locker. Lass den Atem ruhig fließen.",
  },
  breathStand: {
    title: "Atmung im Stand", image: "stehen",
    setup: "Stell dich bequem hin und lass die Knie locker.",
    cue: "Atme ruhig und lass den Beckenboden bewusst los.",
  },
  releaseFloor: {
    title: "Sanft anspannen und lösen", image: "liegen",
    setup: "Leg dich auf den Rücken und stell die Füße auf.",
    cue: "Spann beim Ausatmen leicht nach innen und oben an. Löse ganz und warte einen ruhigen Atemzug.",
  },
  releaseSeat: {
    title: "Anspannen und lösen im Sitz", image: "sitz",
    setup: "Setz dich aufrecht hin und stell die Füße flach auf den Boden.",
    cue: "Spann beim Ausatmen sanft an. Lass den Beckenboden danach bewusst vollständig los.",
  },
  releaseStand: {
    title: "Anspannen und lösen im Stand", image: "stehen",
    setup: "Stell dich bequem hin und lass die Schultern locker.",
    cue: "Spann beim Ausatmen kurz und sanft an. Lass los und atme ruhig weiter.",
  },
  sitAssist: {
    title: "Aufstehen mit Handhilfe", image: "stuhl-aufstehen", equipment: ["Stuhl"],
    setup: "Setz dich auf die Vorderkante eines stabilen Stuhls. Stell beide Füße auf.",
    cue: "Stütz dich bei Bedarf mit den Händen auf den Oberschenkeln ab. Atme beim Aufstehen aus und setz dich kontrolliert wieder hin.",
  },
  sitFree: {
    title: "Frei vom Stuhl aufstehen", image: "stuhl-aufstehen", equipment: ["Stuhl"],
    setup: "Setz dich so auf den Stuhl, dass beide Füße fest auf dem Boden stehen.",
    cue: "Verlagere das Gewicht etwas nach vorn. Atme beim Aufstehen aus und bremse das Hinsetzen.",
  },
  tilt: {
    title: "Becken kippen", image: "becken-kippen",
    setup: "Leg dich mit aufgestellten Füßen auf den Rücken.",
    cue: "Kipp das Becken beim Ausatmen sanft, bis der untere Rücken Richtung Matte sinkt. Löse beim Einatmen.",
  },
  bridgeSmall: {
    title: "Kleine Schulterbrücke", image: "liegen",
    setup: "Leg dich mit aufgestellten Füßen auf den Rücken.",
    cue: "Atme aus und heb das Becken ein kleines Stück an. Belaste beide Füße gleichmäßig und senk dich langsam ab.",
  },
  bridge: {
    title: "Schulterbrücke", image: "bruecke", loop: "bruecke",
    setup: "Leg dich auf den Rücken und stell die Füße hüftbreit auf.",
    cue: "Atme beim Anheben aus. Halte das Becken waagerecht und senk es langsam wieder ab.",
  },
  bridgeHold: {
    title: "Schulterbrücke mit kurzer Pause oben", image: "bruecke", loop: "bruecke",
    setup: "Leg dich auf den Rücken und stell beide Füße auf.",
    cue: "Heb beim Ausatmen das Becken an. Atme oben kurz weiter, bevor du langsam absenkst.",
  },
  sounds: {
    title: "Drei Ausatemlaute ausprobieren", image: "sitz-laut",
    setup: "Setz dich bequem auf einen Stuhl. Stell beide Füße flach auf.",
    cue: "Atme einmal leise fauchend aus, einmal zischend und einmal mit dem ersten Laut aus dem Wort Schule.",
  },
  catStand: {
    title: "Katze-Kuh im Stand", image: "katze-stehen",
    setup: "Beug die Knie leicht und stütz die Hände auf den Oberschenkeln ab.",
    cue: "Öffne den Brustkorb beim Einatmen. Runde den Rücken beim Ausatmen sanft.",
  },
  cat: {
    title: "Katze-Kuh im Vierfüßlerstand", image: "vierfuss-katze", loop: "katze-kuh",
    setup: "Stell die Hände unter die Schultern und die Knie unter die Hüften.",
    cue: "Öffne den Brustkorb beim Einatmen. Runde den Rücken beim Ausatmen und lass den Kopf der Bewegung folgen.",
  },
  armSlide: {
    title: "Hand nach vorn schieben", image: "hand-schieben", side: true,
    setup: "Komm mit beiden Händen und Knien auf die Matte.",
    cue: "Schieb eine Hand nach vorn. Die Fingerspitzen bleiben auf der Matte. Halt Schultern und Becken ruhig.",
  },
  armRaise: {
    title: "Einen Arm anheben", image: "arm-heben", side: true,
    setup: "Beginne mit beiden Händen und Knien auf der Matte.",
    cue: "Streck einen Arm nach vorn, während beide Knie aufliegen. Setz die Hand langsam wieder ab.",
  },
  walk: {
    title: "Locker gehen",
    setup: "Wähle einen freien Weg oder geh auf der Stelle.",
    cue: "Geh in einem angenehmen Tempo. Lass den Atem ruhig fließen.",
  },
  hingeWall: {
    title: "Hüftknick an der Wand", image: "hueftknick", equipment: ["Wand"],
    setup: "Stell dich mit dem Rücken eine kleine Schrittlänge vor eine Wand.",
    cue: "Beug die Knie etwas und schieb das Gesäß zur Wand. Atme beim Wiederaufrichten aus.",
  },
  hinge: {
    title: "Freier Hüftknick", image: "hueftknick-frei",
    setup: "Stell dich hüftbreit hin und beug die Knie leicht.",
    cue: "Schieb das Gesäß zurück, während sich der Oberkörper nach vorn neigt. Beim Wiederaufrichten ausatmen.",
  },
  squat: {
    title: "Freie Kniebeuge", image: "hocke", loop: "kniebeuge",
    setup: "Stell dich etwa hüftbreit hin. Beide Füße haben vollen Bodenkontakt.",
    cue: "Senk das Gesäß langsam ab. Die Knie folgen den Fußspitzen. Atme beim Aufstehen aus.",
  },
  squatOptionalLoad: {
    title: "Kniebeuge mit optionaler leichter Last", image: "hocke", loop: "kniebeuge", equipment: ["Leichte Last optional"],
    setup: "Wähle die vertraute Kniebeuge. Falls du eine leichte Last nutzt, halte sie dicht vor dem Körper.",
    cue: "Belaste beide Füße. Atme beim Aufstehen aus. Behalte bei zusätzlicher Last die zuletzt gut verträgliche Wiederholungszahl bei.",
  },
  shift: {
    title: "Gewicht im Schrittstand verlagern", image: "ausfallschritt-start", side: true, equipment: ["Stabile Haltemöglichkeit"],
    setup: "Stell einen Fuß etwas weiter vor. Halt dich bei Bedarf fest.",
    cue: "Verlagere das Gewicht langsam etwas nach vorn und wieder zurück. Beide Füße bleiben an ihrem Platz.",
  },
  splitSquat: {
    title: "Kleine Kniebeuge im Schrittstand", image: "ausfallschritt-start", side: true,
    setup: "Stell einen Fuß nach vorn und lass beide Füße an ihrem Platz.",
    cue: "Beug beide Knie ein kleines Stück. Atme beim Hochkommen aus.",
  },
  step: {
    title: "Auf eine niedrige Stufe steigen", image: "aufsteigen", side: true, equipment: ["Niedrige feste Stufe mit Haltemöglichkeit"],
    setup: "Stell den ganzen vorderen Fuß auf die niedrige Stufe. Nutze das Geländer oder eine feste Stütze.",
    cue: "Atme beim Aufsteigen aus und steig kontrolliert wieder herunter.",
  },
  lift: {
    title: "Leichte Last von erhöhter Fläche heben", image: "tragen", equipment: ["Leichte Last", "Stabile erhöhte Ablage"],
    setup: "Stell eine kleine, gut greifbare Last auf eine stabile Ablage. Stell dich dicht davor.",
    cue: "Geh leicht in die Knie. Beim Anheben ausatmen und die Last nah am Körper führen. Setz sie kontrolliert zurück.",
  },
  liftCarry: {
    title: "Last aufnehmen und halten", image: "tragen", equipment: ["Leichte Last", "Stabile erhöhte Ablage"],
    setup: "Beginne mit einer gut greifbaren, leichten Last auf einer stabilen Ablage.",
    cue: "Atme beim Anheben aus und halte die Last nah am Körper. Atme weiter und setz sie kontrolliert zurück.",
  },
  carry: {
    title: "Last kurz tragen", image: "tragen", equipment: ["Leichte Last"],
    setup: "Nimm eine vertraute leichte Last auf und wähle einen freien Weg.",
    cue: "Trag die Last dicht am Körper. Lass den Atem fließen und setz beim Wenden die Füße um.",
  },
  legSlide: {
    title: "Bein nach hinten schieben", image: "vierfuss", side: true,
    setup: "Komm auf Hände und Knie.",
    cue: "Schieb die Zehen eines Fußes nach hinten über die Matte. Halt das Becken ruhig und bring das Knie zurück.",
  },
  birdDog: {
    title: "Bird-Dog", image: "bird-dog", loop: "bird-dog", side: true,
    setup: "Stell im Vierfüßlerstand die Hände unter die Schultern und die Knie unter die Hüften.",
    cue: "Streck beim Ausatmen einen Arm und das gegenüberliegende Bein. Führ beide zurück, ohne das Becken zu drehen.",
  },
  wallSupport: {
    title: "Seitlicher Wandstütz", image: "wandstuetz", side: true, equipment: ["Wand"],
    setup: "Stell dich seitlich an die Wand und leg den wandnahen Unterarm an.",
    cue: "Lehn dich sanft gegen die Wand. Lass den Körper lang und atme weiter.",
  },
  sideSupport: {
    title: "Seitstütz auf den Knien", image: "seitstuetz", loop: "seitstuetz", side: true,
    setup: "Leg dich auf die Seite. Stell den Ellenbogen unter die Schulter und beug die Knie.",
    cue: "Heb die Hüfte an und stütz dich auf Unterarm und unterem Knie. Atme weiter und senk dich kontrolliert ab.",
  },
  heelSlide: {
    title: "Ferse auf der Matte schieben", image: "ferse-schieben", side: true,
    setup: "Leg dich auf den Rücken und stell beide Füße auf.",
    cue: "Lass eine Ferse beim Ausatmen nach vorn gleiten und hol sie zurück. Halte den Rumpf ruhig.",
  },
  heelTap: {
    title: "Fersentipp aus der Käfer-Lage", image: "tabletop-ferse", loop: "fersen-tip", side: true,
    setup: "Leg dich auf den Rücken. Heb die Beine mit gebeugten Knien an.",
    cue: "Führ beim Ausatmen eine Ferse zur Matte. Hol das Bein zurück und lass den Rumpf ruhig.",
  },
  pulseSeat: {
    title: "Kurzer Impuls im Sitz", image: "sitz",
    setup: "Setz dich aufrecht hin und stell die Füße flach auf.",
    cue: "Spann den Beckenboden beim Ausatmen kurz und sanft an. Löse danach vollständig.",
  },
  pulseStand: {
    title: "Kurzer Impuls im Stand", image: "stehen",
    setup: "Stell dich bequem hin und lass den Atem fließen.",
    cue: "Spann kurz und sanft an, dann lass los. Optional kannst du den Impuls vor einem einzelnen Husten üben.",
  },
  rowFree: {
    title: "Rudern ohne Band",
    setup: "Stell dich aufrecht hin und beug die Ellenbogen locker.",
    cue: "Führ die Ellenbogen dicht am Körper nach hinten. Atme dabei aus und lass die Schultern locker.",
  },
  rowBand: {
    title: "Rudern mit leichtem Band", image: "band-rudern", equipment: ["Leichtes Band mit sicherer Befestigung"],
    setup: "Befestige das Band sicher etwa auf Ellenbogenhöhe. Stell dich aufrecht davor und nimm beide Enden in die Hände.",
    cue: "Zieh beim Ausatmen die Ellenbogen dicht am Körper nach hinten. Lass sie langsam wieder nach vorn gehen.",
  },
};

const reps = (move, amount, sets = 1) => ({ move, reps: amount, sets });
const time = (move, seconds, sets = 1) => ({ move, seconds, sets });
const round = (...moves) => [...moves, ...moves];

const UNITS = [
  ["Atem wahrnehmen", "technik", [4, 6], "Nimm zuerst die Bewegung der Rippen wahr. In der nächsten Einheit kommt sanftes Anspannen dazu.",
    [reps("breathFloor",4,2)], [reps("breathFloor",4),reps("breathSeat",4)]],
  ["Sanft anspannen und lösen", "technik", [4, 7], "Übe, die Spannung bewusst aufzubauen und wieder vollständig zu lösen.",
    [reps("releaseFloor",5)], [reps("releaseSeat",5,2)]],
  ["Ausatmen beim Aufstehen", "kraft", [12, 14], "Verbinde die Ausatmung mit einer Bewegung aus dem Alltag.",
    [reps("sitAssist",5,2)], [reps("sitFree",8,2)]],
  ["Erste Schulterbrücke", "kraft", [12, 14], "Übe zuerst die Bewegung des Beckens und nutze sie anschließend in der Brücke.",
    [reps("tilt",6),reps("bridgeSmall",5,2)], [reps("tilt",6),reps("bridge",8,2)]],
  ["Ruhiger Techniktag", "technik", [5, 7], "Wiederhole das Lösen. Wenn du möchtest, probiere kurz aus, wie sich verschiedene Ausatemlaute anfühlen.",
    [reps("breathSeat",4),reps("releaseSeat",5),reps("sounds",3)], [reps("breathStand",4),reps("releaseStand",5),reps("sounds",3)]],
  ["Wiederholung der Brücke", "kraft", [12, 15], "Wiederhole die vertraute Bewegung. In der Aufbauvariante bleibst du oben kurz in der Position.",
    [reps("bridgeSmall",6,2)], [reps("bridgeHold",8,2)]],
  ["Katze-Kuh", "technik", [4, 7], "Bewege den Rücken im Atemrhythmus. Die Variante im Vierfüßler bereitet auf die nächste Einheit vor.",
    [reps("catStand",6)], [reps("cat",6,2)]],
  ["Vierfüßler mit Armbewegung", "technik", [6, 8], "Übe, den Rumpf ruhig zu halten, während sich eine Hand oder ein Arm bewegt.",
    [reps("armSlide",5,2)], [reps("armRaise",6,2)]],
  ["Aufstehen und Brücke", "kraft", [12, 17], "Wiederhole zwei bekannte Übungen und verbinde das Aufrichten mit der Ausatmung.",
    [reps("sitAssist",6,2),reps("bridgeSmall",6,2)], [reps("sitFree",8,2),reps("bridge",8,2)]],
  ["Erholung und Rückblick", "erholung", [5, 8], "Geh locker und erinnere dich daran, welche Variante du am besten kontrollieren konntest.",
    [time("walk",240),reps("breathSeat",3)], [time("walk",360),reps("breathStand",3)]],
  ["Hüftknick lernen", "technik", [5, 8], "Der Hüftknick bereitet das Aufnehmen einer Last vor.",
    [reps("hingeWall",6,2)], [reps("hinge",8,2)]],
  ["Kniebeuge wiederholen", "kraft", [12, 17], "Übertrage das bekannte Aufstehen auf eine Kniebeuge.",
    [reps("sitFree",6,2)], [reps("squat",6,3)]],
  ["Belastung im Schrittstand", "kraft", [12, 17], "Übe, dein Gewicht in einer versetzten Fußstellung zu kontrollieren.",
    [reps("shift",5,2)], [reps("splitSquat",6,2)]],
  ["Aufsteigen und anheben", "kraft", [14, 20], "Übe zuerst eine Stufe und danach den Hüftknick oder das Anheben einer leichten Last.",
    [reps("step",5,2),reps("hingeWall",6)], [reps("step",6,2),reps("lift",6,2)]],
  ["Erholung und Lösen", "erholung", [5, 8], "Bewege dich locker und gib dir am Ende Zeit zum Loslassen.",
    [time("walk",240),reps("breathSeat",4)], [time("walk",360),reps("breathStand",4)]],
  ["Bird-Dog vorbereiten", "kraft", [12, 17], "Nutze die Ruhe im Vierfüßlerstand jetzt für eine Beinbewegung oder eine diagonale Streckung.",
    [reps("legSlide",6,2)], [reps("birdDog",6,2)]],
  ["Seitliche Stützkraft", "kraft", [12, 16], "Übe seitliche Stabilität mit Unterstützung an der Wand oder auf der Matte.",
    [time("wallSupport",10,2)], [time("sideSupport",15,2)]],
  ["Ferse führen", "technik", [6, 8], "Halte den Rumpf ruhig, während ein Bein seinen Kontakt zur Matte verändert.",
    [reps("heelSlide",5,2)], [reps("heelTap",6,2)]],
  ["Schrittstand und Seitstütz", "kraft", [14, 20], "Verbinde eine bekannte Standübung mit der seitlichen Stützkraft.",
    [reps("shift",5,2),time("wallSupport",10,2)], [reps("splitSquat",8,2),time("sideSupport",15,2)]],
  ["Technik wiederholen", "technik", [5, 8], "Wiederhole zwei vertraute Bewegungen. Du kannst im Ablauf wählen, welche du üben möchtest.",
    [reps("legSlide",6),reps("heelSlide",5)], [reps("birdDog",6),reps("heelTap",6)]],
  ["Kniebeuge und Brücke", "kraft", [13, 21], "Wiederhole beide Grundübungen. In der Aufbauvariante kannst du eine kleine Last für die Kniebeuge wählen.",
    [reps("sitFree",8,2),reps("bridgeSmall",8,2)], [reps("squatOptionalLoad",8,3),reps("bridge",8,3)]],
  ["Kurzer Impuls im Alltag", "technik", [4, 6], "Übe den Wechsel zwischen einer kurzen Aktivierung und dem vollständigen Loslassen.",
    [reps("pulseSeat",5)], [reps("pulseStand",5,2)]],
  ["Aufsteigen und Rudern", "kraft", [14, 20], "Ergänze die Bewegung für die Beine um eine Zugbewegung für die Arme.",
    [reps("step",6,2),reps("rowFree",8,2)], [reps("step",8,2),reps("rowBand",10,2)]],
  ["Heben und Tragen", "kraft", [12, 18], "Wiederhole das Aufnehmen einer leichten Last. Im Aufbau trägst du sie anschließend ein kurzes Stück.",
    [reps("lift",6,2)], [reps("lift",8,2),time("carry",20,2)]],
  ["Leichter Tag", "erholung", [5, 8], "Nimm dir Zeit für lockere Bewegung und beobachte, wie sich das letzte Training anfühlt.",
    [time("walk",270),reps("breathSeat",3)], [time("walk",360),reps("breathStand",4)]],
  ["Kraftzirkel", "kraft", [15, 22], "Zwei Runden aus vertrauten Bewegungen für Beine, Rücken und Arme.",
    round(reps("sitAssist",6),reps("bridgeSmall",6),reps("rowFree",6)),
    round(reps("squat",8),reps("bridge",8),reps("rowBand",8))],
  ["Rumpfzirkel", "kraft", [15, 22], "Zwei Runden mit diagonalen und seitlichen Bewegungen.",
    round(reps("legSlide",5),time("wallSupport",10),reps("heelSlide",5)),
    round(reps("birdDog",6),time("sideSupport",12),reps("heelTap",6))],
  ["Alltagseinheit", "kraft", [15, 22], "Verbinde Aufstehen, Aufsteigen und Heben und lass dir bei den Übergängen Zeit.",
    [reps("sitFree",6,2),reps("step",6,2),reps("lift",6,2)],
    [reps("squat",8,2),reps("step",8,2),reps("lift",8,2),time("carry",20)]],
  ["Bewegungsfolge", "kraft", [12, 18], "Wiederhole drei vertraute Bewegungen. Der Positionswechsel erfolgt in deinem Tempo.",
    [reps("catStand",6),reps("bridgeSmall",6),reps("sitAssist",6)],
    round(reps("cat",6),reps("bridge",6),reps("squat",6))],
  ["Rückblick und Fortsetzung", "technik", [5, 8], "Wähle vertraute Übungen. Merke dir anschließend eine Einheit, die du regelmäßig wiederholen möchtest.",
    [reps("bridgeSmall",6),reps("sitFree",6)], [reps("bridge",8),reps("squat",8),reps("rowBand",8)]],
].map(([title, kind, minutes, purpose, basic, build], index) => ({
  number: index + 1, phase: Math.floor(index / 5), title, kind, minutes, purpose, basic, build,
  choices: {
    20: [[time("wallSupport",10), time("sideSupport",12)], [time("wallSupport",10), time("sideSupport",12)]],
    30: [[reps("releaseSeat",5),reps("birdDog",6)], [reps("step",5),reps("hinge",6)], []],
  }[index + 1],
}));

const WARMUP = { ...time("walk",90), warmup: true };
const SHARED_CUES = ["seite", "pause", "naechster-satz", "start-bereit"];
