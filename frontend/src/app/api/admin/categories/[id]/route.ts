import { NextResponse } from "next/server";
import { serverFetch } from "@/lib/serverFetch";

async function updateCategory(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  const res = await serverFetch<any>(`/categories/${id}`, {
    method: "PUT",
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    return NextResponse.json(
      { error: res.data?.message || res.data?.error || "Failed to save category" },
      { status: res.status }
    );
  }
  return NextResponse.json(res.data, { status: res.status });
}

export const PUT = updateCategory;
export const PATCH = updateCategory;

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const res = await serverFetch(`/categories/${id}`, { method: "DELETE" });
  return NextResponse.json({ ok: res.ok }, { status: res.ok ? 200 : res.status });
}
