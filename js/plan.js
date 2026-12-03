function dayIndex(date = new Date()) {
  const start = new Date(date.getFullYear(), 0, 0);
  return Math.floor((date - start) / 86400000);
}

function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function getDailyPlan(date = new Date()) {
  const idx = dayIndex(date);
  const rand = mulberry32(idx * 7919 + 13);
  const count = 3 + Math.floor(rand() * 3);
  const pool = [...EXERCISES];
  const plan = [];
  for (let i = 0; i < count && pool.length > 0; i++) {
    const pick = Math.floor(rand() * pool.length);
    plan.push(pool.splice(pick, 1)[0]);
  }
  const totalSec = plan.reduce(
    (sum, e) => sum + e.reps * (e.durationSec + e.restSec),
    0
  );
  return { date, plan, totalMinutes: Math.round(totalSec / 60) };
}

function planKey(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

function getProgress() {
  try {
    return JSON.parse(localStorage.getItem("bbc_progress") || "{}");
  } catch {
    return {};
  }
}

function saveProgress(key, exerciseId) {
  const p = getProgress();
  if (!p[key]) p[key] = {};
  p[key][exerciseId] = true;
  localStorage.setItem("bbc_progress", JSON.stringify(p));
}

function isDone(key, exerciseId) {
  const p = getProgress();
  return !!(p[key] && p[key][exerciseId]);
}
