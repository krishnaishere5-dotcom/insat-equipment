import { useEffect, useMemo, useState } from 'react';
import { BrandsView } from './components/BrandsView';
import { CatalogView } from './components/CatalogView';
import { ContactView } from './components/ContactView';
import { EnquiryDrawer } from './components/EnquiryDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { ProductDetailModal } from './components/ProductDetailModal';
import { PRODUCTS } from './data/catalog';
import type { AppView, BrandName, EnquiryItem, Product, SavedEnquiry } from './types';

const ENQUIRY_LIST_KEY = 'insat_equipment_enquiry_list_v1';
const SAVED_ENQUIRIES_KEY = 'insat_equipment_saved_enquiries_v1';

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('home');
  const [catalogBrand, setCatalogBrand] = useState<BrandName | 'All'>('All');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [enquiryItems, setEnquiryItems] = useState<EnquiryItem[]>(() =>
    loadJson<EnquiryItem[]>(ENQUIRY_LIST_KEY, [])
  );
  const [savedEnquiries, setSavedEnquiries] = useState<SavedEnquiry[]>(() =>
    loadJson<SavedEnquiry[]>(SAVED_ENQUIRIES_KEY, [])
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(ENQUIRY_LIST_KEY, JSON.stringify(enquiryItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [enquiryItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_ENQUIRIES_KEY, JSON.stringify(savedEnquiries));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedEnquiries]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const enquiryIds = useMemo(
    () => new Set(enquiryItems.map((item) => item.productId)),
    [enquiryItems]
  );

  const totalEnquiryCount = useMemo(
    () => enquiryItems.reduce((sum, item) => sum + item.quantity, 0),
    [enquiryItems]
  );

  const handleNavigate = (view: AppView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectBrand = (brand: BrandName) => {
    setCatalogBrand(brand);
    setActiveView('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleEnquiry = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    setEnquiryItems((prev) => {
      const exists = prev.some((item) => item.productId === productId);
      if (exists) {
        if (product) setToastMessage(`Removed ${product.brand} ${product.sku} from enquiry list.`);
        return prev.filter((item) => item.productId !== productId);
      }
      if (product) setToastMessage(`Added ${product.brand} ${product.sku} to enquiry list.`);
      return [...prev, { productId, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setEnquiryItems((prev) =>
      prev
        .map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setEnquiryItems((prev) => prev.filter((item) => item.productId !== productId));
  };

  const handleRequestQuote = (productId: string) => {
    setEnquiryItems((prev) =>
      prev.some((item) => item.productId === productId)
        ? prev
        : [...prev, { productId, quantity: 1 }]
    );
    setSelectedProduct(null);
    setDrawerOpen(false);
    handleNavigate('contact');
  };

  const handleProceedToContact = () => {
    setDrawerOpen(false);
    handleNavigate('contact');
  };

  const handleSubmitEnquiry = (enquiry: SavedEnquiry) => {
    setSavedEnquiries((prev) => [enquiry, ...prev]);
    setEnquiryItems([]);
    setToastMessage(`Enquiry ${enquiry.id} recorded.`);
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#111318]">
      <Header
        activeView={activeView}
        enquiryCount={totalEnquiryCount}
        onNavigate={handleNavigate}
        onOpenEnquiry={() => setDrawerOpen(true)}
      />

      <main className="flex-1">
        {activeView === 'home' && (
          <HomeView
            enquiryIds={enquiryIds}
            onNavigate={handleNavigate}
            onSelectBrand={handleSelectBrand}
            onSelectProduct={setSelectedProduct}
            onToggleEnquiry={handleToggleEnquiry}
          />
        )}

        {activeView === 'catalog' && (
          <CatalogView
            selectedBrand={catalogBrand}
            onBrandChange={setCatalogBrand}
            enquiryIds={enquiryIds}
            onSelectProduct={setSelectedProduct}
            onToggleEnquiry={handleToggleEnquiry}
          />
        )}

        {activeView === 'brands' && <BrandsView onSelectBrand={handleSelectBrand} />}

        {activeView === 'contact' && (
          <ContactView
            enquiryItems={enquiryItems}
            savedEnquiries={savedEnquiries}
            onRemoveItem={handleRemoveItem}
            onSubmitEnquiry={handleSubmitEnquiry}
            onClearEnquiryHistory={() => setSavedEnquiries([])}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} onSelectBrand={handleSelectBrand} />

      <ProductDetailModal
        product={selectedProduct}
        inEnquiry={selectedProduct ? enquiryIds.has(selectedProduct.id) : false}
        onClose={() => setSelectedProduct(null)}
        onToggleEnquiry={handleToggleEnquiry}
        onRequestQuote={handleRequestQuote}
      />

      <EnquiryDrawer
        open={drawerOpen}
        items={enquiryItems}
        onClose={() => setDrawerOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearAll={() => setEnquiryItems([])}
        onProceedToContact={handleProceedToContact}
        onBrowseCatalog={() => handleNavigate('catalog')}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="animate-panel-in fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-md bg-[#111318] px-4 py-2.5 text-xs font-medium text-white shadow-lg whitespace-nowrap"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
