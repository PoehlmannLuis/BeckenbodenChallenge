const gongPlayer = new Audio();
gongPlayer.preload = "auto";

function prepareGong(cue = "start") {
  if (gongPlayer.dataset.cue !== cue) {
    gongPlayer.dataset.cue = cue;
    gongPlayer.src = `assets/audio/gong-${cue}.mp3`;
  }
}

function stopGong() {
  gongPlayer.pause();
}

function playGong(cue) {
  // Reuse the media element unlocked by the user's Start or Test tap.
  prepareGong(cue);
  gongPlayer.currentTime = 0;
  return gongPlayer.play();
}

let voiceContext;
let voiceReady;

function unlockVoice() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;
  voiceContext ??= new AudioContext();
  voiceReady = voiceContext.resume().catch(() => {});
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
  const active = spokenCue;
  spokenCue = null;
  active?.sources.forEach((source) => source.stop());
}

async function playSpokenCue(names, onComplete, delay = 0.24) {
  stopSpokenCue();
  const cue = { sources: [] };
  spokenCue = cue;
  const complete = () => {
    if (spokenCue !== cue) return;
    stopSpokenCue();
    onComplete?.();
  };
  try {
    if (!voiceContext) return complete();
    prepareCues(names);
    await voiceReady;
    if (spokenCue !== cue) return;
    if (voiceContext.state !== "running") return complete();
    const buffers = await Promise.all(names.map(async (name) => {
      const file = await cueFiles.get(name);
      return voiceContext.decodeAudioData(file.slice(0));
    }));
    if (spokenCue !== cue) return;
    let start = voiceContext.currentTime + delay;
    for (const buffer of buffers) {
      const source = voiceContext.createBufferSource();
      source.buffer = buffer;
      source.connect(voiceContext.destination);
      source.start(start);
      cue.sources.push(source);
      start += buffer.duration + 0.24;
    }
    cue.sources.at(-1).onended = complete;
  } catch {
    complete();
  }
}
