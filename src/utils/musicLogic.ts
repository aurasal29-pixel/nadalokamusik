import type {
  ChordDef,
  DrillQuestion,
  DynamicInfo,
  DynamicLevel,
  ElementId,
  LeaderboardEntry,
  PianoKey,
  TempoInfo,
} from '../types/music';

export const ELEMENT_LABELS: Record<ElementId, string> = {
  irama: 'Irama / Ritme',
  melodi: 'Melodi',
  harmoni: 'Harmoni',
  tempo: 'Tempo',
  dinamika: 'Dinamika',
  timbre: 'Timbre',
};

export const ALL_ELEMENTS: ElementId[] = [
  'irama',
  'melodi',
  'harmoni',
  'tempo',
  'dinamika',
  'timbre',
];

export function midiToFrequency(midi: number): number {
  return Number((440 * Math.pow(2, (midi - 69) / 12)).toFixed(2));
}

export const PIANO_KEYS: PianoKey[] = [
  { id: 'C4', noteName: 'C4', letterLabel: 'C', numberLabel: '1', solfegeLabel: 'Do', frequency: midiToFrequency(60), isSharp: false, keyboardShortcut: 'A', midi: 60 },
  { id: 'C#4', noteName: 'C#4', letterLabel: 'C#', numberLabel: '1/', solfegeLabel: 'Di', frequency: midiToFrequency(61), isSharp: true, keyboardShortcut: 'W', midi: 61 },
  { id: 'D4', noteName: 'D4', letterLabel: 'D', numberLabel: '2', solfegeLabel: 'Re', frequency: midiToFrequency(62), isSharp: false, keyboardShortcut: 'S', midi: 62 },
  { id: 'D#4', noteName: 'D#4', letterLabel: 'D#', numberLabel: '2/', solfegeLabel: 'Ri', frequency: midiToFrequency(63), isSharp: true, keyboardShortcut: 'E', midi: 63 },
  { id: 'E4', noteName: 'E4', letterLabel: 'E', numberLabel: '3', solfegeLabel: 'Mi', frequency: midiToFrequency(64), isSharp: false, keyboardShortcut: 'D', midi: 64 },
  { id: 'F4', noteName: 'F4', letterLabel: 'F', numberLabel: '4', solfegeLabel: 'Fa', frequency: midiToFrequency(65), isSharp: false, keyboardShortcut: 'F', midi: 65 },
  { id: 'F#4', noteName: 'F#4', letterLabel: 'F#', numberLabel: '4/', solfegeLabel: 'Fi', frequency: midiToFrequency(66), isSharp: true, keyboardShortcut: 'T', midi: 66 },
  { id: 'G4', noteName: 'G4', letterLabel: 'G', numberLabel: '5', solfegeLabel: 'Sol', frequency: midiToFrequency(67), isSharp: false, keyboardShortcut: 'G', midi: 67 },
  { id: 'G#4', noteName: 'G#4', letterLabel: 'G#', numberLabel: '5/', solfegeLabel: 'Sel', frequency: midiToFrequency(68), isSharp: true, keyboardShortcut: 'Y', midi: 68 },
  { id: 'A4', noteName: 'A4', letterLabel: 'A', numberLabel: '6', solfegeLabel: 'La', frequency: midiToFrequency(69), isSharp: false, keyboardShortcut: 'H', midi: 69 },
  { id: 'A#4', noteName: 'A#4', letterLabel: 'A#', numberLabel: '6/', solfegeLabel: 'Li', frequency: midiToFrequency(70), isSharp: true, keyboardShortcut: 'U', midi: 70 },
  { id: 'B4', noteName: 'B4', letterLabel: 'B', numberLabel: '7', solfegeLabel: 'Si', frequency: midiToFrequency(71), isSharp: false, keyboardShortcut: 'J', midi: 71 },
  { id: 'C5', noteName: 'C5', letterLabel: "C'", numberLabel: '1̇', solfegeLabel: 'Dȯ', frequency: midiToFrequency(72), isSharp: false, keyboardShortcut: 'K', midi: 72 },
  { id: 'C#5', noteName: 'C#5', letterLabel: "C#'", numberLabel: '1̇/', solfegeLabel: 'Di̇', frequency: midiToFrequency(73), isSharp: true, keyboardShortcut: 'O', midi: 73 },
  { id: 'D5', noteName: 'D5', letterLabel: "D'", numberLabel: '2̇', solfegeLabel: 'Rė', frequency: midiToFrequency(74), isSharp: false, keyboardShortcut: 'L', midi: 74 },
  { id: 'D#5', noteName: 'D#5', letterLabel: "D#'", numberLabel: '2̇/', solfegeLabel: 'Ri̇', frequency: midiToFrequency(75), isSharp: true, keyboardShortcut: 'P', midi: 75 },
  { id: 'E5', noteName: 'E5', letterLabel: "E'", numberLabel: '3̇', solfegeLabel: 'Mi̇', frequency: midiToFrequency(76), isSharp: false, keyboardShortcut: ';', midi: 76 },
  { id: 'F5', noteName: 'F5', letterLabel: "F'", numberLabel: '4̇', solfegeLabel: 'Fȧ', frequency: midiToFrequency(77), isSharp: false, keyboardShortcut: "'", midi: 77 },
];

