import { useEffect, useRef, useState } from 'react';
import { Play, Square, Volume2, Music } from 'lucide-react';
import type { ChordDef, DynamicLevel, PianoKey, TimbreType } from '../types/music';
import {
  calculateIntervalName,
  CHORDS_LIST,
  classifyTempo,
  DYNAMICS_LIST,
  midiToFrequency,
  PIANO_KEYS,
} from '../utils/musicLogic';
import { soundEngine } from '../audio/soundEngine';
import { WaveformCanvas } from './WaveformCanvas';

const TIMBRE_OPTIONS: Array<{
  id: TimbreType;
  label: string;
  hint: string;
  activeClass: string;
}> = [
  { id: 'piano', label: 'Piano', hint: 'Jernih & seimbang', activeClass: 'bg-blue-600 border-blue-700 text-white' },
  { id: 'guitar', label: 'Gitar Petik', hint: 'Hangat & berdenting', activeClass: 'bg-amber-600 border-amber-700 text-white' },
  { id: 'pianika', label: 'Pianika / Flute', hint: 'Tiup & bersambung', activeClass: 'bg-emerald-600 border-emerald-700 text-white' },
  { id: 'percussion', label: 'Perkusi', hint: 'Hentakan ritmis', activeClass: 'bg-rose-600 border-rose-700 text-white' },
];

const DYNAMIC_ACTIVE_COLORS: Record<DynamicLevel, string> = {
  pp: 'bg-sky-600 border-sky-700 text-white',
  p: 'bg-teal-600 border-teal-700 text-white',
  mp: 'bg-emerald-600 border-emerald-700 text-white',
  mf: 'bg-amber-500 border-amber-600 text-white',
  f: 'bg-orange-600 border-orange-700 text-white',
  ff: 'bg-rose-600 border-rose-700 text-white',
};

