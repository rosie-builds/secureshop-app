"use client";

import Link from "next/link";
import { useState } from "react";
import { IconPin, IconCard, IconTruck, IconCheckCircle, IconChevron } from "../../components/Icons";
import { ScreenHeader, ProductImage, SummaryRow } from "../../components/ui";
import { useStore, money, EXPRESS_FEE } from "../../components/store";

const ADDRESS = {
  name: "Mohamed",
  line1: "24 El Gomhoreya St",
  line2: "Mansoura, Dakahlia 35511",
  phone: "+20 100 ••• 4471",
};

export default function CheckoutPage() {
  const { lines, totals, placeOrder, count } = useStore();
  const [shipping, setShipping] = useState("standard");
  const [payment, setPayment] = useState("card");
  const [placed, setPlaced] = useState(null);

  const shippingFee = shipping === "express" ? EXPRESS_FEE : totals.delivery;
  const total = totals.subtotal + shippingFee;

  if (placed) {
    return (
      <div className="min-h-screen bg-[#f2f6f3]">
        <div className="relative mx-auto flex min-h-screen w-full max-w-[430px] flex-col items-center justify-center px-6 pb-16 text-center">
          <div className="grid h-20 w-20 place-items-center rounded-full bg-forest-800 text-leaf-400 shadow-[0_24px_44px_-24px_rgba(8,46,32,0.9)]">
            <IconCheckCircle className="h-10 w-10" />
          </div>
          <h1 className="mt-5 text-[20px] font-extrabold tracking-[-0.025em] text-forest-900">Order placed</h1>
          <p className="mt-1.5 text-[11.5px] font-medium leading-relaxed text-forest-900/55">
            {placed.id} · {money(placed.total)}
            <br />
            Arriving in {shipping === "express" ? "1-2 days" : "2-4 days"} at {ADDRESS.line1}.
          </p>
          <Link
            href="/"
            className="mt-6 rounded-full bg-forest-800 px-6 py-3 text-[11.5px] font-extrabold text-white shadow-[0_16px_26px_-18px_rgba(8,46,32,0.9)]"
          >
            Back to the shop
          </Link>
          <Link href="/account" className="mt-3 text-[10.5px] font-bold text-forest-600">
            See it in my orders
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f2f6f3]">
      <div className="relative mx-auto min-h-screen w-full max-w-[430px] pb-32">
        <ScreenHeader title="Checkout" subtitle={`${count} ${count === 1 ? "item" : "items"}`} back="/cart" />

        <div className="space-y-3 px-4 pt-1">
          <section className="rounded-[20px] bg-white p-3.5 ring-1 ring-black/[0.035]">
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-xl bg-mint-100 text-forest-700">
                <IconPin className="h-4 w-4" />
              </span>
              <p className="text-[10px] font-extrabold uppercase tracking-wide text-forest-900/35">Deliver to</p>
              <button type="button" className="ml-auto flex items-center gap-0.5 text-[10px] font-bold text-forest-600">
                Change
                <IconChevron className="h-3 w-3" />
              </button>
            </div>
            <p className="mt-2.5 text-[12px] font-extrabold text-forest-900">{ADDRESS.name}</p>
            <p className="mt-0.5 text-[10.5px] font-medium leading-relaxed text-forest-900/55">
              {ADDRESS.line1}, {ADDRESS.line2}
              <br />
              {ADDRESS.phone}
            </p>
          </section>

          <section className="rounded-[20px] bg-white p-3.5 ring-1 ring-black/[0.035]">
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-xl bg-mint-100 text-forest-700">
                <IconTruck className="h-4 w-4" />
              </span>
              <p className="text-[10px] font-extrabold uppercase tracking-wide text-forest-900/35">Delivery</p>
            </div>
            <div className="mt-2.5 space-y-2">
              {[
                ["standard", "Standard · 2-4 days", totals.delivery === 0 ? "Free" : money(totals.delivery)],
                ["express", "Express · 1-2 days", money(EXPRESS_FEE)],
              ].map(([id, label, price]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setShipping(id)}
                  className={`flex w-full items-center gap-2.5 rounded-2xl border px-3 py-2.5 text-left ${
                    shipping === id ? "border-forest-800 bg-mint-50" : "border-mint-200 bg-white"
                  }`}
                >
                  <span
                    className={`grid h-4 w-4 place-items-center rounded-full border-2 ${
                      shipping === id ? "border-forest-800" : "border-forest-900/20"
                    }`}
                  >
                    {shipping === id ? <span className="h-2 w-2 rounded-full bg-forest-800" /> : null}
                  </span>
                  <span className="flex-1 text-[11px] font-bold text-forest-900">{label}</span>
                  <span className="text-[10.5px] font-extrabold text-forest-900/70">{price}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="rounded-[20px] bg-white p-3.5 ring-1 ring-black/[0.035]">
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-xl bg-mint-100 text-forest-700">
                <IconCard className="h-4 w-4" />
              </span>
              <p className="text-[10px] font-extrabold uppercase tracking-wide text-forest-900/35">Payment</p>
            </div>
            <div className="mt-2.5 space-y-2">
              {[
                ["card", "Visa •••• 4242", "Saved card"],
                ["cash", "Cash on delivery", "Pay the courier"],
              ].map(([id, label, hint]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setPayment(id)}
                  className={`flex w-full items-center gap-2.5 rounded-2xl border px-3 py-2.5 text-left ${
                    payment === id ? "border-forest-800 bg-mint-50" : "border-mint-200 bg-white"
                  }`}
                >
                  <span
                    className={`grid h-4 w-4 place-items-center rounded-full border-2 ${
                      payment === id ? "border-forest-800" : "border-forest-900/20"
                    }`}
                  >
                    {payment === id ? <span className="h-2 w-2 rounded-full bg-forest-800" /> : null}
                  </span>
                  <span className="flex-1">
                    <span className="block text-[11px] font-bold text-forest-900">{label}</span>
                    <span className="block text-[9px] font-semibold text-forest-900/40">{hint}</span>
                  </span>
                </button>
              ))}
            </div>
          </section>

          <section className="rounded-[20px] bg-white p-3.5 ring-1 ring-black/[0.035]">
            <p className="text-[10px] font-extrabold uppercase tracking-wide text-forest-900/35">Order summary</p>
            <div className="mt-2.5 space-y-2">
              {lines.map((line) => (
                <div key={`${line.id}-${line.color}`} className="flex items-center gap-2.5">
                  <div className="grid h-10 w-10 place-items-center rounded-lg bg-[linear-gradient(160deg,#f8fbf9,#e9f1ed)]">
                    <ProductImage src={line.product.img} className="h-8 w-7" />
                  </div>
                  <p className="min-w-0 flex-1 truncate text-[10.5px] font-bold text-forest-900">
                    {line.product.name}
                    <span className="ml-1 font-semibold text-forest-900/35">×{line.qty}</span>
                  </p>
                  <p className="text-[10.5px] font-extrabold text-forest-900/75">
                    {money(line.product.price * line.qty)}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-3 space-y-2 border-t border-dashed border-mint-200 pt-2.5">
              <SummaryRow label="Subtotal" value={money(totals.subtotal)} />
              <SummaryRow label="Delivery" value={shippingFee === 0 ? "Free" : money(shippingFee)} />
              <SummaryRow label="Total" value={money(total)} strong />
            </div>
          </section>
        </div>

        <div className="fixed inset-x-0 bottom-0 z-30 mx-auto w-full max-w-[430px] border-t border-mint-200 bg-[#f2f6f3]/95 px-4 pb-4 pt-3 backdrop-blur">
          <button
            type="button"
            disabled={lines.length === 0}
            onClick={() => setPlaced(placeOrder({ address: ADDRESS, payment, shipping }))}
            className="w-full rounded-full bg-forest-800 py-3.5 text-[12px] font-extrabold text-white shadow-[0_16px_26px_-18px_rgba(8,46,32,0.9)] active:scale-[0.99] disabled:opacity-40"
          >
            {lines.length ? `Place order · ${money(total)}` : "Cart is empty"}
          </button>
          <p className="mt-1.5 text-center text-[8.5px] font-semibold text-forest-900/35">
            Demo checkout · no payment is taken
          </p>
        </div>
      </div>
    </div>
  );
}
