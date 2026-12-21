import { useState } from 'react';
import { Package } from 'lucide-react';
import type { Product } from '../types';
import { HardwareIllustration } from './HardwareIllustration';

interface ProductMediaProps {
  product: Product;
  className?: string;
}

export function ProductMedia({ product, className = '' }: ProductMediaProps) {
  const [failed, setFailed] = useState(false);

  if (product.image && !failed) {
    return (
      <div className={`relative h-full w-full overflow-hidden bg-[#F3F4F6] ${className}`}>
        <img
          src={product.image}
          alt={`${product.brand} ${product.name}`}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  if (product.vectorKind) {
    return (
      <div className={`h-full w-full ${className}`}>
        <HardwareIllustration
          kind={product.vectorKind}
          sku={product.sku}
          brand={product.brand}
        />
      </div>
    );
  }

  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-[#F3F4F6] px-6 text-center text-[#6B7280] ${className}`}
    >
      <Package className="h-8 w-8 stroke-[1.5]" aria-hidden="true" />
      <span className="text-xs font-medium text-[#111318]">
        {product.brand} {product.sku}
      </span>
    </div>
  );
}
