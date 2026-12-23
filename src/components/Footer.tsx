import { BRANDS, BRAND_LOGO, COMPANY_INFO } from '../data/catalog';
import type { AppView, BrandName } from '../types';

interface FooterProps {
  onNavigate: (view: AppView) => void;
  onSelectBrand: (brand: BrandName) => void;
}

export function Footer({ onNavigate, onSelectBrand }: FooterProps) {
  return (
    <footer className="bg-[#0F1218] text-[#CBD5E1]">
      <div className="mx-auto max-w-[1240px] px-5 py-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              aria-label={`${COMPANY_INFO.name} — Home`}
              className="inline-flex rounded-md bg-white px-3.5 py-2 transition-opacity hover:opacity-90"
            >
              <img
                src={BRAND_LOGO}
                alt={COMPANY_INFO.name}
                className="h-9 w-auto object-contain"
              />
            </button>
            <p className="mt-4 max-w-[40ch] text-sm leading-relaxed text-[#94A3B8]">
              Authorised dealer supplying projectors, displays and monitors, TVs and
              screens, interactive panels, audio and conferencing speakers, printers, and
              copiers.
            </p>
            <p className="mt-3 max-w-[40ch] text-xs font-medium text-[#CBD5E1]">
  {COMPANY_INFO.tagline}.
</p>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold text-white">Navigation</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="text-[#94A3B8] transition-colors hover:text-white"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('catalog')}
                  className="text-[#94A3B8] transition-colors hover:text-white"
                >
                  Catalog
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('brands')}
                  className="text-[#94A3B8] transition-colors hover:text-white"
                >
                  Brands
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="text-[#94A3B8] transition-colors hover:text-white"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold text-white">Brands</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {BRANDS.map((brand) => (
                <li key={brand}>
                  <button
                    type="button"
                    onClick={() => onSelectBrand(brand)}
                    className="text-[#94A3B8] transition-colors hover:text-white"
                  >
                    {brand}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold text-white">Sales Desk</h3>
            <div className="mt-3 space-y-2 text-sm text-[#94A3B8]">
              <p className="font-mono tabular-nums">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="transition-colors hover:text-white"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </p>
              <p className="break-all">
                <a
                  href={COMPANY_INFO.emailHref}
                  className="transition-colors hover:text-white"
                >
                  {COMPANY_INFO.email}
                </a>
              </p>
              <p className="leading-relaxed">
  {COMPANY_INFO.addressLine1}
  <br />
  {COMPANY_INFO.addressLine2}
</p>
              <p>{COMPANY_INFO.hours}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#94A3B8] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.</p>
          <p>Enquiry-only catalog. Prices listed exclude applicable taxes.</p>
        </div>
      </div>
    </footer>
  );
}
