import Link from "next/link";
import pool, { ensureDatabaseInitialized } from "@/lib/db";
import { addProductAction } from "./actions";
import {
  Megaphone,
  PlusCircle,
  Tag,
  Activity,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Layers,
  ArrowUpRight,
} from "lucide-react";

export const dynamic = "force-dynamic";

function formatRupiah(angka) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(angka);
}

async function getProducts() {
  try {
    await ensureDatabaseInitialized();
    const res = await pool.query(
      "SELECT id, name, price, description, created_at FROM products ORDER BY id DESC;"
    );
    return { products: res.rows, dbError: null };
  } catch (error) {
    console.error("Error fetching products:", error);
    return {
      products: [],
      dbError:
        error.message ||
        "Tidak dapat terhubung ke database PostgreSQL. Periksa konfigurasi DATABASE_URL.",
    };
  }
}

export default async function HomePage() {
  const { products, dbError } = await getProducts();

  return (
    <div className="min-h-screen flex flex-col bg-[#faf8f6] text-stone-900">
      {/* Top Bar */}
      <header className="bg-white/95 backdrop-blur border-b border-stone-200/80 sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 text-white flex items-center justify-center shadow-md shadow-orange-500/20">
              <Megaphone className="w-5 h-5" />
            </div>
            <div>
              <span className="font-extrabold text-lg tracking-tight text-stone-900">
                Teras Advertising
              </span>
              <span className="ml-2 hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-orange-50 text-orange-700 border border-orange-200/70">
                Creative & Media Agency
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="px-3.5 py-1.5 rounded-xl bg-orange-50/80 border border-orange-200/70 flex items-center gap-2">
              <Layers className="w-4 h-4 text-orange-600" />
              <span className="text-xs font-medium text-stone-600">Paket Aktif:</span>
              <span className="text-sm font-extrabold text-orange-700">
                {products.length}
              </span>
            </div>

            <Link
              href="/health"
              className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-orange-50/50 border border-stone-200 text-xs font-semibold text-stone-700 hover:text-orange-700 flex items-center gap-1.5 transition-colors"
            >
              <Activity className="w-3.5 h-3.5 text-emerald-600" />
              <span>DB Health</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Banner Oranye Realistis */}
      <section className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 text-white border-b border-orange-700/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-11 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-xs text-xs font-semibold tracking-wide text-orange-50 mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Katalog Layanan Periklanan UMKM</span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight">
              Teras Advertising
            </h1>
            <p className="mt-2 text-sm sm:text-base text-orange-50/95 leading-relaxed max-w-xl">
              Solusi periklanan, promosi digital, dan media kampanye terukur untuk pertumbuhan UMKM.
            </p>
          </div>

          <div className="bg-white/12 backdrop-blur-xs border border-white/25 rounded-2xl p-4 sm:p-5 min-w-[220px]">
            <p className="text-xs uppercase tracking-wider text-orange-100 font-semibold">
              Ringkasan Katalog
            </p>
            <p className="text-3xl font-extrabold mt-1">{products.length} Paket</p>
            <p className="text-xs text-orange-100/90 mt-1">
              Tersimpan persisten di PostgreSQL
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {dbError && (
          <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-200 flex items-start gap-3 text-rose-800">
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-bold">Koneksi Database Terputus</p>
              <p className="mt-0.5 text-rose-700">{dbError}</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Kolom Kiri: Form Tambah Produk */}
          <section className="lg:col-span-4 bg-white border border-stone-200/90 rounded-2xl shadow-sm p-6 lg:sticky lg:top-20">
            <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-stone-100">
              <div className="p-2 rounded-xl bg-orange-50 text-orange-600 border border-orange-100">
                <PlusCircle className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-stone-900">
                  Tambah Produk / Paket
                </h2>
                <p className="text-xs text-stone-500">
                  Input layanan iklan baru ke database
                </p>
              </div>
            </div>

            <form action={addProductAction} className="space-y-4">
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5"
                >
                  Nama Produk / Paket Iklan
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Contoh: Paket Iklan TikTok Shop UMKM"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-stone-300 bg-[#faf8f6]/50 text-stone-900 placeholder:text-stone-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="price"
                  className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5"
                >
                  Harga Paket (Rupiah)
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-orange-600">
                    Rp
                  </span>
                  <input
                    id="price"
                    name="price"
                    type="number"
                    min="1000"
                    step="500"
                    required
                    placeholder="750000"
                    className="w-full pl-10 pr-3.5 py-2.5 text-sm rounded-xl border border-stone-300 bg-[#faf8f6]/50 text-stone-900 placeholder:text-stone-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="description"
                  className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5"
                >
                  Deskripsi Singkat
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={4}
                  required
                  placeholder="Jelaskan durasi kampanye, kanal promosi, dan hasil yang didapat UMKM..."
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-stone-300 bg-[#faf8f6]/50 text-stone-900 placeholder:text-stone-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 active:scale-[0.99] text-white font-bold text-sm shadow-md shadow-orange-500/20 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Simpan Paket</span>
              </button>
            </form>
          </section>

          {/* Kolom Kanan: Daftar Produk / Paket */}
          <section className="lg:col-span-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
              <div>
                <h2 className="text-lg font-extrabold text-stone-900">
                  Daftar Paket Layanan Periklanan
                </h2>
                <p className="text-xs text-stone-500">
                  Menampilkan data langsung dari tabel PostgreSQL
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-orange-700 bg-orange-50 border border-orange-200/70 px-3 py-1 rounded-full self-start sm:self-auto">
                Live Catalog
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>

            {products.length === 0 ? (
              <div className="bg-white border border-dashed border-stone-300 rounded-2xl p-12 text-center">
                <p className="text-stone-700 font-semibold">
                  Belum ada paket iklan di katalog.
                </p>
                <p className="text-xs text-stone-400 mt-1">
                  Tambahkan paket baru menggunakan formulir di sebelah kiri.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {products.map((item) => (
                  <article
                    key={item.id}
                    className="group bg-white border border-stone-200/90 hover:border-orange-400 rounded-2xl overflow-hidden shadow-2xs hover:shadow-lg hover:shadow-orange-950/5 transition-all flex flex-col justify-between"
                  >
                    <div className="h-1.5 w-full bg-gradient-to-r from-orange-500 to-amber-400 opacity-80 group-hover:opacity-100 transition-opacity" />

                    <div className="p-6 flex-1">
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-orange-50 text-orange-700 text-xs font-bold border border-orange-100">
                          <Tag className="w-3 h-3" />
                          Paket #{item.id}
                        </span>
                        <span className="text-[11px] font-medium text-stone-400">
                          {new Date(item.created_at).toLocaleDateString("id-ID", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-stone-900 group-hover:text-orange-600 transition-colors leading-snug">
                        {item.name}
                      </h3>

                      <p className="mt-2.5 text-sm text-stone-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="px-6 py-4 bg-[#faf8f6] border-t border-stone-100 flex items-baseline justify-between">
                      <span className="text-xs font-semibold text-stone-500">
                        Harga Paket
                      </span>
                      <span className="text-lg font-extrabold text-orange-600">
                        {formatRupiah(item.price)}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Footer Wajib */}
      <footer className="bg-white border-t border-stone-200/90 mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p className="text-xs sm:text-sm font-bold text-stone-800">
            Dibuat oleh Rio Julius — NIM 241011700420 | Tugas Cloud Computing (Vercel PaaS)
          </p>
          <p className="text-xs text-stone-500">
            Teras Advertising • Next.js App Router & PostgreSQL
          </p>
        </div>
      </footer>
    </div>
  );
}