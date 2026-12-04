let currentDay = null;
let timerInterval = null;
let remaining = 0;
let phase = "ready";
let endAt = 0;
let partIndex = 0;
let guide = null;
let narration = null;

const $ = (id) => document.getElementById(id);

function fmt(sec) {
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
}

function getStartDate() {
  let s = localStorage.getItem("bbc_start");
  if (!s) {
    s = new Date().toISOString().slice(0, 10);
    localStorage.setItem("bbc_start", s);
  }
  return s;
}

function getChallengeDay() {
  const start = new Date(getStartDate() + "T00:00:00");
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diff = Math.floor((today - start) / 86400000) + 1;
  return Math.min(Math.max(diff, 1), 30);
}

function getDoneDays() {
  try {
    return JSON.parse(localStorage.getItem("bbc_done") || "{}");
  } catch {
    return {};
  }
}

function markDone(day) {
  const d = getDoneDays();
  d[day] = true;
  localStorage.setItem("bbc_done", JSON.stringify(d));
}

function renderHome() {
  const day = getChallengeDay();
  const entry = CHALLENGE[day - 1];
  const ph = PHASES[entry.phase - 1];
  const done = getDoneDays();
  const doneCount = Object.keys(done).length;

  $("date").textContent = new Date().toLocaleDateString("de-DE", {
    weekday: "long", day: "numeric", month: "long",
  });
  $("summary").textContent = `Tag ${day} von 30 · ${doneCount}/30 Tage erledigt`;

  const badge = $("phase-badge");
  badge.textContent = `Phase ${ph.n}: ${ph.name}`;
  badge.style.background = ph.color;

  const card = $("today-card");
  card.classList.toggle("done", !!done[day]);
  card.innerHTML = `
    <img src="assets/exercises/${entry.icon}.svg" alt="" class="thumb"/>
    <span class="meta">
      <strong>${entry.title}</strong>
      <span>ca. ${entry.minutes} Min. · ${entry.reps}</span>
    </span>
    <span class="check">${done[day] ? "✓" : ""}</span>`;
  card.onclick = () => openDay(entry);

  $("home-view").classList.remove("hidden");
  $("detail-view").classList.add("hidden");
  $("done-view").classList.add("hidden");
}

function openDay(entry) {
  currentDay = entry;
  guide = SESSION_GUIDES[entry.day - 1];
  partIndex = 0;
  $("voice-status").textContent = "";
  phase = "ready";
  remaining = entry.minutes * 60;
  const ph = PHASES[entry.phase - 1];

  $("ex-phase").textContent = `Tag ${entry.day} · Phase ${ph.n}: ${ph.name}`;
  $("ex-name").textContent = entry.title;
  $("ex-benefit").textContent = guide.benefit;
  $("ex-figures").replaceChildren(...guide.figures.map(([icon, caption]) => {
    const figure = document.createElement("figure");
    const image = document.createElement("img");
    image.src = `assets/exercises/${icon}.svg`;
    image.alt = "";
    const label = document.createElement("figcaption");
    label.textContent = caption;
    figure.append(image, label);
    return figure;
  }));
  $("ex-pos").textContent = entry.pos;
  $("ex-steps").innerHTML = entry.steps.map((s) => `<li>${s}</li>`).join("");
  $("ex-breath").textContent = "Atemführung: " + entry.breath;
  $("ex-reps").textContent = `${entry.reps} · Laut: „${entry.sound}“ · ca. ${entry.minutes} Min.`;
  $("done-msg").classList.add("hidden");
  updatePartDisplay();
  updateTimerDisplay();

  $("home-view").classList.add("hidden");
  $("detail-view").classList.remove("hidden");
  $("ex-name").focus();
}

function updatePartDisplay() {
  const parts = guide.parts;
  const status = $("part-status");
  status.classList.toggle("hidden", !parts);
  status.textContent = parts ? `Teil ${partIndex + 1} von ${parts.length}: ${parts[partIndex]}` : "";

  const next = $("next-part-btn");
  const nextPart = parts?.[partIndex + 1];
  next.classList.toggle("hidden", !nextPart || !!guide.partSeconds || phase === "done");
  next.disabled = phase !== "running";
  next.textContent = nextPart ? `Weiter: ${nextPart}` : "";
}

function updateTimerDisplay() {
  $("timer").textContent = fmt(remaining);
  $("start-btn").textContent =
    phase === "running" ? "Pause" : phase === "paused" ? "Weiter" : "Training starten";
  const done = phase === "done";
  $("start-btn").classList.toggle("hidden", done);
  $("finish-btn").classList.toggle("hidden", !done);
  $("listen-btn").classList.toggle("hidden", phase !== "ready");
}

