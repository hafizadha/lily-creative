"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowLeft, Loader2 } from "lucide-react";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { BatikHeroArt } from "@/components/batik/BatikHeroArt";
import { BrandLogo } from "@/components/site/brand-logo";
import { BatikPatternBg } from "@/components/batik/BatikPatternBg";
import { SetupNotice } from "@/components/admin/setup-notice";
import {
  adminUid,
  firebaseConfigured,
  getClientAuth,
} from "@/lib/firebase/client";
import { useAdminAuth } from "@/lib/firebase/auth-context";

function mapAuthError(code: string): string {
  switch (code) {
    case "auth/popup-closed-by-user":
    case "auth/cancelled-popup-request":
      return "Log masuk dibatalkan.";
    case "auth/popup-blocked":
      return "Popup disekat. Benarkan popup untuk laman ini dan cuba lagi.";
    case "auth/unauthorized-domain":
      return "Domain ini belum dibenarkan dalam Firebase Authentication.";
    case "auth/operation-not-allowed":
      return "Log masuk Google belum diaktifkan dalam Firebase Console.";
    case "auth/account-exists-with-different-credential":
      return "E-mel ini sudah didaftarkan dengan kaedah log masuk lain.";
    default:
      return "Log masuk gagal. Sila cuba lagi.";
  }
}

