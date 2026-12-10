"use server";

import { revalidatePath } from "next/cache";
import { insertPackage, removePackage } from "@/lib/db";

export async function createPackageAction(formData) {
  const name = String(formData.get("name") || "").trim();
  const rawPrice = String(formData.get("price") || "0").replace(/[^\d]/g, "");
  const price = Number(rawPrice || 0);
  const description = String(formData.get("description") || "").trim();

  if (!name || price <= 0 || !description) {
    return;
  }

  await insertPackage({ name, price, description });
  revalidatePath("/");
}

export async function deletePackageAction(formData) {
  const id = Number(formData.get("id") || 0);
  if (!id) return;

  await removePackage(id);
  revalidatePath("/");
}