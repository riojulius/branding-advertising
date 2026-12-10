import Link from "next/link";
import { getAllPackages } from "@/lib/db";
import { createPackageAction, deletePackageAction } from "@/app/actions";
import CatalogClient from "@/components/CatalogClient";

export const dynamic = "force-dynamic";

function BrandLogo() {
  return (
    <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-orange-400/35 bg-gradient-to-br from-orange-500 via-orange-600 to-amber-600 shadow-lg shadow-orange-600/30">
      <svg
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-white"
        aria-hidden="true"
      >
        <path
          d="M6 10.5C6 8.567 7.567 7 9.5 7H22.5C24.433 7 26 8.567 26 10.5V21.5C26 23.433 24.433 25 22.5 25H14L9 29V25H9.5C7.567 25 6 23.433 6 21.5V10.5Z"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M12.5 16.5L16.2 12.8L19.2 15.8L22.5 12.5"
          stroke="#FEF08A"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M29 11.5C30.3 13.1 31 15.2 31 17.5C31 19.8 30.3 21.9 29 23.5"
          stroke="#FEF08A"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export default async function HomePage() {
  let packages = [];
  let dbError = null;

  try {
    packages = await getAllPackages();
  } catch (err) {
    dbError = err?.message || "Gagal memuat data paket dari database.";
  }

  return (
    <div className="relative min-h-screen flex flex-col overflow-x-clip bg-[#0B0908] text-zinc-100">
      {/* Ambient Oranye & Grid Arsitektural */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage: `
            radial-gradient(circle at 15% 10%, rgba(249, 115, 22, 0.22), transparent 38%),
            radial-gradient(circle at 85% 25%, rgba(245, 158, 11, 0.14), transparent 42%),
            radial-gradient(circle at 50% 95%, rgba(234, 88, 12, 0.16), transparent 45%)
          `,
        }}
      />
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.07) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      {/* Navbar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0B0908]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <BrandLogo />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-base font-extrabold tracking-tight text-white">
                  Teras Advertising
                </span>
                <span className="hidden rounded-full border border-orange-500/30 bg-orange-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-orange-300 sm:inline-block">
                  Creative & Media Agency
                </span>
              </div>
              <p className="text-xs text-zinc-400">Katalog Layanan Periklanan UMKM</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="rounded-xl border border-orange-500/30 bg-orange-500/10 px-3 py-1.5 text-xs font-bold text-orange-300">
              Paket Aktif: {packages.length}
            </span>
            <Link
              href="/health"
              className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-zinc-300 transition hover:border-orange-500/40 hover:text-orange-300"
            >
              DB Health
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-8 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-zinc-900/90 via-zinc-900/70 to-orange-950/40 p-6 shadow-2xl backdrop-blur-xl sm:p-10">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-orange-500/25 blur-3xl" />

          <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/30 bg-orange-500/10 px-3.5 py-1 text-xs font-semibold text-orange-300">
                ✦ Katalog Layanan Periklanan UMKM
              </span>
              <h1 className="mt-4 bg-gradient-to-r from-white via-orange-100 to-orange-400 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-5xl lg:leading-[1.1]">
                Teras Advertising
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                Solusi periklanan, promosi digital, dan media kampanye terukur untuk pertumbuhan
                UMKM.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#katalog-paket"
                  className="rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-2.5 text-xs font-extrabold text-zinc-950 shadow-lg shadow-orange-500/25 transition hover:brightness-110 sm:text-sm"
                >
                  Jelajahi Paket Layanan
                </a>
                <a
                  href="#form-paket"
                  className="rounded-xl border border-white/15 bg-white/[0.05] px-5 py-2.5 text-xs font-bold text-white transition hover:border-orange-500/40 hover:bg-white/10 sm:text-sm"
                >
                  + Tambah Paket Baru
                </a>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-orange-500/25 bg-black/40 p-5 backdrop-blur-md">
                <span className="text-[11px] font-bold uppercase tracking-widest text-orange-400">
                  Ringkasan Katalog
                </span>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-4xl font-black text-white">{packages.length}</span>
                  <span className="text-sm font-semibold text-zinc-400">Paket Tersedia</span>
                </div>
                <p className="mt-1.5 text-xs text-zinc-400">
                  Tersimpan persisten di Supabase PostgreSQL
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2 border-t border-white/10 pt-3.5 text-xs">
                  <div>
                    <p className="font-bold text-white">120+ UMKM</p>
                    <p className="text-[11px] text-zinc-400">Kampanye Aktif</p>
                  </div>
                  <div>
                    <p className="font-bold text-orange-400">ROI Terukur</p>
                    <p className="text-[11px] text-zinc-400">Laporan Transparan</p>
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
          <div className="mb-6 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
            <strong>Koneksi Database Bermasalah:</strong> {dbError}
          </div>
        )}

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Kolom Kiri: Form Tambah Paket */}
          <aside id="form-paket" className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-xl backdrop-blur-xl">
              <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-orange-500/30 bg-orange-500/15 text-base font-bold text-orange-400">
                  +
                </div>
                <div>
                  <h2 className="text-base font-extrabold text-white">Tambah Produk / Paket</h2>
                  <p className="text-xs text-zinc-400">Input layanan iklan baru ke database</p>
                </div>
              </div>

              <form action={createPackageAction} className="mt-4 space-y-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                    Nama Produk / Paket Iklan
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Contoh: Paket Iklan TikTok Shop UMKM"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-zinc-950/80 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                    Harga Paket (Rupiah)
                  </label>
                  <div className="relative mt-1.5">
                    <span className="pointer-events-none absolute left-3.5 top-2.5 text-xs font-bold text-orange-400">
                      Rp
                    </span>
                    <input
                      type="number"
                      name="price"
                      required
                      min="1000"
                      step="1000"
                      placeholder="750000"
                      className="w-full rounded-xl border border-white/10 bg-zinc-950/80 py-2.5 pl-10 pr-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                    Deskripsi Layanan
                  </label>
                  <textarea
                    name="description"
                    required
                    rows={4}
                    placeholder="Jelaskan target audiens, media promosi, durasi, atau output kreatif..."
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-zinc-950/80 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-4 py-3 text-sm font-extrabold text-zinc-950 shadow-lg shadow-orange-500/25 transition hover:brightness-110"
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
                <h2 className="text-xl font-extrabold tracking-tight text-white">
                  Daftar Paket Layanan Periklanan
                </h2>
                <p className="text-xs text-zinc-400 sm:text-sm">
                  Menampilkan data langsung dari tabel PostgreSQL
                </p>
              </div>
              <span className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-300">
                Live Catalog ↗
              </span>
            </div>

            <CatalogClient initialPackages={packages} onDeleteAction={deletePackageAction} />
          </div>
        </div>
      </main>

      {/* Footer Wajib */}
      <footer className="relative z-10 border-t border-white/10 bg-black/50 py-5 text-center text-xs text-zinc-400 backdrop-blur-xl">
        <div className="mx-auto max-w-6xl px-4">
          Dibuat oleh Rio Julius — NIM 241011700420 | Tugas Cloud Computing (Vercel PaaS)
        </div>
      </footer>
    </div>
  );
}