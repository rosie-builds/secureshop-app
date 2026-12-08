"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { IconSearch, IconClose, IconArrow } from "../../components/Icons";
import { BottomNav, ScreenHeader, ProductCard, Chip, EmptyState } from "../../components/ui";
import { PRODUCTS, CATEGORIES } from "../../components/store";

function SearchInner() {
  const params = useSearchParams();
  const [q, setQ] = useState(params.get("q") || "");
  const [cat, setCat] = useState(null);
  const [sort, setSort] = useState("popular");

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      const catOk = !cat || p.cats.includes(cat);
      const text = `${p.name} ${p.brand} ${p.features.join(" ")}`.toLowerCase();
      return catOk && (!needle || text.includes(needle));
    });
    if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "rated") list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [q, cat, sort]);

  return (
    <div className="min-h-screen bg-[#f2f6f3]">
      <div className="relative mx-auto min-h-screen w-full max-w-[430px] pb-28">
        <ScreenHeader
          title="Search"
          back="/"
          actions={
            <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-forest-800 shadow-[0_8px_18px_-10px_rgba(8,46,32,0.55)] ring-1 ring-black/[0.03]">
              <IconSearch className="h-[18px] w-[18px]" />
            </span>
          }
        />

        <div className="px-4">
          <div className="flex items-center gap-2 rounded-full bg-white px-3 py-2.5 ring-1 ring-mint-200">
            <IconSearch className="h-4 w-4 text-forest-800/55" />
            <input
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search products, brands, features…"
              className="w-full bg-transparent text-[12.5px] font-medium text-forest-900 outline-none placeholder:text-forest-900/35"
            />
            {q ? (
              <button type="button" aria-label="Clear search" onClick={() => setQ("")} className="text-forest-900/35">
                <IconClose className="h-3.5 w-3.5" />
              </button>
            ) : null}
          </div>

          <div className="-mx-4 mt-3 flex gap-1.5 overflow-x-auto px-4 pb-1">
            <Chip active={!cat} onClick={() => setCat(null)}>
              All products
            </Chip>
            {CATEGORIES.map((c) => (
              <Chip key={c.id} active={cat === c.id} onClick={() => setCat(cat === c.id ? null : c.id)}>
                {c.name.replace(" Cameras", "")}
              </Chip>
            ))}
          </div>

          <div className="-mx-4 mt-2 flex gap-1.5 overflow-x-auto px-4 pb-1">
            {[
              ["popular", "Popular"],
              ["low", "Price: low to high"],
              ["high", "Price: high to low"],
              ["rated", "Top rated"],
            ].map(([id, label]) => (
              <Chip key={id} active={sort === id} onClick={() => setSort(id)}>
                {label}
              </Chip>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between">
            <p className="text-[11.5px] font-bold text-forest-900">
              {results.length} {results.length === 1 ? "result" : "results"}
              {q ? <span className="font-semibold text-forest-900/45"> for “{q}”</span> : null}
            </p>
            {(cat || q || sort !== "popular") && (
              <button
                type="button"
                onClick={() => {
                  setCat(null);
                  setQ("");
                  setSort("popular");
                }}
                className="flex items-center gap-1 text-[10px] font-bold text-forest-600"
              >
                Reset
                <IconArrow className="h-3 w-3" />
              </button>
            )}
          </div>

          {results.length ? (
            <div className="mt-2.5 grid grid-cols-2 gap-2.5">
              {results.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="mt-4">
              <EmptyState
                title="Nothing matched"
                body="Try a brand like EZVIZ or Tapo, or clear the filters."
                actionHref="/categories"
                actionLabel="Browse categories"
              />
            </div>
          )}
        </div>

        <BottomNav />
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f2f6f3]" />}>
      <SearchInner />
    </Suspense>
  );
}
