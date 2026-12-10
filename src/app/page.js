import Link from "next/link";
import { getAllPackages } from "@/lib/db";
import { createPackageAction, deletePackageAction } from "@/app/actions";
import CatalogClient from "@/components/CatalogClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let packages = [];
  let dbError = null;

  try {
    packages = await getAllPackages();
  } catch (err) {
    dbError = err?.message || "Gagal memuat data paket dari database.";
  }

  return (
    <div
      className="relative min-h-screen flex flex-col overflow-x-clip text-slate-900"
      style={{
        backgroundColor: "#FFF3E4",
        backgroundImage: `
          radial-gradient(circle at 12% 14%, rgba(251, 146, 60, 0.28), transparent 42%),
          radial-gradient(circle at 88% 22%, rgba(245, 158, 11, 0.24), transparent 45%),
          radial-gradient(circle at 50% 88%, rgba(234, 88, 12, 0.16), transparent 50%),
          linear-gradient(180deg, #FFF7ED 0%, #FFEDD5 52%, #FDE6C4 100%)
        `,
      }}
    >
      {/* Pola Titik Halus di Latar Belakang */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-45"
        style={{
          backgroundImage:
            "radial-gradient(rgba(234, 88, 12, 0.22) 1.1px, transparent 1.1px)",
          backgroundSize: "22px 22px",
        }}
      />

      {/* Navbar */}
      <header className="sticky top-0 z-30 border-b border-orange-200/80 bg-[#FFF8F0]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-600 to-amber-500 text-base font-extrabold text-white shadow-sm shadow-orange-600/30">
              TA
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-base font-extrabold tracking-tight text-slate-900">
                  Teras Advertising
                </span>
                <span className="hidden rounded-full bg-orange-100 px-2.5 py-0.5 text-[11px] font-semibold text-orange-700 sm:inline-block">
                  Creative & Media Agency
                </span>
              </div>
              <p className="text-xs text-slate-600">Katalog Layanan Periklanan UMKM</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="rounded-xl border border-orange-300/80 bg-orange-100/90 px-3 py-1.5 text-xs font-bold text-orange-800">
              Paket Aktif: {packages.length}
            </span>
            <Link
              href="/health"
              className="rounded-xl border border-orange-200 bg-white/90 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-orange-400 hover:text-orange-600"
            >
              DB Health
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-6 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-orange-600 via-orange-500 to-amber-500 p-6 text-white shadow-xl shadow-orange-700/15 sm:p-10">
          <div
            className="pointer-events-none absolute inset-0 opacity-15"
            style={{
              backgroundImage:
                "radial-gradient(circle at 2px 2px, #ffffff 1.25px, transparent 0)",
              backgroundSize: "20px 20px",
            }}
          />

          <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold backdrop-blur-xs">
                ✦ Katalog Layanan Periklanan UMKM
              </span>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
                Teras Advertising
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-orange-50 sm:text-base">
                Solusi periklanan, promosi digital, dan media kampanye terukur untuk pertumbuhan
                UMKM.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#katalog-paket"
                  className="rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-slate-800 sm:text-sm"
                >
                  Jelajahi Paket Layanan
                </a>
                <a
                  href="#form-paket"
                  className="rounded-xl bg-white/15 px-4 py-2.5 text-xs font-bold text-white backdrop-blur-xs transition hover:bg-white/25 sm:text-sm"
                >
                  + Tambah Paket Baru
                </a>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-white/20 bg-white/12 p-5 backdrop-blur-md">
                <span className="text-[11px] font-bold uppercase tracking-widest text-orange-100">
                  Ringkasan Katalog
                </span>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-4xl font-extrabold text-white">{packages.length}</span>
                  <span className="text-sm font-semibold text-orange-100">Paket Tersedia</span>
                </div>
                <p className="mt-1.5 text-xs text-orange-50/90">
                  Tersimpan persisten di Supabase PostgreSQL
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2 border-t border-white/15 pt-3.5 text-xs">
                  <div>
                    <p className="font-bold text-white">120+ UMKM</p>
                    <p className="text-[11px] text-orange-100">Kampanye Aktif</p>
                  </div>
                  <div>
                    <p className="font-bold text-white">ROI Terukur</p>
                    <p className="text-[11px] text-orange-100">Laporan Transparan</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main id="katalog-paket" className="relative z-10 mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
        {dbError && (
          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <strong>Koneksi Database Bermasalah:</strong> {dbError}
          </div>
        )}

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Kolom Kiri: Form Tambah Paket */}
          <aside id="form-paket" className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-orange-200/90 bg-white/95 p-5 shadow-md shadow-orange-900/5 backdrop-blur-xs">
              <div className="flex items-center gap-3 border-b border-orange-100 pb-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-100 text-base font-bold text-orange-600">
                  +
                </div>
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">Tambah Produk / Paket</h2>
                  <p className="text-xs text-slate-500">Input layanan iklan baru ke database</p>
                </div>
              </div>

              <form action={createPackageAction} className="mt-4 space-y-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600">
                    Nama Produk / Paket Iklan
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Contoh: Paket Iklan TikTok Shop UMKM"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-orange-50/30 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600">
                    Harga Paket (Rupiah)
                  </label>
                  <div className="relative mt-1.5">
                    <span className="pointer-events-none absolute left-3.5 top-2.5 text-xs font-bold text-slate-400">
                      Rp
                    </span>
                    <input
                      type="number"
                      name="price"
                      required
                      min="1000"
                      step="1000"
                      placeholder="750000"
                      className="w-full rounded-xl border border-slate-200 bg-orange-50/30 py-2.5 pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600">
                    Deskripsi Layanan
                  </label>
                  <textarea
                    name="description"
                    required
                    rows={4}
                    placeholder="Jelaskan target audiens, media promosi, durasi, atau output kreatif..."
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-orange-50/30 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:bg-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-gradient-to-r from-orange-600 to-amber-500 px-4 py-3 text-sm font-bold text-white shadow-md shadow-orange-600/25 transition hover:from-orange-700 hover:to-amber-600"
                >
                  Simpan ke Katalog
                </button>
              </form>
            </div>
          </aside>

          {/* Kolom Kanan: Daftar Paket */}
          <div className="lg:col-span-8">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
              <div>
                <h2 className="text-xl font-extrabold tracking-tight text-slate-900">
                  Daftar Paket Layanan Periklanan
                </h2>
                <p className="text-xs text-slate-600 sm:text-sm">
                  Menampilkan data langsung dari tabel PostgreSQL
                </p>
              </div>
              <span className="rounded-lg border border-emerald-200 bg-emerald-50/90 px-3 py-1 text-xs font-bold text-emerald-700">
                Live Catalog ↗
              </span>
            </div>

            <CatalogClient initialPackages={packages} onDeleteAction={deletePackageAction} />
          </div>
        </div>
      </main>

      {/* Footer Wajib */}
      <footer className="relative z-10 border-t border-orange-200/80 bg-[#FFF8F0]/90 py-5 text-center text-xs text-slate-700 backdrop-blur-xs">
        <div className="mx-auto max-w-6xl px-4">
          Dibuat oleh Rio Julius — NIM 241011700420 | Tugas Cloud Computing (Vercel PaaS)
        </div>
      </footer>
    </div>
  );
}