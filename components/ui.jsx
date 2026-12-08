"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "./store";
import {
  IconStar,
  IconCart,
  IconHeart,
  IconHome,
  IconGrid,
  IconUser,
  IconBack,
  IconSearch,
  IconPlus,
  IconMinus,
  IconChevron,
} from "./Icons";

export function ProductImage({ src, className = "", alt = "" }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={`${className} object-contain [filter:drop-shadow(0_4px_5px_rgba(8,46,32,0.22))]`}
    />
  );
}

export function Rating({ value, count, className = "" }) {
  return (
    <span className={`flex items-center gap-1 ${className}`}>
      <IconStar className="h-3 w-3 text-[#f7b731]" />
      <span className="text-[10.5px] font-semibold text-forest-900/60">{value}</span>
      {count ? <span className="text-[10.5px] font-medium text-forest-900/35">({count})</span> : null}
    </span>
  );
}

export function ProductCard({ product }) {
  const { wish, toggleWish, addToCart } = useStore();
  const wished = wish.includes(product.id);
  return (
    <article className="animate-fade relative rounded-[18px] bg-white p-2 shadow-[0_14px_26px_-22px_rgba(8,46,32,0.7)] ring-1 ring-black/[0.035]">
      <Link
        href={`/product/${product.id}`}
        aria-label={product.name}
        className="absolute inset-0 z-0 rounded-[18px]"
      />
      <button
        type="button"
        aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
        aria-pressed={wished}
        onClick={() => toggleWish(product.id)}
        className={`absolute right-1 top-1 z-20 grid h-6 w-6 place-items-center rounded-full transition active:scale-90 ${
          wished ? "text-[#ef4d5e]" : "text-forest-900/45"
        }`}
      >
        <IconHeart className="h-[15px] w-[15px]" filled={wished} />
      </button>

      <div className="pointer-events-none relative z-10 flex gap-2">
        <div className="grid h-[78px] w-[62px] shrink-0 place-items-center rounded-xl bg-[linear-gradient(160deg,#f8fbf9,#e9f1ed)]">
          <ProductImage src={product.img} className="h-[72px] w-[60px]" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col pt-2.5">
          <h3 className="line-clamp-2 text-[10.5px] font-bold leading-[1.26] text-forest-900">{product.name}</h3>
          <div className="mt-1 flex items-center gap-1">
            <IconStar className="h-2.5 w-2.5 text-[#f7b731]" />
            <span className="text-[9.5px] font-semibold text-forest-900/60">{product.rating}</span>
          </div>
          <div className="mt-auto flex items-center justify-between pt-1.5">
            <span className="text-[14px] font-extrabold tracking-[-0.03em] text-[#0f9a53]">
              ${product.price}
            </span>
            <button
              type="button"
              aria-label={`Add ${product.name} to cart`}
              onClick={() => addToCart(product.id)}
              className="pointer-events-auto grid h-7 w-7 place-items-center rounded-full bg-[#0f6b45] text-white shadow-[0_8px_14px_-8px_rgba(15,107,69,0.9)] transition active:scale-90"
            >
              <IconCart className="h-[14px] w-[14px]" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

const TABS = [
  { id: "Home", href: "/", Icon: IconHome },
  { id: "Categories", href: "/categories", Icon: IconGrid },
  { id: "Wishlist", href: "/wishlist", Icon: IconHeart },
  { id: "Account", href: "/account", Icon: IconUser },
];

export function BottomNav() {
  const pathname = usePathname();
  const { wish } = useStore();
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 mx-auto w-full max-w-[430px] px-3 pb-3">
      <div className="flex items-center gap-1 rounded-[26px] bg-[linear-gradient(135deg,#0a3a28_0%,#0f5138_100%)] px-2 py-2 shadow-[0_18px_34px_-18px_rgba(8,46,32,0.85)]">
        {TABS.map(({ id, href, Icon }) => {
          const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={id}
              href={href}
              className={`relative flex flex-1 flex-col items-center gap-1 rounded-[19px] py-1.5 text-[9.5px] font-bold transition ${
                active ? "bg-white text-forest-900 shadow-[0_8px_16px_-10px_rgba(0,0,0,0.6)]" : "text-white/85"
              }`}
            >
              <Icon className="h-[18px] w-[18px]" filled={id === "Wishlist" && active} />
              {id}
              {id === "Wishlist" && wish.length > 0 && (
                <span className="absolute right-2 top-0.5 grid h-[15px] min-w-[15px] place-items-center rounded-full bg-[#ef4d5e] px-1 text-[8px] font-extrabold text-white ring-2 ring-[#0a3a28]">
                  {wish.length}
                </span>
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export function CartPill({ count }) {
  return (
    <Link
      href="/cart"
      aria-label={`Cart, ${count} items`}
      className="relative grid h-10 w-10 place-items-center rounded-full bg-white text-forest-800 shadow-[0_8px_18px_-10px_rgba(8,46,32,0.55)] ring-1 ring-black/[0.03] transition active:scale-95"
    >
      <IconCart className="h-[18px] w-[18px]" />
      {count > 0 && (
        <span className="absolute -right-0.5 -top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-leaf-500 px-1 text-[10px] font-extrabold text-forest-900 ring-2 ring-white">
          {count}
        </span>
      )}
    </Link>
  );
}

export function SearchPill({ href = "/search" }) {
  return (
    <Link
      href={href}
      aria-label="Search"
      className="grid h-10 w-10 place-items-center rounded-full bg-white text-forest-800 shadow-[0_8px_18px_-10px_rgba(8,46,32,0.55)] ring-1 ring-black/[0.03] transition active:scale-95"
    >
      <IconSearch className="h-[18px] w-[18px]" />
    </Link>
  );
}

export function ScreenHeader({ title, subtitle, back = "/", actions }) {
  const { count } = useStore();
  return (
    <header className="sticky top-0 z-20 bg-[#f2f6f3]/90 px-4 pb-2 pt-4 backdrop-blur">
      <div className="flex items-center gap-2">
        {back ? (
          <Link
            href={back}
            aria-label="Back"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-forest-900 shadow-[0_8px_18px_-12px_rgba(8,46,32,0.5)] ring-1 ring-black/[0.03]"
          >
            <IconBack className="h-[18px] w-[18px]" />
          </Link>
        ) : null}
        <div className="min-w-0">
          <h1 className="truncate text-[17px] font-extrabold tracking-[-0.025em] text-forest-900">{title}</h1>
          {subtitle ? <p className="text-[10px] font-semibold text-forest-900/45">{subtitle}</p> : null}
        </div>
        <div className="ml-auto flex items-center gap-2">
          {actions ?? (
            <>
              <SearchPill />
              <CartPill count={count} />
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export function Chip({ active, children, onClick, href }) {
  const cls = `shrink-0 rounded-full border px-3 py-1.5 text-[10.5px] font-bold transition ${
    active
      ? "border-forest-800 bg-forest-800 text-white"
      : "border-mint-200 bg-white text-forest-900/70 active:scale-95"
  }`;
  if (href) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" onClick={onClick} className={cls}>
      {children}
    </button>
  );
}

export function Stepper({ value, onChange }) {
  return (
    <div className="flex items-center gap-1 rounded-full bg-mint-100 p-1">
      <button
        type="button"
        aria-label="Decrease quantity"
        onClick={() => onChange(value - 1)}
        className="grid h-6 w-6 place-items-center rounded-full bg-white text-forest-900 shadow-sm active:scale-90"
      >
        <IconMinus className="h-3 w-3" />
      </button>
      <span className="w-5 text-center text-[11px] font-extrabold text-forest-900">{value}</span>
      <button
        type="button"
        aria-label="Increase quantity"
        onClick={() => onChange(value + 1)}
        className="grid h-6 w-6 place-items-center rounded-full bg-[#0f6b45] text-white active:scale-90"
      >
        <IconPlus className="h-3 w-3" />
      </button>
    </div>
  );
}

export function EmptyState({ title, body, actionHref, actionLabel }) {
  return (
    <div className="mx-4 mt-6 rounded-[22px] border border-dashed border-mint-200 bg-white/70 px-6 py-10 text-center">
      <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-mint-100">
        <IconHeart className="h-6 w-6 text-forest-600" />
      </div>
      <p className="mt-3 text-[13px] font-extrabold text-forest-900">{title}</p>
      <p className="mt-1 text-[11px] font-medium leading-relaxed text-forest-900/50">{body}</p>
      {actionHref ? (
        <Link
          href={actionHref}
          className="mt-4 inline-flex rounded-full bg-forest-800 px-4 py-2 text-[11px] font-extrabold text-white"
        >
          {actionLabel}
        </Link>
      ) : null}
    </div>
  );
}

export function SummaryRow({ label, value, strong = false }) {
  return (
    <div className="flex items-center justify-between">
      <span className={`text-[11px] ${strong ? "font-extrabold text-forest-900" : "font-semibold text-forest-900/55"}`}>
        {label}
      </span>
      <span
        className={
          strong
            ? "text-[15px] font-extrabold tracking-[-0.02em] text-forest-900"
            : "text-[11.5px] font-bold text-forest-900/80"
        }
      >
        {value}
      </span>
    </div>
  );
}

export function ListRow({ Icon, label, hint, href = "#", last = false, onClick }) {
  const inner = (
    <>
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-mint-100 text-forest-700">
        <Icon className="h-[18px] w-[18px]" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[12px] font-bold text-forest-900">{label}</span>
        {hint ? <span className="block text-[10px] font-medium text-forest-900/45">{hint}</span> : null}
      </span>
      <IconChevron className="h-4 w-4 text-forest-900/25" />
    </>
  );
  const cls = `flex w-full items-center gap-3 px-4 py-3 text-left ${last ? "" : "border-b border-mint-100"}`;
  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={cls}>
        {inner}
      </button>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