function tickTimer() {
  if (phase !== "running") return;
  remaining = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
  if (remaining === 0) {
    clearInterval(timerInterval);
    phase = "done";
    playGong("end");
    markDone(currentDay.day);
    $("done-msg").classList.remove("hidden");
    updatePartDisplay();
    $("finish-btn").classList.remove("hidden");
    if (document.activeElement === $("start-btn")) $("finish-btn").focus();
  } else if (guide.partSeconds) {
    const elapsed = currentDay.minutes * 60 - remaining;
    const activePart = Math.floor(elapsed / guide.partSeconds);
    if (activePart !== partIndex) {
      partIndex = activePart;
      playGong("change");
      updatePartDisplay();
    }
  }
  updateTimerDisplay();
}

function toggleTimer() {
  if (phase === "running") {
    tickTimer();
    if (phase === "done") return;
    clearInterval(timerInterval);
    phase = "paused";
  } else {
    stopNarration();
    unlockGong();
    if (phase === "ready") playGong("start");
    phase = "running";
    endAt = Date.now() + remaining * 1000;
    timerInterval = setInterval(tickTimer, 250);
  }
  updatePartDisplay();
  updateTimerDisplay();
}

function advancePart() {
  if (phase !== "running" || guide.partSeconds || !guide.parts?.[partIndex + 1]) return;
  partIndex++;
  playGong("change");
  if (!guide.parts[partIndex + 1]) $("start-btn").focus();
  updatePartDisplay();
}

function stopNarration(message = "") {
  if (narration) {
    narration = null;
    window.speechSynthesis.cancel();
  }
  $("listen-btn").textContent = "Anleitung anhören";
  $("voice-status").textContent = message;
}

function toggleNarration() {
  if (narration) {
    stopNarration();
    return;
  }
  const speech = window.speechSynthesis;
  if (!speech || !window.SpeechSynthesisUtterance) {
    stopNarration("Vorlesen ist in diesem Browser nicht verfügbar.");
    return;
  }
  const { title, day, pos, steps, breath, reps } = currentDay;
  const timing = guide.partSeconds
    ? "Ein Gong kündigt nach jeder Minute den nächsten Teil oder das Ende an."
    : guide.parts ? "Tippe nach jedem Teil auf Weiter. Ein Gong signalisiert den Wechsel." : "";
  const text = [
    `Tag ${day}. ${title}.`, guide.benefit, `Ausgangsposition: ${pos}.`,
    ...steps.map((step) => `${step}.`), `Atemführung: ${breath}.`, `${reps}.`, timing,
    "Wenn du bereit bist, tippe auf Training starten.",
  ].join(" ").replaceAll("Sek.", "Sekunden").replaceAll("Min.", "Minuten");
  const utterance = germanNarration(text);
  narration = utterance;
  utterance.onend = () => {
    if (narration !== utterance) return;
    stopNarration("Anleitung beendet. Du kannst jetzt das Training starten.");
    if (document.activeElement === $("listen-btn")) $("start-btn").focus();
  };
  utterance.onerror = () => {
    if (narration === utterance) stopNarration("Vorlesen ist gerade nicht verfügbar. Du kannst die Anleitung lesen und direkt starten.");
  };
  $("listen-btn").textContent = "Vorlesen stoppen";
  $("voice-status").textContent = "";
  speech.speak(utterance);
}

document.addEventListener("DOMContentLoaded", () => {
  $("start-btn").addEventListener("click", toggleTimer);
  $("listen-btn").addEventListener("click", toggleNarration);
  $("next-part-btn").addEventListener("click", advancePart);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) tickTimer();
  });
  $("back-btn").addEventListener("click", () => {
    stopNarration();
    clearInterval(timerInterval);
    phase = "ready";
    renderHome();
    $("today-card").focus();
  });
  $("finish-btn").addEventListener("click", () => {
    clearInterval(timerInterval);
    const done = getDoneDays();
    if (Object.keys(done).length >= 30) {
      $("home-view").classList.add("hidden");
      $("detail-view").classList.add("hidden");
      $("done-view").classList.remove("hidden");
    } else {
      renderHome();
    }
  });
  $("restart-btn").addEventListener("click", () => {
    localStorage.removeItem("bbc_start");
    localStorage.removeItem("bbc_done");
    renderHome();
  });
  renderHome();

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js");
  }
});
