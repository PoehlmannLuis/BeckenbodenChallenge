let currentExercise = null;
let timerInterval = null;
let remaining = 0;
let phase = "ready";

function fmt(sec) {
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
}

function renderHome() {
  const { date, plan, totalMinutes } = getDailyPlan();
  const key = planKey(date);
  const doneCount = plan.filter((e) => isDone(key, e.id)).length;

  const options = { weekday: "long", day: "numeric", month: "long" };
  document.getElementById("date").textContent = date.toLocaleDateString(
    "de-DE",
    options
  );
  document.getElementById("summary").textContent =
    `${plan.length} Übungen · ca. ${totalMinutes} Min · ${doneCount}/${plan.length} erledigt`;

  const list = document.getElementById("plan-list");
  list.innerHTML = "";
  plan.forEach((ex, i) => {
    const done = isDone(key, ex.id);
    const li = document.createElement("li");
    li.className = "exercise-card" + (done ? " done" : "");
    li.innerHTML = `
      <span class="num">${i + 1}</span>
      <img src="${ex.svg}" alt="" class="thumb"/>
      <div class="meta">
        <strong>${ex.name}</strong>
        <span>${ex.reps} × ${ex.durationSec}s · Pause ${ex.restSec}s</span>
      </div>
      <span class="check">${done ? "✓" : ""}</span>`;
    li.addEventListener("click", () => openExercise(ex));
    list.appendChild(li);
  });

  document.getElementById("home-view").classList.remove("hidden");
  document.getElementById("detail-view").classList.add("hidden");
}

function openExercise(ex) {
  currentExercise = ex;
  phase = "ready";
  remaining = ex.durationSec;
  document.getElementById("ex-name").textContent = ex.name;
  document.getElementById("ex-desc").textContent = ex.description;
  document.getElementById("ex-tips").textContent = "Tipp: " + ex.tips;
  document.getElementById("ex-reps").textContent =
    `${ex.reps} Wiederholungen · ${ex.durationSec}s halten · ${ex.restSec}s Pause`;
  document.getElementById("ex-figure").innerHTML =
    `<img src="${ex.svg}" alt="${ex.name}"/>`;
  updateTimerDisplay();
  document.getElementById("home-view").classList.add("hidden");
  document.getElementById("detail-view").classList.remove("hidden");
}

function updateTimerDisplay() {
  document.getElementById("timer").textContent = fmt(remaining);
  const btn = document.getElementById("start-btn");
  btn.textContent =
    phase === "running" ? "Pause" : phase === "paused" ? "Weiter" : "Start";
}

function toggleTimer() {
  if (phase === "running") {
    clearInterval(timerInterval);
    phase = "paused";
  } else {
    phase = "running";
    timerInterval = setInterval(() => {
      remaining--;
      if (remaining <= 0) {
        clearInterval(timerInterval);
        phase = "done";
        remaining = 0;
        saveProgress(planKey(), currentExercise.id);
        document.getElementById("done-msg").classList.remove("hidden");
      }
      updateTimerDisplay();
    }, 1000);
  }
  updateTimerDisplay();
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("start-btn").addEventListener("click", toggleTimer);
  document.getElementById("back-btn").addEventListener("click", () => {
    clearInterval(timerInterval);
    renderHome();
  });
  document.getElementById("finish-btn").addEventListener("click", renderHome);
  renderHome();

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js");
  }
});
