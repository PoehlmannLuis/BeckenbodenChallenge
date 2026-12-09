const $ = (id) => document.getElementById(id);
const narrator = new Audio();
const viewIds = ["home", "prep", "practice", "done"];
const soundModes = ["voice", "gong", "silent"];
const kinds = { technik: "Technik", kraft: "Kraft", erholung: "Erholung" };
const progressKey = "bbc_program_done_v2";
const favoritesKey = "bbc_program_favorites_v2";
const levelKey = "bbc_program_level_v2";

let session;
let tick;
let cueDeadline;
let wakeLock;
let wakePending = false;
let homeFocus;
let lastGong = "start";
let listenQueue = [];
let listening = false;
let preferred = localStorage.getItem(levelKey) === "build" ? "build" : "basic";
let sound = localStorage.getItem("bbc_sound");
if (!soundModes.includes(sound)) sound = "voice";

function readObject(key) {
  try {
    const saved = JSON.parse(localStorage.getItem(key) || "{}");
    return saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {};
  } catch {
    return {};
  }
}

function showView(view, focusId) {
  for (const id of viewIds) $(`${id}-view`).hidden = id !== view;
  $("program-link").hidden = view !== "home";
  if (focusId) {
    window.scrollTo(0, 0);
    $(focusId).focus({ preventScroll: true });
  }
}

function setPose(image, icon) {
  if (icon) image.src = `assets/illustrations/${icon}.webp`;
  else image.removeAttribute("src");
}

function updatePreferred(level) {
  preferred = level;
  localStorage.setItem(levelKey, level);
}

function checkLevel(name, level) {
  document.querySelector(`input[name="${name}"][value="${level}"]`).checked = true;
}

function renderHome(focusId) {
  const done = readObject(progressKey);
  const completed = UNITS.filter((unit) => done[unit.number]).length;
  const next = UNITS.find((unit) => !done[unit.number]);
  const unit = next || UNITS.at(-1);
  const previous = readObject("bbc_done");
  const legacyCount = UNITS.filter((item) => previous[item.number] === true).length;

  $("home-phase").textContent = next ? `Einheit ${unit.number} · ${PHASE_TITLES[unit.phase]}` : "30 von 30 Einheiten";
  $("home-title").textContent = next ? "Deine nächste Einheit" : "Programm geschafft";
  $("home-exercise").textContent = next
    ? `${unit.title} · ca. ${estimatedDuration(buildStages(unit, unit[preferred]))} Min.`
    : "Wähle vertraute Einheiten zum Wiederholen.";
  $("continue-btn").hidden = !next;
  $("continue-btn").onclick = next ? () => openUnit(unit, "continue-btn") : null;
  const preview = unit[preferred].map((dose) => MOVES[dose.move]).find((move) => move.image);
  setPose($("home-image"), preview?.image || "liegen");
  $("summary").textContent = `${completed} von ${UNITS.length} Einheiten abgeschlossen`;
  $("program-progress").value = completed;
  $("legacy-summary").hidden = !legacyCount;
  $("legacy-summary").textContent = `Bisheriger Trainingsplan · ${legacyCount} von 30 Einheiten abgeschlossen.`;
  $("restart-btn").hidden = !completed;
  checkLevel("home-level", preferred);

  const favorites = readObject(favoritesKey);
  const selected = UNITS.filter((item) => favorites[item.number]);
  const repeats = !selected.length && !next ? UNITS.slice(25, 28) : selected;
  $("repeat-view").hidden = !repeats.length;
  $("repeat-units").replaceChildren(...repeats.map((item) => {
    const button = document.createElement("button");
    button.id = `repeat-${item.number}`;
    button.type = "button";
    button.className = "secondary";
    button.textContent = item.title;
    button.onclick = () => openUnit(item, button.id, favorites[item.number]);
    return button;
  }));

  $("program-phases").replaceChildren(...PHASE_TITLES.map((title, index) => {
    const units = UNITS.filter((item) => item.phase === index);
    const phase = document.createElement("details");
    phase.className = "phase";
    phase.open = unit.phase === index || units.some((item) => focusId === `day-${item.number}`);
    const heading = document.createElement("summary");
    heading.innerHTML = `<span class="phase-number">${index + 1}</span><strong>${title}</strong><span class="phase-range">${units[0].number}–${units.at(-1).number}</span>`;
    const list = document.createElement("ul");
    for (const item of units) {
      const row = document.createElement("li");
      const button = document.createElement("button");
      button.id = `day-${item.number}`;
      button.type = "button";
      button.className = "day-choice";
      const duration = estimatedDuration(buildStages(item, item[preferred]));
      button.innerHTML = `<span class="day-number">${item.number}</span><span>${item.title}<small class="day-duration">ca. ${duration} Min.</small></span><span class="day-status"></span>`;
      const label = `Einheit ${item.number}: ${item.title}, ca. ${duration} Minuten`;
      if (done[item.number]) {
        button.lastElementChild.textContent = "✓";
      }
      button.setAttribute("aria-label", done[item.number] ? `${label}, abgeschlossen` : label);
      if (item === next) button.setAttribute("aria-current", "step");
      button.onclick = () => openUnit(item, button.id);
      row.append(button);
      list.append(row);
    }
    phase.append(heading, list);
    return phase;
  }));
  showView("home");
  if (focusId) ($(focusId) || $("home-title")).focus();
}

