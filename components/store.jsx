"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { DELIVERY_FEE, EXPRESS_FEE, FREE_DELIVERY_OVER, productById } from "./catalog";
import { playSound } from "./sound";
import { currentUser, signIn as authSignIn, signUp as authSignUp, signOut as authSignOut } from "./auth";

export {
  PRODUCTS,
  CATEGORIES,
  DELIVERY_FEE,
  FREE_DELIVERY_OVER,
  EXPRESS_FEE,
  productById,
  productsInCategory,
  money,
} from "./catalog";

const StoreContext = createContext(null);
const STORAGE_KEY = "secureshop-v1";

export function StoreProvider({ children }) {
  // The demo starts with two items already in the bag, the way the reference design shows it.
  const [cart, setCart] = useState([
    { id: "h6c", qty: 1, color: "Cloud white" },
    { id: "tapo", qty: 1, color: "Cloud white" },
  ]);
  const [wish, setWish] = useState([]);
  // One delivered order from a previous visit, so the account screen has something to show.
  const [orders, setOrders] = useState([
    {
      id: "SS-104278",
      date: "2026-12-06T10:20:00.000Z",
      address: { name: "Mohamed", line1: "24 El Gomhoreya St", line2: "Mansoura, Dakahlia 35511" },
      payment: "card",
      shipping: "standard",
      items: [{ id: "imou", qty: 1, color: "Cloud white" }],
      total: 49.98,
      status: "Delivered",
    },
  ]);
  const [ready, setReady] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        if (Array.isArray(saved.cart)) setCart(saved.cart);
        if (Array.isArray(saved.wish)) setWish(saved.wish);
        if (Array.isArray(saved.orders)) setOrders(saved.orders);
        if (typeof saved.soundOn === "boolean") setSoundOn(saved.soundOn);
      }
    } catch {}
    setUser(currentUser());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ cart, wish, orders, soundOn }));
    } catch {}
  }, [cart, wish, orders, soundOn, ready]);

  const api = useMemo(() => {
    const addToCart = (id, qty = 1, color) => {
      const product = productById(id);
      if (!product) return;
      const chosen = color || product.colors[0].name;
      setCart((prev) => {
        const hit = prev.find((line) => line.id === id && line.color === chosen);
        if (hit) return prev.map((line) => (line === hit ? { ...line, qty: line.qty + qty } : line));
        return [...prev, { id, qty, color: chosen }];
      });
    };

    const setQty = (id, color, qty) => {
      setCart((prev) =>
        qty <= 0
          ? prev.filter((line) => !(line.id === id && line.color === color))
          : prev.map((line) => (line.id === id && line.color === color ? { ...line, qty } : line))
      );
    };

    const removeLine = (id, color) =>
      setCart((prev) => prev.filter((line) => !(line.id === id && line.color === color)));

    const toggleWish = (id) => {
      const adding = !wish.includes(id);
      playSound(adding ? "heart-tap" : "heart-tap", soundOn);
      setWish((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
    };

    const moveToCart = (id) => {
      addToCart(id, 1);
      setWish((prev) => prev.filter((x) => x !== id));
    };

    const clearCart = () => setCart([]);

    const placeOrder = ({ address, payment, shipping }) => {
      const order = {
        id: `SS-${Math.floor(100000 + Math.random() * 899999)}`,
        date: new Date().toISOString(),
        address,
        payment,
        shipping,
        items: cart.map((line) => ({ ...line })),
        total: totals.total + (shipping === "express" ? EXPRESS_FEE : 0),
        status: "Processing",
      };
      setOrders((prev) => [order, ...prev]);
      setCart([]);
      playSound("cha-ching", soundOn);
      return order;
    };

    const lines = cart
      .map((line) => ({ ...line, product: productById(line.id) }))
      .filter((line) => line.product);
    const count = lines.reduce((n, line) => n + line.qty, 0);
    const subtotal = lines.reduce((n, line) => n + line.product.price * line.qty, 0);
    const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_OVER ? 0 : DELIVERY_FEE;
    const totals = { subtotal, delivery, total: subtotal + delivery };

    return {
      cart,
      lines,
      count,
      wish,
      orders,
      totals,
      addToCart,
      setQty,
      removeLine,
      toggleWish,
      moveToCart,
      clearCart,
      placeOrder,
      soundOn,
      toggleSound: () => setSoundOn((v) => !v),
      user,
      signIn: async (creds) => {
        const session = await authSignIn(creds);
        setUser(session);
        return session;
      },
      signUp: async (details) => {
        const session = await authSignUp(details);
        setUser(session);
        return session;
      },
      signOut: () => {
        authSignOut();
        setUser(null);
      },
    };
  }, [cart, wish, orders, soundOn, user]);

  return <StoreContext.Provider value={api}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