export const DYNAMICS_LIST: DynamicInfo[] = [
  { id: 'pp', symbol: 'pp', name: 'Pianissimo', meaning: 'Sangat lembut', gain: 0.14 },
  { id: 'p', symbol: 'p', name: 'Piano', meaning: 'Lembut', gain: 0.28 },
  { id: 'mp', symbol: 'mp', name: 'Mezzo Piano', meaning: 'Agak lembut', gain: 0.45 },
  { id: 'mf', symbol: 'mf', name: 'Mezzo Forte', meaning: 'Agak keras', gain: 0.65 },
  { id: 'f', symbol: 'f', name: 'Forte', meaning: 'Keras / kuat', gain: 0.84 },
  { id: 'ff', symbol: 'ff', name: 'Fortissimo', meaning: 'Sangat keras', gain: 1.0 },
];

export function getDynamicGain(level: DynamicLevel): number {
  return DYNAMICS_LIST.find((d) => d.id === level)?.gain ?? 0.65;
}

export function classifyTempo(bpm: number): TempoInfo {
  const clamped = Math.max(40, Math.min(208, Math.round(bpm)));
  if (clamped < 60) {
    return { term: 'Largo', meaning: 'Sangat lambat & khidmat', rangeLabel: '40–59 BPM' };
  }
  if (clamped < 76) {
    return { term: 'Adagio', meaning: 'Lambat & tenang', rangeLabel: '60–75 BPM' };
  }
  if (clamped < 108) {
    return { term: 'Andante', meaning: 'Sedang seperti orang berjalan', rangeLabel: '76–107 BPM' };
  }
  if (clamped < 120) {
    return { term: 'Moderato', meaning: 'Sedang / wajar', rangeLabel: '108–119 BPM' };
  }
  if (clamped < 156) {
    return { term: 'Allegro', meaning: 'Cepat & riang', rangeLabel: '120–155 BPM' };
  }
  if (clamped < 176) {
    return { term: 'Vivace', meaning: 'Hidup & bersemangat', rangeLabel: '156–175 BPM' };
  }
  return { term: 'Presto', meaning: 'Sangat cepat', rangeLabel: '176–208 BPM' };
}

