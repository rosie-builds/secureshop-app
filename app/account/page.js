"use client";

import Link from "next/link";
import { IconBox, IconPin, IconCard, IconBell, IconSettings, IconHelp, IconLogout, IconChevron, IconShieldCheck, IconUser } from "../../components/Icons";
import { BottomNav, ScreenHeader, ListRow, ProductImage } from "../../components/ui";
import { useStore, productById, money } from "../../components/store";

const DEMO_ADDRESS = "24 El Gomhoreya St, Mansoura, Dakahlia";

export default function AccountPage() {
  const { orders, wish, count, user, signOut } = useStore();
  const latest = orders[0];

  return (
    <div className="min-h-screen bg-[#f2f6f3]">
      <div className="relative mx-auto min-h-screen w-full max-w-[430px] pb-32">
        <ScreenHeader title="Account" back={null} />

        <div className="px-4 pt-1">
          <div className="relative overflow-hidden rounded-[24px] bg-[linear-gradient(125deg,#0a3a28_0%,#0d4a33_50%,#12633f_100%)] p-4 shadow-[0_22px_42px_-26px_rgba(8,46,32,0.9)]">
            <div className="pointer-events-none absolute -right-10 -top-12 h-40 w-40 rounded-full bg-[#57e389]/15" />
            <div className="relative flex items-center gap-3">
              <div className="grid h-14 w-14 place-items-center rounded-full bg-leaf-400 text-[19px] font-extrabold text-forest-900">
                {(user ? user.name : "Mohamed").charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="text-[15px] font-extrabold tracking-[-0.02em] text-white">
                  {user ? user.name : "Mohamed"}
                </p>
                <p className="mt-0.5 text-[10px] font-semibold text-white/60">
                  {user ? user.email : "m•••••@gmail.com"}
                </p>
                <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-white/12 px-2 py-0.5 text-[8.5px] font-bold text-leaf-400 ring-1 ring-white/20">
                  <IconShieldCheck className="h-2.5 w-2.5" />
                  SecureShop member
                </span>
              </div>
              <IconChevron className="ml-auto h-4 w-4 text-white/40" />
            </div>

            <div className="relative mt-3 grid grid-cols-3 divide-x divide-white/10 rounded-2xl bg-white/8 py-2">
              {[
                ["Orders", orders.length],
                ["Wishlist", wish.length],
                ["In cart", count],
              ].map(([label, value]) => (
                <div key={label} className="text-center">
                  <p className="text-[15px] font-extrabold text-white">{value}</p>
                  <p className="text-[8.5px] font-semibold uppercase tracking-wide text-white/50">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3 rounded-[20px] bg-white p-3 ring-1 ring-black/[0.035]">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-extrabold uppercase tracking-wide text-forest-900/35">
                {latest ? "Latest order" : "No orders yet"}
              </p>
              <Link href="/cart" className="text-[10px] font-bold text-forest-600">
                View cart
              </Link>
            </div>
            {latest ? (
              <div className="mt-2 flex items-center gap-2.5">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-[linear-gradient(160deg,#f8fbf9,#e9f1ed)]">
                  <ProductImage
                    src={(productById(latest.items[0]?.id) || {}).img || "/images/ezviz-h6c.png"}
                    className="h-9 w-8"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-bold text-forest-900">{latest.id}</p>
                  <p className="text-[9.5px] font-semibold text-forest-900/45">
                    {latest.items.reduce((n, i) => n + i.qty, 0)} {latest.items.reduce((n, i) => n + i.qty, 0) === 1 ? "item" : "items"} · {money(latest.total)}
                  </p>
                </div>
                <span className="rounded-full bg-mint-100 px-2 py-1 text-[8.5px] font-extrabold text-forest-700">
                  {latest.status || "Processing"}
                </span>
              </div>
            ) : (
              <p className="mt-2 text-[10.5px] font-medium text-forest-900/45">
                Orders you place will show up here with tracking.
              </p>
            )}
          </div>

          <div className="mt-3 overflow-hidden rounded-[20px] bg-white ring-1 ring-black/[0.035]">
            <ListRow Icon={IconBox} label="My orders" hint="Track and reorder" href="/cart" />
            <ListRow Icon={IconPin} label="Addresses" hint={DEMO_ADDRESS} />
            <ListRow Icon={IconCard} label="Payment methods" hint="Visa ending 4242" />
            <ListRow Icon={IconBell} label="Notifications" hint="Deals, delivery and security alerts" />
          </div>

          <div className="mt-3 overflow-hidden rounded-[20px] bg-white ring-1 ring-black/[0.035]">
            <ListRow Icon={IconSettings} label="Settings" hint="Sound, alerts, address and data" href="/settings" />
            <ListRow Icon={IconHelp} label="Help and support" hint="Chat with us, 9am-9pm" />
            {user ? (
              <ListRow Icon={IconLogout} label="Sign out" hint={user.email} onClick={signOut} last />
            ) : (
              <ListRow Icon={IconUser} label="Sign in" hint="Email, Google or Facebook" href="/signin" last />
            )}
          </div>

          <p className="mt-4 text-center text-[9px] font-semibold text-forest-900/30">
            SecureShop demo · v1.0 · data saved on this device
          </p>
        </div>

        <BottomNav />
      </div>
    </div>
  );
}
