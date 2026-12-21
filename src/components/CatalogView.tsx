import { useMemo, useState } from 'react';
import { Check, LayoutGrid, List, Plus, Search, X } from 'lucide-react';
import { BRANDS, CATEGORIES, PRODUCTS, formatInr } from '../data/catalog';
import type { BrandName, CategoryName, Product } from '../types';
import { ProductCard } from './ProductCard';

interface CatalogViewProps {
  selectedBrand: BrandName | 'All';
  onBrandChange: (brand: BrandName | 'All') => void;
  enquiryIds: Set<string>;
  onSelectProduct: (product: Product) => void;
  onToggleEnquiry: (productId: string) => void;
}

type SortOption = 'featured' | 'brand-asc' | 'price-asc' | 'price-desc';
type LayoutMode = 'grid' | 'table';

export function CatalogView({
  selectedBrand,
  onBrandChange,
  enquiryIds,
  onSelectProduct,
  onToggleEnquiry,
}: CatalogViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryName | 'All'>('All');
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [layoutMode, setLayoutMode] = useState<LayoutMode>('grid');

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      if (selectedBrand !== 'All' && product.brand !== selectedBrand) return false;
      if (selectedCategory !== 'All' && product.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.brand.toLowerCase().includes(q) ||
        product.sku.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.summary.toLowerCase().includes(q)
      );
    });

    const sorted = [...list];
    if (sortBy === 'brand-asc') {
      sorted.sort((a, b) => a.brand.localeCompare(b.brand) || a.name.localeCompare(b.name));
    } else if (sortBy === 'price-asc') {
      sorted.sort((a, b) => (a.indicativePriceInr ?? Infinity) - (b.indicativePriceInr ?? Infinity));
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => (b.indicativePriceInr ?? -1) - (a.indicativePriceInr ?? -1));
    }
    return sorted;
  }, [selectedBrand, selectedCategory, query, sortBy]);

  const hasActiveFilters =
    selectedBrand !== 'All' || selectedCategory !== 'All' || query.trim() !== '';

  const resetFilters = () => {
    onBrandChange('All');
    setSelectedCategory('All');
    setQuery('');
    setSortBy('featured');
  };

  return (
    <section className="animate-panel-in bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E5E7EB] pb-6 md:flex-row md:items-end">
          <div>
            <h1 className="font-display text-3xl font-bold tracking-[-0.025em] text-[#111318] sm:text-4xl">
              Product Catalog
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4B5260]">
              Prices shown are indicative dealer MRPs excluding GST. Add models to your
              enquiry list to request a formal quotation — no online payment is required.
            </p>
          </div>
          <p className="font-mono text-xs text-[#6B7280] tabular-nums whitespace-nowrap shrink-0">
            Showing {filteredProducts.length} of {PRODUCTS.length} models
          </p>
        </div>

        {/* Interactive filter toolbar */}
        <div className="mt-6 flex flex-col gap-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            {/* Search input */}
            <div className="relative w-full lg:max-w-md">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]"
                aria-hidden="true"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by model, SKU, brand, or spec..."
                aria-label="Search products"
                className="h-10 w-full rounded-md border border-[#D1D5DB] bg-white pl-9 pr-9 text-sm text-[#111318] placeholder:text-[#9CA3AF] focus:border-[#0071C1] focus:outline-none focus:ring-2 focus:ring-[#0071C1]/15"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#111318]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value as CategoryName | 'All')}
                aria-label="Filter by category"
                className="h-10 rounded-md border border-[#D1D5DB] bg-white px-3 pr-8 text-sm text-[#111318] focus:border-[#0071C1] focus:outline-none focus:ring-2 focus:ring-[#0071C1]/15"
              >
                <option value="All">All Categories</option>
                {CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort products"
                className="h-10 rounded-md border border-[#D1D5DB] bg-white px-3 pr-8 text-sm text-[#111318] focus:border-[#0071C1] focus:outline-none focus:ring-2 focus:ring-[#0071C1]/15"
              >
                <option value="featured">Sort: Featured</option>
                <option value="brand-asc">Sort: Brand A–Z</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>

              <div
                className="inline-flex h-10 items-center rounded-md border border-[#E5E7EB] bg-[#F3F4F6] p-1"
                role="group"
                aria-label="Catalog view mode"
              >
                <button
                  type="button"
                  onClick={() => setLayoutMode('grid')}
                  aria-label="Grid view"
                  aria-pressed={layoutMode === 'grid'}
                  className={`inline-flex h-8 w-8 items-center justify-center rounded transition-colors ${
                    layoutMode === 'grid'
                      ? 'bg-white text-[#111318] shadow-xs'
                      : 'text-[#6B7280] hover:text-[#111318]'
                  }`}
                >
                  <LayoutGrid className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setLayoutMode('table')}
                  aria-label="Specification table view"
                  aria-pressed={layoutMode === 'table'}
                  className={`inline-flex h-8 w-8 items-center justify-center rounded transition-colors ${
                    layoutMode === 'table'
                      ? 'bg-white text-[#111318] shadow-xs'
                      : 'text-[#6B7280] hover:text-[#111318]'
                  }`}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Brand segmented filter buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onBrandChange('All')}
              className={`h-8 rounded-md px-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                selectedBrand === 'All'
                  ? 'bg-[#111318] text-white'
                  : 'border border-[#E5E7EB] bg-[#F7F8FA] text-[#4B5260] hover:border-[#9CA3AF] hover:text-[#111318]'
              }`}
            >
              All Brands
            </button>
            {BRANDS.map((brand) => {
              const active = selectedBrand === brand;
              return (
                <button
                  key={brand}
                  type="button"
                  onClick={() => onBrandChange(brand)}
                  className={`h-8 rounded-md px-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#0071C1] text-white'
                      : 'border border-[#E5E7EB] bg-[#F7F8FA] text-[#4B5260] hover:border-[#9CA3AF] hover:text-[#111318]'
                  }`}
                >
                  {brand}
                </button>
              );
            })}
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="ml-auto text-xs font-medium text-[#0071C1] hover:underline whitespace-nowrap shrink-0"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 ? (
          <div className="mt-12 rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] px-6 py-16 text-center">
            <h2 className="font-display text-lg font-semibold text-[#111318]">
              No matching equipment found
            </h2>
            <p className="mt-2 text-sm text-[#4B5260]">
              Try adjusting your brand, category, or search term to browse available models.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex h-9 items-center rounded-md bg-[#111318] px-4 text-xs font-semibold text-white hover:bg-[#0071C1]"
            >
              Clear All Filters
            </button>
          </div>
        ) : layoutMode === 'grid' ? (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                inEnquiry={enquiryIds.has(product.id)}
                onSelect={onSelectProduct}
                onToggleEnquiry={onToggleEnquiry}
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 overflow-x-auto rounded-lg border border-[#E5E7EB]">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E5E7EB] bg-[#F7F8FA] text-xs font-semibold text-[#4B5260]">
                  <th className="px-4 py-3">Model</th>
                  <th className="px-4 py-3">Brand</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Key Spec</th>
                  <th className="px-4 py-3">Availability</th>
                  <th className="px-4 py-3 text-right">Indicative MRP</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB]">
                {filteredProducts.map((product) => {
                  const inList = enquiryIds.has(product.id);
                  return (
                    <tr
                      key={product.id}
                      className="transition-colors hover:bg-[#F9FAFB]"
                    >
                      <td className="px-4 py-3.5">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="text-left group"
                        >
                          <div className="font-semibold text-[#111318] group-hover:text-[#0071C1]">
                            {product.name}
                          </div>
                          <div className="font-mono text-xs text-[#6B7280] tabular-nums">
                            {product.sku}
                          </div>
                        </button>
                      </td>
                      <td className="px-4 py-3.5 font-medium text-[#111318]">
                        {product.brand}
                      </td>
                      <td className="px-4 py-3.5 text-[#4B5260]">{product.category}</td>
                      <td className="px-4 py-3.5 text-[#4B5260]">{product.keySpec}</td>
                      <td className="px-4 py-3.5 text-xs text-[#4B5260]">
                        {product.availability}
                      </td>
                      <td className="px-4 py-3.5 text-right font-mono font-medium text-[#111318] tabular-nums">
                        {formatInr(product.indicativePriceInr)}
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => onToggleEnquiry(product.id)}
                          className={`inline-flex h-8 items-center gap-1 rounded-md px-3 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                            inList
                              ? 'bg-[#F0F7FD] text-[#0071C1] border border-[#B3D7F2]'
                              : 'border border-[#D1D5DB] bg-white text-[#111318] hover:border-[#111318]'
                          }`}
                        >
                          {inList ? (
                            <>
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              In List
                            </>
                          ) : (
                            <>
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                              Enquire
                            </>
                          )}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
