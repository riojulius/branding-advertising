import Link from "next/link";
import { checkDbHealth } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function HealthPage() {
  let health;
  try {
    health = await checkDbHealth();
  } catch (err) {
    health = {
      status: "error",
      database: "disconnected",
      message: err?.message || "Unknown error",
    };
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-12">
      <div className="rounded-2xl border border-orange-200 bg-white p-6 shadow-sm">
        <h1 className="text-xl font-extrabold text-slate-900">Status Kesehatan Aplikasi & DB</h1>
        <p className="mt-1 text-sm text-slate-500">
          Pemeriksaan koneksi langsung ke Supabase PostgreSQL.
        </p>
        <pre className="mt-4 overflow-x-auto rounded-xl bg-slate-950 p-4 text-xs text-emerald-300">
          {JSON.stringify(health, null, 2)}
        </pre>
        <div className="mt-6">
          <Link
            href="/"
            className="inline-block rounded-xl bg-orange-600 px-4 py-2 text-xs font-bold text-white hover:bg-orange-700"
          >
            ← Kembali ke Katalog
          </Link>
        </div>
      </div>
    </main>
  );
}