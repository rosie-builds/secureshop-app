"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { IconShieldCheck } from "../../components/Icons";
import { ScreenHeader } from "../../components/ui";
import { useStore } from "../../components/store";

export default function SignInPage() {
  const router = useRouter();
  const { signIn, signUp, user } = useStore();
  const [mode, setMode] = useState("in");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setNote("");
    setBusy(true);
    try {
      if (mode === "up") await signUp({ name, email, password });
      else await signIn({ email, password });
      router.push("/account");
    } catch (err) {
      setError(err.message || "Something went wrong. Try again.");
    } finally {
      setBusy(false);
    }
  };

  const provider = (label) =>
    setNote(
      `${label} sign-in needs the app's own ${label} client ID before it can work. It is in the design only for now.`
    );

  return (
    <div className="min-h-screen bg-[#f2f6f3]">
      <div className="relative mx-auto min-h-screen w-full max-w-[430px] pb-16">
        <ScreenHeader
          title={mode === "up" ? "Create account" : "Sign in"}
          subtitle="Save your cart, orders and wishlist"
          back="/account"
        />

        <div className="px-4 pt-2">
          <div className="rounded-[24px] bg-[linear-gradient(135deg,#0a3a28_0%,#0f5138_100%)] px-4 py-4 shadow-[0_20px_38px_-26px_rgba(8,46,32,0.9)]">
            <span className="inline-flex items-center gap-1 rounded-full bg-white/12 px-2 py-0.5 text-[8.5px] font-bold text-leaf-400 ring-1 ring-white/20">
              <IconShieldCheck className="h-2.5 w-2.5" />
              SecureShop account
            </span>
            <p className="mt-2 text-[16px] font-extrabold leading-tight text-white">
              {user ? `Signed in as ${user.name}` : mode === "up" ? "One account, all your devices" : "Welcome back"}
            </p>
            <p className="mt-1 text-[10.5px] font-medium text-white/70">
              {mode === "up" ? "Your details stay on this device." : "Pick up where you left off."}
            </p>
          </div>

          <div className="mt-3 flex gap-1 rounded-full bg-mint-100 p-1">
            {[
              ["in", "Sign in"],
              ["up", "Create account"],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setMode(id);
                  setError("");
                  setNote("");
                }}
                className={`flex-1 rounded-full py-2 text-[11px] font-extrabold transition ${
                  mode === id ? "bg-white text-forest-900 shadow-sm" : "text-forest-900/50"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <form onSubmit={submit} className="mt-3 space-y-2">
            {mode === "up" ? (
              <label className="block">
                <span className="mb-1 block px-1 text-[10px] font-extrabold uppercase tracking-wide text-forest-900/40">
                  Name
                </span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-2xl bg-white px-3.5 py-3 text-[12.5px] font-medium text-forest-900 outline-none ring-1 ring-mint-200 placeholder:text-forest-900/30 focus:ring-2 focus:ring-leaf-400"
                />
              </label>
            ) : null}
            <label className="block">
              <span className="mb-1 block px-1 text-[10px] font-extrabold uppercase tracking-wide text-forest-900/40">
                Email
              </span>
              <input
                type="email"
                inputMode="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-2xl bg-white px-3.5 py-3 text-[12.5px] font-medium text-forest-900 outline-none ring-1 ring-mint-200 placeholder:text-forest-900/30 focus:ring-2 focus:ring-leaf-400"
              />
            </label>
            <label className="block">
              <span className="mb-1 block px-1 text-[10px] font-extrabold uppercase tracking-wide text-forest-900/40">
                Password
              </span>
              <input
                type="password"
                autoComplete={mode === "up" ? "new-password" : "current-password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={mode === "up" ? "At least 6 characters" : "Your password"}
                className="w-full rounded-2xl bg-white px-3.5 py-3 text-[12.5px] font-medium text-forest-900 outline-none ring-1 ring-mint-200 placeholder:text-forest-900/30 focus:ring-2 focus:ring-leaf-400"
              />
            </label>

            {error ? (
              <p className="rounded-xl bg-[#fdecea] px-3 py-2 text-[10.5px] font-semibold text-[#c0342f]">{error}</p>
            ) : null}

            <button
              type="submit"
              disabled={busy}
              className="mt-1 w-full rounded-full bg-[#0f6b45] py-3 text-[12px] font-extrabold text-white shadow-[0_14px_24px_-16px_rgba(15,107,69,1)] transition active:scale-[0.99] disabled:opacity-60"
            >
              {busy ? "One moment…" : mode === "up" ? "Create account" : "Sign in"}
            </button>
          </form>

          <div className="mt-4 flex items-center gap-2">
            <span className="h-px flex-1 bg-mint-200" />
            <span className="text-[9.5px] font-bold uppercase tracking-wide text-forest-900/35">or</span>
            <span className="h-px flex-1 bg-mint-200" />
          </div>

          <div className="mt-3 space-y-2">
            <button
              type="button"
              onClick={() => provider("Google")}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-white py-3 text-[12px] font-extrabold text-forest-900 ring-1 ring-mint-200 active:scale-[0.99]"
            >
              <span className="grid h-5 w-5 place-items-center rounded-full bg-[#4285f4] text-[11px] font-extrabold text-white">
                G
              </span>
              Continue with Google
            </button>
            <button
              type="button"
              onClick={() => provider("Facebook")}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1877f2] py-3 text-[12px] font-extrabold text-white active:scale-[0.99]"
            >
              <span className="grid h-5 w-5 place-items-center rounded-full bg-white text-[12px] font-extrabold text-[#1877f2]">
                f
              </span>
              Continue with Facebook
            </button>
          </div>

          {note ? (
            <p className="mt-2.5 rounded-xl bg-white px-3 py-2 text-[10px] font-semibold leading-relaxed text-forest-900/60 ring-1 ring-mint-200">
              {note}
            </p>
          ) : null}

          <p className="mt-4 px-2 text-center text-[9px] font-semibold leading-relaxed text-forest-900/35">
            Email accounts are created on this device only, there is no server behind them yet. Google and Facebook buttons
            are in the design and will work once the app has its own client IDs.
          </p>
        </div>
      </div>
    </div>
  );
}