export function SimulationView() {
  const [timbre, setTimbre] = useState<TimbreType>('piano');
  const [dynamic, setDynamic] = useState<DynamicLevel>('mf');
  const [bpm, setBpm] = useState<number>(100);
  const [notationMode, setNotationMode] = useState<'both' | 'number' | 'letter'>('both');
  const [metronomeOn, setMetronomeOn] = useState(false);
  const [currentBeat, setCurrentBeat] = useState<number>(0);
  const [activeNotes, setActiveNotes] = useState<string[]>([]);
  const [lastTwoKeys, setLastTwoKeys] = useState<PianoKey[]>([]);
  const [activeLabel, setActiveLabel] = useState<string>('Tekan tuts atau akor untuk mendengar bunyi');

  const beatCounterRef = useRef(0);
  const tempoInfo = classifyTempo(bpm);

  const whiteKeys = PIANO_KEYS.filter((k) => !k.isSharp);
  const blackKeys = PIANO_KEYS.filter((k) => k.isSharp);

  const triggerKey = (key: PianoKey) => {
    soundEngine.playTone(key.frequency, {
      timbre,
      dynamic,
      durationSec: timbre === 'pianika' ? 0.75 : 0.65,
    });

    setActiveNotes((prev) => (prev.includes(key.id) ? prev : [...prev, key.id]));
    window.setTimeout(() => {
      setActiveNotes((prev) => prev.filter((id) => id !== key.id));
    }, 260);

    setLastTwoKeys((prev) => {
      const next = [...prev, key].slice(-2);
      return next;
    });

    setActiveLabel(`Nada ${key.noteName} (${key.numberLabel} / ${key.solfegeLabel}) · ${key.frequency} Hz`);
  };

  const triggerChord = (chord: ChordDef) => {
    soundEngine.playChord(chord.frequencies, {
      timbre: timbre === 'percussion' ? 'piano' : timbre,
      dynamic,
      durationSec: 1.2,
    });
    setActiveNotes(chord.notes);
    window.setTimeout(() => {
      setActiveNotes([]);
    }, 550);
    setActiveLabel(`Akor ${chord.name} · Nada ${chord.notes.join(' - ')}`);
  };

  const playPresetMelody = (preset: 'scale' | 'kartini') => {
    soundEngine.stopSequences();
    const beatMs = Math.round((60 / bpm) * 1000);
    if (preset === 'scale') {
      const scaleIds = ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5'];
      scaleIds.forEach((id, idx) => {
        const key = PIANO_KEYS.find((k) => k.id === id);
        if (!key) return;
        soundEngine.schedule(() => {
          triggerKey(key);
        }, idx * Math.max(220, beatMs * 0.6));
      });
    } else {
      // Opening motif of Ibu Kita Kartini: 1 2 3 4 | 5 3 1 | 6 1' 7 6 | 5
      const melodyIds = ['C4', 'D4', 'E4', 'F4', 'G4', 'E4', 'C4', 'A4', 'C5', 'B4', 'A4', 'G4'];
      melodyIds.forEach((id, idx) => {
        const key = PIANO_KEYS.find((k) => k.id === id);
        if (!key) return;
        soundEngine.schedule(() => {
          triggerKey(key);
        }, idx * Math.max(240, beatMs * 0.65));
      });
    }
  };

  // Keyboard shortcut listener for computer playability
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      const char = e.key.toUpperCase();
      const matched = PIANO_KEYS.find((k) => k.keyboardShortcut === char);
      if (matched) {
        triggerKey(matched);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  // Metronome interval synchronized with BPM & dynamic
  useEffect(() => {
    if (!metronomeOn) {
      setCurrentBeat(0);
      beatCounterRef.current = 0;
      return;
    }

    const intervalMs = Math.round((60 / bpm) * 1000);
    const tick = () => {
      const beat = (beatCounterRef.current % 4) + 1;
      beatCounterRef.current += 1;
      setCurrentBeat(beat);
      soundEngine.playMetronomeBeat(beat === 1, dynamic);
    };

    tick();
    const id = window.setInterval(tick, intervalMs);
    return () => window.clearInterval(id);
  }, [metronomeOn, bpm, dynamic]);

  useEffect(() => {
    return () => {
      soundEngine.stopSequences();
    };
  }, []);

  const intervalText =
    lastTwoKeys.length === 2
      ? `${lastTwoKeys[0].noteName} → ${lastTwoKeys[1].noteName}: ${calculateIntervalName(
          lastTwoKeys[0].midi,
          lastTwoKeys[1].midi
        )}`
      : 'Tekan 2 nada berurutan untuk melihat jarak intervalnya';

  // Helper to position black keys relative to white key columns (11 white keys total)
  const getBlackKeyLeftPercent = (key: PianoKey): number => {
    const whiteBaseMap: Record<string, number> = {
      'C#4': 0,
      'D#4': 1,
      'F#4': 3,
      'G#4': 4,
      'A#4': 5,
      'C#5': 7,
      'D#5': 8,
    };
    const idx = whiteBaseMap[key.id] ?? 0;
    return ((idx + 0.68) / whiteKeys.length) * 100;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="bg-gradient-to-r from-violet-50 via-white to-sky-50 border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-bold text-violet-700">
            Modul 2 · Simulasi (Laboratorium Bunyi & Alat Musik Virtual)
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Laboratorium Enam Unsur Musik
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => playPresetMelody('scale')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 transition-colors cursor-pointer"
          >
            <Music className="w-4 h-4" aria-hidden="true" />
            <span>Putar Tangga Nada</span>
          </button>
          <button
            type="button"
            onClick={() => playPresetMelody('kartini')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-500 text-white text-sm font-bold hover:bg-amber-600 transition-colors cursor-pointer"
          >
            <Volume2 className="w-4 h-4" aria-hidden="true" />
            <span>Contoh Melodi (Kartini)</span>
          </button>
        </div>
      </section>

      {/* Top Interactive Stage: Virtual Piano/Pianika + Waveform */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Piano / Pianika Virtual (C4 – F5)
            </h2>
            <p className="text-sm font-semibold text-violet-700">{intervalText}</p>
          </div>

          {/* Label Toggle */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {[
              { id: 'both', label: 'Angka + Huruf' },
              { id: 'number', label: 'Not Angka' },
              { id: 'letter', label: 'Not Huruf' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setNotationMode(opt.id as 'both' | 'number' | 'letter')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  notationMode === opt.id
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable on very narrow mobile, full width on tablet/desktop/projector */}
        <div className="overflow-x-auto pb-2">
          <div className="relative min-w-[640px] h-56 select-none bg-slate-100 p-2 rounded-xl border border-slate-200">
            {/* White Keys */}
            <div className="grid grid-cols-11 gap-1 h-full">
              {whiteKeys.map((key) => {
                const isPressed = activeNotes.includes(key.id);
                return (
                  <button
                    key={key.id}
                    type="button"
                    onClick={() => triggerKey(key)}
                    aria-label={`Nada ${key.letterLabel} (${key.numberLabel})`}
                    className={`relative flex flex-col items-center justify-end pb-3 rounded-b-lg border transition-colors cursor-pointer ${
                      isPressed
                        ? 'bg-violet-100 border-violet-600 text-violet-950'
                        : 'bg-white border-slate-300 text-slate-900 hover:bg-blue-50/60'
                    }`}
                  >
                    {(notationMode === 'both' || notationMode === 'number') && (
                      <span className="font-mono text-base font-extrabold text-blue-600">
                        {key.numberLabel}
                      </span>
                    )}
                    {(notationMode === 'both' || notationMode === 'letter') && (
                      <span className="text-sm font-bold text-slate-800">
                        {key.letterLabel}
                      </span>
                    )}
                    <span className="text-[11px] font-mono text-slate-400 mt-1 hidden sm:inline">
                      [{key.keyboardShortcut}]
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Black Sharp Keys */}
            {blackKeys.map((key) => {
              const isPressed = activeNotes.includes(key.id);
              const leftPct = getBlackKeyLeftPercent(key);
              return (
                <button
                  key={key.id}
                  type="button"
                  onClick={() => triggerKey(key)}
                  aria-label={`Nada kres ${key.letterLabel}`}
                  style={{ left: `${leftPct}%`, width: `${(100 / whiteKeys.length) * 0.62}%` }}
                  className={`absolute top-2 h-32 z-10 rounded-b-lg border flex flex-col items-center justify-end pb-2 transition-colors cursor-pointer ${
                    isPressed
                      ? 'bg-amber-500 border-amber-600 text-white'
                      : 'bg-slate-900 border-slate-950 text-white hover:bg-slate-800'
                  }`}
                >
                  <span className="font-mono text-xs font-bold">{key.letterLabel}</span>
                  <span className="font-mono text-[10px] text-slate-300">{key.numberLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        <WaveformCanvas activeLabel={activeLabel} height={88} />
      </section>

      {/* Control Deck: Timbre, Dinamika, Tempo & Metronome, Harmoni Chords */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Timbre & Dinamika */}
        <section className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-3">
              1. Pemilih Timbre (Warna Bunyi Instrumen)
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {TIMBRE_OPTIONS.map((opt) => {
                const selected = timbre === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setTimbre(opt.id);
                      soundEngine.playTone(midiToFrequency(60), {
                        timbre: opt.id,
                        dynamic,
                        durationSec: 0.45,
                      });
                      setActiveLabel(`Timbre aktif: ${opt.label}`);
                    }}
                    className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                      selected
                        ? opt.activeClass
                        : 'bg-slate-50 border-slate-200 text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <div className="text-base font-bold">{opt.label}</div>
                    <div className={`text-xs mt-0.5 ${selected ? 'text-white/90' : 'text-slate-600'}`}>
                      {opt.hint}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-bold text-slate-900">
                2. Pengatur Dinamika (Volume Bunyi)
              </h2>
              <span className="font-mono text-sm font-bold text-emerald-700">
                {DYNAMICS_LIST.find((d) => d.id === dynamic)?.name}
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {DYNAMICS_LIST.map((dyn) => {
                const selected = dynamic === dyn.id;
                return (
                  <button
                    key={dyn.id}
                    type="button"
                    onClick={() => {
                      setDynamic(dyn.id);
                      soundEngine.playTone(midiToFrequency(67), {
                        timbre: timbre === 'percussion' ? 'piano' : timbre,
                        dynamic: dyn.id,
                        durationSec: 0.4,
                      });
                      setActiveLabel(`Dinamika ${dyn.symbol} (${dyn.meaning})`);
                    }}
                    className={`py-2.5 px-3 rounded-xl border text-center transition-colors cursor-pointer ${
                      selected
                        ? DYNAMIC_ACTIVE_COLORS[dyn.id]
                        : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100'
                    }`}
                  >
                    <div className="font-mono text-base font-extrabold">{dyn.symbol}</div>
                    <div className={`text-xs mt-0.5 ${selected ? 'text-white/90' : 'text-slate-600'}`}>
                      {dyn.meaning}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Tempo/Metronom & Harmoni Chords */}
        <section className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-6">
          {/* Tempo & Irama Metronome */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-slate-900">
                3. Pengatur Tempo & Irama (Metronom 4/4)
              </h2>
              <span className="font-mono text-base font-extrabold text-amber-700 tabular-nums">
                {bpm} BPM · {tempoInfo.term}
              </span>
            </div>

            <div className="bg-amber-50/50 border border-amber-200 rounded-xl p-4 space-y-4">
              <div>
                <label htmlFor="bpm-slider" className="sr-only">
                  Atur Tempo BPM
                </label>
                <input
                  id="bpm-slider"
                  type="range"
                  min={40}
                  max={208}
                  value={bpm}
                  onChange={(e) => setBpm(Number(e.target.value))}
                  className="w-full accent-amber-600 cursor-pointer"
                />
                <div className="flex justify-between text-xs font-mono text-slate-600 mt-1">
                  <span>40 (Largo)</span>
                  <span>108 (Moderato)</span>
                  <span>208 (Presto)</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2" aria-label="Indikator ketukan metronom">
                  {[1, 2, 3, 4].map((beat) => (
                    <div
                      key={beat}
                      className={`w-10 h-10 rounded-lg border font-mono text-base font-bold flex items-center justify-center transition-colors ${
                        currentBeat === beat
                          ? beat === 1
                            ? 'bg-rose-600 border-rose-700 text-white'
                            : 'bg-blue-600 border-blue-700 text-white'
                          : 'bg-white border-amber-200 text-slate-600'
                      }`}
                    >
                      {beat}
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setMetronomeOn((prev) => !prev)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                    metronomeOn
                      ? 'bg-rose-600 text-white hover:bg-rose-700'
                      : 'bg-slate-900 text-white hover:bg-slate-800'
                  }`}
                >
                  {metronomeOn ? (
                    <>
                      <Square className="w-4 h-4" aria-hidden="true" />
                      <span>Hentikan Metronom</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" aria-hidden="true" />
                      <span>Nyalakan Metronom</span>
                    </>
                  )}
                </button>
              </div>
              <p className="text-xs text-slate-700">
                Karakter tempo saat ini: <strong>{tempoInfo.term}</strong> — {tempoInfo.meaning} ({tempoInfo.rangeLabel}).
              </p>
            </div>
          </div>

          {/* Harmoni Chord Pad */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-slate-900">
                4. Tombol Akor Pengiring (Harmoni)
              </h2>
              <span className="text-xs font-semibold text-slate-500">
                Biru: Mayor · Ungu: Minor
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {CHORDS_LIST.map((chord) => {
                const isMajor = chord.type === 'Mayor';
                return (
                  <button
                    key={chord.id}
                    type="button"
                    onClick={() => triggerChord(chord)}
                    className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                      isMajor
                        ? 'bg-blue-50/70 border-blue-200 hover:bg-blue-100'
                        : 'bg-violet-50/70 border-violet-200 hover:bg-violet-100'
                    }`}
                  >
                    <div className={`text-base font-bold ${isMajor ? 'text-blue-950' : 'text-violet-950'}`}>
                      {chord.name}
                    </div>
                    <div className="text-xs font-mono text-slate-600 mt-0.5">{chord.label}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
