"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Plus,
  Settings,
  Tags,
} from "lucide-react";
import { BrandLogo } from "@/components/site/brand-logo";
import { BatikPatternBg } from "@/components/batik/BatikPatternBg";
import { useAdminAuth } from "@/lib/firebase/auth-context";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/admin", label: "Ringkasan", icon: LayoutDashboard, exact: true },
  { href: "/admin/produk/baru", label: "Tambah produk", icon: Plus },
  { href: "/admin/tempahan", label: "Tempahan", icon: CalendarDays },
  { href: "/admin/kategori", label: "Kategori", icon: Tags },
  { href: "/admin/tetapan", label: "Tetapan", icon: Settings },
];

export function AdminShell({
  shopName,
  children,
}: {
  shopName: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, signOut } = useAdminAuth();

  async function handleSignOut() {
    await signOut();
    router.replace("/admin/login");
  }

  return (
    <div className="min-h-screen bg-cream lg:grid lg:grid-cols-[16rem_1fr]">
      <aside className="relative hidden overflow-hidden bg-batik-950 text-cream lg:flex lg:flex-col">
        <BatikPatternBg className="text-gold opacity-[0.07]" />
        <div className="relative flex h-full flex-col p-5">
          <Link href="/admin" className="flex items-center gap-3">
            <BrandLogo className="h-11 w-11 ring-cream/20" />
            <div>
              <p className="font-display text-lg leading-tight">{shopName}</p>
              <p className="text-[0.56rem] font-semibold uppercase tracking-[0.2em] text-gold-soft/70">
                Pengurusan
              </p>
            </div>
          </Link>

          <Link
            href="/admin/produk/baru"
            className="btn btn-gold mt-7 !min-h-10 w-full !text-[0.72rem]"
          >
            <Plus className="h-4 w-4" />
            Produk baharu
          </Link>

          <nav className="mt-7 space-y-1" aria-label="Pengurusan">
            {nav.map((item) => {
              const active = item.exact
                ? pathname === item.href
                : pathname.startsWith(item.href);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
                    active
                      ? "bg-cream/10 text-cream"
                      : "text-cream/60 hover:bg-cream/5 hover:text-cream",
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto space-y-1 border-t border-cream/10 pt-4">
            <Link
              href="/ms"
              target="_blank"
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-cream/60 hover:bg-cream/5 hover:text-cream"
            >
              <ExternalLink className="h-4 w-4" />
              Lihat laman
            </Link>
            <button
              type="button"
              onClick={() => void handleSignOut()}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-cream/60 hover:bg-cream/5 hover:text-cream"
            >
              <LogOut className="h-4 w-4" />
              Log keluar
            </button>
            <p className="truncate px-3 pt-3 text-[0.62rem] text-cream/35">
              {user?.email}
            </p>
          </div>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-40 border-b border-line bg-cream/95 backdrop-blur lg:hidden">
          <div className="flex h-16 items-center justify-between px-4">
            <Link href="/admin" className="flex items-center gap-2.5">
              <BrandLogo className="h-9 w-9" />
              <span className="font-display text-lg text-batik-950">
                {shopName}
              </span>
            </Link>
            <div className="flex items-center gap-1">
              <Link
                href="/ms"
                target="_blank"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-batik-700"
                aria-label="Lihat laman"
              >
                <ExternalLink className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={() => void handleSignOut()}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-batik-700"
                aria-label="Log keluar"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </div>
          <nav className="flex gap-1 overflow-x-auto px-3 pb-2 no-scrollbar">
            {nav.map((item) => {
              const active = item.exact
                ? pathname === item.href
                : pathname.startsWith(item.href);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.7rem] font-semibold",
                    active
                      ? "bg-batik-800 text-cream"
                      : "bg-cream-deep text-batik-800",
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </header>

        <main className="mx-auto w-full max-w-5xl px-4 py-7 sm:px-6 lg:px-10 lg:py-10">
          <Link
            href="/admin"
            className="mb-5 hidden items-center gap-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-ink-soft hover:text-batik-800 lg:inline-flex"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Pengurusan
          </Link>
          {children}
        </main>
      </div>
    </div>
  );
}
