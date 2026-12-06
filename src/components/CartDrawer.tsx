import React, { useState } from 'react';
import { Product } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

export interface CartItem {
  key: string;
  product: Product;
  variant: string;
  quantity: number;
  giftNote?: string;
}

export interface OrderRecord {
  orderNumber: string;
  date: string;
  total: number;
  itemsSummary: string;
  recipient: string;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onPlaceOrder: (order: OrderRecord) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onPlaceOrder,
}) => {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const freeShippingThreshold = 150;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const shippingFee = subtotal === 0 || subtotal >= freeShippingThreshold ? 0 : 12;
  const total = subtotal + shippingFee;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const orderNumber = `BW-${Math.floor(1040 + Math.random() * 900)}`;
    const record: OrderRecord = {
      orderNumber,
      date: 'Today · Preparing Dispatch',
      total,
      itemsSummary: items.map((i) => `${i.quantity}× ${i.product.name}`).join(', '),
      recipient: customerName.trim() || 'Atelier Guest',
    };
    setConfirmedOrder(record);
    onPlaceOrder(record);
    setStep('confirmed');
    setCustomerName('');
    setCustomerEmail('');
    setDeliveryAddress('');
  };

  const handleClose = () => {
    if (step === 'confirmed') {
      setStep('bag');
      setConfirmedOrder(null);
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-dark-charcoal/45"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div className="fixed inset-0" onClick={handleClose} aria-hidden="true" />
      <aside className="relative z-10 w-full max-w-md bg-surface border-l border-outline-variant h-full flex flex-col">
        {/* Drawer Header */}
        <div className="px-6 py-5 border-b border-outline-variant flex items-center justify-between gap-4 bg-surface">
          <div className="flex items-center gap-2.5">
            <span className="material-symbols-outlined text-title-lg text-primary-deep" aria-hidden="true">
              shopping_bag
            </span>
            <h2 className="font-headline text-headline-sm text-on-surface">
              {step === 'bag' && 'Your Shopping Bag'}
              {step === 'checkout' && 'Express Checkout'}
              {step === 'confirmed' && 'Order Confirmed'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close shopping bag"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full text-on-surface hover:bg-surface-container transition-colors"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {step === 'confirmed' && confirmedOrder ? (
            <div className="flex flex-col gap-5 py-6">
              <div className="w-12 h-12 rounded-full bg-sage-tint text-on-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                  check
                </span>
              </div>
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-md text-primary-deep uppercase tracking-widest">
                  Order #{confirmedOrder.orderNumber} Confirmed
                </span>
                <h3 className="font-headline text-headline-md text-on-surface">
                  Preparing Atelier Dispatch
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  Thank you, {confirmedOrder.recipient}. Our florists and stylists are carefully conditioning your stems and wrapping your parcel.
                </p>
              </div>
              <div className="bg-surface-container border border-outline-variant rounded-md p-4 flex flex-col gap-2">
                <div className="flex items-center justify-between text-body-md">
                  <span className="text-on-surface-variant">Summary</span>
                  <span className="font-mono tabular-nums text-on-surface">
                    ${confirmedOrder.total.toFixed(2)}
                  </span>
                </div>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {confirmedOrder.itemsSummary}
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="w-full bg-primary-deep text-on-primary-deep py-3 rounded-sm font-label text-label-lg hover:bg-on-primary transition-colors"
              >
                Continue Browsing
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-4 py-12">
              <div className="w-14 h-14 rounded-full bg-surface-container border border-outline-variant flex items-center justify-center text-primary-deep">
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                  local_florist
                </span>
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-headline text-headline-sm text-on-surface">Your bag is empty</h3>
                <p className="font-body text-body-md text-on-surface-variant max-w-xs">
                  Explore seasonal blooms, silk essentials, and curated gift sets to begin your parcel.
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="bg-primary-deep text-on-primary-deep px-6 py-3 rounded-sm font-label text-label-md hover:bg-on-primary transition-colors"
              >
                Explore Collection
              </button>
            </div>
          ) : step === 'bag' ? (
            <div className="flex flex-col gap-5">
              {/* Complimentary Shipping Meter */}
              <div className="bg-surface-container border border-outline-variant rounded-md p-3.5 flex flex-col gap-2">
                <p className="font-body text-body-sm text-on-surface">
                  {remainingForFreeShipping === 0
                    ? 'Complimentary insured same-day floral & wardrobe courier unlocked.'
                    : `Add $${remainingForFreeShipping.toFixed(2)} more for complimentary insured courier delivery.`}
                </p>
                <div className="w-full h-1.5 bg-outline-variant rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary-deep transition-all duration-state-change"
                    style={{
                      width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%`,
                    }}
                  />
                </div>
              </div>

              {/* Line Items */}
              <ul className="flex flex-col divide-y divide-outline-variant">
                {items.map((item) => (
                  <li key={item.key} className="py-4 flex gap-4">
                    <div className="w-20 h-24 rounded-sm overflow-hidden bg-surface-container border border-outline-variant shrink-0">
                      <ResilientImage
                        src={item.product.image}
                        alt={item.product.alt}
                        fallbackLabel={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="font-title text-title-md text-on-surface truncate">
                            {item.product.name}
                          </h3>
                          <p className="font-body text-body-sm text-on-surface-variant">
                            {item.variant}
                          </p>
                          {item.giftNote && (
                            <p className="font-body text-body-sm text-primary-deep mt-1 italic truncate">
                              Note: &ldquo;{item.giftNote}&rdquo;
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`Remove ${item.product.name}`}
                          className="text-on-surface-variant hover:text-error transition-colors p-1"
                        >
                          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                            delete_outline
                          </span>
                        </button>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <div className="inline-flex items-center border border-outline-variant rounded-sm bg-surface-container">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.key, -1)}
                            aria-label={`Decrease quantity of ${item.product.name}`}
                            className="w-8 h-8 inline-flex items-center justify-center text-on-surface hover:bg-surface-container-high transition-colors"
                          >
                            -
                          </button>
                          <span className="w-8 text-center font-mono text-mono-md tabular-nums text-on-surface">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.key, 1)}
                            aria-label={`Increase quantity of ${item.product.name}`}
                            className="w-8 h-8 inline-flex items-center justify-center text-on-surface hover:bg-surface-container-high transition-colors"
                          >
                            +
                          </button>
                        </div>
                        <span className="font-mono text-mono-md tabular-nums text-on-surface">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="flex flex-col gap-4">
              <button
                type="button"
                onClick={() => setStep('bag')}
                className="inline-flex items-center gap-1 font-label text-label-md text-primary-deep hover:underline w-fit"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_back
                </span>
                <span>Back to Bag</span>
              </button>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="checkout-name" className="font-label text-label-md text-on-surface">
                  Full Name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Sophia Castellano"
                  className="bg-surface-container border border-outline-variant rounded-sm px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-primary-deep focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="checkout-email" className="font-label text-label-md text-on-surface">
                  Email for Courier Updates
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="sophia@example.com"
                  className="bg-surface-container border border-outline-variant rounded-sm px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-primary-deep focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="checkout-address" className="font-label text-label-md text-on-surface">
                  Delivery Address &amp; Postal Code
                </label>
                <textarea
                  id="checkout-address"
                  required
                  rows={3}
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  placeholder="2410 Pacific Ave, San Francisco, CA 94115"
                  className="bg-surface-container border border-outline-variant rounded-sm px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-primary-deep focus:outline-none"
                />
              </div>

              <div className="bg-surface-container border border-outline-variant rounded-md p-4 flex flex-col gap-2 mt-2">
                <div className="flex justify-between font-body text-body-md text-on-surface-variant">
                  <span>Subtotal</span>
                  <span className="font-mono tabular-nums">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-body text-body-md text-on-surface-variant">
                  <span>Insured Courier</span>
                  <span className="font-mono tabular-nums">
                    {shippingFee === 0 ? 'Complimentary' : `$${shippingFee.toFixed(2)}`}
                  </span>
                </div>
                <div className="border-t border-outline-variant pt-2 flex justify-between font-title text-title-md text-on-surface">
                  <span>Total</span>
                  <span className="font-mono tabular-nums">${total.toFixed(2)}</span>
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && step !== 'confirmed' && (
          <div className="p-6 border-t border-outline-variant bg-surface-container flex flex-col gap-3">
            {step === 'bag' ? (
              <>
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-md text-on-surface-variant">Subtotal</span>
                  <span className="font-mono text-title-md text-on-surface tabular-nums">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Handwritten linen gift note &amp; protective hydration wrap included.
                </p>
                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="w-full bg-primary-deep text-on-primary-deep py-3.5 rounded-sm font-label text-label-lg hover:bg-on-primary transition-colors"
                >
                  Proceed to Checkout
                </button>
              </>
            ) : (
              <button
                type="submit"
                form="checkout-form"
                className="w-full bg-primary-deep text-on-primary-deep py-3.5 rounded-sm font-label text-label-lg hover:bg-on-primary transition-colors"
              >
                Place Order (${total.toFixed(2)})
              </button>
            )}
          </div>
        )}
      </aside>
    </div>
  );
};
