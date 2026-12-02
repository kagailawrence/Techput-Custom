import { NextResponse } from "next/server";

const SERVER_API_URL =
  process.env.SERVER_API_URL ||
  process.env.NEXT_PUBLIC_SERVER_API_URL ||
  "http://localhost:4000/api";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const qs = searchParams.toString();
    const url = `${SERVER_API_URL}/products${qs ? `?${qs}` : ""}`;
    const res = await fetch(url, { cache: "no-store" });
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (err) {
    console.error("Failed to fetch products from server:", err);
    return NextResponse.json(
      { error: "Unable to connect to backend server." },
      { status: 502 }
    );
  }
}
