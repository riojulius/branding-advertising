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
      displayNumber: String(item.id ?? idx + 1).padStart(2, "0"),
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
      <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-xl lg:flex-row lg:items-center lg:justify-between">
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
                    ? "bg-gradient-to-r from-orange-500 to-amber-500 text-zinc-950 shadow-lg shadow-orange-500/25"
                    : "border border-white/10 bg-white/[0.03] text-zinc-300 hover:border-orange-500/40 hover:text-white"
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
          className="w-full rounded-xl border border-white/10 bg-zinc-950/70 px-3.5 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none lg:w-64"
        />
      </div>

      {/* Daftar Paket */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-12 text-center">
          <p className="text-base font-bold text-white">Tidak ada paket yang cocok</p>
          <p className="mt-1 text-sm text-zinc-400">
            Coba kata kunci pencarian lain atau pilih kategori berbeda.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {filtered.map((pkg) => (
            <article
              key={pkg.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-orange-500/50 hover:shadow-[0_18px_40px_-15px_rgba(249,115,22,0.28)]"
            >
              {/* Garis Aksen Oranye Atas */}
              <div className="h-1 w-full bg-gradient-to-r from-orange-500 via-amber-400 to-orange-600 opacity-80 transition group-hover:opacity-100" />

              <div className="p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 text-[11px] font-semibold text-orange-300">
                    {pkg.category}
                  </span>
                  <span className="font-mono text-xs font-bold text-zinc-500">
                    #{pkg.displayNumber}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold tracking-tight text-white transition-colors group-hover:text-orange-400">
                  {pkg.name}
                </h3>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-zinc-400">
                  {pkg.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5 text-[11px] font-medium text-zinc-300">
                  <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1">
                    ✦ Strategi UMKM
                  </span>
                  <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1">
                    ✦ Laporan Kampanye
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 bg-black/25 px-5 py-4">
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-widest text-zinc-500">
                    Investasi Paket
                  </span>
                  <span className="text-base font-extrabold text-orange-400">
                    {formatRupiah(pkg.price)}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {onDeleteAction && (
                    <form action={onDeleteAction}>
                      <input type="hidden" name="id" value={pkg.id} />
                      <button
                        type="submit"
                        className="rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-2 text-xs font-semibold text-zinc-400 transition hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-400"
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
                    className="rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-3.5 py-2 text-xs font-bold text-zinc-950 transition hover:brightness-110"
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
          <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/15 bg-zinc-900 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-orange-500/20 to-amber-500/10 px-6 py-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-orange-400">
                  {selectedPkg.category}
                </span>
                <h4 className="text-lg font-bold text-white">{selectedPkg.name}</h4>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPkg(null)}
                className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-sm font-bold text-zinc-300 hover:bg-white/15 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="p-6">
              <p className="text-sm leading-relaxed text-zinc-300">{selectedPkg.description}</p>
              <div className="mt-4 flex items-center justify-between rounded-xl border border-orange-500/25 bg-orange-500/10 p-3.5">
                <span className="text-xs font-semibold text-orange-200">Estimasi Biaya Paket</span>
                <span className="text-lg font-extrabold text-orange-400">
                  {formatRupiah(selectedPkg.price)}
                </span>
              </div>

              {bookingSuccess ? (
                <div className="mt-5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-300">
                  <p className="font-bold">Brief kampanye tercatat!</p>
                  <p className="mt-1 text-xs text-emerald-200/80">
                    Terima kasih{bookedName ? `, ${bookedName}` : ""}. Tim Teras Advertising siap menindaklanjuti
                    paket <strong>{selectedPkg.name}</strong>.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmitBrief} className="mt-5 space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300">
                      Nama Brand / UMKM
                    </label>
                    <input
                      type="text"
                      required
                      value={bookedName}
                      onChange={(e) => setBookedName(e.target.value)}
                      placeholder="Contoh: Kopi Senja Nusantara"
                      className="mt-1 w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300">
                      Catatan Kampanye
                    </label>
                    <textarea
                      rows={2}
                      value={bookedNote}
                      onChange={(e) => setBookedNote(e.target.value)}
                      placeholder="Contoh: Target promosi awal bulan..."
                      className="mt-1 w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none"
                    />
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setSelectedPkg(null)}
                      className="rounded-xl border border-white/10 px-4 py-2 text-xs font-semibold text-zinc-300 hover:bg-white/5"
                    >
                      Tutup
                    </button>
                    <button
                      type="submit"
                      className="rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-4 py-2 text-xs font-bold text-zinc-950 hover:brightness-110"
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