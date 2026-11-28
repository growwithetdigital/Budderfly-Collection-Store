/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Check } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AtelierStory } from './components/AtelierStory';
import { BagDrawer } from './components/BagDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { CollectionGrid } from './components/CollectionGrid';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroCampaign } from './components/HeroCampaign';
import { ProductDetailModal } from './components/ProductDetailModal';
import { PRODUCTS, getProductById } from './data/catalog';
import { CartItem, CategoryFilter, OrderRecord, Product, SortOption } from './types/store';

const STORAGE_KEYS = {
  CART: 'budderfly_bag_v1',
  WISHLIST: 'budderfly_wishlist_v1',
  ORDERS: 'budderfly_orders_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => readStorage(STORAGE_KEYS.CART, []));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.WISHLIST, [])
  );
  const [recentOrders, setRecentOrders] = useState<OrderRecord[]>(() =>
    readStorage(STORAGE_KEYS.ORDERS, [])
  );

  const [showPromo, setShowPromo] = useState(true);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('curated');

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(recentOrders));
    } catch {
      // Ignore storage quota errors
    }
  }, [recentOrders]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToBag = (
    product: Product,
    size = product.sizes.includes('M') ? 'M' : product.sizes[0],
    colorName = product.colors[0].name,
    colorHex = product.colors[0].hex
  ) => {
    const key = `${product.id}::${size}::${colorName}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          size,
          colorName,
          colorHex,
          quantity: 1,
        },
      ];
    });
    setToastMessage(`Added ${product.name} (Size ${size}) to Shopping Bag`);
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleNavigateSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenProductById = (productId: string) => {
    const found = getProductById(productId);
    if (found) {
      setSelectedProduct(found);
    }
  };

  const handleProceedToCheckout = () => {
    setConfirmedOrder(null);
    setIsBagOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleCompleteOrder = (order: OrderRecord) => {
    setConfirmedOrder(order);
    setRecentOrders((prev) => [order, ...prev].slice(0, 8));
    setCart([]);
  };

  const handleViewPastOrder = (order: OrderRecord) => {
    setConfirmedOrder(order);
    setIsCheckoutOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#141414]">
      <Header
        cartCount={cartCount}
        showPromo={showPromo}
        onDismissPromo={() => setShowPromo(false)}
        onOpenBag={() => setIsBagOpen(true)}
        onSelectCategory={setActiveCategory}
        onNavigateSection={handleNavigateSection}
      />

      <main>
        <HeroCampaign
          onExploreCollection={() => handleNavigateSection('collection')}
          onOpenFeaturedProduct={handleOpenProductById}
        />

        <CollectionGrid
          products={PRODUCTS}
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          sortBy={sortBy}
          wishlist={wishlist}
          onCategoryChange={setActiveCategory}
          onSearchChange={setSearchQuery}
          onSortChange={setSortBy}
          onSelectProduct={setSelectedProduct}
          onQuickAdd={(product) => handleAddToBag(product)}
          onToggleWishlist={handleToggleWishlist}
        />

        <AtelierStory onOpenProductById={handleOpenProductById} />
      </main>

      <Footer
        recentOrders={recentOrders}
        onSelectCategory={setActiveCategory}
        onViewOrder={handleViewPastOrder}
      />

      <ProductDetailModal
        product={selectedProduct}
        isWishlisted={selectedProduct ? wishlist.includes(selectedProduct.id) : false}
        onClose={() => setSelectedProduct(null)}
        onAddToBag={handleAddToBag}
        onToggleWishlist={handleToggleWishlist}
        onSelectProduct={setSelectedProduct}
      />

      <BagDrawer
        isOpen={isBagOpen}
        items={cart}
        onClose={() => setIsBagOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onAddComplementary={handleAddToBag}
        onProceedToCheckout={handleProceedToCheckout}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        items={cart}
        confirmedOrder={confirmedOrder}
        onClose={() => {
          setIsCheckoutOpen(false);
          setConfirmedOrder(null);
        }}
        onCompleteOrder={handleCompleteOrder}
      />

      {/* Non-blocking Add-to-Bag Feedback Toast */}
      {toastMessage && !isBagOpen && !isCheckoutOpen && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-5 bottom-5 z-40 flex items-center gap-3 border border-[#14281D]/20 bg-[#14281D] px-4 py-3 text-xs text-[#FAF8F4] shadow-lg"
        >
          <Check className="h-4 w-4 shrink-0 text-[#C5A567]" aria-hidden="true" />
          <span className="max-w-[240px] truncate">{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsBagOpen(true);
            }}
            className="shrink-0 border-b border-[#C5A567] pb-0.5 font-semibold tracking-[0.08em] text-[#C5A567] uppercase hover:text-white"
          >
            View Bag
          </button>
        </div>
      )}
    </div>
  );
}
