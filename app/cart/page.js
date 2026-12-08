"use client";

import Link from "next/link";
import { IconTrash, IconTruck } from "../../components/Icons";
import { BottomNav, ScreenHeader, ProductImage, Stepper, SummaryRow, EmptyState } from "../../components/ui";
import { useStore, money, FREE_DELIVERY_OVER } from "../../components/store";

export default function CartPage() {
  const { lines, count, totals, setQty, removeLine } = useStore();
  const toFree = Math.max(0, FREE_DELIVERY_OVER - totals.subtotal);

  return (
    <div className="min-h-screen bg-[#f2f6f3]">
      <div className="relative mx-auto min-h-screen w-full max-w-[430px] pb-28">
        <ScreenHeader title="My cart" subtitle={`${count} ${count === 1 ? "item" : "items"} ready to go`} back="/" />

        {lines.length === 0 ? (
          <EmptyState
            title="Your cart is empty"
            body="Add a camera and it will show up here, saved on this device."
            actionHref="/categories"
            actionLabel="Browse cameras"
          />
        ) : (
          <div className="px-4 pt-1">
            {totals.delivery > 0 && (
              <div className="mb-3 flex items-center gap-2 rounded-2xl bg-mint-100 px-3 py-2.5">
                <IconTruck className="h-4 w-4 text-forest-700" />
                <p className="text-[10.5px] font-semibold text-forest-900/70">
                  Add {money(toFree)} more for free delivery
                </p>
              </div>
            )}

            <div className="space-y-2.5">
              {lines.map((line) => (
                <div
                  key={`${line.id}-${line.color}`}
                  className="relative flex gap-3 rounded-[20px] bg-white p-2.5 shadow-[0_14px_26px_-22px_rgba(8,46,32,0.7)] ring-1 ring-black/[0.035]"
                >
                  <Link
                    href={`/product/${line.id}`}
                    className="grid h-[68px] w-[64px] shrink-0 place-items-center rounded-xl bg-[linear-gradient(160deg,#f8fbf9,#e9f1ed)]"
                  >
                    <ProductImage src={line.product.img} className="h-[60px] w-[56px]" />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start gap-2">
                      <div className="min-w-0 flex-1">
                        <p className="line-clamp-1 text-[11.5px] font-bold text-forest-900">{line.product.name}</p>
                        <p className="mt-0.5 text-[9.5px] font-semibold text-forest-900/40">{line.color}</p>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove ${line.product.name}`}
                        onClick={() => removeLine(line.id, line.color)}
                        className="grid h-7 w-7 place-items-center rounded-full text-forest-900/30 active:scale-90"
                      >
                        <IconTrash className="h-[15px] w-[15px]" />
                      </button>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-[13.5px] font-extrabold tracking-[-0.03em] text-[#0f9a53]">
                        {money(line.product.price * line.qty)}
                      </span>
                      <Stepper value={line.qty} onChange={(v) => setQty(line.id, line.color, v)} />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-[22px] bg-white p-4 shadow-[0_16px_30px_-24px_rgba(8,46,32,0.7)] ring-1 ring-black/[0.035]">
              <p className="text-[11px] font-extrabold uppercase tracking-wide text-forest-900/35">Order summary</p>
              <div className="mt-3 space-y-2">
                <SummaryRow label="Subtotal" value={money(totals.subtotal)} />
                <SummaryRow label="Delivery" value={totals.delivery === 0 ? "Free" : money(totals.delivery)} />
                <div className="border-t border-dashed border-mint-200 pt-2">
                  <SummaryRow label="Total" value={money(totals.total)} strong />
                </div>
              </div>
              <Link
                href="/checkout"
                className="mt-4 flex items-center justify-center rounded-full bg-forest-800 py-3 text-[12px] font-extrabold text-white shadow-[0_16px_26px_-18px_rgba(8,46,32,0.9)] active:scale-[0.99]"
              >
                Checkout · {money(totals.total)}
              </Link>
              <Link
                href="/categories"
                className="mt-2 flex items-center justify-center rounded-full py-2 text-[10.5px] font-bold text-forest-600"
              >
                Keep shopping
              </Link>
            </div>
          </div>
        )}

        <BottomNav />
      </div>
    </div>
  );
}
