export const prerender = false;
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ cookies, redirect }) => {
  cookies.delete('hv_token', { path: '/' });
  return redirect('/');
};

export const POST: APIRoute = ({ cookies, redirect }) => {
  cookies.delete('hv_token', { path: '/' });
  return redirect('/');
};
