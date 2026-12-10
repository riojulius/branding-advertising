"use client";

import { useMemo, useState } from "react";

function detectCategory(name = "", desc = "") {
  const text = `${name} ${desc}`.toLowerCase();
  if (
    text.includes("foto") ||
    text.includes("video") ||
    text.includes("konten") ||
    text.includes("studio")
  ) {
    return "Produksi Konten";
  }
  if (
    text.includes("event") ||
    text.includes("booth") ||
    text.includes("sponsorship") ||
    text.includes("bazar")
  ) {
    return "Event & Aktivasi";
  }
  if (
    text.includes("iklan") ||
    text.includes("ads") ||
    text.includes("tiktok") ||
    text.includes("sosmed") ||
    text.includes("digital")
  ) {
    return "Digital & Ads";
  }
  return "Branding & Media";
}

function formatRupiah(amount) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(amount || 0));
}

const CATEGORIES = [
  "Semua",
  "Digital & Ads",
  "Produksi Konten",
  "Event & Aktivasi",
  "Branding & Media",
];

export default function CatalogClient({ initialPackages = [], onDeleteAction }) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [selectedPkg, setSelectedPkg] = useState(null);
  const [bookedName, setBookedName] = useState("");
  const [bookedNote, setBookedNote] = useState("");
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const enriched = useMemo(() => {
    return initialPackages.map((item, idx) => ({
      ...item,
      category: detectCategory(item.name, item.description),
      displayNumber: item.id ?? idx + 1,
    }));
  }, [initialPackages]);

  const filtered = useMemo(() => {
    return enriched.filter((pkg) => {
      const matchCat = selectedCategory === "Semua" || pkg.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        pkg.name.toLowerCase().includes(q) ||
        pkg.description.toLowerCase().includes(q) ||
        pkg.category.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [enriched, query, selectedCategory]);

  function handleSubmitBrief(e) {
    e.preventDefault();
    setBookingSuccess(true);
  }

  return (
    <div>
      {/* Filter & Search Bar */}
      <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-orange-200/80 bg-white p-4 shadow-xs lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  active
                    ? "bg-orange-600 text-white shadow-sm shadow-orange-600/25"
                    : "bg-orange-50 text-slate-700 hover:bg-orange-100"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari paket iklan, booth, foto..."
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:border-orange-500 focus:bg-white focus:outline-none lg:w-64"
        />
      </div>

      {/* Daftar Paket */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-orange-300 bg-orange-50/40 p-10 text-center">
          <p className="text-base font-bold text-slate-800">Tidak ada paket yang cocok</p>
          <p className="mt-1 text-sm text-slate-500">
            Coba ganti kata kunci pencarian atau pilih kategori lain.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {filtered.map((pkg) => (
            <article
              key={pkg.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-orange-300 hover:shadow-lg hover:shadow-orange-500/10"
            >
              <div>
                <div className="relative h-28 bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 p-4 text-white">
                  <div
                    className="pointer-events-none absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.85) 1px, transparent 0)",
                      backgroundSize: "16px 16px",
                    }}
                  />
                  <div className="relative flex items-center justify-between gap-2">
                    <span className="rounded-full bg-white/20 px-3 py-1 text-[11px] font-semibold backdrop-blur-xs">
                      {pkg.category}
                    </span>
                    <span className="rounded-lg bg-black/20 px-2.5 py-1 text-[11px] font-medium">
                      Paket #{pkg.displayNumber}
                    </span>
                  </div>
                  <p className="relative mt-5 text-xs font-medium text-orange-100">
                    Siap Kampanye • Pengerjaan Terukur
                  </p>
                </div>

                <div className="p-5">
                  <h3 className="text-lg font-bold tracking-tight text-slate-900 transition-colors group-hover:text-orange-600">
                    {pkg.name}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
                    {pkg.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5 text-[11px] font-medium text-orange-800">
                    <span className="rounded-md bg-orange-50 px-2 py-1">✓ Fokus UMKM</span>
                    <span className="rounded-md bg-orange-50 px-2 py-1">✓ Laporan Kampanye</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/70 px-5 py-3.5">
                <div>
                  <span className="block text-[11px] font-medium uppercase tracking-wider text-slate-400">
                    Harga Paket
                  </span>
                  <span className="text-base font-extrabold text-orange-600">
                    {formatRupiah(pkg.price)}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {onDeleteAction && (
                    <form action={onDeleteAction}>
                      <input type="hidden" name="id" value={pkg.id} />
                      <button
                        type="submit"
                        className="rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                      >
                        Hapus
                      </button>
                    </form>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedPkg(pkg);
                      setBookingSuccess(false);
                      setBookedName("");
                      setBookedNote("");
                    }}
                    className="rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-orange-600"
                  >
                    Detail & Ajukan
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Modal Detail & Pengajuan */}
      {selectedPkg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between bg-gradient-to-r from-orange-600 to-amber-500 px-6 py-4 text-white">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-orange-100">
                  {selectedPkg.category}
                </span>
                <h4 className="text-lg font-bold">{selectedPkg.name}</h4>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPkg(null)}
                className="rounded-lg bg-white/15 px-2.5 py-1 text-sm font-bold hover:bg-white/25"
              >
                ✕
              </button>
            </div>

            <div className="p-6">
              <p className="text-sm leading-relaxed text-slate-600">{selectedPkg.description}</p>
              <div className="mt-4 flex items-center justify-between rounded-xl bg-orange-50 p-3.5">
                <span className="text-xs font-semibold text-orange-900">Estimasi Biaya Paket</span>
                <span className="text-lg font-extrabold text-orange-600">
                  {formatRupiah(selectedPkg.price)}
                </span>
              </div>

              {bookingSuccess ? (
                <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
                  <p className="font-bold">Brief kampanye tercatat!</p>
                  <p className="mt-1 text-xs">
                    Terima kasih{bookedName ? `, ${bookedName}` : ""}. Tim Teras Advertising siap menindaklanjuti
                    paket <strong>{selectedPkg.name}</strong>.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmitBrief} className="mt-5 space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Nama Brand / UMKM
                    </label>
                    <input
                      type="text"
                      required
                      value={bookedName}
                      onChange={(e) => setBookedName(e.target.value)}
                      placeholder="Contoh: Kopi Senja Nusantara"
                      className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-orange-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Catatan Kampanye
                    </label>
                    <textarea
                      rows={2}
                      value={bookedNote}
                      onChange={(e) => setBookedNote(e.target.value)}
                      placeholder="Contoh: Target promosi awal bulan..."
                      className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-orange-500 focus:outline-none"
                    />
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setSelectedPkg(null)}
                      className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                    >
                      Tutup
                    </button>
                    <button
                      type="submit"
                      className="rounded-xl bg-orange-600 px-4 py-2 text-xs font-semibold text-white hover:bg-orange-700"
                    >
                      Kirim Minat Paket
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}