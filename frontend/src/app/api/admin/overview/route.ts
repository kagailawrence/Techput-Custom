import { NextResponse } from "next/server";
import { serverFetch } from "@/lib/serverFetch";

export async function GET() {
  try {
    const [productsRes, categoriesRes, ordersRes, customersRes, metaRes] =
      await Promise.all([
        serverFetch<any[]>("/products"),
        serverFetch<any[]>("/categories"),
        serverFetch<any[]>("/orders"),
        serverFetch<any[]>("/customers"),
        serverFetch<any>("/store-meta"),
      ]);

    const products = Array.isArray(productsRes.data) ? productsRes.data : [];
    const categories = Array.isArray(categoriesRes.data)
      ? categoriesRes.data
      : [];
    const orders = Array.isArray(ordersRes.data) ? ordersRes.data : [];
    const customers = Array.isArray(customersRes.data)
      ? customersRes.data
      : [];
    const meta = metaRes.data || {};

    const nonCancelledOrders = orders.filter((o) => o.status !== "cancelled");
    const totalRevenue = nonCancelledOrders.reduce(
      (sum, o) => sum + Number(o.total || 0),
      0
    );
    const pendingOrders = orders.filter(
      (o) => o.status === "pending" || o.status === "processing"
    ).length;
    const inStockCount = products.filter(
      (p) => p.stockStatus === "instock"
    ).length;
    const outOfStockCount = products.length - inStockCount;

    const categoryBreakdown = [...categories]
      .sort((a, b) => (b.count || 0) - (a.count || 0))
      .slice(0, 6)
      .map((c) => ({
        id: c.id,
        title: c.title,
        count: c.count || 0,
      }));

    const statusCounts = {
      delivered: orders.filter((o) => o.status === "delivered").length,
      shipped: orders.filter((o) => o.status === "shipped").length,
      processing: orders.filter((o) => o.status === "processing").length,
      pending: orders.filter((o) => o.status === "pending").length,
      cancelled: orders.filter((o) => o.status === "cancelled").length,
    };

    const recentOrders = [...orders]
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
      .slice(0, 6);

    const topProducts = [...products]
      .sort(
        (a, b) =>
          (b.reviews || 0) - (a.reviews || 0) ||
          (b.price || 0) - (a.price || 0)
      )
      .slice(0, 6);

    return NextResponse.json({
      meta,
      kpis: {
        totalRevenue,
        totalOrders: orders.length,
        pendingOrders,
        totalProducts: products.length,
        inStockCount,
        outOfStockCount,
        totalCategories: categories.length,
        totalCustomers: customers.length,
      },
      categoryBreakdown,
      statusCounts,
      recentOrders,
      topProducts,
    });
  } catch (err) {
    console.error("Admin overview error:", err);
    return NextResponse.json(
      { error: "Failed to load overview from server" },
      { status: 500 }
    );
  }
}
