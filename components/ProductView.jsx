"use client";

import Link from "next/link";
import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { IconBack, IconHeart, IconStar, IconTruck, IconShieldCheck, IconCart } from "./Icons";
import { ProductImage } from "./ui";
import { productById, useStore, money, PRODUCTS } from "./store";

export default function ProductPage() {
  const params = useParams();
  const router = useRouter();
  const product = productById(params.id) || PRODUCTS[0];
  const { addToCart, toggleWish, wish } = useStore();
  const [color, setColor] = useState(product.colors[0].name);
  const [qty, setQty] = useState(1);
  const wished = wish.includes(product.id);

  return (
    <div className="min-h-screen bg-[#f2f6f3]">
      <div className="relative mx-auto min-h-screen w-full max-w-[430px] pb-32">
        <div className="px-4 pt-4">
          <div className="relative overflow-hidden rounded-[26px] bg-[linear-gradient(160deg,#ffffff_0%,#e8f3ec_60%,#d8ece1_100%)] shadow-[0_18px_34px_-26px_rgba(8,46,32,0.8)]">
            <div className="flex items-center justify-between px-3 pt-3">
              <Link
                href="/"
                aria-label="Back"
                className="grid h-9 w-9 place-items-center rounded-full bg-white/90 text-forest-900 shadow-[0_8px_18px_-12px_rgba(8,46,32,0.5)] ring-1 ring-black/[0.03]"
              >
                <IconBack className="h-[17px] w-[17px]" />
              </Link>
              <button
                type="button"
                aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
                aria-pressed={wished}
                onClick={() => toggleWish(product.id)}
                className={`grid h-9 w-9 place-items-center rounded-full bg-white/90 shadow-[0_8px_18px_-12px_rgba(8,46,32,0.5)] ring-1 ring-black/[0.03] ${
                  wished ? "text-[#ef4d5e]" : "text-forest-900/55"
                }`}
              >
                <IconHeart className="h-[17px] w-[17px]" filled={wished} />
              </button>
            </div>

            <div className="grid h-[248px] place-items-center">
              <ProductImage src={product.img} className="h-[210px] w-[220px]" />
            </div>

            <div className="absolute bottom-3 left-3 flex items-center gap-1.5">
              <span className="rounded-full bg-forest-800/90 px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-wide text-leaf-400">
                {product.badge}
              </span>
              <span className="rounded-full bg-white/85 px-2.5 py-1 text-[9px] font-bold text-forest-900/60">
                {product.brand}
              </span>
            </div>
          </div>

          <div className="mt-4">
            <h1 className="text-[19px] font-extrabold leading-tight tracking-[-0.025em] text-forest-900">
              {product.name}
            </h1>
            <div className="mt-1.5 flex items-center gap-2">
              <span className="flex items-center gap-1 rounded-full bg-white px-2 py-1 ring-1 ring-mint-200">
                <IconStar className="h-3 w-3 text-[#f7b731]" />
                <span className="text-[10.5px] font-extrabold text-forest-900">{product.rating}</span>
              </span>
              <span className="text-[10.5px] font-semibold text-forest-900/45">{product.reviews} reviews</span>
            </div>

            <div className="mt-3 flex items-end gap-2">
              <span className="text-[24px] font-extrabold tracking-[-0.03em] text-[#0f9a53]">
                {money(product.price)}
              </span>
              <span className="pb-1 text-[12px] font-semibold text-forest-900/30 line-through">
                {money(product.was)}
              </span>
              <span className="mb-1 rounded-full bg-leaf-400/20 px-2 py-0.5 text-[9.5px] font-extrabold text-forest-700">
                -{Math.round((1 - product.price / product.was) * 100)}%
              </span>
            </div>
          </div>

          <div className="mt-4">
            <p className="text-[10.5px] font-extrabold uppercase tracking-wide text-forest-900/40">Colour</p>
            <div className="mt-2 flex items-center gap-2">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setColor(c.name)}
                  className={`flex items-center gap-2 rounded-full border py-1 pl-1 pr-3 text-[10.5px] font-bold transition ${
                    color === c.name
                      ? "border-forest-800 bg-white text-forest-900"
                      : "border-mint-200 bg-white/60 text-forest-900/55"
                  }`}
                >
                  <span
                    className="grid h-6 w-6 place-items-center rounded-full ring-1 ring-black/10"
                    style={{ background: c.hex }}
                  >
                    {color === c.name ? <span className="h-2 w-2 rounded-full bg-forest-800" /> : null}
                  </span>
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {product.features.map((f) => (
              <span
                key={f}
                className="rounded-full border border-mint-200 bg-white px-2.5 py-1 text-[9.5px] font-bold text-forest-900/65"
              >
                {f}
              </span>
            ))}
          </div>

          <p className="mt-4 text-[11.5px] font-medium leading-[1.65] text-forest-900/60">{product.desc}</p>

          <div className="mt-4 space-y-2">
            <div className="flex items-center gap-2.5 rounded-2xl bg-white p-3 ring-1 ring-mint-100">
              <span className="grid h-8 w-8 place-items-center rounded-xl bg-mint-100 text-forest-700">
                <IconTruck className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[11px] font-bold text-forest-900">Free delivery over $100</p>
                <p className="text-[9.5px] font-medium text-forest-900/45">Arrives in 2-4 days · 30-day returns</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 rounded-2xl bg-white p-3 ring-1 ring-mint-100">
              <span className="grid h-8 w-8 place-items-center rounded-xl bg-mint-100 text-forest-700">
                <IconShieldCheck className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[11px] font-bold text-forest-900">2-year SecureShop warranty</p>
                <p className="text-[9.5px] font-medium text-forest-900/45">Free replacement on hardware faults</p>
              </div>
            </div>
          </div>
        </div>

        <div className="fixed inset-x-0 bottom-0 z-30 mx-auto w-full max-w-[430px] border-t border-mint-200 bg-[#f2f6f3]/95 px-4 pb-4 pt-3 backdrop-blur">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => addToCart(product.id, qty, color)}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-forest-800 bg-white py-3 text-[11.5px] font-extrabold text-forest-800 active:scale-[0.98]"
            >
              <IconCart className="h-4 w-4" />
              Add to cart
            </button>
            <button
              type="button"
              onClick={() => {
                addToCart(product.id, qty, color);
                router.push("/checkout");
              }}
              className="flex-1 rounded-full bg-forest-800 py-3 text-[11.5px] font-extrabold text-white shadow-[0_14px_24px_-16px_rgba(8,46,32,0.9)] active:scale-[0.98]"
            >
              Buy now · {money(product.price * qty)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
