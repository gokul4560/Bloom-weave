import React, { useMemo, useState } from 'react';
import { BrandLogo } from './components/BrandLogo';
import { CartDrawer, CartItem, OrderRecord } from './components/CartDrawer';
import { Header } from './components/Header';
import { InfoModal, InfoModalType } from './components/InfoModal';
import { ProductCard } from './components/ProductCard';
import { ProductQuickViewModal } from './components/ProductQuickViewModal';
import { ResilientImage } from './components/ResilientImage';
import { WishlistDrawer } from './components/WishlistDrawer';
import {
  BRAND_STORY_DATA,
  CATEGORIES,
  CATEGORY_LABELS,
  COLLECTION_LABELS,
  CategorySlug,
  CollectionSlug,
  HERO_DATA,
  PRODUCTS,
  PROMO_BANNER_DATA,
  Product,
  TESTIMONIALS,
  WHY_US_ITEMS,
} from './data/catalog';

const INITIAL_CART: CartItem[] = [
  {
    key: 'blush-peony-vase::Standard (14 stems)',
    product: PRODUCTS[0],
    variant: 'Standard (14 stems)',
    quantity: 1,
  },
  {
    key: 'sage-eucalyptus-pitcher::Single Arrangement',
    product: PRODUCTS[2],
    variant: 'Single Arrangement',
    quantity: 1,
  },
];

