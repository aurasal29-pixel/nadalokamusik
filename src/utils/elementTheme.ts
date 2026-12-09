import type { ElementId } from '../types/music';

export interface ElementTheme {
  solidBg: string;
  solidHover: string;
  softBg: string;
  softBorder: string;
  textAccent: string;
  barBg: string;
  strokeHex: string;
  accentHex: string;
}

export const ELEMENT_THEMES: Record<ElementId, ElementTheme> = {
  irama: {
    solidBg: 'bg-rose-600',
    solidHover: 'hover:bg-rose-700',
    softBg: 'bg-rose-50',
    softBorder: 'border-rose-200',
    textAccent: 'text-rose-700',
    barBg: 'bg-rose-600',
    strokeHex: '#e11d48',
    accentHex: '#ffe4e6',
  },
  melodi: {
    solidBg: 'bg-blue-600',
    solidHover: 'hover:bg-blue-700',
    softBg: 'bg-blue-50',
    softBorder: 'border-blue-200',
    textAccent: 'text-blue-700',
    barBg: 'bg-blue-600',
    strokeHex: '#2563eb',
    accentHex: '#dbeafe',
  },
  harmoni: {
    solidBg: 'bg-violet-600',
    solidHover: 'hover:bg-violet-700',
    softBg: 'bg-violet-50',
    softBorder: 'border-violet-200',
    textAccent: 'text-violet-700',
    barBg: 'bg-violet-600',
    strokeHex: '#7c3aed',
    accentHex: '#ede9fe',
  },
  tempo: {
    solidBg: 'bg-amber-600',
    solidHover: 'hover:bg-amber-700',
    softBg: 'bg-amber-50',
    softBorder: 'border-amber-200',
    textAccent: 'text-amber-700',
    barBg: 'bg-amber-500',
    strokeHex: '#d97706',
    accentHex: '#fef3c7',
  },
  dinamika: {
    solidBg: 'bg-emerald-600',
    solidHover: 'hover:bg-emerald-700',
    softBg: 'bg-emerald-50',
    softBorder: 'border-emerald-200',
    textAccent: 'text-emerald-700',
    barBg: 'bg-emerald-600',
    strokeHex: '#059669',
    accentHex: '#d1fae5',
  },
  timbre: {
    solidBg: 'bg-sky-600',
    solidHover: 'hover:bg-sky-700',
    softBg: 'bg-sky-50',
    softBorder: 'border-sky-200',
    textAccent: 'text-sky-700',
    barBg: 'bg-sky-600',
    strokeHex: '#0284c7',
    accentHex: '#e0f2fe',
  },
};
