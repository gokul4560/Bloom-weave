import React from 'react';
import { Product } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface WishlistDrawerProps {
  isOpen: boolean;
  items: Product[];
  onClose: () => void;
  onRemove: (productId: string) => void;
  onMoveToBag: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onRemove,
  onMoveToBag,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-dark-charcoal/45"
      role="dialog"
      aria-modal="true"
      aria-label="Saved Wishlist"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <aside className="relative z-10 w-full max-w-md bg-surface border-l border-outline-variant h-full flex flex-col">
        <div className="px-6 py-5 border-b border-outline-variant flex items-center justify-between gap-4 bg-surface">
          <div className="flex items-center gap-2.5">
            <span
              className="material-symbols-outlined text-title-lg text-on-accent"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              favorite
            </span>
            <h2 className="font-headline text-headline-sm text-on-surface">Saved Wishlist</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full text-on-surface hover:bg-surface-container transition-colors"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-4 py-12">
              <div className="w-14 h-14 rounded-full bg-dusty-rose-tint text-on-accent flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                  favorite_border
                </span>
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-headline text-headline-sm text-on-surface">
                  No saved favourites yet
                </h3>
                <p className="font-body text-body-md text-on-surface-variant max-w-xs">
                  Tap the heart icon on any floral arrangement or garment to curate your personal edit.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="bg-primary-deep text-on-primary-deep px-6 py-3 rounded-sm font-label text-label-md hover:bg-on-primary transition-colors"
              >
                Browse Picks
              </button>
            </div>
          ) : (
            <ul className="flex flex-col divide-y divide-outline-variant">
              {items.map((product) => (
                <li key={product.id} className="py-4 flex gap-4">
                  <div className="w-20 h-24 rounded-sm overflow-hidden bg-surface-container border border-outline-variant shrink-0">
                    <ResilientImage
                      src={product.image}
                      alt={product.alt}
                      fallbackLabel={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="font-title text-title-md text-on-surface truncate">
                          {product.name}
                        </h3>
                        <p className="font-mono text-mono-md text-on-surface tabular-nums mt-0.5">
                          ${product.price.toFixed(2)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(product.id)}
                        aria-label={`Remove ${product.name} from wishlist`}
                        className="text-on-surface-variant hover:text-error transition-colors p-1"
                      >
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          close
                        </span>
                      </button>
                    </div>
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => onMoveToBag(product)}
                        className="w-full inline-flex items-center justify-center gap-1.5 bg-surface-container border border-outline-variant text-on-surface py-2 px-3 rounded-sm font-label text-label-md hover:bg-primary-deep hover:text-on-primary-deep hover:border-primary-deep transition-colors"
                      >
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          shopping_bag
                        </span>
                        <span>Move to Bag</span>
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
};
