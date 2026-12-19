const play = document.querySelector("#play");
const mute = document.querySelector("#mute");
const statusLine = document.querySelector("[role=status]");
const startIcon = play.querySelector("svg").innerHTML;
let playing = false,
  muted = false,
  audio,
  output;
// Synthesize one original, looping electric-piano phrase locally after a click.
function setup() {
  audio = new AudioContext();
  output = audio.createGain();
  output.gain.value = muted ? 0 : 0.32;
  output.connect(audio.destination);
  const rate = audio.sampleRate;
  const loop = audio.createBuffer(1, rate * 16, rate);
  const samples = loop.getChannelData(0);
  function note(pitch, start, amplitude, duration) {
    const hz = 440 * Math.pow(2, (pitch - 69) / 12);
    for (let i = 0; i < duration * rate; i++) {
      const t = i / rate;
      const envelope = Math.min(t * 65, 1) * Math.exp((-5 * t) / duration) * Math.min(1, (duration - t) * 20);
      const phase = 2 * Math.PI * t * hz;
      const tone =
        Math.sin(phase + 0.42 * Math.sin(phase * 2) * Math.exp(-3 * t)) + 0.16 * Math.sin(phase * 2.004);
      samples[(Math.round(start * rate) + i) % samples.length] += tone * amplitude * envelope;
    }
  }
  const chords = [
    [41, 53, 57, 60, 64],
    [40, 52, 55, 59, 62],
    [38, 50, 53, 57, 60],
    [36, 48, 52, 55, 59],
  ];
  const tune = [72, 76, 79, 76, 71, 67, 62, 64, 65, 69, 72, 76, 74, 71, 67, 64];
  chords.forEach((chord, bar) => {
    chord.forEach((pitch, j) => {
      note(pitch, bar * 4 + j * 0.038, j ? 0.095 : 0.26, 4);
      if (j > 0) note(pitch, bar * 4 + 2.42 + j * 0.03, 0.055, 1.7);
    });
    for (let k = 0; k < 4; k++) {
      const when = bar * 4 + [0.49, 1.23, 1.97, 3.28][k];
      note(tune[4 * bar + k], when, 0.16, 1.7);
      note(tune[4 * bar + k], when + 0.37, 0.045, 1.4);
    }
  });
  const source = audio.createBufferSource();
  source.buffer = loop;
  source.loop = true;
  source.connect(output);
  source.start();
}
function update() {
  document.querySelector(".deck").classList.toggle("playing", playing);
  document.querySelector(".deck").classList.toggle("muted", muted);
  play.querySelector("span").textContent = playing ? "Pause" : "Play sample";
  play.querySelector("svg").innerHTML = playing
    ? '<path fill="currentColor" d="M6 4h4v16H6zm8 0h4v16h-4z"/>'
    : startIcon;
  mute.classList.toggle("active", muted);
  mute.querySelector("span").textContent = muted ? "Unmute tab" : "Mute tab";
  statusLine.textContent = (playing ? "Playing" : "Paused") + (muted ? " · muted" : "");
}
play.addEventListener("click", async () => {
  if (play.dataset.busy) return;
  play.dataset.busy = "yes";
  try {
    if (!audio) setup();
    if (playing) await audio.suspend();
    else await audio.resume();
    playing = !playing;
    update();
  } catch {
    statusLine.textContent = "Audio unavailable";
  } finally {
    delete play.dataset.busy;
  }
});
mute.addEventListener("click", () => {
  muted = !muted;
  if (output) output.gain.setTargetAtTime(muted ? 0 : 0.32, audio.currentTime, 0.01);
  update();
});
