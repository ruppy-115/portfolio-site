// ═════════ 音楽。tracks.js の譜面を、その場で音にして鳴らす ═════════
const NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
// コードの種類ごとの、ルートからの音の離れ具合（半音いくつぶんか）
const CHORDS = {
  M7: [0, 4, 7, 11],
  m7: [0, 3, 7, 10],
  7: [0, 4, 7, 10],
  m7b5: [0, 3, 6, 10],
  m6: [0, 3, 7, 9],
  M: [0, 4, 7],
  m: [0, 3, 7],
};
const STEPS_PER_BAR = 8; // 1小節は8分音符×8
const MUSIC_VOLUME = 0.6;

let audio, volumeNode, noise; // 音を出す本体、全体の音量、ザッという音のもと
let trackIndex = 0;
let playing = false;
let swapping = false; // レコードをかけ替えているあいだ true
let step = 0; // いま曲の何番目の8分音符か
let nextTime = 0; // 次の音を鳴らす時刻
let pumpTimer, swapTimer;

// ───────── 音を出す ─────────
// ブラウザの決まりで、押されるまで音は出せない。最初に押されたときに用意する
function bootAudio() {
  if (audio) return;
  audio = new (window.AudioContext || window.webkitAudioContext)();
  volumeNode = audio.createGain();
  volumeNode.gain.value = 0;
  const lowpass = audio.createBiquadFilter();
  lowpass.type = 'lowpass';
  lowpass.frequency.value = 3200;
  const compressor = audio.createDynamicsCompressor();
  volumeNode.connect(lowpass).connect(compressor).connect(audio.destination);

  noise = audio.createBuffer(1, audio.sampleRate * 0.3, audio.sampleRate);
  const samples = noise.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
}

// 音をひとつ鳴らす。note は音の番号（60が真ん中のド）
function playTone(note, time, length, volume, wave) {
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = wave;
  osc.frequency.value = 440 * 2 ** ((note - 69) / 12);
  gain.gain.setValueAtTime(0, time);
  gain.gain.linearRampToValueAtTime(volume, time + 0.012);
  gain.gain.exponentialRampToValueAtTime(volume * 0.45, time + length * 0.7 + 0.013);
  gain.gain.linearRampToValueAtTime(0, time + length + 0.03);
  osc.connect(gain).connect(volumeNode);
  osc.start(time);
  osc.stop(time + length + 0.05);
}

// ザッという音。ドラムや、お酒を注ぐ音に使う
function playHiss(time, length, volume, frequency) {
  const source = audio.createBufferSource();
  const gain = audio.createGain();
  const filter = audio.createBiquadFilter();
  source.buffer = noise;
  filter.type = 'bandpass';
  filter.frequency.value = frequency;
  gain.gain.setValueAtTime(volume, time);
  gain.gain.exponentialRampToValueAtTime(0.001, time + length);
  source.connect(filter).connect(gain).connect(volumeNode);
  source.start(time);
  source.stop(time + length);
}

function fadeVolume(volume, speed) {
  const now = audio.currentTime;
  volumeNode.gain.cancelScheduledValues(now);
  volumeNode.gain.setTargetAtTime(volume, now, speed);
}

// ───────── 譜面を読む ─────────
// 伴奏の型。beat は小節の何番目の8分音符か（0〜7）
// bass(音, 長さ) は低い音、pad(長さ, 音量) は和音、hiss(長さ, 音量, 高さ) はドラム
const RHYTHMS = {
  swing({ beat, chord, bass, pad, hiss }) {
    if (beat % 2 === 0) bass([0, chord[1], chord[2], chord[3] ?? 12][beat / 2], 1.7);
    if (beat === 0 || beat === 5) pad(1.3, 0.018);
    if (beat % 2 === 0 || beat === 3 || beat === 7) hiss(0.07, beat % 4 === 2 ? 0.09 : 0.05, 6500);
  },
  bossa({ beat, chord, bass, pad, hiss }) {
    if (beat === 0 || beat === 4) bass(0, 2.6);
    if (beat === 3 || beat === 7) bass(chord[2], 0.9);
    if ([0, 3, 6].includes(beat)) pad(1, 0.018);
    hiss(0.04, beat % 2 ? 0.03 : 0.055, 7000);
  },
  march({ beat, bass, pad, hiss }) {
    if (beat % 4 === 0) {
      bass(beat ? 7 : 0, 1.2);
      hiss(0.09, 0.2, 160);
    }
    if (beat % 4 === 2) {
      pad(0.7, 0.026);
      hiss(0.09, 0.12, 2400);
    }
  },
  ballad({ beat, bass, arpeggio }) {
    if (beat === 0) bass(0, 7);
    arpeggio([0, 1, 2, 3, 2, 3, 2, 1][beat]);
  },
};

