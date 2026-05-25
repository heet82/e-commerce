import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { STORAGE_KEYS } from '../data/sampleData';
import { getLS, setLS, uid } from '../utils/storage';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [session, setSession] = useState(getLS(STORAGE_KEYS.SESSION, null));
  const [products, setProducts] = useState(getLS(STORAGE_KEYS.PRODUCTS, []));
  const [orders, setOrders] = useState(getLS(STORAGE_KEYS.ORDERS, []));
  const [reviews, setReviews] = useState(getLS(STORAGE_KEYS.REVIEWS, []));
  const [carts, setCarts] = useState(getLS(STORAGE_KEYS.CARTS, {}));
  const [wishlists, setWishlists] = useState(getLS(STORAGE_KEYS.WISHLISTS, {}));
  const [users, setUsers] = useState(getLS(STORAGE_KEYS.USERS, []));
  const [admins, setAdmins] = useState(getLS(STORAGE_KEYS.ADMINS, []));
  const [coupons, setCoupons] = useState(getLS(STORAGE_KEYS.COUPONS, {}));

  useEffect(() => {
    setLS(STORAGE_KEYS.USERS, users);
  }, [users]);

  useEffect(() => {
    setLS(STORAGE_KEYS.ADMINS, admins);
  }, [admins]);

  useEffect(() => {
    setLS(STORAGE_KEYS.COUPONS, coupons);
  }, [coupons]);

  useEffect(() => {
    setLS(STORAGE_KEYS.CARTS, carts);
  }, [carts]);

  useEffect(() => {
    setLS(STORAGE_KEYS.WISHLISTS, wishlists);
  }, [wishlists]);

  useEffect(() => {
    const handleStorage = (event) => {
      if (!event.key) return;

      if (event.key === STORAGE_KEYS.ORDERS) {
        setOrders(getLS(STORAGE_KEYS.ORDERS, []));
      }
      if (event.key === STORAGE_KEYS.PRODUCTS) {
        setProducts(getLS(STORAGE_KEYS.PRODUCTS, []));
      }
      if (event.key === STORAGE_KEYS.REVIEWS) {
        setReviews(getLS(STORAGE_KEYS.REVIEWS, []));
      }
      if (event.key === STORAGE_KEYS.CARTS) {
        setCarts(getLS(STORAGE_KEYS.CARTS, {}));
      }
      if (event.key === STORAGE_KEYS.WISHLISTS) {
        setWishlists(getLS(STORAGE_KEYS.WISHLISTS, {}));
      }
      if (event.key === STORAGE_KEYS.SESSION) {
        setSession(getLS(STORAGE_KEYS.SESSION, null));
      }
      if (event.key === STORAGE_KEYS.USERS) {
        setUsers(getLS(STORAGE_KEYS.USERS, []));
      }
      if (event.key === STORAGE_KEYS.ADMINS) {
        setAdmins(getLS(STORAGE_KEYS.ADMINS, []));
      }
      if (event.key === STORAGE_KEYS.COUPONS) {
        setCoupons(getLS(STORAGE_KEYS.COUPONS, {}));
      }
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const currentUser = session?.role === 'client' ? users.find((u) => u.id === session.id) : null;
  const currentAdmin = session?.role === 'admin' ? admins.find((a) => a.id === session.id) : null;

  const saveSession = (s) => {
    setSession(s);
    if (s) setLS(STORAGE_KEYS.SESSION, s);
    else localStorage.removeItem(STORAGE_KEYS.SESSION);
  };

  const auth = {
    registerClient: (payload) => {
      if (users.some((u) => u.email === payload.email)) return { ok: false, message: 'Email already exists' };
      const user = { id: uid('u'), ...payload, createdAt: Date.now() };
      setUsers((prev) => [...prev, user]);
      saveSession({ id: user.id, role: 'client' });
      return { ok: true };
    },
    registerAdmin: () => ({ ok: false, message: 'Admin registration is disabled' }),
    loginClient: (email, password) => {
      const user = users.find((u) => u.email === email && u.password === password);
      if (!user) return { ok: false, message: 'Invalid credentials' };
      saveSession({ id: user.id, role: 'client' });
      return { ok: true };
    },
    loginAdmin: (email, password) => {
      const admin = admins.find((a) => a.email === email && a.password === password);
      if (!admin) return { ok: false, message: 'Invalid credentials' };
      saveSession({ id: admin.id, role: 'admin' });
      return { ok: true };
    },
    logout: () => saveSession(null),
  };

  const cart = {
    getItems: () => (currentUser ? carts[currentUser.id] || [] : []),
    add: (product, qty = 1, opts = {}) => {
      if (!currentUser) return { ok: false, message: 'Please login first' };
      const key = currentUser.id;
      const items = [...(carts[key] || [])];
      const idx = items.findIndex((i) => i.productId === product.id && i.size === opts.size && i.color === opts.color);
      if (idx >= 0) items[idx].qty = Math.min(10, items[idx].qty + qty);
      else items.push({ id: uid('ci'), productId: product.id, qty: Math.min(10, qty), ...opts });
      setCarts((prev) => ({ ...prev, [key]: items }));
      return { ok: true };
    },
    updateQty: (itemId, qty) => {
      if (!currentUser) return;
      const key = currentUser.id;
      setCarts((prev) => ({
        ...prev,
        [key]: (prev[key] || []).map((i) => (i.id === itemId ? { ...i, qty: Math.min(10, Math.max(1, qty)) } : i)),
      }));
    },
    remove: (itemId) => {
      if (!currentUser) return;
      const key = currentUser.id;
      setCarts((prev) => ({ ...prev, [key]: (prev[key] || []).filter((i) => i.id !== itemId) }));
    },
    clear: () => {
      if (!currentUser) return;
      const key = currentUser.id;
      setCarts((prev) => ({ ...prev, [key]: [] }));
    },
  };

  const wishlist = {
    get: () => (currentUser ? wishlists[currentUser.id] || [] : []),
    toggle: (productId) => {
      if (!currentUser) return;
      const key = currentUser.id;
      const arr = wishlists[key] || [];
      const next = arr.includes(productId) ? arr.filter((id) => id !== productId) : [...arr, productId];
      setWishlists((prev) => ({ ...prev, [key]: next }));
    },
  };

  const placeOrder = ({ items, shipping, payment, couponCode }) => {
    const order = {
      id: uid('ord'),
      orderNumber: `ORD-${Math.floor(Math.random() * 900000 + 100000)}`,
      trackingId: `TRK-${Math.floor(Math.random() * 900000 + 100000)}`,
      userId: currentUser?.id,
      items,
      shipping,
      payment,
      couponCode,
      status: 'Processing',
      createdAt: Date.now(),
    };
    setOrders((prev) => {
      const next = [order, ...prev];
      setLS(STORAGE_KEYS.ORDERS, next);
      return next;
    });
    cart.clear();
    return order;
  };

  const admin = {
    addProduct: (payload) => {
      const item = { id: uid('p'), createdAt: Date.now(), active: true, rating: 0, discount: 0, ...payload };
      const next = [item, ...products];
      setProducts(next);
      setLS(STORAGE_KEYS.PRODUCTS, next);
    },
    updateProduct: (id, patch) => {
      const next = products.map((p) => (p.id === id ? { ...p, ...patch } : p));
      setProducts(next);
      setLS(STORAGE_KEYS.PRODUCTS, next);
    },
    deleteProduct: (id) => {
      const next = products.filter((p) => p.id !== id);
      setProducts(next);
      setLS(STORAGE_KEYS.PRODUCTS, next);
    },
    updateOrderStatus: (orderId, status, trackingNumber = '') => {
      const next = orders.map((o) => (o.id === orderId ? { ...o, status, trackingNumber } : o));
      setOrders(next);
      setLS(STORAGE_KEYS.ORDERS, next);
    },
    getStats: () => {
      const totalRevenue = orders.reduce((sum, o) => sum + o.items.reduce((s, i) => s + i.price * i.qty, 0), 0);
      return {
        totalProducts: products.length,
        totalOrders: orders.length,
        totalRevenue,
        pendingOrders: orders.filter((o) => o.status === 'Processing').length,
        totalUsers: users.length,
      };
    },
    getUsers: () => users,
    getOrders: () => orders,
  };

  const value = useMemo(
    () => ({ products, orders, reviews, coupons, session, currentUser, currentAdmin, auth, cart, wishlist, placeOrder, admin }),
    [products, orders, reviews, session, currentUser, currentAdmin]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => useContext(AppContext);
