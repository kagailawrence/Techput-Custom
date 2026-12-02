import { NextResponse } from "next/server";

const SERVER_API_URL =
  process.env.SERVER_API_URL ||
  process.env.NEXT_PUBLIC_SERVER_API_URL ||
  "http://localhost:4000/api";

export async function GET() {
  try {
    const res = await fetch(`${SERVER_API_URL}/categories`, {
      cache: "no-store",
    });
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (err) {
    console.error("Failed to fetch categories from server:", err);
    return NextResponse.json(
      { error: "Unable to connect to backend server." },
      { status: 502 }
    );
  }
}
