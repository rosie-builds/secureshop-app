"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { IconSearch, IconArrow, IconShieldCheck, IconClose, IconWifi, IconCart } from "./Icons";
import { Logo } from "./Logo";
import HeroCarousel from "./HeroCarousel";
import { ProductCard, ProductImage, BottomNav, CartPill } from "./ui";
import { PRODUCTS, CATEGORIES, useStore, productsInCategory } from "./store";

export default function HomeScreen() {
  const { addToCart, count } = useStore();
  const [cat, setCat] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState("");
  const [toast, setToast] = useState("");
  const toastTimer = useRef(null);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const notify = (message) => {
    setToast(message);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 1800);
  };

  const needle = q.trim().toLowerCase();

  const matches = (p) =>
    p.name.toLowerCase().includes(needle) || p.brand.toLowerCase().includes(needle);

  // The home grid stays short: the featured picks, or a whole category once one is tapped.
  const trending = useMemo(() => {
    if (needle) {
      return PRODUCTS.filter((p) => (!cat || p.cats.includes(cat)) && matches(p));
    }
    return cat ? productsInCategory(cat) : PRODUCTS.filter((p) => p.featured);
  }, [cat, needle]);

  // The in-page search sheet looks through the whole catalogue.
  const results = useMemo(() => {
    if (!needle) return cat ? productsInCategory(cat) : PRODUCTS.filter((p) => p.featured);
    return PRODUCTS.filter((p) => (!cat || p.cats.includes(cat)) && matches(p));
  }, [cat, needle]);

  return (
    <div className="min-h-screen bg-[#f2f6f3]">
      <div className="relative mx-auto min-h-screen w-full max-w-[430px] overflow-x-clip bg-[#f2f6f3] pb-28">
        <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle_at_center,#d7f2e4,rgba(215,242,228,0)_70%)]" />

        <header className="relative flex items-start justify-between px-4 pt-4">
          <Logo />
          <div className="flex items-center gap-2 pt-0.5">
            <button
              type="button"
              aria-label="Search"
              onClick={() => setSearchOpen(true)}
              className="grid h-10 w-10 place-items-center rounded-full bg-white text-forest-800 shadow-[0_8px_18px_-10px_rgba(8,46,32,0.55)] ring-1 ring-black/[0.03] transition active:scale-95"
            >
              <IconSearch className="h-[18px] w-[18px]" />
            </button>
            <CartPill count={count} />
          </div>
        </header>

        <HeroCarousel />

        <section className="-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {CATEGORIES.map((c) => {
            const active = cat === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setCat(active ? null : c.id)}
                aria-pressed={active}
                className={`flex w-[74px] shrink-0 flex-col items-center gap-1 rounded-2xl border px-1 pb-2 pt-3 transition ${
                  active
                    ? "border-leaf-400 bg-white shadow-[0_12px_22px_-16px_rgba(8,46,32,0.65)]"
                    : "border-mint-200 bg-mint-100 active:scale-[0.97]"
                }`}
              >
                <span className="grid h-[52px] w-[52px] place-items-center">
                  {c.id === "sensors" ? (
                    <span className="relative block h-[46px] w-[46px]">
                      <ProductImage src={c.img} className="h-[46px] w-[46px]" />
                      <IconWifi className="absolute -right-1 -top-1 h-3.5 w-3.5 text-forest-600" />
                    </span>
                  ) : (
                    <ProductImage src={c.img} className="h-[46px] w-[46px]" />
                  )}
                </span>
                <span className="text-center text-[9.5px] font-bold leading-[1.2] text-forest-900">{c.name}</span>
              </button>
            );
          })}
        </section>

        <section className="mt-5 px-4">
          <div className="flex items-end justify-between">
            <h2 className="text-[17px] font-extrabold tracking-[-0.025em] text-forest-900">Trending Products</h2>
            <Link
              href="/categories"
              className="flex items-center gap-1 pb-0.5 text-[11px] font-bold text-forest-600 transition active:opacity-60"
            >
              See All
              <IconArrow className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2.5">
            {trending.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

          {trending.length === 0 && (
            <div className="mt-4 rounded-2xl border border-dashed border-mint-200 bg-white/60 py-8 text-center">
              <p className="text-[12px] font-semibold text-forest-900/55">Nothing in this view yet.</p>
              <button
                type="button"
                onClick={() => {
                  setCat(null);
                  setQ("");
                }}
                className="mt-2 text-[11px] font-bold text-forest-600"
              >
                Show all products
              </button>
            </div>
          )}
        </section>

        <section className="relative mx-4 mt-4 overflow-hidden rounded-[20px] bg-[linear-gradient(100deg,#0b3d2a_0%,#0f6b45_55%,#16945a_100%)] px-3.5 py-3.5 shadow-[0_18px_34px_-24px_rgba(8,46,32,0.9)]">
          <div className="relative flex items-center gap-2.5">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/15 ring-1 ring-white/25">
              <IconShieldCheck className="h-5 w-5 text-leaf-400" />
            </div>
            <div className="min-w-0">
              <p className="text-[14px] font-extrabold leading-tight text-white">
                Up to <span className="text-leaf-400">50% OFF</span>
              </p>
              <p className="whitespace-nowrap text-[8.5px] font-medium text-white/75">
                On Selected Security Cameras
              </p>
            </div>
            <Link
              href="/search?deals=1"
              className="relative z-10 ml-auto shrink-0 rounded-full bg-white px-2.5 py-1.5 text-[9px] font-extrabold text-forest-800 shadow-[0_6px_14px_-8px_rgba(0,0,0,0.7)] transition active:scale-95"
            >
              Shop Now →
            </Link>
            <ProductImage
              src="/images/promo-camera.png"
              className="pointer-events-none -my-4 -mr-3 h-[66px] w-[80px] shrink-0"
            />
          </div>
        </section>

        <BottomNav />

        {searchOpen && (
          <div className="animate-fade fixed inset-0 z-40 mx-auto flex w-full max-w-[430px] flex-col bg-[#f2f6f3]/95 px-4 pt-4 backdrop-blur-sm">
            <div className="flex items-center gap-2">
              <div className="flex flex-1 items-center gap-2 rounded-full bg-white px-3 py-2.5 ring-1 ring-mint-200">
                <IconSearch className="h-4 w-4 text-forest-800/55" />
                <input
                  autoFocus
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search products…"
                  className="w-full bg-transparent text-[13px] font-medium text-forest-900 outline-none placeholder:text-forest-900/35"
                />
              </div>
              <button
                type="button"
                aria-label="Close search"
                onClick={() => {
                  setSearchOpen(false);
                  setQ("");
                }}
                className="grid h-10 w-10 place-items-center rounded-full bg-white text-forest-900 ring-1 ring-mint-200"
              >
                <IconClose className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-3 space-y-2 overflow-y-auto pb-28">
              {results.map((p) => (
                <div key={p.id} className="flex items-center gap-3 rounded-2xl bg-white p-2.5 ring-1 ring-black/[0.03]">
                  <Link href={`/product/${p.id}`} className="flex min-w-0 flex-1 items-center gap-3">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[linear-gradient(160deg,#f8fbf9,#eaf2ee)]">
                      <ProductImage src={p.img} className="h-10 w-9" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[12px] font-bold text-forest-900">{p.name}</p>
                      <p className="mt-0.5 text-[11px] font-extrabold text-[#0f9a53]">${p.price}</p>
                    </div>
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      addToCart(p.id);
                      notify(`${p.name} added to cart`);
                    }}
                    className="rounded-full bg-[#0f6b45] px-3 py-1.5 text-[10px] font-extrabold text-white"
                  >
                    Add
                  </button>
                </div>
              ))}
              {trending.length === 0 && (
                <p className="mt-10 text-center text-[12px] font-medium text-forest-900/45">No products match “{q}”.</p>
              )}
              <Link
                href={`/search${q ? `?q=${encodeURIComponent(q)}` : ""}`}
                className="mt-2 flex items-center justify-center gap-1 rounded-2xl bg-white py-2.5 text-[11px] font-bold text-forest-600 ring-1 ring-mint-200"
              >
                Open search with filters
                <IconArrow className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        )}

        {toast && (
          <div className="animate-rise fixed bottom-24 left-1/2 z-50 flex w-max max-w-[300px] -translate-x-1/2 items-center gap-2 rounded-full bg-forest-900 px-4 py-2 text-center text-[11px] font-semibold text-white shadow-[0_16px_30px_-16px_rgba(8,46,32,0.9)]">
            <IconCart className="h-3.5 w-3.5 text-leaf-400" />
            {toast}
          </div>
        )}
      </div>
    </div>
  );
}
