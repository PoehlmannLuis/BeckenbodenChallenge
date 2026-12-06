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

function unlockVoice() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;
  voiceContext ??= new AudioContext();
  if (voiceContext.state !== "running") voiceContext.resume().catch(() => {});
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
  if (!name || !voiceContext) return;
  try {
    prepareCues([name]);
    const file = await cueFiles.get(name);
    if (!file || !isCurrent()) return;
    const buffer = await voiceContext.decodeAudioData(file.slice(0));
    if (!isCurrent()) return;
    stopSpokenCue();
    const source = voiceContext.createBufferSource();
    source.buffer = buffer;
    source.connect(voiceContext.destination);
    source.onended = () => {
      if (spokenCue === source) spokenCue = null;
    };
    spokenCue = source;
    source.start(voiceContext.currentTime + delay);
  } catch {
    // The gong and on-screen cue are still available.
  }
}
