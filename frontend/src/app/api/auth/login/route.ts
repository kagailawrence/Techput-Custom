import { NextResponse } from 'next/server';
import { COOKIE_NAME, createSessionToken, getAdminCredentials } from '@/admin/lib/auth';

export async function POST(request) {
  try {
    const body = await request.json();
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');

    const creds = getAdminCredentials();
    if (email !== creds.email.toLowerCase() || password !== creds.password) {
      return NextResponse.json(
        { error: 'Invalid email or password.' },
        { status: 401 }
      );
    }

    const token = await createSessionToken(creds.email);
    const response = NextResponse.json({
      ok: true,
      user: { email: creds.email },
    });

    response.cookies.set(COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: 'Unable to process sign-in request.' },
      { status: 400 }
    );
  }
}
