import { NextResponse } from 'next/server';
import { COOKIE_NAME, verifySessionToken } from '@/admin/lib/auth';

export async function GET(request) {
  const token = request.cookies.get(COOKIE_NAME)?.value;
  const session = await verifySessionToken(token);
  if (!session) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
  return NextResponse.json({
    authenticated: true,
    user: { email: session.email },
  });
}
