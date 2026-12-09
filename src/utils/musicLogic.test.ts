import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateGamePoints,
  calculateIntervalName,
  calculateMasteryByElement,
  calculateTutorialProgressPercent,
  classifyTempo,
  getDynamicGain,
  midiToFrequency,
  sortLeaderboard,
} from './musicLogic';
import type { DrillQuestion, LeaderboardEntry } from '../types/music';

test('midiToFrequency returns standard A440 and C4 frequencies', () => {
  assert.equal(midiToFrequency(69), 440);
  assert.equal(midiToFrequency(60), 261.63);
});

test('classifyTempo maps BPM ranges to Italian musical terms', () => {
  assert.equal(classifyTempo(50).term, 'Largo');
  assert.equal(classifyTempo(68).term, 'Adagio');
  assert.equal(classifyTempo(90).term, 'Andante');
  assert.equal(classifyTempo(112).term, 'Moderato');
  assert.equal(classifyTempo(132).term, 'Allegro');
  assert.equal(classifyTempo(165).term, 'Vivace');
  assert.equal(classifyTempo(190).term, 'Presto');
});

test('getDynamicGain scales monotonically from pp to ff', () => {
  const levels = ['pp', 'p', 'mp', 'mf', 'f', 'ff'] as const;
  const gains = levels.map((lvl) => getDynamicGain(lvl));
  for (let i = 1; i < gains.length; i++) {
    assert.ok(gains[i] > gains[i - 1], `Expected gain ${levels[i]} > ${levels[i - 1]}`);
  }
});

test('calculateIntervalName identifies common musical intervals', () => {
  assert.equal(calculateIntervalName(60, 60), 'Prim (Unison)');
  assert.equal(calculateIntervalName(60, 64), 'Terts Besar');
  assert.equal(calculateIntervalName(60, 67), 'Kuint Murni');
  assert.equal(calculateIntervalName(60, 72), 'Oktaf Murni');
});

test('calculateTutorialProgressPercent handles unique completion safely', () => {
  assert.equal(calculateTutorialProgressPercent([]), 0);
  assert.equal(calculateTutorialProgressPercent(['irama', 'melodi', 'irama']), 33);
  assert.equal(
    calculateTutorialProgressPercent(['irama', 'melodi', 'harmoni', 'tempo', 'dinamika', 'timbre']),
    100
  );
});

test('calculateMasteryByElement computes per-element percentage accurately', () => {
  const sampleQuestions: DrillQuestion[] = [
    {
      id: 'q1',
      elementId: 'irama',
      elementLabel: 'Irama',
      type: 'konsep',
      prompt: 'P1',
      options: ['A', 'B'],
      correctIndex: 0,
      explanation: 'E1',
    },
    {
      id: 'q2',
      elementId: 'irama',
      elementLabel: 'Irama',
      type: 'konsep',
      prompt: 'P2',
      options: ['A', 'B'],
      correctIndex: 1,
      explanation: 'E2',
    },
    {
      id: 'q3',
      elementId: 'melodi',
      elementLabel: 'Melodi',
      type: 'konsep',
      prompt: 'P3',
      options: ['A', 'B'],
      correctIndex: 0,
      explanation: 'E3',
    },
  ];
  const mastery = calculateMasteryByElement(sampleQuestions, { q1: 0, q2: 0, q3: 0 });
  assert.equal(mastery.irama, 50);
  assert.equal(mastery.melodi, 100);
  assert.equal(mastery.harmoni, 0);
});

test('calculateGamePoints and sortLeaderboard behave deterministically', () => {
  assert.equal(calculateGamePoints(false, 10, 3), 0);
  assert.equal(calculateGamePoints(true, 10, 2), 170);

  const entries: LeaderboardEntry[] = [
    { id: '1', playerName: 'Budi', mode: 'tebak-bunyi', score: 300, accuracy: 80, dateIso: '2026-01-01' },
    { id: '2', playerName: 'Siti', mode: 'tebak-bunyi', score: 520, accuracy: 90, dateIso: '2026-01-01' },
    { id: '3', playerName: 'Andi', mode: 'cocok-konsep', score: 520, accuracy: 95, dateIso: '2026-01-01' },
  ];
  const sorted = sortLeaderboard(entries);
  assert.equal(sorted[0].playerName, 'Andi');
  assert.equal(sorted[1].playerName, 'Siti');
  assert.equal(sorted[2].playerName, 'Budi');
});
