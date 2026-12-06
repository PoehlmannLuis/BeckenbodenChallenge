const $ = (id) => document.getElementById(id);
const narrator = new Audio();
const viewIds = ["home", "prep", "practice", "done"];
const soundModes = ["voice", "gong", "silent"];
let session;
let tick;
let wakeLock;
let wakePending = false;
let homeFocus;
let lastGong = "start";
let sound = localStorage.getItem("bbc_sound");
if (!soundModes.includes(sound)) sound = "voice";

function getDoneDays() {
  try {
    const saved = JSON.parse(localStorage.getItem("bbc_done") || "{}");
    return saved && typeof saved === "object" ? saved : {};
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
  image.src = `assets/illustrations/${icon}.webp`;
}

function renderHome(focusId) {
  const done = getDoneDays();
  const next = CHALLENGE.find((entry) => !done[entry.day]);
  const entry = next || CHALLENGE.at(-1);
  const completed = CHALLENGE.filter((day) => done[day.day]).length;
  $("home-phase").textContent = next ? `Tag ${entry.day} · ${PHASE_TITLES[entry.phase - 1]}` : "30 von 30 Tagen";
  $("home-title").textContent = next ? "Deine nächste Einheit" : "Challenge geschafft";
  $("home-exercise").textContent = next ? `${entry.title} · ca. ${entry.minutes} Min.` : "Du kannst jede Einheit im Programm erneut öffnen.";
  $("continue-btn").hidden = !next;
  $("continue-btn").onclick = next ? () => openDay(entry, "continue-btn") : null;
  setPose($("home-image"), SESSION_GUIDES[entry.day - 1].figures[0][0]);
  $("summary").textContent = `${completed} von 30 Einheiten abgeschlossen`;
  $("program-progress").value = completed;

  $("program-phases").replaceChildren(...PHASE_TITLES.map((title, index) => {
    const days = CHALLENGE.filter((day) => day.phase === index + 1);
    const phase = document.createElement("details");
    phase.className = "phase";
    phase.open = entry.phase === index + 1 || days.some((day) => focusId === `day-${day.day}`);
    const heading = document.createElement("summary");
    heading.innerHTML = `<span class="phase-number">${index + 1}</span><strong>${title}</strong><span class="phase-range">Tag ${days[0].day}–${days.at(-1).day}</span>`;
    const list = document.createElement("ul");
    for (const day of days) {
      const row = document.createElement("li");
      const button = document.createElement("button");
      button.id = `day-${day.day}`;
      button.type = "button";
      button.className = "day-choice";
      button.innerHTML = `<span class="day-number">Tag ${day.day}</span><span>${day.title}</span><span class="day-status">${done[day.day] ? "✓" : ""}</span>`;
      if (done[day.day]) button.lastElementChild.setAttribute("aria-label", "Abgeschlossen");
      if (day === next) button.setAttribute("aria-current", "step");
      button.onclick = () => openDay(day, button.id);
      row.append(button);
      list.append(row);
    }
    phase.append(heading, list);
    return phase;
  }));
  showView("home");
  if (focusId) $(focusId).focus();
}

function figure([icon, caption]) {
  const element = document.createElement("figure");
  element.className = "pose";
  const image = new Image();
  image.alt = "";
  setPose(image, icon);
  const label = document.createElement("figcaption");
  label.textContent = caption;
  element.append(image, label);
  return element;
}

function openDay(entry, origin) {
  $("gong-feedback").hidden = true;
  homeFocus = origin;
  const guide = SESSION_GUIDES[entry.day - 1];
  const breath = entry.day === 1 ? BREATH_PRACTICE : null;
  const timedParts = guide.partSeconds > 0;
  const manualParts = !!guide.parts && !timedParts;
  let duration = entry.minutes * 60;
  if (breath) duration = (breath.inhale + breath.exhale) * breath.repetitions;
  if (timedParts) duration = guide.parts.length * guide.partSeconds;
  session = { entry, guide, breath, duration, timedParts, manualParts, elapsedMs: 0, part: 0, pose: 0, status: "ready" };
  const [pose, caption] = guide.figures[0];
  setPose($("setup-image"), pose);
  $("setup-caption").textContent = caption;
  $("ex-phase").textContent = `Tag ${entry.day} · ${PHASE_TITLES[entry.phase - 1]}`;
  $("ex-name").textContent = entry.title;
  $("ex-benefit").textContent = guide.benefit;
  $("ex-pos").textContent = entry.pos;
  $("ex-breath").textContent = `Atemführung: ${entry.breath}`;
  $("ex-reps").textContent = entry.reps;
  $("ex-steps").replaceChildren(...entry.steps.map((text) => {
    const item = document.createElement("li");
    item.textContent = text;
    return item;
  }));
  const additionalFigures = [...guide.figures.slice(1), ...(guide.alternateViews || [])];
  $("ex-figures").replaceChildren(...additionalFigures.map(figure));
  renderPartPlan();
  renderMovementDemos(entry.day);
  $("prep-view").querySelector("details").open = false;
  narrator.src = `assets/audio/tag-${entry.day}.mp3`;
  stopNarration();
  prepareSound();
  showView("prep", "ex-name");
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

function renderMovementDemos(day) {
  closeDemo();
  const demos = MOVEMENT_DEMOS[day] || [];
  $("movement-demo").hidden = !demos.length;
  $("demo-choices").replaceChildren(...demos.map(([file, label]) => {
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

function partCueNames() {
  if (session.breath) return ["einatmen", "ausatmen"];
  if (session.guide.parts === SIDES) return ["seite"];
  const { day } = session.entry;
  return [START_CUES[day], ...(PART_CUES[day] || [])].filter(Boolean);
}

function stopNarration(message = "") {
  narrator.pause();
  narrator.currentTime = 0;
  $("listen-btn").textContent = "Anleitung anhören";
  $("voice-status").textContent = message;
}

async function toggleNarration() {
  closeDemo();
  if (!narrator.paused) {
    stopNarration();
    return;
  }
  $("listen-btn").textContent = "Vorlesen stoppen";
  $("voice-status").textContent = "";
  try {
    await narrator.play();
  } catch (error) {
    if (error.name !== "AbortError" && session?.status === "ready") {
      stopNarration("Die Aufnahme konnte gerade nicht abgespielt werden. Alle Schritte findest du unten.");
    }
  }
}

function formatTime(seconds) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

function partInstruction(index) {
  const { entry, guide } = session;
  if (guide.parts === SIDES) return `${entry.reps}. ${entry.breath}.`;
  return guide.partInstructions?.[index] || "";
}

function renderPartPlan() {
  const { guide, timedParts } = session;
  $("part-plan").hidden = !guide.parts;
  if (!guide.parts) return;
  $("part-plan-note").textContent = timedParts
    ? "Die Abschnitte wechseln automatisch. Mit Ton hörst du bei jedem Wechsel einen Gong."
    : "Wechsle nach den angegebenen Wiederholungen. Mit Ton hörst du beim Wechsel einen Gong.";
  $("part-plan-list").replaceChildren(...guide.parts.map((part, index) => {
    const row = document.createElement("li");
    const name = document.createElement("strong");
    const sound = guide.partSounds?.[index];
    const title = sound ? `${part} · „${sound}“` : part;
    name.textContent = timedParts ? `${title} · ${formatTime(guide.partSeconds)} Min.` : title;
    const instruction = document.createElement("span");
    instruction.textContent = partInstruction(index);
    row.append(name, instruction);
    return row;
  }));
}

function renderStage() {
  const { entry, guide, part, breath } = session;
  const hasParts = !!guide.parts;
  const bySide = guide.parts === SIDES;
  const browsePoses = !hasParts && guide.figures.length > 1;
  const figureIndex = hasParts ? Math.min(part, guide.figures.length - 1) : session.pose;
  const [icon, caption] = guide.figures[figureIndex];
  const [activeIcon, activeCaption] = bySide ? guide.figures.at(-1) : [icon, caption];
  setPose($("stage-image"), activeIcon);
  $("stage-image").classList.toggle("mirrored", bySide && part === 1);
  $("stage-caption").textContent = breath ? "Füße aufgestellt lassen. Die Rippen weiten sich beim Einatmen." : activeCaption;
  const instruction = hasParts ? partInstruction(part) : "";
  $("stage-instruction").hidden = !instruction;
  $("stage-instruction").textContent = instruction;
  $("stage-count").textContent = hasParts
    ? `Teil ${part + 1} von ${guide.parts.length}`
    : browsePoses ? `Bild ${figureIndex + 1} von ${guide.figures.length}` : "";
  $("pose-btn").hidden = !browsePoses;
  $("pose-btn").textContent = figureIndex === guide.figures.length - 1 ? "Erste Position zeigen" : "Nächste Position zeigen";
  $("stage-title").textContent = hasParts ? guide.parts[part] : entry.title;
  const activeSound = guide.partSounds?.[part];
  $("stage-sound").hidden = !activeSound;
  $("stage-sound-value").textContent = activeSound || "";
  $("breath-orb").hidden = !breath;
  const nextPart = guide.parts?.[part + 1];
  const next = $("next-part-btn");
  next.hidden = !nextPart || !session.manualParts;
  next.textContent = bySide ? "Seite wechseln" : nextPart ? `Weiter: ${nextPart}` : "";
  $("complete-btn").hidden = session.timedParts || (session.manualParts && !!nextPart);
}

function setPart(part) {
  session.part = part;
  renderStage();
  $("practice-status").textContent = `${session.guide.parts[part]}. ${partInstruction(part)}`;
  signal("change", session.guide.parts === SIDES ? "seite" : PART_CUES[session.entry.day]?.[part - 1]);
}

function prepareSound() {
  $("gong-test").hidden = sound === "silent";
  if (sound !== "silent") prepareGong();
  if (sound === "voice") prepareCues(partCueNames());
}

function soundGong(type) {
  lastGong = type;
  $("gong-feedback").hidden = true;
  playGong(type).catch((error) => {
    if (error.name !== "AbortError" && session && sound !== "silent") $("gong-feedback").hidden = false;
  });
}

function signal(type, spoken) {
  if (sound === "silent") return;
  soundGong(type);
  if (sound === "voice" && spoken) {
    const activeSession = session;
    const part = session.part;
    playSpokenCue(spoken, () => session === activeSession && session.status === "running" && session.part === part);
  }
}

function renderClock() {
  const { duration, elapsedMs, breath, part, guide, timedParts, manualParts } = session;
  const elapsed = elapsedMs / 1000;
  const remaining = Math.max(0, duration - elapsed);
  $("time-label").textContent = manualParts ? "Trainingszeit" : timedParts ? "In diesem Teil verbleibend" : "Verbleibend";
  $("total-time").hidden = !timedParts;
  if (timedParts) $("total-time").textContent = `Gesamt verbleibend: ${formatTime(Math.ceil(remaining))}`;
  const partRemaining = (part + 1) * guide.partSeconds - elapsed;
  const seconds = manualParts ? Math.floor(elapsed) : Math.ceil(timedParts ? Math.max(0, partRemaining) : remaining);
  $("timer").textContent = formatTime(seconds);
  $("session-progress").value = manualParts ? part / guide.parts.length * 100 : elapsed / duration * 100;
  if (!breath) return;
  const cycle = breath.inhale + breath.exhale;
  const intoCycle = elapsed % cycle;
  const inhaling = intoCycle < breath.inhale;
  const growing = inhaling ? intoCycle / breath.inhale : 1 - (intoCycle - breath.inhale) / breath.exhale;
  $("breath-orb").style.setProperty("--breath-scale", 0.7 + 0.55 * growing);
  const action = inhaling ? "Einatmen" : "Ausatmen";
  $("stage-title").textContent = action;
  if (session.breathAction !== action && session.status === "running") {
    const activeSession = session;
    const initial = !session.breathAction;
    session.breathAction = action;
    $("practice-status").textContent = action;
    if (sound === "voice") {
      playSpokenCue(action.toLowerCase(), () =>
        session === activeSession && session.status === "running" && session.breathAction === action,
        initial ? 0.48 : 0
      );
    }
  }
  $("stage-count").textContent = `Atemzug ${Math.min(breath.repetitions, Math.floor(elapsed / cycle) + 1)} von ${breath.repetitions}`;
}

function tickSession() {
  if (session?.status !== "running") return;
  session.elapsedMs = Math.max(0, Date.now() - session.startedAt);
  if (!session.manualParts && session.elapsedMs >= session.duration * 1000) {
    finishSession();
    return;
  }
  if (session.timedParts) {
    const part = Math.floor(session.elapsedMs / (session.guide.partSeconds * 1000));
    if (part !== session.part) setPart(part);
  }
  renderClock();
}

async function keepScreenOn() {
  if (!navigator.wakeLock || document.hidden || wakeLock || wakePending) return;
  const activeSession = session;
  wakePending = true;
  try {
    const lock = await navigator.wakeLock.request("screen");
    if (session !== activeSession || session?.status !== "running") {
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
  stopSpokenCue();
  stopGong();
  if (wakeLock) {
    wakeLock.release().catch(() => {});
    wakeLock = null;
  }
}

function runClock() {
  session.status = "running";
  session.startedAt = Date.now() - session.elapsedMs;
  tick = setInterval(tickSession, 100);
  $("pause-btn").textContent = "Pause";
  $("next-part-btn").disabled = false;
  if (sound === "voice") unlockVoice();
  keepScreenOn();
}

function startSession() {
  closeDemo();
  stopNarration();
  $("practice-title").textContent = `Tag ${session.entry.day} · ${session.entry.title}`;
  $("practice-status").textContent = "";
  renderStage();
  showView("practice", "practice-title");
  runClock();
  signal("start", START_CUES[session.entry.day]);
  renderClock();
}

function togglePause() {
  if (session.status === "paused") {
    runClock();
    $("practice-status").textContent = "Training läuft weiter.";
    return;
  }
  tickSession();
  if (session.status !== "running") return;
  session.status = "paused";
  stopClock();
  $("pause-btn").textContent = "Fortsetzen";
  $("next-part-btn").disabled = true;
  $("practice-status").textContent = "Training pausiert.";
}

function finishSession() {
  const day = session.entry.day;
  session.status = "done";
  stopClock();
  signal("end");
  const done = getDoneDays();
  done[day] = true;
  localStorage.setItem("bbc_done", JSON.stringify(done));
  const allDone = CHALLENGE.every((entry) => done[entry.day]);
  $("done-day").textContent = `Tag ${day} von 30`;
  $("done-title").textContent = allDone ? "Challenge geschafft" : "Einheit geschafft";
  $("done-note").textContent = allDone ? "Du hast alle 30 Einheiten abgeschlossen." : MOVEMENT_LINKS[day] || session.guide.benefit;
  showView("done", "done-title");
}

function returnHome(focus) {
  if (["running", "paused"].includes(session?.status) && !window.confirm("Diese Einheit wirklich verlassen?")) return;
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
$("prep-back").onclick = () => returnHome(homeFocus);
$("listen-btn").onclick = toggleNarration;
narrator.onended = () => {
  stopNarration("Anleitung beendet. Du kannst jetzt starten.");
  if (document.activeElement === $("listen-btn")) $("start-btn").focus();
};
$("start-btn").onclick = startSession;
$("pause-btn").onclick = togglePause;
$("pose-btn").onclick = () => {
  session.pose = (session.pose + 1) % session.guide.figures.length;
  renderStage();
  $("practice-status").textContent = $("stage-caption").textContent;
};
$("complete-btn").onclick = finishSession;
$("leave-btn").onclick = () => returnHome(homeFocus);
$("finish-btn").onclick = () => returnHome("home-title");
$("next-part-btn").onclick = () => {
  if (session.status !== "running" || !session.manualParts || !session.guide.parts[session.part + 1]) return;
  setPart(session.part + 1);
  if ($("next-part-btn").hidden) $("complete-btn").focus();
};
$("sound-settings").onchange = (event) => {
  sound = event.target.value;
  localStorage.setItem("bbc_sound", sound);
  stopGong();
  $("gong-feedback").hidden = true;
  prepareSound();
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
  if (!document.hidden && session?.status === "running") {
    tickSession();
    if (session.status === "running") keepScreenOn();
  }
});
$("restart-btn").onclick = () => {
  if (!window.confirm("Alle abgeschlossenen Einheiten zurücksetzen?")) return;
  localStorage.removeItem("bbc_start");
  localStorage.removeItem("bbc_done");
  renderHome("home-title");
};
renderHome();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
