let currentDay = null;
let timerInterval = null;
let remaining = 0;
let phase = "ready";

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
    <div class="meta">
      <strong>${entry.title}</strong>
      <span>ca. ${entry.minutes} Min. · ${entry.reps}</span>
    </div>
    <span class="check">${done[day] ? "✓" : ""}</span>`;
  card.onclick = () => openDay(entry);

  $("home-view").classList.remove("hidden");
  $("detail-view").classList.add("hidden");
  $("done-view").classList.add("hidden");
}

function openDay(entry) {
  currentDay = entry;
  phase = "ready";
  remaining = entry.minutes * 60;
  const ph = PHASES[entry.phase - 1];

  $("ex-phase").textContent = `Tag ${entry.day} · Phase ${ph.n}: ${ph.name}`;
  $("ex-phase").style.color = ph.color;
  $("ex-name").textContent = entry.title;
  $("ex-figure").innerHTML = `<img src="assets/exercises/${entry.icon}.svg" alt="${entry.title}"/>`;
  $("ex-pos").textContent = entry.pos;
  $("ex-steps").innerHTML = entry.steps.map((s) => `<li>${s}</li>`).join("");
  $("ex-breath").textContent = "Atemführung: " + entry.breath;
  $("ex-reps").textContent = `${entry.reps} · Laut: „${entry.sound}“ · ca. ${entry.minutes} Min.`;
  $("done-msg").classList.add("hidden");
  updateTimerDisplay();

  $("home-view").classList.add("hidden");
  $("detail-view").classList.remove("hidden");
}

function updateTimerDisplay() {
  $("timer").textContent = fmt(remaining);
  $("start-btn").textContent =
    phase === "running" ? "Pause" : phase === "paused" ? "Weiter" : "Training starten";
  $("finish-btn").classList.toggle("hidden", phase !== "done");
}

function toggleTimer() {
  if (phase === "running") {
    clearInterval(timerInterval);
    phase = "paused";
  } else if (phase === "done") {
    return;
  } else {
    phase = "running";
    timerInterval = setInterval(() => {
      remaining--;
      if (remaining <= 0) {
        clearInterval(timerInterval);
        phase = "done";
        remaining = 0;
        markDone(currentDay.day);
        $("done-msg").classList.remove("hidden");
      }
      updateTimerDisplay();
    }, 1000);
  }
  updateTimerDisplay();
}

document.addEventListener("DOMContentLoaded", () => {
  $("start-btn").addEventListener("click", toggleTimer);
  $("back-btn").addEventListener("click", () => {
    clearInterval(timerInterval);
    renderHome();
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
