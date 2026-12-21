import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_LOGO, COMPANY_INFO } from '../data/catalog';
import type { AppView } from '../types';

interface HeaderProps {
  activeView: AppView;
  enquiryCount: number;
  onNavigate: (view: AppView) => void;
  onOpenEnquiry: () => void;
}

const NAV_ITEMS: { id: AppView; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'catalog', label: 'Catalog' },
  { id: 'brands', label: 'Brands' },
  { id: 'contact', label: 'Contact' },
];

export function Header({
  activeView,
  enquiryCount,
  onNavigate,
  onOpenEnquiry,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (view: AppView) => {
    setMobileOpen(false);
    onNavigate(view);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E7EB] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Official Insat Equipment logo */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          aria-label={`${COMPANY_INFO.name} — Home`}
          className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0071C1]"
        >
          <img
            src={BRAND_LOGO}
            alt={COMPANY_INFO.name}
            className="h-9 w-auto object-contain mix-blend-multiply sm:h-10"
          />
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#4B5260]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0071C1] ${
                  isActive
                    ? 'text-[#111318]'
                    : 'text-[#4B5260] hover:text-[#111318]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[2px] h-[2px] bg-[#0071C1]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenEnquiry}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#0071C1] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#005A98] whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071C1]"
          >
            {enquiryCount > 0 ? `Enquiry List (${enquiryCount})` : 'Enquiry List'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E5E7EB] text-[#111318] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E5E7EB] bg-white px-5 pb-5 pt-3 md:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`flex h-11 items-center px-3 text-left text-sm font-medium rounded-md transition-colors ${
                    isActive
                      ? 'bg-[#F3F4F6] text-[#0071C1]'
                      : 'text-[#4B5260] hover:bg-[#F7F8FA] hover:text-[#111318]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenEnquiry();
              }}
              className="mt-2 flex h-11 items-center justify-center rounded-md bg-[#0071C1] px-4 text-sm font-semibold text-white hover:bg-[#005A98] tabular-nums"
            >
              {enquiryCount > 0 ? `Enquiry List (${enquiryCount})` : 'Enquiry List'}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
