"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { IconArrow, IconCart } from "../../components/Icons";
import { BottomNav, ScreenHeader, ProductImage, Rating } from "../../components/ui";
import { CATEGORIES, PRODUCTS, useStore, productsInCategory } from "../../components/store";

function WideRow({ product }) {
  const { addToCart } = useStore();
  return (
    <div className="relative flex items-center gap-3 rounded-[20px] bg-white p-2.5 shadow-[0_14px_26px_-22px_rgba(8,46,32,0.7)] ring-1 ring-black/[0.035]">
      <Link href={`/product/${product.id}`} className="flex min-w-0 flex-1 items-center gap-3">
        <div className="grid h-[62px] w-[62px] shrink-0 place-items-center rounded-xl bg-[linear-gradient(160deg,#f8fbf9,#e9f1ed)]">
          <ProductImage src={product.img} className="h-[56px] w-[52px]" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="line-clamp-1 text-[11.5px] font-bold text-forest-900">{product.name}</p>
          <div className="mt-1 flex items-center gap-2">
            <Rating value={product.rating} count={product.reviews} />
          </div>
          <p className="mt-1 text-[13px] font-extrabold tracking-[-0.03em] text-[#0f9a53]">
            ${product.price}
            <span className="ml-1.5 text-[10px] font-semibold text-forest-900/30 line-through">
              ${product.was}
            </span>
          </p>
        </div>
      </Link>
      <button
        type="button"
        aria-label={`Add ${product.name} to cart`}
        onClick={() => addToCart(product.id)}
        className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#0f6b45] text-white shadow-[0_8px_14px_-8px_rgba(15,107,69,0.9)] active:scale-90"
      >
        <IconCart className="h-[15px] w-[15px]" />
      </button>
    </div>
  );
}

export default function CategoriesPage() {
  const [active, setActive] = useState(null);

  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("cat");
    if (wanted) setActive(wanted);
  }, []);
  const list = active ? productsInCategory(active) : PRODUCTS;
  const activeCat = CATEGORIES.find((c) => c.id === active);

  return (
    <div className="min-h-screen bg-[#f2f6f3]">
      <div className="relative mx-auto min-h-screen w-full max-w-[430px] pb-28">
        <ScreenHeader title="Categories" subtitle="Browse by where you need eyes" back={null} />

        <div className="px-4 pt-1">
          <div className="grid grid-cols-2 gap-2.5">
            {CATEGORIES.map((c) => {
              const on = active === c.id;
              const n = productsInCategory(c.id).length;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActive(on ? null : c.id)}
                  aria-pressed={on}
                  className={`overflow-hidden rounded-[22px] border p-2.5 text-left transition ${
                    on
                      ? "border-leaf-400 bg-white shadow-[0_16px_28px_-20px_rgba(8,46,32,0.75)]"
                      : "border-mint-200 bg-mint-100 active:scale-[0.98]"
                  }`}
                >
                  <div className="grid h-[86px] place-items-center rounded-[16px] bg-[linear-gradient(160deg,#ffffff,#eef5f1)]">
                    <ProductImage src={c.img} className="h-[74px] w-[78px]" />
                  </div>
                  <p className="mt-2 text-[12px] font-extrabold leading-tight text-forest-900">{c.name}</p>
                  <p className="mt-0.5 text-[9px] font-semibold text-forest-900/45">
                    {n} {n === 1 ? "product" : "products"} · {c.blurb}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex items-end justify-between">
            <h2 className="text-[15px] font-extrabold tracking-[-0.02em] text-forest-900">
              {activeCat ? activeCat.name : "All products"}
            </h2>
            <span className="pb-0.5 text-[10px] font-bold text-forest-900/40">
              {list.length} {list.length === 1 ? "item" : "items"}
            </span>
          </div>

          <div className="mt-2.5 space-y-2.5">
            {list.map((p) => (
              <WideRow key={p.id} product={p} />
            ))}
          </div>

          <Link
            href="/search"
            className="mt-4 flex items-center justify-center gap-1.5 rounded-full bg-white py-2.5 text-[11px] font-bold text-forest-600 ring-1 ring-mint-200"
          >
            Search everything
            <IconArrow className="h-3.5 w-3.5" />
          </Link>
        </div>

        <BottomNav />
      </div>
    </div>
  );
}
