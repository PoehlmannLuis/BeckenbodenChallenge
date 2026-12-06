let gongContext;

function unlockGong() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;
  gongContext ??= new AudioContext();
  if (gongContext.state !== "running") gongContext.resume().catch(() => {});
}

function strikeGong(at, fundamental, volume) {
  const partials = [
    { ratio: 1, strength: 1, decay: 1.5 },
    { ratio: 2.01, strength: 0.35, decay: 0.9 },
    { ratio: 2.76, strength: 0.16, decay: 0.6 },
    { ratio: 4.12, strength: 0.09, decay: 0.35 },
  ];
  for (const { ratio, strength, decay } of partials) {
    const oscillator = gongContext.createOscillator();
    const envelope = gongContext.createGain();
    oscillator.frequency.value = fundamental * ratio;
    envelope.gain.setValueAtTime(0.0001, at);
    envelope.gain.exponentialRampToValueAtTime(volume * strength, at + 0.035);
    envelope.gain.exponentialRampToValueAtTime(0.0001, at + decay);
    oscillator.connect(envelope).connect(gongContext.destination);
    oscillator.start(at);
    oscillator.stop(at + decay);
  }
}

function playGong(cue) {
  if (!gongContext) return;
  const at = gongContext.currentTime;
  const cues = {
    start: [[0, 330, 0.19]],
    change: [[0, 440, 0.15], [0.23, 523, 0.13]],
    end: [[0, 330, 0.18], [0.42, 262, 0.16]],
  };
  for (const [delay, pitch, volume] of cues[cue]) strikeGong(at + delay, pitch, volume);
}

const cueFiles = new Map();
let spokenCue = null;

function prepareCues(names) {
  for (const name of names) {
    if (!cueFiles.has(name)) {
      cueFiles.set(name, fetch(`assets/audio/${name}.mp3`)
        .then((response) => {
          if (!response.ok) throw new Error("Audio konnte nicht geladen werden.");
          return response.arrayBuffer();
        })
        .catch(() => {
          cueFiles.delete(name);
          return null;
        }));
    }
  }
}

function stopSpokenCue() {
  if (spokenCue) {
    spokenCue.stop();
    spokenCue = null;
  }
}

async function playSpokenCue(name, isCurrent, delay = 0.48) {
  if (!name || !gongContext) return;
  try {
    prepareCues([name]);
    const file = await cueFiles.get(name);
    if (!file || !isCurrent()) return;
    const buffer = await gongContext.decodeAudioData(file.slice(0));
    if (!isCurrent()) return;
    stopSpokenCue();
    const source = gongContext.createBufferSource();
    source.buffer = buffer;
    source.connect(gongContext.destination);
    source.onended = () => {
      if (spokenCue === source) spokenCue = null;
    };
    spokenCue = source;
    source.start(gongContext.currentTime + delay);
  } catch {
    // The gong and on-screen cue are still available.
  }
}