function buildChoices(unit, level) {
  const count = Math.max(unit.basic.length, unit.build.length);
  return Array.from({ length: count }, (_, index) => {
    const alternatives = [unit.basic[index], unit.build[index], ...(unit.choices?.[index] || [])];
    const unique = [...new Map(alternatives.map((dose) => [JSON.stringify(dose), dose])).values()];
    if (unique.some((dose) => dose?.move === "sounds")) unique.push(undefined);
    return {
      options: [...new Set(unique)],
      selected: unit[level][index],
    };
  });
}

function formatTime(seconds) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

function estimatedDuration(stages) {
  const seconds = stages.reduce((total, stage) => total + (stage.seconds ??
    stage.dose.reps * (MOVES[stage.dose.move].estimatedRepSeconds ?? 4)), 0);
  return formatTime(Math.round(seconds / 5) * 5);
}

function doseText(dose) {
  const { sets, reps, seconds, move } = dose;
  const amount = seconds
    ? seconds >= 60 ? `${formatTime(seconds)} Min.` : `${seconds} Sek.`
    : (move.startsWith("breath") || move === "sounds") ? `${reps} Atemzüge` : `${reps} Wiederholungen`;
  const count = sets > 1 ? `${sets} × ${amount}` : amount;
  return MOVES[move].side ? `${count} je Seite` : count;
}

function activeDoses() {
  return session.choices.map((choice) => choice.selected).filter(Boolean);
}

function openUnit(unit, origin, repeat) {
  homeFocus = origin;
  const level = repeat?.level in LEVELS ? repeat.level : preferred;
  const choices = buildChoices(unit, level);
  if (Array.isArray(repeat?.doses)) {
    choices.forEach((choice, index) => {
      if (index >= repeat.doses.length) return;
      const match = choice.options.findIndex((dose) => JSON.stringify(dose ?? null) === JSON.stringify(repeat.doses[index]));
      if (match >= 0) choice.selected = choice.options[match];
    });
  }
  session = { unit, level, choices, status: "ready" };
  $("gong-feedback").hidden = true;
  $("ex-phase").textContent = `Einheit ${unit.number} · ${kinds[unit.kind]}`;
  $("ex-name").textContent = unit.title;
  $("ex-benefit").textContent = unit.purpose;
  renderPrep();
  showView("prep", "ex-name");
}

