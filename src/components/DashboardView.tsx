import { BookOpen, Piano, Gamepad2, ClipboardCheck, ArrowRight, CheckCircle2, Target } from 'lucide-react';
import type { ModuleId, StudentProgress } from '../types/music';
import { calculateTutorialProgressPercent, ELEMENT_LABELS, ALL_ELEMENTS } from '../utils/musicLogic';
import { ELEMENT_THEMES } from '../utils/elementTheme';

interface DashboardViewProps {
  progress: StudentProgress;
  onNavigate: (moduleId: ModuleId) => void;
  onJumpToTutorial: (index: number) => void;
}

export function DashboardView({
  progress,
  onNavigate,
  onJumpToTutorial,
}: DashboardViewProps) {
  const tutorialPercent = calculateTutorialProgressPercent(progress.completedTutorials, 6);

  const modules: Array<{
    id: ModuleId;
    order: string;
    title: string;
    format: string;
    desc: string;
    cta: string;
    stat: string;
    icon: typeof BookOpen;
    iconWrap: string;
    cardAccent: string;
    btnClass: string;
  }> = [
    {
      id: 'tutorial',
      order: '01',
      title: 'Tutorial Konsep',
      format: 'Visual & Auditori',
      desc: 'Pahami 6 unsur musik, tangga nada, interval, dan perbedaan melodi–irama–harmoni disertai contoh bunyi langsung.',
      cta: 'Mulai Tutorial',
      stat: `${tutorialPercent}% materi dibaca`,
      icon: BookOpen,
      iconWrap: 'bg-blue-600 text-white',
      cardAccent: 'bg-gradient-to-br from-blue-50/70 via-white to-white border-blue-200',
      btnClass: 'bg-blue-600 hover:bg-blue-700 text-white',
    },
    {
      id: 'simulasi',
      order: '02',
      title: 'Simulasi Alat Musik',
      format: 'Laboratorium Bunyi',
      desc: 'Mainkan piano/pianika virtual dengan not angka & huruf, atur tempo BPM, dinamika, timbre instrumen, akor, dan metronom.',
      cta: 'Buka Laboratorium',
      stat: '4 timbre · 18 tuts',
      icon: Piano,
      iconWrap: 'bg-violet-600 text-white',
      cardAccent: 'bg-gradient-to-br from-violet-50/70 via-white to-white border-violet-200',
      btnClass: 'bg-violet-600 hover:bg-violet-700 text-white',
    },
    {
      id: 'game',
      order: '03',
      title: 'Game Edukasi',
      format: 'Tebak Bunyi & Pasangan',
      desc: 'Uji kepekaan telinga dan ketepatan konsep lewat tantangan berwaktu, 3 nyawa, dan papan peringkat kelas.',
      cta: 'Mainkan Game',
      stat: `Skor terbaik: ${progress.bestGameScore}`,
      icon: Gamepad2,
      iconWrap: 'bg-amber-500 text-white',
      cardAccent: 'bg-gradient-to-br from-amber-50/80 via-white to-white border-amber-200',
      btnClass: 'bg-amber-600 hover:bg-amber-700 text-white',
    },
    {
      id: 'latihan',
      order: '04',
      title: 'Drill & Practice',
      format: '18 Soal Terarah',
      desc: 'Latihan soal bertahap dengan pembahasan edukatif langsung di setiap jawaban dan rekap penguasaan per unsur.',
      cta: 'Kerjakan Latihan',
      stat:
        progress.lastDrillScore !== null
          ? `Nilai terakhir: ${Math.round((progress.lastDrillScore / progress.lastDrillTotal) * 100)}%`
          : 'Belum dikerjakan',
      icon: ClipboardCheck,
      iconWrap: 'bg-emerald-600 text-white',
      cardAccent: 'bg-gradient-to-br from-emerald-50/70 via-white to-white border-emerald-200',
      btnClass: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    },
  ];

  const objectiveThemes = [
    {
      card: 'bg-rose-50/70 border-rose-200',
      label: 'text-rose-700',
    },
    {
      card: 'bg-blue-50/70 border-blue-200',
      label: 'text-blue-700',
    },
    {
      card: 'bg-emerald-50/70 border-emerald-200',
      label: 'text-emerald-700',
    },
  ];

  return (
    <div className="space-y-10">
      {/* Hero Banner with warm joyful academic palette & crisp contrast */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-amber-50/80 border border-slate-200 rounded-2xl p-6 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="text-sm font-bold text-violet-700 tracking-wide">
              Seni Budaya (Seni Musik) · Kelas X SMA
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-slate-900 leading-tight">
              Kuasai Enam Unsur Musik Sebelum Praktik Ansambel
            </h1>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl">
              Media pembelajaran interaktif berbasis Web Audio API untuk memahami Irama, Melodi,
              Harmoni, Tempo, Dinamika, dan Timbre secara langsung—ringan, bebas kuota media, dan
              siap tampil di proyektor kelas maupun ponsel siswa.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('tutorial')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 text-white text-base font-bold hover:bg-blue-700 transition-colors cursor-pointer"
              >
                <span>Mulai dari Tutorial</span>
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('simulasi')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-violet-300 bg-white text-violet-800 text-base font-bold hover:bg-violet-50 transition-colors cursor-pointer"
              >
                <span>Coba Piano Virtual</span>
              </button>
            </div>
          </div>

          {/* Learning Progress & Color-Coded 6 Elements */}
          <div className="lg:col-span-5 bg-white/95 border border-slate-200 rounded-xl p-6 space-y-5 shadow-xs">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">Progres Belajar Perangkat Ini</h2>
              <span className="font-mono text-lg font-bold text-blue-700 tabular-nums">
                {tutorialPercent}%
              </span>
            </div>

            <div>
              <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-rose-500 via-blue-600 to-emerald-500 transition-all duration-300"
                  style={{ width: `${tutorialPercent}%` }}
                />
              </div>
              <p className="text-sm text-slate-600 mt-2">
                {progress.completedTutorials.length} dari 6 materi unsur musik telah dipelajari.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              {ALL_ELEMENTS.map((elId, idx) => {
                const done = progress.completedTutorials.includes(elId);
                const theme = ELEMENT_THEMES[elId];
                return (
                  <button
                    key={elId}
                    type="button"
                    onClick={() => onJumpToTutorial(idx)}
                    className={`flex items-center justify-between px-3 py-2 rounded-lg border text-left text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                      done
                        ? `${theme.softBg} ${theme.softBorder} ${theme.textAccent}`
                        : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-white'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className={`w-2 h-2 rounded-sm shrink-0 ${theme.solidBg}`}
                      />
                      <span>{ELEMENT_LABELS[elId]}</span>
                    </span>
                    {done && (
                      <CheckCircle2 className={`w-4 h-4 shrink-0 ml-1 ${theme.textAccent}`} aria-label="Selesai" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Tujuan Pembelajaran Section */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0">
            <Target className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Tujuan Pembelajaran
            </h2>
            <p className="text-sm text-slate-600">
              Jembatan pemahaman teori sebelum praktik memainkan alat musik secara kelompok
            </p>
          </div>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-4">
          <li className={`${objectiveThemes[0].card} border rounded-xl p-5 space-y-2`}>
            <div className={`font-mono text-sm font-bold ${objectiveThemes[0].label}`}>
              01. Mengidentifikasi Unsur
            </div>
            <p className="text-base text-slate-800 leading-relaxed">
              Mengenali fungsi dan karakter bunyi enam unsur musik: Irama, Melodi, Harmoni, Tempo,
              Dinamika, dan Timbre secara visual maupun auditori.
            </p>
          </li>
          <li className={`${objectiveThemes[1].card} border rounded-xl p-5 space-y-2`}>
            <div className={`font-mono text-sm font-bold ${objectiveThemes[1].label}`}>
              02. Membedakan Konsep
            </div>
            <p className="text-base text-slate-800 leading-relaxed">
              Meluruskan konsep yang sering tertukar, seperti rangkaian nada berurutan (melodi),
              paduan nada serentak (harmoni), pola ketukan (irama), dan laju ketukan (tempo).
            </p>
          </li>
          <li className={`${objectiveThemes[2].card} border rounded-xl p-5 space-y-2`}>
            <div className={`font-mono text-sm font-bold ${objectiveThemes[2].label}`}>
              03. Eksplorasi Virtual
            </div>
            <p className="text-base text-slate-800 leading-relaxed">
              Mencoba susunan tangga nada, interval, akor, tempo BPM, dan warna suara instrumen
              secara interaktif agar siap saat praktik fisik di kelas.
            </p>
          </li>
        </ol>
      </section>

      {/* 4 Format Utama MPI */}
      <section className="space-y-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Empat Modul Pembelajaran Interaktif</h2>
          <p className="text-base text-slate-600">
            Pilih modul sesuai urutan belajar atau lompat langsung ke bagian yang ingin dieksplorasi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {modules.map((mod) => {
            const Icon = mod.icon;
            return (
              <div
                key={mod.id}
                className={`${mod.cardAccent} border rounded-2xl p-6 flex flex-col justify-between gap-5`}
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-3.5">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${mod.iconWrap}`}>
                      <Icon className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-600">
                        Modul {mod.order} · {mod.format}
                      </div>
                      <h3 className="text-xl font-bold text-slate-900">{mod.title}</h3>
                    </div>
                  </div>
                  <p className="text-base text-slate-700 leading-relaxed">{mod.desc}</p>
                </div>

                <div className="pt-4 border-t border-slate-200/70 flex items-center justify-between gap-4">
                  <span className="text-sm font-mono font-semibold text-slate-700 tabular-nums">
                    {mod.stat}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate(mod.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${mod.btnClass}`}
                  >
                    <span>{mod.cta}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
