import React, { useState } from 'react';
import { BrandLogo } from './BrandLogo';
import { CategorySlug, CollectionSlug } from '../data/catalog';

interface HeaderProps {
  cartCount: number;
  wishlistCount: number;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectCategory: (category: CategorySlug) => void;
  onSelectCollection: (collection: CollectionSlug) => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenAccount: () => void;
  onResetFilters: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  wishlistCount,
  searchQuery,
  onSearchChange,
  onSelectCategory,
  onSelectCollection,
  onOpenCart,
  onOpenWishlist,
  onOpenAccount,
  onResetFilters,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCategoryPick = (category: CategorySlug) => {
    onSelectCategory(category);
    scrollToSection('featured');
  };

  const handleCollectionPick = (collection: CollectionSlug) => {
    onSelectCollection(collection);
    scrollToSection('featured');
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    scrollToSection('featured');
  };

  return (
    <header className="sticky top-0 z-40 bg-surface border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="h-20 flex items-center justify-between gap-4">
          {/* Mobile Hamburger */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex items-center justify-center w-10 h-10 rounded-sm text-on-surface hover:bg-surface-container transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>

          {/* Left: BloomWeave Logo */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onResetFilters();
              scrollToSection('top');
            }}
            className="inline-flex items-center gap-2.5 group shrink-0 whitespace-nowrap"
          >
            <BrandLogo
              size={28}
              className="text-primary-deep transition-transform duration-state-change group-hover:scale-105"
            />
            <span className="font-headline text-headline-sm text-on-surface tracking-tight">
              BloomWeave
            </span>
          </a>

          {/* Center Navigation (Desktop) */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                onResetFilters();
                scrollToSection('top');
              }}
              className="font-label text-label-lg text-on-surface hover:text-primary-deep transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              Home
            </a>