export const CHORDS_LIST: ChordDef[] = [
  {
    id: 'C',
    name: 'C Mayor',
    label: 'C (1 - 3 - 5)',
    type: 'Mayor',
    notes: ['C4', 'E4', 'G4'],
    frequencies: [midiToFrequency(60), midiToFrequency(64), midiToFrequency(67)],
  },
  {
    id: 'Dm',
    name: 'D Minor',
    label: 'Dm (2 - 4 - 6)',
    type: 'Minor',
    notes: ['D4', 'F4', 'A4'],
    frequencies: [midiToFrequency(62), midiToFrequency(65), midiToFrequency(69)],
  },
  {
    id: 'Em',
    name: 'E Minor',
    label: 'Em (3 - 5 - 7)',
    type: 'Minor',
    notes: ['E4', 'G4', 'B4'],
    frequencies: [midiToFrequency(64), midiToFrequency(67), midiToFrequency(71)],
  },
  {
    id: 'F',
    name: 'F Mayor',
    label: 'F (4 - 6 - 1̇)',
    type: 'Mayor',
    notes: ['F4', 'A4', 'C5'],
    frequencies: [midiToFrequency(65), midiToFrequency(69), midiToFrequency(72)],
  },
  {
    id: 'G',
    name: 'G Mayor',
    label: 'G (5 - 7 - 2̇)',
    type: 'Mayor',
    notes: ['G4', 'B4', 'D5'],
    frequencies: [midiToFrequency(67), midiToFrequency(71), midiToFrequency(74)],
  },
  {
    id: 'Am',
    name: 'A Minor',
    label: 'Am (6 - 1̇ - 3̇)',
    type: 'Minor',
    notes: ['A4', 'C5', 'E5'],
    frequencies: [midiToFrequency(69), midiToFrequency(72), midiToFrequency(76)],
  },
];

export function calculateIntervalName(midiA: number, midiB: number): string {
  const semitones = Math.abs(midiB - midiA);
  const map: Record<number, string> = {
    0: 'Prim (Unison)',
    1: 'Sekonde Kecil',
    2: 'Sekonde Besar',
    3: 'Terts Kecil',
    4: 'Terts Besar',
    5: 'Kuart Murni',
    6: 'Triton / Kuart Lebih',
    7: 'Kuint Murni',
    8: 'Sekst Kecil',
    9: 'Sekst Besar',
    10: 'Septim Kecil',
    11: 'Septim Besar',
    12: 'Oktaf Murni',
  };
  return map[semitones] ?? `${semitones} Semitone`;
}

export function calculateTutorialProgressPercent(
  completed: ElementId[],
  totalCount = 6
): number {
  if (totalCount <= 0) return 0;
  const uniqueCount = new Set(completed).size;
  return Math.min(100, Math.round((uniqueCount / totalCount) * 100));
}

export function calculateMasteryByElement(
  questions: DrillQuestion[],
  answers: Record<string, number>
): Record<ElementId, number> {
  const totals: Record<ElementId, { correct: number; total: number }> = {
    irama: { correct: 0, total: 0 },
    melodi: { correct: 0, total: 0 },
    harmoni: { correct: 0, total: 0 },
    tempo: { correct: 0, total: 0 },
    dinamika: { correct: 0, total: 0 },
    timbre: { correct: 0, total: 0 },
  };

  for (const q of questions) {
    totals[q.elementId].total += 1;
    if (answers[q.id] === q.correctIndex) {
      totals[q.elementId].correct += 1;
    }
  }

  return {
    irama: totals.irama.total > 0 ? Math.round((totals.irama.correct / totals.irama.total) * 100) : 0,
    melodi: totals.melodi.total > 0 ? Math.round((totals.melodi.correct / totals.melodi.total) * 100) : 0,
    harmoni: totals.harmoni.total > 0 ? Math.round((totals.harmoni.correct / totals.harmoni.total) * 100) : 0,
    tempo: totals.tempo.total > 0 ? Math.round((totals.tempo.correct / totals.tempo.total) * 100) : 0,
    dinamika: totals.dinamika.total > 0 ? Math.round((totals.dinamika.correct / totals.dinamika.total) * 100) : 0,
    timbre: totals.timbre.total > 0 ? Math.round((totals.timbre.correct / totals.timbre.total) * 100) : 0,
  };
}

export function calculateGamePoints(isCorrect: boolean, remainingSeconds: number, streak: number): number {
  if (!isCorrect) return 0;
  const speedBonus = Math.max(0, Math.round(remainingSeconds * 5));
  const streakBonus = Math.min(50, streak * 10);
  return 100 + speedBonus + streakBonus;
}

export function sortLeaderboard(entries: LeaderboardEntry[], limit = 8): LeaderboardEntry[] {
  return [...entries]
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return b.accuracy - a.accuracy;
    })
    .slice(0, limit);
}