function renderPrep(focusIndex) {
  const { unit, level, choices } = session;
  const doses = activeDoses();
  const moves = doses.map((dose) => MOVES[dose.move]);
  const equipment = [...new Set(moves.flatMap((move) => move.equipment || []))];
  const preview = moves.find((move) => move.image);
  checkLevel("prep-level", level);
  $("equipment").textContent = equipment.length ? `Bereitlegen: ${equipment.join(", ")}` : "";
  $("setup-figure").hidden = !preview;
  setPose($("setup-image"), preview?.image);
  $("setup-caption").textContent = preview?.setup || "";
  const stages = buildStages(unit, doses);
  const rest = stages.find((stage) => stage.rest);
  const timing = [];
  if (stages[0]?.dose?.warmup) timing.push(`${formatTime(WARMUP.seconds)} Min. Aufwärmen`);
  if (rest) timing.push(`${rest.seconds} Sek. pro Pause`);
  const details = timing.length ? ` · ${timing.join(" · ")}.` : "";
  const pace = doses.some((dose) => dose.reps) ? " Wiederholungen im eigenen Tempo." : "";
  const rhythm = rest ? " Nach der Pause geht es automatisch weiter." : "";
  $("part-plan-note").textContent = stages.length
    ? `Ca. ${estimatedDuration(stages)} Min.${details}${pace}${rhythm}`
    : "Wähle mindestens eine Übung.";
  $("part-plan-list").replaceChildren(...choices.map((choice, index) => {
    const row = document.createElement("li");
    const dose = choice.selected;
    const move = dose && MOVES[dose.move];
    const summary = document.createElement("strong");
    summary.textContent = move ? `${move.title} · ${doseText(dose)}` : "Optionale Übung ausgelassen";
    row.append(summary);
    if (move) {
      const description = document.createElement("p");
      description.textContent = `${move.setup} ${move.cue}`;
      const pelvic = document.createElement("p");
      pelvic.className = "pelvic-cue";
      pelvic.textContent = move.pelvic;
      row.append(description, pelvic);
    }
    if (choice.options.length > 1) {
      const select = document.createElement("select");
      select.className = "plan-move";
      select.setAttribute("aria-label", `Variante für Übung ${index + 1}`);
      choice.options.forEach((option, i) => {
        const label = option ? `${MOVES[option.move].title} · ${doseText(option)}` : "Übung auslassen";
        const selected = JSON.stringify(option) === JSON.stringify(dose);
        select.add(new Option(label, i, selected, selected));
      });
      select.onchange = () => {
        choice.selected = choice.options[Number(select.value)];
        renderPrep(index);
      };
      row.append(select);
    }
    return row;
  }));
  $("start-btn").disabled = !doses.length;
  $("listen-btn").disabled = !doses.length;
  stopNarration();
  renderMovementDemos(moves);
  if (sound !== "silent") prepareGong();
  $("gong-test").hidden = sound === "silent";
  if (focusIndex !== undefined) $("part-plan-list").children[focusIndex].querySelector("select").focus();
}

function closeDemo() {
  const video = $("demo-video");
  if (video.hasAttribute("src")) {
    video.pause();
    video.removeAttribute("src");
    video.load();
  }
  $("demo-panel").hidden = true;
  $("demo-choices").querySelector('[aria-expanded="true"]')?.setAttribute("aria-expanded", "false");
}

function renderMovementDemos(moves) {
  closeDemo();
  const demos = new Map(moves.filter((move) => move.loop).map((move) => [move.loop, move.title]));
  $("movement-demo").hidden = !demos.size;
  $("demo-choices").replaceChildren(...Array.from(demos, ([file, label]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "secondary";
    button.textContent = label;
    button.setAttribute("aria-controls", "demo-panel");
    button.setAttribute("aria-expanded", "false");
    button.onclick = () => {
      const wasOpen = button.getAttribute("aria-expanded") === "true";
      closeDemo();
      if (wasOpen) return;
      stopNarration();
      stopGong();
      button.setAttribute("aria-expanded", "true");
      $("demo-panel").hidden = false;
      const video = $("demo-video");
      video.setAttribute("aria-label", label);
      video.src = `assets/loops/${file}.mp4`;
      video.play().catch(() => {});
    };
    return button;
  }));
}

