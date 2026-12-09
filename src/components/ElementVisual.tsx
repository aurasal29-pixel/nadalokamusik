import type { ElementId } from '../types/music';

interface ElementVisualProps {
  elementId: ElementId;
  activeStep?: number;
}

export function ElementVisual({ elementId, activeStep = 0 }: ElementVisualProps) {
  if (elementId === 'irama') {
    const beats = [
      { label: '1', weight: 'Kuat (Aksen)', active: activeStep % 4 === 0, strong: true },
      { label: '2', weight: 'Ringan', active: activeStep % 4 === 1, strong: false },
      { label: '3', weight: 'Agak Kuat', active: activeStep % 4 === 2, strong: false },
      { label: '4', weight: 'Ringan', active: activeStep % 4 === 3, strong: false },
    ];
    return (
      <div className="bg-rose-50/60 border border-rose-200 rounded-xl p-5">
        <p className="text-sm font-semibold text-slate-800 mb-3">
          Pola Ketukan Birama 4/4 (Aksen pada hitungan ke-1)
        </p>
        <div className="grid grid-cols-4 gap-3">
          {beats.map((b) => (
            <div
              key={b.label}
              className={`rounded-xl border p-3 text-center transition-colors ${
                b.active
                  ? 'bg-rose-600 border-rose-700 text-white'
                  : b.strong
                  ? 'bg-amber-100 border-amber-300 text-slate-900'
                  : 'bg-white border-rose-200 text-slate-800'
              }`}
            >
              <div className="font-mono text-2xl font-bold tabular-nums">{b.label}</div>
              <div className="text-xs font-medium mt-1 opacity-90">{b.weight}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (elementId === 'melodi') {
    const notes = [
      { label: '1 (C)', y: 112 },
      { label: '2 (D)', y: 98 },
      { label: '3 (E)', y: 84 },
      { label: '4 (F)', y: 70 },
      { label: '5 (G)', y: 56 },
      { label: '6 (A)', y: 42 },
      { label: '7 (B)', y: 28 },
      { label: "1̇ (C')", y: 14 },
    ];
    return (
      <div className="bg-blue-50/60 border border-blue-200 rounded-xl p-5">
        <p className="text-sm font-semibold text-slate-800 mb-2">
          Kontur Melodi Tangga Nada Naik (Garis Paranada & Not Angka)
        </p>
        <svg viewBox="0 0 480 140" className="w-full h-36 bg-white rounded-lg border border-blue-200">
          {[28, 48, 68, 88, 108].map((y) => (
            <line key={y} x1="16" y1={y} x2="464" y2={y} stroke="#cbd5e1" strokeWidth="1.5" />
          ))}
          <polyline
            fill="none"
            stroke="#2563eb"
            strokeWidth="2.5"
            points={notes.map((n, i) => `${44 + i * 56},${n.y}`).join(' ')}
          />
          {notes.map((n, i) => {
            const cx = 44 + i * 56;
            const isHighlighted = activeStep === i + 1;
            return (
              <g key={n.label}>
                <circle
                  cx={cx}
                  cy={n.y}
                  r={isHighlighted ? 9 : 7}
                  fill={isHighlighted ? '#d97706' : '#2563eb'}
                />
                <text
                  x={cx}
                  y={132}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill="#0f172a"
                >
                  {n.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  if (elementId === 'harmoni') {
    return (
      <div className="bg-violet-50/60 border border-violet-200 rounded-xl p-5">
        <p className="text-sm font-semibold text-slate-800 mb-3">
          Perbedaan Struktur: Melodi (Horizontal) vs Harmoni Akor C (Vertikal)
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white border border-blue-200 rounded-lg p-3">
            <div className="text-xs font-bold text-blue-700 mb-2">Melodi (Berurutan / Waktu)</div>
            <div className="flex items-center justify-around py-3">
              {['C', '→', 'E', '→', 'G'].map((item, idx) => (
                <span
                  key={idx}
                  className={
                    item === '→'
                      ? 'text-slate-400 font-bold'
                      : 'w-9 h-9 rounded-lg bg-blue-600 text-white font-mono font-bold flex items-center justify-center'
                  }
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div className="bg-white border border-violet-200 rounded-lg p-3">
            <div className="text-xs font-bold text-violet-700 mb-2">Harmoni Akor C (Serentak)</div>
            <div className="flex flex-col items-center gap-1.5 py-1">
              {['G (5)', 'E (3)', 'C (1)'].map((n) => (
                <div
                  key={n}
                  className="w-28 py-1 rounded-md bg-violet-600 text-white font-mono text-xs font-bold text-center"
                >
                  {n}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (elementId === 'tempo') {
    const tiers = [
      { term: 'Largo', bpm: '40–59', style: 'bg-sky-100 border-sky-300 text-sky-950' },
      { term: 'Adagio', bpm: '60–75', style: 'bg-teal-100 border-teal-300 text-teal-950' },
      { term: 'Andante', bpm: '76–107', style: 'bg-emerald-100 border-emerald-300 text-emerald-950' },
      { term: 'Moderato', bpm: '108–119', style: 'bg-amber-100 border-amber-300 text-amber-950' },
      { term: 'Allegro', bpm: '120–155', style: 'bg-orange-100 border-orange-300 text-orange-950' },
      { term: 'Presto', bpm: '176–208', style: 'bg-rose-100 border-rose-300 text-rose-950' },
    ];
    return (
      <div className="bg-amber-50/60 border border-amber-200 rounded-xl p-5">
        <p className="text-sm font-semibold text-slate-800 mb-3">
          Spektrum Kecepatan Tempo (Ketukan Per Menit / BPM)
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {tiers.map((t) => (
            <div
              key={t.term}
              className={`rounded-lg border p-2.5 text-center ${t.style}`}
            >
              <div className="text-sm font-bold">{t.term}</div>
              <div className="text-xs font-mono opacity-85 tabular-nums mt-0.5">{t.bpm}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (elementId === 'dinamika') {
    const bars = [
      { sym: 'pp', pct: 20, color: 'bg-sky-400' },
      { sym: 'p', pct: 35, color: 'bg-teal-500' },
      { sym: 'mp', pct: 50, color: 'bg-emerald-500' },
      { sym: 'mf', pct: 68, color: 'bg-amber-500' },
      { sym: 'f', pct: 84, color: 'bg-orange-500' },
      { sym: 'ff', pct: 100, color: 'bg-rose-600' },
    ];
    return (
      <div className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-5">
        <p className="text-sm font-semibold text-slate-800 mb-3">
          Tangga Intensitas Volume Dinamika (Crescendo: pp → ff)
        </p>
        <div className="grid grid-cols-6 gap-2 items-end h-28 bg-white border border-emerald-200 rounded-lg p-3">
          {bars.map((b) => (
            <div key={b.sym} className="flex flex-col items-center justify-end h-full">
              <div
                className={`w-full max-w-[40px] rounded-t-md transition-all ${b.color}`}
                style={{ height: `${b.pct}%` }}
              />
              <span className="font-mono text-xs font-bold text-slate-900 mt-1.5">{b.sym}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // timbre
  return (
    <div className="bg-sky-50/60 border border-sky-200 rounded-xl p-5">
      <p className="text-sm font-semibold text-slate-800 mb-3">
        Perbandingan Bentuk Gelombang (Warna Bunyi pada Nada Sama)
      </p>
      <div className="grid grid-cols-3 gap-3">
        {[
          { name: 'Piano', path: 'M 0 25 Q 15 5, 30 25 T 60 25 T 90 25', color: '#2563eb', border: 'border-blue-200' },
          { name: 'Gitar', path: 'M 0 25 L 15 8 L 30 38 L 45 10 L 60 36 L 75 16 L 90 25', color: '#d97706', border: 'border-amber-200' },
          { name: 'Pianika', path: 'M 0 25 L 10 10 L 25 10 L 35 40 L 55 40 L 65 10 L 85 10 L 90 25', color: '#059669', border: 'border-emerald-200' },
        ].map((wave) => (
          <div key={wave.name} className={`bg-white border ${wave.border} rounded-lg p-3 text-center`}>
            <svg viewBox="0 0 90 50" className="w-full h-12">
              <path d={wave.path} fill="none" stroke={wave.color} strokeWidth="2.5" />
            </svg>
            <div className="text-xs font-bold text-slate-800 mt-1">{wave.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
