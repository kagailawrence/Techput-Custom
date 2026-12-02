import { NextResponse } from "next/server";
import { serverFetch } from "@/lib/serverFetch";

export async function GET() {
  const res = await serverFetch("/store-meta");
  return NextResponse.json(res.data, { status: res.status });
}

export async function PUT(request: Request) {
  const body = await request.json();
  const res = await serverFetch("/store-meta", {
    method: "PUT",
    body: JSON.stringify(body),
  });
  return NextResponse.json(res.data, { status: res.status });
}
