import { NextResponse } from "next/server";
import { serverFetch, slugify } from "@/lib/serverFetch";

export async function GET() {
  const [catsRes, prodsRes] = await Promise.all([
    serverFetch<any[]>("/categories"),
    serverFetch<any[]>("/products"),
  ]);
  const categories = Array.isArray(catsRes.data) ? catsRes.data : [];
  const products = Array.isArray(prodsRes.data) ? prodsRes.data : [];

  const enriched = categories.map((cat) => {
    const liveCount = products.filter(
      (p) =>
        (Array.isArray(p.categoryIds) && p.categoryIds.includes(cat.id)) ||
        (Array.isArray(p.categories) && p.categories.includes(cat.title)) ||
        p.category === cat.title
    ).length;
    return { ...cat, count: liveCount };
  });

  return NextResponse.json({ items: enriched, total: enriched.length });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const title = String(body.title || "").trim();
    if (!title) {
      return NextResponse.json(
        { error: "Category title is required" },
        { status: 400 }
      );
    }

    const res = await serverFetch("/categories", {
      method: "POST",
      body: JSON.stringify({
        title,
        slug: body.slug ? slugify(body.slug) : slugify(title),
        count: 0,
        img:
          String(body.img || "").trim() ||
          "/uploads/woocommerce-placeholder.webp",
      }),
    });
    return NextResponse.json(res.data, { status: res.status });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Invalid request" },
      { status: 400 }
    );
  }
}