function stopNarration(message = "") {
  listening = false;
  listenQueue = [];
  narrator.pause();
  narrator.currentTime = 0;
  $("listen-btn").textContent = "Anleitung anhören";
  $("voice-status").textContent = message;
}

function nextNarration() {
  const move = listenQueue.shift();
  if (!move) {
    stopNarration("Anleitung beendet. Du kannst jetzt starten.");
    if (document.activeElement === $("listen-btn")) $("start-btn").focus();
    return;
  }
  narrator.src = `assets/audio/uebung-${move}.mp3`;
  $("voice-status").textContent = MOVES[move].title;
  narrator.play().catch((error) => {
    if (error.name !== "AbortError" && listening) {
      stopNarration("Die Aufnahme konnte gerade nicht abgespielt werden. Die Anleitung steht im Ablauf.");
    }
  });
}

function toggleNarration() {
  if (listening) {
    stopNarration();
    return;
  }
  closeDemo();
  stopGong();
  listenQueue = [...new Set(activeDoses().map((dose) => dose.move))];
  listening = true;
  $("listen-btn").textContent = "Vorlesen stoppen";
  nextNarration();
}

function soundGong(type) {
  lastGong = type;
  $("gong-feedback").hidden = true;
  playGong(type).catch((error) => {
    if (error.name !== "AbortError" && session && sound !== "silent") $("gong-feedback").hidden = false;
  });
}

function signal(type) {
  stopSpokenCue();
  if (sound !== "silent") soundGong(type);
}

function buildStages(unit, doses) {
  const stages = [];
  if (unit.kind === "kraft" && doses.length) stages.push({ dose: WARMUP, set: 1, seconds: WARMUP.seconds });
  const rest = unit.kind === "kraft" ? 60 : 30;
  doses.forEach((dose, index) => {
    for (let set = 1; set <= dose.sets; set++) {
      const work = { dose, set, exercise: index + 1, seconds: dose.seconds };
      if (stages.at(-1)?.dose) {
        stages.push({ setup: true, seconds: 15 });
      }
      if (MOVES[dose.move].side) {
        stages.push({ ...work, side: 1 });
        if (dose.seconds) stages.push({ setup: true, sideChange: true, seconds: 10 });
        stages.push({ ...work, side: 2 });
      } else {
        stages.push(work);
      }
      if (set < dose.sets || (unit.kind === "kraft" && index < doses.length - 1)) {
        stages.push({ rest: true, seconds: rest });
      }
    }
  });
  return stages;
}

function currentStage() {
  return session.stages[session.index];
}

function stageDescription(stage) {
  if (stage.rest) return "Pause";
  if (stage.setup) return stage.sideChange ? "Seite wechseln" : "Position einnehmen";
  return stage.dose.warmup ? "Aufwärmen" : MOVES[stage.dose.move].title;
}

function nextButtonLabel(stage, next) {
  if (stage.rest) return "Pause beenden";
  if (stage.setup) return "Übung starten";
  if (stage.dose.warmup) return "Aufwärmen beenden";
  if (next?.side === 2 || next?.sideChange) return "Seite wechseln";
  if (!next) return "Einheit abschließen";
  if (stage.dose.move === "walk") return "Gehen beenden";
  if (stage.dose.move === "carry") return "Tragen beenden";
  if (stage.dose.seconds && stage.dose.move.startsWith("breath")) return "Weiter";
  if (stage.seconds) return "Halten beenden";
  return "Satz erledigt";
}

