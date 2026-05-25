export const STORAGE_KEYS = {
  USERS: 'ec_users',
  ADMINS: 'ec_admins',
  PRODUCTS: 'ec_products',
  CATEGORIES: 'ec_categories',
  ORDERS: 'ec_orders',
  REVIEWS: 'ec_reviews',
  COUPONS: 'ec_coupons',
  SESSION: 'ec_session',
  CARTS: 'ec_carts',
  WISHLISTS: 'ec_wishlists',
  ADDRESSES: 'ec_addresses',
  PREFERENCES: 'ec_preferences',
};

export const sampleCategories = [
  { id: 'c1', name: 'Electronics', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200', subcategories: ['Phones', 'Laptops', 'Audio'] },
  { id: 'c2', name: 'Clothing', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1200', subcategories: ['Men', 'Women', 'Kids'] },
  { id: 'c3', name: 'Home & Living', image: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=1200', subcategories: ['Kitchen', 'Decor', 'Furniture'] },
  { id: 'c4', name: 'Books', image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=1200', subcategories: ['Fiction', 'Business', 'Self-Help'] },
];

export const sampleReviews = [];
export const defaultAdmins = [
  {
    id: 'a_default_1',
    fullName: 'Heet Admin',
    email: 'heet@gmail.com',
    password: '12345678',
    createdAt: Date.now(),
  },
];

export const sampleProducts = [
  {
    id: 'p_admin_1',
    name: 'Aero Wireless Headphones',
    description: 'Comfortable over-ear headphones with balanced sound.',
    fullDescription: 'Premium wireless headphones with long battery life and noise isolation.',
    price: 79,
    stock: 25,
    category: 'Electronics',
    brand: 'Aero',
    sku: 'AERO-HP-001',
    images: ['https://picsum.photos/seed/admin1/600/600'],
    colors: ['#111111', '#2563eb'],
    sizes: [],
    active: true,
    rating: 4.4,
    discount: 10,
    createdAt: Date.now(),
  },
  {
    id: 'p_admin_2',
    name: 'Urban Cotton Hoodie',
    description: 'Soft everyday hoodie for all seasons.',
    fullDescription: 'Relaxed fit cotton hoodie with durable stitching and premium fabric.',
    price: 42,
    stock: 40,
    category: 'Clothing',
    brand: 'UrbanZ',
    sku: 'URBZ-HD-101',
    images: ['https://picsum.photos/seed/admin2/600/600'],
    colors: ['#000000', '#ef4444'],
    sizes: ['S', 'M', 'L', 'XL'],
    active: true,
    rating: 4.2,
    discount: 0,
    createdAt: Date.now(),
  },
  {
    id: 'p_admin_3',
    name: 'Minimal Desk Lamp',
    description: 'Warm LED desk lamp with adjustable angle.',
    fullDescription: 'Modern home and office desk lamp with low power consumption.',
    price: 29,
    stock: 18,
    category: 'Home & Living',
    brand: 'HomeNest',
    sku: 'HN-LMP-554',
    images: ['https://picsum.photos/seed/admin3/600/600'],
    colors: ['#ffffff', '#000000'],
    sizes: [],
    active: true,
    rating: 4.1,
    discount: 5,
    createdAt: Date.now(),
  },
];

export const sampleCoupons = {
  SAVE10: 10,
  SAVE20: 20,
};

export const initStorage = () => {
  const versionKey = 'ec_seed_version';
  const currentVersion = 'admin_v4';
  if (localStorage.getItem(versionKey) !== currentVersion) {
    localStorage.removeItem(STORAGE_KEYS.PRODUCTS);
    localStorage.removeItem(STORAGE_KEYS.REVIEWS);
    localStorage.removeItem(STORAGE_KEYS.ADMINS);
    localStorage.removeItem('ec_sellers');
    localStorage.setItem(versionKey, currentVersion);
  }

  const seeds = [
    [STORAGE_KEYS.PRODUCTS, sampleProducts],
    [STORAGE_KEYS.CATEGORIES, sampleCategories],
    [STORAGE_KEYS.REVIEWS, sampleReviews],
    [STORAGE_KEYS.COUPONS, sampleCoupons],
    [STORAGE_KEYS.USERS, []],
    [STORAGE_KEYS.ADMINS, defaultAdmins],
    [STORAGE_KEYS.ORDERS, []],
    [STORAGE_KEYS.CARTS, {}],
    [STORAGE_KEYS.WISHLISTS, {}],
    [STORAGE_KEYS.ADDRESSES, {}],
    [STORAGE_KEYS.PREFERENCES, { theme: 'light', currency: 'USD' }],
  ];

  seeds.forEach(([k, v]) => {
    if (!localStorage.getItem(k)) localStorage.setItem(k, JSON.stringify(v));
  });
};
