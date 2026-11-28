"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { ProductCard } from "@/components/site/product-card";
import { Reveal } from "@/components/site/reveal";
import type { Locale } from "@/lib/i18n/config";
import { localized } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { CatalogData } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  catalog: CatalogData;
  locale: Locale;
  dict: Dictionary;
};

export function CatalogBrowser({ catalog, locale, dict }: Props) {
  const searchParams = useSearchParams();
  const requestedCategory = searchParams.get("category") ?? "all";
  const validCategory = catalog.categories.some(
    (category) => category.id === requestedCategory,
  )
    ? requestedCategory
    : "all";
  const [selectedCategory, setSelectedCategory] = useState(validCategory);
  const [query, setQuery] = useState("");
  const activeCategory = catalog.categories.some(
    (category) => category.id === selectedCategory,
  )
    ? selectedCategory
    : "all";

  const categoryMap = useMemo(
    () => new Map(catalog.categories.map((category) => [category.id, category])),
    [catalog.categories],
  );

  const products = useMemo(() => {
    const term = query.trim().toLowerCase();
    return catalog.products.filter((product) => {
      const matchesCategory =
        activeCategory === "all" || product.categoryId === activeCategory;
      if (!matchesCategory) return false;
      if (!term) return true;

      const haystack = [
        product.nameMs,
        product.nameEn,
        product.descMs,
        product.descEn,
        ...product.tags,
        categoryMap.get(product.categoryId)?.nameMs ?? "",
        categoryMap.get(product.categoryId)?.nameEn ?? "",
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(term);
    });
  }, [activeCategory, catalog.products, categoryMap, query]);

  return (
    <div>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="flex gap-2 overflow-x-auto pb-1 no-scrollbar"
          role="group"
          aria-label={dict.catalog.filterLabel}
        >
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={cn(
              "shrink-0 rounded-full border px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.12em] transition-all duration-300 hover:-translate-y-0.5",
              activeCategory === "all"
                ? "border-batik-800 bg-batik-800 text-cream"
                : "border-line bg-transparent text-batik-800 hover:border-gold",
            )}
          >
            {dict.common.all}
          </button>
          {catalog.categories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setSelectedCategory(category.id)}
              className={cn(
                "shrink-0 rounded-full border px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.12em] transition-all duration-300 hover:-translate-y-0.5",
                activeCategory === category.id
                  ? "border-batik-800 bg-batik-800 text-cream"
                  : "border-line bg-transparent text-batik-800 hover:border-gold",
              )}
            >
              {localized(category.nameMs, category.nameEn, locale)}
            </button>
          ))}
        </div>

        <label className="relative block w-full lg:max-w-xs">
          <span className="sr-only">{dict.common.search}</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={dict.catalog.searchPlaceholder}
            className="field !rounded-full !pl-11"
          />
        </label>
      </div>

      <div className="mt-8 flex items-center justify-between gap-4">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-ink-soft">
          {products.length} {dict.catalog.resultLabel}
        </p>
        <div className="h-px flex-1 bg-line" />
      </div>

      {products.length === 0 ? (
        <div className="mt-10 rounded-xl border border-dashed border-line bg-cream-soft px-6 py-16 text-center">
          <p className="font-display text-2xl text-batik-950">
            {dict.catalog.emptyTitle}
          </p>
          <p className="mx-auto mt-2 max-w-sm text-sm text-ink-soft">
            {dict.catalog.emptyBody}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("all");
            }}
            className="btn btn-outline mt-6"
          >
            {dict.common.all}
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => (
            <Reveal key={product.id} delay={(index % 6) * 70}>
              <ProductCard
                product={product}
                category={categoryMap.get(product.categoryId)}
                locale={locale}
                dict={dict}
              />
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
