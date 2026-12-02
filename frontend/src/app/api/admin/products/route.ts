import { NextResponse } from "next/server";
import { serverFetch, slugify } from "@/lib/serverFetch";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") || "").trim().toLowerCase();
  const category = (searchParams.get("category") || "").trim();
  const stockStatus = (searchParams.get("stockStatus") || "").trim();
  const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
  const limit = Math.min(
    100,
    Math.max(1, parseInt(searchParams.get("limit") || "20", 10))
  );

  const res = await serverFetch<any[]>("/products");
  let products = Array.isArray(res.data) ? res.data : [];

  if (q) {
    products = products.filter(
      (p) =>
        (p.title || "").toLowerCase().includes(q) ||
        (p.sku || "").toLowerCase().includes(q) ||
        (p.category || "").toLowerCase().includes(q)
    );
  }

  if (category && category !== "all") {
    products = products.filter(
      (p) =>
        p.category === category ||
        (Array.isArray(p.categories) && p.categories.includes(category))
    );
  }

  if (stockStatus && stockStatus !== "all") {
    products = products.filter((p) => p.stockStatus === stockStatus);
  }

  const total = products.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * limit;
  const items = products.slice(start, start + limit);

  return NextResponse.json({
    items,
    total,
    page: safePage,
    limit,
    totalPages,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const title = String(body.title || "").trim();
    if (!title) {
      return NextResponse.json(
        { error: "Product title is required" },
        { status: 400 }
      );
    }

    const catsRes = await serverFetch<any[]>("/categories");
    const categories = Array.isArray(catsRes.data) ? catsRes.data : [];
    const categoryTitle =
      String(body.category || "").trim() || "Computer Accessories";
    const matchedCat = categories.find((c) => c.title === categoryTitle);

    const price = Number(body.price) || 0;
    const discountedPrice =
      body.discountedPrice !== undefined && body.discountedPrice !== ""
        ? Number(body.discountedPrice)
        : price;
    const imageUrl =
      String(body.image || "").trim() || "/uploads/woocommerce-placeholder.webp";

    const payload = {
      title,
      slug: body.slug ? slugify(body.slug) : slugify(title),
      reviews: Number(body.reviews) || 0,
      price,
      discountedPrice,
      sku: String(body.sku || `TP-${Date.now()}`).trim(),
      stockStatus: body.stockStatus === "outofstock" ? "outofstock" : "instock",
      category: categoryTitle,
      categories: [categoryTitle],
      categoryIds: matchedCat ? [matchedCat.id] : [],
      brand: String(body.brand || "").trim(),
      shortDescription: String(body.shortDescription || "").trim(),
      description: String(body.description || "").trim(),
      imgs: {
        thumbnails: [imageUrl],
        previews: [imageUrl],
      },
    };

    const created = await serverFetch<any>("/products", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    if (!created.ok) {
      return NextResponse.json(
        { error: created.data?.message || created.data?.error || "Failed to save product" },
        { status: created.status }
      );
    }
    return NextResponse.json(created.data, { status: created.status });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Invalid request" },
      { status: 400 }
    );
  }
}
