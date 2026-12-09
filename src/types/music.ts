export type ElementId =
  | 'irama'
  | 'melodi'
  | 'harmoni'
  | 'tempo'
  | 'dinamika'
  | 'timbre';

export type ModuleId =
  | 'dashboard'
  | 'tutorial'
  | 'simulasi'
  | 'game'
  | 'latihan';

export type DynamicLevel = 'pp' | 'p' | 'mp' | 'mf' | 'f' | 'ff';

export type TimbreType = 'piano' | 'guitar' | 'pianika' | 'percussion';

export interface PianoKey {
  id: string;
  noteName: string; // e.g., "C4", "C#4"
  letterLabel: string; // e.g., "C", "C#"
  numberLabel: string; // e.g., "1", "1/"
  solfegeLabel: string; // e.g., "Do", "Di"
  frequency: number;
  isSharp: boolean;
  keyboardShortcut: string;
  midi: number;
}

export interface ChordDef {
  id: string;
  name: string;
  label: string;
  type: 'Mayor' | 'Minor' | 'Dominan 7';
  notes: string[];
  frequencies: number[];
}

export interface TempoInfo {
  term: string;
  meaning: string;
  rangeLabel: string;
}

export interface DynamicInfo {
  id: DynamicLevel;
  symbol: string;
  name: string;
  meaning: string;
  gain: number;
}

export interface TutorialAudioDemo {
  id: string;
  label: string;
  description: string;
  actionType:
    | 'rhythm_regular'
    | 'rhythm_syncopated'
    | 'melody_scale'
    | 'melody_interval'
    | 'harmony_major_minor'
    | 'harmony_progression'
    | 'tempo_slow_fast'
    | 'dynamic_soft_loud'
    | 'timbre_compare';
}

export interface TutorialSection {
  id: ElementId;
  order: number;
  title: string;
  subtitle: string;
  coreDefinition: string;
  keyPoints: string[];
  contrastBox: {
    title: string;
    comparisonLeft: { label: string; detail: string };
    comparisonRight: { label: string; detail: string };
  };
  notationNote: string;
  demos: TutorialAudioDemo[];
}

export interface DrillQuestion {
  id: string;
  elementId: ElementId;
  elementLabel: string;
  type: 'konsep' | 'studi-kasus-bunyi';
  prompt: string;
  audioDemo?: {
    label: string;
    kind:
      | 'tempo_largo'
      | 'tempo_allegro'
      | 'dynamic_pp'
      | 'dynamic_ff'
      | 'harmony_major'
      | 'harmony_minor'
      | 'interval_oktaf'
      | 'interval_kuint'
      | 'timbre_pianika'
      | 'timbre_guitar'
      | 'rhythm_waltz'
      | 'rhythm_march'
      | 'melody_ascending';
  };
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface MatchingPairItem {
  id: string;
  elementId: ElementId;
  term: string;
  definition: string;
}

export interface LeaderboardEntry {
  id: string;
  playerName: string;
  mode: 'tebak-bunyi' | 'cocok-konsep';
  score: number;
  accuracy: number;
  dateIso: string;
}

export interface StudentProgress {
  completedTutorials: ElementId[];
  lastTutorialIndex: number;
  bestGameScore: number;
  lastDrillScore: number | null;
  lastDrillTotal: number;
  drillMastery: Record<ElementId, number>;
  leaderboard: LeaderboardEntry[];
}
