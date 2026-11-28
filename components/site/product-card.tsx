import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BatikCorner } from "@/components/batik/BatikCorner";
import type { Locale } from "@/lib/i18n/config";
import { localized } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Category, Product } from "@/lib/types";
import { formatPrice, isSvg } from "@/lib/utils";

type Props = {
  product: Product;
  category?: Category;
  locale: Locale;
  dict: Dictionary;
};

export function ProductCard({ product, category, locale, dict }: Props) {
  const image = product.images[0];
  const name = localized(product.nameMs, product.nameEn, locale);
  const categoryName = category
    ? localized(category.nameMs, category.nameEn, locale)
    : "";

  return (
    <Link
      href={`/${locale}/katalog/${product.slug}`}
      className="product-card group block focus-visible:outline-offset-4"
    >
      <article>
        <div className="batik-frame relative aspect-[4/5] overflow-hidden rounded-tl-[1.5rem] rounded-tr-[1.5rem] rounded-b-md bg-cream-deep">
          {image ? (
            <Image
              src={image.url}
              alt={image.alt || name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              unoptimized={isSvg(image.url)}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-cream-deep text-xs uppercase tracking-[0.2em] text-ink-soft">
              {name}
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-batik-950/25 via-transparent to-transparent opacity-70" />
          <BatikCorner className="absolute left-3 top-3 h-7 w-7 text-gold-soft opacity-80" />
          <span className="absolute bottom-3 left-3 rounded-full bg-cream/90 px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-batik-800 backdrop-blur">
            {categoryName || dict.common.madeToMeasure}
          </span>
        </div>

        <div className="px-1 pt-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-display text-xl leading-snug text-batik-950 transition-colors group-hover:text-batik-700">
                {name}
              </h3>
              <p className="mt-1.5 text-sm text-ink-soft">
                {product.priceIsFrom && (
                  <span className="mr-1 text-[0.68rem] uppercase tracking-[0.12em] text-gold">
                    {dict.product.priceNote}
                  </span>
                )}
                <span className="font-semibold text-batik-800">
                  {formatPrice(product.price, locale)}
                </span>
              </p>
            </div>
            <span className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-batik-700 transition-all duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-batik-950 group-hover:shadow-[0_8px_20px_-10px_rgba(198,141,139,0.9)]">
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </div>
          <p className="mt-3 text-[0.7rem] font-medium uppercase tracking-[0.14em] text-ink-soft/70">
            {dict.common.madeToMeasure}
          </p>
        </div>
      </article>
    </Link>
  );
}
