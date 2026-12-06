"""Render the app's prerecorded German guidance with Supertonic 3 and FFmpeg."""

import argparse
import json
from pathlib import Path
import subprocess
import tempfile

import numpy as np
from supertonic import TTS


def trim_edges(samples, sample_rate):
    """Keep local phrasing and replace variable silence at the paragraph edges."""
    voiced = np.flatnonzero(np.abs(samples) > 0.008)
    if not voiced.size:
        raise ValueError("The synthesizer returned a silent paragraph.")

    margin = round(0.06 * sample_rate)
    start = max(0, voiced[0] - margin)
    stop = min(samples.size, voiced[-1] + margin + 1)
    return samples[start:stop]


def render(tts, style, text, is_lesson):
    sample_rate = tts.sample_rate
    pause = np.zeros(round(0.44 * sample_rate), dtype=np.float32)
    paragraphs = []
    for paragraph in text:
        wav, _ = tts.synthesize(
            paragraph, voice_style=style, lang="de", total_steps=8,
            speed=0.93 if is_lesson else 1.0,
        )
        if paragraphs:
            paragraphs.append(pause)
        paragraphs.append(trim_edges(wav.ravel(), sample_rate))

    return np.concatenate(paragraphs)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--model-dir", type=Path, help="Local model directory")
    parser.add_argument("--track", action="append", help="Render only the named track")
    args = parser.parse_args()
    root = Path(__file__).resolve().parents[2]
    text_script = Path(__file__).with_name("narration-text.cjs")
    tracks = json.loads(subprocess.check_output(["node", str(text_script)], text=True))
    names = args.track or tracks
    missing = set(names) - tracks.keys()
    if missing:
        parser.error("Unknown tracks: " + ", ".join(sorted(missing)))

    tts = TTS(model="supertonic-3", model_dir=args.model_dir, intra_op_num_threads=2, inter_op_num_threads=1)
    style = tts.get_voice_style(voice_name="F5")
    for name in names:
        audio = render(tts, style, tracks[name], name.startswith("uebung-"))
        with tempfile.TemporaryDirectory() as working:
            wav = Path(working) / "track.wav"
            tts.save_audio(audio, str(wav))
            subprocess.run(
                ["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", str(wav), "-ac", "1",
                 "-af", "highpass=f=65,loudnorm=I=-19:TP=-2:LRA=9",
                 "-ar", "32000", "-codec:a", "libmp3lame", "-b:a", "48k",
                 str(root / "assets" / "audio" / (name + ".mp3"))],
                check=True,
            )
        print(name, flush=True)


if __name__ == "__main__":
    main()
