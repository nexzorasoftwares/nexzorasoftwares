import { NextRequest, NextResponse } from 'next/server';
import {
  ADMIN_SESSION_COOKIE,
  createAdminSessionToken,
  getAdminCredentials,
  getAuthenticatedAdmin,
  timingSafeMatch,
} from '@/lib/admin-auth';

export async function GET(request: NextRequest) {
  const session = await getAuthenticatedAdmin(request);
  if (!session.valid) {
    return NextResponse.json({ authenticated: false }, { status: 200 });
  }
  return NextResponse.json(
    { authenticated: true, email: session.email },
    { status: 200 }
  );
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const submittedEmail = String(body?.email ?? '').trim().toLowerCase();
    const submittedPassword = String(body?.password ?? '');

    if (!submittedEmail || !submittedPassword) {
      return NextResponse.json(
        { error: 'Email and password are required.' },
        { status: 400 }
      );
    }

    const { email, password } = getAdminCredentials();
    const emailOk = timingSafeMatch(submittedEmail, email);
    const passwordOk = timingSafeMatch(submittedPassword, password);

    if (!emailOk || !passwordOk) {
      return NextResponse.json(
        { error: 'Invalid email or password.' },
        { status: 401 }
      );
    }

    const token = createAdminSessionToken(email);
    const response = NextResponse.json(
      { authenticated: true, email },
      { status: 200 }
    );

    response.cookies.set(ADMIN_SESSION_COOKIE, token, {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
      secure: process.env.NODE_ENV === 'production',
    });

    return response;
  } catch {
    return NextResponse.json({ error: 'Invalid login payload.' }, { status: 400 });
  }
}

export async function DELETE() {
  const response = NextResponse.json({ authenticated: false }, { status: 200 });
  response.cookies.set(ADMIN_SESSION_COOKIE, '', {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  });
  return response;
}