function renderStage() {
  const stage = currentStage();
  const next = session.stages[session.index + 1];
  const work = stage.dose ? stage : next;
  const move = MOVES[work.dose.move];
  const paused = session.status === "paused";
  const guiding = session.status === "guiding" || (paused && session.resumeCue);
  const extendButton = $("extend-rest-btn");
  const count = work.dose.warmup ? ""
    : `Übung ${work.exercise} von ${session.exerciseCount} · Satz ${work.set} von ${work.dose.sets}${work.side ? ` · Seite ${work.side} von 2` : ""}`;
  $("stage-title").textContent = stageDescription(stage);
  $("stage-count").textContent = stage.rest ? "" : count;
  $("stage-dose").hidden = stage.rest || stage.setup || work.dose.warmup;
  $("stage-dose").textContent = doseText({ ...work.dose, sets: 1 });
  $("stage-art").hidden = !move.image || stage.rest;
  setPose($("stage-image"), move.image);
  $("stage-image").classList.toggle("mirrored", work.side === 2);
  $("stage-instruction").textContent = stage.rest ? `Als Nächstes: ${move.title} · Satz ${work.set} von ${work.dose.sets}`
    : stage.setup ? move.title : move.cue;
  $("stage-pelvic").textContent = stage.rest ? PELVIC_REST : move.pelvic;
  $("stage-caption").hidden = !!stage.dose;
  $("stage-caption").textContent = move.setup;
  $("clock").hidden = !stage.seconds;
  $("time-label").textContent = guiding ? "Beginnt nach der Ansage"
    : stage.rest ? "Pause verbleibend" : stage.setup ? "Start in" : "Verbleibend";
  $("pause-btn").textContent = paused ? "Fortsetzen" : stage.rest ? "Pausentimer anhalten" : "Anhalten";
  if (!stage.rest && document.activeElement === extendButton) $("pause-btn").focus({ preventScroll: true });
  extendButton.hidden = !stage.rest;
  $("next-part-btn").textContent = guiding ? "Ansage überspringen" : nextButtonLabel(stage, next);
  $("next-part-btn").disabled = paused;
  renderClock();
}

function renderClock() {
  const stage = currentStage();
  if (stage.seconds) $("timer").textContent = formatTime(Math.max(0, Math.ceil(stage.seconds - session.elapsed / 1000)));
  const fraction = stage.seconds ? Math.min(1, session.elapsed / (stage.seconds * 1000)) : 0;
  $("session-progress").value = (session.index + fraction) / session.stages.length * 100;
}

function tickSession() {
  if (session?.status !== "running" || !currentStage().seconds) return;
  session.elapsed = performance.now() - session.startedAt;
  if (session.elapsed >= currentStage().seconds * 1000) advanceStage();
  else renderClock();
}

async function keepScreenOn() {
  if (!navigator.wakeLock || document.hidden || wakeLock || wakePending) return;
  const activeSession = session;
  wakePending = true;
  try {
    const lock = await navigator.wakeLock.request("screen");
    if (session !== activeSession || !["running", "guiding"].includes(session.status)) {
      await lock.release();
      return;
    }
    wakeLock = lock;
    lock.addEventListener("release", () => {
      if (wakeLock === lock) wakeLock = null;
    });
  } catch {
    // Browsers and power-saving modes can deny the wake lock.
  } finally {
    wakePending = false;
  }
}

function stopClock() {
  clearInterval(tick);
  clearTimeout(cueDeadline);
  stopSpokenCue();
  stopGong();
  if (wakeLock) {
    wakeLock.release().catch(() => {});
    wakeLock = null;
  }
}

function runStage() {
  clearInterval(tick);
  session.status = "running";
  session.startedAt = performance.now() - session.elapsed;
  if (currentStage().seconds) tick = setInterval(tickSession, 200);
  keepScreenOn();
}

function advanceStage() {
  const next = session.stages[session.index + 1];
  if (!next) {
    finishSession(true);
    return;
  }
  session.index++;
  session.elapsed = 0;
  enterStage("change");
}

