import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { motion } from 'motion/react';
import { getComplementaryProducts, getProductById } from '../data/catalog';
import { CartItem, Product } from '../types/store';
import { BotanicalMark } from './BotanicalMark';
import { ResilientImage } from './ResilientImage';

interface BagDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onAddComplementary: (product: Product, size: string, colorName: string, colorHex: string) => void;
  onProceedToCheckout: () => void;
}

const FREE_SHIPPING_THRESHOLD = 200;

export function BagDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onAddComplementary,
  onProceedToCheckout,
}: BagDrawerProps) {
  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => {
    const product = getProductById(item.productId);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const cartProductIds = items.map((item) => item.productId);
  const recommended = getComplementaryProducts(
    cartProductIds.length > 0 ? cartProductIds : ['plant-manager-tee', 'atelier-timepiece-set'],
    cartProductIds,
    3
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Budderfly Collection Shopping Bag"
      onClick={onClose}
    >
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="flex h-full w-full max-w-[460px] flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-black/10 px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-4 w-4 stroke-[1.5] text-[#102017]" aria-hidden="true" />
            <h2 className="font-serif text-2xl font-light text-[#141414]">
              Shopping Bag
            </h2>
            <span className="text-xs text-[#141414]/60 tabular-nums">
              ({items.reduce((acc, i) => acc + i.quantity, 0)})
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="flex h-9 w-9 items-center justify-center text-[#141414]/70 transition-colors hover:text-[#141414]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Free Shipping Progress */}
        <div className="border-b border-black/10 bg-[#F7F6F2] px-6 py-3.5">
          <p className="text-xs text-[#141414]/80">
            {remainingForFreeShipping === 0 ? (
              <span className="font-medium text-[#1B4332]">
                Free Shipping unlocked on your order.
              </span>
            ) : (
              <span>
                Add{' '}
                <strong className="font-semibold tabular-nums">
                  ${remainingForFreeShipping.toFixed(2)}
                </strong>{' '}
                more for Free Shipping on orders over $200.
              </span>
            )}
          </p>
          <div className="mt-2 h-1 w-full bg-[#14281D]/12">
            <div
              className="h-full bg-[#14281D] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {items.length === 0 ? (
            <div className="py-10 text-center">
              <p className="font-serif text-2xl text-[#14281D]">Your shopping bag is empty.</p>
              <p className="mt-2 text-xs leading-relaxed text-[#141414]/65">
                Explore Budderfly Collection organic cotton jersey essentials or add a curated
                signature piece below.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#14281D]/12">
              {items.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;
                return (
                  <li key={item.key} className="flex gap-4 py-5 first:pt-0">
                    <div className="h-28 w-21 shrink-0 overflow-hidden bg-[#EFECE5]">
                      <ResilientImage
                        src={product.images[0].srcSm}
                        sizes="90px"
                        alt={product.images[0].alt}
                        focalPosition={product.images[0].focalPosition}
                      />
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-serif text-lg font-medium text-[#14281D]">
                            {product.name}
                          </h3>
                          <span className="shrink-0 text-sm font-medium text-[#141414] tabular-nums">
                            ${(product.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-[#141414]/60">
                          {item.colorName} · Size {item.size}
                        </p>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#14281D]/20 bg-white">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.key, -1)}
                            aria-label={`Decrease quantity of ${product.name}`}
                            className="flex h-8 w-8 items-center justify-center text-[#141414]/75 hover:text-[#14281D]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-7 text-center text-xs font-medium tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.key, 1)}
                            aria-label={`Increase quantity of ${product.name}`}
                            className="flex h-8 w-8 items-center justify-center text-[#141414]/75 hover:text-[#14281D]"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`Remove ${product.name}`}
                          className="inline-flex items-center gap-1 text-[11px] tracking-[0.06em] text-[#141414]/55 uppercase transition-colors hover:text-[#141414]"
                        >
                          <Trash2 className="h-3 w-3" aria-hidden="true" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}

          {/* Recommended Complementary Pieces inside Bag Drawer */}
          {recommended.length > 0 && (
            <div className="mt-8 border-t border-[#14281D]/15 pt-6">
              <div className="flex items-center gap-1.5 text-[11px] font-medium tracking-[0.14em] text-[#9A7B3E] uppercase">
                <BotanicalMark className="h-3.5 w-3.5 text-[#1B4332]" />
                <span>Recommended Complementary Pieces</span>
              </div>
              <p className="mt-1 text-xs text-[#141414]/65">
                Handpicked garments designed to pair effortlessly with your bag.
              </p>

              <div className="mt-4 space-y-3">
                {recommended.map((rec) => {
                  const defaultSize = rec.sizes.includes('M') ? 'M' : rec.sizes[0];
                  return (
                    <div
                      key={rec.id}
                      className="flex items-center gap-3.5 border border-[#14281D]/12 bg-white p-2.5"
                    >
                      <div className="h-18 w-14 shrink-0 overflow-hidden bg-[#EFECE5]">
                        <ResilientImage
                          src={rec.images[0].srcSm}
                          sizes="64px"
                          alt={rec.images[0].alt}
                          focalPosition={rec.images[0].focalPosition}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-serif text-base font-medium text-[#14281D]">
                          {rec.name}
                        </p>
                        <p className="text-xs text-[#141414]/65 tabular-nums">
                          ${rec.price.toFixed(2)} · Size {defaultSize}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          onAddComplementary(rec, defaultSize, rec.colors[0].name, rec.colors[0].hex)
                        }
                        className="shrink-0 border border-[#14281D] px-3 py-1.5 text-[11px] font-medium tracking-[0.08em] text-[#14281D] uppercase transition-colors hover:bg-[#14281D] hover:text-[#FAF8F4]"
                      >
                        + Add
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer Checkout Action */}
        <div className="border-t border-black/10 bg-[#F7F6F2] px-6 py-5">
          <div className="flex items-baseline justify-between">
            <span className="text-xs font-medium tracking-[0.12em] text-[#141414]/70 uppercase">
              Estimated Subtotal
            </span>
            <span className="font-serif text-2xl font-normal text-[#141414] tabular-nums">
              ${subtotal.toFixed(2)}
            </span>
          </div>
          <p className="mt-1 text-[11px] text-[#141414]/55">
            Use code Harvest20 for 20% off at checkout · Taxes calculated next
          </p>

          <button
            type="button"
            disabled={items.length === 0}
            onClick={onProceedToCheckout}
            className="mt-4 flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#102017] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#1B3527] disabled:cursor-not-allowed disabled:bg-[#102017]/35"
          >
            <span>Proceed to Checkout</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
