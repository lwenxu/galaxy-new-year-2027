#!/usr/bin/env node
/**
 * 合成 2027 元旦新年立体声星河庆典主题曲（public/audio/new-year-gala-opt.mp3）
 * 乐器编配：钢片琴主旋律（Celesta）+ 立体声竖琴/古筝琶音 + 暖色弦乐铺底 + 柔和定音鼓脉冲 + 星光风铃 + 音乐厅混响
 * 曲式：32 小节无缝循环（Part A《新年好》庆典变奏 + Part B《友谊地久天长》星河变奏），F 大调 / 104 BPM
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT_MP3 = path.join(ROOT, 'public/audio/new-year-gala-opt.mp3');
const TMP_WAV = path.join(ROOT, 'public/audio/.tmp-new-year-gala.wav');

const SR = 44100;
const BPM = 104;
const BEAT = 60 / BPM; // ~0.5769s
const BAR = BEAT * 4;
const TOTAL_BARS = 32;
const DURATION = TOTAL_BARS * BAR; // ~73.85s
const TOTAL_SAMPLES = Math.round(DURATION * SR);

const L = new Float32Array(TOTAL_SAMPLES);
const R = new Float32Array(TOTAL_SAMPLES);

const NOTE_FREQ = {
  C2: 65.41, D2: 73.42, E2: 82.41, F2: 87.31, G2: 98.00, A2: 110.00, Bb2: 116.54, B2: 123.47,
  C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.00, A3: 220.00, Bb3: 233.08, B3: 246.94,
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00, A4: 440.00, Bb4: 466.16, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.00, Bb5: 932.33, B5: 987.77,
  C6: 1046.50, D6: 1174.66, E6: 1318.51, F6: 1396.91, G6: 1567.98, A6: 1760.00,
};

function addSample(idx, left, right) {
  const i = ((idx % TOTAL_SAMPLES) + TOTAL_SAMPLES) % TOTAL_SAMPLES;
  L[i] += left;
  R[i] += right;
}

// 1. 钢片琴 + 钟琴音色 (Celesta / Bell Lead)
function addCelesta(startBeat, noteName, durBeats, vol = 0.20, pan = 0) {
  const freq = NOTE_FREQ[noteName];
  if (!freq) return;
  const start = Math.round(startBeat * BEAT * SR);
  const len = Math.round((durBeats * BEAT + 0.9) * SR);
  const gL = Math.cos((pan + 1) * Math.PI * 0.25) * vol;
  const gR = Math.sin((pan + 1) * Math.PI * 0.25) * vol;
  const tau1 = durBeats * BEAT * 0.55 + 0.22;
  const tau2 = tau1 * 0.42;
  const tau3 = tau1 * 0.20;

  for (let n = 0; n < len; n++) {
    const t = n / SR;
    const attack = t < 0.007 ? t / 0.007 : 1;
    const s1 = Math.sin(2 * Math.PI * freq * t) * Math.exp(-t / tau1);
    const s2 = Math.sin(2 * Math.PI * freq * 2.001 * t) * Math.exp(-t / tau2) * 0.34;
    const s3 = Math.sin(2 * Math.PI * freq * 3.997 * t) * Math.exp(-t / tau3) * 0.11;
    const mallet = Math.sin(2 * Math.PI * freq * 6.2 * t) * Math.exp(-t / 0.018) * 0.08;
    const val = (s1 + s2 + s3 + mallet) * attack;
    addSample(start + n, val * gL, val * gR);
  }
}

// 2. 暖色竖琴 / 弹拨琶音 (Concert Harp / Guzheng Pluck)
function addHarp(startBeat, noteName, durBeats = 2.5, vol = 0.12, pan = 0) {
  const freq = NOTE_FREQ[noteName];
  if (!freq) return;
  const start = Math.round(startBeat * BEAT * SR);
  const len = Math.round((durBeats * BEAT + 0.6) * SR);
  const gL = Math.cos((pan + 1) * Math.PI * 0.25) * vol;
  const gR = Math.sin((pan + 1) * Math.PI * 0.25) * vol;
  const tau = durBeats * BEAT * 0.45 + 0.15;

  for (let n = 0; n < len; n++) {
    const t = n / SR;
    const attack = t < 0.004 ? t / 0.004 : 1;
    const s1 = Math.sin(2 * Math.PI * freq * t) * Math.exp(-t / tau);
    const s2 = Math.sin(2 * Math.PI * freq * 2 * t) * Math.exp(-t / (tau * 0.55)) * 0.45;
    const s3 = Math.sin(2 * Math.PI * freq * 3 * t) * Math.exp(-t / (tau * 0.28)) * 0.20;
    const s4 = Math.sin(2 * Math.PI * freq * 4 * t) * Math.exp(-t / (tau * 0.14)) * 0.08;
    const val = (s1 + s2 + s3 + s4) * attack;
    addSample(start + n, val * gL, val * gR);
  }
}

// 3. 交响弦乐立体声铺底 (Warm Lush String Ensemble Pad)
function addStringPad(startBeat, notes, durBeats, vol = 0.055) {
  const start = Math.round(startBeat * BEAT * SR);
  const totalSec = durBeats * BEAT;
  const len = Math.round((totalSec + 0.45) * SR);
  const attackSec = Math.min(0.65, totalSec * 0.28);
  const releaseSec = Math.min(0.85, totalSec * 0.35);

  for (let idx = 0; idx < notes.length; idx++) {
    const freq = NOTE_FREQ[notes[idx]];
    if (!freq) continue;
    const pan = notes.length === 1 ? 0 : -0.55 + (idx / (notes.length - 1)) * 1.1;
    const gL = Math.cos((pan + 1) * Math.PI * 0.25) * vol;
    const gR = Math.sin((pan + 1) * Math.PI * 0.25) * vol;
    const detuneA = freq * 0.9975;
    const detuneB = freq * 1.0026;
    const p0 = idx * 1.37;

    for (let n = 0; n < len; n++) {
      const t = n / SR;
      let env = 1;
      if (t < attackSec) env = Math.sin((t / attackSec) * Math.PI * 0.5);
      else if (t > totalSec - releaseSec) {
        const u = Math.max(0, Math.min(1, (t - (totalSec - releaseSec)) / (releaseSec + 0.45)));
        env = Math.cos(u * Math.PI * 0.5);
      }
      const vib = 1 + 0.0022 * Math.sin(2 * Math.PI * 4.6 * t + p0);
      const wL = (
        Math.sin(2 * Math.PI * detuneA * vib * t + p0) +
        0.35 * Math.sin(2 * Math.PI * detuneA * 2 * vib * t + p0) +
        0.12 * Math.sin(2 * Math.PI * detuneA * 3 * t)
      ) * 0.65;
      const wR = (
        Math.sin(2 * Math.PI * detuneB * vib * t + p0 + 0.8) +
        0.35 * Math.sin(2 * Math.PI * detuneB * 2 * vib * t + p0 + 0.8) +
        0.12 * Math.sin(2 * Math.PI * detuneB * 3 * t + 0.5)
      ) * 0.65;
      addSample(start + n, wL * env * gL, wR * env * gR);
    }
  }
}

// 4. 柔和定音鼓 / 迎新鼓点 (Soft Celebratory Timpani & Shimmer)
function addTimpani(startBeat, freq = 87.31, vol = 0.16) {
  const start = Math.round(startBeat * BEAT * SR);
  const len = Math.round(0.65 * SR);
  for (let n = 0; n < len; n++) {
    const t = n / SR;
    const pitch = freq * (1 + 0.12 * Math.exp(-t / 0.035));
    const env = (t < 0.006 ? t / 0.006 : 1) * Math.exp(-t / 0.19);
    const val = (Math.sin(2 * Math.PI * pitch * t) + 0.25 * Math.sin(2 * Math.PI * pitch * 1.5 * t)) * env * vol;
    addSample(start + n, val, val);
  }
}

let seed = 20270101;
function rand() {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
}

function addBellShimmer(startBeat, vol = 0.045, pan = 0) {
  const start = Math.round(startBeat * BEAT * SR);
  const len = Math.round(0.14 * SR);
  const gL = Math.cos((pan + 1) * Math.PI * 0.25) * vol;
  const gR = Math.sin((pan + 1) * Math.PI * 0.25) * vol;
  let prev = 0;
  for (let n = 0; n < len; n++) {
    const t = n / SR;
    const white = rand() * 2 - 1;
    const hp = white - prev * 0.86;
    prev = white;
    const chime = Math.sin(2 * Math.PI * 5274 * t) * 0.4 + Math.sin(2 * Math.PI * 6645 * t) * 0.3;
    const val = (hp * 0.42 + chime * 0.58) * Math.exp(-t / 0.032);
    addSample(start + n, val * gL, val * gR);
  }
}

// === 和声进行（32 小节，F 大调温暖宏大）===
// Part A (Bars 0..15): 《新年好》星河庆典变奏
// Part B (Bars 16..31): 《友谊地久天长》跨年星河变奏
const CHORDS = [
  // Part A1 (Bars 0-7)
  { bass: 'F2', pad: ['F3', 'A3', 'C4', 'F4'], arp: ['F3', 'C4', 'F4', 'A4', 'C5', 'A4', 'F4', 'C4'] },
  { bass: 'F2', pad: ['F3', 'A3', 'C4', 'F4'], arp: ['F3', 'A3', 'C4', 'F4', 'A4', 'F4', 'C4', 'A3'] },
  { bass: 'C2', pad: ['E3', 'G3', 'C4', 'E4'], arp: ['C3', 'G3', 'C4', 'E4', 'G4', 'E4', 'C4', 'G3'] },
  { bass: 'F2', pad: ['F3', 'A3', 'C4', 'F4'], arp: ['F3', 'C4', 'F4', 'A4', 'C5', 'A4', 'F4', 'C4'] },
  { bass: 'Bb2', pad: ['F3', 'Bb3', 'D4', 'F4'], arp: ['Bb3', 'D4', 'F4', 'Bb4', 'D5', 'Bb4', 'F4', 'D4'] },
  { bass: 'F2', pad: ['F3', 'A3', 'C4', 'F4'], arp: ['F3', 'C4', 'F4', 'A4', 'C5', 'A4', 'F4', 'C4'] },
  { bass: 'C2', pad: ['G3', 'Bb3', 'C4', 'E4'], arp: ['C3', 'G3', 'Bb3', 'C4', 'E4', 'G4', 'E4', 'C4'] },
  { bass: 'F2', pad: ['F3', 'A3', 'C4', 'F4'], arp: ['F3', 'C4', 'F4', 'A4', 'C5', 'F5', 'C5', 'A4'] },

  // Part A2 (Bars 8-15, 丰满升华)
  { bass: 'F2', pad: ['F3', 'A3', 'C4', 'G4'], arp: ['F3', 'C4', 'F4', 'A4', 'C5', 'G5', 'C5', 'A4'] },
  { bass: 'D2', pad: ['D3', 'A3', 'C4', 'F4'], arp: ['D3', 'A3', 'D4', 'F4', 'A4', 'C5', 'A4', 'F4'] },
  { bass: 'G2', pad: ['G3', 'Bb3', 'D4', 'F4'], arp: ['G3', 'D4', 'G4', 'Bb4', 'D5', 'Bb4', 'G4', 'D4'] },
  { bass: 'C2', pad: ['G3', 'C4', 'E4', 'G4'], arp: ['C3', 'G3', 'C4', 'E4', 'G4', 'C5', 'G4', 'E4'] },
  { bass: 'Bb2', pad: ['F3', 'Bb3', 'D4', 'A4'], arp: ['Bb3', 'F4', 'Bb4', 'D5', 'F5', 'D5', 'Bb4', 'F4'] },
  { bass: 'A2', pad: ['F3', 'A3', 'C4', 'F4'], arp: ['A3', 'C4', 'F4', 'A4', 'C5', 'A4', 'F4', 'C4'] },
  { bass: 'C2', pad: ['G3', 'Bb3', 'C4', 'E4'], arp: ['C3', 'G3', 'C4', 'E4', 'G4', 'Bb4', 'G4', 'E4'] },
  { bass: 'F2', pad: ['F3', 'A3', 'C4', 'F4'], arp: ['F3', 'C4', 'F4', 'A4', 'C5', 'F5', 'A5', 'F5'] },

  // Part B1 (Bars 16-23, 《友谊地久天长》星河变奏)
  { bass: 'F2', pad: ['F3', 'A3', 'C4', 'F4'], arp: ['F3', 'C4', 'F4', 'A4', 'C5', 'A4', 'F4', 'C4'] },
  { bass: 'C2', pad: ['E3', 'G3', 'C4', 'G4'], arp: ['C3', 'G3', 'C4', 'E4', 'G4', 'E4', 'C4', 'G3'] },
  { bass: 'D2', pad: ['D3', 'F3', 'A3', 'F4'], arp: ['D3', 'A3', 'D4', 'F4', 'A4', 'F4', 'D4', 'A3'] },
  { bass: 'Bb2', pad: ['F3', 'Bb3', 'D4', 'F4'], arp: ['Bb3', 'D4', 'F4', 'Bb4', 'D5', 'Bb4', 'F4', 'D4'] },
  { bass: 'F2', pad: ['F3', 'A3', 'C4', 'F4'], arp: ['F3', 'C4', 'F4', 'A4', 'C5', 'A4', 'F4', 'C4'] },
  { bass: 'C2', pad: ['G3', 'C4', 'E4', 'G4'], arp: ['C3', 'G3', 'C4', 'E4', 'G4', 'C5', 'G4', 'E4'] },
  { bass: 'Bb2', pad: ['F3', 'Bb3', 'D4', 'F4'], arp: ['Bb3', 'F4', 'Bb4', 'D5', 'F5', 'D5', 'Bb4', 'F4'] },
  { bass: 'C2', pad: ['G3', 'C4', 'E4', 'Bb4'], arp: ['C3', 'G3', 'C4', 'E4', 'G4', 'E4', 'C4', 'G3'] },

  // Part B2 (Bars 24-31, 高潮辉煌回旋)
  { bass: 'F2', pad: ['F3', 'A3', 'C4', 'F4'], arp: ['F3', 'C4', 'F4', 'A4', 'C5', 'F5', 'C5', 'A4'] },
  { bass: 'C2', pad: ['E3', 'G3', 'C4', 'G4'], arp: ['C3', 'G3', 'C4', 'E4', 'G4', 'C5', 'G4', 'E4'] },
  { bass: 'D2', pad: ['D3', 'A3', 'D4', 'F4'], arp: ['D3', 'A3', 'D4', 'F4', 'A4', 'D5', 'A4', 'F4'] },
  { bass: 'Bb2', pad: ['F3', 'Bb3', 'D4', 'F4'], arp: ['Bb3', 'D4', 'F4', 'Bb4', 'D5', 'F5', 'D5', 'Bb4'] },
  { bass: 'F2', pad: ['F3', 'A3', 'C4', 'F4'], arp: ['F3', 'C4', 'F4', 'A4', 'C5', 'A4', 'F4', 'C4'] },
  { bass: 'G2', pad: ['G3', 'Bb3', 'D4', 'G4'], arp: ['G3', 'D4', 'G4', 'Bb4', 'D5', 'Bb4', 'G4', 'D4'] },
  { bass: 'C2', pad: ['G3', 'Bb3', 'C4', 'E4'], arp: ['C3', 'G3', 'C4', 'E4', 'G4', 'Bb4', 'G4', 'E4'] },
  { bass: 'F2', pad: ['F3', 'A3', 'C4', 'F4'], arp: ['F3', 'C4', 'F4', 'A4', 'C5', 'F5', 'C5', 'A4'] },
];

// 铺底弦乐 + 竖琴琶音 + 柔和节庆鼓点
CHORDS.forEach((ch, bar) => {
  const b0 = bar * 4;
  const swell = (bar >= 8 && bar < 16) || bar >= 24 ? 0.056 : 0.044;
  addStringPad(b0, ch.pad, 4.0, swell);
  addStringPad(b0, [ch.bass], 3.8, 0.068);

  // 8 分音符流动竖琴琶音
  ch.arp.forEach((note, step) => {
    const pan = -0.45 + (step / 7) * 0.90;
    addHarp(b0 + step * 0.5, note, 1.6, 0.082, pan);
  });

  // 柔和定音鼓心跳（第 1 拍主落点，高潮段加第 3 拍）
  addTimpani(b0, NOTE_FREQ[ch.bass], bar % 4 === 0 ? 0.145 : 0.095);
  if ((bar >= 8 && bar < 16) || bar >= 24) {
    addTimpani(b0 + 2.0, NOTE_FREQ[ch.bass] * 1.5, 0.055);
  }
  // 轻柔星光铃铛点缀
  if (bar % 2 === 0) addBellShimmer(b0 + 1.0, 0.026, -0.35);
  addBellShimmer(b0 + 3.0, 0.024, 0.35);
});

// === 主旋律：[startBeat, noteName, durBeats, vol] ===
// Part A (Bars 0-15): 《新年好呀》星河庆典旋律（F 大调：1=F4, 3=A4, 5=C5）
const MELODY_A = [
  // Phrase 1 (Bars 0-3): 新年好呀，新年好呀，祝福大家新年好
  [0.0, 'F5', 0.5, 0.19], [0.5, 'F5', 0.5, 0.18], [1.0, 'F5', 1.0, 0.21], [2.0, 'C5', 1.0, 0.19], [3.0, 'A4', 1.0, 0.17],
  [4.0, 'A5', 0.5, 0.20], [4.5, 'A5', 0.5, 0.19], [5.0, 'A5', 1.0, 0.22], [6.0, 'F5', 1.5, 0.20], [7.5, 'F5', 0.5, 0.17],
  [8.0, 'F5', 0.5, 0.19], [8.5, 'G5', 0.5, 0.20], [9.0, 'A5', 1.0, 0.22], [10.0, 'G5', 0.5, 0.20], [10.5, 'F5', 0.5, 0.19], [11.0, 'E5', 1.0, 0.20],
  [12.0, 'F5', 3.0, 0.22], [15.0, 'C5', 0.5, 0.15], [15.5, 'D5', 0.5, 0.16],

  // Phrase 2 (Bars 4-7): 我们唱歌，我们跳舞，祝福大家新年好
  [16.0, 'Bb5', 1.0, 0.22], [17.0, 'Bb5', 0.5, 0.19], [17.5, 'A5', 0.5, 0.19], [18.0, 'G5', 1.0, 0.20], [19.0, 'F5', 1.0, 0.19],
  [20.0, 'A5', 1.0, 0.21], [21.0, 'G5', 0.5, 0.19], [21.5, 'F5', 0.5, 0.18], [22.0, 'C5', 1.5, 0.19], [23.5, 'F5', 0.5, 0.18],
  [24.0, 'G5', 0.5, 0.20], [24.5, 'G5', 0.5, 0.19], [25.0, 'A5', 0.5, 0.21], [25.5, 'G5', 0.5, 0.19], [26.0, 'F5', 1.0, 0.20], [27.0, 'E5', 1.0, 0.19],
  [28.0, 'F5', 3.5, 0.23],

  // Phrase 3 (Bars 8-11): 华彩变奏（高八度星光回应）
  [32.0, 'F5', 0.5, 0.20], [32.5, 'A5', 0.5, 0.21], [33.0, 'C6', 1.5, 0.23], [34.5, 'Bb5', 0.5, 0.20], [35.0, 'A5', 1.0, 0.21],
  [36.0, 'A5', 0.5, 0.20], [36.5, 'G5', 0.5, 0.19], [37.0, 'F5', 1.5, 0.21], [38.5, 'E5', 0.5, 0.18], [39.0, 'D5', 1.0, 0.19],
  [40.0, 'G5', 0.5, 0.20], [40.5, 'A5', 0.5, 0.21], [41.0, 'Bb5', 1.0, 0.22], [42.0, 'A5', 1.0, 0.21], [43.0, 'G5', 1.0, 0.20],
  [44.0, 'G5', 1.5, 0.21], [45.5, 'A5', 0.5, 0.20], [46.0, 'G5', 1.5, 0.19], [47.5, 'F5', 0.5, 0.18],

  // Phrase 4 (Bars 12-15): 璀璨收束
  [48.0, 'Bb5', 1.0, 0.23], [49.0, 'C6', 0.5, 0.22], [49.5, 'Bb5', 0.5, 0.20], [50.0, 'A5', 1.0, 0.21], [51.0, 'F5', 1.0, 0.20],
  [52.0, 'A5', 1.0, 0.22], [53.0, 'G5', 0.5, 0.20], [53.5, 'F5', 0.5, 0.19], [54.0, 'C5', 1.5, 0.19], [55.5, 'F5', 0.5, 0.19],
  [56.0, 'G5', 0.5, 0.20], [56.5, 'A5', 0.5, 0.21], [57.0, 'Bb5', 0.5, 0.22], [57.5, 'A5', 0.5, 0.21], [58.0, 'G5', 1.0, 0.21], [59.0, 'E5', 1.0, 0.20],
  [60.0, 'F5', 3.0, 0.24], [63.0, 'C5', 1.0, 0.19],
];

// Part B (Bars 16-31): 《友谊地久天长》Auld Lang Syne（F 大调：起音 C5 -> F5）
const MELODY_B = [
  // Bars 16-19
  [64.0, 'F5', 1.5, 0.22], [65.5, 'F5', 0.5, 0.18], [66.0, 'F5', 1.0, 0.21], [67.0, 'A5', 1.0, 0.22],
  [68.0, 'G5', 1.5, 0.21], [69.5, 'F5', 0.5, 0.18], [70.0, 'G5', 1.0, 0.21], [71.0, 'A5', 1.0, 0.21],
  [72.0, 'F5', 1.5, 0.22], [73.5, 'F5', 0.5, 0.18], [74.0, 'A5', 1.0, 0.22], [75.0, 'C6', 1.0, 0.24],
  [76.0, 'D6', 3.0, 0.24], [79.0, 'D6', 1.0, 0.22],

  // Bars 20-23
  [80.0, 'C6', 1.5, 0.23], [81.5, 'A5', 0.5, 0.20], [82.0, 'A5', 1.0, 0.21], [83.0, 'F5', 1.0, 0.20],
  [84.0, 'G5', 1.5, 0.21], [85.5, 'F5', 0.5, 0.19], [86.0, 'G5', 1.0, 0.21], [87.0, 'A5', 1.0, 0.21],
  [88.0, 'F5', 1.5, 0.22], [89.5, 'D5', 0.5, 0.19], [90.0, 'D5', 1.0, 0.20], [91.0, 'C5', 1.0, 0.19],
  [92.0, 'F5', 2.0, 0.22], [94.0, 'G5', 1.0, 0.20], [95.0, 'C6', 1.0, 0.22],

  // Bars 24-27 (高潮副歌：For auld lang syne, my dear!)
  [96.0, 'C6', 1.5, 0.24], [97.5, 'A5', 0.5, 0.21], [98.0, 'A5', 1.0, 0.22], [99.0, 'F5', 1.0, 0.21],
  [100.0, 'G5', 1.5, 0.22], [101.5, 'F5', 0.5, 0.20], [102.0, 'G5', 1.0, 0.22], [103.0, 'C6', 1.0, 0.23],
  [104.0, 'C6', 1.5, 0.24], [105.5, 'A5', 0.5, 0.21], [106.0, 'A5', 1.0, 0.22], [107.0, 'C6', 1.0, 0.24],
  [108.0, 'D6', 3.0, 0.25], [111.0, 'D6', 1.0, 0.23],

  // Bars 28-31 (辉煌尾声无缝衔回 Bar 0)
  [112.0, 'C6', 1.5, 0.24], [113.5, 'A5', 0.5, 0.21], [114.0, 'A5', 1.0, 0.22], [115.0, 'F5', 1.0, 0.21],
  [116.0, 'G5', 1.5, 0.22], [117.5, 'F5', 0.5, 0.20], [118.0, 'G5', 1.0, 0.22], [119.0, 'A5', 1.0, 0.22],
  [120.0, 'F5', 1.5, 0.22], [121.5, 'D5', 0.5, 0.20], [122.0, 'D5', 1.0, 0.21], [123.0, 'C5', 1.0, 0.20],
  [124.0, 'F5', 3.5, 0.24],
];

for (const [beat, note, dur, vol] of [...MELODY_A, ...MELODY_B]) {
  const pan = ((beat % 8) - 4) * 0.04;
  addCelesta(beat, note, dur, vol, pan);
  // 叠一层轻柔八度星光泛音（高潮段）
  if (beat >= 32 && beat < 64) {
    const oct = note.replace(/(\d)$/, (m) => String(Math.min(6, Number(m) + 1)));
    if (NOTE_FREQ[oct] && oct !== note) addCelesta(beat, oct, dur * 0.7, vol * 0.22, -pan * 1.4);
  }
}

// 乐段衔接处清脆星光风铃滑音
for (const markBeat of [31.0, 63.0, 95.0, 127.0]) {
  ['F5', 'A5', 'C6', 'F6', 'A6'].forEach((n, i) => {
    addCelesta(markBeat + i * 0.16, n, 1.2, 0.065, -0.5 + i * 0.25);
  });
}

// === 轻量级立体声音乐厅混响（无缝环绕回折）===
function applyHallReverb(buf, delaysMs, decays) {
  const out = new Float32Array(buf.length);
  const taps = delaysMs.map((ms, idx) => ({
    d: Math.round((ms / 1000) * SR),
    g: decays[idx],
  }));
  const len = buf.length;
  for (let i = 0; i < len; i++) {
    let wet = 0;
    for (let k = 0; k < taps.length; k++) {
      const src = (i - taps[k].d + len) % len;
      wet += buf[src] * taps[k].g;
    }
    out[i] = buf[i] * 0.80 + wet * 0.24;
  }
  return out;
}

const wetL = applyHallReverb(L, [29, 47, 73, 109, 163, 241, 353], [0.28, 0.23, 0.19, 0.15, 0.11, 0.08, 0.05]);
const wetR = applyHallReverb(R, [31, 53, 79, 113, 173, 251, 367], [0.28, 0.23, 0.19, 0.15, 0.11, 0.08, 0.05]);

// 柔和限幅归一化到 -1.2 dBFS
let peak = 0;
for (let i = 0; i < TOTAL_SAMPLES; i++) {
  peak = Math.max(peak, Math.abs(wetL[i]), Math.abs(wetR[i]));
}
const scale = peak > 0 ? 0.86 / peak : 1;

// 写入 16-bit 立体声 WAV
const dataSize = TOTAL_SAMPLES * 4;
const wav = Buffer.alloc(44 + dataSize);
wav.write('RIFF', 0);
wav.writeUInt32LE(36 + dataSize, 4);
wav.write('WAVE', 8);
wav.write('fmt ', 12);
wav.writeUInt32LE(16, 16);
wav.writeUInt16LE(1, 20);
wav.writeUInt16LE(2, 22);
wav.writeUInt32LE(SR, 24);
wav.writeUInt32LE(SR * 4, 28);
wav.writeUInt16LE(4, 32);
wav.writeUInt16LE(16, 34);
wav.write('data', 36);
wav.writeUInt32LE(dataSize, 40);

let off = 44;
for (let i = 0; i < TOTAL_SAMPLES; i++) {
  const sL = Math.tanh(wetL[i] * scale * 1.05);
  const sR = Math.tanh(wetR[i] * scale * 1.05);
  wav.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(sL * 32767))), off);
  wav.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(sR * 32767))), off + 2);
  off += 4;
}

fs.mkdirSync(path.dirname(OUT_MP3), { recursive: true });
fs.writeFileSync(TMP_WAV, wav);

execFileSync(
  'ffmpeg',
  ['-y', '-i', TMP_WAV, '-codec:a', 'libmp3lame', '-b:a', '96k', '-ar', '44100', '-ac', '2', OUT_MP3],
  { stdio: 'inherit' }
);
fs.unlinkSync(TMP_WAV);
const szKB = (fs.statSync(OUT_MP3).size / 1024).toFixed(1);
console.log(`Generated ${OUT_MP3} (${szKB} KB, ${DURATION.toFixed(1)}s seamless stereo loop)`);
