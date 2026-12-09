import Link from "next/link";
import pool from "@/lib/db";
import {
  CheckCircle2,
  XCircle,
  ArrowLeft,
  Database,
  Clock,
  Server,
} from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Status Kesehatan Database | Teras Advertising",
};

export default async function HealthPage() {
  const startTime = Date.now();
  let dbStatus = {
    ok: false,
    statusText: "disconnected",
    latencyMs: 0,
    serverTime: null,
    errorMessage: null,
  };

  try {
    if (!process.env.DATABASE_URL) {
      throw new Error(
        "DATABASE_URL belum dikonfigurasi pada Environment Variables."
      );
    }
    const result = await pool.query(
      "SELECT 1 AS connected, NOW() AS server_time;"
    );
    dbStatus = {
      ok: true,
      statusText: "connected",
      latencyMs: Date.now() - startTime,
      serverTime: new Date(result.rows[0].server_time).toLocaleString("id-ID", {
        dateStyle: "full",
        timeStyle: "medium",
      }),
      errorMessage: null,
    };
  } catch (err) {
    dbStatus = {
      ok: false,
      statusText: "disconnected",
      latencyMs: Date.now() - startTime,
      serverTime: null,
      errorMessage:
        err.message || "Terjadi kesalahan koneksi ke database PostgreSQL.",
    };
  }

  return (
    <main className="min-h-screen flex flex-col justify-between bg-[#faf8f6] text-stone-900 px-4 py-10">
      <div className="max-w-xl w-full mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-orange-600 hover:text-orange-700 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Katalog Teras Advertising
        </Link>

        <div className="bg-white border border-stone-200/90 rounded-2xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-stone-100 flex items-center justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold text-stone-900">
                System & Database Health
              </h1>
              <p className="text-sm text-stone-500 mt-1">
                Pengujian koneksi langsung (
                <code className="text-orange-600 font-mono font-semibold">
                  SELECT 1
                </code>
                ) ke PostgreSQL
              </p>
            </div>
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide shrink-0 ${
                dbStatus.ok
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                  : "bg-rose-50 text-rose-700 border border-rose-200"
              }`}
            >
              {dbStatus.ok ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" /> HTTP 200 OK
                </>
              ) : (
                <>
                  <XCircle className="w-3.5 h-3.5" /> HTTP 500 ERROR
                </>
              )}
            </span>
          </div>

          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between p-4 rounded-xl bg-[#faf8f6] border border-stone-200/70">
              <div className="flex items-center gap-3">
                <Database className="w-5 h-5 text-orange-600" />
                <span className="text-sm font-medium text-stone-700">
                  Status Koneksi
                </span>
              </div>
              <span
                className={`text-sm font-extrabold ${
                  dbStatus.ok ? "text-emerald-600" : "text-rose-600"
                }`}
              >
                {dbStatus.statusText.toUpperCase()}
              </span>
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl bg-[#faf8f6] border border-stone-200/70">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-orange-600" />
                <span className="text-sm font-medium text-stone-700">
                  Waktu Respons Query
                </span>
              </div>
              <span className="text-sm font-mono font-bold text-stone-900">
                {dbStatus.latencyMs} ms
              </span>
            </div>

            {dbStatus.serverTime && (
              <div className="flex items-center justify-between p-4 rounded-xl bg-[#faf8f6] border border-stone-200/70">
                <div className="flex items-center gap-3">
                  <Server className="w-5 h-5 text-orange-600" />
                  <span className="text-sm font-medium text-stone-700">
                    Waktu Server DB
                  </span>
                </div>
                <span className="text-xs font-medium text-stone-700">
                  {dbStatus.serverTime}
                </span>
              </div>
            )}

            {!dbStatus.ok && (
              <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm">
                <p className="font-semibold mb-1">Detail Kesalahan:</p>
                <p className="font-mono text-xs break-all">
                  {dbStatus.errorMessage}
                </p>
              </div>
            )}

            <div className="pt-2 text-xs text-stone-500 flex items-center justify-between">
              <span>Endpoint JSON tersedia di:</span>
              <a
                href="/api/health"
                target="_blank"
                rel="noreferrer"
                className="font-mono font-semibold text-orange-600 hover:underline"
              >
                GET /api/health →
              </a>
            </div>
          </div>
        </div>
      </div>

      <footer className="max-w-xl w-full mx-auto text-center text-xs text-stone-500 mt-10">
        Dibuat oleh Rio Julius — NIM 241011700420 | Tugas Cloud Computing (Vercel PaaS)
      </footer>
    </main>
  );
}
