export const prerender = false;
import type { APIRoute } from 'astro';
import { verifyCredentials } from '../../../lib/users';
import { signJWT } from '../../../lib/auth';

export const POST: APIRoute = async ({ request, cookies }) => {
  let email: string, password: string;

  const ct = request.headers.get('content-type') || '';
  if (ct.includes('application/json')) {
    const body = await request.json();
    email = String(body.email || '').trim();
    password = String(body.password || '');
  } else {
    const data = await request.formData();
    email = String(data.get('email') || '').trim();
    password = String(data.get('password') || '');
  }

  if (!email || !password) {
    return new Response(JSON.stringify({ error: 'Email and password are required.' }), {
      status: 400, headers: { 'Content-Type': 'application/json' },
    });
  }

  const user = await verifyCredentials(email, password);
  if (!user) {
    return new Response(JSON.stringify({ error: 'Incorrect email or password.' }), {
      status: 401, headers: { 'Content-Type': 'application/json' },
    });
  }

  const token = await signJWT({ sub: user.id, email: user.email, name: user.name, role: user.role });
  cookies.set('hv_token', token, {
    path: '/',
    httpOnly: false,
    maxAge: 60 * 60 * 24 * 7,
    sameSite: 'lax',
  });

  return new Response(JSON.stringify({ ok: true }), {
    status: 200, headers: { 'Content-Type': 'application/json' },
  });
};
