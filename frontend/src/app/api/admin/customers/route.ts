import { NextResponse } from "next/server";
import { serverFetch } from "@/lib/serverFetch";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") || "").trim().toLowerCase();

  const [custRes, ordRes] = await Promise.all([
    serverFetch<any[]>("/customers"),
    serverFetch<any[]>("/orders"),
  ]);
  const customers = Array.isArray(custRes.data) ? custRes.data : [];
  const orders = Array.isArray(ordRes.data) ? ordRes.data : [];

  let enriched = customers.map((c) => {
    const custOrders = orders.filter(
      (o) =>
        o.customerId === c.id ||
        (o.customerEmail && o.customerEmail === c.email)
    );
    const totalSpent = custOrders
      .filter((o) => o.status !== "cancelled")
      .reduce((sum, o) => sum + Number(o.total || 0), 0);
    return {
      ...c,
      ordersCount: custOrders.length,
      totalSpent,
    };
  });

  if (q) {
    enriched = enriched.filter(
      (c) =>
        (c.name || "").toLowerCase().includes(q) ||
        (c.email || "").toLowerCase().includes(q) ||
        (c.phone || "").toLowerCase().includes(q) ||
        (c.city || "").toLowerCase().includes(q)
    );
  }

  return NextResponse.json({ items: enriched, total: enriched.length });
}