const INITIAL_ORDERS: OrderRecord[] = [
  {
    orderNumber: 'BW-1037',
    date: 'Delivered · Last Week',
    total: 195.0,
    itemsSummary: '1× Ivory Mulberry Silk Midi Dress',
    recipient: 'BloomWeave Guest',
  },
];

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>(INITIAL_CART);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [orders, setOrders] = useState<OrderRecord[]>(INITIAL_ORDERS);

  const [activeCategory, setActiveCategory] = useState<CategorySlug>('all');
  const [activeCollection, setActiveCollection] = useState<CollectionSlug | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllProducts, setShowAllProducts] = useState(false);

  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [infoModal, setInfoModal] = useState<InfoModalType>(null);

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  const totalCartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const wishlistedProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlistIds.includes(p.id)),
    [wishlistIds]
  );

  const isFiltering =
    activeCategory !== 'all' ||
    activeCollection !== null ||
    searchQuery.trim().length > 0 ||
    showAllProducts;

  const displayedFeaturedProducts = useMemo(() => {
    if (!isFiltering) {
      return PRODUCTS.filter((p) => p.section === 'featured');
    }

    return PRODUCTS.filter((product) => {
      if (activeCategory !== 'all' && product.category !== activeCategory) {
        return false;
      }
      if (activeCollection && product.collection !== activeCollection) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        const haystack = `${product.name} ${product.description} ${CATEGORY_LABELS[product.category]}`.toLowerCase();
        if (!haystack.includes(q)) {
          return false;
        }
      }
      return true;
    });
  }, [activeCategory, activeCollection, isFiltering, searchQuery]);

  const newArrivalProducts = useMemo(
    () => PRODUCTS.filter((p) => p.section === 'new-arrivals'),
    []
  );

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const handleAddToBag = (product: Product, variant?: string, giftNote?: string) => {
    const resolvedVariant = variant || product.variants[0] || 'Standard';
    const key = `${product.id}::${resolvedVariant}::${giftNote || ''}`;

    setCartItems((prev) => {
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
          product,
          variant: resolvedVariant,
          quantity: 1,
          giftNote,
        },
      ];
    });
  };

  const handleUpdateCartQuantity = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handlePlaceOrder = (order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
    setCartItems([]);
  };

  const handleSelectCategory = (category: CategorySlug) => {
    setActiveCategory(category);
    setActiveCollection(null);
    setShowAllProducts(category === 'all');
  };

  const handleSelectCollection = (collection: CollectionSlug) => {
    setActiveCollection(collection);
    setActiveCategory('all');
    setShowAllProducts(false);
  };

  const handleResetFilters = () => {
    setActiveCategory('all');
    setActiveCollection(null);
    setSearchQuery('');
    setShowAllProducts(false);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const activeFilterSummary = useMemo(() => {
    if (searchQuery.trim()) {
      return `Search: "${searchQuery.trim()}"`;
    }
    if (activeCollection) {
      return COLLECTION_LABELS[activeCollection];
    }
    if (activeCategory !== 'all') {
      return CATEGORY_LABELS[activeCategory];
    }
    if (showAllProducts) {
      return 'All Atelier Products';
    }
    return '';
  }, [activeCategory, activeCollection, searchQuery, showAllProducts]);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      <Header
        cartCount={totalCartCount}
        wishlistCount={wishlistIds.length}
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          setActiveCollection(null);
        }}
        onSelectCategory={handleSelectCategory}
        onSelectCollection={handleSelectCollection}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenAccount={() => setInfoModal('account')}
        onResetFilters={handleResetFilters}
      />

      <main id="top" className="flex-1">
        {/* 4. Hero Section */}
        <section className="relative w-full overflow-hidden bg-surface-container">
          <div className="relative min-h-[540px] lg:min-h-[640px] flex items-center">
            <ResilientImage
              src={HERO_DATA.image}
              alt={HERO_DATA.alt}
              fallbackLabel="BloomWeave Atelier"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/80 to-surface/15 lg:to-transparent" />

            <div className="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-12 py-16 lg:py-24">
              <div className="max-w-xl flex flex-col gap-6 animate-hero-enter">
                <span className="font-label text-label-md text-primary-deep uppercase tracking-widest">
                  {HERO_DATA.kicker}
                </span>
                <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                  {HERO_DATA.headline}
                </h1>
                <p className="font-body text-body-lg text-on-surface-variant text-pretty max-w-prose">
                  {HERO_DATA.subtitle}
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2 animate-hero-enter-delay">
                  <button
                    type="button"
                    onClick={() => {
                      handleResetFilters();
                      scrollToSection('featured');
                    }}
                    className="inline-flex items-center justify-center bg-primary-deep text-on-primary-deep px-7 py-3.5 rounded-sm font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-on-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-deep whitespace-nowrap"
                  >
                    Explore Collection
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      handleSelectCategory('fresh-flowers');
                      scrollToSection('featured');
                    }}
                    className="inline-flex items-center justify-center bg-surface text-on-surface border border-outline-variant px-7 py-3.5 rounded-sm font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-surface-container hover:border-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-deep whitespace-nowrap"
                  >
                    Shop Flowers
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Shop by Category */}
        <section id="categories" className="py-12 lg:py-20 bg-surface">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="flex flex-col gap-2">
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                  Shop by Category
                </h2>
                <p className="font-body text-body-md text-on-surface-variant max-w-prose">
                  Seasonal botanicals, heirloom arrangements, and effortless silhouettes crafted for everyday beauty.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              {CATEGORIES.map((category) => (
                <button
                  key={category.slug}
                  type="button"
                  onClick={() => {
                    handleSelectCategory(category.slug);
                    scrollToSection('featured');
                  }}
                  className="group text-left flex flex-col justify-between bg-surface rounded-md overflow-hidden border border-outline-variant transition-colors duration-state-change hover:border-primary-deep h-full"
                >
                  <div className="w-full">
                    <div className="aspect-[4/5] w-full overflow-hidden bg-surface-container">
                      <ResilientImage
                        src={category.image}
                        alt={category.alt}
                        fallbackLabel={category.title}
                        className="w-full h-full object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5 flex flex-col gap-1.5">
                      <h3 className="font-headline text-headline-sm text-on-surface">
                        {category.title}
                      </h3>
                      <p className="font-body text-body-md text-on-surface-variant text-balance">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>
                  <div className="px-5 pb-5">
                    <span className="inline-flex items-center gap-1.5 font-label text-label-md text-primary-deep group-hover:gap-2.5 transition-all duration-state-change">
                      <span>Shop Now</span>
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        arrow_forward
                      </span>
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Featured Products */}
        <section id="featured" className="py-12 lg:py-20 bg-surface-container">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="flex flex-col gap-2">
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                  Our Favourite Picks
                </h2>
                <p className="font-body text-body-md text-on-surface-variant">
                  Most-loved stems, silk essentials, and keepsake sets from our seasonal edit.
                </p>
              </div>

              {isFiltering && (
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {activeFilterSummary} ·{' '}
                    <span className="font-mono tabular-nums">
                      {displayedFeaturedProducts.length}
                    </span>{' '}
                    {displayedFeaturedProducts.length === 1 ? 'item' : 'items'}
                  </span>
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="px-3.5 py-1.5 rounded-sm bg-surface border border-outline-variant font-label text-label-md text-on-surface hover:border-primary-deep transition-colors whitespace-nowrap"
                  >
                    Show Favourite Picks
                  </button>
                </div>
              )}
            </div>

            {displayedFeaturedProducts.length === 0 ? (
              <div className="bg-surface border border-outline-variant rounded-md p-10 text-center flex flex-col items-center gap-3">
                <span
                  className="material-symbols-outlined text-headline-md text-primary-deep"
                  aria-hidden="true"
                >
                  search_off
                </span>
                <h3 className="font-headline text-headline-sm text-on-surface">
                  No pieces matched your search
                </h3>
                <p className="font-body text-body-md text-on-surface-variant max-w-md">
                  Try searching for peonies, silk, linen, eucalyptus, or view our full curated edit.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-2 bg-primary-deep text-on-primary-deep px-6 py-2.5 rounded-sm font-label text-label-md hover:bg-on-primary transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10 items-stretch">
                {displayedFeaturedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    variant="featured"
                    isWishlisted={wishlistIds.includes(product.id)}
                    onToggleWishlist={handleToggleWishlist}
                    onQuickAdd={(p) => handleAddToBag(p)}
                    onQuickView={setQuickViewProduct}
                  />
                ))}
              </div>
            )}

            <div className="mt-12 flex justify-center">
              <button
                type="button"
                onClick={() => {
                  if (showAllProducts) {
                    handleResetFilters();
                  } else {
                    setActiveCategory('all');
                    setActiveCollection(null);
                    setSearchQuery('');
                    setShowAllProducts(true);
                  }
                }}
                className="inline-flex items-center justify-center bg-surface text-on-surface border border-outline-variant px-8 py-3.5 rounded-sm font-label text-label-lg transition-colors duration-state-change hover:bg-primary-deep hover:text-on-primary-deep hover:border-primary-deep whitespace-nowrap"
              >
                {showAllProducts ? 'Show Featured Six' : 'View All Products'}
              </button>
            </div>
          </div>
        </section>

        {/* 7. Promotional Banner */}
        <section className="relative w-full overflow-hidden bg-surface-container">
          <div className="relative min-h-[420px] lg:min-h-[480px] flex items-center">
            <ResilientImage
              src={PROMO_BANNER_DATA.image}
              alt={PROMO_BANNER_DATA.alt}
              fallbackLabel="BloomWeave Editorial"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-surface/75 md:bg-gradient-to-r md:from-surface/95 md:via-surface/80 md:to-surface/20" />

            <div className="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-12 py-16">
              <div className="max-w-2xl flex flex-col gap-5">
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                  {PROMO_BANNER_DATA.headline}
                </h2>
                <p className="font-body text-body-lg text-on-surface-variant text-pretty max-w-lg">
                  {PROMO_BANNER_DATA.subtitle}
                </p>
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => scrollToSection('new-arrivals')}
                    className="inline-flex items-center justify-center bg-primary-deep text-on-primary-deep px-7 py-3.5 rounded-sm font-label text-label-lg transition-colors duration-state-change hover:bg-on-primary whitespace-nowrap"
                  >
                    Discover More
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. New Arrivals */}
        <section id="new-arrivals" className="py-12 lg:py-20 bg-surface">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="flex flex-col gap-2">
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                  Freshly Arrived
                </h2>
                <p className="font-body text-body-md text-on-surface-variant">
                  This week&apos;s botanical compositions and limited-run wardrobe pieces.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              {newArrivalProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  variant="new-arrival"
                  isWishlisted={wishlistIds.includes(product.id)}
                  onToggleWishlist={handleToggleWishlist}
                  onQuickAdd={(p) => handleAddToBag(p)}
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 9. Brand Story Section */}
        <section id="brand-story" className="py-12 lg:py-20 bg-surface-container">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              <div className="lg:col-span-6">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-md border border-outline-variant bg-surface">
                  <ResilientImage
                    src={BRAND_STORY_DATA.image}
                    alt={BRAND_STORY_DATA.alt}
                    fallbackLabel="BloomWeave Studio"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="lg:col-span-6 flex flex-col gap-6">
                <span className="font-label text-label-md text-primary-deep uppercase tracking-widest">
                  {BRAND_STORY_DATA.kicker}
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                  {BRAND_STORY_DATA.headline}
                </h2>
                <p className="font-body text-body-lg text-on-surface-variant text-pretty max-w-prose">
                  {BRAND_STORY_DATA.body}
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => scrollToSection('why-us')}
                    className="inline-flex items-center justify-center bg-surface text-on-surface border border-outline-variant px-7 py-3.5 rounded-sm font-label text-label-lg transition-colors duration-state-change hover:bg-primary-deep hover:text-on-primary-deep hover:border-primary-deep whitespace-nowrap"
                  >
                    Explore Our Story
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 10. Why Shop With Us? */}
        <section id="why-us" className="py-12 lg:py-20 bg-surface">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="text-center max-w-2xl mx-auto mb-12 flex flex-col gap-2">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Why Shop With Us
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                Every stem and garment is chosen with care, transparency, and lasting craft.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              {WHY_US_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className="bg-surface-container border border-outline-variant rounded-md p-6 flex flex-col gap-3 h-full"
                >
                  <div className="w-11 h-11 rounded-full bg-surface border border-outline-variant flex items-center justify-center text-primary-deep">
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      {item.icon}
                    </span>
                  </div>
                  <h3 className="font-label text-label-lg text-on-surface">{item.title}</h3>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 11. Customer Testimonials */}
        <section className="py-12 lg:py-20 bg-surface-container">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="text-center max-w-2xl mx-auto mb-12 flex flex-col gap-2">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Love From Our Customers
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                Stories from guests who invited BloomWeave into their homes and wardrobes.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {TESTIMONIALS.map((testimonial) => (
                <article
                  key={testimonial.id}
                  className="bg-surface border border-outline-variant rounded-md p-6 flex flex-col justify-between gap-6 h-full"
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-0.5 text-gold" aria-label="5 out of 5 stars">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <span
                          key={idx}
                          className="material-symbols-outlined text-title-md"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                          aria-hidden="true"
                        >
                          star
                        </span>
                      ))}
                    </div>
                    <p className="font-body text-body-md text-on-surface-variant text-pretty">
                      {testimonial.quote}
                    </p>
                  </div>
                  <header className="flex items-center gap-3 pt-2 border-t border-outline-variant">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-label text-label-md shrink-0 ${
                        testimonial.avatarVariant === 'sage'
                          ? 'bg-sage-tint text-on-primary'
                          : 'bg-dusty-rose-tint text-on-accent'
                      }`}
                    >
                      {testimonial.initials}
                    </div>
                    <div className="flex flex-col">
                      <h3 className="font-title text-title-md text-on-surface">
                        {testimonial.name}
                      </h3>
                      <span className="font-body text-body-sm text-on-surface-variant">
                        {testimonial.location}
                      </span>
                    </div>
                  </header>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 12. Newsletter Subscription */}
        <section className="py-12 lg:py-20 bg-surface border-t border-outline-variant">
          <div className="max-w-3xl mx-auto px-6 lg:px-12 text-center flex flex-col items-center gap-4">
            <span className="font-label text-label-md text-primary-deep uppercase tracking-widest">
              The BloomWeave Letter
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              A Little Inspiration in Your Inbox
            </h2>
            <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
              Subscribe to receive new arrivals, special offers and a little everyday inspiration.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setNewsletterSubmitted(true);
                setNewsletterEmail('');
              }}
              className="w-full max-w-md mt-4 flex flex-col sm:flex-row gap-3"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 bg-surface-container text-on-surface placeholder:text-on-surface-variant border border-outline-variant rounded-sm px-4 py-3 font-body text-body-md focus:border-primary-deep focus:ring-1 focus:ring-primary-deep focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center bg-primary-deep text-on-primary-deep px-7 py-3.5 rounded-sm font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-on-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-deep shrink-0 whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
            {newsletterSubmitted && (
              <p className="font-body text-body-sm text-primary-deep pt-1" role="status">
                Thank you for joining the BloomWeave journal.
              </p>
            )}
          </div>
        </section>
      </main>

      {/* 13. Footer */}
      <footer id="footer" className="bg-surface-container border-t border-outline-variant pt-14 pb-8">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-outline-variant">
            {/* Brand Column */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('top');
                }}
                className="inline-flex items-center gap-2.5 w-fit"
              >
                <BrandLogo size={26} className="text-primary-deep" />
                <span className="font-headline text-headline-sm text-on-surface">BloomWeave</span>
              </a>
              <p className="font-body text-body-md text-on-surface-variant max-w-xs text-pretty">
                A lifestyle destination uniting fresh botanical artistry with timeless, effortless fashion.
              </p>
              <div className="flex items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setInfoModal('contact')}
                  aria-label="BloomWeave on Instagram"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface border border-outline-variant text-on-surface hover:border-primary-deep hover:text-primary-deep transition-colors"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => setInfoModal('contact')}
                  aria-label="BloomWeave on Pinterest"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface border border-outline-variant text-on-surface hover:border-primary-deep hover:text-primary-deep transition-colors"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M8 20l2-7" />
                    <path d="M10.7 13.5c.6 1 1.6 1.5 2.8 1.5 2.5 0 4-2.2 4-4.8C17.5 7.4 15.1 5.5 12 5.5c-3.4 0-5.5 2.4-5.5 5.2 0 1.4.6 2.6 1.7 3.1" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => setInfoModal('contact')}
                  aria-label="BloomWeave on Facebook"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface border border-outline-variant text-on-surface hover:border-primary-deep hover:text-primary-deep transition-colors"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Shop Column */}
            <div className="lg:col-span-2 flex flex-col gap-3">
              <h3 className="font-label text-label-lg text-on-surface">Shop</h3>
              <ul className="flex flex-col gap-2">
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      handleSelectCategory('all');
                      scrollToSection('featured');
                    }}
                    className="font-body text-body-md text-on-surface-variant hover:text-primary-deep transition-colors"
                  >
                    All Products
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      handleSelectCategory('fresh-flowers');
                      scrollToSection('featured');
                    }}
                    className="font-body text-body-md text-on-surface-variant hover:text-primary-deep transition-colors"
                  >
                    Flowers
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      handleSelectCategory('flower-bouquets');
                      scrollToSection('featured');
                    }}
                    className="font-body text-body-md text-on-surface-variant hover:text-primary-deep transition-colors"
                  >
                    Bouquets
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      handleSelectCategory('womens-clothing');
                      scrollToSection('featured');
                    }}
                    className="font-body text-body-md text-on-surface-variant hover:text-primary-deep transition-colors"
                  >
                    Clothing
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('new-arrivals')}
                    className="font-body text-body-md text-on-surface-variant hover:text-primary-deep transition-colors"
                  >
                    New Arrivals
                  </button>
                </li>
              </ul>
            </div>

            {/* Customer Support Column */}
            <div className="lg:col-span-3 flex flex-col gap-3">
              <h3 className="font-label text-label-lg text-on-surface">Customer Support</h3>
              <ul className="flex flex-col gap-2">
                <li>
                  <button
                    type="button"
                    onClick={() => setInfoModal('contact')}
                    className="font-body text-body-md text-on-surface-variant hover:text-primary-deep transition-colors"
                  >
                    Contact Us
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setInfoModal('faqs')}
                    className="font-body text-body-md text-on-surface-variant hover:text-primary-deep transition-colors"
                  >
                    FAQs
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setInfoModal('shipping')}
                    className="font-body text-body-md text-on-surface-variant hover:text-primary-deep transition-colors"
                  >
                    Shipping Information
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setInfoModal('returns')}
                    className="font-body text-body-md text-on-surface-variant hover:text-primary-deep transition-colors"
                  >
                    Returns and Refunds
                  </button>
                </li>
              </ul>
            </div>

            {/* Information Column */}
            <div className="lg:col-span-3 flex flex-col gap-3">
              <h3 className="font-label text-label-lg text-on-surface">Information</h3>
              <ul className="flex flex-col gap-2">
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('brand-story')}
                    className="font-body text-body-md text-on-surface-variant hover:text-primary-deep transition-colors"
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setInfoModal('privacy')}
                    className="font-body text-body-md text-on-surface-variant hover:text-primary-deep transition-colors"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setInfoModal('terms')}
                    className="font-body text-body-md text-on-surface-variant hover:text-primary-deep transition-colors"
                  >
                    Terms and Conditions
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-body text-body-sm text-on-surface-variant">
              © 2026 BloomWeave. All rights reserved.
            </p>
            <p className="font-body text-body-sm text-on-surface-variant">
              Crafted with seasonal blooms &amp; natural textiles.
            </p>
          </div>
        </div>
      </footer>

      {/* Interactive Drawers & Modals */}
      <CartDrawer
        isOpen={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onPlaceOrder={handlePlaceOrder}
      />

      <WishlistDrawer
        isOpen={wishlistOpen}
        items={wishlistedProducts}
        onClose={() => setWishlistOpen(false)}
        onRemove={handleToggleWishlist}
        onMoveToBag={(product) => {
          handleAddToBag(product);
          handleToggleWishlist(product.id);
          setWishlistOpen(false);
          setCartOpen(true);
        }}
      />

      <ProductQuickViewModal
        product={quickViewProduct}
        isWishlisted={quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false}
        onClose={() => setQuickViewProduct(null)}
        onAddToBag={(product, variant, giftNote) => {
          handleAddToBag(product, variant, giftNote);
          setCartOpen(true);
        }}
        onToggleWishlist={handleToggleWishlist}
      />

      <InfoModal
        modalType={infoModal}
        orders={orders}
        onClose={() => setInfoModal(null)}
      />
    </div>
  );
}
