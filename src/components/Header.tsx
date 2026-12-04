import React, { useState } from 'react';
import { Menu, Moon, Search, Sun, User, X } from 'lucide-react';
import { TempUnit, ThemeMode } from '../types/weather';

interface HeaderProps {
  tempUnit: TempUnit;
  theme: ThemeMode;
  onToggleTempUnit: (unit: TempUnit) => void;
  onToggleTheme: () => void;
  onFocusSearch: () => void;
  onOpenSettings: () => void;
}

const NAV_ITEMS = [
  { href: '#bosh-sahifa', label: 'Bosh sahifa' },
  { href: '#ob-havo', label: 'Ob-havo' },
  { href: '#dunyo-shaharlari', label: 'Dunyo shaharlari' },
  { href: '#xarita', label: 'Xarita' },
  { href: '#haftalik-prognoz', label: '7 kunlik prognoz' },
  { href: '#biz-haqimizda', label: 'Biz haqimizda' },
];

export const Header: React.FC<HeaderProps> = ({
  tempUnit,
  theme,
  onToggleTempUnit,
  onToggleTheme,
  onFocusSearch,
  onOpenSettings,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E8EAED] bg-white/95 backdrop-blur-md transition-colors dark:border-[#2A313D] dark:bg-[#15191F]/95">
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#bosh-sahifa"
          className="font-display flex shrink-0 items-center gap-2.5 text-lg font-bold tracking-tight text-[#17191C] whitespace-nowrap dark:text-[#F3F5F8]"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <circle cx="10" cy="10" r="4.5" fill="#6B9FD6" />
            <path
              d="M7.5 18.5H17C19.2 18.5 21 16.7 21 14.5C21 12.4 19.4 10.7 17.4 10.5C16.6 8.2 14.4 6.5 11.8 6.5C8.8 6.5 6.3 8.9 6.1 11.9C4.4 12.2 3 13.7 3 15.5C3 17.2 4.4 18.5 6.2 18.5H7.5Z"
              fill="currentColor"
              fillOpacity="0.16"
              stroke="currentColor"
              strokeWidth="1.6"
            />
          </svg>
          <span>SKYCAST</span>
        </a>

        {/* Zone 2: Single-line Navigation */}
        <nav
          aria-label="Asosiy navigatsiya"
          className="hidden items-center gap-5 lg:flex xl:gap-6"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-[#858B94] transition-colors hover:text-[#17191C] hover:underline hover:underline-offset-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B9FD6] rounded-sm dark:text-[#8E96A2] dark:hover:text-[#F3F5F8]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Functional Controls */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onFocusSearch}
            aria-label="Shahar qidirish"
            title="Shahar qidirish"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8EAED] bg-[#F5F6F7] text-[#17191C] transition-colors hover:border-[#6B9FD6] hover:bg-[#EAF2FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B9FD6] dark:border-[#2A313D] dark:bg-[#1C2129] dark:text-[#F3F5F8] dark:hover:border-[#6B9FD6] dark:hover:bg-[#232933]"
          >
            <Search className="h-4 w-4" />
          </button>

          <div
            role="group"
            aria-label="Harorat o‘lchov birligi"
            className="flex h-10 items-center rounded-xl border border-[#E8EAED] bg-[#F5F6F7] p-1 dark:border-[#2A313D] dark:bg-[#1C2129]"
          >
            <button
              type="button"
              onClick={() => onToggleTempUnit('C')}
              aria-pressed={tempUnit === 'C'}
              className={`h-8 rounded-lg px-2.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                tempUnit === 'C'
                  ? 'bg-white text-[#17191C] shadow-xs dark:bg-[#2A313D] dark:text-[#F3F5F8]'
                  : 'text-[#858B94] hover:text-[#17191C] dark:text-[#8E96A2] dark:hover:text-[#F3F5F8]'
              }`}
            >
              °C
            </button>
            <button
              type="button"
              onClick={() => onToggleTempUnit('F')}
              aria-pressed={tempUnit === 'F'}
              className={`h-8 rounded-lg px-2.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                tempUnit === 'F'
                  ? 'bg-white text-[#17191C] shadow-xs dark:bg-[#2A313D] dark:text-[#F3F5F8]'
                  : 'text-[#858B94] hover:text-[#17191C] dark:text-[#8E96A2] dark:hover:text-[#F3F5F8]'
              }`}
            >
              °F
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Yorug‘ rejimga o‘tish' : 'Tungi rejimga o‘tish'}
            title={theme === 'dark' ? 'Yorug‘ rejim' : 'Tungi rejim'}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8EAED] bg-[#F5F6F7] text-[#17191C] transition-colors hover:border-[#6B9FD6] hover:bg-[#EAF2FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B9FD6] dark:border-[#2A313D] dark:bg-[#1C2129] dark:text-[#F3F5F8] dark:hover:border-[#6B9FD6] dark:hover:bg-[#232933]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4 text-[#FBBF24]" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onOpenSettings}
            aria-label="Profil va sozlamalar"
            title="Profil va sozlamalar"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8EAED] bg-[#F5F6F7] text-[#17191C] transition-colors hover:border-[#6B9FD6] hover:bg-[#EAF2FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B9FD6] dark:border-[#2A313D] dark:bg-[#1C2129] dark:text-[#F3F5F8] dark:hover:border-[#6B9FD6] dark:hover:bg-[#232933]"
          >
            <User className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Mobil menyu"
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8EAED] bg-[#F5F6F7] text-[#17191C] lg:hidden dark:border-[#2A313D] dark:bg-[#1C2129] dark:text-[#F3F5F8]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobil navigatsiya"
          className="border-t border-[#E8EAED] bg-white px-4 py-4 lg:hidden dark:border-[#2A313D] dark:bg-[#15191F]"
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="flex min-h-[44px] items-center rounded-xl border border-[#E8EAED] bg-[#F5F6F7] px-3.5 text-sm font-medium text-[#17191C] transition-colors hover:border-[#6B9FD6] dark:border-[#2A313D] dark:bg-[#1C2129] dark:text-[#F3F5F8]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
