// Node.js backend: receives the form and emails it to you through Resend.
import data from '../../../data/content';

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const { name, email, message } = body || {};
  const valid = [name, email, message].every((v) => typeof v === 'string' && v.trim() && v.length <= 3000);
  if (!valid) return Response.json({ error: 'Invalid input' }, { status: 400 });

  if (!process.env.RESEND_API_KEY) {
    return Response.json({ error: 'Email is not set up' }, { status: 503 });
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'Portfolio <onboarding@resend.dev>',
      to: data.email,
      reply_to: email,
      subject: `Portfolio message from ${name.slice(0, 100)}`,
      text: message,
    }),
  });

  return Response.json({ ok: res.ok }, { status: res.ok ? 200 : 502 });
}
