import { useEffect } from 'react';
import { ArrowRight, Check, Plus, X } from 'lucide-react';
import { formatInr } from '../data/catalog';
import type { Product } from '../types';
import { ProductMedia } from './ProductMedia';

interface ProductDetailModalProps {
  product: Product | null;
  inEnquiry: boolean;
  onClose: () => void;
  onToggleEnquiry: (productId: string) => void;
  onRequestQuote: (productId: string) => void;
}

export function ProductDetailModal({
  product,
  inEnquiry,
  onClose,
  onToggleEnquiry,
  onRequestQuote,
}: ProductDetailModalProps) {
  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div
        className="animate-backdrop-in fixed inset-0 bg-[#0F1218]/55 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div className="animate-panel-in relative z-10 flex max-h-[90vh] w-full max-w-[960px] flex-col overflow-hidden rounded-lg border border-[#E5E7EB] bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E5E7EB] px-6 py-4">
          <div className="flex items-center gap-2 text-xs text-[#6B7280] min-w-0">
            <span className="font-semibold text-[#111318]">{product.brand}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{product.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{product.sku}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#4B5260] transition-colors hover:bg-[#F3F4F6] hover:text-[#111318]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left media column */}
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#F3F4F6]">
                <ProductMedia product={product} />
              </div>

              <div className="mt-5 border-t border-[#E5E7EB] pt-4 text-xs text-[#4B5260]">
                <p>
                  <span className="font-semibold text-[#111318]">Ideal for: </span>
                  {product.idealFor.join(' · ')}
                </p>
                <p className="mt-1.5">
                  <span className="font-semibold text-[#111318]">Warranty: </span>
                  {product.warranty}
                </p>
              </div>
            </div>

            {/* Right contiguous purchase/enquiry module */}
            <div className="flex flex-col lg:col-span-6">
              <h2
                id="product-modal-title"
                className="font-display text-2xl font-bold leading-tight tracking-[-0.02em] text-[#111318]"
              >
                {product.name}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[#4B5260]">
                {product.description}
              </p>

              <div className="mt-5 rounded-md border border-[#E5E7EB] bg-[#F7F8FA] p-4">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-xs font-medium text-[#6B7280]">
                    Indicative Dealer MRP
                  </span>
                  <span className="text-xs font-medium text-[#111318]">
                    {product.availability}
                  </span>
                </div>
                <p className="mt-1 font-mono text-2xl font-medium text-[#111318] tabular-nums">
                  {formatInr(product.indicativePriceInr)}
                </p>
                <p className="mt-1 text-xs text-[#6B7280]">
                  Excl. GST. Final commercial pricing confirmed via formal quotation.
                </p>
              </div>

              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => onRequestQuote(product.id)}
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-md bg-[#0071C1] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#005A98] whitespace-nowrap"
                >
                  Request Quote
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onToggleEnquiry(product.id)}
                  className={`inline-flex h-11 items-center justify-center gap-1.5 rounded-md px-4 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    inEnquiry
                      ? 'border border-[#B3D7F2] bg-[#F0F7FD] text-[#0071C1] hover:bg-[#E1EFFA]'
                      : 'border border-[#D1D5DB] bg-white text-[#111318] hover:border-[#111318]'
                  }`}
                >
                  {inEnquiry ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      In Enquiry List
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      Add to List
                    </>
                  )}
                </button>
              </div>

              {/* Technical specification table */}
              <div className="mt-7">
                <h3 className="font-display text-sm font-semibold text-[#111318]">
                  Key Specifications
                </h3>
                <dl className="mt-3 divide-y divide-[#E5E7EB] border-y border-[#E5E7EB] text-sm">
                  {product.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="grid grid-cols-12 gap-3 py-2.5"
                    >
                      <dt className="col-span-5 text-xs text-[#6B7280]">{spec.label}</dt>
                      <dd className="col-span-7 font-medium text-[#111318] tabular-nums">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
