"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { LogOut, ShieldAlert } from "lucide-react";
import { useAdminAuth } from "@/lib/firebase/auth-context";
import { SetupNotice } from "@/components/admin/setup-notice";

export function AdminGuard({ children }: { children: React.ReactNode }) {
  const { user, loading, configured, isAdmin, signOut } = useAdminAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && configured && !user) {
      router.replace("/admin/login");
    }
  }, [configured, loading, router, user]);

  if (!configured) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-cream px-4 py-12">
        <SetupNotice />
      </div>
    );
  }

  if (loading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-cream">
        <div className="flex flex-col items-center gap-3 text-sm text-ink-soft">
          <span className="h-8 w-8 animate-spin rounded-full border-2 border-line border-t-gold" />
          Menyemak akaun...
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-cream px-4">
        <div className="w-full max-w-md rounded-xl border border-line bg-cream p-7 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-700">
            <ShieldAlert className="h-6 w-6" />
          </span>
          <h1 className="mt-4 font-display text-2xl text-batik-950">
            Akses terhad
          </h1>
          <p className="mt-2 text-sm leading-6 text-ink-soft">
            Akaun ini bukan akaun pengurus. Sila log masuk dengan akaun yang
            betul.
          </p>
          <button
            type="button"
            onClick={() => void signOut()}
            className="btn btn-primary mt-5"
          >
            <LogOut className="h-4 w-4" />
            Log keluar
          </button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
