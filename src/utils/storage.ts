import type { ElementId, LeaderboardEntry, StudentProgress } from '../types/music';

const STORAGE_KEY = 'nadaloka_mpi_progress_v1';

const SEED_LEADERBOARD: LeaderboardEntry[] = [
  {
    id: 'seed-1',
    playerName: 'Kelompok Harmoni (X-A)',
    mode: 'tebak-bunyi',
    score: 760,
    accuracy: 90,
    dateIso: '2026-10-12T08:00:00.000Z',
  },
  {
    id: 'seed-2',
    playerName: 'Kelompok Melodi (X-B)',
    mode: 'cocok-konsep',
    score: 640,
    accuracy: 85,
    dateIso: '2026-10-12T08:15:00.000Z',
  },
  {
    id: 'seed-3',
    playerName: 'Raka Pratama',
    mode: 'tebak-bunyi',
    score: 510,
    accuracy: 75,
    dateIso: '2026-10-12T09:00:00.000Z',
  },
];

export const DEFAULT_PROGRESS: StudentProgress = {
  completedTutorials: [],
  lastTutorialIndex: 0,
  bestGameScore: 0,
  lastDrillScore: null,
  lastDrillTotal: 18,
  drillMastery: {
    irama: 0,
    melodi: 0,
    harmoni: 0,
    tempo: 0,
    dinamika: 0,
    timbre: 0,
  },
  leaderboard: SEED_LEADERBOARD,
};

export function loadProgress(): StudentProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudentProgress>;
    return {
      completedTutorials: Array.isArray(parsed.completedTutorials) ? parsed.completedTutorials : [],
      lastTutorialIndex: typeof parsed.lastTutorialIndex === 'number' ? parsed.lastTutorialIndex : 0,
      bestGameScore: typeof parsed.bestGameScore === 'number' ? parsed.bestGameScore : 0,
      lastDrillScore: typeof parsed.lastDrillScore === 'number' ? parsed.lastDrillScore : null,
      lastDrillTotal: typeof parsed.lastDrillTotal === 'number' ? parsed.lastDrillTotal : 18,
      drillMastery: {
        ...DEFAULT_PROGRESS.drillMastery,
        ...(parsed.drillMastery ?? {}),
      },
      leaderboard: Array.isArray(parsed.leaderboard) && parsed.leaderboard.length > 0
        ? parsed.leaderboard
        : SEED_LEADERBOARD,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: StudentProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore quota errors on restricted devices
  }
}

export function markTutorialElementDone(
  current: StudentProgress,
  elementId: ElementId,
  nextIndex: number
): StudentProgress {
  const completedSet = new Set(current.completedTutorials);
  completedSet.add(elementId);
  const updated: StudentProgress = {
    ...current,
    completedTutorials: Array.from(completedSet),
    lastTutorialIndex: nextIndex,
  };
  saveProgress(updated);
  return updated;
}

export function resetAllProgress(): StudentProgress {
  saveProgress(DEFAULT_PROGRESS);
  return DEFAULT_PROGRESS;
}
