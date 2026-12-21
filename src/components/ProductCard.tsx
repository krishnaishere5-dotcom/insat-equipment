import { Check, Plus } from 'lucide-react';
import { formatInr } from '../data/catalog';
import type { Product } from '../types';
import { ProductMedia } from './ProductMedia';

interface ProductCardProps {
  product: Product;
  inEnquiry: boolean;
  onSelect: (product: Product) => void;
  onToggleEnquiry: (productId: string) => void;
}

export function ProductCard({
  product,
  inEnquiry,
  onSelect,
  onToggleEnquiry,
}: ProductCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-[#E5E7EB] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(17,19,24,0.06)]">
      <button
        type="button"
        onClick={() => onSelect(product)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3F4F6] text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0071C1]"
      >
        <ProductMedia product={product} />
      </button>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs text-[#6B7280]">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="font-semibold text-[#111318] shrink-0">{product.brand}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{product.category}</span>
          </div>
          <span className="font-mono text-[11px] shrink-0 tabular-nums">{product.sku}</span>
        </div>

        <button
          type="button"
          onClick={() => onSelect(product)}
          className="mt-2 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071C1]"
        >
          <h3 className="font-display text-base font-semibold leading-snug text-[#111318] transition-colors group-hover:text-[#0071C1]">
            {product.name}
          </h3>
        </button>

        <p className="mt-1.5 text-sm leading-relaxed text-[#4B5260]">{product.keySpec}</p>

        <div className="mt-auto pt-5">
          <div className="flex items-end justify-between gap-3 border-t border-[#E5E7EB] pt-4">
          <div>
            <p className="font-mono text-[15px] font-medium text-[#111318] tabular-nums">
              {formatInr(product.indicativePriceInr)}
            </p>
            <p className="text-[11px] text-[#6B7280]">{product.availability}</p>
          </div>

          <button
            type="button"
            onClick={() => onToggleEnquiry(product.id)}
            className={`inline-flex h-9 items-center gap-1.5 rounded-md px-3.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071C1] ${
              inEnquiry
                ? 'bg-[#F0F7FD] text-[#0071C1] border border-[#B3D7F2] hover:bg-[#E1EFFA]'
                : 'border border-[#D1D5DB] bg-white text-[#111318] hover:border-[#111318] hover:bg-[#F7F8FA]'
            }`}
          >
            {inEnquiry ? (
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
          </div>
        </div>
      </div>
    </article>
  );
}
