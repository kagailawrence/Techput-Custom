import { NextResponse } from "next/server";
import { serverFetch } from "@/lib/serverFetch";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const status = (searchParams.get("status") || "").trim();
  const q = (searchParams.get("q") || "").trim().toLowerCase();

  const res = await serverFetch<any[]>("/orders");
  let orders = Array.isArray(res.data) ? res.data : [];

  if (status && status !== "all") {
    orders = orders.filter((o) => o.status === status);
  }

  if (q) {
    orders = orders.filter(
      (o) =>
        (o.id || "").toLowerCase().includes(q) ||
        (o.customerName || "").toLowerCase().includes(q) ||
        (o.customerPhone || "").toLowerCase().includes(q) ||
        (o.customerEmail || "").toLowerCase().includes(q)
    );
  }

  orders.sort(
    (a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return NextResponse.json({ items: orders, total: orders.length });
}
