"use server";

import { revalidatePath } from "next/cache";
import pool, { ensureDatabaseInitialized } from "@/lib/db";

export async function addProductAction(formData) {
  const name = formData.get("name")?.toString().trim();
  const priceRaw = formData.get("price")?.toString().trim();
  const description = formData.get("description")?.toString().trim();

  if (!name || !priceRaw || !description) {
    return {
      success: false,
      error: "Semua kolom (Nama Paket, Harga, dan Deskripsi) wajib diisi.",
    };
  }

  const price = Number(priceRaw.replace(/[^0-9]/g, ""));
  if (isNaN(price) || price <= 0) {
    return {
      success: false,
      error: "Harga paket harus berupa angka lebih dari 0.",
    };
  }

  try {
    await ensureDatabaseInitialized();

    await pool.query(
      "INSERT INTO products (name, price, description) VALUES ($1, $2, $3);",
      [name, price, description]
    );

    revalidatePath("/");
    return { success: true };
  } catch (error) {
    console.error("Gagal menyimpan produk ke PostgreSQL:", error);
    return {
      success: false,
      error: "Gagal menyimpan data ke database. Pastikan koneksi PostgreSQL aktif.",
    };
  }
}
