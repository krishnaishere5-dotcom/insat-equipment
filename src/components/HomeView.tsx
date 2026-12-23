import { useState } from 'react';
import { ArrowRight, Building2 } from 'lucide-react';
import { BRANDS, CATEGORIES, COMPANY_INFO, HERO_IMAGE, PRODUCTS } from '../data/catalog';
import type { AppView, BrandName, Product } from '../types';
import { ProductCard } from './ProductCard';

interface HomeViewProps {
  enquiryIds: Set<string>;
  onNavigate: (view: AppView) => void;
  onSelectBrand: (brand: BrandName) => void;
  onSelectProduct: (product: Product) => void;
  onToggleEnquiry: (productId: string) => void;
}

const PROCESS_STEPS = [
  {
    number: '01.',
    title: 'Select Equipment',
    body: 'Browse projectors, displays and monitors, TVs and screens, interactive panels, audio and conferencing speakers, printers, and copiers. Add any models to your enquiry list.',
  },
  {
    number: '02.',
    title: 'Request a Quotation',
    body: 'Submit your project quantities through our Contact Us page. No online card payment is collected — our sales desk prepares a formal GST quotation.',
  },
  {
    number: '03.',
    title: 'Authorised Fulfilment',
    body: 'Receive genuine sealed hardware backed by official manufacturer warranties, invoice documentation, and reliable dealer support.',
  },
];

