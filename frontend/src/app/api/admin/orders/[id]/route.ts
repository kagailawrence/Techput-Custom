import { NextResponse } from "next/server";
import { serverFetch } from "@/lib/serverFetch";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const res = await serverFetch(`/orders/${id}`);
  return NextResponse.json(res.data, { status: res.status });
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  const res = await serverFetch(`/orders/${id}`, {
    method: "PATCH",
    body: JSON.stringify(body),
  });
  return NextResponse.json(res.data, { status: res.status });
}
