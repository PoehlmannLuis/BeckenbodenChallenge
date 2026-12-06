// Each item is a complete spoken thought. The renderer pauses between items.
const lessons = [
  [
    "Leg dich auf den Rücken. Stell beide Füße hüftbreit auf und leg die Hände seitlich an deine Rippen.",
    "Atme vier Sekunden durch die Nase ein. Spür, wie sich die Rippen zur Seite und nach hinten weiten.",
    "Atme sechs Sekunden durch den leicht geöffneten Mund aus. Lass dabei ein leises S hören und den Atem sanft ausströmen.",
    "Wir machen zehn Atemzüge. Starte, sobald du bereit bist."
  ],
  [
    "Leg dich auf den Rücken und stell die Füße auf. Atme ruhig in den Bauch und in die Flanken.",
    "Atme mit einem leisen Pff aus. Schließ die Körperöffnungen sanft und zieh den Beckenboden ein kleines Stück nach innen und oben. Stell dir vor, er fährt wie ein Aufzug eine Etage höher.",
    "Halte die Spannung drei Sekunden. Lass danach vollständig los. Wiederhole die Bewegung acht bis zehn Mal."
  ],
  [
    "Setz dich aufrecht auf einen Stuhl. Stell beide Füße flach auf den Boden und lass das Gesäß auf der Sitzfläche entspannen.",
    "Zuerst atmest du leise fauchend aus. Im zweiten Teil atmest du zischend aus. Im letzten Teil nimm den Laut, den du am Anfang von Schule hörst.",
    "Mach pro Laut drei ruhige Atemzüge. Lass die Ausatmung so lang sein, wie sie sich angenehm anfühlt. Atme danach ganz normal weiter.",
    "Jeder Teil dauert zwei Minuten und zwanzig Sekunden. Der Gong zeigt dir, wann der nächste Laut dran ist."
  ],
  [
    "Leg dich auf den Rücken und stell beide Füße auf. Lass beim Einatmen einen kleinen natürlichen Bogen unter dem unteren Rücken.",
    "Beim Ausatmen machst du ein leises Sch. Heb den Beckenboden sanft an und kipp das Becken nach hinten, bis der untere Rücken die Matte berührt.",
    "Beim nächsten Einatmen löst du die Spannung. Wiederhole die Bewegung zehn Mal."
  ],
  [
    "Setz dich auf einen Stuhl. Beide Füße haben Kontakt zum Boden.",
    "Beim Ausatmen greifst du mit den Zehen leicht in den Boden. Stell dir vor, die Fersen ziehen ein wenig zueinander, ohne dass sie sich bewegen.",
    "Mach ein leises S und heb dabei den Beckenboden sanft an. Beim Einatmen lässt du Füße und Beckenboden wieder locker. Wiederhole das zehn Mal."
  ],
  [
    "Beug im Stehen die Knie leicht und stütz die Hände auf den Oberschenkeln ab.",
    "Beim Einatmen öffnest du den Brustkorb und streckst den Rücken sanft. Beim Ausatmen machst du ein leises Pff und rundest den Rücken.",
    "Zieh dabei das Schambein etwas zum Bauchnabel und heb den Beckenboden sanft an. Wiederhole die Bewegung acht bis zehn Mal."
  ],
  [
    "Leg dich auf den Rücken und leg die Unterschenkel auf einem Stuhl ab. Gib den Beinen Zeit, auf der Unterlage schwer zu werden.",
    "Lass den Atem ruhig in den Bauch und seitlich in die Rippen fließen. Lass den Beckenboden mit jedem Atemzug weich werden.",
    "Bleib ungefähr fünf Minuten bei dieser ruhigen Atmung."
  ],
  [
    "Leg dich auf den Rücken und stell die Füße hüftbreit auf. Atme erst einmal ruhig ein.",
    "Beim Ausatmen machst du ein leises S. Drück die Fersen in die Matte, spann den Beckenboden sanft an und heb das Becken. Oberschenkel und Oberkörper bilden ungefähr eine Linie.",
    "Halte oben kurz. Beim Einatmen senkst du das Becken wieder. Wiederhole die Brücke zehn Mal."
  ],
  [
    "Leg dich auf den Rücken und stell die Füße auf. Heb das Becken beim Ausatmen mit einem leisen S in die Schulterbrücke.",
    "Bleib fünf bis acht Sekunden oben. Atme ruhig weiter, während du den Beckenboden sanft gespannt hältst.",
    "Senk das Becken langsam wieder ab. Wiederhole die Bewegung sechs bis acht Mal."
  ],
  [
    "Komm auf Hände und Knie. Die Hände stehen unter den Schultern, die Knie unter der Hüfte.",
    "Beim Einatmen lässt du den Bauch weich werden und öffnest sanft den Brustkorb. Beim Ausatmen machst du ein leises Sch. Heb den Beckenboden an und runde den Rücken.",
    "Wechsle langsam zwischen beiden Positionen. Wiederhole die Bewegung zehn Mal."
  ],
  [
    "Setz dich aufrecht hin. Atme langsam mit einem leisen Pff aus.",
    "Lenk die Aufmerksamkeit zuerst nach unten in den Bauch, dann in die Mitte und nach oben. Zieh jeden Bereich sanft nach innen. Der Beckenboden bleibt leicht aktiv.",
    "Lass die Ausatmung durch die ganze Bewegung fließen. Wiederhole das sechs Mal."
  ],
  [
    "Leg dich auf den Rücken und stell die Füße auf. Auf glattem Boden kannst du Handtücher oder Socken unter den Fersen verwenden.",
    "Heb das Becken in die Schulterbrücke. Beim Ausatmen machst du ein leises S und schiebst eine Ferse ein kleines Stück vor. Halte das Becken dabei möglichst waagerecht.",
    "Beim Einatmen ziehst du die Ferse zurück. Mach sechs Wiederholungen und wechsle dann die Seite."
  ],
  [
    "Komm auf Hände und Knie. Atme erst einmal ruhig ein.",
    "Beim Ausatmen machst du ein leises Sch und spannst den Beckenboden sanft an. Heb eine Hand und das gegenüberliegende Knie ein kleines Stück ab und führe sie etwas aufeinander zu.",
    "Lass den Rücken dabei möglichst ruhig. Setz Hand und Knie beim Einatmen wieder ab. Mach acht Wiederholungen pro Seite."
  ],
  [
    "Du verbindest heute die Schulterbrücke mit einer Atemübung im Sitzen.",
    "Leg dich zuerst auf den Rücken und stell die Füße auf. Atme mit einem leisen S aus und heb das Becken. Bleib fünf Sekunden oben und atme dabei ruhig weiter.",
    "Wechsle danach in den aufrechten Sitz. Atme fünf Mal ruhig ein und jeweils mit einem leisen Pff wieder aus."
  ],
  [
    "Du kannst für diese Übung sitzen oder stehen.",
    "Spann den Beckenboden beim kurzen Ausatmen auf Pff für etwa eine Sekunde an. Lass gleich wieder ganz los. Atme zwischen den Impulsen ruhig ein.",
    "Mach drei Sätze mit jeweils fünf kurzen Impulsen. Starte den nächsten Satz, sobald du bereit bist."
  ],
  [
    "Komm auf Hände und Knie. Stell die Hände unter die Schultern und lass den Rücken in seiner natürlichen Position.",
    "Beim Ausatmen machst du ein leises S und hebst den Beckenboden sanft an. Strecke den rechten Arm nach vorn und das linke Bein nach hinten, ungefähr auf Rumpfhöhe.",
    "Halte das Becken gerade. Beim Einatmen bringst du Hand und Knie wieder zur Matte. Mach acht Wiederholungen pro Seite."
  ],
  [
    "Leg dich auf die Seite und stütz dich auf deinen Unterarm. Beug die Knie. Dein Kopf bleibt in Verlängerung des Rückens.",
    "Beim Ausatmen machst du ein leises Sch. Spann Beckenboden und seitlichen Bauch sanft an und heb das Becken von der Matte.",
    "Bleib drei bis fünf Sekunden oben und atme weiter. Beim Einatmen senkst du das Becken. Mach sechs Wiederholungen pro Seite."
  ],
  [
    "Leg dich auf den Rücken. Heb die Beine an, bis Hüften und Knie ungefähr rechtwinklig gebeugt sind. Die Arme zeigen zur Decke.",
    "Beim Ausatmen machst du ein leises Pff. Führ eine Ferse langsam zur Matte und lass den unteren Rücken aufliegen.",
    "Hol das Bein beim Einatmen zurück. Mach acht Wiederholungen pro Seite."
  ],
  [
    "Komm auf Hände und Knie und stell die Zehen auf. Atme ruhig ein.",
    "Beim Ausatmen machst du ein leises S und hebst den Beckenboden sanft an. Lass beide Knie ein bis zwei Zentimeter über der Matte schweben.",
    "Bleib zwei bis drei Sekunden in der Position. Setz die Knie beim Einatmen sanft ab. Wiederhole das sechs bis acht Mal."
  ],
  [
    "Leg dich auf den Rücken und beug die Knie im rechten Winkel. Halt einen kleinen Ball oder ein Kissen zwischen dem rechten Ellbogen und dem linken Knie.",
    "Beim Ausatmen machst du ein leises Sch. Drück leicht gegen den Ball, spann den Beckenboden sanft an und streck das freie Bein aus.",
    "Beim Einatmen lässt du den Druck nach und holst das Bein zurück. Mach sechs Wiederholungen pro Seite."
  ],
  [
    "Du beginnst im aufrechten Stand. Mach zehn kurze Impulse. Atme dabei mit einem Pff aus, spann den Beckenboden kurz an und lass wieder los.",
    "Danach folgen fünf Ausfallschritt-Ansätze. Atme beim Absenken ein und beim Aufrichten mit einem leisen S aus."
  ],
  [
    "Stell dich hüftbreit hin. Die Fußspitzen zeigen leicht nach außen.",
    "Beim Einatmen senkst du das Gesäß. Lass den Beckenboden weich werden. Die Knie folgen ungefähr der Richtung der Fußspitzen.",
    "Beim Ausatmen machst du ein leises Pff, drückst die Fersen in den Boden und richtest dich auf. Heb den Beckenboden dabei sanft an. Mach zehn bis zwölf Wiederholungen."
  ],
  [
    "Beginne im Ausfallschritt. Beide Füße bleiben an ihrem Platz.",
    "Beim Einatmen beugst du die Knie und senkst das hintere Knie in Richtung Boden. Beim Ausatmen machst du ein leises S und spannst den Beckenboden sanft an.",
    "Drück dich über den vorderen Fuß wieder hoch. Mach acht Wiederholungen pro Seite."
  ],
  [
    "Leg dich auf den Bauch und stütz die Stirn auf die Handrücken.",
    "Beim Ausatmen machst du ein leises Sch. Drück das Schambein sanft in die Matte, heb den Beckenboden an und lass einen Arm und das gegenüberliegende Bein ein kleines Stück schweben.",
    "Leg Arm und Bein beim Einatmen wieder ab. Wiederhole das acht Mal pro Seite."
  ],
  [
    "Komm in den Seitstütz auf einem Unterarm und dem unteren Knie. Das Becken ist angehoben.",
    "Beim Ausatmen machst du ein leises S und hebst das obere, gestreckte Bein leicht an. Halt die Körpermitte dabei ruhig.",
    "Beim Einatmen senkst du das Bein wieder. Mach sechs Wiederholungen pro Seite."
  ],
  [
    "Stell dich mit den Füßen hüftbreit hin.",
    "Atme ein und sink in drei Sekunden langsam in die Kniebeuge. Atme dann mit einem leisen Pff aus und richte dich in etwa einer Sekunde wieder auf.",
    "Heb beim Aufrichten den Beckenboden an. Wiederhole die Bewegung zehn Mal."
  ],
  [
    "Leg dich auf den Rücken. Heb die Beine an, sodass Hüften und Knie im rechten Winkel gebeugt sind.",
    "Beim Ausatmen machst du ein leises Sch. Führe den rechten Arm nach hinten und streck gleichzeitig das linke Bein nach vorn.",
    "Hol Arm und Bein beim Einatmen zurück. Halte die Körpermitte ruhig. Mach acht Wiederholungen pro Seite."
  ],
  [
    "Stell dich vor den Gegenstand, den du anheben willst. Beug die Knie und atme ein.",
    "Spann den Beckenboden kurz vor dem Anheben sanft an. Atme mit einem leisen Pff aus und heb den Gegenstand nah am Körper an.",
    "Mach zehn Wiederholungen in deinem Tempo."
  ],
  [
    "Heute verbindest du drei vertraute Bewegungen. Du beginnst mit Katze-Kuh im Vierfüßlerstand.",
    "Dann folgst du dem Gong in die Schulterbrücke. Zum Schluss richtest du dich auf und machst Kniebeugen. Jede Bewegung dauert eine Minute.",
    "Lass den Atem auch beim Wechsel ruhig weiterfließen."
  ],
  [
    "Leg dich auf den Rücken und zieh die Knie zum Brustkorb. Greif die Außenkanten deiner Füße.",
    "Schaukle sanft zur einen und zur anderen Seite. Lass den Atem ruhig in den Bauch fließen und gib dem Beckenboden Zeit loszulassen.",
    "Bleib ungefähr sechs bis acht Minuten bei der Bewegung und der ruhigen Atmung."
  ],
];

const tracks = Object.fromEntries(lessons.map((paragraphs, index) => [`tag-${index + 1}`, paragraphs]));

Object.assign(tracks, {
  einatmen: ["Einatmen."],
  ausatmen: ["Ausatmen."],
  seite: ["Wechsle die Seite."],
  "laut-fff": ["Beginne mit leisem Fauchen beim Ausatmen."],
  "laut-ssss": ["Lass die Luft jetzt leise zischend ausströmen."],
  "laut-schhh": ["Jetzt kommt der letzte Laut. Er klingt wie der Anfang von Schule."],
  "satz-2": ["Beginne mit dem zweiten Satz."],
  "satz-3": ["Beginne mit dem dritten Satz."],
  sitz: ["Setz dich jetzt aufrecht hin."],
  ausfallschritte: ["Wechsle zu den Ausfallschritten."],
  bruecke: ["Komm jetzt in die Schulterbrücke."],
  kniebeuge: ["Richte dich auf für die Kniebeugen."],
});

process.stdout.write(JSON.stringify(tracks, null, 2));
