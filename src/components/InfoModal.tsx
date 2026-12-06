import React, { useState } from 'react';
import { OrderRecord } from './CartDrawer';

export type InfoModalType =
  | 'account'
  | 'contact'
  | 'faqs'
  | 'shipping'
  | 'returns'
  | 'privacy'
  | 'terms'
  | null;

interface InfoModalProps {
  modalType: InfoModalType;
  orders: OrderRecord[];
  onClose: () => void;
}

const INFO_CONTENT: Record<
  Exclude<InfoModalType, 'account' | 'contact' | null>,
  { title: string; subtitle: string; sections: { heading: string; body: string }[] }
> = {
  faqs: {
    title: 'Frequently Asked Questions',
    subtitle: 'Care notes for your botanical arrangements and silk garments.',
    sections: [
      {
        heading: 'How long will my fresh arrangement last?',
        body: 'Every BloomWeave bouquet is conditioned with botanical hydration wraps and guaranteed for at least 7 days of fresh bloom when stems are trimmed every two days.',
      },
      {
        heading: 'How should I care for mulberry silk and Belgian linen?',
        body: 'Hand-wash silk in cool water with mild detergent or dry-clean gently. Belgian flax softens naturally with each cold-water wash and air dry.',
      },
      {
        heading: 'Can I pair clothing and flowers in one gift parcel?',
        body: 'Yes. Select any garment and floral arrangement together—our atelier wraps textiles in protective moisture-barrier tissue beside your fresh stems.',
      },
    ],
  },
  shipping: {
    title: 'Shipping Information',
    subtitle: 'Insured same-day floral courier and climate-protected apparel delivery.',
    sections: [
      {
        heading: 'Same-Day Floral Courier',
        body: 'Orders placed before 1:00 PM local time qualify for insured same-day hand delivery across metro courier zones.',
      },
      {
        heading: 'Complimentary Delivery Threshold',
        body: 'All orders of $150.00 or more include complimentary insured delivery. Standard courier rate below $150.00 is a flat $12.00.',
      },
    ],
  },
  returns: {
    title: 'Returns & Refunds',
    subtitle: 'Effortless 30-day wardrobe returns and our 7-day bloom promise.',
    sections: [
      {
        heading: 'Apparel & Keepsake Returns',
        body: 'Unworn garments with original tags may be returned or exchanged within 30 days using the prepaid linen return label included in your parcel.',
      },
      {
        heading: 'Botanical Freshness Guarantee',
        body: 'If your fresh flowers arrive anything short of radiant, share a photo with our atelier within 48 hours for an immediate complimentary replacement.',
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'How BloomWeave protects your personal details and gift recipient notes.',
    sections: [
      {
        heading: 'Respectful Data Stewardship',
        body: 'We collect only the delivery and contact details needed to fulfill your floral and wardrobe orders and never sell or share customer lists.',
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    subtitle: 'Seasonal availability and handcrafted variation.',
    sections: [
      {
        heading: 'Seasonal Stem Substitutions',
        body: 'Because we source farm-direct seasonal botanicals, occasional stem substitutions of equal or greater value may be made to preserve palette and beauty.',
      },
    ],
  },
};

export const InfoModal: React.FC<InfoModalProps> = ({ modalType, orders, onClose }) => {
  const [contactSent, setContactSent] = useState(false);

  if (!modalType) return null;

  const handleClose = () => {
    setContactSent(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-dark-charcoal/50"
      role="dialog"
      aria-modal="true"
      aria-label="BloomWeave Information"
    >
      <div className="fixed inset-0" onClick={handleClose} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-lg bg-surface border border-outline-variant rounded-md p-6 sm:p-8 shadow-lg max-h-[85vh] overflow-y-auto">
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 inline-flex items-center justify-center w-9 h-9 rounded-full text-on-surface hover:bg-surface-container transition-colors"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            close
          </span>
        </button>

        {modalType === 'account' ? (
          <div className="flex flex-col gap-5">
            <div>
              <span className="font-label text-label-md text-primary-deep uppercase tracking-widest">
                Atelier Member
              </span>
              <h2 className="font-headline text-headline-md text-on-surface mt-1">
                Your Account &amp; Orders
              </h2>
            </div>

            <div className="bg-surface-container border border-outline-variant rounded-md p-4 flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-full bg-sage-tint text-on-primary flex items-center justify-center font-label text-label-md shrink-0">
                BW
              </div>
              <div>
                <p className="font-title text-title-md text-on-surface">BloomWeave Guest</p>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Complimentary handwritten linen note privilege active
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="font-label text-label-lg text-on-surface">Recent Orders</h3>
              {orders.map((order) => (
                <div
                  key={order.orderNumber}
                  className="bg-surface-container border border-outline-variant rounded-md p-4 flex flex-col gap-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-mono-md text-on-surface">
                      Order #{order.orderNumber}
                    </span>
                    <span className="font-mono text-mono-md text-on-surface tabular-nums">
                      ${order.total.toFixed(2)}
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-primary-deep">{order.date}</p>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {order.itemsSummary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : modalType === 'contact' ? (
          <div className="flex flex-col gap-5">
            <div>
              <span className="font-label text-label-md text-primary-deep uppercase tracking-widest">
                Atelier Concierge
              </span>
              <h2 className="font-headline text-headline-md text-on-surface mt-1">Contact Us</h2>
              <p className="font-body text-body-md text-on-surface-variant mt-1">
                Need bespoke floral styling or garment sizing advice? Send a note to our studio.
              </p>
            </div>

            {contactSent ? (
              <div className="bg-surface-container border border-outline-variant rounded-md p-5 flex flex-col gap-3">
                <p className="font-title text-title-md text-primary-deep">
                  Message received by our atelier.
                </p>
                <p className="font-body text-body-md text-on-surface-variant">
                  A florist and wardrobe stylist will respond to your email within one business morning.
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  className="w-fit bg-primary-deep text-on-primary-deep px-5 py-2.5 rounded-sm font-label text-label-md hover:bg-on-primary transition-colors"
                >
                  Return to Shop
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setContactSent(true);
                }}
                className="flex flex-col gap-4"
              >
                <input
                  type="text"
                  required
                  placeholder="Your name"
                  aria-label="Your name"
                  className="bg-surface-container border border-outline-variant rounded-sm px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-primary-deep focus:outline-none"
                />
                <input
                  type="email"
                  required
                  placeholder="Your email address"
                  aria-label="Your email address"
                  className="bg-surface-container border border-outline-variant rounded-sm px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-primary-deep focus:outline-none"
                />
                <textarea
                  required
                  rows={4}
                  placeholder="Tell us about your occasion, delivery date, or sizing question..."
                  aria-label="Your message"
                  className="bg-surface-container border border-outline-variant rounded-sm px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-primary-deep focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-primary-deep text-on-primary-deep py-3 rounded-sm font-label text-label-lg hover:bg-on-primary transition-colors"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        ) : (
          <div className="flex flex-col gap-5">
            <div>
              <h2 className="font-headline text-headline-md text-on-surface">
                {INFO_CONTENT[modalType].title}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant mt-1">
                {INFO_CONTENT[modalType].subtitle}
              </p>
            </div>
            <div className="flex flex-col gap-4 divide-y divide-outline-variant">
              {INFO_CONTENT[modalType].sections.map((sec) => (
                <div key={sec.heading} className="pt-4 first:pt-0 flex flex-col gap-1.5">
                  <h3 className="font-title text-title-md text-on-surface">{sec.heading}</h3>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {sec.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
