import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export type ActiveSection = 'book' | 'opening' | 'rooms' | 'letters' | 'finale';

interface TopNavProps {
  activeSection: ActiveSection;
  onNavigate: (section: ActiveSection) => void;
  onOpenCurator: () => void;
}

export function TopNav({ activeSection, onNavigate, onOpenCurator }: TopNavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: Array<{ id: ActiveSection; label: string }> = [
    { id: 'book', label: '100 Slides' },
    { id: 'opening', label: 'Opening' },
    { id: 'rooms', label: 'Special Rooms' },
    { id: 'letters', label: 'Future Letters' },
    { id: 'finale', label: 'Finale' },
  ];

  const handleSelect = (id: ActiveSection) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070908]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('book')}
          className="whitespace-nowrap shrink-0 font-serif text-xl font-semibold tracking-tight text-[#F4F1EA] transition-colors hover:text-emerald-400 focus-visible:outline-2 focus-visible:outline-emerald-400 sm:text-2xl"
        >
          Our Little Universe
        </button>

        {/* Zone 2: 4 concise single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`whitespace-nowrap shrink-0 border-b-2 py-1 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-emerald-400 ${
                  isActive
                    ? 'border-emerald-400 text-[#F4F1EA]'
                    : 'border-transparent text-[#9CA6A0] hover:border-white/20 hover:text-[#F4F1EA]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCurator}
            className="hidden whitespace-nowrap shrink-0 rounded-lg border border-emerald-500/40 bg-emerald-950/60 px-4 py-2 text-xs font-medium text-[#F4F1EA] transition-colors hover:border-emerald-400 hover:bg-emerald-900/70 focus-visible:outline-2 focus-visible:outline-emerald-400 sm:inline-flex"
          >
            Curator Studio
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-[#F4F1EA] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Compact mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-white/10 bg-[#111513] px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 text-left text-sm font-medium ${
                  activeSection === item.id
                    ? 'bg-emerald-950/70 text-emerald-300'
                    : 'text-[#D6DCD7] hover:bg-white/5'
                }`}
              >
                <span>{item.label}</span>
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCurator();
              }}
              className="mt-2 min-h-[44px] rounded-lg border border-emerald-500/40 bg-emerald-950/60 px-3 text-left text-sm font-medium text-[#F4F1EA]"
            >
              Curator Studio
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
