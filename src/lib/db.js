import { Pool } from "pg";

const globalForDb = globalThis;

function createPool() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL belum diatur di environment variable.");
  }

  return new Pool({
    connectionString,
    ssl: { rejectUnauthorized: false },
  });
}

export const pool = globalForDb.__terasPgPool ?? createPool();

if (process.env.NODE_ENV !== "production") {
  globalForDb.__terasPgPool = pool;
}

const DEFAULT_PACKAGES = [
  {
    name: "Paket Iklan TikTok & Reels UMKM",
    price: 1250000,
    description:
      "Produksi 6 video pendek vertikal bergaya UGC & hook promosi, riset tren audio lokal, serta optimasi kampanye iklan berbayar untuk menjangkau pembeli sekitar.",
  },
  {
    name: "Paket Manajemen Sosial Media Bulanan",
    price: 1850000,
    description:
      "Pengelolaan Instagram dan TikTok selama 30 hari penuh mencakup 18 desain feed & story, copywriting promosi, kalender konten, dan laporan performa mingguan.",
  },
  {
    name: "Paket Google & Meta Ads Growth",
    price: 2200000,
    description:
      "Setup dan pengelolaan iklan pencarian Google serta iklan Facebook/Instagram tertarget berdasarkan minat, usia, dan radius lokasi UMKM dengan evaluasi konversi.",
  },
  {
    name: "Konten Foto Katalog Produk",
    price: 950000,
    description:
      "Sesi pemotretan studio untuk 15 SKU produk UMKM dengan pencahayaan komersial, properti pendukung tematik, dan retouching warna siap unggah ke marketplace.",
  },
  {
    name: "Paket Sponsorship & Booth Event Lokal",
    price: 3500000,
    description:
      "Aktivasi merek langsung di bazar dan acara komunitas lokal mencakup desain booth portable, materi promosi cetak, dan dukungan tim promotor lapangan.",
  },
];

export async function ensureDatabaseReady() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS ad_packages (
      id SERIAL PRIMARY KEY,
      name VARCHAR(160) NOT NULL,
      price BIGINT NOT NULL DEFAULT 0,
      description TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  const countRes = await pool.query("SELECT COUNT(*)::int AS total FROM ad_packages;");
  const total = countRes.rows[0]?.total ?? 0;

  if (total === 0) {
    for (const pkg of DEFAULT_PACKAGES) {
      await pool.query(
        "INSERT INTO ad_packages (name, price, description) VALUES ($1, $2, $3);",
        [pkg.name, pkg.price, pkg.description]
      );
    }
  }
}

export async function getAllPackages() {
  await ensureDatabaseReady();
  const res = await pool.query("SELECT * FROM ad_packages ORDER BY id DESC;");
  return res.rows;
}

export async function insertPackage({ name, price, description }) {
  await ensureDatabaseReady();
  const res = await pool.query(
    "INSERT INTO ad_packages (name, price, description) VALUES ($1, $2, $3) RETURNING *;",
    [name, price, description]
  );
  return res.rows[0];
}

export async function removePackage(id) {
  await ensureDatabaseReady();
  await pool.query("DELETE FROM ad_packages WHERE id = $1;", [id]);
}

export async function checkDbHealth() {
  const start = Date.now();
  await ensureDatabaseReady();
  await pool.query("SELECT 1;");
  return {
    status: "ok",
    database: "connected",
    latency_ms: Date.now() - start,
  };
}