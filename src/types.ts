export type BrandName =
  | 'Sony'
  | 'BenQ'
  | 'Panasonic'
  | 'ViewSonic'
  | 'Canon'
  | 'Epson';

export type CategoryName =
  | 'Projectors'
  | 'Displays & Monitors'
  | 'TVs & Screens'
  | 'Interactive Panels'
  | 'Audio & Conferencing'
  | 'Printers & Copiers';

export type VectorKind =
  | 'display'
  | 'projector'
  | 'ust-projector'
  | 'interactive-board'
  | 'signage-wide'
  | 'ust-bar'
  | 'tv'
  | 'speaker'
  | 'audio-bar'
  | 'printer'
  | 'copier'
  | 'screen';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  sku: string;
  brand: BrandName;
  name: string;
  category: CategoryName;
  summary: string;
  description: string;
  keySpec: string;
  indicativePriceInr: number | null;
  availability: 'In Stock' | 'Order on Request';
  warranty: string;
  featured: boolean;
  image?: string;
  vectorKind?: VectorKind;
  specs: ProductSpec[];
  idealFor: string[];
}

export interface BrandPartner {
  name: BrandName;
  specialty: string;
  description: string;
  warrantyNote: string;
  categories: CategoryName[];
  dealerTier: string;
}

export interface EnquiryItem {
  productId: string;
  quantity: number;
}

export interface SavedEnquiry {
  id: string;
  submittedAt: string;
  fullName: string;
  company: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  items: {
    productId: string;
    sku: string;
    brand: BrandName;
    name: string;
    quantity: number;
  }[];
  status: 'Submitted';
}

export type AppView = 'home' | 'catalog' | 'brands' | 'contact';
