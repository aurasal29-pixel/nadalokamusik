import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Volume2, CheckCircle2, ArrowRight } from 'lucide-react';
import { TUTORIAL_SECTIONS } from '../data/learningData';
import type { ElementId, ModuleId, TutorialAudioDemo } from '../types/music';
import { calculateTutorialProgressPercent, CHORDS_LIST, midiToFrequency } from '../utils/musicLogic';
import { soundEngine } from '../audio/soundEngine';
import { ElementVisual } from './ElementVisual';
import { WaveformCanvas } from './WaveformCanvas';

import { ELEMENT_THEMES } from '../utils/elementTheme';

interface TutorialViewProps {
  currentIndex: number;
  completedElements: ElementId[];
  onSelectIndex: (index: number) => void;
  onMarkCompleted: (elementId: ElementId, nextIndex: number) => void;
  onNavigateModule: (moduleId: ModuleId) => void;
}

export function TutorialView({
  currentIndex,
  completedElements,
  onSelectIndex,
  onMarkCompleted,
  onNavigateModule,
}: TutorialViewProps) {
  const [activeBeat, setActiveBeat] = useState(0);
  const [playingLabel, setPlayingLabel] = useState<string>('');
  const section = TUTORIAL_SECTIONS[currentIndex] ?? TUTORIAL_SECTIONS[0];
  const theme = ELEMENT_THEMES[section.id];
  const progressPercent = calculateTutorialProgressPercent(completedElements, TUTORIAL_SECTIONS.length);

  useEffect(() => {
    return () => {
      soundEngine.stopSequences();
    };
  }, [currentIndex]);

  const handleMarkAndNavigate = (targetIdx: number) => {
    soundEngine.stopSequences();
    setPlayingLabel('');
    onMarkCompleted(section.id, targetIdx);
    onSelectIndex(targetIdx);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const playDemo = (demo: TutorialAudioDemo) => {
    soundEngine.stopSequences();
    setPlayingLabel(demo.label);
    setActiveBeat(0);

    switch (demo.actionType) {
      case 'rhythm_regular': {
        for (let i = 0; i < 8; i++) {
          soundEngine.schedule(() => {
            soundEngine.playMetronomeBeat(i % 4 === 0, 'mf');
            setActiveBeat(i % 4);
          }, i * 450);
        }
        break;
      }
      case 'rhythm_syncopated': {
        for (let i = 0; i < 6; i++) {
          soundEngine.schedule(() => {
            soundEngine.playMetronomeBeat(i % 3 === 0, 'mf');
            setActiveBeat(i % 3);
          }, i * 480);
        }
        break;
      }
      case 'melody_scale': {
        const scaleMidi = [60, 62, 64, 65, 67, 69, 71, 72];
        scaleMidi.forEach((midi, idx) => {
          soundEngine.schedule(() => {
            soundEngine.playTone(midiToFrequency(midi), { timbre: 'piano', dynamic: 'mf', durationSec: 0.45 });
            setActiveBeat(idx + 1);
          }, idx * 380);
        });
        break;
      }
      case 'melody_interval': {
        const seq = [
          { midi: 60, delay: 0, label: 'C4 (Nada 1)' },
          { midi: 67, delay: 550, label: 'G4 (Kuint / Nada 5)' },
          { midi: 60, delay: 1350, label: 'C4 (Nada 1)' },
          { midi: 72, delay: 1900, label: "C5 (Oktaf / Nada 1̇)" },
        ];
        seq.forEach((item) => {
          soundEngine.schedule(() => {
            soundEngine.playTone(midiToFrequency(item.midi), { timbre: 'piano', dynamic: 'mf', durationSec: 0.5 });
            setPlayingLabel(item.label);
          }, item.delay);
        });
        break;
      }
      case 'harmony_major_minor': {
        const cMaj = CHORDS_LIST.find((c) => c.id === 'C')!;
        const aMin = CHORDS_LIST.find((c) => c.id === 'Am')!;
        soundEngine.playChord(cMaj.frequencies, { timbre: 'piano', dynamic: 'mf', durationSec: 1.2 });
        setPlayingLabel('Akor C Mayor (Cerah)');
        soundEngine.schedule(() => {
          soundEngine.playChord(aMin.frequencies, { timbre: 'piano', dynamic: 'mf', durationSec: 1.3 });
          setPlayingLabel('Akor A Minor (Sendu)');
        }, 1450);
        break;
      }
      case 'harmony_progression': {
        const ids = ['C', 'F', 'G', 'C'];
        ids.forEach((id, idx) => {
          const chord = CHORDS_LIST.find((c) => c.id === id)!;
          soundEngine.schedule(() => {
            soundEngine.playChord(chord.frequencies, { timbre: 'piano', dynamic: 'mf', durationSec: 1.0 });
            setPlayingLabel(`Akor ${chord.name}`);
          }, idx * 1100);
        });
        break;
      }
      case 'tempo_slow_fast': {
        const motif = [60, 64, 67, 72];
        motif.forEach((m, i) => {
          soundEngine.schedule(() => {
            soundEngine.playTone(midiToFrequency(m), { timbre: 'piano', dynamic: 'mf', durationSec: 0.65 });
            setPlayingLabel('Adagio / Lambat (60 BPM)');
          }, i * 750);
        });
        motif.forEach((m, i) => {
          soundEngine.schedule(() => {
            soundEngine.playTone(midiToFrequency(m), { timbre: 'piano', dynamic: 'mf', durationSec: 0.25 });
            setPlayingLabel('Allegro / Cepat (144 BPM)');
          }, 3300 + i * 280);
        });
        break;
      }
      case 'dynamic_soft_loud': {
        const steps: Array<{ midi: number; dyn: 'pp' | 'mp' | 'f' | 'ff'; label: string }> = [
          { midi: 60, dyn: 'pp', label: 'pp — Sangat Lembut' },
          { midi: 64, dyn: 'mp', label: 'mp — Agak Lembut' },
          { midi: 67, dyn: 'f', label: 'f — Keras' },
          { midi: 72, dyn: 'ff', label: 'ff — Sangat Keras' },
        ];
        steps.forEach((s, idx) => {
          soundEngine.schedule(() => {
            soundEngine.playTone(midiToFrequency(s.midi), { timbre: 'pianika', dynamic: s.dyn, durationSec: 0.6 });
            setPlayingLabel(s.label);
          }, idx * 650);
        });
        break;
      }
      case 'timbre_compare': {
        const timbres: Array<{ type: 'piano' | 'guitar' | 'pianika'; label: string }> = [
          { type: 'piano', label: 'Timbre: Piano (C5)' },
          { type: 'guitar', label: 'Timbre: Gitar Petik (C5)' },
          { type: 'pianika', label: 'Timbre: Pianika / Tiup (C5)' },
        ];
        timbres.forEach((t, idx) => {
          soundEngine.schedule(() => {
            soundEngine.playTone(midiToFrequency(72), { timbre: t.type, dynamic: 'mf', durationSec: 0.85 });
            setPlayingLabel(t.label);
          }, idx * 1050);
        });
        break;
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Progress & Sub-material Step Bar */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className={`text-xs font-bold ${theme.textAccent}`}>
              Modul 1 · Tutorial Konsep & Representasi Visual–Auditori
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              {section.order}. {section.title}
            </h1>
          </div>

          <div className="text-right">
            <div className="text-xs font-semibold text-slate-500">Progres Baca</div>
            <div
              data-testid="tutorial-progress-percent"
              className={`font-mono text-2xl font-extrabold tabular-nums ${theme.textAccent}`}
            >
              {progressPercent}%
            </div>
          </div>
        </div>

        <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-rose-500 via-blue-600 to-emerald-500 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Color-coded Step selector buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 pt-1">
          {TUTORIAL_SECTIONS.map((item, idx) => {
            const isCurrent = idx === currentIndex;
            const isDone = completedElements.includes(item.id);
            const itemTheme = ELEMENT_THEMES[item.id];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleMarkAndNavigate(idx)}
                className={`flex items-center justify-between gap-1.5 px-3 py-2 rounded-lg border text-sm font-bold transition-colors cursor-pointer ${
                  isCurrent
                    ? `${itemTheme.solidBg} border-transparent text-white`
                    : isDone
                    ? `${itemTheme.softBg} ${itemTheme.softBorder} ${itemTheme.textAccent}`
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span className="truncate">
                  {item.order}. {item.title.split(' ')[0]}
                </span>
                {isDone && !isCurrent && (
                  <CheckCircle2 className={`w-4 h-4 shrink-0 ${itemTheme.textAccent}`} aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Content Split: Explanation Left + Visual & Audio Demo Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Structured Concise Explanation */}
        <section className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 space-y-6">
          <div className={`${theme.softBg} ${theme.softBorder} border rounded-xl p-4 sm:p-5`}>
            <p className={`text-sm font-bold mb-1 ${theme.textAccent}`}>{section.subtitle}</p>
            <p className="text-lg text-slate-900 font-semibold leading-relaxed">
              {section.coreDefinition}
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-base font-bold text-slate-900">Poin Kunci</h2>
            <ul className="space-y-2.5">
              {section.keyPoints.map((pt, i) => (
                <li key={i} className="flex items-start gap-3 text-base text-slate-700 leading-relaxed">
                  <span className={`font-mono text-sm font-bold mt-0.5 shrink-0 ${theme.textAccent}`}>
                    0{i + 1}.
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contrastive Box (CTML & Misconception Repair) */}
          <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-5 space-y-3">
            <h3 className="text-base font-bold text-slate-900">{section.contrastBox.title}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="bg-white border border-blue-200 rounded-lg p-3.5">
                <div className="text-sm font-bold text-blue-700 mb-1">
                  {section.contrastBox.comparisonLeft.label}
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {section.contrastBox.comparisonLeft.detail}
                </p>
              </div>
              <div className="bg-white border border-amber-200 rounded-lg p-3.5">
                <div className="text-sm font-bold text-amber-700 mb-1">
                  {section.contrastBox.comparisonRight.label}
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {section.contrastBox.comparisonRight.detail}
                </p>
              </div>
            </div>
          </div>

          <p className="text-sm text-slate-600 border-t border-slate-100 pt-4">
            <strong className="text-slate-900">Catatan Notasi:</strong> {section.notationNote}
          </p>
        </section>

        {/* Right: Visual Diagram + Audio Demos + Live Waveform */}
        <section className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 space-y-5">
          <h2 className="text-lg font-bold text-slate-900">
            Representasi Visual & Contoh Bunyi Sintetis
          </h2>

          <ElementVisual elementId={section.id} activeStep={activeBeat} />

          <div className="space-y-3">
            {section.demos.map((demo) => (
              <div
                key={demo.id}
                className="border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/60"
              >
                <div>
                  <div className="text-base font-bold text-slate-900">{demo.label}</div>
                  <p className="text-sm text-slate-600 mt-0.5">{demo.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => playDemo(demo)}
                  className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-white text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${theme.solidBg} ${theme.solidHover}`}
                >
                  <Volume2 className="w-4 h-4" aria-hidden="true" />
                  <span>Putar Bunyi</span>
                </button>
              </div>
            ))}
          </div>

          <WaveformCanvas activeLabel={playingLabel} height={96} />
        </section>
      </div>

      {/* Bottom Prev / Next Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          disabled={currentIndex === 0}
          onClick={() => handleMarkAndNavigate(Math.max(0, currentIndex - 1))}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 text-base font-semibold hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          <span>Sebelumnya</span>
        </button>

        <div className="text-sm font-mono font-semibold text-slate-600 tabular-nums">
          Materi {currentIndex + 1} / {TUTORIAL_SECTIONS.length}
        </div>

        {currentIndex < TUTORIAL_SECTIONS.length - 1 ? (
          <button
            type="button"
            onClick={() => handleMarkAndNavigate(currentIndex + 1)}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-base font-bold transition-colors cursor-pointer ${theme.solidBg} ${theme.solidHover}`}
          >
            <span>Selanjutnya</span>
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              onMarkCompleted(section.id, currentIndex);
              onNavigateModule('simulasi');
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 text-white text-base font-bold hover:bg-violet-700 transition-colors cursor-pointer"
          >
            <span>Selesai & Buka Simulasi</span>
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
