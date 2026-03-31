'use client';

import { FormEvent, useState } from 'react';

type Msg = { role: 'user' | 'assistant'; content: string };

export function ChatShell() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [message, setMessage] = useState('');
  const [pending, setPending] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!message.trim()) return;

    const next = [...messages, { role: 'user' as const, content: message.trim() }];
    setMessages(next);
    setMessage('');
    setPending(true);

    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: next.at(-1)?.content })
    });

    const data = await res.json();
    setMessages((current) => [...current, { role: 'assistant', content: data.reply || data.error }]);
    setPending(false);
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-6xl gap-4 p-6">
      <aside className="hidden w-72 rounded-2xl border border-white/10 bg-panel/80 p-4 lg:block">
        <h2 className="mb-4 text-lg font-semibold">OpenClaw OS</h2>
        <p className="text-sm text-white/70">Groq-first gateway, GitHub Model failover, GitHub brain sync.</p>
      </aside>
      <section className="flex flex-1 flex-col rounded-2xl border border-white/10 bg-panel/70 p-4 backdrop-blur">
        <div className="mb-4 flex-1 space-y-3 overflow-y-auto">
          {messages.map((m, idx) => (
            <div key={idx} className={m.role === 'user' ? 'text-right' : 'text-left'}>
              <p className="inline-block rounded-xl bg-white/10 px-4 py-2 text-sm">{m.content}</p>
            </div>
          ))}
        </div>
        <form onSubmit={onSubmit} className="flex gap-2">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="flex-1 rounded-xl border border-white/20 bg-black/20 px-4 py-3 outline-none"
            placeholder="Ask OpenClaw..."
          />
          <button disabled={pending} className="rounded-xl bg-accent px-5 py-3 font-medium disabled:opacity-60">
            {pending ? '...' : 'Send'}
          </button>
        </form>
      </section>
    </main>
  );
}
