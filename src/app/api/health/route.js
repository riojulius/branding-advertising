import { NextResponse } from "next/server";
import pool from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const startTime = Date.now();

  try {
    if (!process.env.DATABASE_URL) {
      throw new Error("Variabel lingkungan DATABASE_URL tidak ditemukan.");
    }

    const result = await pool.query(
      "SELECT 1 AS connected, NOW() AS server_time;"
    );
    const latencyMs = Date.now() - startTime;

    return NextResponse.json(
      {
        status: "ok",
        database: "connected",
        latency_ms: latencyMs,
        server_time: result.rows[0].server_time,
        service: "Teras Advertising API",
      },
      { status: 200 }
    );
  } catch (error) {
    const latencyMs = Date.now() - startTime;
    console.error("Database Health Check Error:", error);

    return NextResponse.json(
      {
        status: "error",
        database: "disconnected",
        latency_ms: latencyMs,
        message: error.message || "Gagal terhubung ke server PostgreSQL.",
      },
      { status: 500 }
    );
  }
}