export default function AdminLoginPage() {
  const router = useRouter();
  const { user, loading, isAdmin, signOut } = useAdminAuth();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const accessError =
    !loading && user && adminUid && !isAdmin
      ? "Akaun ini bukan akaun pengurus."
      : "";
  const pendingUid = user && !adminUid ? user.uid : "";

  useEffect(() => {
    if (!loading && isAdmin) {
      router.replace("/admin");
    }
  }, [isAdmin, loading, router]);

  async function handleGoogleSignIn() {
    setError("");
    setInfo("");
    setBusy(true);

    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      const credential = await signInWithPopup(getClientAuth(), provider);

      if (!adminUid) {
        setInfo("Akaun Google disahkan. Salin UID di bawah untuk pemasangan.");
        return;
      }

      if (credential.user.uid !== adminUid) {
        await signOut();
        setError(`Akaun ini bukan akaun pengurus. UID: ${credential.user.uid}`);
        return;
      }

      router.replace("/admin");
    } catch (authError) {
      const code =
        authError && typeof authError === "object" && "code" in authError
          ? String(authError.code)
          : "";
      setError(mapAuthError(code));
    } finally {
      setBusy(false);
    }
  }

  if (!firebaseConfigured) {
    return (
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-cream px-4 py-12">
        <BatikPatternBg className="text-gold opacity-[0.08]" />
        <div className="relative w-full max-w-2xl">
          <Link
            href="/ms"
            className="mb-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft hover:text-batik-800"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke laman
          </Link>
          <SetupNotice />
        </div>
      </div>
    );
  }

  return (
    <div className="grid min-h-screen bg-cream lg:grid-cols-[1.05fr_0.95fr]">
      <section className="relative hidden overflow-hidden bg-batik-950 p-12 text-cream lg:flex lg:flex-col lg:justify-between">
        <BatikPatternBg className="text-gold opacity-[0.08]" />
        <BatikHeroArt className="pointer-events-none absolute -right-24 -top-16 h-[115%] w-auto text-gold/35" />

        <div className="relative flex items-center gap-3">
          <BrandLogo className="h-14 w-14 ring-cream/20" priority />
          <div>
            <p className="font-display text-xl">Lily Creative</p>
            <p className="text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-gold-soft/70">
              Ruang pengurusan
            </p>
          </div>
        </div>

        <div className="relative max-w-md">
          <p className="eyebrow text-gold-soft">Untuk pengurus sahaja</p>
          <p className="mt-4 font-display text-4xl leading-[1.1] text-cream">
            Setiap helaian yang anda tambah akan terus dipaparkan di laman
            katalog.
          </p>
          <p className="mt-5 text-sm leading-7 text-cream/55">
            Urus produk, gambar, kategori, dan butiran studio dari satu tempat.
            Perubahan disegerakkan melalui Firebase.
          </p>
        </div>

        <p className="relative text-[0.62rem] uppercase tracking-[0.2em] text-cream/35">
          Creative Sewing & Alteration
        </p>
      </section>

      <section className="flex items-center justify-center px-5 py-12 sm:px-8">
        <div className="w-full max-w-sm">
          <div className="flex items-center gap-3 lg:hidden">
            <BrandLogo className="h-11 w-11" priority />
            <div>
              <p className="font-display text-lg text-batik-950">
                Lily Creative
              </p>
              <p className="text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-gold">
                Pengurusan
              </p>
            </div>
          </div>

          <div className="mt-8 lg:mt-0">
            <p className="eyebrow">Log masuk</p>
            <h1 className="mt-2 font-display text-3xl text-batik-950">
              Selamat kembali
            </h1>
            <p className="mt-2 text-sm leading-6 text-ink-soft">
              Log masuk dengan akaun Google pengurus studio.
            </p>
          </div>

          <div className="mt-7 space-y-4">
            {(error || accessError) && (
              <p className="rounded-md bg-red-50 px-3 py-2 text-xs text-red-700">
                {error || accessError}
              </p>
            )}
            {info && (
              <p className="rounded-md bg-emerald-50 px-3 py-2 text-xs text-emerald-800">
                {info}
              </p>
            )}

            {pendingUid && (
              <div className="rounded-md border border-gold/40 bg-gold/5 px-4 py-3">
                <p className="text-xs leading-5 text-ink-soft">
                  Akaun Google disahkan sebagai{" "}
                  <span className="font-medium text-batik-950">
                    {user?.email}
                  </span>
                  . Tetapkan UID ini dalam{" "}
                  <code className="text-batik-950">NEXT_PUBLIC_ADMIN_UID</code>{" "}
                  dan <code className="text-batik-950">ADMIN_UID</code>, kemudian
                  mulakan semula pelayan.
                </p>
                <p className="mt-2 select-all break-all rounded bg-white/70 px-2 py-1.5 font-mono text-xs text-batik-950">
                  {pendingUid}
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={() => void handleGoogleSignIn()}
              disabled={busy}
              className="btn btn-primary w-full !min-h-[3rem] disabled:opacity-60"
            >
              {busy ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4">
                  <path
                    fill="#4285F4"
                    d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.53 5.53 0 0 1-2.4 3.63v3h3.86c2.26-2.09 3.56-5.17 3.56-8.87z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09A11.99 11.99 0 0 0 12 24z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.27 14.29A7.2 7.2 0 0 1 4.89 12c0-.8.14-1.57.38-2.29V6.62H1.29A11.99 11.99 0 0 0 0 12c0 1.94.46 3.77 1.29 5.38l3.98-3.09z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.69 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75z"
                  />
                </svg>
              )}
              {busy ? "Memproses..." : "Teruskan dengan Google"}
            </button>
          </div>

          <div className="mt-4 flex items-center justify-between gap-4 text-[0.7rem]">
            {user ? (
              <button
                type="button"
                onClick={() => void signOut()}
                className="font-medium text-batik-800 hover:text-gold"
              >
                Tukar akaun
              </button>
            ) : (
              <span className="text-ink-soft/60">Akses pengurus sahaja</span>
            )}
            <Link
              href="/ms"
              className="inline-flex items-center gap-1.5 text-ink-soft hover:text-batik-800"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Laman
            </Link>
          </div>

          <p className="mt-8 text-[0.66rem] leading-5 text-ink-soft/70">
            Log masuk dilindungi oleh Firebase Authentication. Gunakan akaun
            Google pengurus studio.
          </p>
        </div>
      </section>
    </div>
  );
}
