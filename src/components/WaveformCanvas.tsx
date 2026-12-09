import { useEffect, useRef } from 'react';
import { soundEngine } from '../audio/soundEngine';

interface WaveformCanvasProps {
  activeLabel?: string;
  height?: number;
}

export function WaveformCanvas({ activeLabel, height = 110 }: WaveformCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;

    const draw = () => {
      const width = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, width, h);

      // Subtle reference grid
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, h / 2);
      ctx.lineTo(width, h / 2);
      ctx.stroke();

      const analyser = soundEngine.getAnalyser();
      if (analyser) {
        const bufferLength = analyser.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);
        analyser.getByteTimeDomainData(dataArray);

        let maxDeviation = 0;
        for (let i = 0; i < bufferLength; i++) {
          const dev = Math.abs(dataArray[i] - 128);
          if (dev > maxDeviation) maxDeviation = dev;
        }

        ctx.lineWidth = 2.75;
        if (maxDeviation > 2) {
          const grad = ctx.createLinearGradient(0, 0, width, 0);
          grad.addColorStop(0, '#2563eb');
          grad.addColorStop(0.5, '#7c3aed');
          grad.addColorStop(1, '#d97706');
          ctx.strokeStyle = grad;
        } else {
          ctx.strokeStyle = '#94a3b8';
        }
        ctx.beginPath();

        const sliceWidth = width / bufferLength;
        let x = 0;
        for (let i = 0; i < bufferLength; i++) {
          const v = dataArray[i] / 128.0;
          const y = (v * h) / 2;
          if (i === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
          x += sliceWidth;
        }
        ctx.lineTo(width, h / 2);
        ctx.stroke();
      } else {
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#94a3b8';
        ctx.beginPath();
        ctx.moveTo(0, h / 2);
        ctx.lineTo(width, h / 2);
        ctx.stroke();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
      <div className="flex items-center justify-between text-xs font-semibold text-slate-600 mb-2">
        <span>Visualisasi Gelombang Bunyi (Real-time)</span>
        <span className="font-mono text-blue-700">{activeLabel || 'Siap menerima bunyi'}</span>
      </div>
      <canvas
        ref={canvasRef}
        data-testid="waveform-canvas"
        width={640}
        height={height}
        className="w-full h-24 rounded-lg bg-white border border-slate-200"
      />
    </div>
  );
}