function stageCues(stage) {
  if (stage.rest) return ["pause"];
  if (stage.sideChange) return ["seite"];
  if (stage.setup) return [];
  const cues = [doseCueName(stage.dose), `satz-${stage.dose.move}`, "jetzt"];
  if (stage.side === 2 && !stage.seconds) cues.unshift("seite");
  return cues;
}

function finishCue() {
  if (session?.status !== "guiding") return;
  clearTimeout(cueDeadline);
  stopSpokenCue();
  runStage();
  renderStage();
  $("practice-status").textContent = "Jetzt beginnen.";
}

function guideStage(delay) {
  clearInterval(tick);
  session.status = "guiding";
  renderStage();
  $("practice-status").textContent = "Ansage läuft.";
  keepScreenOn();
  // Keep the session usable if playback never starts or the device suspends audio.
  cueDeadline = setTimeout(finishCue, 15000);
  playSpokenCue(stageCues(currentStage()), finishCue, delay);
}

function enterStage(gong) {
  signal(gong);
  const stage = currentStage();
  // Let the gong decay before speaking the repetition count.
  const delay = 1.65;
  if (sound === "voice" && stage.dose) {
    guideStage(delay);
    return;
  }
  runStage();
  renderStage();
  $("practice-status").textContent = stageDescription(stage);
  const cues = stageCues(stage);
  if (sound === "voice" && cues.length) playSpokenCue(cues, undefined, delay);
}

function startSession() {
  stopNarration();
  closeDemo();
  const doses = activeDoses();
  if (!doses.length) return;
  session.exerciseCount = doses.length;
  session.stages = buildStages(session.unit, doses);
  session.index = 0;
  session.elapsed = 0;
  $("practice-title").textContent = `Einheit ${session.unit.number} · ${session.unit.title}`;
  $("practice-status").textContent = "";
  if (sound === "voice") {
    unlockVoice();
    prepareCues(new Set(session.stages.flatMap(stageCues)));
  }
  enterStage("start");
  showView("practice", "practice-title");
}

function togglePause() {
  if (session.status === "paused") {
    if (sound === "voice") unlockVoice();
    if (session.resumeCue) {
      session.resumeCue = false;
      guideStage();
      return;
    }
    runStage();
    renderStage();
    $("practice-status").textContent = "Training läuft weiter.";
    return;
  }
  if (!["running", "guiding"].includes(session.status)) return;
  session.resumeCue = session.status === "guiding";
  if (!session.resumeCue) session.elapsed = performance.now() - session.startedAt;
  session.status = "paused";
  stopClock();
  renderStage();
  $("practice-status").textContent = "Training pausiert.";
}

function extendRest() {
  const stage = currentStage();
  if (!stage.rest) return;
  stage.seconds += 30;
  renderClock();
  $("practice-status").textContent = "Pause um 30 Sekunden verlängert.";
}

function updateSaveButton() {
  const saved = !!readObject(favoritesKey)[session.unit.number];
  $("save-btn").textContent = saved ? "Zum Wiederholen gemerkt" : "Zum Wiederholen merken";
  $("save-btn").setAttribute("aria-pressed", String(saved));
}

function finishSession(completed) {
  session.status = "done";
  stopClock();
  const { number } = session.unit;
  const done = readObject(progressKey);
  if (completed) {
    signal("end");
    done[number] = true;
    localStorage.setItem(progressKey, JSON.stringify(done));
  }
  const allDone = UNITS.every((unit) => done[unit.number]);
  $("done-day").textContent = `Einheit ${number} von ${UNITS.length}`;
  $("done-title").textContent = !completed ? "Einheit unterbrochen" : allDone ? "Programm geschafft" : "Einheit geschafft";
  $("done-note").textContent = !completed ? "Nimm dir eine Pause. Bei wiederkehrenden Beschwerden lass die Belastung durch eine Beckenboden-Physiotherapie abklären."
    : allDone ? "Wähle vertraute Einheiten zum Wiederholen. In der Übersicht findest du deine gemerkten Einheiten." : "Wähle für den Wiedereinstieg aus, wie sich die Einheit angefühlt hat.";
  $("done-feedback").hidden = !completed;
  $("save-btn").hidden = !completed;
  for (const input of $("done-feedback").querySelectorAll("input")) input.checked = false;
  $("done-recommendation").textContent = "";
  $("done-help").hidden = completed;
  updateSaveButton();
  showView("done", "done-title");
}

