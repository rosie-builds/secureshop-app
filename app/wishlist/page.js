"use client";

import Link from "next/link";
import { IconCart } from "../../components/Icons";
import { BottomNav, ScreenHeader, ProductCard, EmptyState } from "../../components/ui";
import { useStore, productById, money } from "../../components/store";

export default function WishlistPage() {
  const { wish, moveToCart } = useStore();
  const items = wish.map(productById).filter(Boolean);
  const total = items.reduce((n, p) => n + p.price, 0);

  return (
    <div className="min-h-screen bg-[#f2f6f3]">
      <div className="relative mx-auto min-h-screen w-full max-w-[430px] pb-28">
        <ScreenHeader
          title="Wishlist"
          subtitle={items.length ? `${items.length} saved · ${money(total)}` : "Nothing saved yet"}
          back={null}
        />

        {items.length === 0 ? (
          <EmptyState
            title="No saved cameras yet"
            body="Tap the heart on any product and it lands here, ready when you are."
            actionHref="/categories"
            actionLabel="Find a camera"
          />
        ) : (
          <div className="px-4 pt-1">
            <div className="grid grid-cols-2 gap-2.5">
              {items.map((p) => (
                <div key={p.id}>
                  <ProductCard product={p} />
                  <button
                    type="button"
                    onClick={() => moveToCart(p.id)}
                    className="mt-1.5 flex w-full items-center justify-center gap-1.5 rounded-full bg-forest-800 py-2 text-[10px] font-extrabold text-white active:scale-[0.98]"
                  >
                    <IconCart className="h-3.5 w-3.5" />
                    Move to cart
                  </button>
                </div>
              ))}
            </div>

            <Link
              href="/categories"
              className="mt-4 flex items-center justify-center rounded-full bg-white py-2.5 text-[11px] font-bold text-forest-600 ring-1 ring-mint-200"
            >
              Keep browsing
            </Link>
          </div>
        )}

        <BottomNav />
      </div>
    </div>
  );
}
