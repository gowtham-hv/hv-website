export const prerender = false;
import type { APIRoute } from 'astro';
import { createUser } from '../../../lib/users';
import { signJWT } from '../../../lib/auth';
import { sendWelcomeEmail } from '../../../lib/email';

export const POST: APIRoute = async ({ request, cookies }) => {
  let name: string, email: string, password: string, role: string, organization: string;

  const ct = request.headers.get('content-type') || '';
  if (ct.includes('application/json')) {
    const body = await request.json();
    name = String(body.name || '').trim();
    email = String(body.email || '').trim();
    password = String(body.password || '');
    role = String(body.role || '').trim();
    organization = String(body.organization || '').trim();
  } else {
    const data = await request.formData();
    name = String(data.get('name') || '').trim();
    email = String(data.get('email') || '').trim();
    password = String(data.get('password') || '');
    const roleSelect = String(data.get('role_select') || '').trim();
    const roleOther = String(data.get('role_other') || '').trim();
    role = roleSelect === 'Other' ? roleOther : roleSelect;
    organization = String(data.get('organization') || '').trim();
  }

  if (!name || !email || !password || !role) {
    return new Response(JSON.stringify({ error: 'Name, email, password, and role are required.' }), {
      status: 400, headers: { 'Content-Type': 'application/json' },
    });
  }

  if (password.length < 8) {
    return new Response(JSON.stringify({ error: 'Password must be at least 8 characters.' }), {
      status: 400, headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const user = await createUser(name, email, password, role, organization || undefined);

    await sendWelcomeEmail(email, name, role).catch(e => {
      console.error('[email] Failed to send welcome email:', e.message);
    });

    const token = await signJWT({ sub: user.id, email: user.email, name: user.name, role: user.role });
    cookies.set('hv_token', token, {
      path: '/',
      httpOnly: false,
      maxAge: 60 * 60 * 24 * 7,
      sameSite: 'lax',
    });

    return new Response(JSON.stringify({ ok: true, redirect: '/features' }), {
      status: 200, headers: { 'Content-Type': 'application/json' },
    });
  } catch (e: any) {
    return new Response(JSON.stringify({ error: e.message }), {
      status: 409, headers: { 'Content-Type': 'application/json' },
    });
  }
};
