'use client';
import { useState } from 'react';

export default function ContactForm() {
  const [status, setStatus] = useState('');

  async function send(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('Sending…');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus('Message sent.');
    } catch {
      setStatus('Message not sent. Please email me directly.');
    }
  }

  return (
    <form onSubmit={send}>
      <input name="name" placeholder="Your name" aria-label="Your name" required maxLength={100} />
      <input name="email" type="email" placeholder="Your email" aria-label="Your email" required maxLength={200} />
      <textarea name="message" rows={4} placeholder="Message" aria-label="Message" required maxLength={3000} />
      <button className="b">Send message</button>
      <p role="status">{status}</p>
    </form>
  );
}