function returnHome(focus) {
  if (["running", "guiding", "paused"].includes(session?.status) && !window.confirm("Diese Einheit wirklich verlassen?")) return;
  stopClock();
  stopNarration();
  closeDemo();
  session = null;
  $("gong-feedback").hidden = true;
  renderHome(focus);
}

$("home-btn").onclick = () => returnHome("home-title");
$("program-link").onclick = (event) => {
  event.preventDefault();
  $("program-title").focus();
};
$("home-level").onchange = (event) => {
  updatePreferred(event.target.value);
  renderHome();
};
$("prep-level").onchange = (event) => {
  session.level = event.target.value;
  session.choices = buildChoices(session.unit, session.level);
  renderPrep();
};
$("prep-back").onclick = () => returnHome(homeFocus);
$("listen-btn").onclick = toggleNarration;
narrator.onended = () => {
  if (listening) nextNarration();
};
$("start-btn").onclick = startSession;
$("pause-btn").onclick = togglePause;
$("extend-rest-btn").onclick = extendRest;
$("symptom-btn").onclick = () => finishSession(false);
$("leave-btn").onclick = () => returnHome(homeFocus);
$("finish-btn").onclick = () => returnHome("home-title");
$("next-part-btn").onclick = () => {
  if (session.status === "guiding") finishCue();
  else if (session.status === "running") advanceStage();
};
$("done-feedback").onchange = (event) => {
  const feedback = event.target.value;
  updatePreferred(feedback === "fine" ? session.level : "basic");
  $("done-help").hidden = feedback !== "symptoms";
  $("done-recommendation").textContent = {
    fine: "Du kannst beim nächsten Mal mit dieser Stufe weitermachen.",
    easier: "Für die nächste Einheit sind die Grundlagen vorausgewählt.",
    symptoms: "Bei wiederkehrenden Beschwerden lass die Belastung fachlich abklären, bevor du steigerst.",
  }[feedback];
};
$("save-btn").onclick = () => {
  const favorites = readObject(favoritesKey);
  const { number } = session.unit;
  if (favorites[number]) delete favorites[number];
  else favorites[number] = { level: session.level, doses: session.choices.map((choice) => choice.selected ?? null) };
  localStorage.setItem(favoritesKey, JSON.stringify(favorites));
  updateSaveButton();
};
$("sound-settings").onchange = (event) => {
  sound = event.target.value;
  localStorage.setItem("bbc_sound", sound);
  stopGong();
  $("gong-feedback").hidden = true;
  $("gong-test").hidden = sound === "silent";
  if (sound !== "silent") prepareGong();
};
$("gong-test").onclick = () => {
  closeDemo();
  stopNarration();
  soundGong("start");
};
$("gong-retry").onclick = () => soundGong(lastGong);
$("demo-close").onclick = () => {
  const button = $("demo-choices").querySelector('[aria-expanded="true"]');
  closeDemo();
  button?.focus();
};
document.querySelector(`input[name="sound"][value="${sound}"]`).checked = true;
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && ["running", "guiding"].includes(session?.status)) {
    tickSession();
    if (["running", "guiding"].includes(session.status)) keepScreenOn();
  }
});
$("restart-btn").onclick = () => {
  if (!window.confirm("Fortschritt dieses Trainingsplans zurücksetzen?")) return;
  localStorage.removeItem(progressKey);
  renderHome("home-title");
};
renderHome();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
