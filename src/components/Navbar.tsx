import { useState } from 'react';
import { HelpCircle, Menu, X } from 'lucide-react';
import type { ModuleId } from '../types/music';

interface NavbarProps {
  activeModule: ModuleId;
  onNavigate: (moduleId: ModuleId) => void;
  onOpenGuide: () => void;
}

const NAV_ITEMS: Array<{ id: ModuleId; label: string; activeText: string; activeBar: string }> = [
  { id: 'dashboard', label: 'Beranda', activeText: 'text-blue-700', activeBar: 'bg-blue-600' },
  { id: 'tutorial', label: 'Tutorial', activeText: 'text-blue-700', activeBar: 'bg-blue-600' },
  { id: 'simulasi', label: 'Simulasi', activeText: 'text-violet-700', activeBar: 'bg-violet-600' },
  { id: 'game', label: 'Game', activeText: 'text-amber-700', activeBar: 'bg-amber-500' },
  { id: 'latihan', label: 'Latihan', activeText: 'text-emerald-700', activeBar: 'bg-emerald-600' },
];

export function Navbar({ activeModule, onNavigate, onOpenGuide }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelect = (id: ModuleId) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark (single line, no descriptor tags) */}
        <button
          type="button"
          onClick={() => handleSelect('dashboard')}
          className="text-xl font-extrabold tracking-tight text-slate-900 hover:opacity-85 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
        >
          Nada<span className="text-blue-600">Loka</span>
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeModule === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-base font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? item.activeText
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-[17px] h-0.5 ${item.activeBar}`}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenGuide}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <HelpCircle className="w-4 h-4" aria-hidden="true" />
            <span>Panduan</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navigasi mobile"
          className="md:hidden border-t border-slate-200 bg-white px-4 py-3 grid grid-cols-2 gap-2"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeModule === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`px-3 py-2.5 rounded-lg text-left text-base font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-blue-50 text-blue-800 border border-blue-200'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