export function HomeView({
  enquiryIds,
  onNavigate,
  onSelectBrand,
  onSelectProduct,
  onToggleEnquiry,
}: HomeViewProps) {
  const [heroFailed, setHeroFailed] = useState(false);
  const featuredProducts = PRODUCTS.filter((p) => p.featured);
  const nonFeaturedCount = PRODUCTS.length - featuredProducts.length;

  return (
    <div className="animate-panel-in">
      {/* Section 1: Storefront Hero */}
      <section className="border-b border-[#E5E7EB] bg-white">
        <div className="mx-auto max-w-[1240px] px-5 pt-10 pb-12 sm:px-8 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.04em] text-[#0071C1]">
                Authorised AV, Display &amp; Office Equipment Dealer
              </p>
              <h1 className="mt-4 font-display text-[clamp(2.25rem,3.8vw,3.35rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#111318]">
                Commercial hardware for offices, classrooms, and venues.
              </h1>
              <p className="mt-5 max-w-[46ch] text-[15px] leading-relaxed text-[#4B5260]">
                Insat Equipment India Pvt Ltd supplies genuine projectors, displays and
                monitors, TVs and screens, interactive panels, audio and conferencing
                speakers, printers, and copiers.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('catalog')}
                  className="inline-flex h-11 items-center gap-2 rounded-md bg-[#0071C1] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#005A98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071C1]"
                >
                  Browse Catalog
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex h-11 items-center rounded-md border border-[#D1D5DB] bg-white px-5 text-sm font-semibold text-[#111318] transition-colors hover:border-[#111318] hover:bg-[#F7F8FA] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071C1]"
                >
                  Contact Sales
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-[#F3F4F6] lg:h-full lg:aspect-auto lg:min-h-[380px]">
                {!heroFailed ? (
                  <img
                    src={HERO_IMAGE}
                    alt="Insat Equipment India Pvt Ltd commercial showroom displaying laser projector, 4K display, conference speakers, interactive panel, and multifunction copier"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroFailed(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#111318] p-8 text-center text-white">
                    <Building2 className="h-10 w-10 text-[#60A5FA]" aria-hidden="true" />
                    <p className="font-display text-lg font-semibold">
                      Insat Equipment Showroom
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Full-width 4-column institutional strip */}
          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#E5E7EB] pt-8 md:grid-cols-4 md:gap-8">
            <div>
              <p className="font-display text-2xl font-bold tracking-[-0.02em] text-[#111318] tabular-nums">
                {BRANDS.length} Brands
              </p>
              <p className="mt-1 text-xs text-[#6B7280]">
                Authorised manufacturer partnerships
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold tracking-[-0.02em] text-[#111318] tabular-nums">
                {PRODUCTS.length} Models
              </p>
              <p className="mt-1 text-xs text-[#6B7280]">
                Across {CATEGORIES.length} product categories
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold tracking-[-0.02em] text-[#111318]">
                Direct Quote
              </p>
              <p className="mt-1 text-xs text-[#6B7280]">
                No online checkout or card fees
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold tracking-[-0.02em] text-[#111318]">
                GST Invoice
              </p>
              <p className="mt-1 text-xs text-[#6B7280]">
                Full manufacturer warranty coverage
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Authorised Brands Strip */}
      <section className="border-b border-[#E5E7EB] bg-[#F7F8FA]">
        <div className="mx-auto max-w-[1240px] px-5 py-8 sm:px-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <p className="text-xs font-medium text-[#6B7280] whitespace-nowrap shrink-0">
              Authorised Dealer For
            </p>
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-6 md:gap-4 w-full md:w-auto">
              {BRANDS.map((brand) => (
                <button
                  key={brand}
                  type="button"
                  onClick={() => onSelectBrand(brand)}
                  className="flex h-11 items-center justify-center rounded-md border border-[#E5E7EB] bg-white px-5 font-display text-sm font-semibold tracking-[-0.01em] text-[#111318] transition-colors hover:border-[#0071C1] hover:text-[#0071C1] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071C1]"
                >
                  {brand}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Featured Equipment Collection */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#E5E7EB] pb-6 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#111318] sm:text-3xl">
                Featured Equipment
              </h2>
              <p className="mt-1.5 text-sm text-[#4B5260]">
                Featured projectors, displays, interactive panels, commercial TVs, and copiers.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('catalog')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0071C1] transition-colors hover:text-[#005A98] whitespace-nowrap shrink-0"
            >
              View all {PRODUCTS.length} products
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                inEnquiry={enquiryIds.has(product.id)}
                onSelect={onSelectProduct}
                onToggleEnquiry={onToggleEnquiry}
              />
            ))}

            {/* 6th architectural card keeps 3x2 grid symmetrical without repeating photos */}
            <div className="flex h-full flex-col justify-between rounded-lg bg-[#0F1218] p-7 text-white">
              <div>
                <p className="font-mono text-xs text-[#60A5FA]">Full Equipment Index</p>
                <h3 className="mt-4 font-display text-2xl font-bold leading-tight tracking-[-0.02em]">
                  Explore {nonFeaturedCount} more commercial SKUs in the catalog.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                  Browse commercial TVs, motorised projection screens, audio and
                  conferencing speakers, design monitors, multifunction copiers, and
                  colour workgroup printers.
                </p>
              </div>

              <div className="mt-8 border-t border-white/15 pt-5">
                <button
                  type="button"
                  onClick={() => onNavigate('catalog')}
                  className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-md bg-white px-4 text-sm font-semibold text-[#111318] transition-colors hover:bg-[#E5E7EB]"
                >
                  Open Full Catalog
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Direct Quotation Workflow */}
      <section className="border-t border-[#E5E7EB] bg-[#F7F8FA] py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#111318] sm:text-3xl">
              Simple enquiry-based ordering
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4B5260]">
              Commercial equipment purchases require accurate quotes, tax billing, and verified
              stock allocation. Insat Equipment handles every order directly with our sales desk.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[#E5E7EB] pt-10 md:grid-cols-3">
            {PROCESS_STEPS.map((step) => (
              <div key={step.number} className="flex flex-col">
                <span className="font-mono text-sm font-medium text-[#0071C1] tabular-nums">
                  {step.number}
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#111318]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5260]">
                  {step.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#E5E7EB] pt-8 sm:flex-row sm:items-center">
            <div className="space-y-1">
  <p className="text-sm font-medium text-[#111318]">
    {COMPANY_INFO.tagline}.
  </p>
  <p className="text-xs text-[#6B7280]">
    Call{' '}
    <a
      href={COMPANY_INFO.phoneHref}
      className="font-mono text-[#0071C1] hover:underline tabular-nums"
    >
      {COMPANY_INFO.phoneDisplay}
    </a>{' '}
    or email{' '}
    <a
      href={COMPANY_INFO.emailHref}
      className="text-[#0071C1] hover:underline"
    >
      {COMPANY_INFO.email}
    </a>{' '}
    for office, conference room, or classroom quotes.
  </p>
</div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex h-10 items-center gap-2 rounded-md bg-[#111318] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0071C1] whitespace-nowrap shrink-0"
            >
              Go to Contact Us
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