// 'C#4' のような音の名前を、音の番号にする
function noteNumber(name) {
  const octave = Number(name.slice(-1));
  return NOTES.indexOf(name.slice(0, -1)) + 12 * (octave + 1);
}

// 8分音符ひとつぶんを鳴らす。unit は8分音符の長さ（秒）
function playStep(track, step, time, unit) {
  const bar = Math.floor(step / STEPS_PER_BAR);
  const beat = step % STEPS_PER_BAR;
  playMelody(track, bar, beat, time, unit);

  const [rootName, chordName] = track.ch[bar].split(' ');
  const chord = CHORDS[chordName];
  const root = NOTES.indexOf(rootName);
  const low = 36 + root;
  const upper = chord.map((n) => low + 24 + n - (root > 6 ? 12 : 0)); // 高くなりすぎないように
  RHYTHMS[track.feel]({
    beat,
    chord,
    bass: (n, length) => playTone(low + n, time, length * unit, 0.26, 'triangle'),
    pad: (length, volume) =>
      upper.forEach((n) => playTone(n, time, length * unit, volume, 'square')),
    arpeggio: (i) => playTone(upper[i] + 12, time, unit * 1.6, 0.05, 'triangle'),
    hiss: (length, volume, frequency) => playHiss(time, length, volume, frequency),
  });
}
function playMelody(track, bar, beat, time, unit) {
  const notes = track.mel[bar].split(' ');
  if (notes[beat] === '.' || notes[beat] === '-') return;
  let length = 1;
  while (notes[beat + length] === '-') length++;
  const volume = track.wave === 'square' ? 0.085 : 0.24;
  playTone(noteNumber(notes[beat]), time, length * unit * 0.94, volume, track.wave);
}

// 少し先のぶんまで、音を予約しておく
function pump() {
  const track = TRACKS[trackIndex];
  const unit = 30 / track.bpm;
  while (nextTime < audio.currentTime + 0.25) {
    const delay = step % 2 ? unit * track.swing * 0.66 : 0;
    playStep(track, step, nextTime + delay, unit);
    nextTime += unit;
    step = (step + 1) % (track.mel.length * STEPS_PER_BAR);
  }
}

// ───────── かける、止める、かけ替える ─────────
function wakeAudio() {
  bootAudio();
  audio.resume().catch(() => {});
}
function startMusic(index) {
  wakeAudio();
  clearInterval(pumpTimer);
  trackIndex = index;
  step = 0;
  nextTime = audio.currentTime + 0.12;
  playing = true;
  fadeVolume(MUSIC_VOLUME, 0.08);
  pump();
  pumpTimer = setInterval(pump, 60);
  updateSoundButton();
}
function stopMusic() {
  playing = false;
  clearInterval(pumpTimer);
  if (audio) fadeVolume(0, 0.05);
  updateSoundButton();
}
// 針を上げて、1秒後に次の曲をかける
function changeTrack(index) {
  wakeAudio();
  clearTimeout(swapTimer);
  clearInterval(pumpTimer);
  fadeVolume(0, 0.04);
  swapping = true;
  playing = false;
  say(TRACKS[index].say, MENU.music());
  swapTimer = setTimeout(() => {
    swapping = false;
    startMusic(index);
  }, 1000);
}
function updateSoundButton() {
  $('sound').textContent = playing ? `♪ ${TRACKS[trackIndex].name}　止める` : '♪ 音楽を流す';
  $('sound').setAttribute('aria-pressed', playing);
}

// ほかのタブを見ているあいだは止めておく
document.addEventListener('visibilitychange', () => {
  if (!audio || !playing) return;
  if (document.hidden) audio.suspend();
  else audio.resume().then(() => (nextTime = Math.max(nextTime, audio.currentTime + 0.1)));
});
