import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { GuideModal } from './components/GuideModal';
import { DashboardView } from './components/DashboardView';
import { TutorialView } from './components/TutorialView';
import { SimulationView } from './components/SimulationView';
import { GameView } from './components/GameView';
import { DrillView } from './components/DrillView';
import type { ElementId, LeaderboardEntry, ModuleId, StudentProgress } from './types/music';
import {
  loadProgress,
  markTutorialElementDone,
  resetAllProgress,
  saveProgress,
} from './utils/storage';
import { sortLeaderboard } from './utils/musicLogic';

export default function App() {
  const [progress, setProgress] = useState<StudentProgress>(() => loadProgress());
  const [activeModule, setActiveModule] = useState<ModuleId>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const mod = params.get('module') as ModuleId | null;
      if (mod && ['dashboard', 'tutorial', 'simulasi', 'game', 'latihan'].includes(mod)) {
        return mod;
      }
      if (params.get('autostart') === '1') {
        return 'tutorial';
      }
    }
    return 'dashboard';
  });
  const [tutorialIndex, setTutorialIndex] = useState<number>(progress.lastTutorialIndex || 0);
  const [guideOpen, setGuideOpen] = useState(false);

  const handleNavigate = (moduleId: ModuleId) => {
    setActiveModule(moduleId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToTutorial = (idx: number) => {
    setTutorialIndex(idx);
    setActiveModule('tutorial');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMarkTutorialDone = (elementId: ElementId, nextIndex: number) => {
    const updated = markTutorialElementDone(progress, elementId, nextIndex);
    setProgress(updated);
  };

  const handleSaveGameScore = (entry: LeaderboardEntry) => {
    const nextLeaderboard = sortLeaderboard([...progress.leaderboard, entry], 10);
    const updated: StudentProgress = {
      ...progress,
      bestGameScore: Math.max(progress.bestGameScore, entry.score),
      leaderboard: nextLeaderboard,
    };
    saveProgress(updated);
    setProgress(updated);
  };

  const handleCompleteDrill = (
    score: number,
    total: number,
    mastery: Record<ElementId, number>
  ) => {
    const updated: StudentProgress = {
      ...progress,
      lastDrillScore: score,
      lastDrillTotal: total,
      drillMastery: mastery,
    };
    saveProgress(updated);
    setProgress(updated);
  };

  const handleResetProgress = () => {
    const fresh = resetAllProgress();
    setProgress(fresh);
    setTutorialIndex(0);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        activeModule={activeModule}
        onNavigate={handleNavigate}
        onOpenGuide={() => setGuideOpen(true)}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {activeModule === 'dashboard' && (
          <DashboardView
            progress={progress}
            onNavigate={handleNavigate}
            onJumpToTutorial={handleJumpToTutorial}
          />
        )}

        {activeModule === 'tutorial' && (
          <TutorialView
            currentIndex={tutorialIndex}
            completedElements={progress.completedTutorials}
            onSelectIndex={setTutorialIndex}
            onMarkCompleted={handleMarkTutorialDone}
            onNavigateModule={handleNavigate}
          />
        )}

        {activeModule === 'simulasi' && <SimulationView />}

        {activeModule === 'game' && (
          <GameView
            leaderboard={progress.leaderboard}
            onSaveScore={handleSaveGameScore}
          />
        )}

        {activeModule === 'latihan' && (
          <DrillView onCompleteDrill={handleCompleteDrill} />
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 py-5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 text-sm text-slate-600">
          <span>NadaLoka · Media Pembelajaran Interaktif Seni Musik Kelas X SMA</span>
          <button
            type="button"
            onClick={() => setGuideOpen(true)}
            className="font-semibold text-blue-700 hover:underline cursor-pointer"
          >
            Panduan Penggunaan
          </button>
        </div>
      </footer>

      <GuideModal
        isOpen={guideOpen}
        onClose={() => setGuideOpen(false)}
        onResetProgress={handleResetProgress}
      />
    </div>
  );
}
