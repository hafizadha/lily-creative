import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandLogo } from "@/components/site/brand-logo";

export default function NotFound() {
  return (
    <section className="container-site flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <BrandLogo className="h-20 w-20 animate-float-slow" />
      <p className="eyebrow mt-6">404</p>
      <h1 className="mt-3 text-4xl leading-tight sm:text-5xl">
        Halaman tidak ditemui
      </h1>
      <p className="mt-2 font-display text-xl italic text-ink-soft">
        Page not found
      </p>
      <p className="mt-4 max-w-md text-sm leading-7 text-ink-soft">
        Maaf, halaman yang anda cari tidak wujud. Kembali ke koleksi untuk
        meneruskan.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link href="/ms/katalog" className="btn btn-primary">
          <ArrowLeft className="h-4 w-4" />
          Koleksi
        </Link>
        <Link href="/en/katalog" className="btn btn-outline">
          Collection
        </Link>
      </div>
    </section>
  );
}
