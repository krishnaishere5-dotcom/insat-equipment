import { ArrowRight } from 'lucide-react';
import { BRAND_PARTNERS, PRODUCTS } from '../data/catalog';
import type { BrandName } from '../types';

interface BrandsViewProps {
  onSelectBrand: (brand: BrandName) => void;
}

export function BrandsView({ onSelectBrand }: BrandsViewProps) {
  return (
    <section className="animate-panel-in bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="max-w-2xl border-b border-[#E5E7EB] pb-8">
          <h1 className="font-display text-3xl font-bold tracking-[-0.025em] text-[#111318] sm:text-4xl">
            Authorised Brand Partners
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-[#4B5260]">
            Every unit supplied by Insat Equipment ships sealed from authorised distribution
            channels with valid manufacturer serial numbers, tax invoices, and official
            commercial warranty coverage.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {BRAND_PARTNERS.map((partner) => {
            const count = PRODUCTS.filter((p) => p.brand === partner.name).length;
            return (
              <article
                key={partner.name}
                className="flex h-full flex-col justify-between rounded-lg border border-[#E5E7EB] bg-white p-6 transition-colors hover:border-[#9CA3AF]"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#111318]">
                      {partner.name}
                    </h2>
                    <span className="font-mono text-xs text-[#6B7280] tabular-nums shrink-0">
                      {count} {count === 1 ? 'model' : 'models'}
                    </span>
                  </div>

                  <p className="mt-1 text-xs font-medium text-[#0071C1]">
                    {partner.dealerTier}
                  </p>

                  <p className="mt-4 text-sm font-medium text-[#111318]">
                    {partner.specialty}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5260]">
                    {partner.description}
                  </p>

                  <div className="mt-5 border-t border-[#E5E7EB] pt-4 text-xs text-[#6B7280]">
                    <p>
                      <span className="font-medium text-[#111318]">Categories: </span>
                      {partner.categories.join(' · ')}
                    </p>
                    <p className="mt-1.5 leading-relaxed">{partner.warrantyNote}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectBrand(partner.name)}
                  className="mt-6 inline-flex h-10 w-full items-center justify-center gap-2 rounded-md border border-[#D1D5DB] bg-white px-4 text-xs font-semibold text-[#111318] transition-colors hover:border-[#0071C1] hover:bg-[#F0F7FD] hover:text-[#0071C1]"
                >
                  View {partner.name} Products
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
