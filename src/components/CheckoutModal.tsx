import { CheckCircle2, CreditCard, Lock, Package, ShieldCheck, Truck, X } from 'lucide-react';
import { motion } from 'motion/react';
import { FormEvent, useEffect, useState } from 'react';
import { getProductById } from '../data/catalog';
import {
  CartItem,
  CheckoutFormState,
  OrderRecord,
  PaymentMethod,
  ShippingTier,
} from '../types/store';
import { ResilientImage } from './ResilientImage';

interface CheckoutModalProps {
  isOpen: boolean;
  items: CartItem[];
  confirmedOrder: OrderRecord | null;
  onClose: () => void;
  onCompleteOrder: (order: OrderRecord) => void;
}

const FREE_SHIPPING_THRESHOLD = 200;

export function CheckoutModal({
  isOpen,
  items,
  confirmedOrder,
  onClose,
  onCompleteOrder,
}: CheckoutModalProps) {
  const [form, setForm] = useState<CheckoutFormState>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'United States',
    shippingTier: 'standard',
    paymentMethod: 'card',
    cardLast4: '4242',
    giftBag: true,
    giftNote: '',
  });
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoFeedback, setPromoFeedback] = useState<string | null>(null);
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => {
    const product = getProductById(item.productId);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  const discount = appliedPromo === 'HARVEST20' ? Number((subtotal * 0.20).toFixed(2)) : 0;
  const discountedSubtotal = Math.max(0, subtotal - discount);

  const shippingCost =
    form.shippingTier === 'express'
      ? 24
      : discountedSubtotal >= FREE_SHIPPING_THRESHOLD || discountedSubtotal === 0
        ? 0
        : 14;

  const estimatedTax = Number((discountedSubtotal * 0.0825).toFixed(2));
  const total = Number((discountedSubtotal + shippingCost + estimatedTax).toFixed(2));

  const handleApplyPromo = () => {
    const code = promoCode.trim().toUpperCase();
    if (code === 'HARVEST20') {
      setAppliedPromo('HARVEST20');
      setPromoFeedback('Applied: 20% Launch Harvest discount.');
    } else if (!code) {
      setPromoFeedback('Enter code Harvest20 for 20% off your Launch Harvest order.');
    } else {
      setAppliedPromo(null);
      setPromoFeedback('Unrecognized code. Enter Harvest20 for 20% off.');
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (
      !form.fullName.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.address.trim() ||
      !form.city.trim() ||
      !form.postalCode.trim()
    ) {
      setErrorMsg('Please complete all required client contact and delivery fields.');
      return;
    }

    if (form.paymentMethod === 'card') {
      const digits = cardNumber.replace(/\D/g, '');
      if (digits.length < 12 || !cardExpiry.trim() || cardCvc.trim().length < 3) {
        setErrorMsg('Please enter valid card details or select Express / Pay on Delivery.');
        return;
      }
    }

    const orderItems = items
      .map((item) => {
        const product = getProductById(item.productId);
        if (!product) return null;
        return {
          productId: product.id,
          name: product.name,
          sku: product.sku,
          size: item.size,
          colorName: item.colorName,
          quantity: item.quantity,
          unitPrice: product.price,
          image: product.images[0],
        };
      })
      .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const newOrder: OrderRecord = {
      orderNumber: `BC-2026-${randomCode}`,
      createdAt: new Date().toISOString(),
      items: orderItems,
      subtotal,
      discount,
      shippingCost,
      tax: estimatedTax,
      total,
      shippingTier: form.shippingTier,
      paymentMethod: form.paymentMethod,
      customer: {
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        city: form.city.trim(),
        postalCode: form.postalCode.trim(),
        country: form.country.trim(),
      },
      giftBag: form.giftBag,
      giftNote: form.giftNote.trim() || undefined,
    };

    onCompleteOrder(newOrder);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-0 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Budderfly Collection Concierge Checkout"
    >
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="relative flex max-h-[100dvh] w-full max-w-[1080px] flex-col overflow-y-auto bg-white shadow-2xl sm:max-h-[94vh]"
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-black/10 bg-white px-5 py-4 sm:px-10">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <span className="font-serif text-sm font-normal tracking-[0.18em] text-[#141414] uppercase sm:text-lg sm:tracking-[0.22em]">
              BUDDERFLY COLLECTION
            </span>
            <span className="text-xs text-[#141414]/45">·</span>
            <span className="flex items-center gap-1.5 text-xs font-medium tracking-[0.08em] text-[#141414]/70 uppercase">
              <Lock className="h-3.5 w-3.5 text-[#1B4332]" aria-hidden="true" />
              <span className="hidden sm:inline">Secure Checkout</span>
              <span className="sm:hidden">Checkout</span>
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout"
            className="flex h-9 w-9 items-center justify-center text-[#141414]/70 transition-colors hover:text-[#14281D]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Post-Order Confirmation View */}
        {confirmedOrder ? (
          <div className="mx-auto w-full max-w-2xl px-6 py-12 sm:px-10">
            <div className="border border-[#14281D]/15 bg-white p-8 sm:p-10">
              <div className="flex items-center gap-3 text-[#1B4332]">
                <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                <p className="text-xs font-semibold tracking-[0.14em] uppercase">
                  Order #{confirmedOrder.orderNumber} Confirmed — Preparing Shipment
                </p>
              </div>

              <h2 className="mt-4 font-serif text-3xl font-medium text-[#14281D]">
                Thank you, {confirmedOrder.customer.fullName}.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#141414]/75">
                A detailed confirmation receipt has been prepared for{' '}
                <strong className="font-medium text-[#141414]">
                  {confirmedOrder.customer.email}
                </strong>
                . Your small-batch Budderfly Collection garments are undergoing final inspection
                before{' '}
                {confirmedOrder.shippingTier === 'express'
                  ? 'Next-Day Express Air'
                  : 'Standard Shipping'}{' '}
                dispatch.
              </p>

              <div className="mt-7 grid grid-cols-1 gap-6 border-y border-[#14281D]/12 py-6 text-xs sm:grid-cols-2">
                <div>
                  <p className="font-semibold tracking-[0.1em] text-[#141414]/60 uppercase">
                    Delivery Destination
                  </p>
                  <p className="mt-2 leading-relaxed text-[#141414]">
                    {confirmedOrder.customer.fullName}
                    <br />
                    {confirmedOrder.customer.address}
                    <br />
                    {confirmedOrder.customer.city}, {confirmedOrder.customer.postalCode}
                    <br />
                    {confirmedOrder.customer.country}
                    <br />
                    {confirmedOrder.customer.phone}
                  </p>
                </div>
                <div>
                  <p className="font-semibold tracking-[0.1em] text-[#141414]/60 uppercase">
                    Settlement & Packaging
                  </p>
                  <p className="mt-2 leading-relaxed text-[#141414]">
                    Method:{' '}
                    {confirmedOrder.paymentMethod === 'cod'
                      ? 'Pay on Delivery (Cash / Mobile Terminal)'
                      : confirmedOrder.paymentMethod === 'express'
                        ? 'Express Wallet Settled'
                        : 'Card Settled'}
                    <br />
                    Packaging:{' '}
                    {confirmedOrder.giftBag
                      ? 'Organic Cotton Dust Bag Included'
                      : 'Standard Plastic-Free Parcel'}
                    {confirmedOrder.giftNote && (
                      <>
                        <br />
                        Note: “{confirmedOrder.giftNote}”
                      </>
                    )}
                  </p>
                </div>
              </div>

              {/* Itemized Receipt */}
              <ul className="divide-y divide-[#14281D]/10 py-4">
                {confirmedOrder.items.map((item) => (
                  <li
                    key={`${item.productId}-${item.size}-${item.colorName}`}
                    className="flex items-center justify-between gap-4 py-3 text-sm"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-14 w-11 shrink-0 overflow-hidden bg-[#EFECE5]">
                        <ResilientImage
                          src={item.image.srcSm}
                          sizes="60px"
                          alt={item.image.alt}
                          focalPosition={item.image.focalPosition}
                        />
                      </div>
                      <div>
                        <p className="font-serif text-base font-medium text-[#14281D]">
                          {item.name}
                        </p>
                        <p className="text-xs text-[#141414]/60 tabular-nums">
                          {item.colorName} · Size {item.size} · Qty {item.quantity}
                        </p>
                      </div>
                    </div>
                    <span className="font-medium text-[#141414] tabular-nums">
                      ${(item.unitPrice * item.quantity).toFixed(2)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="space-y-2 border-t border-[#14281D]/15 pt-4 text-sm tabular-nums">
                <div className="flex justify-between text-[#141414]/70">
                  <span>Subtotal</span>
                  <span>${confirmedOrder.subtotal.toFixed(2)}</span>
                </div>
                {confirmedOrder.discount > 0 && (
                  <div className="flex justify-between text-[#1B4332]">
                    <span>Launch Harvest Promo (20%)</span>
                    <span>-${confirmedOrder.discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#141414]/70">
                  <span>Shipping</span>
                  <span>
                    {confirmedOrder.shippingCost === 0
                      ? 'Free Shipping'
                      : `$${confirmedOrder.shippingCost.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-[#141414]/70">
                  <span>Estimated Tax</span>
                  <span>${confirmedOrder.tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between border-t border-[#14281D]/12 pt-3 font-serif text-xl font-medium text-[#14281D]">
                  <span>Total Settled</span>
                  <span>${confirmedOrder.total.toFixed(2)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="mt-8 flex min-h-[46px] w-full items-center justify-center bg-[#14281D] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#FAF8F4] uppercase transition-colors hover:bg-[#1E3B2B]"
              >
                Return to Budderfly Collection
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Column: Client & Settlement Form */}
            <div className="space-y-8 p-6 sm:p-10 lg:col-span-7">
              {errorMsg && (
                <div
                  role="alert"
                  className="border border-[#7F1D1D]/30 bg-[#FEF2F2] px-4 py-3 text-xs font-medium text-[#7F1D1D]"
                >
                  {errorMsg}
                </div>
              )}

              {/* 1. Shipping Details */}
              <section>
                <h2 className="font-serif text-2xl font-medium text-[#14281D]">
                  01. Shipping Details
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-medium tracking-[0.1em] text-[#141414]/70 uppercase">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Jordan Mercer"
                      className="mt-1.5 min-h-[42px] w-full border border-[#14281D]/20 bg-white px-3.5 text-sm text-[#141414] focus:border-[#14281D] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium tracking-[0.1em] text-[#141414]/70 uppercase">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="jordan@atelier.com"
                      className="mt-1.5 min-h-[42px] w-full border border-[#14281D]/20 bg-white px-3.5 text-sm text-[#141414] focus:border-[#14281D] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium tracking-[0.1em] text-[#141414]/70 uppercase">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+1 (212) 555-0194"
                      className="mt-1.5 min-h-[42px] w-full border border-[#14281D]/20 bg-white px-3.5 text-sm text-[#141414] focus:border-[#14281D] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-medium tracking-[0.1em] text-[#141414]/70 uppercase">
                      Street Address *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      placeholder="725 Madison Avenue, Apt 4B"
                      className="mt-1.5 min-h-[42px] w-full border border-[#14281D]/20 bg-white px-3.5 text-sm text-[#141414] focus:border-[#14281D] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium tracking-[0.1em] text-[#141414]/70 uppercase">
                      City *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      placeholder="New York"
                      className="mt-1.5 min-h-[42px] w-full border border-[#14281D]/20 bg-white px-3.5 text-sm text-[#141414] focus:border-[#14281D] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium tracking-[0.1em] text-[#141414]/70 uppercase">
                      Postal Code *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.postalCode}
                      onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                      placeholder="10065"
                      className="mt-1.5 min-h-[42px] w-full border border-[#14281D]/20 bg-white px-3.5 text-sm text-[#141414] focus:border-[#14281D] focus:outline-none"
                    />
                  </div>
                </div>
              </section>

              {/* 2. Shipping Method */}
              <section className="border-t border-[#14281D]/12 pt-7">
                <h2 className="font-serif text-2xl font-medium text-[#14281D]">
                  02. Shipping Method
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {(
                    [
                      {
                        id: 'standard' as ShippingTier,
                        label: 'Standard Shipping',
                        eta: '3–5 Business Days',
                        price:
                          discountedSubtotal >= FREE_SHIPPING_THRESHOLD
                            ? 'Free Shipping'
                            : '$14.00',
                      },
                      {
                        id: 'express' as ShippingTier,
                        label: 'Next-Day Express Air',
                        eta: '1–2 Business Days',
                        price: '$24.00',
                      },
                    ] as const
                  ).map((tier) => {
                    const selected = form.shippingTier === tier.id;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setForm({ ...form, shippingTier: tier.id })}
                        className={`flex items-start justify-between border p-4 text-left transition-colors ${
                          selected
                            ? 'border-[#14281D] bg-white ring-1 ring-[#14281D]'
                            : 'border-[#14281D]/18 bg-white/65 hover:border-[#14281D]/50'
                        }`}
                      >
                        <div>
                          <p className="text-xs font-semibold tracking-[0.06em] text-[#14281D] uppercase">
                            {tier.label}
                          </p>
                          <p className="mt-1 text-xs text-[#141414]/65">{tier.eta}</p>
                        </div>
                        <span className="text-xs font-semibold text-[#14281D] tabular-nums">
                          {tier.price}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* 3. Payment Method */}
              <section className="border-t border-[#14281D]/12 pt-7">
                <h2 className="font-serif text-2xl font-medium text-[#14281D]">
                  03. Payment Method
                </h2>

                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {(
                    [
                      { id: 'card' as PaymentMethod, label: 'Credit or Debit Card', icon: CreditCard },
                      { id: 'express' as PaymentMethod, label: 'Express Pay', icon: ShieldCheck },
                      { id: 'cod' as PaymentMethod, label: 'Pay on Delivery', icon: Truck },
                    ] as const
                  ).map((method) => {
                    const Icon = method.icon;
                    const active = form.paymentMethod === method.id;
                    return (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => setForm({ ...form, paymentMethod: method.id })}
                        className={`flex min-h-[44px] items-center justify-center gap-2 border px-3 py-2.5 text-xs font-medium tracking-[0.06em] uppercase transition-colors ${
                          active
                            ? 'border-[#14281D] bg-[#14281D] text-[#FAF8F4]'
                            : 'border-[#14281D]/20 bg-white text-[#141414] hover:border-[#14281D]'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{method.label}</span>
                      </button>
                    );
                  })}
                </div>

                {form.paymentMethod === 'card' && (
                  <div className="mt-4 grid grid-cols-1 gap-3 border border-[#14281D]/12 bg-white p-4 sm:grid-cols-4">
                    <div className="sm:col-span-2">
                      <label className="block text-[11px] font-medium tracking-[0.08em] text-[#141414]/65 uppercase">
                        Card Number
                      </label>
                      <input
                        type="text"
                        inputMode="numeric"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        placeholder="4242 •••• •••• 4242"
                        className="mt-1 min-h-[40px] w-full border border-[#14281D]/20 px-3 text-sm tabular-nums focus:border-[#14281D] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium tracking-[0.08em] text-[#141414]/65 uppercase">
                        Expiry
                      </label>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="09 / 29"
                        className="mt-1 min-h-[40px] w-full border border-[#14281D]/20 px-3 text-sm tabular-nums focus:border-[#14281D] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium tracking-[0.08em] text-[#141414]/65 uppercase">
                        CVC
                      </label>
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={4}
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value)}
                        placeholder="842"
                        className="mt-1 min-h-[40px] w-full border border-[#14281D]/20 px-3 text-sm tabular-nums focus:border-[#14281D] focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                {form.paymentMethod === 'express' && (
                  <p className="mt-3 border border-[#14281D]/12 bg-white p-4 text-xs leading-relaxed text-[#141414]/75">
                    One-click Express Wallet authorized for immediate dispatch upon clicking{' '}
                    <strong className="text-[#14141D]">Complete Order</strong>.
                  </p>
                )}

                {form.paymentMethod === 'cod' && (
                  <p className="mt-3 border border-[#14281D]/12 bg-white p-4 text-xs leading-relaxed text-[#141414]/75">
                    Pay on Delivery (COD): Settle{' '}
                    <strong className="text-[#14141D] tabular-nums">${total.toFixed(2)}</strong>{' '}
                    directly upon delivery handoff via cash or mobile terminal.
                  </p>
                )}
              </section>

              {/* 4. Atelier Packaging */}
              <section className="border-t border-[#14281D]/12 pt-6">
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    checked={form.giftBag}
                    onChange={(e) => setForm({ ...form, giftBag: e.target.checked })}
                    className="mt-0.5 h-4 w-4 accent-[#14281D]"
                  />
                  <div>
                    <span className="flex items-center gap-1.5 text-xs font-semibold tracking-[0.06em] text-[#14281D] uppercase">
                      <Package className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Free Organic Garment Dust Bag</span>
                    </span>
                    <span className="mt-0.5 block text-xs text-[#141414]/65">
                      Include reusable unbleached cotton storage bag & sealed Budderfly Collection
                      card.
                    </span>
                  </div>
                </label>

                <input
                  type="text"
                  value={form.giftNote}
                  onChange={(e) => setForm({ ...form, giftNote: e.target.value })}
                  placeholder="Optional handwritten note for the parcel..."
                  className="mt-3 min-h-[40px] w-full border border-[#14281D]/18 bg-white px-3.5 text-xs text-[#141414] focus:border-[#14281D] focus:outline-none"
                />
              </section>
            </div>

            {/* Right Column: Sticky Order Summary */}
            <aside className="border-t border-black/10 bg-[#F7F6F2] p-6 sm:p-10 lg:col-span-5 lg:border-t-0 lg:border-l">
              <h3 className="font-serif text-2xl font-light text-[#141414]">
                Order Summary
              </h3>

              <ul className="mt-5 divide-y divide-[#14281D]/10">
                {items.map((item) => {
                  const product = getProductById(item.productId);
                  if (!product) return null;
                  return (
                    <li key={item.key} className="flex items-center gap-3.5 py-3.5">
                      <div className="h-18 w-14 shrink-0 overflow-hidden bg-white">
                        <ResilientImage
                          src={product.images[0].srcSm}
                          sizes="64px"
                          alt={product.images[0].alt}
                          focalPosition={product.images[0].focalPosition}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-serif text-base font-medium text-[#14281D]">
                          {product.name}
                        </p>
                        <p className="text-xs text-[#141414]/65 tabular-nums">
                          {item.colorName} · {item.size} · Qty {item.quantity}
                        </p>
                      </div>
                      <span className="shrink-0 text-sm font-medium text-[#141414] tabular-nums">
                        ${(product.price * item.quantity).toFixed(2)}
                      </span>
                    </li>
                  );
                })}
              </ul>

              {/* Promo Code */}
              <div className="mt-6 border-t border-[#14281D]/12 pt-5">
                <label className="block text-[11px] font-medium tracking-[0.1em] text-[#141414]/70 uppercase">
                  Launch Harvest Promo Code
                </label>
                <div className="mt-2 flex gap-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Harvest20"
                    className="min-h-[40px] flex-1 border border-[#14281D]/20 bg-white px-3 text-xs focus:border-[#14281D] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="min-h-[40px] border border-[#14281D] bg-white px-4 text-xs font-medium tracking-[0.1em] text-[#14281D] uppercase transition-colors hover:bg-[#14281D] hover:text-white"
                  >
                    Apply
                  </button>
                </div>
                {promoFeedback && (
                  <p className="mt-2 text-xs text-[#1B4332]">{promoFeedback}</p>
                )}
              </div>

              {/* Totals */}
              <div className="mt-6 space-y-2.5 border-t border-[#14281D]/12 pt-5 text-sm tabular-nums">
                <div className="flex justify-between text-[#141414]/75">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[#1B4332]">
                    <span>Launch Harvest Promo (20%)</span>
                    <span>-${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#141414]/75">
                  <span>Shipping</span>
                  <span>
                    {shippingCost === 0 ? 'Free Shipping' : `$${shippingCost.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-[#141414]/75">
                  <span>Estimated Tax</span>
                  <span>${estimatedTax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between border-t border-[#14281D]/15 pt-3 font-serif text-2xl font-medium text-[#14281D]">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 flex min-h-[50px] w-full items-center justify-center bg-[#102017] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#1B3527] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102017]"
              >
                Complete Order — ${total.toFixed(2)}
              </button>
            </aside>
          </form>
        )}
      </motion.div>
    </div>
  );
}
