import { useEffect } from 'react';
import { ArrowRight, Minus, Plus, Trash2, X } from 'lucide-react';
import { PRODUCTS, formatInr } from '../data/catalog';
import type { EnquiryItem } from '../types';
import { ProductMedia } from './ProductMedia';

interface EnquiryDrawerProps {
  open: boolean;
  items: EnquiryItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearAll: () => void;
  onProceedToContact: () => void;
  onBrowseCatalog: () => void;
}

export function EnquiryDrawer({
  open,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearAll,
  onProceedToContact,
  onBrowseCatalog,
}: EnquiryDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const resolvedItems = items
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      return product ? { ...item, product } : null;
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const indicativeSubtotal = resolvedItems.reduce((sum, entry) => {
    return sum + (entry.product.indicativePriceInr ?? 0) * entry.quantity;
  }, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Enquiry List"
    >
      <div
        className="animate-backdrop-in fixed inset-0 bg-[#0F1218]/45 backdrop-blur-[1px]"
        onClick={onClose}
      />

      <aside className="animate-drawer-in relative z-10 flex h-full w-full max-w-[440px] flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E5E7EB] px-6 py-4">
          <div>
            <h2 className="font-display text-lg font-bold text-[#111318]">
              Enquiry List
            </h2>
            <p className="text-xs text-[#6B7280] tabular-nums">
              {resolvedItems.reduce((acc, i) => acc + i.quantity, 0)} unit(s) selected for quotation
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enquiry list"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#4B5260] hover:bg-[#F3F4F6] hover:text-[#111318]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {resolvedItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-display text-base font-semibold text-[#111318]">
                Your enquiry list is empty
              </p>
              <p className="mt-2 max-w-[28ch] text-sm text-[#4B5260]">
                Select equipment from our catalog to request a consolidated dealer quotation.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseCatalog();
                }}
                className="mt-6 inline-flex h-10 items-center rounded-md bg-[#111318] px-4 text-xs font-semibold text-white hover:bg-[#0071C1]"
              >
                Browse Catalog
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#E5E7EB]">
              {resolvedItems.map(({ product, quantity }) => (
                <li key={product.id} className="flex gap-4 py-4 first:pt-0">
                  <div className="h-20 w-24 shrink-0 overflow-hidden rounded-md bg-[#F3F4F6]">
                    <ProductMedia product={product} />
                  </div>
                  <div className="flex flex-1 flex-col min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-[11px] font-medium text-[#6B7280]">
                          {product.brand} · <span className="font-mono tabular-nums">{product.sku}</span>
                        </p>
                        <h3 className="truncate font-display text-sm font-semibold text-[#111318]">
                          {product.name}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="text-[#9CA3AF] transition-colors hover:text-[#B91C1C]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center rounded-md border border-[#D1D5DB] bg-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, -1)}
                          aria-label={`Decrease quantity for ${product.name}`}
                          className="inline-flex h-7 w-7 items-center justify-center text-[#4B5260] hover:bg-[#F3F4F6] hover:text-[#111318]"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-7 text-center font-mono text-xs font-medium text-[#111318] tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, 1)}
                          aria-label={`Increase quantity for ${product.name}`}
                          className="inline-flex h-7 w-7 items-center justify-center text-[#4B5260] hover:bg-[#F3F4F6] hover:text-[#111318]"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <span className="font-mono text-sm font-medium text-[#111318] tabular-nums">
                        {formatInr(
                          product.indicativePriceInr !== null
                            ? product.indicativePriceInr * quantity
                            : null
                        )}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {resolvedItems.length > 0 && (
          <div className="border-t border-[#E5E7EB] bg-[#F7F8FA] px-6 py-5">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-xs font-medium text-[#4B5260]">
                Indicative Estimate (excl. GST)
              </span>
              <span className="font-mono text-lg font-medium text-[#111318] tabular-nums">
                {formatInr(indicativeSubtotal)}
              </span>
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-[#6B7280]">
              No payment is collected online. Continue to Contact Us to submit this list for a
              formal dealer quotation.
            </p>

            <div className="mt-4 flex flex-col gap-2">
              <button
                type="button"
                onClick={onProceedToContact}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#0071C1] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#005A98]"
              >
                Proceed to Contact Form
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onClearAll}
                className="inline-flex h-9 w-full items-center justify-center rounded-md text-xs font-medium text-[#6B7280] transition-colors hover:text-[#111318]"
              >
                Clear Enquiry List
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