            {/* Shop Dropdown */}
            <div className="relative group">
              <button
                type="button"
                aria-haspopup="true"
                onClick={() => handleCategoryPick('all')}
                className="inline-flex items-center gap-1 font-label text-label-lg text-on-surface hover:text-primary-deep transition-colors duration-state-change py-2 whitespace-nowrap shrink-0"
              >
                <span>Shop</span>
                <span
                  className="material-symbols-outlined text-title-md transition-transform duration-state-change group-hover:rotate-180"
                  aria-hidden="true"
                >
                  expand_more
                </span>
              </button>
              <div className="invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-state-change absolute left-0 top-full pt-2 w-56 z-50">
                <div className="bg-surface border border-outline-variant rounded-md p-2 shadow-sm flex flex-col gap-0.5">
                  <button
                    type="button"
                    onClick={() => handleCategoryPick('all')}
                    className="text-left px-3 py-2 rounded-sm font-body text-body-md text-on-surface hover:bg-surface-container transition-colors"
                  >
                    All Products
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCategoryPick('fresh-flowers')}
                    className="text-left px-3 py-2 rounded-sm font-body text-body-md text-on-surface hover:bg-surface-container transition-colors"
                  >
                    Fresh Flowers
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCategoryPick('flower-bouquets')}
                    className="text-left px-3 py-2 rounded-sm font-body text-body-md text-on-surface hover:bg-surface-container transition-colors"
                  >
                    Flower Bouquets
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCategoryPick('womens-clothing')}
                    className="text-left px-3 py-2 rounded-sm font-body text-body-md text-on-surface hover:bg-surface-container transition-colors"
                  >
                    Women&apos;s Clothing
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('new-arrivals')}
                    className="text-left px-3 py-2 rounded-sm font-body text-body-md text-on-surface hover:bg-surface-container transition-colors"
                  >
                    New Arrivals
                  </button>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleCategoryPick('fresh-flowers')}
              className="font-label text-label-lg text-on-surface hover:text-primary-deep transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              Flowers
            </button>
            <button
              type="button"
              onClick={() => handleCategoryPick('womens-clothing')}
              className="font-label text-label-lg text-on-surface hover:text-primary-deep transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              Clothing
            </button>

            {/* Collections Dropdown */}
            <div className="relative group">
              <button
                type="button"
                aria-haspopup="true"
                onClick={() => scrollToSection('featured')}
                className="inline-flex items-center gap-1 font-label text-label-lg text-on-surface hover:text-primary-deep transition-colors duration-state-change py-2 whitespace-nowrap shrink-0"
              >
                <span>Collections</span>
                <span
                  className="material-symbols-outlined text-title-md transition-transform duration-state-change group-hover:rotate-180"
                  aria-hidden="true"
                >
                  expand_more
                </span>
              </button>
              <div className="invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-state-change absolute left-0 top-full pt-2 w-56 z-50">
                <div className="bg-surface border border-outline-variant rounded-md p-2 shadow-sm flex flex-col gap-0.5">
                  <button
                    type="button"
                    onClick={() => handleCollectionPick('spring-atelier')}
                    className="text-left px-3 py-2 rounded-sm font-body text-body-md text-on-surface hover:bg-surface-container transition-colors"
                  >
                    Spring Atelier
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCollectionPick('botanical-silk')}
                    className="text-left px-3 py-2 rounded-sm font-body text-body-md text-on-surface hover:bg-surface-container transition-colors"
                  >
                    Botanical Silk Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCollectionPick('gifts')}
                    className="text-left px-3 py-2 rounded-sm font-body text-body-md text-on-surface hover:bg-surface-container transition-colors"
                  >
                    Gift Collections
                  </button>
                </div>
              </div>
            </div>

            <a
              href="#brand-story"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('brand-story');
              }}
              className="font-label text-label-lg text-on-surface hover:text-primary-deep transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              About Us
            </a>
            <a
              href="#footer"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('footer');
              }}
              className="font-label text-label-lg text-on-surface hover:text-primary-deep transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          {/* Right Utility Icons */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              aria-label="Search BloomWeave"
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen((prev) => !prev)}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface hover:bg-surface-container transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                {searchOpen ? 'close' : 'search'}
              </span>
            </button>

            <button
              type="button"
              aria-label="Account"
              onClick={onOpenAccount}
              className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface hover:bg-surface-container transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                person
              </span>
            </button>

            <button
              type="button"
              aria-label={`Wishlist (${wishlistCount} saved)`}
              onClick={onOpenWishlist}
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface hover:bg-surface-container transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                favorite
              </span>
              {wishlistCount > 0 && (
                <span className="inline-flex absolute top-1 right-0.5 items-center justify-center min-w-4 h-4 px-1 rounded-full bg-accent text-on-accent font-label text-label-md tabular-nums">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              aria-label={`Shopping bag (${cartCount} items)`}
              onClick={onOpenCart}
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface hover:bg-surface-container transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                shopping_bag
              </span>
              <span className="inline-flex absolute top-1 right-0.5 items-center justify-center min-w-4 h-4 px-1 rounded-full bg-primary-deep text-on-primary-deep font-label text-label-md tabular-nums">
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="pb-4 border-t border-outline-variant pt-4">
            <form onSubmit={handleSearchSubmit} className="max-w-xl mx-auto flex items-center gap-3">
              <div className="relative flex-1 flex items-center">
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-title-md text-on-surface-variant absolute left-3.5 pointer-events-none"
                >
                  search
                </span>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search peonies, silk dresses, gift boxes..."
                  aria-label="Search products"
                  autoFocus
                  className="w-full bg-surface-container text-on-surface placeholder:text-on-surface-variant border border-outline-variant rounded-sm pl-10 pr-4 py-2.5 font-body text-body-md focus:border-primary-deep focus:ring-1 focus:ring-primary-deep focus:outline-none"
                />
              </div>
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="px-3.5 py-2.5 rounded-sm border border-outline-variant font-label text-label-md text-on-surface-variant hover:bg-surface-container transition-colors whitespace-nowrap shrink-0"
                >
                  Clear
                </button>
              )}
              <button
                type="submit"
                className="bg-primary-deep text-on-primary-deep px-5 py-2.5 rounded-sm font-label text-label-md hover:bg-on-primary transition-colors whitespace-nowrap shrink-0"
              >
                Search
              </button>
            </form>
          </div>
        )}

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div id="mobile-nav-drawer" className="lg:hidden border-t border-outline-variant py-4">
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  onResetFilters();
                  scrollToSection('top');
                }}
                className="px-3 py-2.5 rounded-sm font-label text-label-lg text-on-surface hover:bg-surface-container"
              >
                Home
              </a>
              <button
                type="button"
                onClick={() => handleCategoryPick('all')}
                className="text-left px-3 py-2.5 rounded-sm font-label text-label-lg text-on-surface hover:bg-surface-container"
              >
                Shop All
              </button>
              <button
                type="button"
                onClick={() => handleCategoryPick('fresh-flowers')}
                className="text-left px-3 py-2.5 rounded-sm font-label text-label-lg text-on-surface hover:bg-surface-container"
              >
                Flowers &amp; Bouquets
              </button>
              <button
                type="button"
                onClick={() => handleCategoryPick('womens-clothing')}
                className="text-left px-3 py-2.5 rounded-sm font-label text-label-lg text-on-surface hover:bg-surface-container"
              >
                Clothing
              </button>
              <a
                href="#new-arrivals"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('new-arrivals');
                }}
                className="px-3 py-2.5 rounded-sm font-label text-label-lg text-on-surface hover:bg-surface-container"
              >
                Collections
              </a>
              <a
                href="#brand-story"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('brand-story');
                }}
                className="px-3 py-2.5 rounded-sm font-label text-label-lg text-on-surface hover:bg-surface-container"
              >
                About Us
              </a>
              <a
                href="#footer"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('footer');
                }}
                className="px-3 py-2.5 rounded-sm font-label text-label-lg text-on-surface hover:bg-surface-container"
              >
                Contact
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAccount();
                }}
                className="text-left px-3 py-2.5 rounded-sm font-label text-label-lg text-on-surface hover:bg-surface-container"
              >
                Account &amp; Orders
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};
