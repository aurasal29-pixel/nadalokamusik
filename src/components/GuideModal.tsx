import { useState } from 'react';
import { Volume2, Keyboard, Monitor, RotateCcw, X } from 'lucide-react';

interface GuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  onResetProgress: () => void;
}

export function GuideModal({ isOpen, onClose, onResetProgress }: GuideModalProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-modal-title"
    >
      <div className="bg-white border border-slate-200 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <h2 id="guide-modal-title" className="text-xl font-bold text-slate-900">
            Panduan Penggunaan Aplikasi
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panduan"
            className="w-10 h-10 rounded-lg inline-flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6 text-slate-700 text-base leading-relaxed">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
              <Volume2 className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 mb-1">1. Audio Sintetis Hemat Kuota</h3>
              <p>
                Seluruh bunyi instrumen, akor, dan metronom dihasilkan langsung oleh browser menggunakan
                Web Audio API tanpa mengunduh file MP3/video. Pastikan volume perangkat atau speaker
                proyektor kelas tidak dalam kondisi bisu (mute).
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
              <Keyboard className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 mb-1">2. Cara Memainkan Alat Musik Virtual</h3>
              <p>
                Di modul <strong>Simulasi</strong>, tekan tuts piano langsung dengan sentuhan layar HP,
                klik mouse, atau tombol keyboard komputer (baris tengah <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded">A S D F G H J K L</code> untuk nada putih dan <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded">W E T Y U O P</code> untuk nada kres #).
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
              <Monitor className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 mb-1">3. Alur Belajar & Penyimpanan Progres</h3>
              <p>
                Disarankan mengikuti urutan <strong>Tutorial → Simulasi → Game → Latihan</strong>, namun
                kamu tetap bebas memilih modul kapan saja. Progres baca, skor game, dan rincian penguasaan
                materi tersimpan otomatis di perangkat ini (Local Storage).
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-red-700 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Reset Progres Perangkat</span>
              </button>
            ) : (
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-red-700">Yakin hapus progres?</span>
                <button
                  type="button"
                  onClick={() => {
                    onResetProgress();
                    setConfirmReset(false);
                    onClose();
                  }}
                  className="px-3 py-1.5 rounded-lg bg-red-600 text-white text-sm font-semibold hover:bg-red-700 cursor-pointer"
                >
                  Ya, Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50 cursor-pointer"
                >
                  Batal
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 cursor-pointer"
            >
              Mengerti & Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
