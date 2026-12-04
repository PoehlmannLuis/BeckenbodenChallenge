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

function germanNarration(text) {
  const voices = window.speechSynthesis.getVoices().filter((voice) => /^de(?:[-_]|$)/i.test(voice.lang));
  const utterance = new SpeechSynthesisUtterance(text);
  const local = voices.filter((voice) => voice.localService);
  const available = local.length ? local : voices;
  const voice = available.find((candidate) => /natural|premium|enhanced|erweitert/i.test(candidate.name))
    ?? available.find((candidate) => candidate.default) ?? available[0];
  if (voice) utterance.voice = voice;
  utterance.lang = voice?.lang || "de-DE";
  utterance.rate = 0.88;
  utterance.pitch = 0.95;
  return utterance;
}
