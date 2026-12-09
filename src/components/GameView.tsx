import { useEffect, useState } from 'react';
import { Heart, Volume2, Trophy, RotateCcw, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { MATCHING_PAIRS_DECK } from '../data/learningData';
import type { LeaderboardEntry } from '../types/music';
import { calculateGamePoints, CHORDS_LIST, midiToFrequency, sortLeaderboard } from '../utils/musicLogic';
import { soundEngine } from '../audio/soundEngine';

interface AudioQuizChallenge {
  id: string;
  category: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  feedbackHint: string;
  playAudio: () => void;
}

const AUDIO_QUIZ_CHALLENGES: AudioQuizChallenge[] = [
  {
    id: 'aq-1',
    category: 'Timbre',
    prompt: 'Dengarkan potongan nada berikut. Warna bunyi instrumen manakah yang sedang dimainkan?',
    options: ['Piano', 'Gitar Petik', 'Pianika / Alat Tiup', 'Perkusi Drum'],
    correctIndex: 1,
    feedbackHint: 'Gitar petik memiliki dentingan awal tajam yang perlahan meluruh.',
    playAudio: () => {
      [64, 67, 72].forEach((m, i) => {
        soundEngine.schedule(() => {
          soundEngine.playTone(midiToFrequency(m), { timbre: 'guitar', dynamic: 'mf', durationSec: 0.7 });
        }, i * 350);
      });
    },
  },
  {
    id: 'aq-2',
    category: 'Harmoni',
    prompt: 'Dengarkan bunyi paduan akor berikut. Apakah jenis nuansa akor yang terdengar?',
    options: ['Akor Mayor (cerah & mantap)', 'Akor Minor (sendu & lembut)', 'Melodi tunggal tanpa akor', 'Ketukan metronom'],
    correctIndex: 0,
    feedbackHint: 'Akor C Mayor (C-E-G) menghasilkan karakter suara yang cerah dan mantap.',
    playAudio: () => {
      const chord = CHORDS_LIST.find((c) => c.id === 'C')!;
      soundEngine.playChord(chord.frequencies, { timbre: 'piano', dynamic: 'mf', durationSec: 1.3 });
    },
  },
  {
    id: 'aq-3',
    category: 'Tempo',
    prompt: 'Dengarkan laju ketukan melodi ini (~150 BPM). Masuk ke kategori tempo apakah bunyi tersebut?',
    options: ['Largo (Sangat lambat)', 'Adagio (Lambat)', 'Allegro (Cepat & riang)', 'Andante (Sedang berjalan)'],
    correctIndex: 2,
    feedbackHint: 'Kecepatan 120–155 BPM termasuk tempo Allegro yang terasa cepat dan bersemangat.',
    playAudio: () => {
      [60, 62, 64, 67, 72, 67, 64, 60].forEach((m, i) => {
        soundEngine.schedule(() => {
          soundEngine.playTone(midiToFrequency(m), { timbre: 'piano', dynamic: 'mf', durationSec: 0.25 });
        }, i * 240);
      });
    },
  },
  {
    id: 'aq-4',
    category: 'Dinamika',
    prompt: 'Perhatikan tingkat volume bunyi yang terdengar. Simbol dinamika apakah yang paling tepat?',
    options: ['pp (Pianissimo - Sangat lembut)', 'ff (Fortissimo - Sangat keras)', 'Crescendo (<)', 'Diam (Tanda istirahat)'],
    correctIndex: 0,
    feedbackHint: 'Volume yang sangat pelan dan halus mencerminkan tanda dinamika pianissimo (pp).',
    playAudio: () => {
      [60, 64, 67].forEach((m, i) => {
        soundEngine.schedule(() => {
          soundEngine.playTone(midiToFrequency(m), { timbre: 'pianika', dynamic: 'pp', durationSec: 0.65 });
        }, i * 480);
      });
    },
  },
  {
    id: 'aq-5',
    category: 'Melodi (Interval)',
    prompt: 'Dengarkan dua nada berikut: C4 lalu C5 (1 ke 1̇). Interval apakah yang terbentuk?',
    options: ['Prim (Nada sama)', 'Terts (Jarak 3)', 'Kuint (Jarak 5)', 'Oktaf Murni (Jarak 8)'],
    correctIndex: 3,
    feedbackHint: 'C4 (261,6 Hz) menuju C5 (523,3 Hz) berjarak 8 langkah nada diatonis atau Oktaf Murni.',
    playAudio: () => {
      soundEngine.playTone(midiToFrequency(60), { timbre: 'piano', dynamic: 'mf', durationSec: 0.55 });
      soundEngine.schedule(() => {
        soundEngine.playTone(midiToFrequency(72), { timbre: 'piano', dynamic: 'mf', durationSec: 0.75 });
      }, 650);
    },
  },
  {
    id: 'aq-6',
    category: 'Irama / Ritme',
    prompt: 'Dengarkan pola aksen ketukan berikut. Pola birama berapakah yang sedang dimainkan?',
    options: ['Birama 3/4 (1-2-3 berulang)', 'Birama 4/4 (1-2-3-4 berulang)', 'Irama bebas', 'Tempo Presto'],
    correctIndex: 1,
    feedbackHint: 'Aksen kuat jatuh setiap 4 hitungan sekali (1-2-3-4, 1-2-3-4), khas birama 4/4.',
    playAudio: () => {
      for (let i = 0; i < 8; i++) {
        soundEngine.schedule(() => {
          soundEngine.playMetronomeBeat(i % 4 === 0, 'mf');
        }, i * 380);
      }
    },
  },
];

interface GameViewProps {
  leaderboard: LeaderboardEntry[];
  onSaveScore: (entry: LeaderboardEntry) => void;
}

export function GameView({ leaderboard, onSaveScore }: GameViewProps) {
  const [mode, setMode] = useState<'tebak-bunyi' | 'cocok-konsep'>('tebak-bunyi');
  const [playerName, setPlayerName] = useState('Siswa / Kelompok Kelas X');

  // Mode 1: Tebak Bunyi State
  const [quizIndex, setQuizIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [streak, setStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizFinished, setQuizFinished] = useState(false);
  const [scoreSaved, setScoreSaved] = useState(false);

  // Mode 2: Matching Pairs State
  const [selectedTermId, setSelectedTermId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [matchMistakes, setMatchMistakes] = useState(0);
  const [matchFeedback, setMatchFeedback] = useState<string>('');
  const [shuffledDefs, setShuffledDefs] = useState(() =>
    [...MATCHING_PAIRS_DECK].sort((a, b) => a.definition.localeCompare(b.definition))
  );

  const currentChallenge = AUDIO_QUIZ_CHALLENGES[quizIndex];

  // Countdown timer for Tebak Bunyi
  useEffect(() => {
    if (mode !== 'tebak-bunyi' || quizFinished || selectedOption !== null) return;
    if (timeLeft <= 0) {
      // Timeout counts as missed heart
      soundEngine.playFeedbackCue(false);
      setSelectedOption(-1);
      setStreak(0);
      setHearts((prev) => {
        const next = prev - 1;
        if (next <= 0) setQuizFinished(true);
        return next;
      });
      return;
    }

    const id = window.setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [mode, quizFinished, selectedOption, timeLeft]);

  useEffect(() => {
    return () => soundEngine.stopSequences();
  }, [quizIndex, mode]);

  const startNewQuiz = () => {
    soundEngine.stopSequences();
    setQuizIndex(0);
    setScore(0);
    setHearts(3);
    setStreak(0);
    setCorrectCount(0);
    setTimeLeft(15);
    setSelectedOption(null);
    setQuizFinished(false);
    setScoreSaved(false);
  };

  const handleAnswerQuiz = (optionIdx: number) => {
    if (selectedOption !== null || quizFinished) return;
    setSelectedOption(optionIdx);
    const isCorrect = optionIdx === currentChallenge.correctIndex;
    soundEngine.playFeedbackCue(isCorrect);

    if (isCorrect) {
      const gained = calculateGamePoints(true, timeLeft, streak);
      setScore((prev) => prev + gained);
      setStreak((prev) => prev + 1);
      setCorrectCount((prev) => prev + 1);
    } else {
      setStreak(0);
      setHearts((prev) => {
        const next = prev - 1;
        if (next <= 0) {
          setQuizFinished(true);
        }
        return next;
      });
    }
  };

  const handleNextChallenge = () => {
    soundEngine.stopSequences();
    if (quizIndex + 1 >= AUDIO_QUIZ_CHALLENGES.length || hearts <= 0) {
      setQuizFinished(true);
      return;
    }
    setQuizIndex((prev) => prev + 1);
    setTimeLeft(15);
    setSelectedOption(null);
  };

  const handleSaveQuizScore = () => {
    if (scoreSaved) return;
    const accuracy = Math.round((correctCount / AUDIO_QUIZ_CHALLENGES.length) * 100);
    onSaveScore({
      id: `lb-${Date.now()}`,
      playerName: playerName.trim() || 'Siswa Kelas X',
      mode: 'tebak-bunyi',
      score,
      accuracy,
      dateIso: new Date().toISOString(),
    });
    setScoreSaved(true);
  };

  // Matching Game Handlers
  const handleSelectDefinition = (defId: string) => {
    if (!selectedTermId || matchedIds.includes(defId)) return;
    if (selectedTermId === defId) {
      soundEngine.playFeedbackCue(true);
      const nextMatched = [...matchedIds, defId];
      setMatchedIds(nextMatched);
      setSelectedTermId(null);
      setMatchFeedback('Cocok! Istilah dan deskripsi sesuai.');

      if (nextMatched.length === MATCHING_PAIRS_DECK.length) {
        const totalTries = nextMatched.length + matchMistakes;
        const accuracy = Math.round((nextMatched.length / totalTries) * 100);
        const matchScore = Math.max(100, nextMatched.length * 100 - matchMistakes * 30);
        onSaveScore({
          id: `lb-${Date.now()}`,
          playerName: playerName.trim() || 'Siswa Kelas X',
          mode: 'cocok-konsep',
          score: matchScore,
          accuracy,
          dateIso: new Date().toISOString(),
        });
      }
    } else {
      soundEngine.playFeedbackCue(false);
      setMatchMistakes((m) => m + 1);
      setMatchFeedback('Belum cocok. Perhatikan kembali ciri khas unsur musiknya.');
      setSelectedTermId(null);
    }
  };

  const resetMatchingGame = () => {
    setSelectedTermId(null);
    setMatchedIds([]);
    setMatchMistakes(0);
    setMatchFeedback('');
    setShuffledDefs([...MATCHING_PAIRS_DECK].sort(() => Math.random() - 0.5));
  };

  const sortedLeaderboard = sortLeaderboard(leaderboard, 6);

  return (
    <div className="space-y-6">
      {/* Header & Mode Switcher */}
      <section className="bg-gradient-to-r from-amber-50 via-white to-rose-50/70 border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-bold text-amber-700">
            Modul 3 · Game Edukasi (Ear Training & Tantangan Ritme)
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Arena Tantangan Unsur Musik
          </h1>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
          <button
            type="button"
            onClick={() => setMode('tebak-bunyi')}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
              mode === 'tebak-bunyi'
                ? 'bg-amber-500 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Mode 1: Tebak Bunyi
          </button>
          <button
            type="button"
            onClick={() => setMode('cocok-konsep')}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
              mode === 'cocok-konsep'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Mode 2: Cocokkan Konsep
          </button>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Main Game Area */}
        <section className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 space-y-6">
          {/* Player Name Input for classroom team battle */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div className="flex items-center gap-3 flex-1 min-w-[220px]">
              <label htmlFor="player-name" className="text-sm font-semibold text-slate-700 whitespace-nowrap">
                Nama / Kelompok:
              </label>
              <input
                id="player-name"
                type="text"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                maxLength={32}
                className="w-full max-w-xs px-3 py-1.5 rounded-lg border border-slate-300 text-sm font-semibold text-slate-900 bg-slate-50"
              />
            </div>

            {mode === 'tebak-bunyi' && (
              <div className="flex items-center gap-5">
                <div className="flex items-center gap-1" aria-label={`Nyawa tersisa ${hearts}`}>
                  {[1, 2, 3].map((h) => (
                    <Heart
                      key={h}
                      className={`w-5 h-5 ${
                        h <= hearts ? 'text-red-600 fill-red-600' : 'text-slate-300'
                      }`}
                    />
                  ))}
                </div>
                <div className="font-mono text-base font-extrabold text-blue-700 tabular-nums">
                  Skor: {score}
                </div>
              </div>
            )}
          </div>

          {mode === 'tebak-bunyi' ? (
            quizFinished ? (
              <div className="py-6 text-center space-y-5">
                <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center mx-auto">
                  <Trophy className="w-8 h-8" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-2xl font-extrabold text-slate-900">
                    {hearts <= 0 ? 'Nyawa Habis!' : 'Tantangan Selesai!'}
                  </h2>
                  <p className="text-base text-slate-600 mt-1">
                    Skor akhir <strong>{playerName || 'Siswa'}</strong>:{' '}
                    <span className="font-mono font-bold text-blue-700">{score} poin</span> ·{' '}
                    {correctCount} dari {AUDIO_QUIZ_CHALLENGES.length} soal tepat.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    disabled={scoreSaved}
                    onClick={handleSaveQuizScore}
                    className="px-5 py-2.5 rounded-xl bg-blue-700 text-white text-sm font-bold hover:bg-blue-800 disabled:opacity-50 cursor-pointer"
                  >
                    {scoreSaved ? 'Skor Tersimpan di Peringkat' : 'Simpan ke Papan Peringkat'}
                  </button>
                  <button
                    type="button"
                    onClick={startNewQuiz}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 text-slate-800 text-sm font-bold hover:bg-slate-50 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>Main Lagi</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-slate-600">
                    Soal {quizIndex + 1} / {AUDIO_QUIZ_CHALLENGES.length} · Kategori{' '}
                    <strong className="text-slate-900">{currentChallenge.category}</strong>
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 font-mono text-sm font-bold tabular-nums ${
                      timeLeft <= 5 ? 'text-red-700' : 'text-slate-700'
                    }`}
                  >
                    <Clock className="w-4 h-4" aria-hidden="true" />
                    <span>{timeLeft} detik</span>
                  </span>
                </div>

                <h2 className="text-xl font-bold text-slate-900 leading-snug">
                  {currentChallenge.prompt}
                </h2>

                <div>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.stopSequences();
                      currentChallenge.playAudio();
                    }}
                    className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-amber-600 text-white text-base font-bold hover:bg-amber-700 transition-colors cursor-pointer"
                  >
                    <Volume2 className="w-5 h-5" aria-hidden="true" />
                    <span>Putar Potongan Audio</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentChallenge.options.map((opt, idx) => {
                    const isAnswered = selectedOption !== null;
                    const isCorrectOpt = idx === currentChallenge.correctIndex;
                    const isChosen = idx === selectedOption;

                    let cardStyle = 'bg-slate-50 border-slate-200 text-slate-900 hover:bg-blue-50 hover:border-blue-300';
                    if (isAnswered) {
                      if (isCorrectOpt) {
                        cardStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950';
                      } else if (isChosen) {
                        cardStyle = 'bg-red-50 border-red-400 text-red-950';
                      } else {
                        cardStyle = 'bg-slate-50 border-slate-200 text-slate-400';
                      }
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => handleAnswerQuiz(idx)}
                        className={`p-4 rounded-xl border text-left text-base font-semibold transition-colors cursor-pointer ${cardStyle}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {selectedOption !== null && (
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-2.5">
                      {selectedOption === currentChallenge.correctIndex ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                      ) : (
                        <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
                      )}
                      <div>
                        <div className="text-sm font-bold text-slate-900">
                          {selectedOption === currentChallenge.correctIndex
                            ? 'Jawaban Tepat!'
                            : selectedOption === -1
                            ? 'Waktu Habis!'
                            : 'Kurang Tepat'}
                        </div>
                        <p className="text-sm text-slate-700">{currentChallenge.feedbackHint}</p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleNextChallenge}
                      className="px-5 py-2.5 rounded-lg bg-blue-700 text-white text-sm font-bold hover:bg-blue-800 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {quizIndex + 1 >= AUDIO_QUIZ_CHALLENGES.length ? 'Lihat Hasil' : 'Soal Berikutnya'}
                    </button>
                  </div>
                )}
              </div>
            )
          ) : (
            /* Mode 2: Cocokkan Konsep */
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-base text-slate-700">
                  Klik satu <strong>Istilah Musik</strong> di kiri, lalu klik <strong>Definisi</strong> yang sesuai di kanan.
                </p>
                <div className="flex items-center gap-4 text-sm font-mono font-bold">
                  <span className="text-blue-700 tabular-nums">
                    Cocok: {matchedIds.length}/{MATCHING_PAIRS_DECK.length}
                  </span>
                  <span className="text-slate-600 tabular-nums">Salah: {matchMistakes}</span>
                </div>
              </div>

              {matchFeedback && (
                <div className="px-4 py-2.5 rounded-lg bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-800">
                  {matchFeedback}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2.5">
                  <div className="text-xs font-bold text-slate-500">Istilah Unsur Musik</div>
                  {MATCHING_PAIRS_DECK.map((item) => {
                    const isMatched = matchedIds.includes(item.id);
                    const isSelected = selectedTermId === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        disabled={isMatched}
                        onClick={() => setSelectedTermId(item.id)}
                        className={`w-full p-3.5 rounded-xl border text-left text-base font-bold transition-colors cursor-pointer ${
                          isMatched
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-900 opacity-75'
                            : isSelected
                            ? 'bg-blue-700 border-blue-800 text-white'
                            : 'bg-slate-50 border-slate-200 text-slate-900 hover:bg-blue-50'
                        }`}
                      >
                        {item.term}
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-2.5">
                  <div className="text-xs font-bold text-slate-500">Definisi / Karakteristik Bunyi</div>
                  {shuffledDefs.map((item) => {
                    const isMatched = matchedIds.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        disabled={isMatched || !selectedTermId}
                        onClick={() => handleSelectDefinition(item.id)}
                        className={`w-full p-3.5 rounded-xl border text-left text-sm font-medium leading-snug transition-colors cursor-pointer ${
                          isMatched
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-900 opacity-75'
                            : selectedTermId
                            ? 'bg-white border-blue-200 text-slate-900 hover:bg-amber-50 hover:border-amber-400'
                            : 'bg-slate-50 border-slate-200 text-slate-600'
                        }`}
                      >
                        {item.definition}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={resetMatchingGame}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 text-sm font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Acak & Ulangi Pasangan</span>
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Local Leaderboard Sidebar */}
        <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2.5">
            <Trophy className="w-5 h-5 text-amber-600" aria-hidden="true" />
            <h2 className="text-lg font-bold text-slate-900">Papan Peringkat Lokal</h2>
          </div>
          <p className="text-sm text-slate-600">
            Rekor skor kelompok dan siswa yang tersimpan di perangkat ini.
          </p>

          <div className="divide-y divide-slate-100">
            {sortedLeaderboard.map((entry, idx) => (
              <div key={entry.id} className="py-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-sm font-bold text-slate-900 truncate">
                    {idx + 1}. {entry.playerName}
                  </div>
                  <div className="text-xs text-slate-500">
                    {entry.mode === 'tebak-bunyi' ? 'Tebak Bunyi' : 'Cocok Konsep'} · Akurasi{' '}
                    <span className="tabular-nums">{entry.accuracy}%</span>
                  </div>
                </div>
                <div className="font-mono text-base font-extrabold text-blue-700 tabular-nums shrink-0">
                  {entry.score}
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
