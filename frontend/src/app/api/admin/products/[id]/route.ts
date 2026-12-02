import { NextResponse } from "next/server";
import { serverFetch, slugify } from "@/lib/serverFetch";

async function updateProduct(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const payload: Record<string, any> = {};
    if (body.title !== undefined) {
      payload.title = String(body.title).trim();
      if (!body.slug) {
        payload.slug = slugify(payload.title);
      }
    }
    if (body.slug !== undefined) payload.slug = slugify(String(body.slug));
    if (body.sku !== undefined) payload.sku = String(body.sku).trim();
    if (body.brand !== undefined) payload.brand = String(body.brand).trim();
    if (body.stockStatus !== undefined) {
      payload.stockStatus =
        body.stockStatus === "outofstock" ? "outofstock" : "instock";
    }
    if (body.price !== undefined && body.price !== "") {
      payload.price = Number(body.price) || 0;
    }
    if (body.discountedPrice !== undefined && body.discountedPrice !== "") {
      payload.discountedPrice = Number(body.discountedPrice) || 0;
    }
    if (body.category !== undefined) {
      const cat = String(body.category).trim();
      payload.category = cat;
      payload.categories = cat ? [cat] : [];
      if (cat) {
        const catsRes = await serverFetch<any[]>("/categories");
        const cats = Array.isArray(catsRes.data) ? catsRes.data : [];
        const matched = cats.find(
          (c) => String(c.title || "").toLowerCase() === cat.toLowerCase()
        );
        payload.categoryIds = matched ? [matched.id] : [];
      } else {
        payload.categoryIds = [];
      }
    }
    if (body.shortDescription !== undefined) {
      payload.shortDescription = String(body.shortDescription).trim();
    }
    if (body.description !== undefined) {
      payload.description = String(body.description).trim();
    }
    if (body.image !== undefined) {
      const imageUrl =
        String(body.image).trim() || "/uploads/woocommerce-placeholder.webp";
      payload.imgs = {
        thumbnails: [imageUrl],
        previews: [imageUrl],
      };
    } else if (body.imgs !== undefined) {
      payload.imgs = body.imgs;
    }

    const res = await serverFetch<any>(`/products/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: res.data?.message || res.data?.error || "Failed to save product" },
        { status: res.status }
      );
    }
    return NextResponse.json(res.data, { status: res.status });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Failed to save product" },
      { status: 500 }
    );
  }
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const res = await serverFetch(`/products/${id}`);
  return NextResponse.json(res.data, { status: res.status });
}

export const PUT = updateProduct;
export const PATCH = updateProduct;

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const res = await serverFetch(`/products/${id}`, { method: "DELETE" });
  return NextResponse.json({ ok: res.ok }, { status: res.ok ? 200 : res.status });
}
