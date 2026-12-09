import { Pool } from "pg";

const globalForPg = globalThis;

if (!process.env.DATABASE_URL) {
  console.warn("PERINGATAN: Environment variable DATABASE_URL belum diatur.");
}

const pool =
  globalForPg.pgPool ||
  new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl:
      process.env.DATABASE_URL &&
      !process.env.DATABASE_URL.includes("localhost") &&
      !process.env.DATABASE_URL.includes("127.0.0.1")
        ? { rejectUnauthorized: false }
        : false,
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 10000,
  });

if (process.env.NODE_ENV !== "production") {
  globalForPg.pgPool = pool;
}

let isInitialized = false;

export async function ensureDatabaseInitialized() {
  if (isInitialized) return;

  const client = await pool.connect();
  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS products (
        id SERIAL PRIMARY KEY,
        name VARCHAR(150) NOT NULL,
        price BIGINT NOT NULL CHECK (price >= 0),
        description TEXT NOT NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `);

    const countResult = await client.query("SELECT COUNT(*) FROM products;");
    const totalRows = parseInt(countResult.rows[0].count, 10);

    if (totalRows === 0) {
      const seedData = [
        {
          name: "Paket Iklan Meta & Google Ads UMKM",
          price: 1500000,
          description:
            "Manajemen kampanye iklan Instagram, Facebook, dan Google Search selama 30 hari termasuk riset audiens lokal, copywriting persuasif, dan laporan performa mingguan.",
        },
        {
          name: "Produksi Video Promosi & Reels",
          price: 850000,
          description:
            "Pembuatan 3 video vertikal berdurasi 30–60 detik siap tayang untuk TikTok, Instagram Reels, dan YouTube Shorts lengkap dengan konsep skrip, pengambilan gambar, dan editing dinamis.",
        },
        {
          name: "Desain Banner, Baliho & Media Cetak",
          price: 450000,
          description:
            "Paket desain visual resolusi tinggi siap cetak untuk spanduk toko, X-banner promo, brosur lipat, dan baliho luar ruang dengan identitas merek yang tajam.",
        },
        {
          name: "Konten Foto Katalog Produk",
          price: 650000,
          description:
            "Sesi pemotretan studio untuk 15 SKU produk UMKM dengan pencahayaan komersial, properti pendukung tematik, dan retouching warna siap unggah ke marketplace.",
        },
        {
          name: "Paket Sponsorship & Booth Event Lokal",
          price: 2750000,
          description:
            "Aktivasi merek langsung di bazar dan acara komunitas lokal mencakup desain booth portable, materi promosi cetak, dan dukungan tim promotor lapangan selama 2 hari.",
        },
      ];

      for (const item of seedData) {
        await client.query(
          "INSERT INTO products (name, price, description) VALUES ($1, $2, $3);",
          [item.name, item.price, item.description]
        );
      }
    }

    isInitialized = true;
  } finally {
    client.release();
  }
}

export default pool;
