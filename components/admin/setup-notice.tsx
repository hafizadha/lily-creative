import { Database, KeyRound } from "lucide-react";

const variables = [
  "NEXT_PUBLIC_FIREBASE_API_KEY",
  "NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN",
  "NEXT_PUBLIC_FIREBASE_PROJECT_ID",
  "NEXT_PUBLIC_FIREBASE_APP_ID",
  "NEXT_PUBLIC_ADMIN_UID",
  "ADMIN_UID",
  "FIREBASE_SERVICE_ACCOUNT_KEY",
];

export function SetupNotice() {
  return (
    <div className="mx-auto w-full max-w-2xl rounded-xl border border-line bg-cream p-6 shadow-sm sm:p-8">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/15 text-gold">
          <Database className="h-5 w-5" />
        </span>
        <div>
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-gold">
            Persediaan
          </p>
          <h1 className="font-display text-2xl text-batik-950">
            Firebase belum disediakan
          </h1>
        </div>
      </div>

      <p className="mt-5 text-sm leading-7 text-ink-soft">
        Bahagian awam laman ini sedang menggunakan data contoh. Untuk
        mengaktifkan log masuk dan pengurusan produk, isi pemboleh ubah
        persekitaran berikut di <code className="rounded bg-cream-deep px-1.5 py-0.5 text-[0.72rem]">.env.local</code>{" "}
        atau di Vercel.
      </p>

      <div className="mt-5 rounded-lg border border-line bg-cream-soft p-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-batik-800">
          <KeyRound className="h-4 w-4 text-gold" />
          Pemboleh ubah diperlukan
        </div>
        <ul className="mt-3 grid gap-1.5 font-mono text-[0.68rem] text-ink-soft sm:grid-cols-2">
          {variables.map((variable) => (
            <li key={variable}>{variable}</li>
          ))}
        </ul>
      </div>

      <div className="mt-5 space-y-2 text-xs leading-6 text-ink-soft">
        <p>
          1. Cipta projek Firebase, aktifkan Email/Password, dan tambah akaun
          pengurus.
        </p>
        <p>
          2. Salin UID akaun itu ke <strong>NEXT_PUBLIC_ADMIN_UID</strong> dan{" "}
          <strong>ADMIN_UID</strong>.
        </p>
        <p>
          3. Cipta kunci perkhidmatan dan letakkan JSON dalam{" "}
          <strong>FIREBASE_SERVICE_ACCOUNT_KEY</strong>.
        </p>
        <p>
          4. Terbitkan peraturan Firestore daripada fail{" "}
          <code className="rounded bg-cream-deep px-1.5 py-0.5 text-[0.7rem]">
            firestore.rules
          </code>
          .
        </p>
      </div>
    </div>
  );
}
