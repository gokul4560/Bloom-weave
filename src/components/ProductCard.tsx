import React, { useState } from 'react';
import { Product } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: Product;
  variant: 'featured' | 'new-arrival';
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onQuickAdd: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  variant,
  isWishlisted,
  onToggleWishlist,
  onQuickAdd,
  onQuickView,
}) => {
  const [addedFeedback, setAddedFeedback] = useState(false);

  const handleQuickAddClick = () => {
    onQuickAdd(product);
    setAddedFeedback(true);
    window.setTimeout(() => {
      setAddedFeedback(false);
    }, 1400);
  };

  const isArrival = variant === 'new-arrival';

  return (
    <article className="group bg-surface p-4 rounded-md border border-outline-variant flex flex-col justify-between gap-4 h-full">
      <div className={`flex flex-col ${isArrival ? 'gap-3' : 'gap-3.5'}`}>
        <div
          className={`relative aspect-[3/4] w-full overflow-hidden bg-surface-container ${
            isArrival ? 'rounded-md border border-outline-variant' : 'rounded-sm'
          }`}
        >
          <button
            type="button"
            onClick={() => onQuickView(product)}
            aria-label={`Inspect ${product.name}`}
            className="w-full h-full block text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-deep"
          >
            <ResilientImage
              src={product.image}
              alt={product.alt}
              fallbackLabel={product.name}
              className="w-full h-full object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105"
            />
          </button>

          {product.discountBadge && !isArrival && (
            <span className="absolute top-3 left-3 inline-flex items-center px-2.5 py-1 rounded-sm bg-dusty-rose-tint text-on-accent font-label text-label-md pointer-events-none">
              {product.discountBadge}
            </span>
          )}

          {product.badgeText && isArrival && (
            <span className="absolute top-3 left-3 inline-flex items-center px-2.5 py-1 rounded-sm bg-sage-tint text-on-primary font-label text-label-md pointer-events-none">
              {product.badgeText}
            </span>
          )}

          <button
            type="button"
            aria-label={
              isWishlisted
                ? `Remove ${product.name} from wishlist`
                : `Add ${product.name} to wishlist`
            }
            aria-pressed={isWishlisted}
            onClick={() => onToggleWishlist(product.id)}
            className={`absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-full border border-outline-variant transition-colors duration-state-change ${
              isWishlisted
                ? 'bg-dusty-rose-tint text-on-accent'
                : 'bg-surface text-on-surface hover:bg-dusty-rose-tint hover:text-on-accent'
            }`}
          >
            <span
              className="material-symbols-outlined text-title-md"
              style={{ fontVariationSettings: isWishlisted ? "'FILL' 1" : "'FILL' 0" }}
              aria-hidden="true"
            >
              favorite
            </span>
          </button>
        </div>

        <header className={`flex flex-col ${isArrival ? 'gap-1' : 'gap-1.5'}`}>
          {isArrival ? (
            <>
              <button
                type="button"
                onClick={() => onQuickView(product)}
                className="text-left hover:text-primary-deep transition-colors"
              >
                <h3 className="font-title text-title-md text-on-surface">{product.name}</h3>
              </button>
              <p className="font-mono text-mono-md text-on-surface tabular-nums">
                ${product.price.toFixed(2)}
              </p>
            </>
          ) : (
            <>
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onQuickView(product)}
                  className="text-left hover:text-primary-deep transition-colors"
                >
                  <h3 className="font-title text-title-md text-on-surface">{product.name}</h3>
                </button>
                <div className="inline-flex items-center gap-1 shrink-0">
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
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-mono-md text-on-surface tabular-nums">
                  ${product.price.toFixed(2)}
                </span>
                {product.originalPrice && (
                  <span className="font-mono text-body-sm text-on-surface-variant line-through tabular-nums">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>
            </>
          )}
        </header>
      </div>

      <footer>
        <button
          type="button"
          onClick={handleQuickAddClick}
          className={`w-full inline-flex items-center justify-center gap-2 border px-4 py-2.5 rounded-sm font-label text-label-md transition-colors duration-state-change whitespace-nowrap ${
            addedFeedback
              ? 'bg-primary-deep text-on-primary-deep border-primary-deep'
              : 'bg-surface-container text-on-surface border-outline-variant hover:bg-primary-deep hover:text-on-primary-deep hover:border-primary-deep'
          }`}
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            {addedFeedback ? 'check' : 'shopping_bag'}
          </span>
          <span>{addedFeedback ? 'Added to Bag' : 'Quick Add to Cart'}</span>
        </button>
      </footer>
    </article>
  );
};
