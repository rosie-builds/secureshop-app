"use client";

import Link from "next/link";
import { useState } from "react";
import { IconBell, IconCard, IconChevron, IconPin, IconShieldCheck, IconUser } from "../../components/Icons";
import { BottomNav, ScreenHeader } from "../../components/ui";
import { useStore } from "../../components/store";
import { playSound } from "../../components/sound";

const DEMO_ADDRESS = "24 El Gomhoreya St, Mansoura, Dakahlia";

function Toggle({ on, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onChange}
      className={`relative h-[26px] w-[46px] shrink-0 rounded-full transition ${on ? "bg-[#0f6b45]" : "bg-mint-200"}`}
    >
      <span
        className={`absolute top-[3px] h-5 w-5 rounded-full bg-white shadow transition-all ${on ? "left-[23px]" : "left-[3px]"}`}
      />
    </button>
  );
}

function Row({ Icon, label, hint, children, last = false }) {
  return (
    <div className={`flex items-center gap-3 px-4 py-3 ${last ? "" : "border-b border-mint-100"}`}>
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-mint-100 text-forest-700">
        <Icon className="h-[18px] w-[18px]" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[12px] font-bold text-forest-900">{label}</span>
        {hint ? <span className="block text-[10px] font-medium text-forest-900/45">{hint}</span> : null}
      </span>
      {children}
    </div>
  );
}

export default function SettingsPage() {
  const { soundOn, toggleSound, user, orders, wish } = useStore();
  const [alerts, setAlerts] = useState(true);
  const [cleared, setCleared] = useState(false);

  const clearData = () => {
    try {
      window.localStorage.removeItem("secureshop-v1");
      window.localStorage.removeItem("secureshop-users");
      window.localStorage.removeItem("secureshop-session");
    } catch {}
    setCleared(true);
    setTimeout(() => window.location.reload(), 700);
  };

  return (
    <div className="min-h-screen bg-[#f2f6f3]">
      <div className="relative mx-auto min-h-screen w-full max-w-[430px] pb-32">
        <ScreenHeader title="Settings" subtitle="Sound, alerts and saved data" back="/account" />

        <div className="px-4 pt-1">
          <p className="px-1 text-[9.5px] font-extrabold uppercase tracking-[0.1em] text-forest-900/35">App</p>
          <div className="mt-1.5 overflow-hidden rounded-[20px] bg-white ring-1 ring-black/[0.035]">
            <Row Icon={IconShieldCheck} label="Sound effects" hint="Heart tap and checkout sounds">
              <Toggle on={soundOn} onChange={toggleSound} label="Sound effects" />
            </Row>
            <Row Icon={IconBell} label="Deals and delivery alerts" hint="Shown in the app only on this build">
              <Toggle on={alerts} onChange={() => setAlerts((v) => !v)} label="Deals and delivery alerts" />
            </Row>
            <div className="flex items-center gap-2 border-t border-mint-100 px-4 py-2.5">
              <span className="text-[10px] font-bold text-forest-900/45">Sound check</span>
              <button
                type="button"
                onClick={() => playSound("heart-tap", true)}
                className="rounded-full bg-mint-100 px-3 py-1 text-[10px] font-extrabold text-forest-700 active:scale-95"
              >
                Heart tap
              </button>
              <button
                type="button"
                onClick={() => playSound("cha-ching", true)}
                className="rounded-full bg-[#0f6b45] px-3 py-1 text-[10px] font-extrabold text-white active:scale-95"
              >
                Cha-ching
              </button>
              {!soundOn ? <span className="ml-auto text-[9px] font-bold text-[#ef4d5e]">muted</span> : null}
            </div>
          </div>

          <p className="mt-4 px-1 text-[9.5px] font-extrabold uppercase tracking-[0.1em] text-forest-900/35">
            Shopping
          </p>
          <div className="mt-1.5 overflow-hidden rounded-[20px] bg-white ring-1 ring-black/[0.035]">
            <Row Icon={IconPin} label="Delivery address" hint={DEMO_ADDRESS}>
              <IconChevron className="h-4 w-4 text-forest-900/25" />
            </Row>
            <Row Icon={IconCard} label="Payment method" hint="Visa ending 4242" last>
              <IconChevron className="h-4 w-4 text-forest-900/25" />
            </Row>
          </div>

          <p className="mt-4 px-1 text-[9.5px] font-extrabold uppercase tracking-[0.1em] text-forest-900/35">
            Account
          </p>
          <div className="mt-1.5 overflow-hidden rounded-[20px] bg-white ring-1 ring-black/[0.035]">
            <Link href="/signin" className="flex items-center gap-3 px-4 py-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-mint-100 text-forest-700">
                <IconUser className="h-[18px] w-[18px]" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[12px] font-bold text-forest-900">
                  {user ? user.name : "Sign in"}
                </span>
                <span className="block text-[10px] font-medium text-forest-900/45">
                  {user ? user.email : "Email, Google or Facebook"}
                </span>
              </span>
              <IconChevron className="h-4 w-4 text-forest-900/25" />
            </Link>
            <div className="flex items-center justify-between border-t border-mint-100 px-4 py-3">
              <span className="text-[11px] font-semibold text-forest-900/55">Saved on this device</span>
              <span className="text-[11px] font-extrabold text-forest-900">
                {orders.length} {orders.length === 1 ? "order" : "orders"} · {wish.length} saved
              </span>
            </div>
          </div>

          <p className="mt-4 px-1 text-[9.5px] font-extrabold uppercase tracking-[0.1em] text-forest-900/35">
            Data
          </p>
          <div className="mt-1.5 overflow-hidden rounded-[20px] bg-white ring-1 ring-black/[0.035]">
            <button
              type="button"
              onClick={clearData}
              className="flex w-full items-center justify-between px-4 py-3 text-left active:bg-mint-100/60"
            >
              <span>
                <span className="block text-[12px] font-bold text-[#c0342f]">Clear saved data</span>
                <span className="block text-[10px] font-medium text-forest-900/45">
                  Cart, wishlist, orders and accounts on this device
                </span>
              </span>
              <span className="text-[10px] font-extrabold text-forest-900/35">
                {cleared ? "Cleared" : "Reset"}
              </span>
            </button>
            <div className="flex items-center justify-between border-t border-mint-100 px-4 py-3">
              <span className="text-[11px] font-semibold text-forest-900/55">Version</span>
              <span className="text-[11px] font-extrabold text-forest-900">1.1.0</span>
            </div>
          </div>

          <p className="mt-4 text-center text-[9px] font-semibold text-forest-900/30">
            SecureShop demo · everything is stored on this device
          </p>
        </div>

        <BottomNav />
      </div>
    </div>
  );
}
