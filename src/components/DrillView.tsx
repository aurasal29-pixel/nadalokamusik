import { useEffect, useState } from 'react';
import { Volume2, CheckCircle2, AlertCircle, RotateCcw, ArrowRight } from 'lucide-react';
import { DRILL_QUESTIONS } from '../data/learningData';
import type { DrillQuestion, ElementId } from '../types/music';
import {
  ALL_ELEMENTS,
  calculateMasteryByElement,
  CHORDS_LIST,
  ELEMENT_LABELS,
  midiToFrequency,
} from '../utils/musicLogic';
import { soundEngine } from '../audio/soundEngine';
import { ELEMENT_THEMES } from '../utils/elementTheme';

interface DrillViewProps {
  onCompleteDrill: (score: number, total: number, mastery: Record<ElementId, number>) => void;
}

export function DrillView({ onCompleteDrill }: DrillViewProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showSummary, setShowSummary] = useState(false);

  const currentQuestion: DrillQuestion = DRILL_QUESTIONS[currentIdx];
  const selectedChoice = answers[currentQuestion.id];
  const isAnswered = typeof selectedChoice === 'number';
  const isCorrect = selectedChoice === currentQuestion.correctIndex;

  useEffect(() => {
    return () => soundEngine.stopSequences();
  }, [currentIdx]);

  const playQuestionAudio = (kind: NonNullable<DrillQuestion['audioDemo']>['kind']) => {
    soundEngine.stopSequences();
    switch (kind) {
      case 'rhythm_waltz': {
        for (let i = 0; i < 6; i++) {
          soundEngine.schedule(() => {
            soundEngine.playMetronomeBeat(i % 3 === 0, 'mf');
          }, i * 480);
        }
        break;
      }
      case 'interval_kuint': {
        soundEngine.playTone(midiToFrequency(60), { timbre: 'piano', dynamic: 'mf', durationSec: 0.55 });
        soundEngine.schedule(() => {
          soundEngine.playTone(midiToFrequency(67), { timbre: 'piano', dynamic: 'mf', durationSec: 0.7 });
        }, 620);
        break;
      }
      case 'harmony_minor': {
        const aMin = CHORDS_LIST.find((c) => c.id === 'Am')!;
        soundEngine.playChord(aMin.frequencies, { timbre: 'piano', dynamic: 'mf', durationSec: 1.4 });
        break;
      }
      case 'tempo_largo': {
        [60, 62, 64, 67].forEach((m, i) => {
          soundEngine.schedule(() => {
            soundEngine.playTone(midiToFrequency(m), { timbre: 'piano', dynamic: 'mf', durationSec: 0.9 });
          }, i * 1120);
        });
        break;
      }
      case 'dynamic_ff': {
        [60, 64, 67, 72].forEach((m, i) => {
          soundEngine.schedule(() => {
            soundEngine.playTone(midiToFrequency(m), { timbre: 'piano', dynamic: 'ff', durationSec: 0.45 });
          }, i * 320);
        });
        break;
      }
      case 'timbre_pianika': {
        [64, 67, 69, 67].forEach((m, i) => {
          soundEngine.schedule(() => {
            soundEngine.playTone(midiToFrequency(m), { timbre: 'pianika', dynamic: 'mf', durationSec: 0.55 });
          }, i * 420);
        });
        break;
      }
      default: {
        soundEngine.playTone(midiToFrequency(60), { timbre: 'piano', dynamic: 'mf', durationSec: 0.5 });
      }
    }
  };

  const handleChooseOption = (idx: number) => {
    if (isAnswered) return;
    const nextAnswers = { ...answers, [currentQuestion.id]: idx };
    setAnswers(nextAnswers);
    soundEngine.playFeedbackCue(idx === currentQuestion.correctIndex);
  };

  const handleNext = () => {
    soundEngine.stopSequences();
    if (currentIdx + 1 < DRILL_QUESTIONS.length) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      const mastery = calculateMasteryByElement(DRILL_QUESTIONS, answers);
      const totalCorrect = DRILL_QUESTIONS.reduce(
        (acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0),
        0
      );
      onCompleteDrill(totalCorrect, DRILL_QUESTIONS.length, mastery);
      setShowSummary(true);
    }
  };

  const handleRestart = () => {
    soundEngine.stopSequences();
    setAnswers({});
    setCurrentIdx(0);
    setShowSummary(false);
  };

  if (showSummary) {
    const mastery = calculateMasteryByElement(DRILL_QUESTIONS, answers);
    const totalCorrect = DRILL_QUESTIONS.reduce(
      (acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0),
      0
    );
    const overallPercent = Math.round((totalCorrect / DRILL_QUESTIONS.length) * 100);

    return (
      <div className="space-y-6">
        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-6">
            <div>
              <div className="text-xs font-semibold text-blue-700">
                Modul 4 · Rekap Hasil Drill & Practice
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                Ringkasan Penguasaan Enam Unsur Musik
              </h1>
            </div>
            <div className="text-right">
              <div className="text-sm font-semibold text-slate-500">Skor Keseluruhan</div>
              <div className="font-mono text-4xl font-extrabold text-blue-700 tabular-nums">
                {overallPercent}%
              </div>
              <div className="text-sm text-slate-600 tabular-nums">
                {totalCorrect} benar dari {DRILL_QUESTIONS.length} soal
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ALL_ELEMENTS.map((elId) => {
              const pct = mastery[elId];
              const theme = ELEMENT_THEMES[elId];
              return (
                <div key={elId} className={`${theme.softBg} border ${theme.softBorder} rounded-xl p-4 space-y-2.5`}>
                  <div className="flex items-center justify-between">
                    <span className="text-base font-bold text-slate-900">
                      {ELEMENT_LABELS[elId]}
                    </span>
                    <span
                      className={`font-mono text-base font-extrabold tabular-nums ${theme.textAccent}`}
                    >
                      {pct}%
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-white/80 overflow-hidden">
                    <div
                      className={`h-full transition-all ${theme.barBg}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <p className="text-xs text-slate-700">
                    {pct === 100
                      ? 'Sangat baik! Siap praktik.'
                      : pct >= 60
                      ? 'Cukup baik, ulas sedikit lagi.'
                      : 'Disarankan baca ulang bagian Tutorial.'}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-700 text-white text-base font-bold hover:bg-blue-800 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-5 h-5" aria-hidden="true" />
              <span>Ulangi Latihan</span>
            </button>
          </div>
        </section>
      </div>
    );
  }

  const progressPct = Math.round(((currentIdx + (isAnswered ? 1 : 0)) / DRILL_QUESTIONS.length) * 100);
  const currentTheme = ELEMENT_THEMES[currentQuestion.elementId];

  return (
    <div className="space-y-6">
      {/* Header & Progress */}
      <section className="bg-gradient-to-r from-emerald-50 via-white to-teal-50/70 border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-bold text-emerald-700">
              Modul 4 · Drill & Practice ({DRILL_QUESTIONS.length} Soal Terarah)
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              Latihan Pemahaman & Analisis Bunyi
            </h1>
          </div>

          <div className="text-right">
            <div className="text-xs font-semibold text-slate-500">Progres Latihan</div>
            <div className="font-mono text-xl font-extrabold text-emerald-700 tabular-nums">
              Soal {currentIdx + 1} / {DRILL_QUESTIONS.length}
            </div>
          </div>
        </div>

        <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-emerald-500 to-blue-600 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </section>

      {/* Active Question Card */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center gap-2 text-sm font-bold text-slate-600">
          <span className={currentTheme.textAccent}>{currentQuestion.elementLabel}</span>
          <span aria-hidden="true">·</span>
          <span>
            {currentQuestion.type === 'studi-kasus-bunyi'
              ? 'Analisis Studi Kasus Bunyi'
              : 'Pemahaman Konsep'}
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
          {currentQuestion.prompt}
        </h2>

        {currentQuestion.audioDemo && (
          <div>
            <button
              type="button"
              onClick={() => playQuestionAudio(currentQuestion.audioDemo!.kind)}
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-amber-600 text-white text-base font-bold hover:bg-amber-700 transition-colors cursor-pointer"
            >
              <Volume2 className="w-5 h-5" aria-hidden="true" />
              <span>{currentQuestion.audioDemo.label}</span>
            </button>
          </div>
        )}

        <div className="space-y-3">
          {currentQuestion.options.map((opt, idx) => {
            const isCorrectChoice = idx === currentQuestion.correctIndex;
            const isSelected = idx === selectedChoice;
            const letter = String.fromCharCode(65 + idx);

            let style =
              'bg-slate-50 border-slate-200 text-slate-900 hover:bg-blue-50 hover:border-blue-300';
            if (isAnswered) {
              if (isCorrectChoice) {
                style = 'bg-emerald-50 border-emerald-500 text-emerald-950';
              } else if (isSelected) {
                style = 'bg-red-50 border-red-400 text-red-950';
              } else {
                style = 'bg-slate-50 border-slate-200 text-slate-400';
              }
            }

            return (
              <button
                key={opt}
                type="button"
                disabled={isAnswered}
                onClick={() => handleChooseOption(idx)}
                className={`w-full p-4 rounded-xl border text-left flex items-start gap-3.5 text-base font-semibold transition-colors cursor-pointer ${style}`}
              >
                <span className="font-mono text-sm font-extrabold px-2 py-0.5 rounded bg-white border border-slate-300 text-slate-800 shrink-0 mt-0.5">
                  {letter}
                </span>
                <span className="leading-relaxed">{opt}</span>
              </button>
            );
          })}
        </div>

        {/* Instant Educational Feedback */}
        {isAnswered && (
          <div
            data-testid="drill-feedback"
            className={`rounded-xl border p-5 space-y-4 ${
              isCorrect
                ? 'bg-emerald-50/70 border-emerald-300'
                : 'bg-amber-50/80 border-amber-300'
            }`}
          >
            <div className="flex items-start gap-3">
              {isCorrect ? (
                <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
              ) : (
                <AlertCircle className="w-6 h-6 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
              )}
              <div className="space-y-1">
                <div className="text-base font-extrabold text-slate-900">
                  {isCorrect ? 'Benar — Pembahasan:' : 'Belum Tepat — Penjelasan Konsep:'}
                </div>
                <p className="text-base text-slate-800 leading-relaxed">
                  {currentQuestion.explanation}
                </p>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-700 text-white text-base font-bold hover:bg-blue-800 transition-colors cursor-pointer"
              >
                <span>
                  {currentIdx + 1 >= DRILL_QUESTIONS.length
                    ? 'Lihat Rekap Penguasaan'
                    : 'Lanjut ke Soal Berikutnya'}
                </span>
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
