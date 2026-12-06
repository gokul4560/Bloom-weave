export type CategorySlug = 'all' | 'fresh-flowers' | 'flower-bouquets' | 'womens-clothing' | 'gift-collections';

export type CollectionSlug = 'spring-atelier' | 'botanical-silk' | 'gifts';

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  discountBadge?: string;
  badgeText?: string;
  rating: number;
  category: Exclude<CategorySlug, 'all'>;
  collection: CollectionSlug;
  section: 'featured' | 'new-arrivals';
  image: string;
  alt: string;
  description: string;
  details: string[];
  variants: string[];
}

export interface CategoryItem {
  slug: Exclude<CategorySlug, 'all'>;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  initials: string;
  name: string;
  location: string;
  avatarVariant: 'sage' | 'rose';
}

export interface WhyUsItem {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export const HERO_DATA = {
  kicker: 'Florals & Timeless Wardrobe',
  headline: 'Where Nature Meets Elegance',
  subtitle: 'Discover beautiful blooms and timeless fashion, thoughtfully curated to make every moment special.',
  image:
    'https://lh3.googleusercontent.com/aida/ALJJyrBtFlm5Nve-lBfkNOH3Af3PJUbHnowQNrYiTIHGH4KU8cZi-3_jJRzOc7PNGBP4BrkLzVvNKq9cc6XX97vXs3JRBisn606mmByLVtNhYmMSCi_ub0nLu_wF9ANDVW90gMp2QQJUdxcDUzDLQgGd-vR8XQkSdO6iyQnOzFPgAJvDhe-4Umn37_hqegCqO9sxHiCDyG3h7Dhkrn8i_T42Ma-dSauLHbuZzZx8x069JvtTxUWVK5lcKM5odw',
  alt: 'Woman in an ivory silk dress holding fresh blush peonies and eucalyptus in a sunlit atelier',
};

export const PROMO_BANNER_DATA = {
  headline: 'A Little Beauty Goes a Long Way',
  subtitle: "Make everyday moments extraordinary with flowers and styles you'll love.",
  image:
    'https://lh3.googleusercontent.com/aida/ALJJyrClyKpNATlYXa08beFhEcUfHV7_V0qw-LqXre4aLtMYnG8_naj8Vd0-7cLoCGqn_XUWyBDKa04IarX2Hc1Mjft3Lhn_y4O5N7PWv9KUMpVtt_4X5Z6IHLdGGzCgKb6I4XySP5rDIeCOX3i58mDFBmp2ZhNX8X6M5D46Gm0KM38UU6Q43LPwZe7fvWUvgFJxerqnqrAUqcWF7xCYK3u7M94Hhps93S-pYIgnWoJ9nAXIz9U8COzs',
  alt: 'Sunlit table with garden roses, olive branches, and folded ivory silk blouse',
};

export const BRAND_STORY_DATA = {
  kicker: 'Our Philosophy',
  headline: 'The Beauty of BloomWeave',
  body: 'At BloomWeave, we believe that beauty lives in the little things. From thoughtfully selected flowers to timeless fashion, we bring together products that add joy, confidence and elegance to everyday life.',
  image:
    'https://lh3.googleusercontent.com/aida/ALJJyrCoaaENq19rYUlzh_0oolGC65fo8S2xMHXMBmCOrZcw2Zsksxsh4M_puKDl5UWP_JbS0mKtLOresowCLCQ-koucky_KXEtYvNmVTPTtSueW-V8lFwF11LOupuD8bNaCvp6f9Pw_WkFXDlHLCVjJDoOgi2MWrV7V0PnpBupHApjYVOZzMhle9gZl-nkoohnf07ZhD0JEWMRGu8RVYgNR64QM6ZIUtM_afhAx3lttYWT6-S9_MmE',
  alt: 'Floral artist and fashion stylist arranging blush garden roses and ivory linen in the BloomWeave studio',
};

export const CATEGORIES: CategoryItem[] = [
  {
    slug: 'fresh-flowers',
    title: 'Fresh Flowers',
    subtitle: 'Beautiful blooms for every moment.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDNMj7yd-NifnfrOVtSSwB5JCMhy7i8vcBQwPvIP4PFm7PXsmPYMRIxVFZZktxwpp9za7eKaWSKHh8qKmPPAc3As7rAmwd6rdx4baoi2QF8YJUEdsqLP47PX3zepj4exD1xvDMzOlM3DOpR4orfLDs906mUswwU4Jt3oCsMinLy_RKjHURbiEOtnd6pNqiu5HFYOwsyLzH6Rcz2GHh4KS-AxDVeCxPGIJ-VRia5Jqr3c8_q67BbA_9MCEo',
    alt: 'Fresh cut garden roses and eucalyptus in a stoneware vase',
  },
  {
    slug: 'flower-bouquets',
    title: 'Flower Bouquets',
    subtitle: 'Thoughtfully arranged, unforgettable gifts.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCal2rt_zKLigkthF_59vQN281R-D-lPQZ6ryjDnOTMDcNdTo0kzrWwc2ajW8EVyLsSSVu1Qqo1a-hk-Zbp7G6USVc91_zOQj601pyQOTgpqhvxY2zOURtGHatxjErI_VCArhQchRkmoBhZ-QQSMCgsmSqWu6psBXgw-XDXa5qq6eJi21T8YMkHk2C4Pvx436yBYTGvpsG6l-Pj-GHvawY-wyXO_SY5GrYYhaQt7pLv-gKc0BQ2n_Wpg8NvcA',
    alt: 'Hand-tied peony bouquet wrapped in cream paper and dusty rose ribbon',
  },
  {
    slug: 'womens-clothing',
    title: "Women's Clothing",
    subtitle: 'Discover timeless fashion and everyday elegance.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAFmqpuuzchKeqKVv9cH8kUxYS8ceATfE8BMZoEEsinbDCaVySrlyXGNsTiRgnq-DcGeWTq_tLDin3Er-_Av3NtbmfkVy9BlbyqWZnggZynpM7wpMDZ41Kk40YlS7T6ioDwOnmGp4Jz89zxELAoyOT6KQvY58ciEloIzXCKGXQqT_HRooCna-PWuh2qKR5A39btZlru3W2m8fKBvY2DdOtbHaajjsWonKzqvWzktz2WCcvdvjPrn-DO4jj0aQ',
    alt: 'Ivory silk wrap dress and tailored sage-green linen blazer',
  },
  {
    slug: 'gift-collections',
    title: 'Gift Collections',
    subtitle: 'Find something special for someone you love.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDPgcl3h6AOs9AL5EUO5HzMtkBwqnQX4H9u_t6WiyU8Mf3yTbzrs7ueV3H57jLv61hXEwmvW4dZ9wlWlmTQnLMKueUGf_M2TmiZDmfezJidak8ztFBxjF1Y2QcZR5Kg4bjO41YnAnB6-_8SNbwP2qyvyA0EDEU_sX4UubIod5aB-nK6fn40N08LwNujFDi3NIpgbPwe_mp_kw5ouLAPWqFN_w-hTLd2xVVhjr-Q4zyB6ha5GaoejBDfr2fvu9w',
    alt: 'Cream linen gift box with silk scarf, botanical candle, and gold ribbon',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'blush-peony-vase',
    name: 'Blush Peony Vase Arrangement',
    price: 72.0,
    originalPrice: 85.0,
    discountBadge: '-15%',
    rating: 4.9,
    category: 'flower-bouquets',
    collection: 'spring-atelier',
    section: 'featured',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCM88Pf97b6EKQII0_u6Ub0iJ9rJunk_Ys9YCxIjTPrYRU_4q6KMKnqYe26lnnFjhJdVEq8wXGEiiN2dzkd0PcpsY35DTlfWhcBUCdcZEka6dQNjEa388CZX4eSt9kWjACTh6b5w5HCfqV3_ThwvIx5CA7sc6bVqISzjWEprlraHvsM0e_u3bPk8IEzCqaNC0xdpdBv0loICW6RuoxnMNRypaLDSMHZaGsgM-aa4iijqUd0WWoeVCaTxZvVVA',
    alt: 'Blush Peony and White Ranunculus Bouquet in fluted glass vase',
    description:
      'Hand-conditioned blush Sarah Bernhardt peonies layered with white clooney ranunculus and silver eucalyptus in a fluted glass vessel.',
    details: ['Includes fluted glass vase', '7-day studio freshness guarantee', 'Handwritten linen note card'],
    variants: ['Standard (14 stems)', 'Atelier Luxe (22 stems)'],
  },
  {
    id: 'ivory-silk-midi-dress',
    name: 'Ivory Mulberry Silk Midi Dress',
    price: 195.0,
    rating: 5.0,
    category: 'womens-clothing',
    collection: 'botanical-silk',
    section: 'featured',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrC4AWl5TcbRyu-MPGsoY_clPCX9e9MQPj7kqmrWRivjuGMXTxAC9ANAO5boHS6ejUbt1bFZadfJK-ikvtke-bGk1ohFe5mC6jWh7kJS_ltVGTWMS7q2sEkVy_4eIXiwLnNwz8cryWGIEZuzG680KuoXTitABJjkcsIbfeKlP0VnMzGVDHLWmnBNKueQVfhWk6Bd6LfJ8Mx4OnnzQR50PrEbcSB-7IUvyvmvhC1JFN7VAv3UqvA-dDH_pQ',
    alt: 'Ivory Mulberry Silk Bias Midi Dress',
    description:
      'Cut on the bias from 22-momme Grade 6A mulberry silk for fluid drape and understated luminosity from morning errands to evening gatherings.',
    details: ['100% 22-momme mulberry silk', 'French seams & adjustable straps', 'Ethically tailored in small runs'],
    variants: ['XS', 'S', 'M', 'L'],
  },
  {
    id: 'sage-eucalyptus-pitcher',
    name: 'Sage Eucalyptus Ceramic Pitcher',
    price: 54.0,
    rating: 4.8,
    category: 'fresh-flowers',
    collection: 'spring-atelier',
    section: 'featured',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCbxqtNXuAAptC9nUn3BQskvxfgVEkm4-Mog-BupVGWNHpZJ6uV1ypsNylOLBG4zVPpLs1KlLJaC649Q1WLuPuh5VoZjz0eiKv9wl_14Y1Olkcr4mILVWTy7pBXRRplKUUhzpMS6CGJUkmLVAf6JCPw-LsuOX1ekK5wWP6iiQy5dEV-dGEU9lasYh0Xki6q3zXCbuchMqyZMlE53Z5_FHv7VDC51oLhizdb2YbIBavOjAS6SjTLI01koH9i-ar_',
    alt: 'Silver Dollar Eucalyptus and White Waxflower Ceramic Pitcher',
    description:
      'Aromatic silver dollar eucalyptus paired with delicate white waxflower sprigs, arranged inside a matte stoneware table pitcher.',
    details: ['Wheel-thrown stoneware pitcher', 'Air-dries gracefully for months', 'Sustainably harvested California greens'],
    variants: ['Single Arrangement', 'With Care Shears'],
  },
  {
    id: 'belgian-linen-trench',
    name: 'Belgian Linen Trench Coat',
    price: 224.0,
    originalPrice: 280.0,
    discountBadge: '-20%',
    rating: 4.9,
    category: 'womens-clothing',
    collection: 'botanical-silk',
    section: 'featured',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrC3404D7Yq2ekZYNBe9adsJClaR3PZebtLzDQ4ChRwDB0z9O3-nhHlubY-19FK70H0zY1yRIWKqQh2JJqye631_TxkVFsIkawdShQP618v3SA5gMOxUKL19a5l_3eZU6MdyHgkqaGyc57mnjJx9-DxUHj77Q5AoQjz7WFdXTkYZFakf72wkAJiNKTMwHsYNQ4D8S_mf88m6H7cwOLf0BrJzu8f7X-pnZfARX0yUOB4QLrstXveO8jy4cbUZ',
    alt: 'Oatmeal Belgian Linen Tailored Trench Coat',
    description:
      'Breathable oatmeal flax linen tailored with horn-effect buttons, storm welt pockets, and a relaxed self-tie waist belt.',
    details: ['100% heavyweight Belgian flax', 'Unlined breathable spring drape', 'Deep welt pockets & waist belt'],
    variants: ['XS', 'S', 'M', 'L'],
  },
  {
    id: 'rosewater-gift-set',
    name: 'Rosewater Botanical Gift Set',
    price: 88.0,
    rating: 4.9,
    category: 'gift-collections',
    collection: 'gifts',
    section: 'featured',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrApKBNMXclLClOOnt-e8aci9KN6KI4fL8jrLJ5RwpMaZeJbRl3EzlkE6oWvIyMY3hvKCoZv2BOfcHQGrdAvrLI9Sl6lcX9o1Jr3Bj5G8jUCn12Rqpyki0r98TZSXXvSoNzrFaU7pW5EylNOQdwc7q63jooozzPumM9RdpDVWlbRiIPAjUDJDD-6Qq53dRrV_PQSIJ8US4G2eHLYhlD1OsXyooKM4Tf7mq1MTKLwlhgnJCkhQVjRMMj_YXbPmg',
    alt: 'Rosewater Botanical Keepsake Gift Set',
    description:
      'Presented in our signature linen keepsake box with pressed Damascus rose mist, hand-poured botanical soap, and a mulberry silk ribbon tie.',
    details: ['Linen-wrapped keepsake box', 'Small-batch organic rosewater', 'Includes gold-foiled gift card'],
    variants: ['Standard Box', 'With Dried Posy'],
  },
  {
    id: 'dusty-rose-cashmere-wrap',
    name: 'Dusty Rose Cashmere Wrap',
    price: 126.0,
    originalPrice: 140.0,
    discountBadge: '-10%',
    rating: 4.7,
    category: 'womens-clothing',
    collection: 'botanical-silk',
    section: 'featured',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrC7BG23CB_l8qDyDubktJx5yL9mE9j90dMP0sOYXIDlELEMOTZySTWphYyVaEEonV2QsBLHaHXjAkivKYJgAdV73oIQ9JCCDlo94S02wsACDoJr4lRBeZfZWOaHQc0pS93Fuiptjs_ibM9ifksuXhDehlrJPZYr3WeBF67zFS5HdGFyLNnhyL9aFF6A1htrgpLBUkAeLZ3U5HiyHyZ5eoRnjBsGunTxCLHklx2xS2VmxjtTr4Gtt1Op0W-TjA',
    alt: 'Dusty Rose Cashmere Wrap Shawl',
    description:
      'Featherlight Grade-A Mongolian cashmere shawl dyed in dusty rose petal pigment with delicate eyelash fringe.',
    details: ['100% sustainably combed cashmere', 'Generous 200cm × 75cm drape', 'Arrives in cotton storage pouch'],
    variants: ['One Size'],
  },
  {
    id: 'orchid-travertine-vessel',
    name: 'Orchid & Travertine Vessel',
    price: 94.0,
    badgeText: 'New Arrival',
    rating: 4.9,
    category: 'fresh-flowers',
    collection: 'spring-atelier',
    section: 'new-arrivals',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrC_iVeKbCA3hYXKyJ5pEs_R08IWT_cELI0L-meWs29SQHafrqBxXpUfCMSdhEV1JgAPrp5N-owfO1WorYbWiwWZ0x6dbNHtWuWPdjd-RV-LDG1bYqFDf_thXDKCK8WMCTRiRlL4pTGgvkEAMXFNS-lCeAJvnE0GTopY9a-idFVbptKLO47-RWTiCtlqpOWK62izKpjATGs1olF6Q79kgkWVykP4xvj1RkpjmJK8B4lGEi-peJf0VpPA9NDH',
    alt: 'Sculptural White Orchid and Sage Hellebore in Travertine Vessel',
    description:
      'Sculptural cascading white phalaenopsis stems paired with sage-tinted hellebores nestled in a carved natural travertine cylinder.',
    details: ['Carved raw travertine vessel', 'Long-blooming orchid stems', 'Care instructions included'],
    variants: ['Single Stem', 'Double Cascade'],
  },
  {
    id: 'sage-pleated-skirt',
    name: 'Sage Pleated Satin Skirt',
    price: 138.0,
    badgeText: 'New Arrival',
    rating: 4.8,
    category: 'womens-clothing',
    collection: 'botanical-silk',
    section: 'new-arrivals',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAqWTCV3EV_lLxH0LP77jKZcjNmnZu9Nz1W_DfHMwPVIJEC6EANLifcfj3Wcv6ygDTu8QFeRbLJ5p8vTYsaurO9UBnWZxE-8WzmnITCS-T12-wRm1UlYZyFAHeogT7JSV_sjbkQ3Py9AsOUmEFGCst3nFAvtd72nk48xoBcznd1EmLeTdWhfpBcLqcJoLbUOF4T-l3xwCKdAQWWq0A9oB7zCD2raxRicgvC-RBB7z4pCu_1fZZdAHA',
    alt: 'Soft Sage Pleated Satin Midi Skirt',
    description:
      'Sunburst knife-pleat midi skirt in liquid-sheen botanical sage satin with an invisible side zip and softly elasticated back waist.',
    details: ['Botanical viscose-silk satin', 'Permanent crisp knife pleats', 'Side zip with concealed hook'],
    variants: ['XS', 'S', 'M', 'L'],
  },
  {
    id: 'chamomile-rose-candle',
    name: 'Chamomile & Rose Candle',
    price: 42.0,
    badgeText: 'New Arrival',
    rating: 4.9,
    category: 'gift-collections',
    collection: 'gifts',
    section: 'new-arrivals',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAdufIQDexWfdtQKnr1oIePGzNfXFUFow-_oA6ZxKv0D3OGOIuvIr35abtT1v_Ylent-srolm1hdCsUMqJZUN8l1t0qyO58fDu_7lHhdxkTWPR0A-GFiYsHVwqiR47sIeCwssTwGA-c9N-ekrba03dBYDq8qWPwclPxbUIvS_KToBkB8LtrJnXXz-ubb3DUL3LgOlYO32-CTkPJ16OIpXArQpHvxPhTwU0fjkiV7ed7dX5cx5oxXvti3GS1l53-',
    alt: 'Chamomile and Rosebud Ceramic Botanical Candle',
    description:
      'Hand-poured beeswax and soy blend infused with Roman chamomile, crushed rosebud, and warm cedarwood in a reusable ceramic jar.',
    details: ['55-hour clean burn time', '100% pure essential oil blend', 'Reusable cream stoneware vessel'],
    variants: ['220g Single Wick', '380g Twin Wick'],
  },
  {
    id: 'pearl-botanical-comb',
    name: 'Pearl Botanical Hair Comb',
    price: 64.0,
    badgeText: 'New Arrival',
    rating: 5.0,
    category: 'gift-collections',
    collection: 'gifts',
    section: 'new-arrivals',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrApHGKn1yD7GVNzUj1gKpGTl1WpYI_ZWcZoAcAAJCL70BBrpC6as4flEQlaHMYLUVDqi1ab7A_ayUpPrAB3lAurtR4VyoDoMlMmgW77Wd7cyB0dblWUira1G7AUn53BCfXYyR1WIKsp06IOiTU4HwyKpbyYW38V92i1qYiLgqKSkegqj9xnjC4GgNnYTgxXLqzVMfixEvhDWauERyErpcCi88t7LFH5H1PBmDyRI9ItMA8MPKvm0otB',
    alt: 'Muted Gold Botanical Leaf and Freshwater Pearl Hair Comb',
    description:
      'Delicate hand-wired brass olive leaves accented with natural freshwater baroque pearls for bridal styling or sunlit afternoons.',
    details: ['18k matte gold-plated brass', 'Genuine freshwater pearls', 'Presented in velvet gift pouch'],
    variants: ['Single Comb', 'Matched Pair'],
  },
];

export const WHY_US_ITEMS: WhyUsItem[] = [
  {
    id: 'curated',
    icon: 'local_florist',
    title: 'Carefully Curated Collections',
    description: 'Seasonal florals and natural-fiber wardrobe staples edited to pair effortlessly together.',
  },
  {
    id: 'quality',
    icon: 'verified',
    title: 'Quality You Can Trust',
    description: 'Farm-direct blooms conditioned for seven-day freshness alongside ethically tailored fabrics.',
  },
  {
    id: 'secure',
    icon: 'lock',
    title: 'Secure Shopping Experience',
    description: 'Encrypted checkout, insured same-day floral courier, and effortless 30-day apparel returns.',
  },
  {
    id: 'service',
    icon: 'spa',
    title: 'Customer-Focused Service',
    description: 'Handwritten gift notes, personal styling advice, and attentive care from our atelier team.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'sophia',
    quote:
      '"The Blush Peony arrangement lasted over a week and filled our entire dining room with the softest scent. The packaging felt like opening a keepsake."',
    initials: 'SC',
    name: 'Sophia Castellano',
    location: 'San Francisco, CA',
    avatarVariant: 'sage',
  },
  {
    id: 'margot',
    quote:
      '"I ordered the Ivory Mulberry Silk Dress alongside a hand-tied bouquet for my sister\'s bridal brunch. Both arrived on time and looked extraordinary."',
    initials: 'ML',
    name: 'Margot Laurent',
    location: 'Brooklyn, NY',
    avatarVariant: 'rose',
  },
  {
    id: 'amelia',
    quote:
      '"BloomWeave has become my go-to for meaningful gifts. The linen trench fits like it was tailored for me, and the handwritten note card is such a lovely touch."',
    initials: 'AR',
    name: 'Amelia Reid',
    location: 'Seattle, WA',
    avatarVariant: 'sage',
  },
];

export const CATEGORY_LABELS: Record<CategorySlug, string> = {
  all: 'All Products',
  'fresh-flowers': 'Fresh Flowers',
  'flower-bouquets': 'Flower Bouquets',
  'womens-clothing': "Women's Clothing",
  'gift-collections': 'Gift Collections',
};

export const COLLECTION_LABELS: Record<CollectionSlug, string> = {
  'spring-atelier': 'Spring Atelier',
  'botanical-silk': 'Botanical Silk Edit',
  gifts: 'Gift Collections',
};
