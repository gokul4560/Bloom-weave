import React, { useState, useEffect } from 'react';
import { CATEGORY_LABELS, Product } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface ProductQuickViewModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onAddToBag: (product: Product, variant: string, giftNote?: string) => void;
  onToggleWishlist: (productId: string) => void;
}

export const ProductQuickViewModal: React.FC<ProductQuickViewModalProps> = ({
  product,
  isWishlisted,
  onClose,
  onAddToBag,
  onToggleWishlist,
}) => {
  const [selectedVariant, setSelectedVariant] = useState('');
  const [giftNote, setGiftNote] = useState('');

  useEffect(() => {
    if (product) {
      setSelectedVariant(product.variants[0] || 'Standard');
      setGiftNote('');
    }
  }, [product]);

  if (!product) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddToBag(product, selectedVariant || product.variants[0], giftNote.trim() || undefined);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-dark-charcoal/50"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-3xl bg-surface border border-outline-variant rounded-md overflow-hidden shadow-lg grid grid-cols-1 md:grid-cols-12 max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product preview"
          className="absolute top-4 right-4 z-20 inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface/90 border border-outline-variant text-on-surface hover:bg-surface-container transition-colors"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            close
          </span>
        </button>

        {/* Image Column */}
        <div className="md:col-span-5 bg-surface-container aspect-[3/4] md:aspect-auto md:h-full">
          <ResilientImage
            src={product.image}
            alt={product.alt}
            fallbackLabel={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Details & Purchase Form Column */}
        <form onSubmit={handleSubmit} className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2 pr-8">
              <span className="font-label text-label-md text-primary-deep uppercase tracking-widest">
                {CATEGORY_LABELS[product.category]}
              </span>
              <div className="inline-flex items-center gap-1">
                <span
                  className="material-symbols-outlined text-title-md text-gold"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  star
                </span>
                <span className="font-mono text-mono-md text-on-surface tabular-nums">
                  {product.rating.toFixed(1)}
                </span>
              </div>
            </div>

            <div>
              <h2 className="font-headline text-headline-md text-on-surface text-balance">
                {product.name}
              </h2>
              <div className="flex items-baseline gap-3 mt-2">
                <span className="font-mono text-title-lg text-on-surface tabular-nums">
                  ${product.price.toFixed(2)}
                </span>
                {product.originalPrice && (
                  <span className="font-mono text-body-md text-on-surface-variant line-through tabular-nums">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>
            </div>

            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {product.description}
            </p>

            <ul className="flex flex-col gap-1.5 border-t border-b border-outline-variant py-3">
              {product.details.map((detail) => (
                <li
                  key={detail}
                  className="flex items-center gap-2 font-body text-body-sm text-on-surface"
                >
                  <span className="material-symbols-outlined text-title-md text-primary-deep" aria-hidden="true">
                    check
                  </span>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>

            {/* Variant Selector */}
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-md text-on-surface">Select Option</span>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant) => {
                  const active = selectedVariant === variant;
                  return (
                    <button
                      key={variant}
                      type="button"
                      onClick={() => setSelectedVariant(variant)}
                      className={`px-3.5 py-2 rounded-sm font-label text-label-md border transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-primary-deep text-on-primary-deep border-primary-deep'
                          : 'bg-surface-container text-on-surface border-outline-variant hover:border-primary-deep'
                      }`}
                    >
                      {variant}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Handwritten Gift Note */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="quickview-gift-note" className="font-label text-label-md text-on-surface">
                Handwritten Linen Gift Note (Optional)
              </label>
              <input
                id="quickview-gift-note"
                type="text"
                value={giftNote}
                onChange={(e) => setGiftNote(e.target.value)}
                placeholder="Wishing you a sunlit spring..."
                maxLength={120}
                className="bg-surface-container border border-outline-variant rounded-sm px-3.5 py-2 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary-deep focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 inline-flex items-center justify-center gap-2 bg-primary-deep text-on-primary-deep px-6 py-3.5 rounded-sm font-label text-label-lg hover:bg-on-primary transition-colors whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                shopping_bag
              </span>
              <span>Add to Bag</span>
            </button>
            <button
              type="button"
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
              onClick={() => onToggleWishlist(product.id)}
              className={`inline-flex items-center justify-center w-12 h-12 rounded-sm border border-outline-variant transition-colors shrink-0 ${
                isWishlisted
                  ? 'bg-dusty-rose-tint text-on-accent'
                  : 'bg-surface-container text-on-surface hover:bg-dusty-rose-tint hover:text-on-accent'
              }`}
            >
              <span
                className="material-symbols-outlined text-title-lg"
                style={{ fontVariationSettings: isWishlisted ? "'FILL' 1" : "'FILL' 0" }}
                aria-hidden="true"
              >
                favorite
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
